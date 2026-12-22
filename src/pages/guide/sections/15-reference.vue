<script setup>
import Btn from "../Btn.vue";
import Card from "../Card.vue";
import Chapter from "../Chapter.vue";
import Fold from "../Fold.vue";
import Term from "../Term.vue";
</script>
<template>
<Chapter id="reference" group="遇到問題查這裡" title="名詞與指令速查" subtitle="看到術語不用怕，先翻成白話">

      <div class="glossary grid gap-x-6 md:grid-cols-3">
        <Term name="Worktree">功能專用的工作資料夾。一個功能一個。</Term>
        <Term name="Branch">這份工作自己的版本線。</Term>
        <Term name="Agent">幫你做事的 AI，例如 Claude Code、Codex。</Term>
        <Term name="Commander">分派工作、回答問題、最後驗收的 AI。</Term>
        <Term name="Worker">接下工作、做完回報的 AI。</Term>
        <Term name="Run / Task / Dispatch">一批工作／一件工作／派出去的一次。回報要對得上。</Term>
      </div>


      <Fold title="其餘 16 個名詞與常用指令">
        <p class="note">前六個名詞的工程定義：<b>Worktree</b>：功能專用工作目錄。一個完整功能一張工作桌。<b>Branch</b>：這份工作的版本線。Worktree 通常會對應自己的功能 branch。<b>Agent</b>：幫你執行工作的 AI，例如 Claude Code、Codex。<b>Commander</b>：協調者：派工、回答 Worker 問題、驗收與整合。<b>Worker</b>：接下 Task 的執行者，透過 ask 提問、worker_done 回報。<b>Run / Task / Dispatch</b>：協調空間與收件匣／工作項目／一次實際執行；每次回報都要關聯正確的 Task 與 Dispatch。</p>
        <p>正式技術名稱保留，旁邊補白話。這樣設計師看得懂，工程師也不會失去精確度。</p>
        <div class="glossary grid gap-x-6 md:grid-cols-3">
        <Term name="Coordinator">模型中立的 Orca 主 Agent，負責拆解、派工、監督、處理訊息與驗收；編排模式不親自實作。</Term>
        <Term name="worker_done">Worker 對本次 Dispatch 的結果回報，不代表 Git Diff、測試、PR 或整體需求已驗收。</Term>
        <Term name="Verified startup">Codex 新啟動前先檢查 Worktree registry 與 Hook Trust Preflight 的受控入口；未知來源即停止。</Term>
        <Term name="Hook Trust Preflight">確認待審 Hook 的來源、帳號與狀態；不可用自動信任未知 Hook 或繞過檢查。</Term>
        <Term name="consumer_fenced / outcome_unknown">收件匣消費者被隔離／執行結果未知；不是 Worker 已停止或 Dispatch 已撤銷的證據。</Term>
        <Term name="Quota pacer">依可信額度證據提供派工前唯讀建議；目前不是 Orca 原生 pre-dispatch hook。</Term>
        <Term name="Diff">這次到底改了哪些程式。AI 說 Done 之後先看它；Git／PR 才是程式交付狀態的事實來源。</Term>
        <Term name="OpenSpec">專案需求與現行可觀察行為的可追溯規格，待變更與已驗證版本需分開。</Term>
        <Term name="Issue／Task">工作追蹤項目，不等於 Agent 的工作狀態。</Term>
        <Term name="Approval Gate">由具權責的人確認範圍、業務、資安或部署是否可以繼續。</Term>
        <Term name="SPEC_DRIFT">經批准的需求與實際程式行為不同，需回報並決定修正方向。</Term>
        <Term name="Checkpoint">留給自己或下一個 AI 的進度記錄：完成、未完成、下一步、限制。</Term>
        <Term name="Heartbeat">Worker 在長時間工作時回報的訊號；需帶 Task 與 Dispatch 身分。</Term>
        <Term name="Watchdog">團隊用來判斷是否停滯、失聯與何時介入的監督政策；不等於 Orca 原生自動重啟。</Term>
        <Term name="Runtime Supervisor">監督 Orca Server 程序並在異常退出後重啟，不是個別 Worker 的看門狗。</Term>
        <Term name="Recovery">查證狀態後停止、保留或明確重試 Worker 的處置流程。</Term>
      </div>
        <div class="grid gap-4 md:gap-6 md:grid-cols-2 my-4">
        <Card>
          <strong>Browser / 手機常用</strong>
          <pre class="code">orca status --json
orca set device --name "iPhone 12" --worktree active --json
orca screenshot --worktree active --json</pre>
        </Card>
        <Card>
          <strong>交接時可以先叫 AI 做</strong>
          <pre class="code">先不要修改。
請檢查 git status、git diff、OpenSpec，
整理：已完成、未完成、問題、下一步。
不要重寫已完成部分。</pre>
        </Card>
      </div>
        </Fold>
      <div class="cta-row mt-3 flex flex-wrap gap-4">
        <Btn href="https://orca.dev/download" target="_blank" rel="noopener noreferrer" primary>下載 Orca ↗</Btn>
        <Btn href="https://orca.dev/docs" target="_blank" rel="noopener noreferrer">Orca 官方文件 ↗</Btn>
      </div>
      </Chapter>


</template>
