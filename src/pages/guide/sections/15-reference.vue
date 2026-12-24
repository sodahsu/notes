<script setup>
import Btn from "../Btn.vue";
import Card from "../Card.vue";
import Chapter from "../Chapter.vue";
import Term from "../Term.vue";
import Lead from "../Lead.vue";
import Terms from "../art/Terms.vue";
</script>
<template>
<Chapter id="reference" title="名詞與指令速查" description="Git、工作樹、Worker 等名詞和常用指令">

      <Lead>
        <template #pic><Terms /></template>
        <p>回報要對得上 Run、Task、Dispatch。</p>
      </Lead>
      <div class="glossary grid gap-x-6 md:grid-cols-3 lg:grid-cols-4">
        <Term name="Git">把版本存下來（Commit），改壞了能回到存過的那一版。沒存的可能救不回。</Term>
        <Term name="工作樹（Worktree）">每個 AI 一個獨立資料夾，各改各的。同一份檔案不要交給兩個 AI，合併時會衝突。</Term>
        <Term name="分支（Branch）">這份工作自己的版本線，每個工作樹用一條。</Term>
        <Term name="Agent">幫你做事的 AI，例如 Claude Code、Codex。</Term>
        <Term name="Coordinator（協調者）">分派工作、回答問題、最後驗收的 AI，自己不動手做。</Term>
        <Term name="Worker">接下工作、做完回報的 AI。</Term>
        <Term name="Run / Task / Dispatch">一批工作／一件工作／派出去的一次。</Term>
        <Term name="Repo">用 Git 管理的專案資料夾。</Term>
        <Term name="存檔（Commit）">把這次的修改存成一個可以回去的版本。</Term>
        <Term name="合併（Merge）">把你看過的修改放回原本的版本。</Term>
        <Term name="Push">把存好的版本上傳到團隊共用的地方。</Term>
        <Term name="PR（Pull Request）">請別人看過再合併的申請。</Term>
        <Term name="worker_done">Worker 做完回報的訊息。不代表修改、測試、PR 或整個需求已驗收。</Term>
        <Term name="consumer_fenced / outcome_unknown">收件匣被隔離，或結果不確定。不代表 Worker 停了或派工撤銷了。</Term>
        <Term name="修改對照（Diff）">這次改了哪些程式。AI 說做完，先看它。程式交到哪了，以 Git 和 PR 為準。</Term>
        <Term name="OpenSpec">寫下需求和系統現在怎麼做的規格。還沒做的變更和驗過的版本要分開。</Term>
        <Term name="Issue／Task">待辦工作項目。它的狀態和 AI 的狀態是兩回事。</Term>
        <Term name="Approval Gate">範圍、業務、資安或部署，要有權的人點頭才能繼續。</Term>
        <Term name="SPEC_DRIFT">核准的需求和程式實際做法不一樣。要回報，再決定改哪邊。</Term>
        <Term name="Checkpoint">給自己或下一個 AI 的進度紀錄：做完、沒做完、下一步、限制。</Term>
        <Term name="Heartbeat">Worker 做很久時回報的訊號。要附任務和派工編號。</Term>
        <Term name="Watchdog">團隊自己定：怎樣算卡住或失聯、何時介入。Orca 不會因此自動重啟。</Term>
        <Term name="Runtime Supervisor">看顧 Orca Server 程式，當掉就重開。不是看顧個別 Worker。</Term>
        <Term name="Recovery">查清楚狀態後，停掉、保留或指定重試 Worker。</Term>
      </div>
      <div class="grid gap-4 md:gap-6 md:grid-cols-2 my-4">
        <Card>
          <strong>Browser / 手機常用</strong>
          <pre class="code">orca status --json
orca set device --name "iPhone 12" --worktree active --json
orca screenshot --worktree active --json</pre>
        </Card>
        <Card>
          <strong>交接時先叫 AI 做</strong>
          <pre class="code">先不要修改。
請檢查 git status、git diff、OpenSpec，
整理：已完成、未完成、問題、下一步。
不要重寫已完成部分。</pre>
        </Card>
      </div>
      <div class="cta-row mt-3 flex flex-wrap items-center gap-4">
        <Btn href="https://orca.dev/download" target="_blank" rel="noopener noreferrer" primary>下載 Orca ↗</Btn>
        <Btn href="https://orca.dev/docs" target="_blank" rel="noopener noreferrer">Orca 官方文件 ↗</Btn>
        <p class="sources min-w-0 flex-1 basis-60 text-note text-ink-2">介面圖來自 Orca 官網與官方文件，接手案例是中文介面截圖。功能依版本與授權而異。</p>
      </div>
      </Chapter>


</template>
