# 依賴稽核、體積與 Lighthouse 基線（Refs #33）

量測日期 2026-12-13，基準 commit 為 dev `0570de2` 加上本 PR。目的：讓「效能有沒有退步」「依賴有沒有新風險」有可比對的數字；**沒有這份基線，不得宣稱效能提升**。

## 1. 依賴漏洞與授權（自動化，CI：`.github/workflows/baselines.yml` 的 `audit`）

指令：`node scripts/dependency-audit.mjs`（需先 `npm ci`、`cd pilot/nuxt && pnpm install --frozen-lockfile`）。

- 漏洞：根目錄跑 `npm audit`，`pilot/nuxt` 跑 `pnpm audit`。**high 以上**且不在 `security/audit-allowlist.json` 即失敗。allowlist 每項必須有理由與到期日；到期、或 advisory 已消失但項目還在，同樣失敗，避免變成永久豁免。#85 起僅 main push 發布時自動稽核；已取消每週排程。未發布期間請手動執行 `node scripts/dependency-audit.mjs`（先完成兩套依賴安裝），新公告不一定即時被發現。
- 授權：離線讀已安裝套件的 `package.json`，不在 `security/license-policy.json` 的 allow 清單即失敗；例外以套件名列出並附理由。

### 2026-12-13 結果

| 範圍 | 套件數 | 漏洞 | 授權 |
|---|---|---|---|
| 根目錄 npm（舊 Vite 基線） | 54 | 0 | MIT 45、Apache-2.0 3、BSD 2、ISC 1、BlueOak 1、MPL-2.0 2 |
| `pilot/nuxt` pnpm（正式站） | 505 | 33：high 21、moderate 10、low 2 | MIT 433、ISC 26、Apache-2.0 16、BlueOak 12、BSD 11、MPL-2.0 2、其餘 CC0／CC-BY／雙授權 |

- **high 21 筆全部來自同一個套件 `tar@7.5.24`**，路徑為 `nuxt › @nuxt/nitro-server › nitropack › @vercel/nft › @mapbox/node-pre-gyp › tar`（修正版本 ≥ 8.0.0）。它只在建置機解壓原生二進位，不處理外部 tarball、不進入發布產物，因此列入 allowlist，到期日 2027-03-13，待 nuxt 上游升級。
- **2026-12-23 更新**：`pilot/nuxt/package.json` 以 `pnpm.overrides` 指定 `tar@8.1.12`，high 由 21 降為 0，allowlist 的 tar 項目全數移除；剩 2 筆 moderate（`minimatch`）。`@mapbox/node-pre-gyp` 上游改用 tar 8 以上後，刪除這項 override。
- moderate／low 未擋 CI，但**值得處理**：`nuxt` 與 `@nuxt/*` 4.6.3 有 6 筆公告，修正版本都是 **4.6.4**（patch 升級，風險低）；另有 `minimatch` 2 筆。本 PR 不升級，建議另開 PR 升 nuxt 4.6.4，並確認 SSG 閘門全綠。
- 授權：兩邊皆無強 copyleft。`(BSD-3-Clause OR GPL-2.0)` 為雙授權，可擇 BSD。唯一弱 copyleft 是 `lightningcss`（MPL-2.0，Tailwind v4 的建置期工具，未修改、不隨站發布），列為例外。

## 2. 體積基線（自動化，main 發布入口呼叫 `size` job）

指令：`cd pilot/nuxt && pnpm build:static && cd ../.. && node scripts/size-baseline.mjs`。預算在 `size-baseline.json` 的 `budget`，為實測 ×1.1 進位到 KiB；超過即失敗。**刻意接受體積增加時**，在同一 PR 以 `--write` 重寫並在 PR 說明原因。

| 指標 | 實測 |
|---|---|
| 站點總大小（47 檔） | 2,863,561 B（約 2.73 MiB） |
| JS 總計 | 742,223 B（gzip 297,289） |
| CSS 總計 | 134,824 B（gzip 19,921） |
| HTML 總計 | 617,579 B |
| 圖片 | 1,368,166 B（`claude-guide-assets` 截圖為主） |

最大檔案：`guide.html` 337,183 B、`_nuxt-pilot/7vNyxGxR.js` 268,286 B、`C7z8NcfR.js` 215,032 B、`claude-guide.html` 202,460 B、`Dz1v0R_9.js` 197,261 B、`entry.*.css` 130,172 B。

各頁（HTML 參照的 JS／CSS，含 modulepreload；gzip 後）：

| 頁面 | HTML | JS | CSS |
|---|---|---|---|
| index（首頁） | 5.3 KB | 83.7 KB | 19.5 KB |
| learning | 3.9 KB | 81.6 KB | 19.5 KB |
| claude-guide | 51.4 KB | 152.1 KB | 19.5 KB |
| codex-models | 5.5 KB | 83.1 KB | 19.5 KB |
| luna-ultracode-guide | 5.7 KB | 82.7 KB | 19.5 KB |
| guide | 202.5 KB | 199.3 KB | 19.5 KB |

觀察：每頁的 CSS 都是同一份 130 KB（gzip 19.5 KB），共用 Nuxt／Vue 執行期約 80 KB gzip；`guide.html` 的 HTML 本身 gzip 後仍有 200 KB，壓縮率偏低，是之後最值得查的一處。完整數字見 `size-baseline.json`。

## 3. Lighthouse 基線（手動，不接 CI）

