## ADDED Requirements

### Requirement: 共用框架表

`claude-guide.html`、`codex-models.html`、`luna-ultracode-guide.html` SHALL 各在講模型／推理的章節開頭提供一個 `div.frame-table`。每個 `div.frame-table` MUST 含標題「模型、推理、協作：三件不同的事」、表頭依序為「模型」「推理」「協作」，以及一列內容，每格 1–2 句。

位置如下：

| 頁面 | 放置位置 |
| --- | --- |
| `claude-guide.html` | `#ch2` 章節開頭（介面對照之前） |
| `codex-models.html` | `#models` 章節開頭 |
| `luna-ultracode-guide.html` | `#definition-title` 所在章節（「先分清楚：模型、推理、協作不是同一件事」）內 |

#### Scenario: 三頁都有共用框架
- **WHEN** 讀者開啟三個頁面
- **THEN** 各頁在上述位置都有 `div.frame-table`，標題為「模型、推理、協作：三件不同的事」，表頭順序為模型、推理、協作

#### Scenario: 結構測試檢查表頭順序
- **WHEN** 執行結構測試
- **THEN** 三頁皆存在 `.frame-table`，且 `th` 文字依序為「模型」「推理」「協作」

#### Scenario: 缺表或多表時測試失敗
- **WHEN** 任一頁缺少 `.frame-table`、超過一個、表頭順序錯誤，或 `tbody` 不是恰一列
- **THEN** `tests/ia-shared-frame.test.mjs` 失敗並指出頁面與原因

#### Scenario: 原文出處遺失時審查不通過
- **WHEN** 某格文字在所列出處章節找不到對應原文
- **THEN** 該格視為新增宣稱，P6 code review 判為失敗，須改回出處原文

#### Scenario: 每頁只有一個
- **WHEN** 檢查任一頁
- **THEN** 該頁 `.frame-table` 恰為一個，且只有一列 `tbody` 內容

### Requirement: 框架表頁面清單可擴充

放置共用框架表的頁面與錨點 SHALL 定義在 `SPEC.md` 新增的 `hub-frame-contract` 表（欄位：頁面、放置章節 id）；測試從表讀取。未來新增講模型或推理的專題時，只改表與頁面，不改測試程式。

#### Scenario: 新增專題頁自動納入
- **WHEN** 未來在 `hub-frame-contract` 新增一列並在該頁加入 `.frame-table`
- **THEN** `tests/ia-shared-frame.test.mjs` 自動檢查該頁，不需修改測試

### Requirement: 每格內容取自既有原文

每個儲存格 SHALL 只使用該頁既有原文，MUST NOT 新增事實、數字或產品宣稱；每格 MUST 能對應到下列出處章節 id。可截取或合併同章節相鄰原句（包含跨相鄰元素，例如標題與其下段落），不得改寫成新的意思。例外：Claude 頁 `#ch2` 沒有協作原文，Claude「協作」格 MAY 取自 `#ch8`、`#ch11`（NEEDS_CONFIRMATION：是否接受此例外，或該格改寫為「見進階章節」並連結）。建議原文見下方「建議原文」情境。

#### Scenario: 每格可追溯
- **WHEN** 審查者逐格比對
- **THEN** 九格文字皆可在表中所列出處章節找到對應原文，沒有出處不明的數字或宣稱

#### Scenario: 建議原文（初稿，P4 核准時確認）
- **WHEN** 實作者填寫九格
- **THEN** 以下表的原文與出處為準

| 頁面 | 欄 | 原文（初稿） | 出處 |
| --- | --- | --- | --- |
| Claude | 模型 | 行政日常以 Sonnet 為主；官方一般知識工作建議可從 Opus 開始。依工作難度及結果品質選擇，不是模型越貴越好。 | `#ch2` |
| Claude | 推理 | 模型決定能力上限；努力程度決定投入多少思考。較高等級通常更慢、耗額度，並不會新增工具權限，也不保證正確。 | `#ch2` |
| Claude | 協作 | 對話適合由你逐輪引導；Cowork 適合委派需要跨步驟或工具的完整工作。如果工作需要獨立分工，可要求 Claude 在功能支援時使用子代理人；由主代理人彙整結果。 | `#ch8` 副標、`#ch11` 步驟 2（跨章例外，見上） |
| Codex | 模型 | 官方建議多數 Codex 工作可先用 Sol，複雜工作用 Astra，小型重複任務用 Luna，視覺推理用 Terra。 | `#models` |
| Codex | 推理 | 推理程度（Effort）是模型在一次任務中投入的思考程度。模型本身的能力也很重要，較強模型的 Low 可能比較弱模型的 High 更合適。 | `#effort` |
| Codex | 協作 | 如果問題能拆成互不干擾的調查工作，可交給多個子代理分頭調查，再整合結果。 | `#ultra`「Ultra｜最高推理＋主動協作」段 |
| Luna | 模型 | GPT-6 Luna 負責執行任務，擅長範圍明確的小型工作。 | `#definition-title` 章節（合併 h3「GPT-6 Luna」與其下段落） |
| Luna | 推理 | 先用低成本設定，不足再逐級提高。UltraCode 亦不是 Luna 的原生推理等級。 | `#effort-title` 章節 |
| Luna | 協作 | UltraCode 是工作方式的稱呼，不是 Luna 的新模型版本；由編排工具拆分任務、指派 AI 同時處理，再整合結果，實際行為依工具而異。 | `#definition-title` 章節 |

