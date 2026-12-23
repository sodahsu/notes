<script setup>
import Callout from "../Callout.vue";
import Card from "../Card.vue";
import Chapter from "../Chapter.vue";
import Fold from "../Fold.vue";
import FlowMap from "../../../components/FlowMap.vue";
</script>
<template>
<Chapter id="watchdog" title="心跳與故障處理" description="AI 沒回應時先查什麼、什麼時候才能重試">
      <h3 id="watchdog-triage-title">看到什麼，先做什麼</h3>
      <div class="duo-wide max-md:[&>.flow-map]:my-2! xl:flex xl:items-start xl:gap-8 xl:[&>.flow-map]:w-105! xl:[&>.flow-map]:shrink-0 xl:[&>div]:min-w-0">
        <FlowMap label="AI 沒回話時先看狀態：還在跑就等它做完；確定停了才能重試；不確定就繼續查，不要停掉或重派" from="AI 沒回話|先看狀態" :items="['還在跑|等它做完','確定停了|才能重試','不確定|繼續查，不要停掉或重派']" />
        <div>
      <div class="lab-table watchdog-triage [&_table]:w-full [&_:is(th,td)]:text-left [&_:is(th,td)]:align-top [&_td_code]:text-note [&_code.cmd]:block [&_code.cmd+code.cmd]:mt-2 [&_code_span]:whitespace-nowrap" role="region" tabindex="0" aria-labelledby="watchdog-triage-title"><span class="table-scroll-hint" aria-hidden="true">← 左右滑動查看表格 →</span><table>
        <thead><tr><th scope="col">看到什麼</th><th scope="col">先做什麼</th></tr></thead>
        <tbody>
          <tr><td data-label="看到什麼">派出去的 AI（Worker）很久沒回報</td><td data-label="先做什麼">打開它的終端機，看最後幾行在做什麼。沒回報不等於停了。</td></tr>
          <tr><td data-label="看到什麼">看不到 AI 的狀態或看板</td><td data-label="先做什麼">看板是實驗功能，改用查看指令。</td></tr>
          <tr><td data-label="看到什麼">電腦顯示閒置，手機還顯示工作中</td><td data-label="先做什麼">以電腦為準，手機那一列重新整理。</td></tr>
        </tbody>
      </table></div>
      <p class="note">Orca 沒有保證會自動停止、重啟或重派。</p>
        </div>
      </div>
      <Fold id="watchdog-check-commands" title="A｜AI 卡住：先查再恢復（含指令）" bare>
        <div class="lab-table watchdog-triage [&_table]:w-full [&_:is(th,td)]:text-left [&_:is(th,td)]:align-top [&_td_code]:text-note [&_code.cmd]:block [&_code.cmd+code.cmd]:mt-2 [&_code_span]:whitespace-nowrap" role="region" tabindex="0" aria-label="工程師對照表，含查看指令"><span class="table-scroll-hint" aria-hidden="true">← 左右滑動查看表格 →</span><table>
        <thead><tr><th scope="col">症狀</th><th scope="col">先查什麼</th><th scope="col">指令</th></tr></thead>
        <tbody>
          <tr><td data-label="症狀">Worker 沒回應，超過團隊自訂的觀察門檻沒有 heartbeat</td><td data-label="先查什麼">Worker／Dispatch 狀態與 Terminal 最近輸出。沒有心跳不等於已停止。</td><td data-label="指令"><code class="cmd">orca orchestration worker-show <span>--dispatch &lt;dispatchId&gt;</span> <span>--json</span></code><code class="cmd">orca orchestration worker-read <span>--dispatch &lt;dispatchId&gt;</span> <span>--limit 50</span> <span>--json</span></code></td></tr>
          <tr><td data-label="症狀"><code>outcome_unknown</code>（執行結果未知）、遠端失聯或 <code>consumer_fenced</code>（收件匣消費者被隔離）</td><td data-label="先查什麼">
            <p>Worker liveness、收件匣競爭、Dispatch 與終端輸出。</p>
            <p>不得直接 release、stop 或 retry。</p>
          </td><td data-label="指令">同上列的 <code>worker-show</code>、<code>worker-read</code></td></tr>
          <tr><td data-label="症狀">看不到 Agent 狀態或看板</td><td data-label="先查什麼">
            <p>Agent Dashboard 是實驗功能，你的版本不一定有。</p>
            <p>檢查 Agent status hooks，再用 <code>worker-show</code> 查狀態。</p>
          </td><td data-label="指令"><code class="cmd">orca agent hooks status <span>--json</span></code></td></tr>
          <tr><td data-label="症狀">桌面已 Idle，手機仍顯示 Working</td><td data-label="先查什麼">先比對桌面狀態。</td><td data-label="指令">沒有指令：強制刷新 Worktree row</td></tr>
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
            <li>Orca 1.4.316 的 <code>worker-start --help</code> 說明：同一台機器重試時，若未給 <code>--worktree</code> 或 <code>--terminal</code>，會沿用原 Dispatch 的工作區；該工作區已不存在或沒有紀錄時，指令會失敗。</li>
            <li>本手冊建議重試時仍明確指定完整 Worktree ID 與 host，避免落在錯的工作區。</li>
            <li><code>--retry-of</code> 指向最新一次已證實失敗的嘗試。</li>
            <li><code>outcome_unknown</code>、遠端失聯或 <code>consumer_fenced</code> 都不是失敗證據。</li>
            <li>若原 Worker 仍可能寫入相同檔案或資料，不得啟動第二個 Writer。</li>
          </ul>
          <Callout>
            <p><b>最重要的原則：</b></p>
            <ul>
              <li>Heartbeat 是訊號。</li>
              <li>Dashboard 是狀態視圖。</li>
              <li>Watchdog 是監督政策。</li>
              <li>Recovery 是經查證後的處置。</li>
            </ul>
            <p>四者不能混為一談。只有積極證明前一個 Dispatch 已 failed／stopped，才可考慮明確 retry。</p>
          </Callout>
        </div>
      </Fold>
      <Callout><b>最重要的原則：</b>沒有回應，不等於停了。確認前一個真的停了，才能重試。</Callout>
      <Fold title="四種心跳、監督表與長時間等待">
        <div class="grid gap-4 md:gap-6 md:grid-cols-2 my-4">
        <Card class="accent"><strong>Orca 原生已有的能力</strong><ul>
          <li>Orchestration heartbeat 訊息。</li>
          <li>Agent Dashboard（實驗功能）。</li>
          <li>Mobile companion 狀態同步。</li>
          <li>Worker inspect／stop／明確 retry。</li>
          <li>Worker 程序結束時通知 Coordinator。</li>
          <li>Agent 結束後 Restart chip。</li>
          <li> Runtime Supervisor（特定平台）。</li>
        </ul></Card>
        <Card><strong>Orca 沒有明確保證的能力</strong><p>官方文件沒有承諾一個通用 Worker Watchdog 會因心跳逾時而自動判定死亡、殺掉程序並重派。</p>
        <p>Orca 只在能證明 Worker 程序已結束時，才把該次 Dispatch 標為失敗並通知 Coordinator；連續失敗三次會停止重試。</p>
        <p>這一層應先採用「偵測 → 查證 → 人工／Coordinator 決策 → 明確恢復」的策略。</p></Card>
      </div>
        <h3>先分清楚四種「心跳／狀態」</h3>
        <div class="grid gap-4 md:gap-6 md:grid-cols-2 my-4">
        <Card><strong>1. Worker Heartbeat｜Orchestration 訊息</strong><p>Orchestration 支援 heartbeat 訊息。</p>
        <p>只有目前 Worker preamble 明確要求時才送出，且需關聯正確的 <code>taskId</code> 與 <code>dispatchId</code>。</p>
        <p>不代表固定秒數的程序存活探針。</p></Card>
        <Card><strong>2. Agent Dashboard｜執行狀態</strong><p>Agent Dashboard 是實驗功能，官方說明已不再提供給新使用者；先前已啟用的人，仍可在 Settings → Experimental 看到。</p>
        <p>看板顯示 Needs You、Working、Done、Idle（約 30 分鐘沒回報的安靜 Agent，預設隱藏）。</p>
        <p>它是狀態視圖，不是 Worker 程序存活保證。</p>
        <p>你的版本沒有這個看板時，用下方 hooks 指令與 worker-show 查狀態即可。</p><pre class="code">orca agent hooks status --json
