# Tasks：Vue + Tailwind lab 風格改版

- [x] 1. Vite + Vue 3 + Tailwind 骨架、`src/pages.js` 頁面登記與預先產生腳本（`npm run build` 輸出 `dist/`）
- [x] 2. 共用 token 與元件（SiteNav、Hero、SectionHeading、Card、Callout、Accordion 以原生 details、CodeBlock、PromptCopy、ModelReasoningTable、NextTopic、SiteFooter）與原生表格 `.lab-table`
- [x] 3. 六頁遷移（learning、index 含相容鏡像、guide、claude-guide、codex-models、luna-ultracode-guide），內容零刪減、id 與錨點不變
- [x] 4. id／錨點比對腳本缺漏為 0；`dist/index.html` 與 `dist/orca-openspec-designer-guide-with-ui.html` byte-identical
- [x] 5. 既有測試改讀 `dist/`，保留每條斷言語意；色票斷言改為新 token，移除舊頁相容分支
- [x] 6. `SPEC.md` HUB-01／06／14／15 與 `README.md`、`AGENTS.md` 同步
- [x] 7. `verify-guide.yml` 先 build 再測試；新增 `deploy-pages.yml`（原始交付；正式產物其後改由 Nuxt，CI 依 #85 更新）
- [x] 8. 自動及無 JS 驗證：#42 exact head 615133a，npm ci/build PASS、Node 55/55、smoke 6/6、readability 3/3、42 layout PASS、200% zoom PASS、Maple Mono PASS；anchor inventory 0 缺漏、mirror identical；`docs/vue-tailwind-lab-evidence/no-js-check.txt` 證實 learning/guide 內容完整及原生 details 操作。#43 CI run 48587795774。
- [x] 9a. 原始人工核准發布與 Pages 來源切換：#43 已發布，#45 記錄線上七頁 verify-live 通過（原始歷史證據，不是今日重新發布）。
- [ ] 9b. 代表讀者人工試讀（HUB-08）仍 NOT_RUN。
- [x] 9c. 依 #45 移除根目錄七個舊 HTML：原訂試讀通過後才移除，使用者 2026-12-23 同意不等試讀先移除。移除前後 `dist/` 逐檔相同；退回改用 `git revert`。

## 2026-12-13 清查
目前 dev e31791f；已知歷史證據補登，非重跑歷史版本。原始 Change 尚未完成，保留 active。原始 Vite Pages 發布契約已由 #33（Nuxt SSG）及 #85（main-only CI）演進；現行行為以 SPEC.md 與已歸檔 ci-release-governance 為準。
