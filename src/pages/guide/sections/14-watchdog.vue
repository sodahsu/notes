<script setup>
import Callout from "../Callout.vue";
import Card from "../Card.vue";
import Chapter from "../Chapter.vue";
import Fold from "../Fold.vue";
import Lead from "../Lead.vue";
import Heart from "../art/Heart.vue";
import FlowMap from "../../../components/FlowMap.vue";
</script>
<template>
<Chapter id="watchdog" title="心跳與故障處理" description="AI 沒回應時先查什麼、什麼時候才能重試">
      <Lead>
        <template #pic><FlowMap class="mx-auto my-0!" label="AI 沒回話時先看狀態：還在跑就等它做完；確定停了才能重試；不確定就繼續查，不要停掉或重派" from="AI 沒回話|先看狀態" :items="['還在跑|等它做完','確定停了|才能重試','不確定|繼續查，不要停掉或重派']" /></template>
        <h3 id="watchdog-triage-title">看到什麼，先做什麼</h3>
      <div class="lab-table watchdog-triage [&_table]:w-full [&_:is(th,td)]:text-left [&_:is(th,td)]:align-top [&_td_code]:text-note [&_code.cmd]:block [&_code.cmd+code.cmd]:mt-2 [&_code_span]:whitespace-nowrap" role="region" tabindex="0" aria-labelledby="watchdog-triage-title"><span class="table-scroll-hint" aria-hidden="true">← 左右滑動查看表格 →</span><table>
        <thead><tr><th scope="col">看到什麼</th><th scope="col">先做什麼</th></tr></thead>
        <tbody>
          <tr><td data-label="看到什麼">派出去的 AI（Worker）很久沒回報</td><td data-label="先做什麼">打開它的終端機，看最後幾行在做什麼。沒回報不等於停了。</td></tr>
          <tr><td data-label="看到什麼">看不到 AI 的狀態或看板</td><td data-label="先做什麼">看板是實驗功能，改用查看指令。</td></tr>
          <tr><td data-label="看到什麼">電腦顯示閒置，手機還顯示工作中</td><td data-label="先做什麼">以電腦為準，手機那一列重新整理。</td></tr>
        </tbody>
      </table></div>
        <p class="note">Orca 沒有保證會自動停止、重啟或重派。</p>
      </Lead>
      <Fold id="watchdog-check-commands" title="A｜AI 卡住：先查再恢復（含指令）" bare>
        <div class="lab-table watchdog-triage [&_table]:w-full [&_:is(th,td)]:text-left [&_:is(th,td)]:align-top [&_td_code]:text-note [&_code.cmd]:block [&_code.cmd+code.cmd]:mt-2 [&_code_span]:whitespace-nowrap" role="region" tabindex="0" aria-label="工程師對照表，含查看指令"><span class="table-scroll-hint" aria-hidden="true">← 左右滑動查看表格 →</span><table>
        <thead><tr><th scope="col">症狀</th><th scope="col">先查什麼</th><th scope="col">指令</th></tr></thead>
        <tbody>
          <tr><td data-label="症狀">Worker 太久沒心跳（超過團隊定的時間）</td><td data-label="先查什麼">先看 Worker 和這次派工的狀態，再看終端最後幾行。</td><td data-label="指令"><code class="cmd">orca orchestration worker-show <span>--dispatch &lt;dispatchId&gt;</span> <span>--json</span></code><code class="cmd">orca orchestration worker-read <span>--dispatch &lt;dispatchId&gt;</span> <span>--limit 50</span> <span>--json</span></code></td></tr>
          <tr><td data-label="症狀"><code>outcome_unknown</code>（執行結果未知）、遠端失聯或 <code>consumer_fenced</code>（收件匣消費者被隔離）</td><td data-label="先查什麼">
            <p>查 Worker 還在不在、有沒有人搶收件匣，再看派工和終端輸出。</p>
            <p>不得直接 release、stop 或 retry。</p>
          </td><td data-label="指令">同上列的 <code>worker-show</code>、<code>worker-read</code></td></tr>
          <tr><td data-label="症狀">看不到 Agent 狀態或看板</td><td data-label="先查什麼">
            <p>Agent Dashboard 是實驗功能，你的版本不一定有。</p>
            <p>檢查狀態回報設定（Agent status hooks），再用 <code>worker-show</code> 查。</p>
          </td><td data-label="指令"><code class="cmd">orca agent hooks status <span>--json</span></code></td></tr>
          <tr><td data-label="症狀">桌面已 Idle，手機仍顯示 Working</td><td data-label="先查什麼">先比對桌面狀態。</td><td data-label="指令">沒有指令。在手機上強制重新整理那一列（Worktree row）。</td></tr>
        </tbody>
      </table></div>
        <div class="detail-body">
          <pre class="code">orca orchestration worker-show --dispatch &lt;dispatchId&gt; --json
orca orchestration worker-read --dispatch &lt;dispatchId&gt; --limit 50 --json

