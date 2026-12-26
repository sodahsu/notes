import { createSSRApp } from 'vue';
import './styles/main.css';
import { pages } from './pages.js';
import { scheduleAnalytics } from './analytics.js';
const modules = import.meta.glob('./pages/*/Page.vue');
const entry = pages.find(([filename]) => filename === document.documentElement.dataset.page);
if (entry) {
  const load = modules[entry[1].replace('/src/', './')];
  if (!load) throw new Error(`Page module missing: ${entry[1]}`);
  load().then(({ default: Page }) => {
    createSSRApp(Page).mount('#app');
    // 靜態 HTML 一到就可見；自動化測試要靠這個標記分辨互動是否已接上。
    document.documentElement.dataset.ready = 'true';
  });
}

// Native <details> stays usable without JS; with JS, a hash pointing inside a collapsed one opens it.
const openForHash = () => {
  let target = null;
  try { target = document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch { /* malformed hash */ }
  let opened = false;
  for (let d = target?.closest('details'); d; d = d.parentElement?.closest('details')) {
    opened ||= !d.open;
    d.open = true;
  }
  // The browser scrolled before the content had its final height.
  if (!opened) return;
  target.scrollIntoView();
  // 網站字體還沒到時，上方文字用備用字體排版，換上後高度會變；讀者還沒捲走才重新對齊。
  if (document.fonts.status === 'loading') document.fonts.ready.then(() => {
    if (Math.abs(target.getBoundingClientRect().top) < 48) target.scrollIntoView();
  });
};
window.addEventListener('hashchange', openForHash);
// Following the current hash again fires no hashchange, so reopen on the click itself.
document.addEventListener('click', event => {
  const link = event.target.closest?.('a[href]');
  if (link?.hash && link.href === location.href) setTimeout(openForHash);
});
// 跳至主要內容（HUB-11）：自己移焦點。404 頁有 <base>，照著網址走會重新載入別的位址。
document.addEventListener('click', event => {
  if (!event.target.closest?.('a.skip')) return;
  const main = document.querySelector('main');
  if (!main) return;
  event.preventDefault();
  main.scrollIntoView();
  main.focus({ preventScroll: true });
});
// 打開章節列時網址換成那一章（不新增瀏覽紀錄）：重新整理、分享，或按上一頁卻整頁重新載入時，都回到打開的章節。
document.addEventListener('click', event => {
  const row = event.target.closest?.('.chapter-row > summary')?.parentElement;
  if (row?.id && !row.open) history.replaceState(history.state, '', '#' + row.id);
});
openForHash();
scheduleAnalytics();
