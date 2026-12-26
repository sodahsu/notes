<script setup>
import Callout from "../Callout.vue";
import Card from "../Card.vue";
import Chapter from "../Chapter.vue";
import Glyph from "../art/Glyph.vue";
import RunTask from "../art/RunTask.vue";
import Talk from "../art/Talk.vue";
import Fold from "../Fold.vue";
import Flow from "../Flow.vue";
import FlowMap from "../../../components/FlowMap.vue";
import Jump from "../Jump.vue";
</script>
<template>
<Chapter id="orchestration" title="多 Agent 協作" description="一個 AI 分派、其他 AI 執行；第一次用可以先跳過">
      <div class="duo max-md:[&>.flow-map]:my-2! md:flex md:items-center md:gap-12 md:[&>.flow-map]:w-1/2! md:[&>.flow-map]:shrink-0">
        <FlowMap label="分派的 AI 拆工作，三個執行的 AI 在授權範圍內分頭做，最後由分派的 AI 驗收" from="分派的 AI|拆工作" :items="['執行的 AI|工作 1','執行的 AI|工作 2','執行的 AI|工作 3']" to="分派的 AI|驗收" />
        <div>
          <Callout><b>這是實驗功能（Orchestration）。</b>分派的叫協調者（Coordinator），執行的叫 Worker。</Callout>
          <Callout><b>禁止雙重派工：</b>同一件事不要派兩次。</Callout>
        </div>
      </div>
      <p class="note">還沒做過<Jump href="#orca-ui-first-loop">「第一次開始」的任務</Jump>？先做那個。</p>
      <Fold id="orca-ui-visual-guide" title="介面截圖與新版功能" bare>
        <div class="detail-body">
          <p><b>最新穩定版：v1.4.321（2026-12-23）。</b></p>
          <p>圖片取自官方固定版本 v1.4.316 和 First Session 文件（2026-12-24 取用），屬概念參考。</p>
          <p>步驟還沒在 v1.4.321 逐畫面核對；畫面不同時，以官方 Changelog 為準。</p>

          <div class="figures grid gap-8 md:grid-cols-2 md:gap-6 md:[&>figure:first-child]:col-span-full">
          <figure>
            <img src="https://raw.githubusercontent.com/stablyai/orca/2c4d6387ff75d332e5c5189f6b1e575cd877dfef/docs/assets/readme-hero.jpg" alt="Orca 官方桌面主介面：左側 App rail 與 Sidebar、中間 Bot Chat、右側 Diff 與檔案變更，並展示手機協作" loading="lazy" />
            <figcaption><b>圖 1｜桌面總覽。</b>左邊選工作樹，中間對話，右邊看 Diff。AI 說測試通過不算驗收，Diff 要自己看。來源：<a href="https://github.com/stablyai/orca/blob/2c4d6387ff75d332e5c5189f6b1e575cd877dfef/docs/assets/readme-hero.jpg" target="_blank" rel="noopener noreferrer">官方圖片</a>。</figcaption>
          </figure>

          <figure>
            <img src="https://media.orca.dev/docs/posters/default-agent-opening.jpg" alt="Orca 官方介面：建立 Workspace 並選擇 Agent" loading="lazy" />
            <figcaption><b>圖 2｜建立 Workspace。</b>填名稱、選 Agent，確認起始版本再按 Create Workspace。沒確認 Git 狀態，不要讓 Agent 直接改共用資料夾。來源：<a href="https://orca.dev/docs/first-session" target="_blank" rel="noopener noreferrer">Orca First Session</a>。</figcaption>
          </figure>

          <figure>
            <img src="https://raw.githubusercontent.com/stablyai/orca/2c4d6387ff75d332e5c5189f6b1e575cd877dfef/docs/assets/readme-features/chat-or-terminal.poster.jpg" alt="Orca 官方介面比較：同一個 Agent 工作階段以 Structured Chat 與 Terminal 顯示" loading="lazy" />
            <figcaption><b>圖 3｜同一件工作：左邊 Chat，右邊 Terminal。</b>到 Settings → Chat UI／Agents 選，只有支援的 Agent 有。圖中開的是 Full access／bypass permissions，新手不要照抄，用會先問你的模式。來源：<a href="https://orca.dev/docs/agents/native-chat" target="_blank" rel="noopener noreferrer">Chat UI 官方說明</a>、<a href="https://github.com/stablyai/orca/tree/2c4d6387ff75d332e5c5189f6b1e575cd877dfef/docs/assets/readme-features" target="_blank" rel="noopener noreferrer">官方圖片</a>。</figcaption>
          </figure>

          <figure>
            <img src="https://raw.githubusercontent.com/stablyai/orca/2c4d6387ff75d332e5c5189f6b1e575cd877dfef/docs/assets/readme-features/annotate-ai-diffs.poster.jpg" alt="Orca 官方介面：在 AI Diff 上加入行內註記並回饋給 Agent" loading="lazy" />
            <figcaption><b>圖 4｜在 Diff 上留意見（Annotate AI Diff）。</b>寫清楚哪裡不符、預期結果、驗收條件。Agent 改完，重看 Diff 和測試。圖中的 Full access 也不要照抄。來源：<a href="https://orca.dev/docs/review/annotate-ai-diff" target="_blank" rel="noopener noreferrer">Annotate AI Diff</a>、<a href="https://github.com/stablyai/orca/tree/2c4d6387ff75d332e5c5189f6b1e575cd877dfef/docs/assets/readme-features" target="_blank" rel="noopener noreferrer">官方圖片</a>。</figcaption>
          </figure>

          <figure>
            <img src="https://raw.githubusercontent.com/stablyai/orca/2c4d6387ff75d332e5c5189f6b1e575cd877dfef/docs/assets/feature-wall/mobile-companion-app-showcase.jpg" alt="Orca 官方舊版手機伴侶展示：Home 顯示已配對桌面、續接工作階段、快速動作與帳號用量" loading="lazy" />
            <figcaption><b>圖 5｜舊版手機 Home。</b>新版手機 Home（v1.4.320 起）是 Feed／Bots／Sessions，和這張圖不同。手機 App 也要更新，只更新電腦版不會變。來源：<a href="https://orca.dev/docs/mobile" target="_blank" rel="noopener noreferrer">Mobile 官方說明</a>、<a href="https://github.com/stablyai/orca/tree/2c4d6387ff75d332e5c5189f6b1e575cd877dfef/docs/assets/feature-wall" target="_blank" rel="noopener noreferrer">官方圖片</a>。</figcaption>
          </figure>
          </div>

        </div>
        <div class="space-y-4">
          <h3>三個容易混淆的入口</h3>
          <ul class="grid list-none! gap-6 pl-0! md:grid-cols-3">
            <li>
              <Glyph name="board" class="w-20 max-md:float-right md:w-48" />
              <strong class="mt-2 block text-lead">Agents Feed</strong>
              <p class="mt-2">回頭看各個 Worktree 發生了什麼。離開一陣子，回來先看它。</p>
              <ul>
                <li>看得到完成、卡住的問題、未讀、回覆摘要、新 Worktree。正在跑的固定在上方。</li>
                <li>從 Sidebar 的 Agents 打開。點事件跳到那個 Worktree／Pane。</li>
                <li>篩選按 Cmd+F（Windows／Linux：Ctrl+F）。游標在 Terminal 時，這組按鍵仍歸 Terminal。</li>
                <li>右鍵一列開選單；按住 Cmd／Ctrl 可多選、批次處理。</li>
                <li>不能取代通知設定。</li>
              </ul>
            </li>
            <li>
              <Glyph name="inbox" class="w-20 max-md:float-right md:w-48" />
              <strong class="mt-2 block text-lead">Activity Center</strong>
              <p class="mt-2">待處理收件匣：做完的回合、等你回覆的 Agent、Bot 的 Needs you、存取請求。</p>
              <ul>
                <li>需同時啟用 Settings → Experimental 的 App rail 與 Activity Center。</li>
                <li>已讀的會留著。用 Unreads 篩選，或按 Select 批次標已讀／未讀、清除。</li>
                <li>還要你回覆的清不掉。讀取狀態會同步到配對裝置。</li>
                <li>Bot 項目可在 popover 直接看和回。</li>
                <li>看不到執行中的工作和子 Worker，不能用來判斷整批 AI 是否閒置。</li>
              </ul>
            </li>
            <li>
              <Glyph name="bell" class="w-20 max-md:float-right md:w-48" />
              <strong class="mt-2 block text-lead">通知鈴鐺</strong>
              <p class="mt-2">系統通知和頂端的鈴鐺（header bell）照舊，沒有被前兩個取代。</p>
            </li>
          </ul>
          <p class="note">Agents Feed 預設開啟。找不到時，查桌面版本、手機 App／Host 相容性和 Experimental 設定，別照舊截圖硬找。</p>
          <p class="note">官方沒有可確認版本的 Agents Feed／Activity Center 完整截圖，所以這裡不放插件畫面或生成圖。</p>

          <h3>新版功能</h3>
          <div class="md:columns-2 md:gap-x-8 [&_li]:break-inside-avoid">
          <ul>
            <li>App rail（新導覽列）：切換主要區域。v1.4.312 起提供，新使用者預設開，舊使用者可選保留或關閉。</li>
            <li>
              <p>支援的 Chat 可在 Composer（輸入區）換 Agent；Bot 可在 Bot Settings 設自己的模型與 Effort。</p>
              <p>這些是單一 Worker／Bot 的設定，不是整個 Orca 的。</p>
            </li>
            <li>
              <p>Bot、Project、Workspace、Tab 可拖出成獨立視窗。</p>
              <p>v1.4.315 起 Bot 和群組聊天可收進 Sidebar 資料夾：按 + → New folder，再用 Move to folder 或拖曳加入。</p>
              <p>資料夾可改圖示、改名、排序；收合後仍顯示待處理數。</p>
            </li>
            <li>
              <p>Threads view（v1.4.316，Experimental）：在 Settings 搜尋 Threads 啟用。</p>
              <p>從左側欄開不依附 Project／Bot 的快速對話，跨 Workspace 一起看；做完可移到 Done。</p>
              <p>它不是 Agents Feed 或 Activity Center。還很早期，別當正式工作佇列。</p>
            </li>
            <li>新版 Agent Launcher（v1.4.316）：按 Agent 旁的箭頭輸入提示詞，選模型再啟動。新桌面設定檔的 App rail 也有 Plugins。</li>
            <li>手機新 Home（v1.4.320 起）：Feed／Bots／Sessions，Feed 列出 Needs you 與 Working。要更新手機 App，只更新電腦版不夠。</li>
            <li>Agent 自動更新（v1.4.319）：預設開。macOS／Linux 原生安裝的 Claude Code 閒置時更新，可改成只提醒。</li>
          </ul>
          </div>

          <h3>Chat 和 CLI 怎麼選</h3>
          <div class="grid gap-4 md:grid-cols-2 md:gap-8">
            <div>
              <Glyph name="chat" class="w-20 max-md:float-right md:w-48" />
              <p class="mt-2">優先選 Chat（Structured Chat）：</p>
              <ul>
                <li>看對話、工具步驟、檔案連結、inline visuals。</li>
                <li>用 slash skills、排隊追加訊息。</li>
                <li>追蹤 subagent／background tasks，需要時 handoff 到 Terminal。</li>
              </ul>
            </div>
            <div>
              <Glyph name="terminal" class="w-20 max-md:float-right md:w-48" />
              <p class="mt-2">選 CLI：</p>
              <ul>
                <li>要完整終端互動和 CLI 輸出。</li>
                <li>靠 terminal TUI 或 shell pipeline。</li>
                <li>該 Agent／平台還不支援 Structured Chat。</li>
              </ul>
            </div>
          </div>
          <ul>
            <li>Structured Chat 只在支援的 Agent 和環境可用。其他 Agent 與 WSL／SSH 可能是終端版 Chat（terminal-backed）或 Terminal。</li>
            <li>切換設定不會轉換既有的終端版工作階段。</li>
            <li>權限模式（Manual／Auto／Yolo）影響新工作階段；既有 Chat 維持啟動時的模式。</li>
            <li>不熟的專案不要為了方便設成 Yolo。</li>
          </ul>
        </div>
        </Fold>
      <Fold title="派工：建立 Run、Task，再啟動 Worker" bare>
        <div class="space-y-4">
        <div class="space-y-4 md:grid md:grid-cols-2 md:items-start md:gap-x-8 md:space-y-0">
        <div class="space-y-4">
        <p>需要分清誰負責、追蹤完成、任務相依或人工決策關卡（Gate）時才用。單一小任務開 Terminal 就好。</p>
        <p>Orchestration 目前是 Experimental。啟用前：</p>
        <ol class="steps">
          <li>到 Settings → Experimental 啟用。</li>
          <li>確認 <code>orca status --json</code> 正常。</li>
          <li>讀目前版本的完整指令：<code>orca skills get orchestration --full</code>（指令隨版本改，執行前以它為準）。</li>
        </ol>
        <p>舊指令 <code>orca orchestration run</code>、<code>run-stop</code>、<code>coordinator-start/stop</code> 已退役，跑了不會有預期結果。</p>
        <p class="note">官方操作文件：<a href="https://orca.dev/docs/cli/orchestration" target="_blank" rel="noopener noreferrer">Orchestration</a>、<a href="https://orca.dev/docs/cli/skills" target="_blank" rel="noopener noreferrer">Orca Skills</a>。</p>

          <RunTask />
          <div>
            <p>Coordinator 是模型中立的協調者，不親自實作。它建立 Run、拆 Task、派 Worker、回答提問、收完成回報、檢查結果。</p>
            <p class="mt-3">Worker 只在授權範圍內修改、測試、回報一個明確的 Task。</p>
          </div>
        </div>
        <div class="space-y-4">
        <Callout>
          <p><b>禁止雙重派工：</b>同一 Task 不可同時交給 Orca 和外部派工器，也不要另建第二套。</p>
          <p>Orca 不支援的 Provider 要標明是外部備援（fallback），不得假稱 Orca Worker。</p>
        </Callout>
        <ul>
          <li>每個子任務各自選 Provider／Model／Effort，不要把協調者的設定套給所有 Worker。</li>
          <li>模型 ID、Effort、主機（host）支援，都以目標機器的即時證據為準。</li>
          <li>查不到就停下，或明確降級成不需要該能力的任務；不可默默換帳號或模型。</li>
        </ul>
        </div>
        </div>
        <Flow label="Orchestration 執行流程" :steps="['Run', 'Task', 'Dispatch / Worker', 'Heartbeat / Ask', 'Worker Done', 'Review / Gate']" />
        <div class="space-y-4 md:grid md:grid-cols-2 md:items-start md:gap-x-8 md:space-y-0">
        <div>
        <h3>指令（目前官方流程）</h3>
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
        </div>
          <ul>
            <li>別以為 <code>current</code> 就安全：用 <code>orca worktree list --json</code> 拿完整 Worktree ID，再用 Git 核對路徑、branch、base 和未存修改（dirty）。</li>
            <li>要開新工作區，照目前版本的 Skill／wrapper 做，開完再核對 branch 與 registry。</li>
            <li>多個 Worker 可以接同一個功能 Worktree，但一個檔案只有一位主要 Writer。</li>
            <li>Orca Task 不等於 Git Task。能獨立驗收的功能，才配一個功能 Worktree。</li>
          </ul>
        </div>
        </div>
        </Fold>
      <Fold title="Worker 怎麼提問、回報心跳與完成" bare>
        <div class="space-y-4 md:grid md:grid-cols-2 md:items-start md:gap-x-8 md:space-y-0">
        <div class="space-y-4">
        <Talk />
        <ul>
          <li>卡住用 <code>ask</code> 問。它立刻返回，Worker 結束本輪，有回答時 Orca 再叫醒它。</li>
          <li>一定要原地等，才加 <code>--wait</code> 或之後用 <code>--resume</code>（單次最長 30 分鐘，逾時問題仍待回答）。</li>
          <li>協調者用 <code>orchestration reply --id &lt;message_id&gt;</code> 回答。</li>
          <li>平常進度用 <code>task-update --note</code> 留註記。</li>
          <li>心跳只在 preamble（派工開頭指示）明確要求時才送。</li>
          <li>完成只回報自己這次 Dispatch，<code>worker_done</code> 要帶 <code>--outcome succeeded|failed</code>。</li>
          <li>心跳和完成回報都要帶 <code>taskId</code>、<code>dispatchId</code>，舊派工的回報才不會混進重試。</li>
          <li>Worker 說 Done，不代表需求已驗收。</li>
        </ul>
        <p><code>orca orchestration send --type</code> 目前的類型：<code>status</code>、<code>question</code>、<code>escalation</code>、<code>worker_done</code>、<code>merge_ready</code>、<code>handoff</code>、<code>decision_gate</code>、<code>dispatch</code>。</p>
        </div>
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
        </div>
        </Fold>
      <Fold title="協調者怎麼監督與驗收" bare>
        <div class="space-y-4">
        <p>官方建議事件喚醒式：派完工就結束本輪，不必一直輪詢。</p>
        <Flow label="監督順序：派工後結束本輪、Worker 回報提問或停止時 Orca 喚醒協調者、執行 check 逐則處理、檢查後才決定完成" :steps="['派工，結束本輪', 'Worker 回報／提問／停止', 'Orca 喚醒協調者', 'check --run 逐則處理', '檢查 Diff、測試、規格']" />
        <p>目前版本的 check 取出最舊一批未讀郵件並標記已處理，不用 ack。舊版有回 deliveryId，才照它 ack。</p>
        <div class="space-y-4 md:grid md:grid-cols-2 md:items-start md:gap-x-8 md:space-y-0">
        <div class="space-y-4">
          <pre class="code"># Coordinator 被 Orca 喚醒後