# 確認後才停止；不要只因心跳暫停就停止
orca orchestration worker-stop --dispatch &lt;dispatchId&gt; --json

# 只有確認前一個 Dispatch 已安全結束，才明確重試
# Codex 不可裸啟動：先做「多 Agent 協作」章的「啟動前檢查：Codex hooks 與額度」
# 其他 Agent：使用已查證的完整 Worktree ID 與 Agent ID
orca orchestration worker-start \
  --task &lt;taskId&gt; --retry-of &lt;dispatchId&gt; \
  --worktree "id:&lt;repo-id&gt;::&lt;worktree-path&gt;" \
  --agent &lt;verified-agent-id&gt; --json</pre>
          <ul>
            <li>Orca 1.4.316 的 <code>worker-start --help</code> 寫：同一台電腦重試時，沒指定 <code>--worktree</code> 或 <code>--terminal</code>，會用原本的工作區。原工作區不在了或沒有紀錄，指令會失敗。</li>
            <li>本手冊建議重試時還是寫明完整的 Worktree ID 和電腦（host），免得跑錯地方。</li>
            <li>先查到證據，確定前一次派工已失敗或停止（failed／stopped），才考慮重試。</li>
            <li><code>--retry-of</code> 要填最後一次確定失敗的那一次。</li>
            <li>結果未知（<code>outcome_unknown</code>）、遠端連不上、<code>consumer_fenced</code>，都不算失敗的證據。</li>
            <li>原本的 Worker 可能還在改同樣的檔案或資料，就不要開第二個。</li>
          </ul>
        </div>
      </Fold>
      <Callout><b>最重要的原則：</b>沒有回應，不等於停了。確認前一個真的停了，才能重試。</Callout>
      <Fold title="四種心跳、監督表與長時間等待">
        <div class="grid gap-4 md:gap-6 md:grid-cols-2 my-4">
        <Card class="accent"><strong>Orca 原生已有的能力</strong><ul>
          <li>心跳訊息（Orchestration heartbeat）</li>
          <li>AI 看板（Agent Dashboard，實驗功能）</li>
          <li>手機同步狀態（Mobile companion）</li>
          <li>查看、停止、指定重試 Worker</li>
          <li>Worker 程式結束時通知協調者</li>
          <li>AI 結束後出現 Restart 鈕</li>
          <li>Runtime Supervisor（特定平台）</li>
        </ul></Card>
        <Card><strong>Orca 沒有明確保證的能力</strong><p>官方文件沒有承諾：心跳逾時後，Orca 會自己判定 Worker 死掉、關掉它、再重派。</p>
        <p>Orca 能證明 Worker 程式已結束，才把這次派工標成失敗，通知協調者。</p>
        <p>建議順序：發現、查證、由人或協調者決定，再明確恢復。</p></Card>
      </div>
        <h3>四種「心跳／狀態」</h3>
        <div class="grid gap-4 md:gap-6 md:grid-cols-2 my-4">
        <Card><Heart name="beat" class="mb-2 w-28" /><strong>1. Worker Heartbeat｜Orchestration 訊息</strong><p>Worker 可以傳「心跳」訊息回報。</p>
        <p>只有 preamble 明確要求時才傳（preamble 是派工的開頭指示）。要附上正確的 <code>taskId</code> 和 <code>dispatchId</code>。</p></Card>
        <Card><Heart name="board" class="mb-2 w-28" /><strong>2. Agent Dashboard｜執行狀態</strong><p>看板分成 Needs You（等你處理）、Working、Done、Idle。Idle 是約 30 分鐘沒回報的安靜 AI，預設隱藏。</p>
        <p>它只顯示狀態，不保證 Worker 程式還活著。</p>
        <p>這是實驗功能，官方說新使用者已拿不到。以前開過的人，還能在 Settings → Experimental 看到。</p><pre class="code">orca agent hooks status --json
