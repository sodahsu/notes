"""Offline SEO contracts for the GitHub Pages project. Python stdlib only."""
import json
import re
import sys
import unittest
import xml.etree.ElementTree as ET
from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
from tempfile import TemporaryDirectory
from urllib.parse import urljoin, urlsplit, unquote

BASE = "https://sodahsu.github.io/notes/"
NS = "{http://www.sitemaps.org/schemas/sitemap/0.9}"
ROOT = Path(__file__).resolve().parents[1]

class Page(HTMLParser):
    def __init__(self, source):
        super().__init__(convert_charrefs=True)
        self.values = {}
        self.ids = Counter()
        self.links = []
        self.h1 = 0
        self.images = 0
        self.missing_alt = 0
        self.in_title = False
        self.in_head = False
        self.feed(source)
        self.close()

    def record(self, key, value):
        self.values.setdefault(key, []).append((value or "").strip())

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == "html":
            self.record("lang", a.get("lang"))
        if tag == "head":
            self.in_head = True
        if self.in_head:
            if tag == "title":
                self.in_title = True
                self.record("title", "")
            if tag == "meta":
                key = (a.get("name") or a.get("property") or "").lower()
                if key:
                    self.record(key, a.get("content"))
            if tag == "link" and "canonical" in (a.get("rel") or "").lower().split():
                self.record("canonical", a.get("href"))
        if tag == "h1":
            self.h1 += 1
        if a.get("id"):
            self.ids[a["id"]] += 1
        if tag == "a" and a.get("href") is not None:
            self.links.append(a["href"])
        if tag == "img":
            self.images += 1
            self.missing_alt += int("alt" not in a)

    def handle_endtag(self, tag):
        if tag == "title":
            self.in_title = False
        if tag == "head":
            self.in_head = False

    def handle_data(self, text):
        if self.in_title:
            self.values["title"][-1] += text

    def one(self, key):
        vals = self.values.get(key, [])
        if len(vals) != 1 or not vals[0].strip():
            raise ValueError("expected exactly one nonempty " + key)
        return vals[0].strip()

def canonical(path):
    return BASE + ("" if path == "index.html" else path)

def check_page(path, page, target):
    errors = []
    for field in ("title", "description", "lang", "canonical", "og:title",
                  "og:description", "og:url", "og:type"):
        try:
            value = page.one(field)
            if field == "lang" and value.lower() not in ("zh-hant", "zh-hant-tw", "zh-tw"):
                errors.append(f"{path}: unsupported lang {value}")
            if field in ("canonical", "og:url") and value != canonical(target):
                errors.append(f"{path}: {field} must be {canonical(target)}")
        except ValueError as e:
            errors.append(f"{path}: {e}")
    for value in page.values.get("robots", []) + page.values.get("googlebot", []):
        if set(re.split(r"[\s,;:]+", value.lower())) & {"noindex", "none"}:
            errors.append(f"{path}: indexable page has noindex directive")
    if page.h1 != 1:
        errors.append(f"{path}: expected one H1, found {page.h1}")
    return errors

def check_sitemap(source, expected):
    try:
        root = ET.fromstring(source)
    except ET.ParseError as e:
        return [f"sitemap.xml: invalid XML: {e}"]
    if root.tag != NS + "urlset":
        return ["sitemap.xml: expected standard urlset namespace"]
    locs = []
    for child in root:
        loc = child.findall(NS + "loc")
        if child.tag != NS + "url" or len(loc) != 1 or not loc[0].text:
            return ["sitemap.xml: each url must have exactly one nonempty loc"]
        if len(child) != 1:
            return ["sitemap.xml: unexpected metadata, including unverified lastmod"]
        locs.append(loc[0].text.strip())
    errors = []
    if len(locs) != len(set(locs)):
        errors.append("sitemap.xml: duplicate URL")
    if set(locs) != set(expected):
        errors.append(f"sitemap.xml: missing={sorted(set(expected)-set(locs))}; unexpected={sorted(set(locs)-set(expected))}")
    return errors

def check_link(root, pages, source, href):
    try:
        parsed = urlsplit(urljoin(canonical(source), href))
    except ValueError:
        return f"{source}: invalid href {href!r}"
    if parsed.scheme not in ("http", "https") or parsed.netloc.lower() != urlsplit(BASE).netloc:
        return None
    if not parsed.path.startswith("/notes/"):
        # Other origin-root websites are outside the project; relative escapes are errors.
        if not href.startswith(("https://", "http://", "//", "/")):
            return f"{source}: relative link escapes /notes/: {href}"
        return None
    target = unquote(parsed.path[len("/notes/"):]) or "index.html"
    if target.endswith("/"):
        target += "index.html"
    file = (root / target).resolve()
    if not file.is_relative_to(root.resolve()) or not file.is_file():
        return f"{source}: broken internal href {href!r} -> {target}"
    if parsed.fragment and target in pages:
        fragment = unquote(parsed.fragment)
        if pages[target].ids[fragment] != 1:
            return f"{source}: missing or ambiguous fragment {href!r}"
    return None

