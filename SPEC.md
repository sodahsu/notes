# AI Learning Hub｜資訊架構、角色與監督規格

版本：2026-12-01

## 1. 目的、定位與真相來源

本 Repo 是 **AI 實務學習中心**，由 learning.html 進入三個專題，分「辦公應用」（Claude）與「AI 開發」（Orca × OpenSpec、Codex 模型與派工）兩組；另有完整示範「我的 AI 工作流程」（`workflow.html`，HUB-36），以及寫規格之前的「系統分析入門」（`system-analysis.html`，HUB-40；不算第四套教材）。Orca 專題保留入門體驗與完整操作手冊，短首頁只讓訪客迅速理解「這和我的工作有何關係」，用 3 個輕量任務體驗引發探索意願；詳細角色、技術、規格、Heartbeat、Watchdog 與故障處理保留在第二層手冊，不在首頁堆成長文章。

- Orca 是面向 coding agents 的開發環境；不是模型、不是 Jira／專案管理平台、不是 no-code 工具，也不保證自動完成業務核准或所有 Worker 故障恢復。
- PM／PO／SA 可在需要 Repo、規格、Mock 或開發上下文時使用 Agent 輔助 Planning；業務決策與正式專案追蹤仍由既有權責及工具負責。
- OpenSpec 是與 Orca 搭配使用的規格方法／工具，不得寫成 Orca 原生內建功能。
- 本手冊內容與互動的規格來源：本檔 `SPEC.md`。
- **入口網站**：`index.html`，由 `orca-openspec-designer-guide-with-ui.html` 作逐字一致鏡像。**完整操作手冊**：`guide.html`，保留既有全部教學章節、12 個角色 Prompt 與互動案例。
- 快速查閱：`README.md`。AI 維護規則：`AGENTS.md`。
- 可驗證行為：`tests/*.test.mjs`。測試通過不取代人工內容審查。
- Orca 產品能力以當前官方文件與版本為準；建議工作法不得冒充原生功能。

本 Repo 的 `SPEC.md` 規範本網站，不代替實際業務專案的 OpenSpec。其他專案中未批准／未實作的需求放在 `openspec/changes/`；只有經授權確認、實作與驗證的現行行為才進 `openspec/specs/`。

### 獨立補充教材

- Luna × UltraCode 派工教材併入 `codex-models.html` 第 04 節（`#luna`、`#luna-tasks`、`#luna-fleet`、`#luna-rules`），Luna 的推理程度用法在 `#luna-effort`；`luna-ultracode-guide.html` 只保留為舊網址轉址頁（見 HUB-23）。不改動短首頁、相容鏡像、完整手冊的章節或導覽契約。
- 內容需區分模型、原生推理程度與外部編排方式，字母評級等無實測依據的分級不得出現，適用範圍只能依官方事實（Luna 為小型快速模型、推理最高到 Max、不支援 Ultra）描述，未確認版本支援不得表述為官方 benchmark 或已實測結果。來源及適用範圍併入 Codex 頁的官方來源，支援桌面與手機閱讀。

## 2. 入門首頁與完整手冊分層契約

**短首頁 `index.html`** 不使用完整手冊的章節目錄，訪客只需看一句價值主張、三個生活化工作情境、輕量「原本 → 整理後」示意，再選擇複製第一句 Prompt 或前往完整操作。

**完整手冊 `guide.html`** 繼續持有下列 page-section-contract、HUB-12 的 chapter-group-contract、role-contract、problem-case-contract、tutorial-contract。從首頁前往時可依情境開啟對應教學，既有 `/#watchdog`、`/#role-*` 等深層連結應轉送到 `guide.html` 的對應錨點。

<!-- landing-mission-contract:start -->
| id | 卡關情境 | 完整操作對應 |
| --- | --- | --- |
| mission-pm | 需求一直改、規則不清楚 | tutorial-pm-sa |
| mission-design | 手機版介面不好用 | tutorial-design |
| mission-team | 多個 AI 同時開工難監督 | tutorial-engineering |
<!-- landing-mission-contract:end -->

- **LANDING-01**：首頁以一個主標、簡短副標、3 張情境選擇及 1 個動態成果預覽呈現短情境，另可提供全站共用的 `.site-nav` 與頁尾前的 `.next-topic`。副標用白話說明 Orca 與 OpenSpec 各做什麼，下一句請讀者點一個遇過的狀況（示範面板標明不是真實執行）；直接可見的情境文字不用沒解釋的術語。兩區塊不增加 LANDING-03 的必要動作；不得再次把 15 個技術章節直接攤在首頁。三張情境卡各有一個共用圖示（需求＝文件、畫面＝手機、協作＝人），放在卡片右上角。版面沿用 HUB-13 的元件語彙：兩行大標 Hero、不放英文眉標與章節編號、內容使用整個版心。每張卡只有身分與一句問題，不另加口號。示範區之後是黑底的「想自己動手？」段落，內文「完整手冊從安裝、第一個任務，教到多個 AI 分工。」，按鈕「從安裝開始 →」連到 `guide.html#quickstart`；首屏說明不另放快速入門連結，「接著學」只列 Claude App。情境卡整張可點，目前選中的卡以黑底白字加向下箭頭標示，未選的卡是淺底細框加向右箭頭（箭頭為裝飾）；緊接著的示範面板以「現在 → AI 整理後」兩格呈現前後差異（未滿 768px 上下排列），兩格各有一張示意圖，三個情境的示範面板同高（較短的情境底部留白）。桌面三張情境卡的角色、標題依列對齊，不因標題換行而垂直置中；768～1023px 卡片較窄，標題排在圖示下方；未滿 768px 維持單欄自然高度。任何寬度下，卡片、控制項與文字不得裁切、不得超出可視寬度，裝飾箭頭不得蓋住文字。
- **LANDING-02**：情境選擇會更新「原本問題、整理後示意、簡短 Prompt、完整操作連結」。選擇或切換情境時立即顯示對應成果，必須標示只是示範。Prompt 收在「把這段話貼給你的 AI 試試」。每段 Prompt 自己帶虛構情境，貼給任何聊天 AI 都能做，不依賴讀者手上沒有的示範專案或表單；下方一行說明會看到什麼、怎麼核對，無 JavaScript 版本同樣顯示。Prompt 必須保留「只讀不改」「不自行決定未確認的規則」「沒有回覆不等於停止」。
- **LANDING-03**：首頁完成任務只需 3 個動作：選情境 → 看前後差異 → 複製第一句／進入詳細步驟；不得要求先懂 Git、Worker 或 OpenSpec。
- **LANDING-04**：首頁示範 Prompt 的文字框可直接編輯，「複製這句話」複製文字框目前內容；切換到另一個情境時，文字框回到該情境原文。輸入內容不寫入任何儲存空間、不傳輸，重新載入即回到原文。複製成功才顯示成功；失敗時選取文字框全文供手動複製。無真正 Orca 執行、無登入、無個資、無教學資料儲存或傳輸；允許本站字體資源請求、HUB-06 的 GA4 瀏覽統計及使用者點擊官方連結。
- **LANDING-05**：首頁與鏡像 HTML byte-identical；完整手冊獨立在 `guide.html`，原有 15 個章節、12 職能、6 個問題與 3 套完整互動教學全部保留。上線時驗證兩層連結，不得只測首頁。
- **LANDING-06**：保留舊網址錨點相容性，從 `/#watchdog`、`/#role-*` 等既有技術章節入口自動導至 `guide.html#...`；`/#journey` 保留為短首頁的體驗入口，完整教學改由 `guide.html?case=...#tutorialLab` 開啟對應情境。
- **LANDING-07**：桌面與手機的 tab 切換、鍵盤操作、成果即時顯示、Prompt 複製成功／失敗、舊錨點轉送與所有完整手冊舊功能必須通過 Node 與 Chromium 回歸測試。
- **LANDING-08**：這是使用動機導向的資訊架構假設；CI 只可證明互動與技術規格，不可宣稱已用訪談或可用性測試證明「更容易學習」。
- **LANDING-09**：首頁與逐字鏡像提供 canonical 及 Open Graph 的 title、description、url、type；標題與描述沿用頁面既有 `<title>` 與 meta description。分享圖等其他中繼資料依 SEO-04。
- **LANDING-10**：每個情境的示範 Prompt 附近以一行說明哪些內容是虛構示範、改用自己的工作時要換什麼，依該情境實際內容撰寫；無 JavaScript 版本同樣顯示。示範 Prompt 原文不因此改寫。

完整手冊只有一個章節導覽：章節列本身就是目錄（HUB-12、HUB-22），依 chapter-group-contract 分組列出全部 page-section-contract 章節，外層容器為 `#chapter-toc`。原本的 hero 三個入口按鈕、「本頁目錄」區塊與章末以外的重複連結已移除，各章錨點不變。

<!-- page-section-contract:start -->
| id | 章節目的 |
| --- | --- |
| why | Orca 定位、適用與不適用情境 |
| quickstart | 第一次使用與第一個任務 |
| journey | 以 PM／SA、設計、工程三個案例說明任務前後差異與可交付成果，並提供四階學習路徑 |
| crossroles | 12 種職能入口與可複製 Prompt |
| planning | 唯讀調查、計畫與人工核准 |
| openspec | Change 與現行 Spec 的界線、規格同步步驟 |
| designer | 設計師的 Browser／Design Mode 工作法 |
| frontend | 前端工程流程 |
| mobile | 手機 companion、RWD、Emulator 與 WebView |
| teamwork | 端到端交付流程、責任矩陣與任務來源 |
| orchestration | Run／Task／Dispatch／Worker／Coordinator |
| safety | Agent 權限、資料與不可逆操作治理 |
| problems | 六種常見痛點的互動切換 |
| watchdog | Heartbeat、狀態監控、Watchdog 與 Recovery |
| reference | 名詞、CLI 與官方文件 |
<!-- page-section-contract:end -->

<!-- problem-case-contract:start -->
| id | 使用者問題 |
| --- | --- |
| agent-handoff | AI 額度用完，需要換 Agent 接手 |
| worktree-conflict | 多個功能同時開發，避免互相踩檔案 |
| diff-review | AI 擴大修改範圍，需要檢查 Diff |
| design-mode | 想直接指出畫面元件並修正 |
| checkpoint | 隔天回來或換人接手，需要進度快照 |
| worker-watch | Worker 沒回應，需要判斷是否卡住與安全恢復 |
<!-- problem-case-contract:end -->


### WEB requirements

- **WEB-01**：所有站內 `href="#..."` 必須指向真實且唯一的 HTML ID。
- **WEB-02**：常見痛點保留六個互動案例；切換內容不得重建按鈕或遺失焦點。案例按鈕文字與按鈕左右邊緣至少相距 12px；案例標題、欄位名與內文在字級或字重上可分辨。
- **WEB-03**：桌面與窄螢幕可閱讀；`details/summary` 支援滑鼠與鍵盤；職能捷徑會自動展開對應 Prompt。
- **WEB-04**：`index.html` 與鏡像 HTML 必須逐字一致；`guide.html` 保存完整手冊，不得破壞原有 JavaScript。
- **WEB-05**：完整手冊的章節列、頁面章節、職能數量以本檔契約為準；首頁三個情境以 landing-mission-contract 為準，測試不可寫死互相矛盾的數字。
- **WEB-06**：PR 須在本機執行 Node 測試與真實 Chromium Browser Smoke Test、readability，附 commit SHA、指令及結果；未執行標 NOT_RUN／BLOCKED，不等於通過。自動 CI 僅 main push 啟動，正式部署前所有必要閘門必須成功。
- **WEB-07**：Browser Smoke Test 至少覆蓋契約中的導覽、所有職能捷徑、所有痛點案例、鍵盤展開、無 JS 例外與非預期橫向溢出；桌面 1280×800、手機 390×844。
- **WEB-08**：完整手冊的主導覽就是依 chapter-group-contract 分組的章節列，列出全部 page-section-contract 章節；章節列的 id 放在 `details` 本身，從站內連結、別頁連結、重新整理以網址錨點進入章節或章內目標時，該章展開、目標標題進入視窗。不得另設與章節列重複的章節導覽；章末「收起這章」只回到自己這章，不屬導覽。
- **WEB-09**：首頁只提供三種生活化的工作成果示意，先吸引探索再連至完整操作手冊；不可將技術名詞與長篇操作文字放在第一層。
- **WEB-10**：第一次使用需分流「文件／需求工作」與「程式／介面工作」。PM／SA 不得被要求為唯讀需求分析建立 Worktree；只有要修改 Repo 或開發程式時才進入 Worktree 路徑。
- **WEB-11**：提供分階學習路徑：第一次完成單一任務、日常工作流、多 Agent 協作、團隊治理；每階段說明適用時機與下一步，不要求新手先學完進階術語。
- **WEB-12**：首頁情境捷徑必須能通往對應的完整教程，進一步由完整手冊的職能捷徑開啟各自 Prompt；不可全部導向同一泛用案例。
- **WEB-13**：Quickstart 必須將文件／需求工作與程式／介面工作分流；文件唯讀分析不要求 Worktree，程式修改才進入 Git 工作區流程。
- **WEB-14**：完整手冊提供自己的 canonical 及 Open Graph 的 title、description、url、type；標題與描述沿用頁面既有 `<title>` 與 meta description。分享圖等其他中繼資料依 SEO-04。


