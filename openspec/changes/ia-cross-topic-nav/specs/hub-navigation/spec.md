## ADDED Requirements

### Requirement: 全站導覽

六個教材頁與相容鏡像 SHALL 在頁面頂部（skip link 之後、既有頁首之前）提供一條 `nav.site-nav`，`aria-label` 為「全站導覽」，依序包含五個連結：學習中心（`learning.html`）、Claude（`claude-guide.html`）、Orca（`index.html`）、Codex（`codex-models.html`）、Luna（`luna-ultracode-guide.html`）。每頁 MUST 恰有一個連結帶 `aria-current="page"`，指向該頁所屬專題；`index.html`、相容鏡像與 `guide.html` 屬 Orca。既有的頁首導覽與返回入口 SHALL 保留。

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

### Requirement: 相容鏡像逐字一致

導入全站導覽與接著學後，`index.html` 與 `orca-openspec-designer-guide-with-ui.html` MUST 仍逐字一致（HUB-04、SPEC §8.3）。

#### Scenario: 鏡像同步
- **WHEN** 執行 `node --test tests/*.test.mjs`
- **THEN** `tests/landing.test.mjs` 的鏡像一致斷言通過

### Requirement: 不影響自由閱讀與既有契約

導覽與接著學 MUST NOT 讀寫瀏覽器儲存、不得加入完成標記或進度（HUB-10），且只使用 HUB-06 既有色票。

#### Scenario: 無持久化
- **WHEN** 檢查新增的 HTML 與 CSS
- **THEN** 沒有新增 `localStorage`、`sessionStorage` 或 `IndexedDB` 的使用
- **AND** 使用的顏色都在 HUB-06 色票內