def check_robots(source):
    expected = f"User-agent: *\nAllow: /\nSitemap: {BASE}sitemap.xml\n"
    return [] if source == expected else ["robots.txt: unexpected crawler policy or sitemap URL"]

def validate(root):
    manifest = json.loads((ROOT / "seo-pages.json").read_text(encoding="utf-8"))
    canonical_pages = manifest["pages"]
    aliases = manifest["aliases"]
    # 舊網址轉址頁：canonical 指向目標頁、不進 sitemap、不參與 title／description 重複檢查（SEO-01）。
    redirects = manifest.get("redirects", {})
    all_paths = canonical_pages + list(aliases) + list(redirects)
    errors = []
    if (manifest["base"] != BASE or len(all_paths) != len(set(all_paths))
            or "index.html" not in canonical_pages
            or any(target not in canonical_pages for target in aliases.values())
            or any(target not in canonical_pages for target in redirects.values())
            or set(all_paths) != {p.name for p in root.glob("*.html")}):
        return ["seo-pages.json: incorrect base, duplicate/invalid entry or untracked root HTML"]
    pages = {}
    seen = {"title": {}, "description": {}}
    for path in all_paths:
        source = (root / path).read_text(encoding="utf-8")
        page = pages[path] = Page(source)
        errors.extend(check_page(path, page, aliases.get(path, redirects.get(path, path))))
        if path in canonical_pages:
            for field in seen:
                try:
                    value = page.one(field)
                    if value in seen[field]:
                        errors.append(f"{path}: duplicate {field} with {seen[field][value]}")
                    seen[field][value] = path
                except ValueError:
                    pass
        if path in aliases and (root / path).read_bytes() != (root / aliases[path]).read_bytes():
            errors.append(f"{path}: mirror differs from {aliases[path]}")
    for path, page in pages.items():
        for href in set(page.links):
            error = check_link(root, pages, path, href)
            if error:
                errors.append(error)
        print(f"{path}: H1={page.h1}, anchors={len(set(page.links))}, images={page.images}, missing alt attribute={page.missing_alt}")
    errors.extend(check_sitemap((root / "sitemap.xml").read_text(encoding="utf-8"),
                                [canonical(p) for p in canonical_pages]))
    errors.extend(check_robots((root / "robots.txt").read_text(encoding="utf-8")) )
    return errors

class Fixtures(unittest.TestCase):
    def page(self, *, title="Test", desc="Description", url=BASE):
        return Page(f'<html lang="zh-Hant"><head><title>{title}</title><meta name="description" content="{desc}"><link rel="canonical" href="{url}"><meta property="og:title" content="Test"><meta property="og:description" content="Description"><meta property="og:url" content="{url}"><meta property="og:type" content="website"></head><body><h1>Test</h1><div id="ok"></div></body></html>')

    def test_metadata(self):
        self.assertEqual(check_page("index.html", self.page(), "index.html"), [])
        for page in (self.page(title=""), self.page(desc=""), self.page(url="https://example.com/")):
            self.assertTrue(check_page("index.html", page, "index.html"))

    def test_sitemap(self):
        def xml(*urls):
            return '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + "".join(f"<url><loc>{u}</loc></url>" for u in urls) + "</urlset>"
        self.assertEqual(check_sitemap(xml(BASE), [BASE]), [])
        for content in (xml(BASE, BASE), xml(BASE + "orca-openspec-designer-guide-with-ui.html"), xml("https://sodahsu.github.io/"), "<broken>"):
            self.assertTrue(check_sitemap(content, [BASE]))

    def test_links(self):
        with TemporaryDirectory() as directory:
            root = Path(directory)
            (root / "index.html").touch()
            (root / "guide.html").touch()
            pages = {"index.html": self.page(), "guide.html": self.page()}
            for href in ("#ok", "guide.html?case=sample#ok", "./", "https://example.com/"):
                self.assertIsNone(check_link(root, pages, "index.html", href))
            for href in ("missing.html", "guide.html#missing", "../missing.html"):
                self.assertIsNotNone(check_link(root, pages, "index.html", href))

    def test_robots(self):
        self.assertEqual(check_robots(f"User-agent: *\nAllow: /\nSitemap: {BASE}sitemap.xml\n"), [])
        self.assertTrue(check_robots("User-agent: *\nDisallow: /\n"))
        self.assertTrue(check_robots("User-agent: *\nAllow: /\n"))

    def test_noindex(self):
        page = self.page()
        page.record("robots", "follow, noindex")
        self.assertTrue(check_page("index.html", page, "index.html"))

if __name__ == "__main__":
    if "--self-test" in sys.argv:
        unittest.main(argv=[sys.argv[0]])
    else:
        failures = validate(ROOT / "pilot/nuxt/site/notes")
        for failure in failures:
            print(failure, file=sys.stderr)
        sys.exit(bool(failures))
