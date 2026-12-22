<script setup>
import SectionHeading from "../../../components/SectionHeading.vue";
</script>
<template>
<section id="orchestration" class="section">
    <div class="section-card">
      <div class="section-head">
        <div><SectionHeading number="11" eyebrow="FLEET / 多 Agent 協作" title="多 Agent 協作" /><p class="chapter-subtitle">從「同時開很多 AI」升級成「每個 Worker 都有任務與負責人」</p></div>
        <p>Orchestration 是 Orca 的正式多代理任務編排機制，適合需要 Task ownership、完成追蹤、相依關係與人工決策 Gate 的工作。單一小任務仍可直接使用 Terminal。</p>
      </div>
      <div class="grid three">
        <div class="card accent"><strong>Coordinator</strong><p>建立 Run、拆 Task、分派 Worker、處理提問與完成回報、檢查結果。採事件喚醒；收到 Orca 通知後再 check，不需永久輪詢。</p></div>
        <div class="card"><strong>Worker</strong><p>只負責明確 Task。進度用 task-update --note 留註記；只有 Worker preamble 明確要求時才送 heartbeat，並帶 taskId／dispatchId。阻塞時透過 ask 提問；完成時只回報自己這次 Dispatch 的結果。</p></div>
        <div class="card"><strong>Run / Task / Dispatch</strong><p>Run 是協調空間與收件匣；Task 是工作項目；Dispatch 是一次實際執行。Worker 回報必須帶 taskId 與 dispatchId。</p></div>
      </div>
      <div class="sop" style="margin:16px 0 12px;" aria-label="Orchestration 執行流程">
        <span class="node">Run</span><span class="arrow">→</span>
        <span class="node">Task</span><span class="arrow">→</span>
        <span class="node spec">Dispatch / Worker</span><span class="arrow">→</span>
        <span class="node">Heartbeat / Ask</span><span class="arrow">→</span>
        <span class="node">Worker Done</span><span class="arrow">→</span>
        <span class="node">Review / Gate</span>
      </div>
      <div class="callout"><b>啟用前：</b>Orchestration 目前列為 Experimental。先在 Settings → Experimental 啟用，確認 <code>orca status --json</code> 正常，再讀取目前安裝版本的完整指令。舊的 <code>orca orchestration run</code>、<code>run-stop</code>、<code>coordinator-start/stop</code> 已退役，不會執行預期動作。</div>

      <details class="lab-accordion" id="orca-ui-visual-guide">
        <summary>新版介面圖解：跟著畫面操作（官方圖片與版本說明）</summary>
        <div class="detail-body">
          <p><b>教材版本基準：Orca Desktop v1.4.316（2026-12-20 發布）。</b>下列 4 張 Repo 圖片固定於該版本的官方 Git commit <code>2c4d6387ff75d332e5c5189f6b1e575cd877dfef</code>；Workspace Launcher 圖片則直接取自官方 First Session 文件。它們是官方產品展示／操作參考，不是本機逐像素擷取，也不代表每個平台的入口完全一致。若你安裝版本比 v1.4.316 新，請以該版本的介面及官方 Changelog 為準。</p>

          <figure style="margin:18px 0;">
            <img src="https://raw.githubusercontent.com/stablyai/orca/2c4d6387ff75d332e5c5189f6b1e575cd877dfef/docs/assets/readme-hero.jpg" alt="Orca 官方目前桌面主介面：左側 App rail 與 Sidebar、中間 Bot Chat、右側 Diff 與檔案變更，並展示手機協作" loading="lazy" style="display:block;width:100%;height:auto;border-radius:12px;" />
            <figcaption><b>圖 1｜新版桌面總覽（官方 README 主視覺，固定於 v1.4.316 官方發布版本（2026-12-20））。</b>可辨識左側 App rail／Sidebar、中間 Structured Chat、右側 Diff／檔案清單，以及手機協作預覽。這張圖比舊版 split-screen 更接近目前主介面；但畫面內容是官方展示資料，不是本機使用者環境。來源：<a href="https://github.com/stablyai/orca/blob/2c4d6387ff75d332e5c5189f6b1e575cd877dfef/docs/assets/readme-hero.jpg" target="_blank" rel="noopener noreferrer">Orca v1.4.316 官方發布版本圖片</a>。</figcaption>
          </figure>

          <figure style="margin:18px 0;">
            <img src="https://media.orca.dev/docs/posters/default-agent-opening.jpg" alt="Orca 官方介面：建立 Workspace 並選擇 Agent" loading="lazy" style="display:block;width:100%;height:auto;border-radius:12px;" />
            <figcaption><b>圖 2｜建立 Workspace 與啟動 Agent。</b>從 Repo 建立新的 Workspace／Worktree，指定工作名稱與起始版本，再從 Launcher 選 Agent。起始 ref 應選團隊指定的 dev／feature 基線；不要在未確認 Git 狀態時直接讓 Agent 修改目前共用工作目錄。來源：<a href="https://orca.dev/docs/first-session" target="_blank" rel="noopener noreferrer">Orca First Session</a>。</figcaption>
          </figure>

          <figure style="margin:18px 0;">
            <img src="https://raw.githubusercontent.com/stablyai/orca/2c4d6387ff75d332e5c5189f6b1e575cd877dfef/docs/assets/readme-features/chat-or-terminal.poster.jpg" alt="Orca 官方介面比較：同一個 Agent 工作階段以 Structured Chat 與 Terminal 顯示" loading="lazy" style="display:block;width:100%;height:auto;border-radius:12px;" />
            <figcaption><b>圖 3｜Structured Chat 與 Terminal 的介面比較。</b>新工作階段可在 Settings → Chat UI／Agents 為支援的 Agent 選 Chat 或 CLI；Chat 呈現對話、工具活動、視覺化與檔案連結，Terminal 呈現完整 CLI 輸出。WSL／SSH 與不支援的 Agent 仍可能使用 terminal-backed Chat／Terminal。來源：<a href="https://orca.dev/docs/agents/native-chat" target="_blank" rel="noopener noreferrer">Chat UI 官方說明</a>；圖片取自 v1.4.316 固定版本的 <a href="https://github.com/stablyai/orca/tree/2c4d6387ff75d332e5c5189f6b1e575cd877dfef/docs/assets/readme-features" target="_blank" rel="noopener noreferrer">官方 README 圖片資產</a>。</figcaption>
          </figure>

          <figure style="margin:18px 0;">
            <img src="https://raw.githubusercontent.com/stablyai/orca/2c4d6387ff75d332e5c5189f6b1e575cd877dfef/docs/assets/readme-features/annotate-ai-diffs.poster.jpg" alt="Orca 官方介面：在 AI Diff 上加入行內註記並回饋給 Agent" loading="lazy" style="display:block;width:100%;height:auto;border-radius:12px;" />
            <figcaption><b>圖 4｜Annotate AI Diff。</b>在 Diff 上選取需要調整的程式碼行，加入具體註記，再送回 Agent。回饋要指出「哪裡不符、預期結果、驗收條件」，不要只寫「這裡怪怪的」。回覆後重新檢查 Diff 與測試。來源：<a href="https://orca.dev/docs/review/annotate-ai-diff" target="_blank" rel="noopener noreferrer">Annotate AI Diff</a>；圖片取自v1.4.316 固定版本的 <a href="https://github.com/stablyai/orca/tree/2c4d6387ff75d332e5c5189f6b1e575cd877dfef/docs/assets/readme-features" target="_blank" rel="noopener noreferrer">官方 README 圖片資產</a>。</figcaption>
          </figure>

          <figure style="margin:18px 0;">
            <img src="https://raw.githubusercontent.com/stablyai/orca/2c4d6387ff75d332e5c5189f6b1e575cd877dfef/docs/assets/feature-wall/mobile-companion-app-showcase.jpg" alt="Orca 官方新版手機伴侶展示：Home、已連線桌面、工作區、工作階段與用量資訊" loading="lazy" style="display:block;width:100%;height:auto;border-radius:12px;" />
            <figcaption><b>圖 5｜新版手機 Home 與多主機工作區（官方 Repo 產品展示圖）。</b>畫面可見手機上的 Home、配對桌面、工作區、工作階段及帳號用量；v1.4.314 起新版 Home 可跨配對電腦瀏覽 Sessions／Workspaces，Activity 可篩選未讀。實際可用功能仍取決於手機 App 與桌面 Host 版本相容性。來源：<a href="https://orca.dev/docs/mobile" target="_blank" rel="noopener noreferrer">Mobile 官方說明</a>；圖片取自v1.4.316 固定版本的 <a href="https://github.com/stablyai/orca/tree/2c4d6387ff75d332e5c5189f6b1e575cd877dfef/docs/assets/feature-wall" target="_blank" rel="noopener noreferrer">官方 Feature Wall</a>。</figcaption>
          </figure>

          <h4>三個容易混淆的入口</h4>
          <ol>
            <li><b>Agents Feed：</b>Sidebar 的 Agents 入口，是跨 Worktree 的事件回顧面板；可看完成、阻塞問題、未讀狀態、回覆摘要及新 Worktree 事件。點選事件會跳到對應 Worktree／Pane；正在執行的 Agent 會固定在上方。用 Cmd+F（Windows／Linux：Ctrl+F）聚焦 Feed 篩選；右鍵 Agent 列可開啟操作選單，按住 Cmd／Ctrl 可多選並批次執行動作。當 Terminal 正在接收焦點時，Cmd/Ctrl+F 仍由 Terminal 處理。</li>
            <li><b>Activity Center：</b>需同時啟用 Settings → Experimental 的 App rail 與 Activity Center，是另一個待處理收件匣，彙整已完成回合、等待你回覆的 Agent、Bot 的 Needs you 項目與存取請求。它不顯示仍在執行中的工作與已派發子 Worker，不能拿來判斷整個 Agent Fleet 是否閒置。已讀項目會留在收件匣，使用 Unreads 篩選，或按 Select 批次標記已讀／未讀、清除；仍需要你回覆的項目不能清除，讀取狀態會同步到配對裝置。Bot 項目可直接在 popover 閱讀與回覆。</li>
            <li><b>通知鈴鐺：</b>系統通知與 header bell 仍存在；Agents Feed 是離開 Orca 一段時間後的跨工作區回顧入口，不會取代通知設定。</li>
          </ol>

          <h4>Structured Chat：Chat 或 CLI 怎麼選</h4>
          <ul>
            <li><b>優先選 Chat：</b>需要看對話、工具執行步驟、inline visuals、slash skills、排隊追加訊息、追蹤 subagent／background tasks，或在需要時 handoff 到 Terminal。</li>
            <li><b>選 CLI：</b>需要完整終端互動、依賴 terminal TUI、操作 shell pipeline，或該 Agent／平台尚未支援 Structured Chat。</li>
            <li><b>支援限制：</b>Structured Chat 僅適用於支援的 Agent 與相容環境；不支援的 Agent，以及 WSL／SSH 工作階段可能使用 terminal-backed Chat 或 Terminal。切換設定不會把既有 terminal-backed session 轉換成 Structured Chat。</li>
            <li><b>權限提示：</b>Manual／Auto／Yolo 等模式會影響新工作階段的操作授權；既有 Chat 保留啟動時的模式。不要為了方便將不熟悉的專案直接設為 Yolo。</li>
          </ul>

          <h4>15–20 分鐘新手練習：安全完成一個小任務</h4>
          <ol>
            <li><b>第 1–3 分鐘｜準備測試 Repo：</b>選一個沒有機密、可丟棄的測試 Git Repo，確認 working tree clean，記下目前 branch。不要用正式專案或含客戶資料的資料夾。</li>
            <li><b>第 4–6 分鐘｜建立 Worktree：</b>在 Sidebar 加入 Repo，建立名稱如 <code>orca-ui-practice</code> 的新 Workspace，起始 ref 選測試 Repo 的指定基線。</li>
            <li><b>第 7–10 分鐘｜啟動 Agent：</b>選支援的 Agent 與 Chat，使用 Manual／Ask 類權限，交辦「只新增一個 README 小節，說明這個測試 Repo 的用途；不要安裝套件、不要執行部署、不要修改其他檔案」。</li>
            <li><b>第 11–13 分鐘｜追蹤工作：</b>在 Chat 觀察工具步驟；切到 Agents Feed 找到完成或阻塞事件，點擊回到對應 Workspace。若使用 Activity Center，確認它是待處理收件匣，不是即時執行看板。</li>
            <li><b>第 14–17 分鐘｜審查 Diff：</b>檢查只改 README；若內容不清楚，用 Annotate AI Diff 留下具體修正要求。確認沒有新增依賴、設定檔或不預期檔案。</li>
            <li><b>第 18–20 分鐘｜完成交付：</b>執行 Repo 已有的 Markdown／基本測試（若有），確認 Git Diff 與狀態，再自行決定 Commit。第一次練習不需要 Push、開 PR 或部署。</li>
          </ol>
          <div class="callout"><b>完成標準：</b>建立了獨立 Worktree；Agent 只修改指定 README；你能從 Feed 找回工作；你親自檢查 Diff；Git working tree 的最終狀態符合預期。Agent 說 Done 不等於練習完成。</div>
        </div>
      </details>
      <details open class="lab-accordion" id="orca-ui-first-loop">
        <summary>先用介面完成一輪：從專案到交付（推薦新手）</summary>
        <div class="detail-body">
          <p>多數日常工作不需要先打 Orchestration CLI。先用 Orca 桌面介面建立工作區、啟動 Agent、追蹤進度與審查 Diff；只有需要明確 Coordinator／Worker 任務生命週期、跨 Agent 派工或自動化時，才進一步使用下方 CLI 與原生 Orchestration。</p>
          <ol>
            <li><b>加入專案：</b>在左側 Sidebar 選 <code>Add Repo</code>，指定本機 Git checkout。Orca 讀取 Git 狀態，並以預設 branch 作為新 Worktree 的 base。</li>
            <li><b>建立工作區：</b>在 Repo 名稱旁按 <code>+</code>，輸入清楚的任務名稱；選擇起始 ref（通常是 <code>origin/dev</code> 或團隊指定基線），Orca 會建立真正的 Git Worktree 與 branch。</li>
            <li><b>啟動 Agent：</b>在 Workspace Launcher 選 Claude Code、Codex 等 Agent，並選 Chat 或 CLI。Chat 適合閱讀對話、追蹤工具步驟與排隊追加指令；CLI 適合需要完整終端控制的情境。新舊工作階段不會因切換偏好而自動轉換介面。</li>
            <li><b>查看進度：</b>從 Sidebar 的 Agent 狀態、Agents Feed 或通知鈴鐺回到對應 Worktree。Agents Feed 可跨 Worktree 查看完成、阻塞問題、回覆摘要與新 Worktree 事件；選取事件會直接跳到對應工作區與 Pane。</li>
            <li><b>審查結果：</b>開啟 Worktree 的 Diff，逐檔檢查變更；可用 Annotate AI Diff 在行內留言，再送回 Agent 修正。不要只看 Agent 說完成。</li>
            <li><b>交付：</b>確認測試與 Git 狀態後，再由 Orca Commit／Push 或回到既有 GitHub PR 流程。未採用的實驗分支／Worktree，確認無未提交成果後才清理。</li>
          </ol>
          <div class="callout"><b>三個介面位置先記住：</b>Sidebar 管專案與 Worktree；中央 Tabs／Panes 管 Chat、Terminal、Editor、Browser 與 Diff；Agents Feed／通知鈴鐺管跨工作區的待處理事件。先學會這三個區域，就能完成大部分日常操作。</div>
        </div>
      </details>
      <details class="lab-accordion">
        <summary>新介面改版：哪些功能值得先認識？</summary>
        <div class="detail-body">
          <ul>
            <li><b>App rail：</b>新版導覽列可切換主要區域；v1.4.312 起提供導覽體驗，新使用者預設開啟，既有使用者可依導覽選擇保留或關閉。</li>
            <li><b>Agents Feed：</b>左側 Agents 入口集中查看各 Worktree 的完成、阻塞、回覆預覽與新工作區事件；這是日常回顧的主要入口。</li>
            <li><b>Activity Center：</b>另一個實驗性收件匣，需同時啟用 Settings → Experimental 的 App rail 與 Activity Center。它整理完成回合、Needs you、Bot 權限請求；不包含仍在執行中的工作與已派發子 Worker，不可當作完整執行看板。</li>
            <li><b>Chat UI：</b>在 Settings → Chat UI 或 Settings → Agents，逐個 Agent 選 Chat／CLI。Structured Chat 支援 inline visuals、slash skills、queued follow-ups、subagent 視圖與 terminal handoff；部分 SSH／WSL 或不支援的 Agent 仍使用 terminal-backed Chat／Terminal。</li>
            <li><b>Agent 與模型切換：</b>支援的 Chat 可在 Composer 內切換 Agent；Bot 可在 Bot Settings 設定專屬模型與 Effort。每個 Worker／Bot 的模型設定不應被誤認為整個 Orca 全域設定。</li>
            <li><b>多視窗與資料夾：</b>可把 Bot、Project、Workspace 或 Tab 拖出成獨立視窗；v1.4.315 起可將 Bots 與群組聊天整理到 Sidebar 資料夾。建立方式：Sidebar 上方按 + → New folder；以 Move to folder 或手動排序拖曳加入，資料夾可改圖示、重新命名及排序，折疊後仍會顯示需要你處理的項目數。</li>
            <li><b>Threads view（v1.4.316，Experimental）：</b>在 Settings → Experimental 啟用後，可從左側開始不依附 Project／Bot 的快速對話，並集中查看跨 Workspace 的 Agent conversations；完成的對話可移至 Done。它是獨立的對話入口，不等於 Agents Feed（跨 Worktree 事件回顧），也不等於 Activity Center（Needs you／權限請求等待處理收件匣）。功能仍在早期迭代，勿把它當成穩定的正式工作佇列。</li>
            <li><b>新版 Agent Launcher（v1.4.316）：</b>可在 Agent 旁的箭頭展開提示詞輸入，再選模型與啟動；新桌面設定檔的 Plugins 也會出現在 App rail。</li>
            <li><b>手機新 Home：</b>新版手機 Home 可跨配對電腦瀏覽 Sessions 與 Workspaces，Activity 可篩選未讀；手機端功能需搭配相容的 App 與桌面 Host 版本。</li>
          </ul>
          <p class="note">v1.4.316 的 Threads view 與 Activity Center 都是 Experimental，但用途不同；Activity Center 收件匣需要 App rail 與 Activity Center 兩項實驗設定同時開啟；Agents Feed 預設開啟且不會被兩者取代。若找不到入口，先確認桌面版本、手機 App／Host 相容性及 Experimental 設定，不要照舊截圖硬找相同位置。官方目前未提供可確認版本的 Agents Feed／Activity Center 獨立完整截圖，因此本節不以第三方插件畫面或生成圖冒充內建介面。</p>
        </div>
      </details>

      <details open>
        <summary>A｜建立 Run、Task，再啟動 Worker（目前官方流程）</summary>
        <div class="detail-body">
          <pre class="code"># 先確認目前安裝版本、實際能力與可用 Worktree