為什麼不接 CI：分數受機器效能影響，同一頁重跑 performance 可差 5～10 分（guide 實測 67／73／73），放進 CI 會產生誤報。改為每次較大的版面或依賴變更後手動重跑並更新本節。

手動步驟：

1. `cd pilot/nuxt && pnpm build:static`
2. `cd site && python3 -m http.server 4173 --bind 127.0.0.1`（必須從 `site` 啟動，網址帶 `/notes/`）
3. `CHROME_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" npx lighthouse@13.8.0 http://127.0.0.1:4173/notes/<頁面> --chrome-flags="--headless=new" --only-categories=performance,accessibility,best-practices,seo`
4. 每頁跑 3 次取中位數。Lighthouse 為臨時執行（`npx`），不加入 repo 依賴。

2026-12-13 結果（Lighthouse 13.8.0、macOS 本機 Chrome、行動版預設節流、本機 HTTP、每頁 3 次取中位數）：

| 頁面 | Performance | Accessibility | Best Practices | SEO | LCP |
|---|---|---|---|---|---|
| 首頁 `/notes/` | 99 | 100 | 96 | 100 | 1.5 s |
| `learning.html` | 100 | 100 | 96 | 100 | 1.4 s |
| `guide.html` | 73 | 99 | 96 | 100 | 5.9 s |

三頁 CLS 皆為 0，TBT 小於 170 ms。

### 2026-12-13 修正後（Refs #33：favicon、guide 圖片外移、heading-order）

同一流程、同一台機器、每頁 3 次；括號內為原始三次（Performance／Best Practices）。

| 頁面 | Performance 中位數 | Best Practices 中位數 | Accessibility | LCP 中位數 |
|---|---|---|---|---|
| 首頁 | 99 → 100（88／99／99 → 100／100／100） | 96 → 96（三次 96 → 100／96／96） | 100 → 100 | 1.59 s → 1.51 s |
| `learning.html` | 100 → 100 | 96 → 100（三次皆 100） | 100 → 100 | 1.37 s → 1.38 s |
| `guide.html` | 71 → 80（68／72／71 → 80／98／76） | 96 → 96（三次 96 → 100／96／96） | 99 → 100 | 6.21 s → 4.84 s |

- **`favicon.ico` 404 已消除**：修正後 9 次量測都沒有 favicon 的 console 錯誤。Best Practices 仍有 96 的幾次，是本機 `python3 -m http.server` 在 Lighthouse 並行抓取時對 JS／CSS 回 `ERR_CONNECTION_RESET`（修正前的 learning 也有出現），屬量測環境雜訊，不是站點問題。
- **`guide.html` HTML 337 KB → 115 KB（gzip 207 KB → 35 KB）**：主因是 `src/pages/guide/problems.json` 內嵌一張 111 KB 的 base64 PNG，而該圖在 SSR 輸出的 `<img>` 與 `<noscript>` 各出現一次（約 222 KB，且 base64 幾乎無法壓縮）。圖片改成 `public/guide-assets/problem-orca-zh-ui.png`（83 KB 二進位，瀏覽器可獨立快取），畫面與內容不變。
- Performance 的變異仍大（76～98），剩餘原因尚未逐項驗證（推測為外部字型與約 200 KB gzip 的 JS 在模擬節流下的載入時間），本次沒有處理，屬另一項工作。
- Accessibility 100：hero 的 `h3`（緊接 `h1`）改為 `h2`，並以 inline style 維持原外觀（computed style 與文件高度與修正前相同）。

原始基線的發現（修正前，保留作紀錄）：

- **`favicon.ico` 回 404**，造成三頁 Best Practices 的 errors-in-console 扣分（96）。補一個 favicon 即可，本 PR 不改站點內容。
- **`guide.html` 效能偏低**：FCP／LCP 在 3～6 秒，主因是 337 KB 的 HTML 與 200 KB gzip 的 JS。這是現況紀錄，不是本 PR 要修的項目。
- `guide.html` Accessibility 99：heading-order 一項（標題層級跳級）。

限制：這是桌機本機量測加模擬節流，**不是真實使用者數據（field CWV）**；本機 HTTP 沒有 HTTPS 與 CDN 壓縮，正式站數字會不同。實體 iPhone Safari 仍為 NOT_RUN。

## 4. 待裁示（只評估，未實作）

**lint／typecheck：建議不加，在 #33 寫明「不適用」。** 站點是內容導向的 Nuxt 靜態站，沒有 TypeScript 業務邏輯；現有 `nuxt generate` 已是型別與編譯閘門，再加上 SSG parity、視覺與 Playwright 測試，攔得到的缺陷遠多於 lint。ESLint 對此 repo 的邊際價值低，卻會帶來大量依賴與規則爭議。若日後 `pilot/nuxt/app` 出現較多互動邏輯再重新評估，此時 `nuxi typecheck` 比 ESLint 值得先加。

**根目錄 `package-lock.json`：建議暫時保留，等舊基線不再被引用後一併移除。** 它不是雜物：`deploy-pages.yml`、`nuxt-pilot.yml` 都用 `git archive` 取出舊提交，自己帶各自的 lockfile 建 parity 基線，不依賴目前根目錄這份；但根目錄 `npm test`、`tests/*.test.mjs` 與 AGENTS.md 的驗證流程仍以 `npm ci && npm run build` 為準。要移除就得同時移除舊 Vite 建置與依賴它的測試，是一個獨立且較大的遷移，不是刪一個檔案。#33 的「單一 lockfile」要求可解讀為「正式站的建置只用 pnpm」，已成立，並在票上說明根目錄 npm 僅服務舊基線。
