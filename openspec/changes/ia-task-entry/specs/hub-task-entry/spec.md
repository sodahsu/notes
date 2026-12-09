## ADDED Requirements

### Requirement: 我想做什麼入口

`learning.html` SHALL 在學習專題工具卡之前提供「我想做什麼」區塊，含四個入口，依序如下；每個入口 MUST 包含一句工作情境與一個直連章節的連結：

| 入口 | 工作情境（初稿） | 目標 |
| --- | --- | --- |
| 整理文件 | 手上有兩版文件，想找出改了哪些地方並核對原文 | `claude-guide.html#ch7` |
| 改畫面 | 手機版的按鈕太擠，想指出需要調整的位置並確認修改結果 | `guide.html#designer` |
| 開發功能 | 要加入一項新功能，想先選適合這個開發任務的 Codex 模型 | `codex-models.html#models` |
| 多 AI 分工 | 想把文件整理、局部切版和測試初稿分開做，先判斷哪些任務適合交給 Luna | `luna-ultracode-guide.html#tasks-title` |

情境文案依 HUB-05、HUB-08 採專業清楚的教學語氣，不用宣傳口號或表情符號。

#### Scenario: 讀者從工作需求進入章節
- **WHEN** 讀者在學習中心點選「整理文件」
- **THEN** 開啟 `claude-guide.html` 並捲動到 `#ch7`（文件比對、試算表與資料查證）

#### Scenario: 目標錨點存在
- **WHEN** 執行結構測試
- **THEN** 四個入口連結的目標檔案皆存在，且檔案內有對應 `id`

#### Scenario: 入口位於工具卡之前
- **WHEN** 讀者開啟 `learning.html`
- **THEN** 「我想做什麼」區塊在 DOM 與視覺順序上都位於學習專題工具卡之前

### Requirement: 保留工具卡

原有四張專題工具卡 SHALL 保留，內容與連結不變。

#### Scenario: 依工具選擇仍可用
- **WHEN** 讀者略過任務入口
- **THEN** 仍可從四張工具卡進入各專題首頁

### Requirement: 響應式與可及性

四個入口 SHALL 在 1280px 寬度並排或成格狀，在 390px 寬度單欄堆疊，頁面無非預期水平溢出；連結 MUST 可用鍵盤取得焦點並有可見焦點樣式。

#### Scenario: 手機單欄
- **WHEN** 以 390×844 開啟 `learning.html`
- **THEN** 四個入口單欄排列，無水平溢出
