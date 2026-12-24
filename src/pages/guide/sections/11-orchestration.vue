<script setup>
import Callout from "../Callout.vue";
import Card from "../Card.vue";
import Chapter from "../Chapter.vue";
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
          <Callout><b>這是實驗功能（Orchestration）。</b>由一個 AI（協調者）分派工作，其他 AI（Worker）執行。</Callout>
          <Callout><b>禁止雙重派工：</b>同一件事不要派兩次。</Callout>
        </div>
      </div>
      <p class="note">第一次用 Orca 可以先跳過這章，做完<Jump href="#orca-ui-first-loop">「第一次開始」的任務</Jump>再回來。</p>
      <Fold id="orca-ui-visual-guide" title="介面截圖與新版功能">
          <p><b>最新穩定版：v1.4.321（2026-12-23）。</b></p>
          <p>撰寫時本機安裝的也是 v1.4.321（macOS 27.2.1），但以下步驟還沒有在本機逐畫面核對。</p>
          <p>圖片取自官方 Repo（v1.4.316）與 First Session 文件，屬概念參考；各平台入口可能不同，以官方 Changelog 為準。官方沒有標示擷取日期，下列日期是本教材取用日。</p>

          <div class="figures grid gap-8 md:grid-cols-2 md:gap-6 md:[&>figure:first-child]:col-span-full">
          <figure>
            <img src="https://raw.githubusercontent.com/stablyai/orca/2c4d6387ff75d332e5c5189f6b1e575cd877dfef/docs/assets/readme-hero.jpg" alt="Orca 官方桌面主介面：左側 App rail 與 Sidebar、中間 Bot Chat、右側 Diff 與檔案變更，並展示手機協作" loading="lazy" />
            <figcaption><b>圖 1｜新版桌面總覽（官方 README 主視覺，固定於 v1.4.316 官方發布版本（2026-12-20））。</b>來源：<a href="https://github.com/stablyai/orca/blob/2c4d6387ff75d332e5c5189f6b1e575cd877dfef/docs/assets/readme-hero.jpg" target="_blank" rel="noopener noreferrer">Orca v1.4.316 官方發布版本圖片</a>。
              <ul>
                <li><b>看哪裡：</b>① 左側 App rail 與 Sidebar；② 中間 Chat；③ 右側 Diff 與檔案清單；④ 右下手機畫面。</li>
                <li><b>操作目的：</b>先認出各區域，知道去哪裡找工作、對話和修改。</li>
                <li><b>下一步：</b>在 Sidebar 選工作樹，再看對話與 Diff。</li>
                <li><b>常見誤區：</b>對話說測試通過不代表驗收，仍要自己看 Diff。</li>
                <li><b>素材：</b>收錄於 v1.4.316；macOS 視窗；取用 2026-12-24。</li>
              </ul>
            </figcaption>
          </figure>

          <figure>
            <img src="https://media.orca.dev/docs/posters/default-agent-opening.jpg" alt="Orca 官方介面：建立 Workspace 並選擇 Agent" loading="lazy" />
            <figcaption><b>圖 2｜建立 Workspace 與啟動 Agent。</b>來源：<a href="https://orca.dev/docs/first-session" target="_blank" rel="noopener noreferrer">Orca First Session</a>。
              <ul>
                <li><b>看哪裡：</b>① Repository；② Workspace Name；③ Agent；④ Advanced；⑤ Create Workspace。</li>
                <li><b>操作目的：</b>開一個獨立工作區，交給指定的 Agent。</li>
                <li><b>下一步：</b>填好名稱、確認起始版本，再按 Create Workspace。</li>
                <li><b>常見誤區：</b>不要在未確認 Git 狀態時直接讓 Agent 修改目前共用工作目錄。</li>
                <li><b>素材：</b>官方未標示版本；快捷鍵顯示 macOS；取用 2026-12-24。</li>
              </ul>
            </figcaption>
          </figure>

          <figure>
            <img src="https://raw.githubusercontent.com/stablyai/orca/2c4d6387ff75d332e5c5189f6b1e575cd877dfef/docs/assets/readme-features/chat-or-terminal.poster.jpg" alt="Orca 官方介面比較：同一個 Agent 工作階段以 Structured Chat 與 Terminal 顯示" loading="lazy" />
            <figcaption><b>圖 3｜Structured Chat 與 Terminal 的介面比較。</b>來源：<a href="https://orca.dev/docs/agents/native-chat" target="_blank" rel="noopener noreferrer">Chat UI 官方說明</a>；圖片取自 v1.4.316 固定版本的<a href="https://github.com/stablyai/orca/tree/2c4d6387ff75d332e5c5189f6b1e575cd877dfef/docs/assets/readme-features" target="_blank" rel="noopener noreferrer">官方 README 圖片資產</a>。
              <ul>
                <li><b>看哪裡：</b>① 左側 Chat；② 右側 Terminal（CLI）。</li>
                <li><b>操作目的：</b>比較同一件工作的兩種呈現方式。</li>
                <li><b>下一步：</b>在 Settings → Chat UI／Agents 為支援的 Agent 選 Chat 或 CLI。</li>
                <li><b>常見誤區：</b>圖中是 Full access／bypass permissions，新手不要照抄，請用會先問你的模式。</li>
                <li><b>素材：</b>收錄於 v1.4.316；官方未標示平台；取用 2026-12-24。</li>
              </ul>
            </figcaption>
          </figure>

          <figure>
            <img src="https://raw.githubusercontent.com/stablyai/orca/2c4d6387ff75d332e5c5189f6b1e575cd877dfef/docs/assets/readme-features/annotate-ai-diffs.poster.jpg" alt="Orca 官方介面：在 AI Diff 上加入行內註記並回饋給 Agent" loading="lazy" />
            <figcaption><b>圖 4｜Annotate AI Diff。</b>來源：<a href="https://orca.dev/docs/review/annotate-ai-diff" target="_blank" rel="noopener noreferrer">Annotate AI Diff</a>；圖片取自v1.4.316 固定版本的<a href="https://github.com/stablyai/orca/tree/2c4d6387ff75d332e5c5189f6b1e575cd877dfef/docs/assets/readme-features" target="_blank" rel="noopener noreferrer">官方 README 圖片資產</a>。
              <ul>
                <li><b>看哪裡：</b>① 左側 Diff 的行內註記；② 右側 Agent 收到意見後的處理。</li>
                <li><b>操作目的：</b>把修改意見指到特定一行，送回給 Agent。</li>
                <li><b>下一步：</b>Agent 回覆後，重新檢查 Diff 與測試。</li>
                <li><b>常見誤區：</b>要寫清楚哪裡不符、預期結果、驗收條件，不要只寫「這裡怪怪的」；圖中的 Full access 也不建議新手照抄。</li>
                <li><b>素材：</b>收錄於 v1.4.316；官方未標示平台；取用 2026-12-24。</li>
              </ul>
            </figcaption>
          </figure>

          <figure>
            <img src="https://raw.githubusercontent.com/stablyai/orca/2c4d6387ff75d332e5c5189f6b1e575cd877dfef/docs/assets/feature-wall/mobile-companion-app-showcase.jpg" alt="Orca 官方舊版手機伴侶展示：Home 顯示已配對桌面、續接工作階段、快速動作與帳號用量" loading="lazy" />
            <figcaption><b>圖 5｜舊版手機 Home 與多主機工作區（官方 Repo 產品展示圖）。</b>v1.4.320 起新版手機 Home 已改版為 Feed／Bots／Sessions，畫面和這張圖不同。來源：<a href="https://orca.dev/docs/mobile" target="_blank" rel="noopener noreferrer">Mobile 官方說明</a>；圖片取自v1.4.316 固定版本的<a href="https://github.com/stablyai/orca/tree/2c4d6387ff75d332e5c5189f6b1e575cd877dfef/docs/assets/feature-wall" target="_blank" rel="noopener noreferrer">官方 Feature Wall</a>。
              <ul>
                <li><b>看哪裡：</b>① 已配對的桌面；② 續接工作；③ 快速動作；④ 帳號用量。</li>
                <li><b>操作目的：</b>了解手機可以遠端查看和接續電腦上的工作。</li>
                <li><b>下一步：</b>更新手機 App 與桌面版，再依實際畫面操作。</li>
                <li><b>常見誤區：</b>只更新電腦版不會換成新版 Home；手機 App 也要更新。</li>
                <li><b>素材：</b>收錄於 v1.4.316；官方未標示平台；取用 2026-12-24。</li>
              </ul>
            </figcaption>
          </figure>
          </div>

          <h3>三個容易混淆的入口</h3>
          <ol>
            <li><b>Agents Feed</b>
              <ul>
                <li>
                  <p><b>看什麼：</b>跨 Worktree 的事件回顧，是日常回顧與離開 Orca 一段時間後回來看的主要入口。</p>
                  <p>可看完成、阻塞問題、未讀狀態、回覆摘要及新 Worktree 事件。</p>
                  <p>正在執行的 Agent 會固定在上方。</p>
                </li>
                <li>
                  <p><b>怎麼開：</b>Sidebar 的 Agents 入口；點選事件會跳到對應 Worktree／Pane。</p>
                  <p>用 Cmd+F（Windows／Linux：Ctrl+F）聚焦 Feed 篩選。</p>
                  <p>右鍵 Agent 列可開啟操作選單，按住 Cmd／Ctrl 可多選並批次執行動作。</p>
                  <p>當 Terminal 正在接收焦點時，Cmd/Ctrl+F 仍由 Terminal 處理。</p>
                </li>
                <li><b>不能拿來做什麼：</b>不會取代通知設定。</li>
              </ul>
            </li>
            <li><b>Activity Center</b>
              <ul>
                <li><b>看什麼：</b>另一個待處理收件匣，彙整已完成回合、等待你回覆的 Agent、Bot 的 Needs you 項目與存取請求。</li>
                <li>
                  <p><b>怎麼開：</b>需同時啟用 Settings → Experimental 的 App rail 與 Activity Center。</p>
                  <p>已讀項目會留在收件匣，使用 Unreads 篩選，或按 Select 批次標記已讀／未讀、清除。</p>
                  <p>仍需要你回覆的項目不能清除，讀取狀態會同步到配對裝置。</p>
                  <p>Bot 項目可直接在 popover 閱讀與回覆。</p>
                </li>
                <li><b>不能拿來做什麼：</b>它不顯示仍在執行中的工作與已派發子 Worker，不能拿來判斷整個 Agent Fleet 是否閒置。</li>
              </ul>
            </li>
            <li><b>通知鈴鐺：</b>系統通知與 header bell 仍存在。</li>
          </ol>
          <h3>新版功能</h3>
          <ul>
            <li><b>App rail：</b>新版導覽列可切換主要區域；v1.4.312 起提供導覽體驗，新使用者預設開啟，既有使用者可依導覽選擇保留或關閉。</li>
            <li>
              <p><b>Agent 與模型切換：</b>支援的 Chat 可在 Composer 內切換 Agent；Bot 可在 Bot Settings 設定專屬模型與 Effort。</p>
              <p>每個 Worker／Bot 的模型設定不應被誤認為整個 Orca 全域設定。</p>
            </li>
            <li>
              <p><b>多視窗與資料夾：</b>可把 Bot、Project、Workspace 或 Tab 拖出成獨立視窗。</p>
              <p>v1.4.315 起可將 Bots 與群組聊天整理到 Sidebar 資料夾。</p>
              <p>建立方式：Sidebar 上方按 + → New folder；以 Move to folder 或手動排序拖曳加入。</p>
              <p>資料夾可改圖示、重新命名及排序，折疊後仍會顯示需要你處理的項目數。</p>
            </li>
            <li>
              <p><b>Threads view（v1.4.316，Experimental）：</b>在 Settings 搜尋 Threads 啟用後，可從左側欄開始不依附 Project／Bot 的快速對話，並集中查看跨 Workspace 的 Agent conversations。</p>
              <p>完成的對話可移至 Done。</p>
              <p>它不等於 Agents Feed 或 Activity Center。功能仍在早期迭代，勿把它當成穩定的正式工作佇列。</p>
            </li>
            <li><b>新版 Agent Launcher（v1.4.316）：</b>可在 Agent 旁的箭頭展開提示詞輸入，再選模型與啟動；新桌面設定檔的 Plugins 也會出現在 App rail。</li>
            <li><b>手機新 Home：</b>v1.4.320 起改為 Feed／Bots／Sessions，Feed 列出 Needs you 與 Working；須更新手機 App，只更新電腦版不夠。</li>
            <li><b>Agent 自動更新（v1.4.319）：</b>預設開啟；macOS／Linux 原生安裝的 Claude Code 於閒置時更新，可改回提醒。</li>
          </ul>
          <p class="note">Agents Feed 預設開啟。找不到入口時，先確認桌面版本、手機 App／Host 相容性及 Experimental 設定，不要照舊截圖硬找。</p>
          <p class="note">官方未提供可確認版本的 Agents Feed／Activity Center 完整截圖，本節不以插件畫面或生成圖代替。</p>

          <h3>Structured Chat：Chat 或 CLI 怎麼選</h3>
          <ul>
            <li><b>優先選 Chat：</b>需要看對話、工具執行步驟、檔案連結、inline visuals、slash skills、排隊追加訊息、追蹤 subagent／background tasks，或在需要時 handoff 到 Terminal。</li>
            <li><b>選 CLI：</b>需要完整終端互動與 CLI 輸出、依賴 terminal TUI、操作 shell pipeline，或該 Agent／平台尚未支援 Structured Chat。</li>
            <li>
              <p><b>支援限制：</b>Structured Chat 僅適用於支援的 Agent 與相容環境。</p>
              <p>不支援的 Agent，以及 WSL／SSH 工作階段可能使用 terminal-backed Chat 或 Terminal。</p>
              <p>切換設定不會把既有 terminal-backed session 轉換成 Structured Chat。</p>
            </li>
            <li>
              <p><b>權限提示：</b>Manual／Auto／Yolo 等模式會影響新工作階段的操作授權；既有 Chat 保留啟動時的模式。</p>
              <p>不要為了方便將不熟悉的專案直接設為 Yolo。</p>
            </li>
          </ul>
        </Fold>
      <Fold title="派工：建立 Run、Task，再啟動 Worker">
        <Callout>
          <p><b>啟用前：</b>Orchestration 目前列為 Experimental。</p>
          <p>先在 Settings → Experimental 啟用，確認 <code>orca status --json</code> 正常，再讀取目前安裝版本的完整指令。</p>
          <p>舊的 <code>orca orchestration run</code>、<code>run-stop</code>、<code>coordinator-start/stop</code> 已退役，不會執行預期動作。</p>
        </Callout>
        <Callout>
          <p>Coordinator 是模型中立的協調者，不親自實作。</p>
          <p>模型 ID、Effort 與 host 支援都必須以目標機器的即時證據確認，未知就停止或明確降級為不需該能力的任務，不可靜默換帳號或模型。</p>
        </Callout>
        <Callout>
          <p><b>禁止雙重派工：</b>同一 Task 不可同時交給 Orca 與其他外部 dispatcher，也不要另建第二套派工器。</p>
          <p>Orca 不支援的 Provider 必須明確標示為外部 fallback，不得偽稱 Orca Worker。</p>
        </Callout>
        <p class="note">官方操作文件：<a href="https://orca.dev/docs/cli/orchestration" target="_blank" rel="noopener noreferrer">Orchestration</a>、<a href="https://orca.dev/docs/cli/skills" target="_blank" rel="noopener noreferrer">Orca Skills</a>。指令隨版本演進，執行前以 <code>orca skills get orchestration --full</code> 為準。</p>
        <p>依每個子任務分別選 Provider／Model／Effort，不能把 Coordinator 的模型或推理程度直接套給所有 Worker。</p>
        <p>適合需要 Task ownership、完成追蹤、相依關係與人工決策 Gate 的工作。單一小任務仍可直接使用 Terminal。</p>
        <div class="grid gap-4 md:gap-6 md:grid-cols-3 my-4">
        <Card class="accent"><strong>Coordinator</strong><p>建立 Run、拆 Task、分派 Worker、處理提問與完成回報、檢查結果。</p></Card>
        <Card><strong>Worker</strong><p>只在授權範圍內負責明確 Task 的修改、測試與回報。</p>
        <ul>
          <li>進度用 task-update --note 留註記。</li>
          <li>只有 Worker preamble 明確要求時才送 heartbeat，並帶 taskId／dispatchId。</li>
          <li>阻塞時透過 ask 提問。</li>
          <li>完成時只回報自己這次 Dispatch 的結果。</li>
        </ul></Card>
        <Card><strong>Run / Task / Dispatch</strong><p>Run 是協調空間與收件匣；Task 是工作項目；Dispatch 是一次實際執行。</p></Card>
      </div>
        <Flow label="Orchestration 執行流程" :steps="['Run', 'Task', 'Dispatch / Worker', 'Heartbeat / Ask', 'Worker Done', 'Review / Gate']" />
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
          <ul>
            <li>不要把 <code>current</code> 當成安全預設：先以 <code>orca worktree list --json</code> 取得完整 Worktree ID，並用 Git 核對實際路徑、branch、base 與 dirty 狀態。</li>
            <li>若要建立新工作區，依目前安裝版本的 Skill／wrapper 操作，建立後再次核對 branch 與 registry。</li>
            <li>多個 Worker 可以接手同一個功能 Worktree，但同一檔案只能有一位主要 Writer。</li>
            <li>Orca Task 不等於 Git Task，一個可獨立驗收的功能才對應一個功能 Worktree。</li>
          </ul>
        </Fold>
      <Fold title="Worker 怎麼提問、回報心跳與完成">
        <p>Orca Worker 用 ask 提問、用 worker_done 回報完成；心跳只在 preamble 要求時才送。</p>
        <p><code>orca orchestration send --type</code> 目前列出的訊息類型有 <code>status</code>、<code>question</code>、<code>escalation</code>、<code>worker_done</code>、<code>merge_ready</code>、<code>handoff</code>、<code>decision_gate</code> 與 <code>dispatch</code>。</p>
        <p>心跳與完成回報都要帶 <code>taskId</code>、<code>dispatchId</code>，避免舊 Dispatch 的回報污染重試任務。</p>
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
          <ul>
            <li>Worker 用 <code>ask</code> 提問後會立刻回傳，這時結束本輪，Orca 會在 Coordinator 回答後喚醒 Worker。</li>
            <li>若一定要停在原地等，可加 <code>--wait</code> 或稍後用 <code>--resume</code>（單次最長 30 分鐘，逾時問題仍保持待回答）。</li>
            <li>Coordinator 用 <code>orchestration reply --id &lt;message_id&gt;</code> 回答。</li>
            <li><code>worker_done</code> 必須帶 <code>--outcome succeeded|failed</code>。</li>
            <li>不要把 Worker 的 Done 當成整個需求已驗收。</li>
          </ul>
        </Fold>
      <Fold title="協調者怎麼監督與驗收">
        <p>目前官方建議採用事件喚醒式協作：Worker 回報、提問或停止時，Orca 會喚醒 Coordinator。</p>
        <ul>
          <li>派工後先結束本輪，不必讓 Coordinator 永遠輪詢。</li>
          <li>收到喚醒後再執行 <code>check --run</code>，逐則處理回傳訊息。</li>
          <li>目前版本的 check 會取出最舊一批未讀郵件並標記已處理，不必再 ack；舊版若回傳 deliveryId，才依該版本要求 ack。</li>
        </ul>
          <pre class="code"># Coordinator 被 Orca 喚醒後