## 3. 互動式實作教學契約

新增於 `journey` 區塊中的三個互動教學案例。教學使用安全的示範資料與靜態範例，不連接客戶系統、不執行使用者專案命令，也不自動核准或寫入正式規格。

<!-- tutorial-contract:start -->
| id | 教學案例 | 主要職能 | 預期成果 |
| --- | --- | --- | --- |
| tutorial-pm-sa | PM／SA：需求整理 | PM、PO、SA | 需求摘要、流程／Scenario、待確認清單與人工核准 Gate |
| tutorial-design | UX／Design：畫面改善 | UX/UI、前端設計師 | 問題定位、修改指令、畫面／Diff／RWD 驗收清單 |
| tutorial-engineering | Engineering：多 Agent 交付 | 前端／後端、QA、主管 | Worktree／Task 分工、Worker 狀態、測試證據與整合 Gate |
<!-- tutorial-contract:end -->

- **TUTORIAL-01**：完整手冊 `guide.html#journey` 中，三個案例以可切換的教學面板呈現，面板收在 `#tutorial-practice` 收合區，經錨點或 `?case=…#tutorialLab` 進入時展開；一次聚焦一個案例，顯示目前案例名稱與步驟位置，不記錄完成進度。
- **TUTORIAL-02**：每個案例至少包含 4 個有順序的步驟；每步需提供「輸入資料／前置條件、在 Orca 中做什麼、可複製 Prompt、預期輸出、人工檢查點」。
- **TUTORIAL-03**：每個步驟可獨立複製 Prompt；複製失敗或 Clipboard API 不可用時，畫面仍提供可選取的完整文字，不得假裝已複製。
- **TUTORIAL-04**：可前進、返回步驟及切換案例；切換案例後步驟回到第一步；不需完成勾選即可前後切換，不可宣稱 AI 已執行。
- **TUTORIAL-05**：明確標示 Orca／Agent 執行動作與人工核准責任。PM／SA 的唯讀分析不要求 Worktree；工程案例才使用 Worktree／Orchestration。
- **TUTORIAL-06**：工程案例必須包含 Task／Dispatch 身分、Worker heartbeat、Coordinator review、QA 測試及人工整合 Gate；不宣稱自動 Watchdog 可保證恢復。
- **TUTORIAL-07**：教學只使用虛構示範內容；不得要求貼入政府客戶個資、正式 Token、機敏檔案或生產資料。
- **TUTORIAL-08**：桌面及手機均可操作；鍵盤可切換案例與步驟；切換後焦點與 aria-selected／aria-current 等可及性狀態正確。案例標題、步驟標題、欄位名與內文在字級或字重上可分辨。使用者以「上一步／下一步」換步後，步驟標題不在畫面內時捲動到標題且不被遮住，系統開啟「減少動態」時不做平滑捲動；標題已在畫面內時不捲動。首次載入與 `?case=` 深層連結不因此改變捲動位置。鍵盤換步後焦點留在原按鈕，按鈕因到達首末步而停用時移到步驟標題。
- **TUTORIAL-09**：Node 測試須將 tutorial-contract 與實際面板、步驟、Prompt 數量及必要欄位對照；Chromium E2E 驗證切換、前後步、複製回退、無完成勾選、手機版及無 JS 例外。
- **TUTORIAL-10**：修改教學步驟、案例或 Prompt 時，同一 PR 同步更新 SPEC、兩份 HTML、README（若影響入口）、Node 與 Chromium 測試。
- **TUTORIAL-11**：切換教學案例重置該案例目前步驟至第一步；不得記錄完成勾選，不得儲存或傳送學習進度。
- **TUTORIAL-12**：每個案例在 Prompt 上方以一行說明哪些內容是虛構示範、改用自己的工作時要換什麼，依該案例實際內容撰寫；Prompt 原文不改、文字區維持唯讀；無 JavaScript 版本同樣顯示。

## 3. 角色情境契約

每個職能都必須有具體情境、輸入、工作步驟／Prompt、交付物與人工驗收責任。Agent／Coordinator／Worker 是 Orca 執行角色，不等於公司組織職稱。

<!-- role-contract:start -->
| id | 職能 |
| --- | --- |
| role-pm | PM 專案經理 |
| role-po | PO／業務負責人 |
| role-sa | SA 系統分析師 |
| role-ux | UX/UI 設計師 |
| role-frontdesign | 前端設計師 |
| role-frontend | 前端工程師 |
| role-backend | 後端工程師 |
| role-qa | QA 測試人員 |
| role-security | 資安／個資負責人 |
| role-devops | DevOps／維運 |
| role-support | 系統管理／客服 |
| role-lead | 主管／Coordinator |
<!-- role-contract:end -->

- **ROLE-01**：PM 規劃、PO 業務決策、SA 規格與契約、UX/UI 體驗、前端設計師互動落地、前端工程師工程品質、後端資料與授權、QA 驗證、資安風險、維運上線與主管資源決策需分清楚。
- **ROLE-02**：政府標案與多階段繳費案例僅示範，不代表未經確認的客戶業務規則。
- **ROLE-03**：PM／SA 文件分析不必預設建立 Worktree；只有需要修改 Repo 或獨立開發功能時才考慮。
- **ROLE-04**：Role Prompt 預設唯讀，區分已確認、推論、待確認；寫入、對外操作與業務核准由人決定。
- **ROLE-05**：完整手冊 12 個職能 Prompt 可直接改用。每個 Prompt 開頭是 1～3 行「名稱：【要填的內容】」欄位（依該職能「輸入」段落決定），空一行後接原本的 Prompt 本文；`#crossroles` 章首提示「先把【】換成自己的內容；機敏資料先去識別化」。有 JavaScript 時每個 Prompt 下方有複製按鈕（高度至少 44px），複製整段（欄位加本文）；成功才顯示「已複製提示詞」，無法複製時選取該 Prompt 全文並顯示「已選取文字，請手動複製」，不得顯示成功。無 JavaScript 時不出現複製按鈕，Prompt 仍可展開閱讀與手動選取。

## 4. Planning、Orchestration 與規格同步

- **PLAN-01**：Planning 是工作方法：需求與證據分析、範圍、依賴、風險、交付物及驗收計畫；不是 Orca 內建 PM 模組。
- **PLAN-02**：Orchestration 是 Orca 的正式多 Agent 編排層，包含 Run、Task、Dispatch、Worker、訊息與 Decision Gate；它不代表需求已核准。
- **PLAN-03**：OpenSpec 是搭配 Orca 使用的規格方法／工具。待實作／未批准意圖放在 `openspec/changes/`；已實作、驗證、經授權確認的現行行為才進 `openspec/specs/`。
- **PLAN-04**：單一完整功能原則上一個 Worktree／一位主要 Writer；可有多個唯讀調查與驗收代理，但禁止未授權的共檔案平行寫入。
- **PLAN-05**：需求變更時，在同一 PR／變更中評估並同步更新 Change／Spec、文件、Mock／API 契約及驗收測試。
- **PLAN-06**：驗收狀態使用 PASS、FAIL、NOT_RUN、BLOCKED。Git 破壞性操作、正式部署、資料異動與個資揭露保留人工 Gate。
- **PLAN-07**：Orca 原生編排是 Run／Task／Dispatch／Worker／訊息的唯一狀態管理來源；同一 Task 不得同時交由 Orca 與外部 dispatcher 執行，不建立第二套 dispatcher。
- **PLAN-08**：Coordinator 模型中立，負責拆解、選路由、派工、監督與最終驗收；編排模式不親自實作。Worker 在授權範圍內修改、測試與回報。Provider／Model／Effort 逐 Worker 依任務、風險與當前 host 能力確認，不繼承 Coordinator 設定。
- **PLAN-09**：Orca 手冊以 UI-first 作為新手預設路徑：Add Repo → Create Worktree → Workspace Launcher 選 Agent／Chat 或 CLI → Agents Feed／通知追蹤 → Diff／Annotate AI Diff 審查 → 測試與 Git 交付。CLI／Orchestration 作為進階路徑，不可讓新手先從命令列開始。「第一次開始」是唯一預設攤開的章節，依序直接可見：只整理文件者改用 PM、SA 提示詞（不用開工作樹）的一行；下載 Orca、裝好並登入 Claude Code 或 Codex（附兩者官方安裝連結與帳號條件）、準備測試專案三步；「先懂兩個詞：Git 和工作樹」（`#git-worktree`，存檔才回得去、沒存的可能救不回、同一份檔案不交給兩個 AI、工作樹擋不住 AI 碰到其他資料並連到安全與權限章）；第一個任務（`#orca-ui-first-loop`：五個步驟、可複製的提示詞，含專案不得有機密資料或是正在使用的系統、改到別的檔案就不要存、AI 說完成不算、部署／刪除／付款／對外寄送由人核准；第 4 步正下方有修改對照示意圖：一個檔案多一節、另一個和原本一樣；1024px 以上分兩欄，左欄第 1～3 步、右欄第 4～5 步與人工核准提醒，DOM 與編號順序仍是 1～5，未滿 1024px 單欄，768～1023px 示意圖在第 4 步文字右側）。路線、合併、清理、介面位置、交付與進階用法收在該章唯一的收合區「每一步的細節與進階用法」，依「準備、做的時候、做完之後」分段；768px 以上這三段分欄（1024px 以上三欄）、只整理文件與改畫面或程式兩條路線並列、介面位置與完成標準並列，未滿 768px 單欄。多 Agent 協作章可先跳過（寫在該章的章節列說明），章內連回第一個任務；直達 `#orca-ui-first-loop` 的連結點擊後任務標題進入視窗，無 JavaScript 時亦同，提示詞可手動選取。
- **PLAN-10**：教材需區分 Sidebar、App rail、Agents Feed、實驗性 Activity Center、Structured Chat、Terminal 與 Mobile Home 的責任；標註版本／平台／Experimental 限制，不以舊截圖或舊選單路徑當作通用介面。

## 5. 任務管理與端到端交付

- **FLOW-01**：教學交付鏈為需求／Issue → PO 核准 → SA Scenario／契約 → 設計與實作 → QA／資安 → PR／部署 → 維運交接。
- **FLOW-02**：GitHub、GitLab、Jira、Linear 等任務來源須實際連線與授權；Issue 狀態、Worktree 狀態、Agent Dashboard 狀態與業務驗收不得混為一談。
- **FLOW-03**：Issue、Worktree、PR、CI、測試與交付證據需可追溯。Agent 顯示 Done 不代表 PM／PO 已驗收。
- **FLOW-04**：部署交付包含環境、上線核准、回復策略、監控與操作交接。
- **FLOW-05**：Orca Task 是編排工作項目，不等於 Git Task；一個可獨立驗收的功能才對應一個功能 Worktree。Orca 的 Run／Task／Dispatch 狀態不得取代 Git branch、commit、Diff、PR、CI 與 merge 證據。
- **FLOW-06**：Codex 新啟動需使用專案目前登記的 verified startup 入口完成 Worktree registry 與 Hook Trust Preflight；未知來源、混合來源或回執不符時 fail closed。此 wrapper 是專案工作流，不得描述成所有 Orca 安裝內建能力。

## 6. Heartbeat、Watchdog 與 Recovery 契約

<!-- watchdog-contract:start -->
| 能力 | 分類 | 本手冊必須說清楚的行為 |
| --- | --- | --- |
| Worker Heartbeat | Orca 原生 | Worker preamble 明確要求時才回報 heartbeat；訊息需帶 taskId 與 dispatchId，不得自行假設固定週期。 |
| Agent Dashboard | Orca 原生（Experimental，官方 2026-12 說明已不再提供給新使用者） | 先前已啟用者仍在 Settings → Experimental；看板欄位為 Needs You／Working／Done／Idle（Idle 為約 30 分鐘未回報，預設隱藏）。依 Agent status hooks 判斷；是狀態視圖，不是程序存活保證。教材須註明「你的版本不一定有」。 |
| Mobile Heartbeat | Orca 原生 | 手機追蹤桌面 Agent process heartbeat；卡住的 spinner 可強制刷新 Worktree row。這不是 Worker auto-recovery。 |
| Runtime Supervisor | Orca 原生（平台受限） | 監督 Orca Server 程序並在異常退出後重新啟動；不是個別 Worker Watchdog。官方 service install 支援 macOS／Linux，Windows 尚不支援。 |
| Worker Recovery | Orca 原生的明確操作 | worker-show／worker-read／worker-stop／worker-start --retry-of；需先查證再由 Coordinator 決定，不能當成自動重派。 |
| Worker Watchdog policy | 本手冊建議的團隊流程 | 以 heartbeat、checkpoint、Dashboard、Dispatch 與 Terminal 證據判斷 Healthy／Slow／Stale／Failed／Blocked；觀察門檻由團隊設定。 |
<!-- watchdog-contract:end -->

