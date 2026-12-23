import { readFileSync as fsReadFileSync } from 'node:fs';
import { resolve, basename, dirname, sep } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const htmlRoot = process.env.TEST_HTML_ROOT ? resolve(process.env.TEST_HTML_ROOT) : resolve(root, 'dist');
export function pagePath(path) {
  const original = path instanceof URL ? fileURLToPath(path) : String(path);
  const absolute = resolve(original);
  return absolute.startsWith(root + sep) && dirname(absolute) === root && /\.html$/.test(absolute) ? resolve(htmlRoot, basename(absolute)) : original;
}
// 建置時為指令的 --選項 加上的不換行標籤（vite.config.js）不改畫面文字，比對頁面原文前先拿掉。
export function readFileSync(path, ...args) {
  const target = pagePath(path), content = fsReadFileSync(target, ...args);
  return typeof content === 'string' && String(target).endsWith('.html')
    ? content.replace(/<span class="whitespace-nowrap">(--[a-z][\w-]*)<\/span>/g, '$1') : content;
}
export function pageUrl(path) { return pathToFileURL(pagePath(resolve(path))).href; }
export function browserOptions(options = {}) { return process.env.PW_CHANNEL ? { ...options, channel: process.env.PW_CHANNEL } : options; }
