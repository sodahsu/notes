# AI Learning Hub｜AI 實務學習中心

你今天想完成什麼工作？這裡整理四套繁體中文 AI 教材，從行政、財務、人資的日常辦公，到軟體需求、設計、開發及多代理協作。

**[進入 AI 學習中心](https://sodahsu.github.io/notes/learning.html)**

## 選擇適合你的學習路徑

| 專題 | 適合誰 | 學習內容與成果 |
| --- | --- | --- |
| [Claude App](https://sodahsu.github.io/notes/claude-guide.html) | 行政、財務、人資及 AI 新手 | 跟著引導完成第一次對話、模型／額度設定及職務練習；再依需求選學 Cowork、Projects、Skills、代理人、排程、MCP、Claude Code |
| [Orca × OpenSpec](https://sodahsu.github.io/notes/) | PM、SA、設計、工程 | 從需求整理、介面修改、多 Agent 協作情境開始，學習規格對齊、Worktree 與驗收；另有完整操作手冊 |
| [Codex 模型與推理程度](https://sodahsu.github.io/notes/codex-models.html) | AI 開發使用者 | 比較模型能力、推理投入、Max／Ultra 與成本，依任務選型 |
| [Luna × UltraCode](https://sodahsu.github.io/notes/luna-ultracode-guide.html) | 多代理開發者、團隊主管 | 理解較輕量 Worker 的工作範圍、分工策略、驗收界線與成本；暫定評級非官方 benchmark |

以上是正式站規劃路徑；開發中的新頁需在對應分支合併及 GitHub Pages 發布後才可使用。原 Orca 入口仍保留。

## 第一次使用

1. 選擇手上的工作需求，不必把四套教材全部學完。
2. 將教材與 AI 工具並排，跟著操作示意、提示詞與練習素材實作。
3. 核對來源、成果、權限與安全限制，再決定是否採用結果。

Claude 教材為引導式單頁 HTML，完整參考教材、圖片及虛構練習資料留在同頁。Orca 提供短情境體驗與完整手冊兩層；Codex 及 Luna 頁面可獨立查閱。教材不會直接操作 AI 帳號或公司系統，學習勾選是自行確認，模型、額度及權限依實際版本與公司規範。

## 視覺與字體

全站採 Claude 原始教材的薄荷綠色系（主色 `#087B70`、文字 `#173B39`、背景 `#F4FAF7`、輔助 `#A8DFD3`），使用 [Maple Mono](https://font.subf.dev/en/) 的繁中版本 Maple Mono NF CN，授權 SIL OFL-1.1，來源為[原始專案推薦的 ZeoSeven 網頁字體](https://fonts.zeoseven.com/items/442/)。

線上字體會向第三方靜態資源服務提出請求（可能包含一般連線資訊），不傳送教材輸入或練習資料；沒有額外的第三方 JavaScript。字體無法載入或離線時回退至本機／系統字體，核心教材與互動仍可使用。

## Orca 專題｜實戰手冊與互動指南

> **不背厚厚理論，從你今天最卡手的一個工作難題開始！**  
> 專為 PM／PO／SA、設計師、工程師與團隊主管整理的 AI Agent 協同開發入門與實戰手冊。

---

### 線上體驗

- 🎯 **[1 分鐘互動體驗首頁](https://sodahsu.github.io/notes/)**：選一個常見卡關情境 → 看前後成果對比 → 一鍵複製第一句 Prompt
- 📖 **[完整進階操作手冊](https://sodahsu.github.io/notes/guide.html)**：收錄 [12 大職能 Prompt](https://sodahsu.github.io/notes/guide.html#crossroles)、[13 步互動實戰教學](https://sodahsu.github.io/notes/guide.html#tutorialLab) 與 [心跳／故障恢復指引](https://sodahsu.github.io/notes/guide.html#watchdog)


### 延伸閱讀

- **[Luna × UltraCode｜AI 開發派工指南](https://sodahsu.github.io/notes/luna-ultracode-guide.html)**：獨立補充教材，說明模型選擇、推理強度、Worker 分工與驗收；評級為暫定實務建議，非官方 benchmark。

---

### 為什麼需要這份指南？

帶團隊用 AI Coding Agents（如 Claude Code、Codex、Gemini）寫程式或整需求時，最常卡在這三件事：
1. 🤯 **PM／SA 覺得「需求越聊越亂」**：一句話就想叫 AI 開工，功能越長越散，誰說的才算完全沒共識。
2. 📱 **設計師覺得「手機版越改越破」**：請 AI 調一下手機版按鈕或間距，結果旁邊元件或桌機版也跟著走鐘。
3. 🤖 **工程師／主管覺得「開太多 AI 反而失控」**：好幾個 Agent 同時開工、互相蓋掉同一份檔案，有人卡住也不知道怎麼安全接手。

**不用先讀完一整本教科書！**  
這份指南把複雜概念拆成兩層：首頁先用 3 個生活化情境讓你 1 分鐘上手；真的要帶團隊實戰時，再到完整手冊查對應做法（**Orca** 負責 AI coding agent 的工作環境與上下文，**OpenSpec** 則是搭配它把規格講清楚的協作方法）。

---

### 三大常見痛點直接對照

打開 [互動體驗首頁](https://sodahsu.github.io/notes/)，只要做 3 個動作：**選情境 → 看看整理後的成果 → 帶走第一句 Prompt**。下表幫你快速對應到完整手冊的實戰練習：

| 你現在卡在哪一關？ | 首頁示範怎麼幫你？ | 核心解法（白話版） | 直接進手冊練習 |
| :--- | :--- | :--- | :--- |
| **PM／SA：需求總是改來改去** | 把混亂需求整理成「已確認／待決策／可驗收」 | 用 OpenSpec 把還沒講死的規則分出來，**先對齊規格再動手**；唯讀分析階段不用切 Worktree | [PM／SA 4 步教學](https://sodahsu.github.io/notes/guide.html?case=tutorial-pm-sa#tutorialLab) |
| **設計師：手機版怎麼改都不順** | 問題定位 → 鎖定最小修改範圍 → 驗收清單 | 用 Browser／Design Mode 指準元件，限制只改表單 CTA 與必要樣式，最後一起核對 **手機、桌機、鍵盤與 Diff** | [UX／Design 4 步教學](https://sodahsu.github.io/notes/guide.html?case=tutorial-design#tutorialLab) |
| **工程／主管：多 AI 難監督** | 任務分工 → 心跳與狀態查證 → 人工驗收把關 | 一個功能一個 Worktree、一位主要 Writer；先查證心跳、Dashboard 與 Terminal 再恢復，最後由**人類確認測試與 Diff** 才整合 | [Engineering 5 步教學](https://sodahsu.github.io/notes/guide.html?case=tutorial-engineering#tutorialLab) |

> 💡 **體驗說明**：首頁與教學模擬都是靜態示範，**不會**連線執行 Orca 或改動你的專案；產出的 Prompt 只要把內容換成你自己的非機敏示範資料，就能直接貼到有權限的 AI 工具裡使用。

---

### 完整操作手冊

準備好套用到真實工作流程時，直接前往 [完整操作手冊 (`guide.html`)](https://sodahsu.github.io/notes/guide.html)：
- 🛠️ **[12 種跨職能 Prompt 範本 (`#crossroles`)](https://sodahsu.github.io/notes/guide.html#crossroles)**：涵蓋 PM、PO、SA、UX/UI 設計師、前端設計師、前端工程師、後端工程師、QA、資安／個資、DevOps／維運、系統管理／客服、主管／協調者，點開即複製。
- 🪜 **[三套共 13 步互動實戰教學 (`#tutorialLab`)](https://sodahsu.github.io/notes/guide.html#tutorialLab)**：從 PM／SA 需求收斂（4 步）、UX／Design 畫面修正（4 步）到 Engineering 多 Agent 交付（5 步），每步都有前置條件、Prompt、預期輸出與人工檢查點。
- 🛡️ **[心跳監控與 Watchdog 監督流程 (`#watchdog`)](https://sodahsu.github.io/notes/guide.html#watchdog)**：分清楚 Worker Heartbeat、Agent Dashboard、Mobile Heartbeat 與 Runtime Supervisor 的真實能力與界線，避免誤以為 AI 卡住就會自動重啟。
- 🌿 **[Git Worktree 分支隔離開發 (`#orchestration`)](https://sodahsu.github.io/notes/guide.html#orchestration)**：讓不同功能在各自獨立的 Worktree 中開發，避免平行寫入踩檔。
- ⚖️ **職能分流原則**：PM／SA 需求整理採唯讀分析，**不要求建立 Worktree**；需要修改程式或介面時，才開功能 Worktree。

---


## 本機預覽與測試

純靜態 HTML／CSS／JavaScript，無需建置或後端服務。在功能分支執行：

```bash
python -m http.server 8080
# 瀏覽器開啟 http://localhost:8080/learning.html
node --test tests/*.test.mjs
# 安裝既有 CI 指定的 Playwright 版本與 Chromium 後：
node --test tests/browser-smoke.mjs
```

CI 同時驗證網站契約與 Chromium 桌面／手機流程。字體真實載入、窄視窗、完整互動及人工視覺驗收仍依 Issue #15 的測試矩陣逐項確認。

## 檔案結構

- `learning.html`：四專題共同入口。
- `claude-guide.html`：Claude 引導式單頁教材。
- `index.html`、`orca-openspec-designer-guide-with-ui.html`：Orca 短情境首頁，逐字一致。
- `guide.html`：Orca 完整操作手冊。
- `codex-models.html`：模型與推理程度比較。
- `luna-ultracode-guide.html`：Luna 與多代理派工。
- `SPEC.md`：網站資訊架構、內容與互動契約；`AGENTS.md`：維護規範；`tests/`：驗證。

## 維護與發布

功能修改先開 Issue，使用功能分支及 PR 至 `dev`；通過測試與人工驗收後，才依正式核准流程發布至 `main`。不要直接推送正式站，也不要將尚未驗證的項目標為完成。

官方資源：[Claude](https://claude.com/) · [Orca](https://www.onorca.dev/docs) · [OpenSpec](https://github.com/Fission-AI/OpenSpec) · [OpenAI 開發文件](https://developers.openai.com/).