orca orchestration check --run &lt;runId&gt; --json

# 查閱 Worker 狀態與最近輸出
orca orchestration worker-show --dispatch &lt;dispatchId&gt; --json
orca orchestration worker-read --dispatch &lt;dispatchId&gt; --limit 50 --json

# Worker 已確實 settled 後，依驗收需要選擇釋放或保留終端
orca orchestration worker-release --dispatch &lt;dispatchId&gt;
# 想留著終端除錯，就改成保持開啟
orca orchestration worker-keep-open --dispatch &lt;dispatchId&gt;</pre>
          <p>檢查 Diff、測試與規格後，再決定是否完成。</p>
          <p>只有需要長時間等待收件匣時才使用 wait 模式；不要把 check 命令自己的等待訊號（<code>_keepalive</code>）誤認為 Worker heartbeat。</p>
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
        </Fold>
      <Fold title="啟動前檢查：Codex hooks 與額度">
        <p>啟動 Codex Worker 前，先確認 Codex 的 hooks 來自你信任的來源。來源不明、狀態不符或無法確認，就停下來，不要略過 hooks 硬啟動。</p>
        <ul>
          <li>派工前先確認要用的帳號還剩多少額度；查不到就先不派新工作，已在執行的 Worker 不用停。</li>
          <li>公司與個人帳號、不同計費來源、不同重置時間不能合併計算。</li>
          <li>付費重置、API 超額與升級方案都要由人核准。</li>
        </ul>
        </Fold>
      
      </Chapter>


</template>
