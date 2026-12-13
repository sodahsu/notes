## ADDED Requirements

### Requirement: 全站導覽

六個教材頁與相容鏡像 SHALL 在頁面最頂部（有 skip link 則在其後）提供一條 `nav.site-nav`，`aria-label` 為「全站導覽」，依 `hub-site-nav-contract` 的順序列出各專題連結。每頁 MUST 恰有一個連結帶 `aria-current="page"`，指向該頁所屬專題（由契約的「所屬頁面」欄決定）。

#### Scenario: 讀者在 Codex 頁看到目前位置
- **WHEN** 讀者開啟 `codex-models.html`
- **THEN** 頁面頂部顯示契約所列的導覽連結（目前為 學習中心、Claude、Orca、Codex、Luna），順序與契約相同
- **AND** 只有「Codex」帶 `aria-current="page"`

#### Scenario: Orca 手冊歸屬 Orca 專題
- **WHEN** 讀者開啟 `guide.html`
- **THEN** 「Orca」連結帶 `aria-current="page"`，其餘連結沒有

#### Scenario: 手機寬度不造成水平溢出
- **WHEN** 以 390×844 開啟任一教材頁
- **THEN** 全站導覽維持單行，可在導覽內橫向捲動
- **AND** 頁面本身沒有非預期的水平溢出，每個連結的可點擊高度至少 44px

#### Scenario: 鍵盤可操作
- **WHEN** 讀者以 Tab 鍵移動焦點
- **THEN** 全站導覽的每個連結依序取得焦點，且有可見的焦點樣式

### Requirement: 與既有導覽並存

既有頁首與返回入口 SHALL 保留，`.site-nav` 放在它們之上、不取代：`index.html`、`learning.html`、`codex-models.html` 的 `nav[aria-label=主要導覽]`；`claude-guide.html` 與 `guide.html` 的 `nav.topnav`（guide.html 的快速導覽受 SPEC navigation-contract 鎖定）；`luna-ultracode-guide.html` 的 `header.top`（沒有 `nav`，只有返回連結）。`.site-nav` MUST NOT 使用 class `topnav`。

#### Scenario: 快速導覽不受影響
- **WHEN** 執行 `tests/roles-planning.test.mjs`
- **THEN** guide.html 的 `nav.topnav` 仍只含 navigation-contract 的連結，測試通過

#### Scenario: Luna 頁首保留
- **WHEN** 讀者開啟 `luna-ultracode-guide.html`
- **THEN** `.site-nav` 在上，原本的 `header.top` 與其返回連結仍在其下

### Requirement: 專題清單單一來源

全站導覽的順序、標籤與目標 SHALL 來自 `SPEC.md` 新增的 `hub-site-nav-contract` 表（`<!-- hub-site-nav-contract:start -->`／`end` 標記；每個專題一列，欄位：id、導覽標籤、導覽目標、所屬頁面）。結構測試 MUST 從該表讀取，不得寫死專題數量或順序（SPEC §8.5）。SPEC §9 既有的 `hub-topic-contract`（路徑｜專題，`tests/learning-hub.test.mjs` 讀取）MUST 維持原樣，不得改名或改欄位。

#### Scenario: 專題契約初稿
- **WHEN** 建立 `hub-site-nav-contract`
- **THEN** 內容為下表：

| id | 導覽標籤 | 導覽目標 | 所屬頁面 |
| --- | --- | --- | --- |
| hub | 學習中心 | `learning.html` | `learning.html` |
| claude | Claude | `claude-guide.html` | `claude-guide.html` |
| orca | Orca | `index.html` | `index.html`、`orca-openspec-designer-guide-with-ui.html`、`guide.html` |
| codex | Codex | `codex-models.html` | `codex-models.html` |
| luna | Luna | `luna-ultracode-guide.html` | `luna-ultracode-guide.html` |

#### Scenario: 既有專題契約不受影響
- **WHEN** 加入 `hub-site-nav-contract` 後執行 `tests/learning-hub.test.mjs`
- **THEN** 既有 `hub-topic-contract` 的四列與欄位不變，測試通過

#### Scenario: 新增專題只改契約與頁面
- **WHEN** 未來在 `hub-site-nav-contract` 新增一列專題，並在各頁導覽加入對應連結
- **THEN** 結構測試自動涵蓋新專題，不需修改測試程式

#### Scenario: 契約與頁面不一致時測試失敗
- **WHEN** 任一頁的 `.site-nav` 連結順序、標籤或目標與 `hub-site-nav-contract` 不一致
- **THEN** `tests/ia-cross-topic-nav.test.mjs` 失敗並指出頁面與差異

### Requirement: 接著學

