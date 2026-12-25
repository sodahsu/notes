"""Offline SEO contracts for the GitHub Pages project. Python stdlib only."""
import json
import re
import struct
import sys
import unittest
import xml.etree.ElementTree as ET
from collections import Counter
from contextlib import redirect_stdout
from html.parser import HTMLParser
from io import StringIO
from pathlib import Path
from tempfile import TemporaryDirectory
from urllib.parse import urljoin, urlsplit, unquote

BASE = "https://sodahsu.github.io/notes/"
NS = "{http://www.sitemaps.org/schemas/sitemap/0.9}"
ROOT = Path(__file__).resolve().parents[1]
IMAGE_LIMIT = 80 * 1024
FIX_HEAD = "；修正：改 src/pages 中該頁的 head.html"
FIX_SHARE = "；修正：檢查 scripts/seo.mjs 與 seo-pages.json 的輸出後重新建置"
FIX_JSON_LD = "；修正：檢查 seo-pages.json 的 meta 與 scripts/seo.mjs 後重新建置"
FIX_OG = "；修正：用 scripts/og-images.mjs 重產 public/og 的圖後重新建置"
FIX_SITEMAP = "；修正：檢查 scripts/build.mjs 與 seo-pages.json 的 pages 後重新建置"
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
        if tag == "base":
            self.record("base", a.get("href"))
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
                errors.append(f"{path}: unsupported lang {value}；修正：改 scripts/build.mjs 中 <html> 的 lang")
            if field in ("canonical", "og:url") and value != canonical(target):
                errors.append(f"{path}: {field} must be {canonical(target)}{FIX_HEAD}")
        except ValueError as e:
            fix = "；修正：改 scripts/build.mjs 中 <html> 的 lang" if field == "lang" else FIX_HEAD
            errors.append(f"{path}: {e}{fix}")
    for value in page.values.get("robots", []) + page.values.get("googlebot", []):
        if set(re.split(r"[\s,;:]+", value.lower())) & {"noindex", "none"}:
            errors.append(f"{path}: indexable page has noindex directive；修正：移除 head.html 中 robots／googlebot 的 noindex、none")
    if page.h1 != 1:
        errors.append(f"{path}: expected one H1, found {page.h1}；修正：讓 src/pages 中該頁的元件只輸出一個 <h1>")
    return errors

def check_noindex_page(path, page):
    """不收錄的頁（404.html）：要有 noindex、不得宣傳，且任何深度的網址都載得到資源。"""
    errors = []
    for field in ("title", "description", "lang"):
        try:
            page.one(field)
        except ValueError as e:
            errors.append(f"{path}: {e}{FIX_HEAD}")
    if not any("noindex" in re.split(r"[\s,;:]+", value.lower()) for value in page.values.get("robots", [])):
        errors.append(f"{path}: must carry a noindex directive{FIX_HEAD}")
    for field in ("canonical", "og:url", "og:image"):
        if field in page.values:
            errors.append(f"{path}: must not declare {field}{FIX_HEAD}")
    if page.json_ld:
        errors.append(f"{path}: must not carry JSON-LD；修正：不要在 seo-pages.json 的 meta 列它")
    if page.values.get("base") != [urlsplit(BASE).path]:
        errors.append(f"{path}: needs <base href=\"{urlsplit(BASE).path}\">；修正：檢查 scripts/build.mjs")
    # <base> 會讓 "#x" 指到首頁而不是本頁。
    if any(href.startswith("#") for href in page.links):
        errors.append(f"{path}: fragment-only link resolves against <base>；修正：改用含頁名的連結")
    if page.h1 != 1:
        errors.append(f"{path}: expected one H1, found {page.h1}；修正：讓 src/pages 中該頁的元件只輸出一個 <h1>")
    return errors

def image_url(path):
    return BASE + "og/" + path.replace(".html", ".png")

