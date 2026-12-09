## ADDED Requirements

### Requirement: 分組以契約表為單一來源

章節分組與短標籤 SHALL 定義在 `SPEC.md` 新增的兩張契約表：`chapter-group-contract`（`guide.html`，欄位 id、組別、短標籤）與 `claude-chapter-group-contract`（`claude-guide.html`，欄位 id、組別）。頁面與測試 MUST 從契約表讀取；未來新增章節或組別時，只改契約表與頁面，不改測試程式（SPEC §8.5）。

#### Scenario: 新增章節自動納入檢查
- **WHEN** 未來在 `chapter-group-contract` 新增一列，並在 `guide.html` 新增對應章節與目錄項目
- **THEN** `tests/ia-chapter-groups.test.mjs` 自動涵蓋該章，不需修改測試

#### Scenario: 頁面與契約不一致時測試失敗
- **WHEN** 目錄中某章的組別或短標籤與契約表不同，或有章節未列入任何組
- **THEN** 測試失敗並指出 id 與差異

### Requirement: Orca 手冊本頁目錄

`guide.html` SHALL 新增 `nav.chapter-toc`（`aria-label` 為「本頁目錄」），位於頁首 hero 之後、第一個章節之前，依契約表分組列出全部 15 章，組內依 DOM 順序。手機寬度（< 768px）以 `<details>` 收合，預設收起。既有 `nav.topnav`（快速導覽）MUST NOT 變動，仍只含 navigation-contract（WEB-08）；`nav.chapter-toc` MUST NOT 使用 class `topnav`。

#### Scenario: 讀者在目錄找到排錯章節
- **WHEN** 讀者在桌機開啟 `guide.html`
- **THEN** 本頁目錄顯示三個組標題，「遇到問題查這裡」下有連到 `#watchdog` 的項目

#### Scenario: 手機收合
- **WHEN** 以 390×844 開啟 `guide.html`
- **THEN** 本頁目錄收合為一行，點開後顯示三組，頁面無水平溢出

#### Scenario: 快速導覽不受影響
- **WHEN** 執行 `tests/roles-planning.test.mjs` 與 `tests/browser-smoke.mjs`
- **THEN** `nav.topnav` 相關斷言全部通過

#### Scenario: 跨組不重編號
- **WHEN** 目錄依組別列出章節
- **THEN** 組內依 DOM 順序，章節 eyebrow 的原編號不重編；因此同組內可能跳號（例如「遇到問題查這裡」的 problems 為 10、watchdog 為 14），NEEDS_CONFIRMATION：跳號是否可接受

#### Scenario: 建議分組（初稿）
- **WHEN** 實作者填寫 `chapter-group-contract` 的組別欄
- **THEN** 依下表，NEEDS_CONFIRMATION：內容負責人確認；與原型差異見 proposal

| 組別 | 章節 id |
| --- | --- |
| 入門 | why、journey、crossroles、teamwork、quickstart |
| 每天怎麼用 | planning、openspec、designer、frontend、orchestration、safety、mobile |
| 遇到問題查這裡 | problems、watchdog、reference |


### Requirement: 短標籤加副標

`guide.html` 每個頂層 h2 SHALL 改為契約表的短標籤（10 字以內）；原本的整句標題 MUST 保留為緊接在 h2 後的副標，文字逐字不變。有 navigation-contract 導覽標籤的 10 章沿用該標籤，避免同一章兩種名稱；其餘 5 章依 page-section-contract 的章節目的命名。

#### Scenario: 原句保留
- **WHEN** 比對修改前後 `guide.html` 的可見文字
- **THEN** 修改前每個 h2 的整句，修改後仍逐字出現在對應章節副標
- **AND** 除新增的短標籤、組標題、目錄與頁尾快速連結外，沒有可見文字被刪除

#### Scenario: 章節 eyebrow 保留
- **WHEN** 檢視 `guide.html` 任一章節
- **THEN** 既有 eyebrow（例如「05 · START / 第一次開始」）文字與編號不變，與 h2 短標籤並存；兩者用詞重複可接受，不刪既有文字（HUB-08）

#### Scenario: 名稱一致
- **WHEN** 比對 h2 短標籤與 `nav.topnav` 標籤
- **THEN** 同時出現在兩處的章節，名稱完全相同

#### Scenario: 建議短標籤（初稿）
- **WHEN** 實作者填寫 `chapter-group-contract` 的短標籤欄
- **THEN** 依下表，NEEDS_CONFIRMATION：內容負責人確認

| id | 短標籤 | 依據 |
| --- | --- | --- |
| why | Orca 能幫什麼 | navigation-contract |
| journey | 看一個任務如何完成 | navigation-contract |
| crossroles | 依職能找用法 | navigation-contract |
| teamwork | 從需求到交付 | navigation-contract |
| quickstart | 第一次開始 | navigation-contract |
| planning | 計畫與規格 | navigation-contract |
| openspec | OpenSpec 同步 | navigation-contract |
| designer | 設計師工作法 | page-section-contract |
| frontend | 前端工程流程 | page-section-contract |
| orchestration | 多 Agent 協作 | navigation-contract |
| safety | 安全與權限 | navigation-contract |
| mobile | 手機與裝置測試 | page-section-contract |
| problems | 常見痛點 | page-section-contract |
| watchdog | 心跳與故障處理 | navigation-contract |
| reference | 名詞與指令速查 | page-section-contract |


