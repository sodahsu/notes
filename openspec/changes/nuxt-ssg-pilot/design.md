# ADR: Nuxt SSG, same URLs, persistent shell

- 現行 dev：Vite + Vue 3 + Tailwind v4 + npm；build 使用 Vue server renderer，六頁及鏡像。選擇 Nuxt 4 SSG 而不是 SPA-only，保留無 JS 內容。
- Nuxt 4.6.3、Tailwind 4.3.5、pnpm 10.34.9、Node 22；官方來源：https://tailwindcss.com/docs/installation/framework-guides/nuxt 、https://nuxt.com/docs/4.x/getting-started/prerendering 、https://nuxt.com/docs/4.x/getting-started/routing 。相容性由真實 install/generate 確認。
- app.baseURL /notes/，_nuxt-pilot 資產獨立。檔案式路由明確 path 為 .html，禁用 payload extraction 避免 .html 檔與 payload 目錄衝突；由實際產物驗證。Layout 持續存在，NuxtLink 僅兩頁客戶端導覽，其餘仍是原生 href。頁面 CSS 以 data-page 限定避免跨頁污染。
- URL map: /notes/learning.html → /learning.html → learning.html；/notes/luna-ultracode-guide.html → /luna-ultracode-guide.html → luna-ultracode-guide.html。/notes/、index.html、guide.html、claude-guide.html、codex-models.html、orca-openspec-designer-guide-with-ui.html 保留原 dist（根及 index 為同一入口）。不得覆蓋首頁或變更 sitemap。
- 目前試點以獨立 package + CI，維持 root npm 流程；不是全站 pnpm 遷移。lockfile 由 CI bootstrap 取得，未提交前不可合併。回復直接移除 pilot，不會改正式站。
- 下一階段：CI、舊版視覺逐像素比對、完整教材與互動契約、SEO 正負測試、全部路由/資源、真實 WebKit/iOS、首頁獨立決策、正式部署需人工核准。
