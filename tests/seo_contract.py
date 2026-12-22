"""Offline SEO contracts for the GitHub Pages project. Python stdlib only."""
import json
import re
import struct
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
IMAGE_LIMIT = 80 * 1024
# 網站沒有評分、作者頭銜與發布日期可佐證，結構化資料出現這些欄位就是虛構。
UNVERIFIABLE = {"aggregateRating", "review", "author", "datePublished", "dateModified"}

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
        self.json_ld = []
        self.text = []
        self.in_json_ld = False
        self.hidden = 0
        self.feed(source)
        self.close()

    def record(self, key, value):
        self.values.setdefault(key, []).append((value or "").strip())

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag in ("script", "style"):
            self.hidden += 1
            if a.get("type") == "application/ld+json":
                self.in_json_ld = True
                self.json_ld.append("")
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
        if tag in ("script", "style"):
            self.hidden -= 1
            self.in_json_ld = False
        if tag == "title":
            self.in_title = False
        if tag == "head":
            self.in_head = False

    def handle_data(self, text):
        if self.in_title:
            self.values["title"][-1] += text
        if self.in_json_ld:
            self.json_ld[-1] += text
        elif not self.in_head and not self.hidden:
            self.text.append(text)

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

def image_url(path):
    return BASE + "og/" + path.replace(".html", ".png")

def check_image(path, file):
    if not file.is_file():
        return [f"{path}: og:image file missing: {file.name}"]
    data = file.read_bytes()
    errors = []
    if data[:8] != b"\x89PNG\r\n\x1a\n" or len(data) < 24 or struct.unpack(">II", data[16:24]) != (1200, 630):
        errors.append(f"{path}: og:image must be a 1200x630 PNG")
    if len(data) > IMAGE_LIMIT:
        errors.append(f"{path}: og:image is larger than {IMAGE_LIMIT} bytes")
    return errors

def keys_of(value):
    if isinstance(value, dict):
        for key, child in value.items():
            yield key
            yield from keys_of(child)
    elif isinstance(value, list):
        for child in value:
            yield from keys_of(child)

def check_json_ld(path, page, pages):
    if len(page.json_ld) != 1:
        return [f"{path}: expected one JSON-LD block, found {len(page.json_ld)}"]
    try:
        data = json.loads(page.json_ld[0])
        if data["@context"] != "https://schema.org":
            raise ValueError("unexpected @context")
        nodes = {node["@type"]: node for node in data["@graph"]}
        main = [nodes[kind] for kind in ("WebSite", "LearningResource", "TechArticle") if kind in nodes]
        if len(main) != 1:
            raise ValueError("expected one main node")
        main = main[0]
        errors = []
        if main["url"] != canonical(path):
            errors.append(f"{path}: JSON-LD url differs from canonical")
        if main["description"] != page.one("description"):
            errors.append(f"{path}: JSON-LD description differs from meta description")
        if main["image"] != page.one("og:image"):
            errors.append(f"{path}: JSON-LD image differs from og:image")
        visible = "".join(page.text)
        for label in [main["name"]] + [item["audienceType"] for item in main["audience"]]:
            if label not in visible:
                errors.append(f"{path}: JSON-LD says {label!r} but the page does not show it")
        if "BreadcrumbList" in nodes:
            items = nodes["BreadcrumbList"]["itemListElement"]
            if ([item["position"] for item in items] != list(range(1, len(items) + 1))
                    or items[-1]["item"] != canonical(path)
                    or any(item["item"] not in {canonical(p) for p in pages} for item in items)):
                errors.append(f"{path}: breadcrumb does not lead to the canonical page")
        elif path != "learning.html":
            errors.append(f"{path}: missing BreadcrumbList")
        for key in sorted(UNVERIFIABLE & set(keys_of(data))):
            errors.append(f"{path}: JSON-LD has unverifiable field {key}")
        return errors
    except (ValueError, KeyError, TypeError, IndexError) as e:
        return [f"{path}: invalid JSON-LD: {e}"]