- **WATCH-01**：不得宣稱 Orca 已提供通用 Worker Watchdog，可在 heartbeat timeout 後自動 kill／restart／retry。官方文件未承諾這種自動故障恢復。
- **WATCH-02**：Worker heartbeat、Agent Dashboard 狀態、Mobile heartbeat、Runtime Supervisor 必須分別說明，不可混稱同一種心跳。
- **WATCH-03**：Orchestration `check --wait` 等待期間每 15 秒寫到 stderr 的 JSON keepalive（`_keepalive`；舊名 `_heartbeat` 暫留相容），是等待命令本身的訊號，不是 Worker heartbeat interval。
- **WATCH-04**：Worker 只有在目前 preamble 明確要求時才送 heartbeat，且需帶 taskId／dispatchId；官方沒有承諾固定 Worker heartbeat 秒數。Watchdog timeout 由團隊依任務類型與長指令設定，不得把 15 秒當成 Worker 週期。
- **WATCH-05**：疑似失聯先檢查 Worker／Dispatch／Terminal；只有確認前一個 Dispatch 安全結束，才可明確 retry，並重新指定 Worktree／host placement。`#watchdog` 打開後章首提供「看到什麼、先做什麼」白話短表，不列指令；「沒有回應不等於停了」「不保證自動停止、重啟或重派」「確認前一個停了才能重試」打開本章後不需再展開即可見。「症狀、先查什麼、指令」工程對照表收在 `#watchdog-check-commands`，指令欄只列本章既有的查看指令，不列停止或重試指令。痛點案例「AI 沒回話」提供「看檢查指令」連結到本章檢查指令所在的 `#watchdog-check-commands`；該折疊區預設收合、點擊即展開，無 JavaScript 時可點開閱讀、案例的靜態內容也保有同一連結。
- **WATCH-06**：Runtime Supervisor 只監督 Orca Server，不可描述為個別 Worker 的看門狗。
- **WATCH-07**：Agent Dashboard 的 Needs You／Working／Done／Idle 是看板欄位；紅點代表 blocked／interrupted／failed。它是 Agent 狀態，不是業務交付狀態。
- **WATCH-08**：目前官方建議事件喚醒式 Coordinator 流程：Worker 回報、提問或停止時 Orca 喚醒 Coordinator，Coordinator 再執行 `check --run <runId>`；不可要求永遠輪詢作為唯一監督方式。
- **WATCH-09**：Agent Dashboard 為實驗功能且官方已不再提供給新使用者，既有啟用者位於 Settings → Experimental；Agent status hooks 可用 `orca agent hooks status|on|off --json` 檢查與切換。沒有狀態指示時，先確認 Agent CLI 是從 Orca Agent picker 啟動且 hooks 已啟用。
- **WATCH-10**：`consumer_fenced` 表示收件匣消費者競爭／隔離，不能推論 Dispatch 已撤銷；須查明 worker liveness 與收件匣狀態。不得僅憑此狀態 release 或 retry。
- **WATCH-11**：`outcome_unknown`、遠端失聯、無 heartbeat 或無新訊息均不足以證明 Worker 已停止。只有積極證據確認 failed／stopped，且確認沒有仍在寫入的 Worker，才可明確 retry；重試需指定 Worktree／host placement。

## 7. 安全與權限治理

- **SAFE-01**：Orca 對支援 Agent 可能預設帶入高自主權啟動參數；須提醒使用者在 Settings → Agents（Agent Permissions）檢查權限預設與每個 Agent 的 launch arguments，依專案敏感度調整。不可假設每次操作都會詢問。
- **SAFE-02**：Worktree 是 Git 工作目錄隔離，不是完整 OS 安全沙箱。
- **SAFE-03**：正式憑證、客戶資料、個資、未授權檔案與具寫入權的連接器遵守最小權限與資料最小化。
- **SAFE-04**：刪除、重設、強制推送、正式部署、改權限、正式資料異動等不可逆操作需獨立人工核准。
- **SAFE-05**：Skills／MCP／外部 Agent 安裝前檢查來源、權限、資料流與供應商政策；前端遮罩不能取代後端授權。
- **SAFE-06**：Codex Hook Trust Preflight 僅在可證明 Hook 來源屬於允許範圍時才可進入受控恢復；repo-local、混合或未知來源、狀態不符與讀取失敗一律 fail closed。不得寫入 trusted hash、略過 hooks 或改走未驗證的裸啟動入口。

## 8. 規格同步維護規則（所有後續 PR 必遵守）

1. 變更前閱讀 `SPEC.md`、`AGENTS.md`、`README.md`、入口兩份 HTML、完整手冊 `guide.html` 與相關測試。
2. 章節、導覽、職能或 Watchdog 能力有變更時，在同一 PR 更新對應契約表及受影響的 WEB／ROLE／PLAN／FLOW／WATCH／SAFE 條文。
3. `index.html` 與 `orca-openspec-designer-guide-with-ui.html` 必須逐字一致；`guide.html` 保留完整手冊，兩層不可互相覆寫。
4. 若影響入門或公開承諾，同步更新 README；修改可觀察行為時同步更新 Node 與 Chromium 測試。
5. 測試必須從本檔契約讀取導覽與角色，不得在多處寫死互相矛盾的數量。
6. 官方功能敘述需附當前官方來源；未確認功能標為未確認，建議工作法標為建議。
7. 執行 `node --test tests/*.test.mjs` 與 `node --test tests/browser-smoke.mjs`；在 PR 標示 PASS／FAIL／NOT_RUN／BLOCKED。
8. 未通過驗證或未經核准，不可宣告完成、部署或合併。

本檔是手冊維護契約，不保證 AI 或 Git 自動更新規格；每次修改仍須由作者與 CI 驗證。


## 9. AI Learning Hub 補充教材入口（2026-12-01）

`learning.html` 是跨專題索引，不取代既有 Orca 兩層教學契約；首頁／相容入口在全站導覽新增一個學習中心連結，三個工作困境與完整手冊維持原樣。

<!-- hub-topic-contract:start -->
| 路徑 | 專題 |
| --- | --- |
| claude-guide.html | Claude App 行政、財務、人資引導式自學 |
| ./ | Orca × OpenSpec |
| codex-models.html | Codex 模型與派工（含 Luna × UltraCode） |
| system-analysis.html | 系統分析入門（寫規格之前） |
| workflow.html | 我的 AI 工作流程（完整示範） |
<!-- hub-topic-contract:end -->

- **HUB-01**：三個獨立專題、系統分析入門（HUB-40）與把三套教材串起來的完整示範（HUB-36）可從學習中心進入；不新增後端或會員，前端以 Vue 3 + Tailwind CSS 在建置時預先產生靜態 HTML（見 HUB-06）。共用 editorial「lab」風格（淺灰紙面底、近黑文字、橘紅色塊、直角無陰影）、全站 Maple Mono 繁體中文版字體及系統字體備援，並有返回入口；各頁仍可獨立使用。
- **HUB-02**：Claude 保留原 v3.0 單頁內容、15 張內嵌操作示意、三職務、引導式流程、內嵌下載素材與測驗；允許改善視覺、站內導覽及教學提示的閱讀性，但不得刪除或改變原教材的事實、互動、素材、答案與核對契約。三專題皆自由閱讀，不記錄學習進度、不設完成勾選或解鎖；練習可直接查看參考答案，不評分。操作示意不是實機截圖，學員自行確認成果。
- **HUB-03**：Codex 頁根據 2026-12-01 五頁教材整理，並於 2026-12-22 依官方文件與 CLI 更新紀錄核對（模型陣容以 GPT-6.3 Astra、GPT-6.2 Sol、GPT-6.1 Terra、GPT-6 Luna 為準，Luna 支援到 Max、不支援 Ultra）；模型、推理、Ultra、速度及編排分開，官方舊版稽核數據標為特定實測、非通用額度比例；預設/可用性依版本，派工設定是建議。Luna × UltraCode 不是新的模型或保證原生 Ultra，適用範圍以官方事實為準，教材放在同頁「把工作分給多個 AI」章節列。Hero 顯示「資料核對日 2026-12-22」，重新核對後與 sources 的記載一起更新。選模型對照表中 Terra 那一列含切版（首次出現處說明是把設計稿做成網頁），和 `#effort`、`#dispatch` 的建議一致。UltraCode 與 Luna 推理程度表的 Worker 首次出現處各附一句白話說明。Hero 副標是「Codex 是 OpenAI 的寫程式 AI。」對照表下方有「現在試一次」四步：在練習專案輸入 `/model`（附官方安裝說明連結）、選 GPT-6.1 Terra 與 Low、貼上只在 README 最後加一句話且只改這個檔案的指令、打開 README 確認只多那一句；步驟的模型要和對照表一致。「可選模型依方案而異」保留。直接可見處不用「主代理」，分派工作的 AI 寫「負責分派工作的 AI」。多個 AI 分工只寫分派者用哪個模型，其他工作指回對照表，不另列一張派工表。官方來源的 Codex 模型與更新紀錄連到 `learn.chatgpt.com/docs/models`、`learn.chatgpt.com/docs/changelog`。

<!-- hub-frame-contract:start -->
| 頁面 | 放置章節 id |
| --- | --- |
| codex-models.html | effort |
<!-- hub-frame-contract:end -->

- **HUB-14**：依 hub-frame-contract 在指定章節列（Codex 是「調高推理程度」的開頭）放一張「模型、推理、協作：三件不同的事」表，依序列出模型、推理、協作，每欄一格。只有 Codex 頁需要這張表：Claude 頁的第 2 章、提問與交辦對照區與第 11 章已講過這三欄，另做一張表等於在同一頁重講。內容取自同頁既有教材（Codex 的三格是這三句說明唯一的出處，段落不重複），保留原章節與 HUB-03 的產品區分。沿用 HUB-06 色票，以原生表格加共用 `.lab-table` 容器呈現（可聚焦、有捲動提示；同一頁的表格區域各用自己的標題當名稱，重複出現的提示框也各有名稱），窄螢幕可在表格範圍內橫向捲動，390px 時頁面無水平溢出。表格不讀寫瀏覽器儲存。

- **HUB-04**：各專題頁與入口同步維護 README、規格及 Node/Chromium 測試；仍須走 PR、測試與核准，不能宣稱未經驗證的 Pages 已部署。原 Orca 首頁與鏡像逐字一致，`guide.html` 維持原教學契約，可改善主題、字體、返回入口及教學文案閱讀性。


- **HUB-05**：共同入口以工作需求引導三專題，完整示範排在三專題之後；依序說明適用對象、可取得成果及行動入口；各套學習內容收在學習中心「教材使用說明」的收合區。README 先介紹全站，再呈現 Orca 子專題；入口、README、公開介紹不得互相矛盾。入口及導覽文案採專業、清楚的教學語氣，保留工作情境與操作引導，避免宣傳口號、遊戲化用語及不必要的裝飾性表情符號。GitHub About 及正式網址待發布核准後同步。README 的讀者是第一次看到 repo 的一般人，依序為一句話說明、主視覺圖、為什麼有這個網站、三套教材（其後一兩句介紹系統分析入門與完整示範）、怎麼開始、歡迎分享、參與；建置、測試、發布與色票字體規範放在 `docs/maintaining.md`。
- **HUB-37**：授權：文字和圖採 CC BY 4.0（`LICENSE`，官方全文），程式採 MIT（`LICENSE-MIT`）。Orca 官方截圖、字體，以及各家產品的名稱和商標不包含，照原本的授權。每頁頁尾由共用的 `SiteFooter.vue` 寫授權說明並附 `rel="license"` 連結，不寫作者。之後放別人的圖或文字，要先確認可以散布，並寫進 README 的「不包含」。