def check_image(path, file):
    if not file.is_file():
        return [f"{path}: og:image file missing: {file.name}{FIX_OG}"]
    data = file.read_bytes()
    errors = []
    if data[:8] != b"\x89PNG\r\n\x1a\n" or len(data) < 24 or struct.unpack(">II", data[16:24]) != (1200, 630):
        errors.append(f"{path}: og:image must be a 1200x630 PNG{FIX_OG}")
    if len(data) > IMAGE_LIMIT:
        errors.append(f"{path}: og:image is larger than {IMAGE_LIMIT} bytes{FIX_OG}")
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
        return [f"{path}: expected one JSON-LD block, found {len(page.json_ld)}{FIX_JSON_LD}"]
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
            errors.append(f"{path}: JSON-LD url differs from canonical{FIX_JSON_LD}")
        if main["description"] != page.one("description"):
            errors.append(f"{path}: JSON-LD description differs from meta description{FIX_JSON_LD}")
        if main["image"] != page.one("og:image"):
            errors.append(f"{path}: JSON-LD image differs from og:image{FIX_JSON_LD}")
        visible = "".join(page.text)
        for label in [main["name"]] + [item["audienceType"] for item in main["audience"]]:
            if label not in visible:
                errors.append(f"{path}: JSON-LD says {label!r} but the page does not show it；修正：讓 seo-pages.json 的 name／audience 與該頁可見文字一致")
        if "BreadcrumbList" in nodes:
            items = nodes["BreadcrumbList"]["itemListElement"]
            if ([item["position"] for item in items] != list(range(1, len(items) + 1))
                    or items[-1]["item"] != canonical(path)
                    or any(item["item"] not in {canonical(p) for p in pages} for item in items)):
                errors.append(f"{path}: breadcrumb does not lead to the canonical page；修正：檢查 seo-pages.json 的 meta.parent 鏈")
        elif path != "learning.html":
            errors.append(f"{path}: missing BreadcrumbList；修正：在 seo-pages.json 的 meta 設定該頁的 parent")
        for key in sorted(UNVERIFIABLE & set(keys_of(data))):
            errors.append(f"{path}: JSON-LD has unverifiable field {key}；修正：從 scripts/seo.mjs 或 seo-pages.json 移除該欄位")
        return errors
    except (ValueError, KeyError, TypeError, IndexError) as e:
        return [f"{path}: invalid JSON-LD: {e}{FIX_JSON_LD}"]

def check_share(root, path, page, pages):
    errors = []
    expected = {"og:image": image_url(path), "og:image:width": "1200", "og:image:height": "630",
                "og:locale": "zh_TW", "og:site_name": "AI 實務學習中心", "twitter:card": "summary_large_image", "og:image:alt": None}
    for field, value in expected.items():
        try:
            found = page.one(field)
            if value is not None and found != value:
                errors.append(f"{path}: {field} must be {value}{FIX_SHARE}")
        except ValueError as e:
            errors.append(f"{path}: {e}{FIX_SHARE}")
    errors.extend(check_image(path, root / "og" / path.replace(".html", ".png")))
    errors.extend(check_json_ld(path, page, pages))
    return errors

def check_llms(source, pages):
    links = re.findall(r"\]\((\S+?)\)", source)
    expected = {canonical(p) for p in pages}
    errors = []
    if set(links) - expected:
        errors.append(f"llms.txt: links to non-canonical pages {sorted(set(links) - expected)}；修正：檢查 seo-pages.json 的 llms 清單只列 pages 中的頁面")
    if expected - set(links):
        errors.append(f"llms.txt: missing pages {sorted(expected - set(links))}；修正：把缺少的頁面加進 seo-pages.json 的 llms 清單")
    return errors

