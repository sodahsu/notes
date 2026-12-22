# Design

## 換頁
`head` 內放三件事：底色、`@view-transition`（僅 `prefers-reduced-motion: no-preference`，150ms）、speculation rules（`prerender`、`eagerness: moderate`，以 `selector_matches` 選站內相對連結；實測 `href_matches: "./*"` 一條都比不到）。樣式由建置直接寫成 `<link>`，不靠 JavaScript 插入。

量測：每個請求模擬延遲 100ms，點擊到目的頁 h1 繪出的中位數（ms），Chromium 用 puppeteer（Playwright 連線時會停用 prerender）。

| 情境 | 改前（Nuxt）首次／重訪 | 改後首次／重訪 |
|---|---|---|
| Chromium，不停留就點 | 118／20 | 219／177 |
| Chromium，停留 300ms | 36／18 | 140／120 |
| WebKit | 33–89／31–36 | 231–242／22–24 |

取捨：有 prerender 時，view transition 本身固定約 90ms（轉場時間設 0 或 0.4s 都一樣）。拿掉 `@view-transition`、只留 prerender，停留後點擊約 22–35ms，不閃白改靠瀏覽器的 paint holding。本次照需求保留 view transition。

## 樣式隔離與 HUB-15
一般多頁各自載入全站樣式與該頁 `page.css`，不需要前綴。橘帶動畫以 PostCSS 外掛在輸出時移除，不改 `src/styles`。

## 發布
`build.yml` 是唯一建置點，其餘工作下載 `notes-static-candidate`。parity／visual 與發布補丁閘門是拿上一版當基準的雙軌工具，沒有補丁後任何內容改動都會紅，故移除；保留 `verify-candidate`、`verify-live`、產物檢查與瀏覽器測試。

## 移除的測試
- history-budget（3 項）：client router 的 History API 配額，多頁導覽不呼叫 pushState。
- shared-source（1 項）：檢查 Nuxt 頁面匯入共用元件與產生目錄。
- 常駐外殼、單一文件、`router.push`、navigation prefetch 等斷言：改成多頁版的同一意圖。
