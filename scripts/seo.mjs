// 分享中繼資料、JSON-LD 與 llms.txt 都從 seo-pages.json 產生，各頁 head 只留 title、description 等文字。
const escape = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&apos;');

export const pageUrl = (seo, name) => new URL(name === 'index.html' ? '' : name, seo.base).href;
export const imageUrl = (seo, name) => new URL(`og/${name.replace('.html', '.png')}`, seo.base).href;

function description(head, name) {
  const tag = head.match(/<meta\b[^>]*name="description"[^>]*>/)?.[0];
  const value = tag?.match(/content="([^"]*)"/)?.[1];
  // 不解 HTML 實體：出現時寧可讓建置失敗，避免 JSON-LD 與頁面寫法不同。
  if (!value || value.includes('&')) throw new Error(`${name}: description missing or contains an entity；修正：在 src/pages 中該頁的 head.html 填寫不含 & 實體的 meta description`);
  return value;
}

function jsonLd(seo, name, text) {
  const meta = seo.meta[name];
  const url = pageUrl(seo, name);
  const website = { '@id': `${seo.base}#website` };
  const graph = [{
    '@type': meta.type,
    '@id': meta.type === 'WebSite' ? website['@id'] : `${url}#resource`,
    url,
    name: meta.name,
    description: text,
    inLanguage: 'zh-Hant-TW',
    image: imageUrl(seo, name),
    audience: meta.audience.map(audienceType => ({ '@type': 'Audience', audienceType })),
    ...(meta.type === 'WebSite' ? {} : { isPartOf: website }),
  }];
  const trail = [];
  for (let page = name; page; page = seo.meta[page].parent) trail.unshift(page);
  if (trail.length > 1) graph.push({
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((page, index) => ({ '@type': 'ListItem', position: index + 1, name: seo.meta[page].name, item: pageUrl(seo, page) })),
  });
  // `<` 轉成 \u003c，內容出現 </script> 也不會提早結束標籤。
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replaceAll('<', '\\u003c');
}

// 轉址頁沒有 meta 條目，不附任何分享圖或結構化資料。
export function seoHead(seo, name, head) {
  const meta = seo.meta[name];
  if (!meta) return '';
  const image = imageUrl(seo, name);
  const tags = [
    ['property', 'og:image', image],
    ['property', 'og:image:width', '1200'],
    ['property', 'og:image:height', '630'],
    ['property', 'og:image:alt', `${meta.name}：${meta.ogNote}`],
    ['property', 'og:locale', 'zh_TW'],
    ['property', 'og:site_name', seo.siteName],
    ['name', 'twitter:card', 'summary_large_image'],
  ].map(([key, id, content]) => `<meta ${key}="${id}" content="${escape(content)}">`).join('');
  return `${tags}<script type="application/ld+json">${jsonLd(seo, name, description(head, name))}</script>`;
}

export function llmsText(seo, heads) {
  const link = name => `- [${seo.meta[name].name}](${pageUrl(seo, name)}): ${description(heads.get(name), name)}`;
  const topics = seo.llms.topics.map(topic => `## ${topic.name}\n\n適合對象：${topic.audience}\n\n${topic.pages.map(link).join('\n')}`);
  return [`# ${seo.siteName}`, `> ${seo.llms.summary}`, `## 學習中心\n\n${link('learning.html')}`, ...topics].join('\n\n') + '\n';
}
