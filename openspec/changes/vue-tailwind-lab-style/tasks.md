# Tasks：Vue + Tailwind lab 風格改版

- [x] 1. Vite + Vue 3 + Tailwind 骨架、`src/pages.js` 頁面登記與預先產生腳本（`npm run build` 輸出 `dist/`）
- [x] 2. 共用 token 與元件（SiteNav、Hero、SectionHeading、Card、Callout、Accordion 以原生 details、CodeBlock、PromptCopy、ModelReasoningTable、NextTopic、SiteFooter）與原生表格 `.lab-table`
- [x] 3. 六頁遷移（learning、index 含相容鏡像、guide、claude-guide、codex-models、luna-ultracode-guide），內容零刪減、id 與錨點不變
- [x] 4. id／錨點比對腳本缺漏為 0；`dist/index.html` 與 `dist/orca-openspec-designer-guide-with-ui.html` byte-identical
- [x] 5. 既有測試改讀 `dist/`，保留每條斷言語意；色票斷言改為新 token，移除舊頁相容分支
- [x] 6. `SPEC.md` HUB-01／06／14／15 與 `README.md`、`AGENTS.md` 同步
- [x] 7. `verify-guide.yml` 先 build 再測試；新增 `deploy-pages.yml`（只在 push main，部署 `dist/`）
- [ ] 8. 驗證，結果標 PASS／FAIL／NOT_RUN：
  - `npm ci && npm run build`
  - `node --test tests/*.test.mjs`
  - `node --test tests/browser-smoke.mjs`（1280×800、390×844）
  - `node --test tests/browser-readability.mjs`
  - 關閉 JS 時 `dist/learning.html`、`dist/guide.html` 內容完整
- [ ] 9. 人工發布步驟：Pages 來源切換為 GitHub Actions、人工試讀；之後以後續 PR 移除根目錄舊 HTML