orca status --json
orca skills get orchestration --full
orca worktree list --json

# 建立一個協調 Run，再建立可獨立驗收的 Task
orca orchestration run-create --objective "完成報名流程的前端 QA 與規格差異整理" --json
orca orchestration task-create \
  --spec "檢查報名流程的手機版互動、錯誤狀態與規格差異，回報證據" \
  --task-title "報名流程 QA" --json

# 示意：使用已查證的 Worktree ID 與 Agent ID
orca orchestration worker-start \
  --task &lt;taskId&gt; --worktree "id:&lt;repo-id&gt;::&lt;worktree-path&gt;" \
  --agent &lt;verified-agent-id&gt; --json</pre>
          <p>不要把 <code>current</code> 當成安全預設：先以 <code>orca worktree list --json</code> 取得完整 Worktree ID，並用 Git 核對實際路徑、branch、base 與 dirty 狀態。若要建立新工作區，依目前安裝版本的 Skill／wrapper 操作，建立後再次核對 branch 與 registry。多個 Worker 可以接手同一個功能 Worktree，但同一檔案只能有一位主要 Writer；Orca Task 不等於 Git Task，一個可獨立驗收的功能才對應一個功能 Worktree。</p>
          <div class="callout"><b>角色與責任：</b>Coordinator 是模型中立的協調者，負責拆解、派工、監督、處理提問與最終驗收，不親自實作；Worker 在授權範圍內修改、測試與回報。依每個子任務分別選 Provider／Model／Effort，不能把 Coordinator 的模型或推理程度直接套給所有 Worker。模型 ID、Effort 與 host 支援都必須以目標機器的即時證據確認，未知就停止或明確降級為不需該能力的任務，不可靜默換帳號或模型。</div>
          <div class="callout"><b>禁止雙重派工：</b>Orca Run 中的 Task、Dispatch、Worker 與訊息由 Orca 原生編排管理。同一 Task 不可同時交給 Orca 與 <code>dispatch-workers.py</code> 或其他外部 dispatcher；不要為了補功能再建立第二套派工器。Orca 不支援的 Provider 必須明確標示為外部 fallback，不得偽稱 Orca Worker。</div>
        </div>
      </details>

      <details class="lab-accordion">
        <summary>B｜Worker 怎麼提問、回報心跳與完成？</summary>
        <div class="detail-body">
          <p><code>orca orchestration send --type</code> 目前列出的訊息類型有 <code>status</code>、<code>question</code>、<code>escalation</code>、<code>worker_done</code>、<code>merge_ready</code>、<code>handoff</code>、<code>decision_gate</code> 與 <code>dispatch</code>。heartbeat 只屬於某次 Dispatch，Worker 只有在目前 preamble 明確要求時才送；平常回報進度，用 <code>task-update --note</code> 就好。心跳與完成回報都要帶 <code>taskId</code>、<code>dispatchId</code>，避免舊 Dispatch 的回報污染重試任務。</p>
          <pre class="code"># Worker 阻塞時，依 preamble 將問題送給所屬 Run
