# Tasks：長教材章節分組

- [x] 1. `SPEC.md` 新增 `chapter-group-contract` 與 `claude-chapter-group-contract` 兩張契約表（依 P4 核准後的分組與短標籤）、新增 HUB-12；navigation-contract 不變；page-section-contract 不變（章節目的未改）
- [x] 2. `guide.html` 新增 `nav.chapter-toc`（hero 之後、第一章之前；手機以 `<details>` 收合；顏色依 HUB-06；不用 class `topnav`）
- [x] 3. `guide.html` 15 個 h2 改為短標籤，原句移為副標（沿用既有副標樣式，沒有則新增 class）
- [x] 4. `guide.html` 頁尾前新增「遇到問題查這裡」快速連結區（不搬動章節、不用 `<section id>`）
- [x] 5. `claude-guide.html` 的 `nav.chapter-nav` 加入五個組標題；修改 `filter()` 讓篩選或搜尋後空組隱藏、新增組標題 CSS；以精準字串替換修改，不重寫整檔、不動內嵌素材
- [x] 6. 新增 `tests/ia-chapter-groups.test.mjs`：從兩張契約表讀取，斷言目錄分組與短標籤一致、每章恰屬一組、既有 id 全在、原句逐字保留為副標、`nav.topnav` 標籤與 h2 短標籤一致、`guide.html` 的 `<section id>` 數量與順序不變
- [x] 6a. 一次性驗收（不進測試檔）：以 #36 動工前 `soda` 的 `claude-guide.html` 為基準，逐章計算 16 個 `details.lesson` 的 id、`data-stage` 與內部 HTML hash 並比對，結果與指令寫進回報
- [x] 7. 確認既有 `tests/roles-planning.test.mjs`、`tests/browser-smoke.mjs`、`tests/problem-switch.test.mjs` 不因 h2 文字改變而失敗；若有斷言讀取 h2 文字，改為讀契約表並在回報說明
- [x] 8. 內容核對：短標籤對照章節實際內容與 HUB-08 語氣；組別歸屬對照 page-section-contract 的章節目的
- [x] 9. 驗證：`node --test tests/*.test.mjs`、`node --test tests/browser-smoke.mjs`、`node --test tests/browser-readability.mjs`，結果標 PASS／FAIL／NOT_RUN
