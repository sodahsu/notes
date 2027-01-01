# 依賴稽核、體積與 Lighthouse 基線（Refs #33）

量測日期 2026-12-13，基準 commit 為 dev `0570de2` 加上本 PR。目的：讓「效能有沒有退步」「依賴有沒有新風險」有可比對的數字；**沒有這份基線，不得宣稱效能提升**。

## 1. 依賴漏洞與授權（自動化，CI：`.github/workflows/baselines.yml` 的 `audit`）

指令：`node scripts/dependency-audit.mjs`（需先 `npm ci`）。

- 漏洞：根目錄 `npm audit`。**high 以上**且不在 `security/audit-allowlist.json` 即失敗。allowlist 每項必須有理由與到期日；到期、或 advisory 已消失但項目還在，同樣失敗，避免變成永久豁免。#85 起僅 main push 發布時自動稽核；已取消每週排程。未發布期間請手動執行，新公告不一定即時被發現。
- 授權：離線讀已安裝套件（含巢狀 `node_modules`）的 `package.json`，不在 `security/license-policy.json` 的 allow 清單即失敗；例外以套件名列出並附理由。唯一例外是弱 copyleft 的 `lightningcss`（MPL-2.0，Tailwind v4 的建置期工具，未修改、不隨站發布）。

2026-12-23 結果（移除 `pilot/nuxt` 後）：62 套件、0 漏洞。2026-12-24 加入建置工具 `subset-font` 後：71 套件、0 漏洞。

## 2. 體積基線（自動化，main 發布入口呼叫 `size` job）

指令：`npm run build && node scripts/size-baseline.mjs`。預算在 `size-baseline.json` 的 `budget`，超過即失敗。**刻意接受體積增加時**，在同一 PR 以 `--write` 重寫並在 PR 說明原因。

2026-12-23 改量 `dist/`。預算逐項取「新實測 ×1.1 進位到 KiB」與舊 Nuxt 預算的較小者，沒有任何一項放寬：

| 指標 | 改前實測（Nuxt） | 改後實測（Vite） | 預算（舊 → 新） |
|---|---|---|---|
| 站點總大小 | 2,863,561 B | 2,562,247 B | 3,150,848 → 2,820,096 |
| JS 總計（gzip） | 297,289 | 192,381 | 327,680 → 211,968 |
| CSS 總計（gzip） | 19,921 | 21,498 | 22,528 → 22,528 |
| HTML 總計 | 617,579 B | 476,686 B | 679,936 → 525,312 |
| 單頁 JS 最大（gzip） | 204,115 | 125,390 | 225,280 → 138,240 |
| 單頁 CSS 最大（gzip） | 19,921 | 10,412 | 22,528 → 12,288 |

CSS 總量略增是因為各頁分檔後 gzip 無法跨檔共用字典；單頁實際下載量約減半。完整數字見 `size-baseline.json`。

2026-12-24 字體改由本站提供，新增 `fontBytes`（實測 472,160 B，預算 520,192 B），站點總大小預算因此放寬為 3,297,280 B，其他項目依新實測收緊或不變。兩個字體檔全站共用，第一次打開任一頁下載一次；改前每頁都要向第三方下載 47 KB 的字體 CSS，手冊頁連字體檔共 383 KB。

2026-12-24，`htmlBytes` 預算 525,312 → 552,960 B（實測 535,436 B），原因是工作流程頁改寫成真實案例；其他項目不變。

2026-12-24，工作流程頁新增分級表、虛構後台、看門狗、測試、OpenSpec 運作方式、範例燈箱和十幾張行內 SVG，超過的項目依新實測 ×1.1 進位到 KiB：`jsBytes` 548,864 → 634,880（實測 576,941 B）、`jsGzip` 191,488 → 219,136（實測 198,831 B）、`cssBytes` 64,512 → 72,704（實測 66,030 B）、`htmlBytes` 552,960 → 658,432（實測 598,300 B）、`maxPageCssGzip` 12,288 → 14,336（實測 12,412 B）；其他項目不變。

2026-12-24，工作流程頁改成圖三字二，行內 SVG 和版面樣式變多，超過的項目依實測 ×1.1 進位到 KiB：`totalBytes` 3,297,280 → 3,636,224（實測 3,305,529 B）、`cssGzip` 15,360 → 17,408（實測 15,425 B）；其他項目都在原預算內，不變。

2026-12-25，手冊、Claude、Codex、學習中心和入門頁改成用行內 SVG 圖解，超過的項目依實測 ×1.1 進位到 KiB：`jsBytes` 634,880 → 733,184（實測 666,089 B）、`jsGzip` 219,136 → 250,880（實測 227,616 B）、`cssBytes` 72,704 → 86,016（實測 77,627 B）、`htmlBytes` 658,432 → 815,104（實測 740,690 B）；其他項目都在原預算內，不變。調整前先查過輸出：沒有超過兩位以上的多餘小數可省，重複的小圖合計約 3 KB，不值得為它加共用引用。

2026-12-26，工作流程頁第一次有自己的樣式檔（`page.css`，分檔後 gzip 無法共用字典），`cssGzip` 依實測 ×1.1 進位到 KiB：17,408 → 19,456（實測 17,486 B）。改之前實測已是 17,222 B，只剩 186 B 可用；其他項目都在原預算內，不變。

2027-01-01，新增「系統分析入門」一頁（十一章、十多張行內 SVG），超過的三項依實測 ×1.1 進位到 KiB：`totalBytes` 3,636,224 → 4,143,104（實測 3,765,863 B）、`jsGzip` 250,880 → 277,504（實測 251,663 B）、`htmlBytes` 815,104 → 1,034,240（實測 939,305 B）；其他項目都在原預算內，不變。調整前查過本頁輸出：重複的文字合計不到 200 B，沒有可省的重複內容。

## 3. Lighthouse 基線（手動，不接 CI）

為什麼不接 CI：分數受機器效能影響，同一頁重跑 performance 可差 5～10 分（guide 實測 67／73／73），放進 CI 會產生誤報。改為每次較大的版面或依賴變更後手動重跑並更新本節。

手動步驟：

1. `npm run build`
2. `npx vite preview --host 127.0.0.1 --port 4173`
3. `CHROME_PATH="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" npx lighthouse@13.8.0 http://127.0.0.1:4173/<頁面> --chrome-flags="--headless=new" --only-categories=performance,accessibility,best-practices,seo`
4. 每頁跑 3 次取中位數。Lighthouse 為臨時執行（`npx`），不加入 repo 依賴。

以下為 Nuxt 版本的歷史結果，改為 Vite 後尚未重跑。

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

## 4. lint／typecheck

2026-12-13 評估為不加：站點是內容導向的靜態站，沒有 TypeScript 業務邏輯；`vite build` 已是編譯閘門，加上 Playwright 測試，ESLint 的邊際價值低。
