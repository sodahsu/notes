## ADDED Requirements

### Requirement: 預先產生的靜態 HTML

六個教材頁與相容鏡像 SHALL 由 Vite + Vue 3 + Tailwind CSS 在 build 時預先產生完整靜態 HTML 並輸出到 `dist/`，檔名與 URL 路徑不變；`dist/index.html` 與 `dist/orca-openspec-designer-guide-with-ui.html` MUST byte-identical。頁面除 SPEC HUB-06 的 GA4 外 MUST NOT 載入第三方 JavaScript，也 MUST NOT 以 CDN 載入 Vue 或 Tailwind；同源打包的 JavaScript 可用於 hydrate 互動。

#### Scenario: 無 JavaScript 仍可閱讀
- **WHEN** 關閉 JavaScript 開啟 `dist/learning.html` 或 `dist/guide.html`
- **THEN** 所有章節文字、表格與 Prompt 仍完整呈現

#### Scenario: HTML 原始碼不含第三方腳本
- **WHEN** 檢查任一頁 HTML 原始碼的 `<script src>`
- **THEN** 皆為同源路徑

#### Scenario: 相容鏡像一致
- **WHEN** 執行 `cmp dist/index.html dist/orca-openspec-designer-guide-with-ui.html`
- **THEN** 兩檔逐位元組相同

### Requirement: lab 色票與形狀

全站 SHALL 使用 HUB-06 色票：#E4E4E2 底、#F4F4F2 卡片、#111111 文字與細線、#4A4A48 次要文字、#C4C4C1 弱分隔線、#FF4A1C 僅用於大面積色塊、#A82C0C 用於橘色小字。全站 MUST 使用 border-radius 0、無陰影、無漸層。

#### Scenario: 橘紅不當小字
- **WHEN** 檢查小字、連結與焦點提示顏色
- **THEN** 使用 #A82C0C 而非 #FF4A1C；#FF4A1C 色塊上的文字為 #111111

#### Scenario: 動態可停用
- **WHEN** 使用者設定 prefers-reduced-motion: reduce
- **THEN** 橘紅橫帶展開、淡入上移與 hover 位移全部停用

### Requirement: 內容零刪減

改版 SHALL 保留全部文字、章節、角色、痛點、13 步教學、Prompt、圖片與互動；所有 `id`、錨點、舊錨點轉址、`aria-*` 狀態不變；HUB-10 自由閱讀不變。

#### Scenario: id 與錨點比對
- **WHEN** 執行 id／錨點比對腳本比較改版前後
- **THEN** 缺漏為 0

### Requirement: 建置與部署流程

`verify-guide.yml` SHALL 先 `npm ci && npm run build` 再對 `dist/` 執行測試，browser 測試使用 Playwright 自帶 Chromium。Pages 部署 workflow SHALL 只在 push main 時觸發並部署 `dist/`。根目錄舊 HTML 在 Pages 來源切換為 GitHub Actions 前 MUST 保留。

#### Scenario: PR 不部署
- **WHEN** 開啟或更新 PR
- **THEN** 只執行驗證 workflow，不執行 Pages 部署

#### Scenario: 切換前不刪舊檔
- **WHEN** Pages 來源仍為分支根目錄
- **THEN** 根目錄六個舊 HTML 仍存在，移除交由來源切換後的後續 PR
