# Nuxt SSG pilot (#33)

隔離實驗；不修改現行網站建置、正式發布或首頁定位。現行 src 仍為教材真相來源，prepare 以可失敗的 adapter 產生兩頁，避免另養一份教材。全站遷移時改成原生 Nuxt 頁面與共用元件，移除暫時 adapter。

- Node 22、pnpm 10.34.9、Nuxt 4.6.3、Tailwind 4.3.5。固定直接依賴；lockfile 由首次實際 CI 產生並入庫，後續只允許 frozen install。
- 在 repo root：npm ci && npm run build（既有站的隔離基線）。
- 改了建置輸入後執行 `npm run release-patch` 重產發布閘門補丁；此閘門以 HEAD 為準，請先提交建置輸入變更。
- 在 pilot/nuxt：pnpm install --frozen-lockfile；pnpm generate；node scripts/stage.mjs；pnpm exec playwright install chromium webkit；pnpm test。
- 預覽 site/（以 HTTP 掛載，網址 /notes/learning.html）；stage 僅覆蓋兩頁，其他頁原樣 fallback，不發布。
- 無 JS 仍有靜態內容；兩個已遷移頁用 NuxtLink；其餘原網址為原生連結。沒有 SPA fallback，舊首頁與鏡像保持相同。
- 測試包括 SSG、canonical、路由切換 document request、layout DOM identity、query/hash、返回、慢速資源、JS disabled、Chromium/WebKit。截圖是穩態證據，不是完整錄影；iOS Safari 真人試用與逐像素 parity 尚需完成。

### 已知相容性
Nuxt 4.5+ prerendered route restoration（#35355、#36429）可能在 hydration 期間先清除 query/hash。試點兩頁內容不依賴 query/hash，故以限縮於相同 pathname 的 client plugin 在 router 初始化前暫時省略 payload.path（在 app:beforeMount 還原）；未更改靜態 HTML 或 canonical。不自行拼接 query/hash；以 Nuxt 4.6.3 router source 為依據。依 Chromium/WebKit regression 驗證，確認上游修復後移除。

測試版本：Playwright 1.57.0（pilot 專用，root 不變）；#43949 上游修正歷史導覽後 WebKit crash，Notes 仍須以原失敗案例重跑。所有框架容器 ID 以明確類型與位置辨識，保留教材錨點比對。

## Shared-source follow-up
兩頁透過 `@notes-source` 直接 import `src/pages/*/Content.vue`，共用 SiteLink、Hero、PageHeader、NextTopic 與 SiteFooter。prepare 僅處理舊站 CSS 作用域與 head metadata，不再複製或正規表示式改寫 Vue。待全部路由驗收後再移除 CSS/head 轉接。此 PR 為 #53 的 stacked draft，先驗證既有及試點輸出，不擴大已遷移頁數。

## Codex third-route follow-up
Codex 原生 Content/PageBar 共用來源、路由 registry 及 Nuxt layout 已新增。保留原 Codex legacy nav、footer、head theme-color、靜態教材與全部 URL；head/page CSS 依 route 隔離並取消既有 Hero 自動動畫。既有兩頁 regression 和 SSG parity 不移除，新增八項 Codex browser tests。Stacked draft，須 #55 和本 PR 綠燈、視覺實機驗收後才可擴大；尚未發布。

## All-lessons candidate
Six authored pages and legacy mirror now registered; home uses index.html with / and compatibility alias. Preserve page wrappers, original CSS, body/heading/anchor/metadata and current page-specific navigation. No redesign. The CSS/head adapter remains until visual review, and staged assets still come from baseline. All gates must pass; not production.
