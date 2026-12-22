# Design

## 換頁
`head` 內放三件事：底色、`@view-transition`（僅 `prefers-reduced-motion: no-preference`，150ms）、speculation rules（`prerender`、`eagerness: moderate`，以 `selector_matches` 選站內相對連結；實測 `href_matches: "./*"` 一條都比不到）。樣式由建置直接寫成 `<link>`，不靠 JavaScript 插入。

量測：每個請求模擬延遲 100ms、可快取，點擊到目的頁 h1 繪出的時間，格式為中位數（最大值）ms。首次為四頁各第一次造訪（4 筆，其中 learning 是起始頁、已在快取），重訪為其後兩輪（8 筆）。Chromium 用 puppeteer（Playwright 連線時會停用 prerender），WebKit 用 Playwright。

| 情境 | 改前（Nuxt）首次／重訪 | 改後首次／重訪 |
|---|---|---|
| Chromium，不停留就點（有 prerender） | 119（134）／19（25） | 227（234）／176（185） |
| Chromium，停留 300ms（有 prerender） | 29（35）／18（29） | 140（140）／118（128） |
| WebKit，不停留就點（無 prerender） | 96（106）／37（67） | 231（283）／20（36） |
| WebKit，停留 300ms（無 prerender） | 49（94）／39（64） | 231（281）／23（39） |

閃白：Chromium screencast 改後 207 個畫格、改前 36 個畫格，沒有任何一格缺導覽列；錄影時 prerender 會停用，所以 prerender 啟用後的畫格未驗證。`tests/browser-transitions.mjs` 另在 Chromium 與 WebKit 檢查每個新文件最初 5 個畫格有樣式、導覽與標題。

取捨：有 prerender 時，view transition 本身固定約 90ms（轉場時間設 0 或 0.4s 都一樣）。拿掉 `@view-transition`、只留 prerender，停留後點擊約 22–35ms，不閃白改靠瀏覽器的 paint holding。本次照需求保留 view transition。

## 樣式隔離與 HUB-15
一般多頁各自載入全站樣式與該頁 `page.css`，不需要前綴。橘帶動畫以 PostCSS 外掛在輸出時移除，不改 `src/styles`。

## 發布
`build.yml` 是唯一建置點，其餘工作下載 `notes-static-candidate`。parity／visual 與發布補丁閘門是拿上一版當基準的雙軌工具，沒有補丁後任何內容改動都會紅，故移除；保留 `verify-candidate`、`verify-live`、產物檢查與瀏覽器測試。

## 移除的測試
- history-budget（3 項）：client router 的 History API 配額，多頁導覽不呼叫 pushState。
- shared-source（1 項）：檢查 Nuxt 頁面匯入共用元件與產生目錄。
- 常駐外殼、單一文件、`router.push`、navigation prefetch 等斷言：改成多頁版的同一意圖。
