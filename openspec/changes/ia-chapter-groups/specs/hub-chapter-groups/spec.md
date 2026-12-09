## ADDED Requirements

### Requirement: Orca 手冊目錄分三組

`guide.html` 的頁面目錄 SHALL 將 15 個頂層章節分成三組，每章恰屬一組，組內依原 DOM 順序：

| 組別 | 章節 id |
| --- | --- |
| 入門 | why、journey、crossroles、teamwork、quickstart、openspec、designer |
| 每天怎麼用 | planning、frontend、orchestration、safety、mobile |
| 遇到問題查這裡 | problems、watchdog、reference |

章節本體 MUST NOT 搬動位置，既有 `id` 與舊錨點轉址 MUST 保留。

#### Scenario: 讀者在目錄找到排錯章節
- **WHEN** 讀者開啟 `guide.html` 的目錄
- **THEN** 看到三個組標題：入門、每天怎麼用、遇到問題查這裡
- **AND** 「心跳與故障恢復」列在「遇到問題查這裡」之下，連到 `#watchdog`

#### Scenario: 每章恰屬一組
- **WHEN** 檢查目錄內所有章節連結
- **THEN** 15 個章節 id 各出現一次，沒有遺漏或重複

#### Scenario: 舊錨點仍可用
- **WHEN** 讀者以既有錨點（例如 `guide.html#orchestration`）開啟頁面
- **THEN** 頁面捲動到同一章節

### Requirement: 短標籤加副標

`guide.html` 每個頂層 h2 SHALL 為 2–8 個字的短標籤；原本的整句標題 MUST 保留為緊接在 h2 之後的副標，文字逐字不變。短標籤如下：

| id | 短標籤 |
| --- | --- |
| why | 適用情境 |
| journey | 實際案例 |
| crossroles | 職能用法 |
| teamwork | 團隊交付 |
| quickstart | 快速開始 |
| openspec | 規格同步 |
| designer | 設計實作 |
| planning | 任務規劃 |
| frontend | 前端開發流程 |
| orchestration | 多代理派工 |
| safety | 安全與權限 |
| mobile | 手機與裝置測試 |
| problems | 常見問題 |
| watchdog | 心跳與故障恢復 |
| reference | 名詞與指令速查 |

#### Scenario: 原句保留
- **WHEN** 比對修改前後 `guide.html` 的可見文字
- **THEN** 修改前每個 h2 的整句文字，修改後仍逐字出現在對應章節的副標
- **AND** 除了新增的短標籤與組標題，沒有可見文字被刪除

### Requirement: Claude 教材索引分五組

`claude-guide.html` 的章節索引 SHALL 將 ch1–ch16 分成五組，每章恰屬一組：

| 組別 | 章節 |
| --- | --- |
| 入門 | ch1、ch2、ch3 |
| 日常工作 | ch4、ch6、ch7、ch15 |
| 進階 | ch8、ch9、ch10、ch11、ch12、ch13 |
| 資安 | ch5、ch14 |
| 速查 | ch16 |

章節本體、`id`、內嵌素材 MUST NOT 變動（HUB-02）。

#### Scenario: 進階章節集中
- **WHEN** 讀者開啟 Claude 章節索引
- **THEN** Cowork、Claude Code、Skill、Agent、排程、MCP 六章列在「進階」組下

#### Scenario: 教材內容不變
- **WHEN** 比對修改前後 `claude-guide.html` 章節索引以外的內容
- **THEN** 章節本體與內嵌素材逐位元組相同

### Requirement: 分組不影響自由閱讀

分組 MUST NOT 鎖定、隱藏或強制順序閱讀任何章節（HUB-10）。

#### Scenario: 自由跳轉
- **WHEN** 讀者從目錄任一組點選任一章
- **THEN** 直接捲動到該章，不需先讀其他章節