def check_sitemap(source, expected):
    try:
        root = ET.fromstring(source)
    except ET.ParseError as e:
        return [f"sitemap.xml: invalid XML: {e}{FIX_SITEMAP}"]
    if root.tag != NS + "urlset":
        return ["sitemap.xml: expected standard urlset namespace" + FIX_SITEMAP]
    locs = []
    for child in root:
        loc = child.findall(NS + "loc")
        if child.tag != NS + "url" or len(loc) != 1 or not loc[0].text:
            return ["sitemap.xml: each url must have exactly one nonempty loc" + FIX_SITEMAP]
        if len(child) != 1:
            return ["sitemap.xml: unexpected metadata, including unverified lastmod" + FIX_SITEMAP]
        locs.append(loc[0].text.strip())
    errors = []
    if len(locs) != len(set(locs)):
        errors.append("sitemap.xml: duplicate URL" + FIX_SITEMAP)
    if set(locs) != set(expected):
        errors.append(f"sitemap.xml: missing={sorted(set(expected)-set(locs))}; unexpected={sorted(set(locs)-set(expected))}{FIX_SITEMAP}")
    return errors

def check_link(root, pages, source, href):
    try:
        parsed = urlsplit(urljoin(canonical(source), href))
    except ValueError:
        return f"{source}: invalid href {href!r}；修正：改成合法的 href"
    if parsed.scheme not in ("http", "https") or parsed.netloc.lower() != urlsplit(BASE).netloc:
        return None
    if not parsed.path.startswith("/notes/"):
        # Other origin-root websites are outside the project; relative escapes are errors.
        if not href.startswith(("https://", "http://", "//", "/")):
            return f"{source}: relative link escapes /notes/: {href}；修正：改用不超出站台根目錄的相對路徑"
        return None
    target = unquote(parsed.path[len("/notes/"):]) or "index.html"
    if target.endswith("/"):
        target += "index.html"
    file = (root / target).resolve()
    if not file.is_relative_to(root.resolve()) or not file.is_file():
        return f"{source}: broken internal href {href!r} -> {target}；修正：改正 src 中該連結的 href，或補上目標檔案"
    if parsed.fragment and target in pages:
        fragment = unquote(parsed.fragment)
        if pages[target].ids[fragment] != 1:
            return f"{source}: missing or ambiguous fragment {href!r}；修正：讓 {target} 恰有一個 id={fragment!r}，或改正連結的錨點"
    return None

def check_robots(source):
    expected = f"User-agent: *\nAllow: /\nSitemap: {BASE}sitemap.xml\n"
    return [] if source == expected else ["robots.txt: unexpected crawler policy or sitemap URL；修正：檢查 scripts/build.mjs 產生的 robots.txt 與 seo-pages.json 的 base 後重新建置"]

