// 全站字體（HUB-06）：Maple Mono 繁體中文版。原檔在 src/fonts/，由 scripts/make-fonts.py 產生。
// 原檔有一萬五千字、每個約 3 MB，所以建置時只留站上出現的字；改文案不必另外處理字體。
// 每個字重再拆兩份：「首屏字」預載，「其餘字」排版用到才下載。兩份一起預載會讓慢速手機的大標晚兩秒多才定版。
import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import subsetFont from 'subset-font';

const files = { 'maple-regular': '100 500', 'maple-bold': '600 900' };
// 每頁開頭這麼多個可見字裡的漢字算首屏字：導覽、大標、橘帶和第一段內容。
// 從 HTML 推算，改文案自己跟著更新，建置機器也不用開瀏覽器。
const OPENING = 400;
const han = /\p{Script=Han}/u;

// 不叫 Maple Mono：電腦裝過同名字體時，Safari 會混用電腦裡那份，字距和標點就變了。
// fallback：最多等 0.1 秒，快取裡有字體時換頁不會先閃一次系統字；太慢就先用系統字，讓人看得到內容。
// 其餘字用 swap：下載中的字體會讓同字重的整段字一起空白，首屏不能等它；晚到也照樣換上，同一頁才不會混兩種字體。
// faces 不給時是一個字重一個完整檔（開發伺服器、分享圖）。
export const fontHead = (url, faces = Object.entries(files).map(([name, weight]) => ({ name, weight, preload: true }))) =>
  faces.filter(face => face.preload).map(({ name }) => `<link rel="preload" href="${url(name)}" as="font" type="font/woff2" crossorigin>`).join('')
  + `<style>${faces.map(({ name, weight, range, preload }) => `@font-face{font-family:"Notes Maple";font-weight:${weight};font-display:${preload ? 'fallback' : 'swap'};src:url("${url(name)}") format("woff2")${range ? `;unicode-range:${range}` : ''}}`).join('')}</style>`;

const opening = html => [...html.slice(html.indexOf('<body'))
  .replace(/<(script|style|noscript|template)\b[\s\S]*?<\/\1>|<!--[\s\S]*?-->|<[^>]*>|\s+/g, '')].slice(0, OPENING).join('');

// 非漢字（英數、標點、符號）全放首屏份：字數少，而且相鄰標點要在同一個字體檔裡，瀏覽器才會收緊。
export function splitText(pages, extra) {
  const early = new Set(pages.map(opening).join(''));
  const all = [...new Set([...pages, ...extra].join(''))].sort((a, b) => a.codePointAt(0) - b.codePointAt(0));
  const isFirst = char => !han.test(char) || early.has(char);
  return { all, first: all.filter(isFirst), rest: all.filter(char => !isFirst(char)), isFirst };
}

// 中間只隔著站上沒用到的字就併成一段，每頁 <head> 少寫幾 KB。
export function unicodeRange({ all, isFirst }) {
  const spans = [];
  let open = false;
  for (const char of all) {
    const code = char.codePointAt(0);
    if (!isFirst(char)) open = false;
    else if (open) spans.at(-1)[1] = code;
    else { spans.push([code, code]); open = true; }
  }
  const hex = code => code.toString(16).toUpperCase();
  return spans.map(([from, to]) => `U+${hex(from)}${to > from ? `-${hex(to)}` : ''}`).join(',');
}

// 檔名帶內容雜湊：字一變檔名就變，瀏覽器不會拿舊字體配新文案。回傳要放進每頁 <head> 的字串。
export async function writeFonts(pages, extra, dir) {
  await mkdir(dir, { recursive: true });
  const split = splitText(pages, extra);
  const range = unicodeRange(split);
  const names = new Map();
  const build = async (source, key, text) => {
    const font = await subsetFont(await readFile(new URL(`../src/fonts/${source}.woff2`, import.meta.url)), text.join(''), { targetFormat: 'woff2', preserveNameIds: [0, 13, 14] });
    const file = `${key}-${createHash('sha256').update(font).digest('hex').slice(0, 8)}.woff2`;
    await writeFile(`${dir}/${file}`, font);
    names.set(key, file);
  };
  await Promise.all(Object.keys(files).flatMap(name => [build(name, `${name}-rest`, split.rest), build(name, name, split.first)]));
  // 同一個字重的兩份，後宣告的優先：其餘字不限範圍放前面，首屏字帶範圍放後面，範圍清單只要寫一次。
  const faces = Object.entries(files).flatMap(([name, weight]) => [{ name: `${name}-rest`, weight }, { name, weight, range, preload: true }]);
  return fontHead(name => `./fonts/${names.get(name)}`, faces);
}