#### Scenario: 不改變 Claude 原教材事實
- **WHEN** 比對 `claude-guide.html` 改版前後
- **THEN** 原教材的事實、互動、素材、答案與核對契約不變（HUB-02），僅新增表格

### Requirement: 保留 Codex 與 Luna 的區分

Codex 與 Luna 的表格 SHALL 維持 HUB-03 的區分：模型、推理、Ultra、編排分開；表格 MUST NOT 把 Luna × UltraCode 寫成新的模型、Luna 的原生推理等級或保證原生 Ultra；頁面 MUST NOT 出現無實測依據的字母評級，適用範圍 MUST 以官方事實描述。

#### Scenario: Luna 協作格不暗示新模型
- **WHEN** 讀者閱讀 Luna 頁表格的「協作」格
- **THEN** 文字說明 UltraCode 是編排工作方式，且表格同章節仍保留「UltraCode 不是 Luna 的新模型版本」與「不表示 Luna 原生支援 Ultra」的說明

#### Scenario: Codex 協作格不混同速度
- **WHEN** 讀者閱讀 Codex 頁表格
- **THEN** 「協作」格只描述多子代理分工，原頁「Ultra 不等於 Ultrafast」的說明仍在同頁

#### Scenario: Codex 表格不把 Ultra 寫成模型或速度
- **WHEN** 檢查 Codex 頁 `.frame-table` 的三格文字
- **THEN** 「模型」格不出現 Ultra 作為模型名稱，任何一格都不把 Ultra 描述為速度層級

#### Scenario: Luna 區分說明不因精簡而消失
- **WHEN** 比對改版前後 Luna 頁
- **THEN** 「UltraCode 是工作方式的稱呼，不是 Luna 的新模型版本」與「不表示 Luna 原生支援 Ultra」兩句仍逐字存在於頁面

### Requirement: 不合併頁面

三頁原有的模型／推理章節 SHALL 保留，章節 `id` 與原段落 MUST 仍在；表格只是新增，不取代原章節。

#### Scenario: 原章節仍在
- **WHEN** 檢查三頁
- **THEN** `claude-guide.html#ch2`、`codex-models.html#models`、`#effort`、`luna-ultracode-guide.html` 的 `definition-title`、`models-title`、`effort-title` 皆存在，原段落仍在

### Requirement: Luna 頁既有內容不遺失

Luna 頁表格放入「先分清楚」章節後，原有的 MODEL／ORCHESTRATION／OUTCOME 三段與「別混淆」提示中，與表格重複的文字 MAY 精簡，但資訊 MUST NOT 被刪除。

#### Scenario: 精簡後資訊仍在
- **WHEN** 比對改版前後該章節
- **THEN** 「批次處理能力有機會在相同時間內完成更多獨立工作，但不保證每個模型的判斷更準確」與「別混淆」提示的語意仍可在頁面找到
- **AND** NEEDS_CONFIRMATION：表格每格 1–2 句，Luna「協作」格是否納入「有機會完成更多獨立工作」那句，還是留在原段落

### Requirement: 色票、響應式與不讀寫儲存

`.frame-table` SHALL 只使用 HUB-06 色票（#B63B15／#2A0E0A／#5B3D34／#F3B99C／#F7EFE4／#E9C9B4）及白色；表格在窄螢幕 MUST 可橫向捲動且頁面不水平溢出；表格區塊 MUST NOT 讀寫瀏覽器儲存（HUB-10）。

#### Scenario: 窄螢幕溢出視為失敗
- **WHEN** 390px 寬度下頁面 `scrollWidth` 大於視窗寬度
- **THEN** 驗證判為失敗，不得以「表格內可捲動」代替

#### Scenario: 手機橫向捲動
- **WHEN** 以 390×844 開啟三頁
- **THEN** `.frame-table` 可在自身範圍內橫向捲動，頁面 `scrollWidth` 不超過視窗寬度

#### Scenario: 顏色符合色票
- **WHEN** 檢查 `.frame-table` 的樣式
- **THEN** 文字、背景與邊框色值皆屬 HUB-06 色票或白色

#### Scenario: 不使用瀏覽器儲存
- **WHEN** 檢查三頁表格相關程式
- **THEN** 無 `localStorage`、`sessionStorage`、cookie 等讀寫
