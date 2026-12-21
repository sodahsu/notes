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

      <details open class="lab-accordion">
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
            <li><b>Activity Center：</b>另一個實驗性收件匣，需在 Settings → Experimental 啟用。它整理完成回合、Needs you、Bot 權限請求；不包含仍在執行中的工作與已派發子 Worker，不可當作完整執行看板。</li>
            <li><b>Chat UI：</b>在 Settings → Chat UI 或 Settings → Agents，逐個 Agent 選 Chat／CLI。Structured Chat 支援 inline visuals、slash skills、queued follow-ups、subagent 視圖與 terminal handoff；部分 SSH／WSL 或不支援的 Agent 仍使用 terminal-backed Chat／Terminal。</li>
            <li><b>Agent 與模型切換：</b>支援的 Chat 可在 Composer 內切換 Agent；Bot 可在 Bot Settings 設定專屬模型與 Effort。每個 Worker／Bot 的模型設定不應被誤認為整個 Orca 全域設定。</li>
            <li><b>多視窗與資料夾：</b>可把 Bot、Project、Workspace 或 Tab 拖出成獨立視窗；v1.4.315 起可將 Bots 與群組聊天整理到 Sidebar 資料夾，並從搜尋快速找到。</li>
            <li><b>手機新 Home：</b>新版手機 Home 可跨配對電腦瀏覽 Sessions 與 Workspaces，Activity 可篩選未讀；手機端功能需搭配相容的 App 與桌面 Host 版本。</li>
          </ul>
          <p class="note">介面會隨版本與平台逐步推出。若找不到某個入口，先確認 Orca 桌面版本、手機 App 版本與該功能是否為 Experimental；不要照舊截圖硬找相同位置。</p>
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
    </div>
  </section>


</template>