- **HUB-13**：學習中心只有一種專題入口：「學習專題」標題後，依「辦公應用」（Claude App）與「AI 開發」（Orca × OpenSpec、Codex 模型與派工）兩組呈現專題卡，組名為 h3、卡片標題為 h4。專題卡之後先是「寫規格之前」組（h3）：系統分析入門不是工具教材、不算第四套，只放一列黑底連結到 `system-analysis.html`（粗體「系統分析入門」、一般粗細「先問清楚需求」、右側箭頭），樣式與高度同下述完整示範那一列。最後一組是「完整示範」（h3）：它是把三套教材串起來的例子、不算第四套教材，所以不做卡片，只放一列黑底連結到 `workflow.html`（粗體「我的 AI 工作流程」、一般粗細「從一句話做到上線」、右側箭頭），整列可點、高度至少 56px、hover 只移動箭頭；1024px 以上占滿三欄，手機放不下時文字分兩行、箭頭留在右邊。每張卡是一個入口：直角細框、底部整列黑底行動列、名稱下一張代表該專題的示意圖（未滿 1024px 時圖在左、說明在右），整張卡都可點但只有一個連結；卡片名稱下以次要文字一行說明這是什麼；接著以「問題句」寫出讀者手上的工作（原「我想做什麼」的情境併入此句），再寫適合對象與行動連結，不另加分類眉標，也不另寫學習成果（三套教材教什麼、怎麼練習收在使用說明）；學習內容收在「教材使用說明」的收合區，該節只有資料與權限提醒直接可見；不另設與專題卡重複的任務入口。專題卡是唯一的「專題入口」；其後的「依關鍵字找」（HUB-29）是查詢用索引，只列直達章節的關鍵字，不重複專題卡的介紹、不連到專題首頁。Hero 橘帶放主視覺插畫（HUB-32）。1280px 寬度三張卡並排（辦公應用佔一欄、AI 開發佔兩欄）、390px 單欄，頁面不得出現非預期水平溢出；連結可用鍵盤聚焦且焦點可見。版面以學習中心為樣板，Orca 入門頁與 Codex 頁沿用（LANDING-01、HUB-23）：以 `src/components/ui/` 的 Tailwind 元件組成；Hero 是大標（「AI 實務／學習中心」兩行）加副標（副標末句寫明「免費閱讀，不用註冊。」），說明位置是一個整句連結「第一次用 AI？先請 Claude 幫你寫一封信 →」（到 `claude-guide.html#guide`），下接滿版橘帶與「瀏覽學習專題」；章節不放英文眉標與章節編號，內容使用整個版心；專題卡與完整示範之後直接接「依關鍵字找」（首屏的第一步連結已經說明怎麼開始，不另列開始步驟），它在 1024px 以上排四欄、768～1023px 兩欄、手機一欄。
- **HUB-06**：各教材頁、轉址頁及相容鏡像以 editorial「lab」風格色票為基準：底色 #E4E4E2、卡片／表格底 #F4F4F2、標題、粗體與細線 #111111、內文 #2E2E2D（token `--color-text`，深色底與橘色塊上不套用）、次要文字 #4A4A48、弱分隔線 #C4C4C1、橘紅 #FF4A1C 與小字橘色 #A82C0C。#FF4A1C 只用於大面積色塊、粗橫帶與大標裝飾，不得作小字顏色，色塊上的文字用 #111111；需要橘色的小字、連結與焦點提示用 #A82C0C。白色只用於黑底上的文字與圖示。全站直角（border-radius 0）、無陰影、無漸層；線只用來分開一列一列的內容（表格、章節列、測驗題）和大段的開頭；已經用留白、底色、圖示或連結底線分開的地方不再加線，收合列只有上緣一條線，同一個交界不出現兩條線；保留語意警告色（無圓角、細框）。裝飾圖形為灰階，教學截圖保留原色並加 1px 細框；橘紅色塊只出現在 Hero 橫帶、主視覺插畫（HUB-32）與 HUB-31 的「由人來做」標示。全站文字（正文、標題、按鈕、程式碼、Prompt、分享圖）用同一套字體：Maple Mono 繁體中文版，中文收成一般字寬、標點置中、不帶連字；兩個字重，一般字為英文 Light、中文 ExtraLight，粗體為英文 Medium、中文 Light。字的邊緣用灰階平滑（`-webkit-font-smoothing: antialiased`）。一塊內容裡最多一處粗體，標籤、按鈕、連結清單、表格第一欄與清單開頭的詞用一般粗細。字體檔放在本站，建置時只留頁面用到的字，不連第三方字體服務；每個字重拆兩份（`unicode-range`）：首屏字（全站的非漢字，加上每頁開頭 400 個可見字裡的漢字）預載，其餘漢字（含只出現在 JavaScript 裡的字）排版用到才下載，晚到也照樣換上、下載時不擋首屏字，兩份同名同字重、全站共用；載不到時依序用 Noto Sans TC／PingFang TC／Microsoft JhengHei／system-ui，換成較寬的系統字體時版面也不得撐出畫面。建置：以 Vite + Vue 3 + Tailwind CSS 在 build 時預先產生每頁完整靜態 HTML 輸出到 `dist/`，不做純 SPA；無 JavaScript 時內容仍完整。Claude 頁、完整手冊、入門頁、相容鏡像、工作流程頁與系統分析入門用 `<noscript><style>` 藏起要有 JavaScript 才有反應的按鈕、篩選與搜尋框，提示詞原文照樣看得到、選得起來（原生 `popovertarget` 按鈕沒有 JavaScript 也能用，保留）；包著操作圖的放大按鈕只去掉按鈕本身、圖保留。允許同源打包的 JavaScript 供互動 hydrate；第三方 JavaScript 唯一例外是 Google Analytics（GA4，評估 ID `G-0W97NGQBF3`），其他一律不得載入，亦不用 CDN 載入 Vue 或 Tailwind。GA4 由本站程式動態載入 `gtag.js`，HTML 原始碼不得出現外部 `<script src>`；只在主機 `sodahsu.github.io`、路徑 `/notes` 底下載入，本機、預覽與測試不載入，自動瀏覽器（`navigator.webdriver` 為 true）打開正式站也不載入；頁面 load 完、閒置時才載入，預先載入（prerender）的頁面等讀者實際開啟才載入，每頁只載入一次；關閉 Google signals 與廣告個人化，不加自訂事件、不送出使用者輸入的內容。README 須說明以 Cookie 統計瀏覽次數。部署：GitHub Actions 建置後以 Pages artifact 發布 `dist/`，僅 push main 觸發；版本庫不放建置後的 HTML，要退回前一版就用 `git revert` 還原該次發布的合併。部署後由 verify-live 自動驗證線上 10 頁（含 `404.html`）、引用資源、首頁鏡像一致，以及不存在的網址回 404 狀態且內容是本站的 404 頁（HUB-39）；CDN 冷啟動時最多重試約 10 分鐘。字體載入失敗不能阻斷教學；需實測字體實際載入而非僅檢查宣告；外部字體請求與連線資訊限制須揭露。建置與開發伺服器輸出的每一頁都在 `<head>` 內（頁面 head 模板的內嵌樣式之後）載入本站樣式，內容首次繪製時已套用樣式，換頁時不先出現無樣式畫面。跨頁換頁只用瀏覽器原生能力（#51）：站內相對連結以 speculation rules 在滑入或按下時預先載入，支援跨文件 view transition 的瀏覽器以 150ms 淡接換頁，`prefers-reduced-motion: reduce` 時不做轉場，不支援者一般換頁；不使用 client router，也不載入額外的換頁程式。
- **HUB-07**：Issue #15 管理主題、互動回歸與預覽；#17 追蹤全站文案閱讀性、操作引導及人工試讀。功能分支以 PR 進入 dev；正式發布需人工驗收、核准及 main/GitHub Pages 驗證。不得以舊版 CI 結果宣稱新版通過。#85 起唯一自動觸發為 main push；PR、dev push 與排程均不觸發。Node、Chromium／WebKit 瀏覽器測試、SEO、依賴稽核／授權與體積預算必須全部成功才可封裝及部署；整條流程只建置一次，部署驗證過的同一份 `dist/`；任何失敗、取消、略過不得發布，保留 verify-live。

- **HUB-09**：各教材頁的桌機主要可用版心上限為 1440px；保留適當外邊距及既有窄螢幕、手機與列印規則。Claude 的引導式操作、進階與參考區不得再限制為 1060px；示意圖保留比例，長文保留閱讀行長。Orca 入門鏡像須逐字一致。以 1440px、1920px 真實瀏覽器直接量測各主要容器的可用寬度，保留既有窄螢幕與互動回歸，並附桌機截圖（#19）。

入門頁的正式網址是 `/notes/`：站內導覽與專題卡指到它時寫 `./`，不寫 `index.html`（輸出檔名不變）。

<!-- hub-site-nav-contract:start -->
| id | 導覽標籤 | 導覽目標 | 所屬頁面 |
| --- | --- | --- | --- |
| hub | 學習中心 | `learning.html` | `learning.html` |
| claude | Claude | `claude-guide.html` | `claude-guide.html` |
| orca | Orca | `./` | `index.html`、`orca-openspec-designer-guide-with-ui.html`、`guide.html` |
| codex | Codex | `codex-models.html` | `codex-models.html`、`luna-ultracode-guide.html` |
| system-analysis | 系統分析 | `system-analysis.html` | `system-analysis.html` |
| workflow | 工作流程 | `workflow.html` | `workflow.html` |
<!-- hub-site-nav-contract:end -->

<!-- hub-next-topic-contract:start -->
| 頁面 | 目標 | 連結標題 | 說明句 |
| --- | --- | --- | --- |
| `claude-guide.html` | `codex-models.html` | Codex 模型與派工 | 寫程式時讀。 |
| `codex-models.html` | `guide.html#orchestration` | 多個 AI 協作 | 要讓多個 AI 分頭做事時，看 Orca 怎麼分派工作、追蹤進度與回報。 |
| `codex-models.html` | `workflow.html#split` | 我的 AI 工作流程 | 看實際怎麼拆工作、派給誰、留多少額度。 |
| `guide.html` | `codex-models.html#models` | 選 Codex 模型 | 查每種工作建議用哪個模型。 |
| `guide.html` | `workflow.html#flow` | 我的 AI 工作流程 | 看 OpenSpec、Orca 和 worktree 實際怎麼搭在一起用。 |
| `index.html` | `claude-guide.html` | Claude App | 工作以行政、財務、人資為主時，從這裡開始。 |
| `workflow.html` | `./` | Orca × OpenSpec | 想自己試一次，先從一個工作情境開始。 |
| `system-analysis.html` | `workflow.html#spec` | 我的 AI 工作流程 | 看寫好的規格怎麼交給 AI 做。 |
<!-- hub-next-topic-contract:end -->

- **HUB-11**：各教材頁、轉址頁與相容鏡像在頁首提供全站導覽，依 hub-site-nav-contract 列出專題與完整示範，並以唯一的 `aria-current="page"` 標示所在專題，目前頁各頁一律黑字加底線。返回學習中心由全站導覽的 `learn.` 字標與「學習中心」連結提供（本頁選單規則見 HUB-21），480px 以上維持單行並可在導覽內橫向捲動；未滿 480px 時品牌一排、連結另起一排，一排放不下就整組分成兩排，不縮小字級或點擊範圍；連結高度至少 44px，鍵盤焦點可見。全站導覽之前是「跳至主要內容」連結（同一元件提供，每頁一個）：平常在畫面外、不佔高度，是第一次按 Tab 的焦點，啟用後焦點移到 `main`（`id="main"` 由建置時補上）。404 頁的連結寫成 `404.html#main`（`<base>` 之下只寫 `#main` 會指到首頁）。404 頁有同一條全站導覽但不標示目前位置（HUB-39）。學習中心、轉址頁與 404 頁以外各頁在主內容結尾、頁尾之前依 hub-next-topic-contract 提供「接著學」，至少一個連結通往其他專題，相容鏡像沿用首頁契約。兩區塊採 HUB-06 色票：全站導覽為細高頂列，「接著學」為無框的一行式「NEXT」眉標加大字連結與黑方塊箭頭，遵循 HUB-10 自由閱讀。
- **HUB-15**：各教材頁、轉址頁與相容鏡像在全站導覽正下方提供同一款頁首列：左側為頁面名稱與副標，右側為依 HUB-21 的本頁選單。頁首列的位置、高度、左右邊界與樣式各頁一致，窄螢幕時選單移到名稱下方並可在選單內橫向捲動。學習中心、Orca 入門頁與相容鏡像、完整手冊、Claude 教材與 Codex 頁的 Hero、章節與卡片版面都以 HUB-13 的學習中心為樣板，各頁差異見 LANDING-01、HUB-22、HUB-33、HUB-23：Hero 為兩行大標、副標與一句說明（學習中心的說明是第一步連結；Orca 入門頁大標為「Orca × OpenSpec／開發協作入門」），下接滿版橘帶，橫帶上以 HUB-32 的插畫（裝飾用、`aria-hidden`）作主視覺，左下角是黑方塊箭頭與主要行動；不放直排標記、`001`、裝飾用英文眉標與章節區段編號；卡片、按鈕與標籤皆為直角；背景、按鈕與插圖一律平塗，不使用漸層。正式站（`dist/`）在載入與切頁時首屏即呈現完整 Hero，禁止自動重播橘紅橫帶 scaleX 進場或內容淡入上移，文件 canvas 底色為 #E4E4E2。動態限於箭頭 hover 位移與卡片 hover 標題底線（不加邊條或色塊），只用 transform／opacity 等不影響版面的屬性，不得遮蔽內容或改變可讀性，且在 prefers-reduced-motion: reduce 時全部停用；不改文案、連結與章節結構。

- **HUB-10**：Claude、Orca × OpenSpec、Codex 模型與派工三專題與系統分析入門皆採自由閱讀；不得顯示完成勾選、學習完成數、進度百分比／條、學習進度重設或鎖定後續內容，也不得讀寫學習進度的瀏覽器儲存或外傳狀態。各專題可依工作情境直接進入內容；成果以可見文字、Prompt 輸出及可選擇查看的參考答案核對，不評分、不排名。保留工程人工核准、資安提醒、案例完成率等教材知識；測試須逐頁驗證控制項、持久化 API 與自由跳轉。

- **HUB-08**：學習入口以具體工作情境說明適用對象、成果及下一步；教學先交代用途，再提供可執行動作、預期成果與核對方法，技術名詞在需要時說明，進階知識不阻塞入門。使用自然、成熟的台灣繁中；保留產品名稱、數值、來源、限制與安全核准界線。可以刪掉重複的說法；獨有的事實、章節、素材與互動不因精簡而刪除。驗收包含桌機／手機、200% 縮放、實際字體及代表讀者人工試讀；未執行者標 NOT_RUN，不以 CI 或編輯評分替代人工驗收。