orca orchestration ask \
  --question "API 尚未完成，這個頁面可以先用 Mock 嗎？" \
  --options "mock,wait-for-api" --json

# 需要等待答案時，才加 --wait；也可用 --resume &lt;message_id&gt;
orca orchestration ask --resume &lt;message_id&gt; --wait --json

# 平常的進度：寫一則不會喚醒 Coordinator 的註記
orca orchestration task-update --note "已完成手機版檢查，開始整理規格差異"

# 只有 preamble 明確要求心跳時才送；不要自行猜頻率，指令格式以 preamble 為準

# Worker 完成時，回報本次 Task／Dispatch
orca orchestration send --type worker_done \
  --subject "報名流程 QA 完成" --body "已完成檢查，附測試證據。" \
  --task-id &lt;taskId&gt; --dispatch-id &lt;dispatchId&gt; \
  --outcome succeeded --files-modified "src/pages/registration"</pre>
          <p>Worker 用 <code>ask</code> 提問後會立刻回傳，這時結束本輪，Orca 會在 Coordinator 回答後喚醒 Worker。若一定要停在原地等，可加 <code>--wait</code> 或稍後用 <code>--resume</code>（單次最長 30 分鐘，逾時問題仍保持待回答）。Coordinator 用 <code>orchestration reply --id &lt;message_id&gt;</code> 回答。Worker 的 <code>worker_done</code> 必須帶 <code>--outcome succeeded|failed</code>、taskId 與 dispatchId。不要把 Worker 的 Done 當成整個需求已驗收。</p>
        </div>
      </details>

      <details class="lab-accordion">
        <summary>C｜Coordinator 如何監督與驗收？</summary>
        <div class="detail-body">
          <p>目前官方建議採用事件喚醒式協作：Worker 回報、提問或停止時，Orca 會喚醒 Coordinator。派工後先結束本輪，不必讓 Coordinator 永遠輪詢；收到喚醒後再執行 <code>check --run</code>，逐則處理回傳訊息。目前版本的 check 會取出最舊一批未讀郵件並標記已處理，不必再 ack；舊版若回傳 deliveryId，才依該版本要求 ack。</p>
          <pre class="code"># Coordinator 被 Orca 喚醒後
