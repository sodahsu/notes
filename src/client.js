import { createSSRApp } from 'vue';
import './styles/main.css';
import { pages } from './pages.js';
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
  if (opened) target.scrollIntoView();
};
window.addEventListener('hashchange', openForHash);
// Following the current hash again fires no hashchange, so reopen on the click itself.
document.addEventListener('click', event => {
  const link = event.target.closest?.('a[href]');
  if (link?.hash && link.href === location.href) setTimeout(openForHash);
});
openForHash();
