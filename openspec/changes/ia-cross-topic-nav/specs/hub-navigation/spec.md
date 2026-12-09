## ADDED Requirements

### Requirement: 全站導覽

六個教材頁與相容鏡像 SHALL 在頁面最頂部（有 skip link 則在其後）提供一條 `nav.site-nav`，`aria-label` 為「全站導覽」，依 `hub-topic-contract` 的順序列出各專題連結（目前為 學習中心、Claude、Orca、Codex、Luna）。每頁 MUST 恰有一個連結帶 `aria-current="page"`，指向該頁所屬專題；`index.html`、相容鏡像與 `guide.html` 屬 Orca。既有的頁首導覽與返回入口 SHALL 保留並與 `.site-nav` 並存：`index.html`、`learning.html`、`codex-models.html` 的 `nav[aria-label=主要導覽]`，`claude-guide.html` 的 `nav.topnav`，`guide.html` 的 `nav.topnav`（快速導覽，受 SPEC navigation-contract 鎖定）。`.site-nav` MUST NOT 使用 class `topnav`。

#### Scenario: 讀者在 Codex 頁看到目前位置
- **WHEN** 讀者開啟 `codex-models.html`
- **THEN** 頁面頂部顯示五個導覽連結，順序為 學習中心、Claude、Orca、Codex、Luna
- **AND** 只有「Codex」帶 `aria-current="page"`

#### Scenario: Orca 手冊歸屬 Orca 專題
- **WHEN** 讀者開啟 `guide.html`
- **THEN** 「Orca」連結帶 `aria-current="page"`，其餘四個連結沒有

#### Scenario: 手機寬度不造成水平溢出
- **WHEN** 以 390×844 開啟任一教材頁
- **THEN** 全站導覽維持單行，可在導覽內橫向捲動
- **AND** 頁面本身沒有非預期的水平溢出，每個連結的可點擊高度至少 44px

#### Scenario: 鍵盤可操作
- **WHEN** 讀者以 Tab 鍵移動焦點
- **THEN** 全站導覽的每個連結依序取得焦點，且有可見的焦點樣式

### Requirement: 與既有導覽並存

既有的頁首導覽與返回入口 SHALL 保留並與 `.site-nav` 並存：`index.html`、`learning.html`、`codex-models.html` 的 `nav[aria-label=主要導覽]`，`claude-guide.html` 與 `guide.html` 的 `nav.topnav`（guide.html 的快速導覽受 SPEC navigation-contract 鎖定）。`.site-nav` MUST NOT 使用 class `topnav`。

#### Scenario: 快速導覽不受影響
- **WHEN** 執行 `tests/roles-planning.test.mjs`
- **THEN** guide.html 的 `nav.topnav` 仍只含 navigation-contract 的連結，測試通過

### Requirement: 專題清單單一來源

全站導覽的連結順序、標籤與目標，以及各頁接著學的目標，SHALL 來自 `SPEC.md` 新增的 `hub-topic-contract` 表（以 `<!-- hub-topic-contract:start -->`／`end` 標記，欄位：id、導覽標籤、頁面、所屬頁面、接著學目標）。結構測試 MUST 從該表讀取，不得在測試中寫死專題數量或順序（SPEC §8.5）。

#### Scenario: 新增專題只改契約與頁面
- **WHEN** 未來在 `hub-topic-contract` 新增一列專題，並在各頁導覽加入對應連結
- **THEN** 結構測試自動涵蓋新專題，不需修改測試程式

#### Scenario: 契約與頁面不一致時測試失敗
- **WHEN** 任一頁的 `.site-nav` 連結順序、標籤或目標與 `hub-topic-contract` 不一致
- **THEN** `tests/ia-cross-topic-nav.test.mjs` 失敗並指出頁面與差異

### Requirement: 接著學

學習中心以外的五個教材頁與相容鏡像 SHALL 在主內容結束、頁尾之前提供 `aside.next-topic`，標題為「接著學」，且 MUST 至少有一個連結指向另一個專題的頁面（不是 `learning.html`，也不是同專題頁）。每個連結 SHALL 以一句話說明為什麼接著讀它。對應如下：

| 頁面 | 接著學目標 |
| --- | --- |
| `claude-guide.html` | `codex-models.html` |
| `codex-models.html` | `luna-ultracode-guide.html` |
| `luna-ultracode-guide.html` | `guide.html#orchestration` |
| `guide.html` | `codex-models.html#dispatch` |
| `index.html`（及鏡像） | `guide.html#quickstart` 與 `claude-guide.html` |

#### Scenario: 讀完 Claude 有下一步
- **WHEN** 讀者捲到 `claude-guide.html` 主內容結尾
- **THEN** 看到「接著學」區塊，其中有連到 `codex-models.html` 的連結與一句說明

#### Scenario: 目標錨點存在
- **WHEN** 檢查五頁「接著學」的每個連結
- **THEN** 連結的目標檔案存在，若帶錨點則目標檔案內有對應 `id`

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