orca orchestration check --run &lt;runId&gt; --json

# 查閱 Worker 狀態與最近輸出
orca orchestration worker-show --dispatch &lt;dispatchId&gt; --json
orca orchestration worker-read --dispatch &lt;dispatchId&gt; --limit 50 --json

# Worker 已確實 settled 後，依驗收需要選擇釋放或保留終端
orca orchestration worker-release --dispatch &lt;dispatchId&gt;
# 想留著終端除錯，就改成保持開啟
orca orchestration worker-keep-open --dispatch &lt;dispatchId&gt;</pre>
          <p>檢查 Diff、測試與規格後，再決定是否完成。只有需要長時間等待收件匣時才使用 wait 模式；不要把 check 命令自己的等待訊號（<code>_keepalive</code>）誤認為 Worker heartbeat。</p>
        </div>
      </details>

      <details class="lab-accordion">
        <summary>D｜Codex Worker 的啟動前安全檢查</summary>
        <div class="detail-body">
          <p>透過 Orca 新啟動 Codex Worker 時，不能直接呼叫裸的 <code>worker-start --agent codex</code>。現行 Ai-agent 工作流以 <code>scripts/orca/orca-worker-start-verified.sh</code> 作為唯一啟動入口；它會先確認 Worktree registry 與 Codex Hook Trust Preflight，再執行原生派工。</p>
          <pre class="code">bash scripts/orca/orca-worker-start-verified.sh \
  --agent codex --task &lt;taskId&gt; \
  --worktree "id:&lt;repo-id&gt;::&lt;absolute-worktree-path&gt;" --json</pre>
          <p>Hook Trust 自動恢復只適用於能證明來源屬於目前 active Codex home 的 plugin cache，或符合登記／追蹤／整合線比對條件的 repo-local hook。來源混合、未知、狀態不符、畫面或回執無法驗證，一律停止；不可寫入 trusted hash、略過 hooks 或改走裸派工。這是本專案目前的安全入口，不代表所有 Orca 安裝都內建相同 wrapper；其他環境須先確認是否具備等效驗證。</p>
        </div>
      </details>
      <details class="lab-accordion">
        <summary>E｜額度與多帳號：派工前先確認，不要假設已自動整合</summary>
        <div class="detail-body">
          <p>Ai-agent 的 weekly quota pacer 目前由 Coordinator 在每次 <code>worker-start</code> 前手動執行唯讀檢查；它不是 Orca 原生 pre-dispatch hook。證據需指定帳號，並可能因 usage 狀態過期、沒有活躍 session 或來源屬 proxy 而回報 unknown。<code>hold</code>／<code>unknown</code> 代表暫停新增派工，不代表停止已執行中的 Worker。</p>
          <pre class="code">python3 scripts/orca/quota-pacer-check.py \
  --account &lt;verified-account-id&gt; \
  --pending &lt;pending-task-count&gt; --from-orca --run &lt;run_id&gt;</pre>
          <p>目前共享額度池、API Credits 與訂閱升級治理仍由 Ai-agent #1516／PR #1539 追蹤，需等待人工核准及實機證據；不得把提案寫成已整合功能。公司與個人帳號、不同計費來源及不同重置窗口不可混算；付費重置、API 超額與方案升級均須人工核准。</p>
        </div>
      </details>
      <div class="prompt">
        <div class="label">Coordinator 監督規則（可複製）</div>
        <pre>請使用 Orca 官方 Orchestration，不要用文字模擬 Worker。
