# 頁面開發約定

每頁使用獨立的 `src/pages/<page-key>/`，頁面互不交叉 import；共用 Vue 元件放 `src/components/`，Tailwind 入口及設計 token 放 `src/styles/`。在 `src/pages.js` 每頁新增一行 `[輸出檔名, Vue 元件路徑, head 模板路徑]`，保留現有網址及 metadata。`Page.vue` 可包覆原有 HTML，但舊腳本不會因 `v-html` 自動執行：互動應以 Vue 元件實作，並確認無 JS 的內容完整。使用 Vue server renderer 預渲染，再由同源 Vite bundle hydrate；`npm run dev` 支援已登記頁面，其他頁面暫由根目錄提供。`npm run build` 在 `dist/` 產生靜態站並複製未遷移頁；首頁鏡像以 build 結果複製確保 byte-identical。從 dist 讀入的資源請使用相對路徑以支援 GitHub Pages 子目錄。

共用 `Hero` 的 `heroWords` 為純裝飾關鍵字陣列，未提供時只呈現橘帶與箭頭。建議：learning 為 `Claude / Orca / Codex / Luna`（空間不足時縮字級或分兩行）、index 為 `Orca`、guide 為 `Spec / Agent`、claude-guide 為 `Claude`、codex-models 為 `Sol / Terra / Luna`、luna 為 `Luna / Ultra`。
