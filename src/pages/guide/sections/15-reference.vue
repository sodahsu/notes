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
        <Term name="Git">幫專案記下每一次修改的工具。看得到改了什麼，改壞了也能回到之前存下的版本。</Term>
        <Term name="工作樹（Worktree）">同一個專案，多開一個獨立的資料夾。每個 AI 在自己的資料夾裡改，不會互相蓋掉。</Term>
        <Term name="分支（Branch）">這份工作自己的版本線，每個工作樹用一條。</Term>
        <Term name="Agent">幫你做事的 AI，例如 Claude Code、Codex。</Term>
        <Term name="Coordinator（協調者）">分派工作、回答問題、最後驗收的 AI，自己不動手做。</Term>
        <Term name="Worker">接下工作、做完回報的 AI。</Term>
        <Term name="Run / Task / Dispatch">一批工作／一件工作／派出去的一次。回報要對得上。</Term>
      </div>


      <Fold title="其餘 17 個名詞與常用指令">
        <p class="note">Worktree 通常會對應自己的功能 branch。</p>
        <div class="glossary grid gap-x-6 md:grid-cols-3">
        <Term name="Repo">用 Git 管理的專案資料夾。</Term>
        <Term name="Commit">把這次的修改存成一個可以回去的版本。</Term>
        <Term name="Merge">把你看過的修改放回原本的版本。</Term>
        <Term name="Push">把存好的版本上傳到團隊共用的地方。</Term>
        <Term name="PR（Pull Request）">請別人看過再合併的申請。</Term>
        <Term name="worker_done">Worker 對本次 Dispatch 的結果回報，不代表 Git Diff、測試、PR 或整體需求已驗收。</Term>
        <Term name="consumer_fenced / outcome_unknown">收件匣消費者被隔離／執行結果未知；不是 Worker 已停止或 Dispatch 已撤銷的證據。</Term>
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
