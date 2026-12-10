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
