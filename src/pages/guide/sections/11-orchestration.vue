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
        <div class="card accent"><strong>Coordinator</strong><p>建立 Run、拆 Task、分派 Worker、接收提問與完成回報、檢查結果。必須持續處理收件匣，不是派工後就離開。</p></div>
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

      <details open>
        <summary>A｜建立 Run、Task，再啟動 Worker（目前官方流程）</summary>
        <div class="detail-body">
          <pre class="code">orca status --json
orca skills get orchestration --full

orca orchestration run-create --objective "完成報名流程的前端 QA 與規格差異整理" --json

orca orchestration task-create \
  --spec "檢查報名流程的手機版互動、錯誤狀態與規格差異，回報證據" \
  --task-title "報名流程 QA" --json

orca orchestration worker-start \
  --task &lt;taskId&gt; --worktree current --agent codex --json</pre>
          <p>若要讓 Worker 在獨立功能工作區執行，可使用 <code>--worktree new-child --name ... --setup run</code>。同一個功能的 UI、Mock、互動與測試通常留在同一個 Worktree；不要讓多個 Writer 同時修改相同檔案。</p>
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

# 收到 worker_done 約 2 分鐘後，Orca 會自動釋放該 Worker 的終端；想提早釋放才手動執行
orca orchestration worker-release --dispatch &lt;dispatchId&gt;
# 想留著終端除錯，就改成保持開啟（舊名 worker-retain）
orca orchestration worker-keep-open --dispatch &lt;dispatchId&gt;</pre>
          <p>檢查 Diff、測試與規格後，再決定是否完成。只有需要長時間等待收件匣時才使用 wait 模式；不要把 check 命令自己的等待訊號（<code>_keepalive</code>）誤認為 Worker heartbeat。</p>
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
