# 收回 Nuxt，正式站改由 Vite 單一建置產出

## Why
Nuxt 是 #33／#51 為了換頁不閃白而導入的過渡架構。實際運作後，代價高於收益：
- 同一份教材有 Vite 與 Nuxt 兩套建置、兩份 lockfile（npm 與 pnpm），改版面要維護 CSS 前綴轉換、發布補丁與 parity／visual 雙軌閘門。
- 站點是內容導向的靜態多頁，不需要 client router；為它引入的常駐外殼、History API 節流與 hydration 修正都是框架本身帶來的問題。
- 換頁不閃白的需求，瀏覽器原生能力（head 內樣式、speculation rules、跨文件 view transition）已能處理。

## What Changes
- `npm run build` 產生的 `dist/` 就是正式發布的完整網站；移除 `pilot/nuxt` 與雙軌機制。
- 換頁改用瀏覽器原生能力，不支援者退回一般換頁。
- CI 整條流程只建置一次，部署驗證過的同一份產物；稽核與體積預算改量根目錄 npm 與 `dist/`。
- 畫面、網址、錨點與教材內容不變。

## Impact
- SPEC：HUB-06、HUB-07、HUB-15、SEO-01～03。
- 取代 `nuxt-ssg-pilot` 的架構決定；該 Change 保留作歷史紀錄。
- 代價：首次造訪某頁的換頁比 Nuxt 慢（見 design.md 量測）。
