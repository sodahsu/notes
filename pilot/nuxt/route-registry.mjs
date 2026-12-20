/** @type {readonly {folder:string, filename:string, path:string, topic:string, redirect?:string}[]} */
// redirect：舊網址轉址頁（HUB-23），載入後即前往目標頁，不參與頁面間轉場測試。
export const pilotRoutes = [
  { folder:'learning', filename:'learning.html', path:'/learning.html', topic:'hub' },
  { folder:'luna-ultracode', filename:'luna-ultracode-guide.html', path:'/luna-ultracode-guide.html', topic:'codex', redirect:'codex-models.html' },
  { folder:'codex-models', filename:'codex-models.html', path:'/codex-models.html', topic:'codex' },
  { folder:'index', filename:'index.html', path:'/index.html', topic:'orca', aliases:['/','/orca-openspec-designer-guide-with-ui.html'] },
  { folder:'guide', filename:'guide.html', path:'/guide.html', topic:'orca' },
  { folder:'claude-guide', filename:'claude-guide.html', path:'/claude-guide.html', topic:'claude' },
];
export const routeFor = path => pilotRoutes.find(route => route.path===path || route.aliases?.includes(path));