def check_share(root, path, page, pages):
    errors = []
    expected = {"og:image": image_url(path), "og:image:width": "1200", "og:image:height": "630",
                "og:locale": "zh_TW", "og:site_name": "AI 實務學習中心", "twitter:card": "summary_large_image", "og:image:alt": None}
    for field, value in expected.items():
        try:
            found = page.one(field)
            if value is not None and found != value:
                errors.append(f"{path}: {field} must be {value}")
        except ValueError as e:
            errors.append(f"{path}: {e}")
    errors.extend(check_image(path, root / "og" / path.replace(".html", ".png")))
    errors.extend(check_json_ld(path, page, pages))
    return errors

def check_llms(source, pages):
    links = re.findall(r"\]\((\S+?)\)", source)
    expected = {canonical(p) for p in pages}
    errors = []
    if set(links) - expected:
        errors.append(f"llms.txt: links to non-canonical pages {sorted(set(links) - expected)}")
    if expected - set(links):
        errors.append(f"llms.txt: missing pages {sorted(expected - set(links))}")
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
    for path in canonical_pages:
        errors.extend(check_share(root, path, pages[path], canonical_pages))
    for path in redirects:
        if pages[path].json_ld or "og:image" in pages[path].values:
            errors.append(f"{path}: redirect page must not be promoted")
    llms = root / "llms.txt"
    errors.extend(check_llms(llms.read_text(encoding="utf-8"), canonical_pages) if llms.is_file() else ["llms.txt: missing"])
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

    def share_page(self, *, image=None, ld=None, **overrides):
        url, image = canonical("guide.html"), image or image_url("guide.html")
        graph = [{"@type": "LearningResource", "url": url, "name": "手冊", "description": "說明", "image": image,
                  "audience": [{"audienceType": "PM"}]},
                 {"@type": "BreadcrumbList", "itemListElement": [{"position": 1, "item": url}]}]
        graph[0].update(overrides)
        ld = ld if ld is not None else json.dumps({"@context": "https://schema.org", "@graph": graph})
        meta = {"og:image": image, "og:image:width": "1200", "og:image:height": "630", "og:image:alt": "手冊",
                "og:locale": "zh_TW", "og:site_name": "AI 實務學習中心", "twitter:card": "summary_large_image"}
        tags = "".join(f'<meta property="{k}" content="{v}">' for k, v in meta.items())
        return Page(f'<html><head><meta name="description" content="說明">{tags}<script type="application/ld+json">{ld}</script></head><body><h1>手冊</h1><p>給 PM</p></body></html>')

    def test_share_metadata_and_json_ld(self):
        png = b"\x89PNG\r\n\x1a\n\0\0\0\rIHDR" + struct.pack(">II", 1200, 630)
        with TemporaryDirectory() as directory:
            root = Path(directory)
            (root / "og").mkdir()
            image = root / "og" / "guide.png"
            def check(page):
                return check_share(root, "guide.html", page, ["guide.html"])
            self.assertTrue(check(self.share_page()), "missing image file")
            image.write_bytes(png)
            self.assertEqual(check(self.share_page()), [])
            for page in (self.share_page(image=BASE + "og/other.png"), self.share_page(ld="{broken"),
                         self.share_page(ld=""), self.share_page(url=BASE), self.share_page(description="別的"),
                         self.share_page(name="頁面沒寫的名稱"), self.share_page(author="某人")):
                self.assertTrue(check(page))
            for data in (png[:-4] + struct.pack(">I", 600), png + bytes(IMAGE_LIMIT), b"not a png"):
                image.write_bytes(data)
                self.assertTrue(check(self.share_page()))

    def test_llms(self):
        good = f"- [手冊]({canonical('guide.html')}): 說明\n"
        self.assertEqual(check_llms(good, ["guide.html"]), [])
        for source in ("", good + f"- [鏡像]({BASE}orca-openspec-designer-guide-with-ui.html)\n"):
            self.assertTrue(check_llms(source, ["guide.html"]))

    def test_noindex(self):
        page = self.page()
        page.record("robots", "follow, noindex")
        self.assertTrue(check_page("index.html", page, "index.html"))

if __name__ == "__main__":
    if "--self-test" in sys.argv:
        unittest.main(argv=[sys.argv[0]])
    else:
        failures = validate(ROOT / "dist")
        for failure in failures:
            print(failure, file=sys.stderr)
        sys.exit(bool(failures))