學習中心以外的教材頁與相容鏡像 SHALL 在主內容結束、頁尾之前提供 `aside.next-topic`，標題為「接著學」。每頁的連結目標、連結標題與說明句 SHALL 來自 `SPEC.md` 新增的 `hub-next-topic-contract` 表（`<!-- hub-next-topic-contract:start -->`／`end` 標記；以頁面為單位，一列一個連結，欄位：頁面、目標、連結標題、說明句）。每頁 MUST 至少有一個連結指向另一個專題的頁面（不是 `learning.html`，也不是同專題頁）；相容鏡像沿用 `index.html` 的列。

#### Scenario: 接著學契約初稿
- **WHEN** 建立 `hub-next-topic-contract`
- **THEN** 內容為下表（順序與說明句由 Driver 依目標頁實際內容提案，P4 核准即確認）：

| 頁面 | 目標 | 連結標題 | 說明句 |
| --- | --- | --- | --- |
| `claude-guide.html` | `codex-models.html` | Codex 模型與推理程度 | 工作開始碰到切版、開發功能或除錯時再讀：這是另一套工具 Codex，說明怎麼依工作選模型、調推理。 |
| `codex-models.html` | `luna-ultracode-guide.html` | Luna × UltraCode | 有多個邊界明確的小任務（切版、Mock 資料、測試、文件）時，看 Luna 怎麼分工與驗收；複雜判斷仍交給更強的模型。 |
| `luna-ultracode-guide.html` | `guide.html#orchestration` | 多 Agent 協作 | 要讓多個 Worker 各有任務與負責人時，看 Orca 的 Orchestration 怎麼拆 Task、追蹤完成與回報。 |
| `guide.html` | `codex-models.html#dispatch` | Orca 派工建議 | 分派 Worker 前，查各角色與任務建議用哪個 Codex 模型與推理程度。 |
| `index.html` | `guide.html#quickstart` | 第一次開始 | 準備動手時，從安裝 Orca、準備 Agent、加入既有專案三步開始；第一次先用測試專案或低風險任務。 |
| `index.html` | `claude-guide.html` | Claude App 辦公應用入門 | 工作以行政、財務、人資事務為主時，從 Claude App 的第一次對話開始練習。 |

#### Scenario: 讀完 Claude 有下一步
- **WHEN** 讀者捲到 `claude-guide.html` 主內容結尾
- **THEN** 看到「接著學」區塊，連結標題、目標與說明句和契約該頁的列一致

#### Scenario: 說明句不誤導受眾
- **WHEN** 核對 `claude-guide.html` 的接著學說明句
- **THEN** 說明句明示 Codex 是另一套工具，不暗示 Claude 教材會教 Codex

#### Scenario: 頁面與契約不一致時測試失敗
- **WHEN** 任一頁 `.next-topic` 的連結目標、標題或說明句與 `hub-next-topic-contract` 不一致，或目標錨點在目標檔案內不存在
- **THEN** `tests/ia-cross-topic-nav.test.mjs` 失敗並指出頁面與差異

### Requirement: 修訂短首頁條文

`index.html` 加入全站導覽與接著學，SHALL 同步修訂 SPEC LANDING-01：短首頁除一個主標、簡短副標、3 張情境選擇與 1 個成果預覽外，允許全站共用的 `.site-nav` 與頁尾前的 `.next-topic`；兩者 MUST NOT 增加 LANDING-03 的必要動作數（仍是 選情境 → 看差異 → 複製或進入詳細步驟）。

#### Scenario: 短首頁三步不變
- **WHEN** 訪客在 `index.html` 完成首頁任務
- **THEN** 仍只需 3 個動作，全站導覽與接著學不在必要路徑上

### Requirement: 相容鏡像逐字一致

導入全站導覽與接著學後，`index.html` 與 `orca-openspec-designer-guide-with-ui.html` MUST 仍逐字一致（HUB-04、SPEC §8.3）。

#### Scenario: 鏡像同步
- **WHEN** 執行 `node --test tests/*.test.mjs`
- **THEN** `tests/landing.test.mjs` 的鏡像一致斷言通過

### Requirement: 不影響自由閱讀與既有契約

導覽與接著學 MUST NOT 讀寫瀏覽器儲存、不得加入完成標記或進度（HUB-10），且只使用 HUB-06 既有色票。

#### Scenario: 窄螢幕溢出視為失敗
- **WHEN** 390px 寬度下任一頁 `scrollWidth` 大於視窗寬度
- **THEN** 驗證判為失敗

#### Scenario: 無持久化
- **WHEN** 檢查新增的 HTML 與 CSS
- **THEN** 沒有新增 `localStorage`、`sessionStorage` 或 `IndexedDB` 的使用
- **AND** 使用的顏色都在 HUB-06 色票內