def validate(root):
    manifest = json.loads((ROOT / "seo-pages.json").read_text(encoding="utf-8"))
    canonical_pages = manifest["pages"]
    aliases = manifest["aliases"]
    # 舊網址轉址頁：canonical 指向目標頁、不進 sitemap、不參與 title／description 重複檢查（SEO-01）。
    redirects = manifest.get("redirects", {})
    noindex = manifest.get("noindex", [])
    all_paths = canonical_pages + list(aliases) + list(redirects) + noindex
    errors = []
    if (manifest["base"] != BASE or len(all_paths) != len(set(all_paths))
            or "index.html" not in canonical_pages
            or any(target not in canonical_pages for target in aliases.values())
            or any(target not in canonical_pages for target in redirects.values())
            or set(all_paths) != {p.name for p in root.glob("*.html")}):
        return ["seo-pages.json: incorrect base, duplicate/invalid entry or untracked root HTML；修正：讓 seo-pages.json 的 base、pages、aliases、redirects、noindex 與建置輸出的 HTML 一一對應"]
    pages = {}
    seen = {"title": {}, "description": {}}
    for path in all_paths:
        source = (root / path).read_text(encoding="utf-8")
        page = pages[path] = Page(source)
        if path in noindex:
            errors.extend(check_noindex_page(path, page))
            continue
        errors.extend(check_page(path, page, aliases.get(path, redirects.get(path, path))))
        if path in canonical_pages:
            for field in seen:
                try:
                    value = page.one(field)
                    if value in seen[field]:
                        errors.append(f"{path}: duplicate {field} with {seen[field][value]}{FIX_HEAD}，讓兩頁不同")
                    seen[field][value] = path
                except ValueError:
                    pass
        if path in aliases and (root / path).read_bytes() != (root / aliases[path]).read_bytes():
            errors.append(f"{path}: mirror differs from {aliases[path]}；修正：讓 scripts/build.mjs 由該頁原樣複製鏡像後重新建置")
    for path in canonical_pages:
        errors.extend(check_share(root, path, pages[path], canonical_pages))
    for path in redirects:
        if pages[path].json_ld or "og:image" in pages[path].values:
            errors.append(f"{path}: redirect page must not be promoted；修正：移除該頁的分享圖與 JSON-LD，且不要在 seo-pages.json 的 meta 列它")
    llms = root / "llms.txt"
    errors.extend(check_llms(llms.read_text(encoding="utf-8"), canonical_pages) if llms.is_file() else ["llms.txt: missing；修正：確認 scripts/build.mjs 有產生 llms.txt 後重新建置"])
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

    def assert_hint(self, errors, file, rule, direction):
        hits = [e for e in errors if e.startswith(file + ": ") and rule in e]
        self.assertTrue(hits, f"no error for {file} / {rule}: {errors}")
        for hit in hits:
            self.assertRegex(hit, "；修正：.*" + re.escape(direction))

    def test_page_and_link_hints(self):
        bad = Page('<html lang="en"><head><meta name="robots" content="noindex"><link rel="canonical" href="https://example.com/"></head><body></body></html>')
        errors = check_page("guide.html", bad, "guide.html")
        for rule, direction in (("nonempty title", "head.html"), ("unsupported lang", "scripts/build.mjs"),
                                ("canonical must be", "head.html"), ("noindex", "head.html"), ("expected one H1", "src/pages")):
            self.assert_hint(errors, "guide.html", rule, direction)
        self.assert_hint(check_page("guide.html", Page(""), "guide.html"), "guide.html", "nonempty lang", "scripts/build.mjs")
        with TemporaryDirectory() as directory:
            root = Path(directory)
            (root / "index.html").touch()
            pages = {"index.html": self.page()}
            for href, rule, direction in (("http://[", "invalid href", "href"), ("../x.html", "escapes /notes/", "相對路徑"),
                                          ("missing.html", "broken internal href", "href"), ("#nope", "fragment", "id")):
                self.assert_hint([check_link(root, pages, "index.html", href)], "index.html", rule, direction)

    def test_generated_file_hints(self):
        ns = 'xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"'
        for source, rule in (("<broken>", "invalid XML"), ("<urlset/>", "namespace"),
                             (f"<urlset {ns}><url/></urlset>", "exactly one nonempty loc"),
                             (f"<urlset {ns}><url><loc>{BASE}</loc><lastmod/></url></urlset>", "unexpected metadata"),
                             (f"<urlset {ns}><url><loc>{BASE}</loc></url><url><loc>{BASE}</loc></url></urlset>", "duplicate URL"),
                             (f"<urlset {ns}></urlset>", "missing=")):
            self.assert_hint(check_sitemap(source, [BASE]), "sitemap.xml", rule, "scripts/build.mjs")
        self.assert_hint(check_robots(""), "robots.txt", "crawler policy", "scripts/build.mjs")
        errors = check_llms(f"[x]({BASE}x.html)", ["guide.html"])
        for rule in ("non-canonical", "missing pages"):
            self.assert_hint(errors, "llms.txt", rule, "seo-pages.json")

    def test_share_hints(self):
        with TemporaryDirectory() as directory:
            root = Path(directory)
            (root / "og").mkdir()
            image = root / "og" / "guide.png"
            def check(page):
                return check_share(root, "guide.html", page, ["guide.html"])
            errors = check(Page(""))
            for rule, direction in (("nonempty og:image", "scripts/seo.mjs"), ("og:image file missing", "scripts/og-images.mjs"),
                                    ("JSON-LD block", "scripts/seo.mjs")):
                self.assert_hint(errors, "guide.html", rule, direction)
            image.write_bytes(b"x" * (IMAGE_LIMIT + 1))
            errors = check(self.share_page(image=BASE + "og/other.png"))
            for rule, direction in (("og:image must be https", "scripts/seo.mjs"), ("1200x630", "scripts/og-images.mjs"),
                                    ("larger than", "scripts/og-images.mjs")):
                self.assert_hint(errors, "guide.html", rule, direction)
            for page, rules in ((self.share_page(ld="{broken"), ["invalid JSON-LD"]),
                                (self.share_page(url=BASE, description="別的", image=image_url("guide.html"), name="沒寫", author="某人"),
                                 ["JSON-LD url", "JSON-LD description", "JSON-LD says", "unverifiable field"])):
                for rule in rules:
                    self.assert_hint(check(page), "guide.html", rule, "seo-pages.json")
            self.assert_hint(check(self.share_page(ld=json.dumps({"@context": "https://schema.org", "@graph": [
                {"@type": "LearningResource", "url": canonical("guide.html"), "name": "手冊", "description": "說明",
                 "image": "x", "audience": []}]}))), "guide.html", "JSON-LD image", "scripts/seo.mjs")
            errors = check(self.share_page(ld=json.dumps({"@context": "https://schema.org", "@graph": [
                {"@type": "LearningResource", "url": canonical("guide.html"), "name": "手冊", "description": "說明",
                 "image": image_url("guide.html"), "audience": []}]})))
            self.assert_hint(errors, "guide.html", "missing BreadcrumbList", "seo-pages.json")
            errors = check(self.share_page(ld=json.dumps({"@context": "https://schema.org", "@graph": [
                {"@type": "LearningResource", "url": canonical("guide.html"), "name": "手冊", "description": "說明",
                 "image": image_url("guide.html"), "audience": []},
                {"@type": "BreadcrumbList", "itemListElement": [{"position": 2, "item": BASE}]}]})))
            self.assert_hint(errors, "guide.html", "breadcrumb", "seo-pages.json")

    def test_site_hints(self):
        manifest = json.loads((ROOT / "seo-pages.json").read_text(encoding="utf-8"))
        with TemporaryDirectory() as directory:
            root = Path(directory)
            self.assert_hint(validate(root), "seo-pages.json", "untracked root HTML", "pages")
            for name in manifest["pages"] + list(manifest["aliases"]) + list(manifest["redirects"]) + manifest["noindex"]:
                (root / name).write_text('<head><title>T</title><meta name="description" content="D"><script type="application/ld+json">{}</script></head>' + name, encoding="utf-8")
            (root / "sitemap.xml").touch()
            (root / "robots.txt").touch()
            with redirect_stdout(StringIO()):
                errors = validate(root)
            for field in ("title", "description"):
                self.assert_hint(errors, "learning.html", "duplicate " + field, "head.html")
            self.assert_hint(errors, "orca-openspec-designer-guide-with-ui.html", "mirror differs", "scripts/build.mjs")
            self.assert_hint(errors, "luna-ultracode-guide.html", "must not be promoted", "seo-pages.json")
            self.assert_hint(errors, "llms.txt", "missing", "scripts/build.mjs")

    def test_noindex_page(self):
        def page(head='<meta name="robots" content="noindex"><base href="/notes/">', body='<a href="learning.html">x</a>'):
            return Page(f'<html lang="zh-Hant"><head>{head}<title>T</title><meta name="description" content="D"></head><body><h1>T</h1>{body}</body></html>')
        self.assertEqual(check_noindex_page("404.html", page()), [])
        base, robots = '<base href="/notes/">', '<meta name="robots" content="noindex">'
        for bad, rule in ((page(head=base), "noindex directive"), (page(head=robots), "needs <base"),
                          (page(head=robots + base + f'<link rel="canonical" href="{BASE}404.html">'), "must not declare canonical"),
                          (page(body='<a href="#top">x</a>'), "fragment-only")):
            self.assert_hint(check_noindex_page("404.html", bad), "404.html", rule, "")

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