<!-- chapter-group-contract:start -->
| id | 組別 | 短標籤 | 列上說明 |
| --- | --- | --- | --- |
| why | 入門 | Orca 能幫什麼 | 什麼時候需要它，OpenSpec 又是什麼 |
| quickstart | 入門 | 第一次開始 | （直接攤開） |
| journey | 入門 | 看一個任務如何完成 | 需求、畫面、多個 AI：三個案例照著點一次 |
| crossroles | 入門 | 依職能找用法 | 12 種工作各自的做法和提示詞 |
| planning | 每天怎麼用 | 計畫與規格 | 從需求到驗收的六步，附計畫提示詞 |
| openspec | 每天怎麼用 | OpenSpec 同步 | 開工、實作、收工各要核對什麼 |
| designer | 每天怎麼用 | 設計師工作法 | 從打開預覽到手機檢查的七步 |
| frontend | 每天怎麼用 | 前端工程流程 | 從讀規格到合併的順序，附開工第一段話 |
| mobile | 每天怎麼用 | 手機與裝置測試 | 三種手機情境各用哪個工具 |
| teamwork | 團隊協作 | 從需求到交付 | 每個階段誰負責、誰批准 |
| orchestration | 團隊協作 | 多 Agent 協作 | 一個 AI 分派、其他 AI 執行；第一次用可以先跳過 |
| safety | 團隊協作 | 安全與權限 | 權限怎麼調、哪些資料不能給、哪些事要人核准 |
| problems | 遇到問題查這裡 | 常見痛點 | 沒額度、檔案互相蓋到、改錯東西等六個狀況 |
| watchdog | 遇到問題查這裡 | 心跳與故障處理 | AI 沒回應時先查什麼、什麼時候才能重試 |
| reference | 遇到問題查這裡 | 名詞與指令速查 | Git、工作樹、Worker 等名詞和常用指令 |
<!-- chapter-group-contract:end -->

<!-- claude-chapter-group-contract:start -->
| id | 組別 |
| --- | --- |
| ch1 | 初階 |
| ch2 | 初階 |
| ch3 | 初階 |
| ch4 | 初階 |
| ch5 | 初階 |
| ch6 | 進階 |
| ch7 | 進階 |
| ch8 | 進階 |
| ch9 | 進階 |
| ch10 | 進階 |
| ch11 | 進階 |
| ch12 | 進階 |
| ch13 | 進階 |
| ch14 | 進階 |
| ch15 | 進階 |
| ch16 | 參考 |
<!-- claude-chapter-group-contract:end -->

- **HUB-12**：Orca 完整手冊的章節列就是本頁目錄，依 chapter-group-contract 分組、組內按章節順序排列，四組名稱以小標呈現。每章的列上只有短標籤（h2）與一句說明（依 chapter-group-contract），不放章節編號、眉標與副標；除「第一次開始」外預設收合。各章末尾（「第一次開始」除外）提供「收起這章 ↑」連到該章自己的 id：有 JavaScript 時收合該章、捲回那一列、焦點回到標題列；無 JavaScript 時是一般錨點連結。既有錨點依原契約保留，章節順序依 HUB-22。Claude 教材依 claude-chapter-group-contract 分組顯示章節索引：組別與各章自己標示的難度（初階／進階／參考）一致，章節依編號 01–16 排列，不跳號；搜尋與難度篩選隱藏無符合章節的組別，點選章節可直接展開。兩頁的分組不限制閱讀順序。長章節可返回索引：手冊章末為「收起這章 ↑」；Claude 教材 16 章每章末尾提供「回章節索引」連到 `#chapter-index`。兩者點擊高度至少 44px，不做浮動按鈕；返回連結的文字不列入 Claude 章節搜尋比對。

## 10. SEO P0 契約

- **SEO-01**：`seo-pages.json` 是正式站（`dist/`）的 canonical 清冊；`pages` 列出的主頁各有獨立 title、description、繁中 lang、canonical 與 Open Graph title、description、url、type。首頁與相容鏡像逐字相同並指向 `/notes/`。`redirects` 列出舊網址轉址頁與目標：轉址頁的 canonical 與 og:url 指向目標頁，不進 sitemap，也不參與 title／description 重複檢查。`noindex` 列出不收錄的頁（目前只有 `404.html`）：標 `noindex`，不給 canonical、og:url、分享圖與 JSON-LD，不進 sitemap 與 `llms.txt`。
- **SEO-02**：建置產出的 sitemap 僅列清冊中的 HTTPS canonical URL，排除鏡像及重複項，不虛構 lastmod。產出 `robots.txt` 指向 sitemap，使用允許爬取的既有預設政策；GitHub Pages 專案路徑的 robots 並非網域根目錄，不能宣稱控制搜尋引擎政策。
- **SEO-03**：dev／main PR 於本機建置及驗證站點；main push 由發布 CI 對同一候選產物驗證 metadata、sitemap、robots 和站內連結；負向測試需驗證錯誤會被攔截。required checks 的實際強制狀態需另行確認，正式索引及 Search Console 驗證屬 #30。
- **SEO-04**：`pages` 列出的主頁各有分享中繼資料：1200×630 PNG 的 `og:image`（絕對網址、80KB 以內）、`og:image:width`／`height`／`alt`、`og:locale`（zh_TW）、`og:site_name`（AI 實務學習中心）與 `twitter:card`（summary_large_image）。圖由 `scripts/og-images.mjs` 以該頁 `HeroArt` 插畫加頁名產生後存於 `public/og/`，不接進建置。轉址頁不附分享圖；鏡像頁是首頁的逐字副本，canonical 仍指向首頁。
- **SEO-05**：主頁各有一段 `application/ld+json`，由建置依 `seo-pages.json` 產生：學習中心為 WebSite，其餘為 LearningResource 加 BreadcrumbList。url 與 canonical、description 與 meta description、image 與 og:image 一致，名稱與對象須出現在頁面可見文字；不寫評分、作者與日期。頁面沒有可見問答時不使用 FAQPage。
- **SEO-06**：建置由同一份資料產生 `llms.txt`，列出三套教材、系統分析入門與完整示範、適合對象與主頁連結，不列鏡像與轉址頁。網域根目錄的 `https://sodahsu.github.io/llms.txt` 由 `sodahsu/sodahsu.github.io` 提供，只放簡介與連結，教材說明以 `/notes/llms.txt` 為準；教材改名、搬網址或增減專題時兩邊一起改；兩份都不能宣稱任何 AI 服務一定會讀取。
- **SEO-07**：title 與 description 以讀者會搜尋的說法說明「這頁教什麼、給誰」，title 以 HUB-25 的專題名稱開頭，不誇大。
- **SEO-08**：標題是問句時，標題後第一個內容必須直接回答：一句結論，或一張附完整文字替代說明的流程圖（HUB-31）。同一件事只說一次：下方已有同樣的話就刪下方那句；沒有結論可寫，就不要用問句當標題。情境式標題（首頁）不在此限。
- **HUB-34**：第一眼的份量：每頁一進來只攤開三樣，這是什麼、第一件事怎麼做、直接相關的安全提醒；其餘章節收成一列（標題加一句「點開會得到什麼」），原生 `<details>`，從連結進來會展開。打開章節列時網址換成該章的錨點、不新增瀏覽紀錄；重新整理或按上一頁回來時，該章仍是打開的。1280px 寬、`main` 內不展開收合區時看得到的字，上限為：學習中心 470（首屏含「免費閱讀，不用註冊。」）、入門頁 330、Claude 800、Codex 700、手冊 1,450、系統分析入門 450（第一個練習與安全提醒直接攤開，十一章收成一列，HUB-40）、工作流程 1,650（流程圖、五步的開頭、worktree 對照、四格檢查圖、哪些事先問我與真實案例直接攤開，其餘章節收成一列，哪幾章見 workflow-section-contract 的開合欄）。要加字，先拿掉等量的字；白話說明用來換掉難懂的說法，不往上疊。
- **HUB-35**：內文不擠：照順序做的步驟用真正的編號清單（`.steps`，數字自成一欄），不寫成「1. …」開頭的段落，也不用「・」加換行排清單。一項裡先寫要做的動作，補充另起一小段；並列的事情列成清單，不塞進同一段。清單項目之間至少隔 12px，同一項裡的小段之間至少 6px；連著的段落、表格與指令框前後也要有間距；小標貼近自己的清單，清單和下一段再拉開。390px 寬、收合區全部打開時，一段文字（段落、清單項目、說明）最多 6 行；程式碼、指令、提示詞與來源連結不算。指令框在窄螢幕自動換行或可左右捲動，320px 起內容不得被切掉。問句標題後仍要先有一句直接回答（SEO-08），再列清單。

### Claude 桌面版安全入門（#25）

- **HUB-16**：`claude-guide.html#office-safety` 為 Claude 教學前段的獨立安全入門區，主導覽可直接跳轉。以「提問」（舊版 Chat）為新手優先路徑、「交辦」（舊版 Cowork）為多檔案情境、Code 為技術人員選學；使用公司核准帳號、最小授權、專用工作資料夾、人工核對，不設學習 gating。保留原 16 章、15 張內嵌圖、18 案例、49 份原練習素材及 13 題，另增一份 Office Safety ZIP。安全入門是滿版黑底段落，標題「使用前先記住」，不展開就看得到的是四條、一條一段（寫法以第一次用 AI 的人看得懂為準）：（1）不要貼、不要上傳圖中六種資料；送出後收不回。（2）只用公司核准的帳號和服務；桌面版的「電腦控制」看得到就關掉。（3）要用公司資料，先取得核准，並在自己的電腦拿掉姓名、證號、電話、帳號，只換姓名不算匿名；再檢查隱藏工作表、修訂紀錄、檔案屬性與欄位組合回推風險。（4）人事、財務、稅務、法律的結果由負責的人覆核。四條旁有一張示意圖（未滿 768px 在四條上方）：個資、薪資、銀行帳號、密碼、正式帳冊、機密合約六種資料打叉不能交給 AI，四類結果交給人覆核；六個詞在圖上看得到，也寫進替代文字。點職務卡會直接跳到練習、越過這一區，所以「第一個練習」最上面另有一句直接可見的提醒：只用公司核准的帳號和本頁的虛構資料，不要放真的公司資料。其餘收在同一個原生 `details`「完整安全設定」，以小標分段：複製安全指示（「安全指示和 Skill 只是提醒，不是強制阻擋」「公司已經統一設定好的不要蓋掉」跟著複製安全指示走）、交辦時的資料夾與權限、（選做）下載並匯入 Office Safety Skill、依部門做一次安全練習、給 IT／管理者、官方資料與查證日期；各段保留原錨點 id，從深層連結進入會展開。交辦只選專用資料夾、權限選手動，以及「安全指示和 Skill 只是提醒，不是強制阻擋」，在用到那一步看得到：練習切到交辦時、第 8 章步驟，以及完整安全設定。「送出你的第一個提示詞」直接顯示一張重繪示意圖（沿用 `screen-02.png`，可點圖放大），圖說固定為「重繪示意，非實機截圖；畫面以你的 App 為準。」。
- **HUB-33**：`claude-guide.html` 沿用學習中心改版樣本（HUB-13）的版面，以 `src/components/ui/` 的 Tailwind 元件組成，章節教材元件與文字不因版面調整而改寫。文字精簡另依以下原則：同一件事只在讀者最需要的地方講一次，其他地方刪掉或放短連結；圖、表、操作圖步驟已講清楚的，旁邊內文不重講；進階選學卡片只寫情境、功能名稱與「跟著做」，共用提醒另寫明公司授權、手動核准與程式工具要 IT 審查；提示詞、素材、參考答案、步驟順序、選單名稱、來源、日期與安全提醒不因精簡而刪。精簡後仍要是讀得順的完整句：看得出誰做什麼，一句不塞三件以上不同的事。一進來只攤開第一件事，其他章節收成一行。順序為 Hero（「Claude／App」兩行大標、副標、一句說明 Claude 是什麼、滿版橘帶與 HUB-32 插畫、「先試一次」）→ 職務入口 `#start` → 安全入門 → 第一個練習 `#guide` → 四條章節列（提問或交辦 `#compare`、進階選學 `#advanced`、完整教材 `#library`、測驗 `#quiz-panel`）→ 接著學。職務入口是「我是行政／財務／人資」三張整張可點的卡（每卡一個連結，點擊目標至少 44px），卡上是一張成果預覽圖、職務與點下去會做出什麼（行政：請 Claude 寫一封提醒信；財務：請 Claude 算一張費用表；人資：請 Claude 寫一封報到通知），文字與第一次提示詞同一份資料；未滿 768px 時這句放在「我是○○」下面。卡片下方不放分工圖。點選後設定職務並跳到引導步驟「送出你的第一個提示詞」；無 JavaScript 時是到 `#guide` 的一般連結。引導式操作一進來就停在這一步（預設行政），前面的步驟用五個主題按鈕回得去。該步驟依序為打開 Claude（網頁版連結在此）登入並開新對話、複製貼上送出、各職務會看到什麼，一步只做一件事。章節列用共用的 `Disclosure`，章節 id 就在 `<details>` 上，`<h2>` 標題直接放在 `summary` 裡、後接一句說明；只用細線分隔、不加框與底色、列高至少 56px；768px 以上標題在左、說明在右、「＋」在最右、一列一行，手機標題在上、說明在下。說明依序為「一問一答用提問；檔案多、步驟多用交辦」「可直接看」「依需要查」「13 題觀念測驗」。從站內連結、別頁連結或重新整理進到任何既有錨點，目標自動展開且標題在畫面內。1024px 以上，有操作圖的引導步驟與章內操作圖都是圖與步驟左右並排；未滿 768px 時放大的操作圖寬於螢幕、可左右滑動。
- **HUB-17**：共用安全指示可使用原 copyPrompt 複製，失敗須提供手動選取；共用安全指示全文預設收合，複製按鈕直接可見且複製完整全文；複製失敗時展開全文並選取。Office Safety ZIP 透過原 downloadAsset 下載，內容只含 `office-safety/SKILL.md`（含 name、description 及工作流程），無執行腳本、真實個資或外部資源。Node 檢查封裝與原素材數量；Chromium 檢查導覽、複製成功／回退、下載檔名與內容。
- **HUB-18**：明確說明全域指示與 Skill 是提醒而非 DLP 或強制攔截，可能不觸發、不能阻止已提交資料的傳輸；去識別化必須在送出前於本機處理並人工確認殘留與回推風險。三職務練習均使用虛構情境，不要求上傳真實敏感資料。
- **HUB-19**：產品設定路徑以當前 Anthropic 官方文件和適用版本／方案為準，標示操作示意而非實機截圖。Team／Enterprise 可集中發放指示及技能；Enterprise Inference Hooks 是組織端政策檢查，資料已進入服務，不是端點上傳前 DLP。Code 本機設定與 Hooks 不可描述為所有 Chat／Cowork 的通用防護；部分本機 Cowork 的設備政策須依官方文件及實際環境驗證。實際 Claude Desktop 匯入、觸發、公司管理設定及真人試讀須獨立驗收，未執行列 NOT_RUN，不宣稱安全已生效。官方來源與查證日期留在教材。 官方已把 Chat 與 Cowork 合併成單一入口並分批推出，教材以「提問／交辦」描述做法、以新版為主，舊版的 Chat／Cowork 選項只作對照；Team／Enterprise 依組織設定，不得寫成所有帳號都已是新版，也不得寫官方未公布的推出日或舊版退場日。