### Requirement: 頁尾查詢入口

issue 要求「術語表與問題對照固定放在頁尾」。章節本體 MUST NOT 搬動（避免改變 DOM 順序牽動既有測試與錨點）；改為在 `guide.html` 頁尾之前 SHALL 提供「遇到問題查這裡」快速連結區，連到 `#problems`、`#watchdog`、`#reference`。使用者已於 2026-12-09 確認採用頁尾快速連結，不搬動章節本體。

#### Scenario: 從頁尾直接查詢
- **WHEN** 讀者捲到 `guide.html` 頁尾
- **THEN** 看到「遇到問題查這裡」區塊，三個連結分別到達常見痛點、心跳與故障處理、名詞與指令速查

### Requirement: 新增區塊不改變章節結構

本功能新增的 `nav.chapter-toc`、組標題、副標與頁尾快速連結 MUST NOT 使用帶 `id` 的 `<section>`，`guide.html` 的 `<section id>` 數量與順序 SHALL 維持不變，因 `tests/roles-planning.test.mjs` 依此比對 page-section-contract。

#### Scenario: 章節順序斷言仍通過
- **WHEN** 加入目錄、副標與頁尾快速連結後執行 `tests/roles-planning.test.mjs`
- **THEN** `guide.html` 的 section id 清單與順序和修改前相同，測試通過

#### Scenario: 誤用 section id 時失敗
- **WHEN** 新增區塊使用了 `<section id="...">`
- **THEN** `tests/roles-planning.test.mjs` 或 `tests/ia-chapter-groups.test.mjs` 失敗

### Requirement: 既有錨點不變

`guide.html` 與 `claude-guide.html` 的既有 `id` MUST 全部保留，外部連到既有錨點的連結仍到達同一章節（`index.html` 的 LANDING-06 轉址不受影響）。

#### Scenario: 既有錨點仍可用
- **WHEN** 以 `guide.html#orchestration` 開啟頁面
- **THEN** 頁面捲動到同一章節

### Requirement: Claude 教材索引分五組

`claude-guide.html` 的 `nav.chapter-nav` SHALL 依 `claude-chapter-group-contract` 在章節清單中加入五個組標題：

| 組別 | 章節 |
| --- | --- |
| 入門 | ch1、ch2、ch3 |
| 日常工作 | ch4、ch6、ch7、ch15 |
| 進階 | ch8、ch9、ch10、ch11、ch12、ch13 |
| 資安 | ch5、ch14 |
| 速查 | ch16 |

#### Scenario: 進階章節集中
- **WHEN** 讀者開啟 Claude 章節索引
- **THEN** Cowork、Claude Code、Skill、Agent、排程、MCP 六章列在「進階」組下

#### Scenario: 教材內容不變
- **WHEN** 以 `soda` 分支上 #36 動工前的 `claude-guide.html` 為基準，比對修改後的 16 個 `details.lesson` 章節（ch1–ch16）
- **THEN** 每章的 `id`、`data-stage` 與內部 HTML 和基準相同（HUB-02）
- **AND** 這是 P6／P7 的一次性驗收：以基準 commit 逐章計算 hash 比對，不寫成長期保留的測試斷言（避免日後正常改教材時誤判），也不因同票其他功能在章節外新增區塊（全站導覽、接著學、框架表）而失敗

### Requirement: Claude 分組與難度篩選並存

頁面的章節為 ch1–ch16（issue 提到的 19 個 h2 含章前說明，不屬章節）。章節編號維持原值，分組造成的跳號可接受。既有的難度篩選（`data-stage`：初階／進階／參考）與搜尋 SHALL 保留：組別表示「工作目的」，難度表示「學習階段」，兩者並存。NEEDS_CONFIRMATION：ch5（初階）列在「資安」、ch6／ch7／ch15（進階）列在「日常工作」，兩套分類並存是否會讓讀者混淆。
「進階選學」面板（`#advanced` 的 `.advanced-grid`）不在本功能範圍，原型 B 對該面板的分組不採用。為了隱藏空組，本功能 SHALL 修改既有 `filter()`（目前只切換 `.lesson` 與章節連結）並新增組標題 CSS；這兩處是章節本體以外允許的變更。

#### Scenario: 篩選後空組隱藏
- **WHEN** 讀者用難度篩選或搜尋，使某組所有章節都被隱藏
- **THEN** 該組標題一併隱藏；清除篩選後恢復

#### Scenario: 篩選既有行為不變
- **WHEN** 讀者用難度篩選或搜尋
- **THEN** 章節顯示與隱藏、`#empty` 提示、案例搜尋結果和修改前一致，只多了組標題的顯示與隱藏

### Requirement: 分組不影響自由閱讀

分組 MUST NOT 鎖定、隱藏或強制順序閱讀任何章節（HUB-10）；章節位於收合的 `<details>` 時，從目錄點選 SHALL 自動展開（沿用既有 `reveal()`）。

#### Scenario: 自由跳轉
- **WHEN** 讀者從任一組點選任一章
- **THEN** 直接捲動到該章並展開，不需先讀其他章節
