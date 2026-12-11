# Nuxt SSG pilot (#33)

隔離實驗；不修改現行網站建置、正式發布或首頁定位。現行 src 仍為教材真相來源，prepare 以可失敗的 adapter 產生兩頁，避免另養一份教材。全站遷移時改成原生 Nuxt 頁面與共用元件，移除暫時 adapter。

- Node 22、pnpm 10.34.9、Nuxt 4.6.3、Tailwind 4.3.5。固定直接依賴；第一次 CI 產生 lockfile 供審查，正式合併前必須提交並只允許 frozen install。
- 在 repo root：npm ci && npm run build（既有站的隔離基線）。
- 在 pilot/nuxt：pnpm install --lockfile-only（只在首次建立 lockfile）；pnpm install --frozen-lockfile；pnpm generate；node scripts/stage.mjs；pnpm exec playwright install chromium webkit；pnpm test。
- 預覽 site/（以 HTTP 掛載，網址 /notes/learning.html）；stage 僅覆蓋兩頁，其他頁原樣 fallback，不發布。
- 無 JS 仍有靜態內容；兩個已遷移頁用 NuxtLink；其餘原網址為原生連結。沒有 SPA fallback，舊首頁與鏡像保持相同。
- 測試包括 SSG、canonical、路由切換 document request、layout DOM identity、query/hash、返回、慢速資源、JS disabled、Chromium/WebKit。截圖是穩態證據，不是完整錄影；iOS Safari 真人試用與逐像素 parity 尚需完成。