- **HUB-20**（#83）：Claude 第 16 章 `#ch16` 收錄 `#claude-model-effort` 進階選型教材，標題為「給 IT 與工程人員：API 規格、跑分、Claude Code 指令與工程分工」，含當期 API 規格、Code／API Effort、Adaptive Thinking、選擇矩陣、具名 benchmark、費用、Ultracode 與 Agent 調度。第 2 章 `#ch2` 只留一般工作的選型說明與自學練習，並以一行連結指向這一節；API 價格、跑分與 CLI 指令不放在初階章。查核日期、來源、官方數據及教材建議明確分開；沿用可聚焦表格、原章節索引與自由閱讀，不增加章節、學習追蹤或工具權限。Node／Chromium 驗證靜態內容、章節直達、鍵盤與窄螢幕無頁面溢出；未實機執行的 CLI 及真人試讀標 NOT_RUN。

### 資訊架構收斂：導覽層級（#91 A 階段）

- **HUB-21**：每頁只保留三層導覽，各有分工：全站導覽（切換專題、返回學習中心）、頁首本頁選單（本頁重點章節或同專題頁面）、頁內章節目錄（僅長篇手冊）。手冊章末的「收起這章」只回到自己這章、Claude 章末的「回章節索引」只是返回同一份章節目錄（HUB-12），不算另一套或第四層導覽。本頁選單不得重複全站導覽已有的學習中心或其他專題連結；只有連到站外的本頁選單連結顯示 ↗，本頁段落與站內頁面不顯示；學習中心的本頁選單為「學習專題、依關鍵字找、使用說明、GitHub」。學習中心的 GitHub、Orca 入門頁的完整手冊與官方網站、手冊的入門頁屬同專題或外部參考，可保留。各頁本頁選單：Orca 入門頁為「選擇工作情境、完整操作手冊、Orca 官方」；完整手冊為「Orca 入門頁、第一次開始、遇到問題、速查」；Claude 為「安全入門、跟著學、提問或交辦、進階選學、完整教材」；Codex 為「選模型、推理程度、多個 AI 分工、官方來源」；系統分析入門為「認識案例、需求、規則、規格、學習路徑」；工作流程頁為「寫規格、派工、同時做、驗收合併、上線、真實的一次」。Claude 的「什麼時候提問，什麼時候交辦？」（`#compare`）為獨立的章節列（HUB-33），位於引導式操作之後、進階選學之前，第一次對話還用不到這個判斷；預設收合，從本頁選單或 `#compare` 錨點進入時自動展開。展開後直接攤開、不再收第二層：一張提問／交辦對照圖、一張 `FlowMap` 判斷圖（先看工作 → 一問一答：直接提問；檔案多、步驟多：交辦整件工作；要寫程式：交給 IT 評估 Claude Code）、新舊版說明（新版單一入口不用選模式；仍有兩個選項時，提問選 Chat、交辦選 Cowork）與第 08 章連結、原說明與「選用原則」，以及兩欄比較表 `#compare-table`。同一頁的標題不得同名（系統分析入門各章共用的欄位小標，例如「學習目的」「練習」「常見錯誤」，用來讓每章結構一致，不在此限）；Codex 頁的 Luna 派工配置以「拆解／執行／審查」區分兩個 Sol High 階段。不刪除教材內容、錨點或互動。

### 資訊架構收斂：Orca 手冊章節順序（#91 B 階段）

- **HUB-22**：完整手冊的章節依讀者進度排成四組，頁面順序與章節次序 01–15 一致：入門（Orca 能幫什麼 → 第一次開始 → 看一個任務如何完成 → 依職能找用法）、每天怎麼用（計畫與規格、OpenSpec 同步、設計師工作法、前端工程流程、手機與裝置測試）、團隊協作（從需求到交付、多 Agent 協作、安全與權限）、遇到問題查這裡（常見痛點、心跳與故障處理、名詞與指令速查），對應 WEB-11 的四階學習路徑。查問題用的章節集中在最後，不夾在學習章節之間。一進來只攤開「第一次開始」（PLAN-09），其他 14 章各是一條章節列：原生 `details`，id 放在 `details` 本身，`summary` 內是 h2 標題與一句說明，只用細線分隔、不加框與底色，列高至少 56px；768px 以上標題在左、說明在右、「＋」在最右，未滿 768px 標題在上、說明在下。一進來看得到的字（1280px、`main` 內、不展開任何收合區）不超過 1,450。手冊 hero 只有大標、副標、一句說明（「Orca 讓多個 AI 助手分頭做事，再由你檢查。它不是 AI 模型，也不是專案管理工具。」）與橘帶上的「從第一個任務開始」，不另列入口按鈕、角色卡與價值說明卡；版面沿用學習中心的 Hero（`src/components/ui/Hero.vue`）：大標兩行、插畫、滿版橘帶，不放英文眉標、直排標記、`001` 與章首編號。全文不到 1,000 字的章（Orca 能幫什麼、計畫與規格、OpenSpec 同步、設計師工作法、前端工程流程、安全與權限）與名詞與指令速查打開後直接讀完、不再有第二層收合；其他章保留一層內層收合區（收合標題約 20 字以內）。第 04 章 12 個職能在 768px 以上分兩欄、1024px 以上分四欄，第 01、11 章的分工圖與界線說明並排，第 14 章的判斷圖與短表在 768px 以上並排。所有章節 id、角色與教學錨點、深層連結、教材內容與互動不變。各章打開後的文字以第一次使用、可能不會 Git 的 PM 或設計師為讀者。從站內連結、深層連結或重新整理進入章節列或收合區內的錨點會展開並定位；無 JavaScript 時可點開閱讀。頁面高度除以視窗高度，1280×800 不超過 21.2、390×844 不超過 26。

### 資訊架構收斂：Codex 與 Luna 合併為「模型與派工」（#91 C 階段，2026-12-21 重整）

- **HUB-23**：Luna 是 Codex 的四個模型之一，不另成專題。`codex-models.html`「Codex 模型與派工」是模型選擇、推理程度與派工建議的唯一出處，一進頁只攤開第一件事：`#models`「手上的工作該用哪個模型？」（一句結論、對照表、安全提醒、團隊建議說明、「現在試一次」；結論的模型與推理起步要和對照表一致）。其他收成三條章節列，用原生 `<details>`（`Disclosure`），章節 id 直接放在 `<details>` 上，summary 內是 `<h2>` 標題與一句說明：`#effort`「調高推理程度」（模型、推理、協作表、Max／Ultra `#ultra`、成本 `#cost`）、`#dispatch`「把工作分給多個 AI」（Orca 派工，接著 Luna `#luna`、`#luna-tasks`、`#luna-effort`、`#luna-fleet`、`#luna-rules`；GPT-6 Luna 各推理程度用法表在 `#luna-effort`）、`#sources`「官方來源與版本」（12-23 起的改版、「派工建議不是官方 benchmark」、官方來源清單）。章節列只用細線分隔、列高至少 56px，768px 以上標題在左、說明在右、「＋」在最右，手機標題在上、說明在下。章節列打開後不再收第二層，只有「各推理程度與成本實測」「Luna 的推理程度怎麼選」兩張長表與「官方來源連結與核對範圍」清單保留內層收合；安全提醒在所在章節列打開後直接可見；連到收合區內的錨點時自動展開。390×844 不超過 9 屏、1280×800 不超過 7 屏。版面沿用 HUB-13 的元件語彙（Hero、整版心章節、提醒框、收合區），不放英文眉標與章節編號。頁面先回答「我這件事選哪個模型」：對照表一列一張卡，左格是工作、右格黑底是模型與推理起步；下方直接可見安全提醒與「現在試一次」的步驟，版本細節收合。推理程度（含 Max）畫成階梯圖、Ultra 另畫一張分身圖，Luna 適合的任務以並列圖卡呈現，成本實測用長條圖、四個指標用四格圖，Luna 推理程度表手機一級一列，「能拆分、能控制、能驗收」是黑底大數字段落。不新增色彩或字體；同一句選型建議或定義只寫一次。`luna-ultracode-guide.html` 為轉址頁：全站導覽標示 Codex、canonical 與 og:url 指向 `codex-models.html`，載入後把舊錨點對到新章節（`#definition-title`→`#luna`、`#models-title`→`#models`、`#effort-title`→`#luna-effort`、`#tasks-title`→`#luna-tasks`、`#fleet-title`→`#luna-fleet`、`#rules-title`／`#metrics-title`→`#luna-rules`，無錨點時到 `#luna`）並取代目前網址；無 JavaScript 時列出新章節連結。Codex 頁的全站導覽與其他頁相同（`lab-nav`，含 `learn.` 字標）；本頁選單在未滿 768px 時移到頁面名稱下方，依 HUB-15 可在選單內橫向捲動。

### 閱讀字級與行長（#91 D 階段）

- **HUB-24**：各教材頁與相容鏡像的字級分三層，由 `src/styles/main.css` 的 token 統一：要讀的句子（段落、清單、說明、表格儲存格、步驟、檢查點、測驗選項與回饋）用 `--lab-text-body` 16px；註解、來源、路徑、表頭、按鈕與導覽等輔助文字用 `--lab-text-min`（桌機 14px、未滿 768px 為 15px）；12px 只用於全大寫眉標、標籤與導覽，不放完整句子。標題字級也由同一組 token 管，同一層級全站同一個大小（1280px／390px）：收合列與小標 20／18（`--text-lead`）、卡片標題 22／20（`--text-card`）、段落標題、「接著學」、頁尾字標與大數字 28／22（`--text-title`）、開頭大標 68／40（`--text-display`；手冊的長標題在窄螢幕依寬度略縮，讀者依 WCAG 1.4.12 調大文字間距時，窄於 768px 可在「×」前換行，任何寬度都不得撐出畫面；沒調字距時維持兩行）。圖裡的字 1280px 顯示 14～16px、390px 至少 12px；圖的線條不隨圖縮放，只有 1.5px（細部）、2px（外框）、3px（強調）三種，橘帶主視覺插畫是色塊畫法、不在此列。程式碼、指令與 Prompt 文字區維持既有字級。段落、清單與說明的行長上限為 `--lab-measure` 36em（約每行 36 個中文字），頁面樣式不得再以 68ch 等寫死值放寬。`tests/browser-readability.mjs` 在 390px 與 1280px 逐頁檢查：main 內 30 字以上的閱讀文字至少 80% 為 16px 以上、段落／清單／說明每行不超過 40 個中文字、文字對比至少 4.5:1；比例門檻以字數計，輔助文字計入分母。實際字體、200% 縮放與代表讀者試讀仍依 HUB-08 由人工驗收。

### 全站名稱與用語（#91 E 階段）

- **HUB-25**：每個專題全站只用一個名稱，學習中心卡片、頁首名稱、`<title>`／og:title 與全站導覽一致：學習中心為「AI 實務學習中心」（英文副名 AI Learning Hub，只作副標或網站名後綴）、Claude 為「Claude App」、Orca 為「Orca × OpenSpec」（入門頁與「Orca × OpenSpec 完整手冊」）、Codex 為「Codex 模型與派工」，完整示範為「我的 AI 工作流程」（全站導覽標籤「工作流程」），寫規格之前那一頁為「系統分析入門」（全站導覽標籤「系統分析」）；專題頁不得自稱 Learning Hub。模型投入思考的設定全站稱「推理程度（Effort）」，不得改寫為推理等級、推理強度或努力程度；唯一例外是指認 Claude 介面上的實際標籤（操作圖、操作路徑、圖說與「介面上標示為『努力程度』」的說明），且同處須說明即推理程度。