orca orchestration check --run &lt;runId&gt; --json

# 查閱 Worker 狀態與最近輸出
orca orchestration worker-show --dispatch &lt;dispatchId&gt; --json
orca orchestration worker-read --dispatch &lt;dispatchId&gt; --limit 50 --json

# Worker 已確實 settled 後，依驗收需要選擇釋放或保留終端
orca orchestration worker-release --dispatch &lt;dispatchId&gt;
# 想留著終端除錯，就改成保持開啟
orca orchestration worker-keep-open --dispatch &lt;dispatchId&gt;</pre>
          <p>要長時間等收件匣才用 wait 模式。check 自己印的 <code>_keepalive</code> 不是 Worker 心跳。</p>
        </div>
        <div class="prompt min-w-0">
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
        </div>
        </div>
        </Fold>
      <Fold title="啟動前檢查：Codex hooks 與額度" bare>
        <div class="grid gap-4 md:grid-cols-2 md:gap-8">
          <Card>
            <Glyph name="read" class="w-20 max-md:float-right md:w-48" />
            <p class="mt-2">啟動 Codex Worker 前，先確認 Codex 的 hooks 來自你信任的來源。</p>
            <p class="mt-2">來源不明、狀態不符或無法確認，就停下來，不要略過 hooks 硬啟動。</p>
          </Card>
          <Card>
            <Glyph name="board" class="w-20 max-md:float-right md:w-48" />
            <ul>
              <li>派工前查要用的帳號剩多少額度。查不到就先不派新工作；正在跑的不用停。</li>
              <li>公司與個人帳號、不同計費來源、不同重置時間，不能合併計算。</li>
              <li>付費重置、API 超額、升級方案，都要人核准。</li>
            </ul>
          </Card>
        </div>
        </Fold>
      
      </Chapter>


</template>
