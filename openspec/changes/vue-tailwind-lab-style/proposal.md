# 全站改用 Vue 3 + Tailwind CSS 預先產生靜態 HTML，並換成 editorial「lab」風格

- depends_on：無
- 規格權威：`SPEC.md`（HUB-01、HUB-06、HUB-11、HUB-14、HUB-15、HUB-10）

## Why

現行六頁各自內嵌 CSS 與腳本，改視覺要逐頁複製貼上，共用元件（導覽、Hero、表格、Accordion）也容易走樣。米色海報風格需要換成更冷靜、高對比的 editorial「lab」風格，並以共用 token 與元件維持一致。

## What Changes

- 以 Vite + Vue 3 + Tailwind CSS 在 build 時預先產生每頁完整靜態 HTML 到 `dist/`（不做純 SPA、不從 CDN 載入 Vue／Tailwind）；互動由同源打包 JS hydrate。
- 視覺換成 lab 色票與版面（HUB-06、HUB-15）：#E4E4E2／#F4F4F2／#111111／#4A4A48／#C4C4C1，橘紅 #FF4A1C 僅大面積、小字橘色 #A82C0C；直角、無陰影、無漸層。
- 規格：HUB-01／06／11／14／15 改寫；「核心 HTML 不依賴外部腳本」改為「同源打包 JS 可、第三方 JS 不可」（GA4 例外見 `openspec/specs/hub-analytics/spec.md`）。
- CI：`verify-guide.yml` 先 `npm ci && npm run build` 再測試；browser 測試用 Playwright 自帶 Chromium。
- 部署：新增 `deploy-pages.yml`（upload-pages-artifact＋deploy-pages，只在 push main 觸發，部署 `dist/`）。
- 文件：README「視覺與字體」「開發方式」、AGENTS 驗證段落。

## 不在範圍

- 刪減任何教材文字、章節、id、錨點或互動（內容零刪減）。
- 新增完成勾選、進度、儲存、評分或解鎖（HUB-10 不變）。
- 修改 GitHub repo 設定（Pages 來源由分支切到 Actions 為人工發布步驟）。
- 刪除根目錄舊 HTML：Pages 仍從分支根目錄發布，切換來源後再以後續 PR 移除。

## 影響

- 角色：所有讀者；無權限差異。
- 資料與狀態：純靜態內容，不讀寫瀏覽器儲存。
- 發布：合併 main 前須人工切換 Pages 來源為 GitHub Actions 並試讀。