### Orca 新版介面圖解與新手練習（#102）

- **HUB-26**：Orca 完整手冊以 UI-first 教學為主：「第一次開始」章直接攤開第一個任務（即 15–20 分鐘的安全新手練習）的介面步驟與可複製提示詞（Agents Feed 與清理等細節在該章收合區），多 Agent 章節包含可追溯的官方介面圖與繁體中文重點說明。官方圖片需提供 alt、caption、原始文件來源與版本限制；優先採用 Orca 官方 Repo README／Feature Wall 中固定 commit 的主介面、Chat／Terminal、Diff 與 Mobile 圖片，不能以舊版手機圖冒充新版 Home 畫面；v1.4.320 起手機 Home 改版，現有手機圖須標為舊版。每張圖的圖說只寫圖名、一兩句重點（怎麼做或別踩什麼）與來源；素材版本與取用日期在圖片區開頭寫一次。圖中出現 Full access／bypass permissions 時，圖說須提醒新手不要照抄。「第一次開始」須提供 UI 操作失敗時的安全退路：停手、不重複建立或刪除、保留未存檔修改、以 Git 確認實際狀態。教材須追蹤最新穩定桌面版（2026-12-23 為 v1.4.321）；v1.4.316 新增的 Experimental Threads view 與 Agent Launcher 差異須明確區分 Agents Feed／Activity Center，不把不同入口混為一談。當前教材素材固定於 Orca v1.4.316 release commit 2c4d6387ff75d332e5c5189f6b1e575cd877dfef（2026-12-20），來源 URL 不使用浮動 main。Agents Feed 是跨 Worktree 事件回顧，需說明 Cmd/Ctrl+F 篩選與右鍵／多選操作；Activity Center 是 Experimental 待處理收件匣，需同時啟用 Experimental App rail 與 Activity Center 兩項設定，需說明 Unreads／Select／清除限制與 Bot popover 回覆，不包含執行中的工作與已派發子 Worker；通知鈴鐺不被兩者取代。Structured Chat 的支援 Agent、平台與權限模式依官方文件標示，不把不支援的 WSL／SSH／Agent 描述為原生 Structured Chat。新手練習使用無機密、可丟棄的測試 Repo，要求建立獨立 Worktree、只修改單一 README、檢查 Diff，Agents Feed 的用法可從細節查到；預設不 Push、不開 PR、不部署。官方圖片如非當前版本截圖，必須明確標註為概念參考，不可宣稱逐像素一致。

### 拿到 Prompt 之後怎麼換成自己的

- **HUB-27**：`claude-guide.html` 18 個引導案例的提示詞下方以一行「改用自己的資料時要換：…。只用公司核准的資料。」列出該案例素材實際出現的檔名、欄位與（有日期時的）日期；有 JavaScript 的引導流程與無 JavaScript 的完整步驟都要有，兩者由同一份案例資料產生。提示詞、素材、參考答案不因此改寫。

### Claude 完整教材搜尋

- **HUB-28**：`claude-guide.html#library` 的搜尋在瀏覽器內比對，不儲存、不傳出輸入內容。行為：
  - 章節比對全文時不含每章重複插入的職務練習（`.role-context`）與「回章節索引」。
  - 以空白分隔的多個詞要全部符合。
  - 常見問法以同義詞比對，集中放在 `src/pages/claude-guide/search.js`，不顯示在頁面上；「額度用完」「配額」「用量」找得到 ch3，「上傳失敗」「附件上傳失敗」「讀不到檔案」找得到 ch5。
  - 章節索引在命中章節下列出內文含全部搜尋詞的小節（該章 h3，各有固定 id），點選後展開章節並定位到該小節；只由同義詞命中時只列章節。
  - 職務案例的搜尋結果放在章節清單上方。
  - 結果數以常駐的 `role="status"` 文字告知（找到幾章、幾個職務案例）。
  - 沒有符合的章節時列出可改搜的詞按鈕，按下即以該詞搜尋，且每個詞都要有結果。

### 依關鍵字找

- **HUB-29**：`learning.html` 在專題卡之後、教材使用說明之前提供 `#keywords`「依關鍵字找」靜態清單，每項一行：一個詞加連結，一般人看不懂的詞在後面加括號說明，不另寫說明句；整項可點、高度至少 44px，只留連結底線、項目之間不加分隔線，項目與順序依下表。目標必須是該頁實際存在的 id；從清單點入後，目標所在的收合區塊展開、目標標題進入視窗。無 JavaScript 時清單與連結仍可用；收合章節由瀏覽器停在其標題列，點一下即可展開。清單 10～16 項，是索引不是全站目錄。此清單是查詢索引，不是 HUB-05 所述的專題入口，不重複專題卡介紹、不連到專題首頁。

<!-- hub-keyword-contract:start -->
| 關鍵字 | 目標 |
| --- | --- |
| 額度 | claude-guide.html#ch3 |
| 附件上傳失敗 | claude-guide.html#ch5-s4 |
| Skill（存起來重用的做法） | claude-guide.html#ch10 |
| MCP（連接公司工具） | claude-guide.html#ch13 |
| Projects（同類資料放一起） | claude-guide.html#ch6 |
| Cowork（交辦工作） | claude-guide.html#ch8 |
| 排程 | claude-guide.html#ch12 |
| 文件比對 | claude-guide.html#ch7 |
| 個資與資安 | claude-guide.html#office-safety |
| Git（存下每個版本） | guide.html#git-worktree |
| 工作樹（獨立資料夾） | guide.html#git-worktree |
| Worker 沒回應 | guide.html#watchdog |
| OpenSpec（先寫好驗收） | guide.html#openspec |
| 推理程度（想多久） | codex-models.html#effort |
| Ultra 和 UltraCode 差在哪 | codex-models.html#luna |
| 需求分析 | system-analysis.html#explore |
<!-- hub-keyword-contract:end -->

### 首屏

- **HUB-30**：在 1280×800 與 390×844，`learning.html` 第一屏看得到第一張專題卡的標題，`index.html` 第一屏看得到第一個工作情境的標題。任何寬度橘帶都顯示「瀏覽學習專題」文字，且不與主視覺插畫重疊。首屏以縮放 Hero 字級與間距達成，不壓縮專題卡。
- **HUB-31**：用流程圖取代文字，不在文字之外另外疊加。分工與判斷用共用元件 `FlowMap`（SVG，附完整文字替代說明，不載入外部圖片）：手冊「第一次開始」的 Git 與工作樹（原本的版本先不動 → 兩個 AI 各在自己的工作樹 → 你看過才併回去）、第 11 章（分派 → 執行 → 驗收）、第 14 章（AI 沒回話時：還在跑就等、確定停了才能重試、不確定就繼續查），以及 Codex 頁的 Max 一個 AI 多試幾次、Ultra 分頭做與 Luna 派工。手冊第 01 章的分工，以及第 05、06、07、08、10 章的循序步驟，用手冊自己的 SVG 圖（`src/pages/guide/art/`，附文字替代說明）。橘色代表由人來做，黑底代表負責分派的 AI 或判斷起點。卡片用共用圖示 `Icon`（單色線條、`aria-hidden`），一張卡最多一個，只代表旁邊文字說的事，不作裝飾填空。圖不得暗示 Orca 會自動停止、重啟或重派；被圖取代的安全說明，事實仍要在同章讀得到。手冊第 02 章三個安裝步驟各有一個圖示，未滿 768px 時圖示在文字左側；第 02 章第一個任務另有修改對照示意圖。第 11 章收合區內以圖代替長段文字：三個入口與 Chat／CLI 並列小圖、Run／Task／Dispatch 包含關係圖、ask／reply／worker_done 往返圖、監督順序方塊、啟動前檢查兩張小圖；未滿 768px 時小圖靠右、文字繞圖；第 03 章三個案例與第 09 章三種手機情境各配一張情境圖；第 12 章三張安全卡配圖、兩張配圖示。第 03、12 章未滿 768px 時圖在文字上方。第 13 章的案例按鈕各帶一張小圖，功能名照舊；第一個案例直接顯示本機介面截圖（附替代文字，裁到右鍵選單），外部圖片仍收在收合區；沒有圖的案例不顯示圖片區，只有「進度快照」案例以一段白話說明取代；未滿 768px 時案例按鈕只顯示問題，功能名在面板顯示。
- **HUB-32**：七頁 Hero 橘帶各放一張主視覺插畫，取代原本的英文大字：學習中心＝舉旗的人沿階梯往上、Orca 入門頁＝虎鯨躍出海面、完整手冊＝人指揮三個機器人、Claude＝散亂文件整理成一疊、Codex＝太陽／地球／月亮／星星（對應 Sol、Terra、Luna、Astra）、工作流程＝一條路經過七站做出網頁，三站是人、四站是機器人、系統分析入門＝零散的便條整理成一張依序編號的規格。共用元件 `HeroArt`，以行內 SVG 繪製，只用 HUB-06 的橘、黑、灰平塗，不載入外部圖片、不做動畫。插畫純裝飾並標 `aria-hidden`，不承載標題與內文沒有的資訊。桌機插畫往上凸出橘帶、右緣內縮 64px 對齊內容欄；採 HUB-13 版面的頁面在 1024px 以上拿掉插畫自帶的淺色底板讓橘帶連續，Codex 的星空靠黑底才看得見，任何寬度都保留；未滿 768px 時縮在橘帶右側並貼齊畫面右緣，不顯示插畫內的文字。任何寬度都不得蓋住標題、內文、行動文字、箭頭或 `001`，也不得破壞 HUB-30 的首屏要求。學習中心改版樣本（HUB-13）的插畫較大（桌機最寬 540px、未滿 768px 為 47vw 且不超過 200px）；1024px 以上拿掉插畫自帶的灰底板，讓橘帶在階梯後方連續，更窄時保留灰底板，避免橘色人物落在橘帶上看不見。

### 我的 AI 工作流程（完整示範）

<!-- workflow-section-contract:start -->
| id | 標題 | 列上說明 | 開合 |
| --- | --- | --- | --- |
| overview | 整個流程 | （直接攤開） | 攤開 |
| first | 第一次照著做 | （直接攤開） | 攤開 |
| spec | 1 寫規格 | （直接攤開） | 攤開 |
| spec-flow | OpenSpec 自己怎麼運作 | 兩個資料夾、三個指令 | 收合 |
| spec-how | 規格怎麼寫 | 提案、規格、設計、待辦 | 收合 |
| dispatch | 2 派工 | （直接攤開） | 攤開 |
| setup | 第一次要先裝什麼 | 兩個程式、一行指令 | 收合 |
| split | 怎麼拆 | 先看會不會改到同一個檔案 | 收合 |
| levels | 派給誰、用哪一級 | 派工分級表 | 收合 |
| brief | 派工單怎麼寫 | 七件事，附一張可以複製的 | 收合 |
| backoffice | 拆一個後台給你看 | 虛構的報名後台 | 收合 |
| worktree | 3 同時做 | （直接攤開） | 攤開 |
| compare | Worktree 和分支差在哪 | 兩種做法的優缺點 | 收合 |
| feature-flow | 一個功能怎麼走完 | 開、做、合、收 | 收合 |
| watch | 怎麼知道它還在做 | Worker、心跳、看門狗 | 收合 |
| check | 4 驗收、合併 | （直接攤開） | 攤開 |
| review | 怎麼驗收、怎麼退件 | 看證據，不看 AI 的總結 | 收合 |
| tests | 有哪些測試 | 機器測六種，最後我看 | 收合 |
| merge | 怎麼合併、怎麼收拾 | 合一條，測一次 | 收合 |
| launch | 5 上線 | （直接攤開） | 攤開 |
| ask-me | 哪些事先問我 | 做錯退不回來的，一定等我點頭 | 攤開 |
| flow | 真實的一次 | （直接攤開） | 攤開 |
| more | 補充 | （直接攤開） | 攤開 |
| trouble | 出過的事 | AI 說存檔了，其實沒有 | 收合 |
| memory | 怎麼讓下一個 AI 接得上 | 規則、筆記、交接檔各放什麼 | 收合 |
| sources | 資料來源 | {updated} 更新 | 收合 |
<!-- workflow-section-contract:end -->

