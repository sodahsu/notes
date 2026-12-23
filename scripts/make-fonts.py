#!/usr/bin/env python3
"""產生 src/fonts/ 的字體原檔（HUB-06）。只有要換字體版本或改粗細時才需要重跑：

    gh release download v8.0-beta.4 --repo subframe7536/maple-font -p MapleMono-NF-TC-unhinted.zip
    unzip MapleMono-NF-TC-unhinted.zip -d maple
    python3 -m venv .venv && .venv/bin/pip install fonttools brotli
    .venv/bin/python scripts/make-fonts.py maple src/fonts

來源是 Maple Mono 的繁體中文版，為了當網頁內文做了這些調整：
- 中文收成 1 倍字寬。預設是 1.2 倍，整段看起來會散開；官方也有同樣的選項（cjk.narrow）。
- 英文與中文各取不同的粗細。同一級的中文比英文粗，直接用會一句話兩種粗細；
  這裡選的組合和系統黑體的一般、粗體筆畫相當。
- 套用官方的選用字形：標點置中、刪節號與圈號全形、0 中間用點不用斜線。
- 空白收成 0.3 倍字寬。等寬字體的空白有 0.6 倍，夾在中文裡會像斷句。
- 不帶連字：指令要照打，不能把 != 或 -> 連成一個符號。
- 補上 halt，瀏覽器才能把連著的標點（例如「）：」）收緊。
"""
import sys
from concurrent.futures import ProcessPoolExecutor

from fontTools import subset
from fontTools.feaLib.builder import addOpenTypeFeaturesFromString
from fontTools.ttLib import TTFont

SOURCE, OUT = sys.argv[1:3]
WEIGHTS = {'regular': ('Light', 'ExtraLight'), 'bold': ('SemiBold', 'Regular')}  # 檔名：（英文，中文）
ALTERNATES = ('zero', 'cv95', 'cv97', 'cv98', 'cv99')
LATIN = range(0x20, 0x250)


def big5():
    for lead in range(0xA1, 0xFA):
        for trail in (*range(0x40, 0x7F), *range(0xA1, 0xFF)):
            try:
                yield ord(bytes([lead, trail]).decode('big5'))
            except (UnicodeDecodeError, TypeError):
                pass


def alternates(font):
    table, mapping = font['GSUB'].table, {}
    for record in table.FeatureList.FeatureRecord:
        if record.FeatureTag in ALTERNATES:
            for index in record.Feature.LookupListIndex:
                for sub in table.LookupList.Lookup[index].SubTable:
                    mapping.update(getattr(getattr(sub, 'ExtSubTable', sub), 'mapping', {}))
    return mapping


def build(name, latin_weight, chinese_weight):
    # 不更新修改時間，同一份來源重跑才會得到一模一樣的檔案
    font = TTFont(f'{SOURCE}/MapleMono-NF-TC-{chinese_weight}.ttf', recalcTimestamp=False)
    latin = TTFont(f'{SOURCE}/MapleMono-NF-TC-{latin_weight}.ttf')
    swap = alternates(font)
    for table in font['cmap'].tables:
        for code, glyph in list(getattr(table, 'cmap', {}).items()):
            table.cmap[code] = swap.get(glyph, glyph)

    keep = {*LATIN, *range(0x2000, 0x27C0), *range(0x3000, 0x3040), *range(0xFF00, 0xFFF0), *big5()}
    options = subset.Options()
    options.layout_features = []
    options.hinting = False
    options.notdef_outline = True
    options.name_IDs = [0, 13, 14]
    options.drop_tables += ['BASE', 'DSIG', 'meta', 'vhea', 'vmtx', 'GDEF', 'GPOS', 'GSUB', 'STAT', 'gasp']
    worker = subset.Subsetter(options)
    worker.populate(unicodes=keep)
    worker.subset(font)

    cmap, glyf, widths = font.getBestCmap(), font['glyf'], font['hmtx']
    order = set(font.getGlyphOrder())
    for glyph in {cmap[code] for code in LATIN if code in cmap}:
        shape = latin['glyf'][glyph]
        needed = set(shape.getComponentNames(latin['glyf'])) if shape.isComposite() else set()
        for part in {glyph, *needed} & order:
            glyf[part], widths[part] = latin['glyf'][part], latin['hmtx'][part]

    for glyph in font.getGlyphOrder():
        width, left = widths[glyph]
        shape = glyf[glyph]
        if width != 1200:
            continue
        assert not shape.isComposite(), glyph
        if shape.numberOfContours > 0:
            if glyph in (cmap.get(0x2026), cmap.get(0x2014)):  # 刪節號、破折號要連成一排，依比例收而不是平移
                ends, start = shape.endPtsOfContours, 0
                for end in ends:
                    xs = [x for x, _ in shape.coordinates[start:end + 1]]
                    center = (min(xs) + max(xs)) / 2
                    for i in range(start, end + 1):
                        x, y = shape.coordinates[i]
                        shape.coordinates[i] = (round(x / 1.2) if len(ends) == 1 else round(x + center / 1.2 - center), y)
                    start = end + 1
            else:
                shape.coordinates.translate((-100, 0))
            shape.recalcBounds(glyf)
        widths[glyph] = (1000, getattr(shape, 'xMin', 0) if shape.numberOfContours else 0)
    widths[cmap[0x20]] = (300, 0)

    glyphs = lambda text: ' '.join(cmap[ord(c)] for c in text if ord(c) in cmap)
    addOpenTypeFeaturesFromString(font, f'''
        languagesystem DFLT dflt; languagesystem hani dflt; languagesystem latn dflt;
        feature halt {{
            pos [{glyphs('「『（〈《【〔［｛')}] <-500 0 -500 0>;
            pos [{glyphs('」』）〉》】〕］｝')}] <0 0 -500 0>;
            pos [{glyphs('，。、：；')}] <-250 0 -500 0>;
        }} halt;''')
    # 三組行高數值對齊，Windows 和 Mac 的字才會落在同一個高度
    lines, os2 = font['hhea'], font['OS/2']
    os2.sTypoAscender, os2.sTypoDescender, os2.sTypoLineGap = lines.ascent, lines.descent, 0
    os2.usWinAscent, os2.usWinDescent, os2.fsSelection = lines.ascent, -lines.descent, os2.fsSelection | 1 << 7
    font.flavor = 'woff2'
    font.save(f'{OUT}/maple-{name}.woff2')
    print(name, len(cmap), '字')


if __name__ == '__main__':
    with ProcessPoolExecutor() as pool:
        for job in [pool.submit(build, name, *weights) for name, weights in WEIGHTS.items()]:
            job.result()
