#!/usr/bin/env python3
"""Record or compare IDs and links in the published HTML pages."""
import argparse
import collections
import json
from html.parser import HTMLParser
from pathlib import Path

PAGES = ('learning.html', 'index.html', 'orca-openspec-designer-guide-with-ui.html', 'guide.html', 'claude-guide.html', 'codex-models.html', 'luna-ultracode-guide.html')

class Inventory(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.ids = []
        self.links = []

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if 'id' in attrs:
            self.ids.append(attrs['id'])
        if tag == 'a' and 'href' in attrs:
            self.links.append(attrs['href'])

    handle_startendtag = handle_starttag

def inventory(directory):
    result = {}
    for page in PAGES:
        parser = Inventory()
        parser.feed((directory / page).read_text(encoding='utf-8'))
        result[page] = {'ids': sorted(parser.ids), 'links': sorted(parser.links)}
    return result

def main():
    arg = argparse.ArgumentParser()
    arg.add_argument('mode', choices=('record', 'compare', 'compare-dist'))
    arg.add_argument('--directory', type=Path, default=Path('.'))
    arg.add_argument('--baseline', type=Path, default=Path('docs/vue-tailwind-lab-evidence/anchor-baseline.json'))
    args = arg.parse_args()
    current = inventory(Path('dist') if args.mode == 'compare-dist' else args.directory)
    if args.mode == 'record':
        args.baseline.write_text(json.dumps(current, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
        print(f'Recorded {len(current)} pages to {args.baseline}')
        return
    baseline = json.loads(args.baseline.read_text(encoding='utf-8'))
    total = 0
    for page in PAGES:
        for kind in ('ids', 'links'):
            missing = collections.Counter(baseline[page][kind]) - collections.Counter(current[page][kind])
            count = sum(missing.values())
            total += count
            print(f'{page}: missing {kind}: {count}')
            for value, occurrences in sorted(missing.items()):
                print(f'  {value!r}: {occurrences}')
            if count:
                print(f'  {page}: 修正：補回上列 {kind}（src/pages、src/components）；確定是刻意移除並經核准，才更新基線 {args.baseline}')
    print(f'Total missing: {total}')
    if total:
        raise SystemExit(1)

if __name__ == '__main__':
    main()
