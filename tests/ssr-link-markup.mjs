// Vue SSR slot boundaries are comments, not authored markup. Ignore only
// those exact markers; preserve href, class, text, element order and counts.
export function stripSlotBoundaries(markup) {
  return markup.replace(/<!--(?:\[|\])-->/g, '');
}
export function readTaskCards(markup) {
  return [...stripSlotBoundaries(markup).matchAll(/<a\b([^>]*)><strong>([^<]+)<\/strong><span>([^<]+)<\/span><\/a>/g)]
    .flatMap(([full,attrs,label,situation]) => {
      const classes=attrs.match(/(?:^|\s)class="([^"]*)"/)?.[1].split(/\s+/) ?? [];
      if(!classes.includes('task-card')) return [];
      const href=attrs.match(/(?:^|\s)href="([^"]+)"/)?.[1];
      return [{href,label,situation}];
    });
}