orca agent hooks on --json</pre></Card>
        <Card><Heart name="phone" class="mb-2 w-28" /><strong>3. Mobile Heartbeat｜手機狀態同步</strong><p>手機版顯示電腦上的工作樹和 AI 狀態、最近的終端輸出和通知。</p>
        <p>它只同步狀態，不會自己救回 Worker。</p></Card>
        <Card><Heart name="server" class="mb-2 w-28" /><strong>4. Runtime Supervisor｜Orca Server 程序監督</strong><p>用 <code>orca serve --supervise</code>，Orca Server 當掉會自己重開。它只看 Server，不是個別 Worker。</p></Card>
      </div>
        <h3 id="watchdog-supervision">Watchdog 建議監督表（團隊流程，不是 Orca 內建狀態名稱）</h3>
        <div class="table-scroll">
        <div class="lab-table" role="region" tabindex="0" aria-labelledby="watchdog-supervision"><span class="table-scroll-hint" aria-hidden="true">← 左右滑動查看表格 →</span><table class="workflow-table w-full [&_:is(th,td)]:text-left [&_:is(th,td)]:align-top">
          <thead><tr><th scope="col">判斷狀態</th><th scope="col">要看什麼證據</th><th scope="col">建議處理</th></tr></thead>
          <tbody>
            <tr><td data-label="判斷狀態"><b>Healthy｜正常</b></td><td data-label="要看什麼證據">收到要求的心跳或進度紀錄。任務、派工和程式狀態對得上。</td><td data-label="建議處理">讓它繼續。做完一段重要工作，更新工作樹的進度紀錄。</td></tr>
            <tr><td data-label="判斷狀態"><b>Slow｜進度偏慢</b></td><td data-label="要看什麼證據">有心跳，但很久看不到進展。終端還有輸出，或正在跑長指令。</td><td data-label="建議處理">先請它回報做到哪、卡在哪、下一個進度點。不要直接關掉。</td></tr>
            <tr><td data-label="判斷狀態"><b>Stale｜疑似失聯</b></td><td data-label="要看什麼證據">
              <p>超過團隊定的時間沒有心跳。</p>
              <p>看板、派工和終端的狀態可能對不上。</p>
              <p><code>worker-show</code> 可能顯示 <code>unverifiable</code>（無法確認）。</p>
            </td><td data-label="建議處理">
              <p>先看 Worker、派工和終端輸出，再決定通知、等或停。</p>
              <p>沒有心跳，不代表它死了。</p>
              <p>不能確認它停了沒，就不要開第二個 AI。</p>
            </td></tr>
            <tr><td data-label="判斷狀態"><b>Unknown／Fenced｜狀態未知或收件匣被隔離</b></td><td data-label="要看什麼證據"><code>outcome_unknown</code>、遠端失聯、<code>consumer_fenced</code>，或查不到 Worker 還在不在。</td><td data-label="建議處理">
              <p>先查收件匣有沒有人搶，再看 Worker、派工和程式。</p>
              <p>這些不代表派工已撤銷或 Worker 已停止。</p>
              <p>不得直接 release、stop 或 retry。</p>
            </td></tr>
            <tr><td data-label="判斷狀態"><b>Failed｜執行失敗</b></td><td data-label="要看什麼證據">Worker 回報 failed、AI 程式已結束（Orca 會通知協調者），或錯誤能重現。</td><td data-label="建議處理">
              <p>存下輸出和修改對照，找出原因。排除後才明確建立重試派工。</p>
              <p>同一串重試連續失敗三次，Orca 會停止重試，把任務標成失敗。</p>
            </td></tr>
            <tr><td data-label="判斷狀態"><b>Blocked｜等待決策</b></td><td data-label="要看什麼證據">Worker 發問（ask、question）、往上回報（escalation），或任務標成 blocked。</td><td data-label="建議處理">交給協調者或有權的人回答。解決前不要重複派工。</td></tr>
          </tbody>
        </table></div>
      </div>
        <p class="note">上面的官方文件沒有承諾固定的心跳秒數。多久沒回要查，由團隊依任務類型、AI 反應速度和指令長短決定。</p>
        <p class="note">官方參考：<a href="https://orca.dev/docs/cli/orchestration" target="_blank" rel="noopener noreferrer">Orchestration / Worker heartbeat / explicit retry</a>、<a href="https://orca.dev/docs/model/agents-sessions" target="_blank" rel="noopener noreferrer">Agent Dashboard / Restart chip</a>、<a href="https://orca.dev/docs/mobile" target="_blank" rel="noopener noreferrer">Mobile heartbeat troubleshooting</a>、<a href="https://orca.dev/docs/remote-servers" target="_blank" rel="noopener noreferrer">Remote Server Supervisor</a>。</p>
        <h3>B｜長時間等待或 Agent 已結束</h3>
        <ul>
            <li><b>check 指令在等訊息時：</b>它每 15 秒印一行 <code>_keepalive</code> 到 stderr（舊名 <code>_heartbeat</code> 暫時還留著）。這只代表指令還在等，不是 Worker 的心跳。</li>
            <li><b>AI 程式結束：</b>Orca 會出現 Restart 鈕，可在原資料夾重開。重開前先看修改對照，確認程式真的結束了。</li>
          </ul>
        <h3>C｜需要讓 Orca Server 長時間穩定運作？</h3>
        <p>適合自己架遠端 Orca Server，或沒有螢幕的 Linux 主機。</p>
          <pre class="code">orca serve --supervise --json
orca serve service install --port 6768
orca serve service status --json
orca serve service uninstall --json</pre>
          <ul>
            <li>官方的常駐服務，用 macOS LaunchAgent 或 Linux systemd user unit。</li>
            <li>Windows 的 service 指令官方標示「尚未提供」。</li>
            <li>服務啟動時不會印出配對連結。要配對，另外執行 <code>orca pair</code>。</li>
            <li>如果已經有別的服務管理工具或容器在管，就直接用 <code>orca serve --supervise</code>。</li>
          </ul>
        </Fold>
      </Chapter>


</template>
