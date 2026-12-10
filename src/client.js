import { createSSRApp } from 'vue';
import './styles/main.css';
import { pages } from './pages.js';
const modules = import.meta.glob('./pages/*/Page.vue');
const entry = pages.find(([filename]) => filename === document.documentElement.dataset.page);
if (entry) {
  const load = modules[entry[1].replace('/src/', './')];
  if (!load) throw new Error(`Page module missing: ${entry[1]}`);
  load().then(({ default: Page }) => createSSRApp(Page).mount('#app'));
}

// Native <details> stays usable without JS; with JS, a hash pointing inside a collapsed one opens it.
const openForHash = () => {
  let target = null;
  try { target = document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch { /* malformed hash */ }
  for (let d = target?.closest('details'); d; d = d.parentElement?.closest('details')) d.open = true;
};
window.addEventListener('hashchange', openForHash);
openForHash();