- **HUB-36**：`workflow.html`「我的 AI 工作流程」是完整示範，寫一個人實際怎麼帶多個 AI 代理人做事；不算第四套教材，同樣自由閱讀。版面沿用 HUB-13。段落、順序與開合依 workflow-section-contract：說明欄寫「（直接攤開）」的是大段（標題 h2），其餘是章節（標題 h3）；開合欄「攤開」的是一般區塊（id 在區塊本身，h3 加一句說明，章節之間用細線分開），「收合」的是章節列（id 在 `details` 上）。整頁照同一組五步走：寫規格、派工、同時做、驗收合併、上線。`#overview` 的流程圖（`Overview.vue`，每格連到那一步）、五個大段（`Step.vue`）與真實案例清單（`Steps.vue`），三處的步驟名稱、編號、順序不得不同，`src/pages/workflow/steps.js` 是唯一來源；五步中寫規格和上線由我決定（橘底黑字，HUB-31）。每個大段先是開頭的說明，下面接它的章節；不屬於任何一步的內容放在「補充」（`#more`）。`#compare` 用左右對照的圖說明分支和 worktree 的差別、優點、缺點、適合什麼（`Worktrees.vue`）；`#worktree` 直接寫明 worktree 不是安全隔離。OpenSpec 寫成另外裝、搭配 Orca 的工具，不得寫成 Orca 內建。`#flow` 寫一次真實的派工：先是依實際起訖時間畫的時間圖（`Timeline.vue`，一列是一個 worktree，白底黑框是退件補改，附文字說明），再用 `<ol class="steps">` 寫同一組五步（收在「五步的經過」），兩步標「由我決定」，三步標「AI 做」。1280px 未展開字數上限 1,650（HUB-34，圖裡的字也算）。剛打開的高度上限見 HUB-38。第 4 步開頭用四格檢查圖（`Checks.vue`）。圖文版面比例約 3:2（`Pic.vue`，桌機圖三欄字兩欄、手機先圖後字；提示詞、指令、表格、資料來源不計）；圖寬上限 1280px 寬時 300px、手機 272px，圖裡的字和內文差不多大，字少的章節圖的面積佔比會高於六成。`#spec-how`、`#setup`、`#brief`、`#review`、`#merge`、`#ask-me`、`#trouble`、`#memory` 每章至少一張圖：四張紙、三步、七格派工單、驗收與退件、合併順序與收拾檢查、兩堆誰決定、五件出過的事、四種檔案。橘色的人只代表「我」，其他角色用灰色。案例只寫這個網站自己的改版，內容要符合實際；不公開派工統計、對話紀錄、日期時段和其他專案的數字。「寫規格」大段的開頭另有一個短連結到系統分析入門（寫規格之前先分析需求）。不得出現人名、公司、客戶、帳號、私有 repo 名稱與作者。`#feature-flow` 用圖寫 feature-worktree-flow 的開、做、合、收，合併順序和收拾前的檢查只寫在 `#merge`。`#sources` 列出資料來源。更新日期只寫在 `steps.js` 的 `updated`（上表的 `{updated}` 即此值），頁首和 `#sources` 都讀它，沒有逐條重新核對不得改日期。
  - `#first`「第一次照著做」（`FirstTry.vue`）給第一次用的人，以設計師改一頁畫面為例（標明虛構），Hero 的行動連結和手冊的設計師章節都連到這裡。只用一個 AI，不提 OpenSpec、派工和 worktree 這些詞；五步是準備、說要改什麼、點出怪的地方、看桌機和手機、滿意才存檔，後三步由讀者自己做（橘底）。附兩段可複製的提示詞：開始的一段，和用「位置、現在、要變成」寫的退件。這兩段和 `#dispatch` 的開工提示詞，標題、複製訊息、複製鈕排同一列，不另佔高度；擠不下時標題折行，訊息不得蓋到標題或按鈕。按鈕名稱（Annotate、Send、⋯ 選單、Commit）依 Orca 官方文件。`#overview` 的流程圖只寫白話，工具名稱留在各步裡。
  - 每塊細節先圖後字。圖用同一套畫法（機器人＝代理人、橘色的人＝我、缺角方塊＝資料夾），共用 `Robot.vue`、`Person.vue`。
  - `#worktree` 右欄是一張可以按的圖（`SkillPlay.vue`），演出呼叫 `feature-worktree-flow` 之後的事：呼叫 → 三份工作各開一個資料夾同時做 → 各自測 → 沒過的退回去、測過的合併 → 整合分支收一份測一次 → 收掉資料夾，最後我看預覽。
    - **規則**：沒測完、沒過的都進不了整合分支；整合分支還在測，下一份要等。讀者代替主調度按「退回去」和「合併」，這兩個是黑底；只有「呼叫」和「我看預覽」是由我來做的，用橘色。每次重來換一份沒過，原因對應 `#backoffice` 的驗收句，三份工作的名稱也和那裡相同。
    - **界線**：標明虛構，不寫成接上真的 AI 或 Orca；不計分、不計時、不儲存。
    - **版面**：640px 以上，這一段的說明排在標題下面，右欄整塊給圖；更窄時圖排在說明後面。每一塊高度固定，訊息最多兩行、只在標點後面折行，Chrome 和 Safari 從頭到尾頁面高度不變。按鈕至少 44px 高。
    - **動態例外**：是 HUB-15 之外的例外，只限這張圖，讀者按了才動：機器人從桌子後面冒出來、做事時左右看、測過跳一下、沒過歪頭、合併的那一份掉進整合分支、測試進度條。`prefers-reduced-motion: reduce` 時直接到位。
    - **沒有滑鼠或 JavaScript**：鍵盤可以做完全程，焦點留在剛按的那一顆，每個資料夾的名稱說得出目前狀態；沒有 JavaScript 時整張收起，同樣的內容在 `#feature-flow` 和 `#merge` 讀得到。
  - `#spec-flow`：提案、我看過、照做、歸檔；寫明它不會自己跑、`validate` 不判斷規格對不對。
  - `#levels`：主調度、S、M、L、XL 各用哪個模型和推理程度，加判斷方法；XL 標「先問我」。模型本身的介紹連到 Codex 頁和 Claude 教材，不重抄。
  - `#backoffice`：虛構的活動報名後台，第一句就寫明虛構。示範用的例子一律標明虛構；真實案例只寫這個網站自己的改版。
  - `#watch`：依 WATCH-01～08。看門狗是自己寫的小程式、不是 Orca 內建，只提醒，不會自動停止、重啟或重派；心跳沒有固定秒數。
  - `#tests`：這個網站的測試項目，和 `scripts/test-groups.mjs` 的分組對得上。
  - `#feature-flow` 的範例燈箱用原生 `popover`：沒有 JavaScript 也打得開；Esc、關閉鈕、點外面都關得掉，關掉後焦點回到按鈕；例子和 `#backoffice` 同一個；改指令就要照順序實際跑過一次。
  - `#launch` 開頭用四站圖寫先後（代理人的分支 → 整合分支 → 開發版 → 正式站），合併順序仍只寫在 `#merge`。
- **HUB-38**：各頁剛打開（不展開任何收合區）的整頁高度上限，1280px／390px 寬：學習中心 1995／3286、入門頁 2137／2622、Codex 2489／2835、Claude 3105／3833、工作流程 5200／7450、完整手冊 3755／5026、系統分析入門 2200／2560。要加內容，先省出同樣的高度。

### 系統分析入門（寫規格之前）

<!-- system-analysis-chapter-contract:start -->
| id | 章節 | 內容 |
| --- | --- | --- |
| case | 認識案例 | 案例說明 |
| explore | 需求探索 | 完整一課 |
| process | 業務流程 | 完整一課 |
| rules | 業務規則 | 完整一課 |
| states | 狀態分析 | 完整一課 |
| data | 資料分析 | 完整一課 |
| access | 角色權限 | 完整一課 |
| spec | 寫成規格 | 完整一課 |
| boundary | 系統邊界與非功能需求 | 重點整理 |
| effort | 推理程度怎麼選 | 重點整理 |
| path | 八週選讀路徑與 L1–L5 | 重點整理 |
<!-- system-analysis-chapter-contract:end -->

- **HUB-40**：`system-analysis.html`「系統分析入門」教沒有工程背景的設計師把一句需求整理成可驗收的規格，不要求會 CLI 或 Git；它不是工具教材，不算第四套，同樣自由閱讀。版面沿用 HUB-13。
  - **首屏**：直接攤開的只有三樣：這是什麼、第一個練習、安全提醒（只用虛構資料，不貼公司資料或真實個資）。章節依 system-analysis-chapter-contract 排序，全部收成章節列（共用 `Disclosure`，id 在 `details` 上，`summary` 是標題加一句點開會得到什麼）。
  - **單一案例**：全頁用同一個虛構的「考試報名與資格審核」案例；規則、狀態、權限、需求與測試只從 `src/pages/system-analysis/case.js` 取值。還沒有人拍板的事一律標「待確認」並寫出要問誰，不得寫成規則或需求。
  - **完整一課**：內容欄標「完整一課」的章節依序有學習目的、白話解釋、圖、練習、可直接查看的參考解答、常見錯誤、驗收條件、可複製的 AI 提示詞。提示詞要求 AI 把推論標「待確認」、不得自行補規則。
  - **Mock 與需求確認**：`#spec` 在寫需求之前，用「要求補件」畫面說明 Mock 是還沒接真資料的示意畫面；列出給誰看、確認哪幾件事（看得到缺什麼、沒權限時的樣子、錯誤與空白狀態、Q1–Q3 仍待確認），以及確認紀錄要寫誰、何時、同意哪一版；寫明畫面看起來對不等於規則已確認。不新增章節，也不新增規則。八週路徑第 7 週的產出包含確認過的 Mock。
  - **分清三件事**：`#case` 開頭用一句話分清系統分析（先弄清楚規則與流程）、系統體驗設計（決定人怎麼用得順）與 AI 工作流程（把寫好的規格交給 AI 做），並連到 `workflow.html`。
  - **範圍與利害關係人**：`#explore` 有「這次做什麼、不做什麼」，分第一版做、不做、以後再談，標明是虛構案例的範圍，並列入驗收條件。`#process` 有「利害關係人」，包含受影響或要點頭的人；舉例中非系統角色的要寫明，不加進角色清單與權限表。
  - **名詞**：`#states` 用白話帶過「生命週期」，`#rules` 帶過「限制」。
  - **追溯**：`#spec` 有「規則 → 需求 → 測試」表，涵蓋正常、例外、未授權三種測試，待確認的事另列、不配需求。
  - **重點整理**：`#boundary` 的數字目標標明是示意、待確認。`#effort` 只講判斷原則並連到 `codex-models.html#effort`，用詞依 HUB-25，不寫倍率；寫明規則和測試結果都要人確認、調高推理程度也不能省；快速模式是速度設定、不是推理程度，不列成推理程度選項；選項名稱標明對照官方文件的日期（目前 2027-01-01），重新核對才改日期；多代理分工只是可供人工選擇的建議。`#path` 是非強制的八週選讀路徑，L1～L5（L1 介面設計、L2 功能分析、L3 系統分析、L4 跨系統分析、L5 方案規劃）是本站自訂框架、不是業界認證，L4 涵蓋外部系統、API 介接與失敗情境，不保證能獨立負責大型專案。
  - **圖**：行內 SVG 附文字替代說明，色票依 HUB-06、線寬依 HUB-24，橘色代表由人決定；圖的左緣和同欄的文字、表格對齊。
  - **無 JavaScript**：內容完整、章節列可點開、提示詞可手動選取；複製按鈕藏起。

### 找不到頁面（404）

- **HUB-39**：打錯或過期的網址顯示本站的 `404.html`，不是 GitHub 的預設頁。
  - **路徑**：GitHub Pages 用同一份 `404.html` 回應任何深度的網址，所以建置產出的這一頁（只有這一頁）在 `<head>` 最前面加 `<base href="/notes/">`（值取自 `seo-pages.json` 的 `base`）。頁內不得出現只有 `#錨點` 的連結，在 `<base>` 之下會跳到首頁。開發伺服器不加。
  - **內容**：依序是全站導覽（不標示目前位置）、大標「找不到這一頁」、副標「網址可能打錯，或頁面已經搬走。」、橘帶上的「回學習中心」與完整手冊的 HUB-32 插畫、派機器人的按鈕與結果、四個站內入口、全站頁尾。版面沿用 HUB-13 的 Hero 與 HUB-06 色票，不放頁首本頁選單（HUB-15 的頁首列）與「接著學」。文案依 HUB-05。
  - **出口**：入口直接取自全站導覽的清單（`src/navigation.js`）：學習中心放在橘帶，系統分析入門不另放卡（從學習中心進入），其餘每個入口是一張整張可點的卡。320～1440px 寬與手機橫放（667×375、844×390），「回學習中心」、按鈕與四張卡都在第一屏內，點擊目標至少 44px，沒有水平溢出，插畫不蓋字。
  - **派機器人**：讀者按下按鈕才開始。四張卡各有一台共用的機器人圖示，依序由「待命」→「尋找中…」→「我這邊沒有」；最後一台給結論「結論：這一頁不存在。請從站上的入口繼續。」，全程約 4.5 秒。進行中與結果由同一個 `role="status"`、`aria-live="polite"` 的區域告知。結束後按鈕改為「再派一次」。進行中按鈕標 `aria-disabled`、不重來，鍵盤焦點留在按鈕上。結果出現時入口的位置不變。
  - **動態例外**：正在找的那一台反白並左右張望（只動 transform），是 HUB-15 動態範圍與 HUB-32「不做動畫」之外的例外，只限本頁的機器人圖示，橘帶插畫仍不動。`prefers-reduced-motion: reduce` 時不做動畫，載入後直接列出全部結果，不顯示按鈕。
  - **無 JavaScript**：說明與所有出口照常可用；按鈕、機器人狀態與結果區收起。
  - **統計與素材**：GA4 依 HUB-06 的全站做法，不另加事件；不新增圖片、套件或字體。