先確認 Runtime、Run、Task、Dispatch 與 Worktree 狀態。
每個 Worker 都要有明確範圍、主要寫入者、完成定義與驗收證據。
只有 preamble 要求時才送 heartbeat（帶 taskId／dispatchId）；阻塞問題用 ask；完成時送 worker_done。
Worker 回報、提問或停止時，依 Orca 喚醒訊號執行 check --run &lt;runId&gt;，逐則處理訊息；依目前版本確認是否需要 ack。
派工後不要無意義地永久輪詢；只有明確需要 wait 模式時才使用等待命令。
遇到需求不明、重大範圍變更、個資或不可逆操作，回來向我確認。
不要因為沒有新訊息就認定 Worker 已死亡；先檢查 Dispatch、Worker 輸出與實際程序。
Worker 完成後檢查 Diff、測試與規格，再決定 release、keep-open 或明確 retry。</pre>
      </div>
      <p class="note">官方操作文件：<a href="https://orca.dev/docs/cli/orchestration" target="_blank" rel="noopener noreferrer">Orchestration</a>、<a href="https://orca.dev/docs/cli/skills" target="_blank" rel="noopener noreferrer">Orca Skills</a>。指令隨版本演進，執行前以 <code>orca skills get orchestration --full</code> 為準。</p>
      <p class="chapter-back"><a href="#chapter-toc">回本頁目錄</a></p>
    </div>
  </section>


</template>