orca agent hooks on --json</pre></Card>
        <Card><strong>3. Mobile Heartbeat｜手機狀態同步</strong><p>手機 companion 顯示桌面 Worktree／Agent 狀態、近期終端輸出與通知。</p>
        <p>桌面已 Idle 而手機仍顯示 Working 時，強制刷新 Worktree row；這是狀態同步，不是自動恢復 Worker。</p></Card>
        <Card><strong>4. Runtime Supervisor｜Orca Server 程序監督</strong><p><code>orca serve --supervise</code> 可在 Orca Server 異常退出後重新啟動。它監督的是 Server，不是個別 Worker。</p></Card>
      </div>
        <h3>Watchdog 建議監督表（團隊流程，不是 Orca 內建狀態名稱）</h3>
        <div class="table-scroll">
        <div class="lab-table" role="region" tabindex="0" aria-label="表格，可水平捲動"><span class="table-scroll-hint" aria-hidden="true">← 左右滑動查看表格 →</span><table class="workflow-table w-full [&_:is(th,td)]:text-left [&_:is(th,td)]:align-top">
          <thead><tr><th scope="col">判斷狀態</th><th scope="col">要看什麼證據</th><th scope="col">建議處理</th></tr></thead>
          <tbody>
            <tr><td data-label="判斷狀態"><b>Healthy｜正常</b></td><td data-label="要看什麼證據">收到 preamble 要求的 heartbeat／checkpoint；Task、Dispatch、Process 狀態一致。</td><td data-label="建議處理">繼續執行；在完成重要工作切片時更新 Worktree checkpoint。</td></tr>
            <tr><td data-label="判斷狀態"><b>Slow｜進度偏慢</b></td><td data-label="要看什麼證據">有心跳但長時間沒有可驗證進展；Terminal 仍有輸出或正在跑長指令。</td><td data-label="建議處理">先要求 Worker 回報目前步驟、阻塞與下一個 checkpoint；不要直接殺程序。</td></tr>
            <tr><td data-label="判斷狀態"><b>Stale｜疑似失聯</b></td><td data-label="要看什麼證據">
              <p>超過團隊自行設定的觀察門檻沒有 heartbeat。</p>
              <p>Dashboard、Dispatch 與 Terminal 狀態可能不一致。</p>
              <p><code>worker-show</code> 的存活判斷可能是 <code>unverifiable</code>（無法確認）。</p>
            </td><td data-label="建議處理">
              <p>先查 Worker／Dispatch 與 terminal output，再決定通知、等待或停止。</p>
              <p>不要把沒有心跳直接等同死亡。</p>
              <p>無法確認存活時，不要再啟動第二個 Agent。</p>
            </td></tr>
            <tr><td data-label="判斷狀態"><b>Unknown／Fenced｜狀態未知或收件匣被隔離</b></td><td data-label="要看什麼證據"><code>outcome_unknown</code>、遠端失聯、<code>consumer_fenced</code> 或 Worker liveness 無法驗證。</td><td data-label="建議處理">
              <p>先查明收件匣競爭、Worker liveness、Dispatch 與程序。</p>
              <p>這些狀態不代表 Dispatch 已撤銷或 Worker 已停止。</p>
              <p>不得直接 release、stop 或 retry。</p>
            </td></tr>
            <tr><td data-label="判斷狀態"><b>Failed｜執行失敗</b></td><td data-label="要看什麼證據">Worker 明確回報 failed、Agent process 已退出（Orca 會寄 escalation 給 Coordinator）或出現可重現錯誤。</td><td data-label="建議處理">
              <p>保存輸出與 Diff，定位原因；原因排除後，才明確建立 retry Dispatch。</p>
              <p>同一個 retry 鏈連續失敗三次，Orca 會停止重試並把 Task 標為失敗。</p>
            </td></tr>
            <tr><td data-label="判斷狀態"><b>Blocked｜等待決策</b></td><td data-label="要看什麼證據">Worker ask、question、escalation 或 Task blocked。</td><td data-label="建議處理">交給 Coordinator／有權責的人回答；未解決前不要重複派工。</td></tr>
          </tbody>
        </table></div>
      </div>
        <p class="note">Orca 沒有在上述官方文件承諾通用的 Worker heartbeat 固定秒數。</p>
        <p class="note">Watchdog 門檻應由團隊依任務型態、模型延遲與長指令時間設定，不要把 15 秒誤當 Worker 心跳週期。</p>
        <p class="note">官方參考：<a href="https://orca.dev/docs/cli/orchestration" target="_blank" rel="noopener noreferrer">Orchestration / Worker heartbeat / explicit retry</a>、<a href="https://orca.dev/docs/model/agents-sessions" target="_blank" rel="noopener noreferrer">Agent Dashboard / Restart chip</a>、<a href="https://orca.dev/docs/mobile" target="_blank" rel="noopener noreferrer">Mobile heartbeat troubleshooting</a>、<a href="https://orca.dev/docs/remote-servers" target="_blank" rel="noopener noreferrer">Remote Server Supervisor</a>。</p>
        <h3>B｜長時間等待、手機轉圈或 Agent 已結束，怎麼判斷？</h3>
        <p>Orca 的 _keepalive 不是 Worker 心跳；手機轉圈先比對桌面狀態，Agent 重啟前先確認程序已退出。</p>
        <ul>
            <li>
              <p><b>Orchestration check 等待：</b>CLI 在等待期間會每 15 秒把小型 JSON keepalive 行（<code>_keepalive</code>）寫到 stderr。</p>
              <p>這是 check 命令仍在等待的訊號，不是 Worker 自己的 heartbeat。</p>
              <p>舊名 <code>_heartbeat</code> 暫時保留相容。</p>
            </li>
            <li><b>Agent process 結束：</b>Orca 顯示 Restart chip，可在同一工作目錄重新啟動 Agent；重新啟動前仍要先看目前 Diff 與程序是否真的已退出。</li>
          </ul>
        <h3>C｜需要讓 Orca Server 長時間穩定運作？</h3>
        <p>這是 Runtime Supervisor，不是 Worker Watchdog。適合自架 Remote Orca Server 或 headless Linux host。</p>
          <pre class="code">orca serve --supervise --json
orca serve service install --port 6768
orca serve service status --json
orca serve service uninstall --json</pre>
          <ul>
            <li>官方 per-user service 使用 macOS LaunchAgent 或 Linux systemd user unit。</li>
            <li>Windows 的 service 指令官方標示「尚未提供」。</li>
            <li>service 啟動時不會印出配對連結，要配對請另外執行 <code>orca pair</code>。</li>
            <li>若已有外部 service manager 或 container 管理程序，才直接使用 <code>orca serve --supervise</code>。</li>
          </ul>
        </Fold>
      </Chapter>


</template>
