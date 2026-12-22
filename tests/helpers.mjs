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
export function readFileSync(path, ...args) { return fsReadFileSync(pagePath(path), ...args); }
export function pageUrl(path) { return pathToFileURL(pagePath(resolve(path))).href; }
export function browserOptions(options = {}) { return process.env.PW_CHANNEL ? { ...options, channel: process.env.PW_CHANNEL } : options; }
