// 全站字體（HUB-06）：Maple Mono 繁體中文版。原檔在 src/fonts/，由 scripts/make-fonts.py 產生。
// 原檔有一萬五千字、每個約 3 MB，所以建置時只留站上出現的字；改文案不必另外處理字體。
import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import subsetFont from 'subset-font';

const files = { 'maple-regular': '100 500', 'maple-bold': '600 900' };

// 不叫 Maple Mono：電腦裝過同名字體時，Safari 會混用電腦裡那份，字距和標點就變了。
// fallback：最多等 0.1 秒，快取裡有字體時換頁不會先閃一次系統字；太慢就先用系統字，讓人看得到內容。
export const fontHead = url => Object.keys(files).map(name => `<link rel="preload" href="${url(name)}" as="font" type="font/woff2" crossorigin>`).join('')
  + `<style>${Object.entries(files).map(([name, weight]) => `@font-face{font-family:"Notes Maple";font-weight:${weight};font-display:fallback;src:url("${url(name)}") format("woff2")}`).join('')}</style>`;

// 檔名帶內容雜湊：字一變檔名就變，瀏覽器不會拿舊字體配新文案。
export async function writeFonts(text, dir) {
  await mkdir(dir, { recursive: true });
  const names = new Map(await Promise.all(Object.keys(files).map(async name => {
    const font = await subsetFont(await readFile(new URL(`../src/fonts/${name}.woff2`, import.meta.url)), text, { targetFormat: 'woff2', preserveNameIds: [0, 13, 14] });
    const file = `${name}-${createHash('sha256').update(font).digest('hex').slice(0, 8)}.woff2`;
    await writeFile(`${dir}/${file}`, font);
    return [name, file];
  })));
  return name => `./fonts/${names.get(name)}`;
}
