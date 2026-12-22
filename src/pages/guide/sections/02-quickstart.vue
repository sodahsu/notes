<script setup>
import Btn from "../Btn.vue";
import Callout from "../Callout.vue";
import Card from "../Card.vue";
import Chapter from "../Chapter.vue";
import Fold from "../Fold.vue";
import Jump from "../Jump.vue";
import Tile from "../Tile.vue";
import Flow from "../Flow.vue";
</script>
<template>
<Chapter id="quickstart" group="入門" title="第一次開始" subtitle="第一次使用：選擇需求整理或程式開發">

      <ol class="big-steps grid gap-8 bg-ink p-5 text-white md:grid-cols-3 md:gap-6 md:p-10 [&_.lab-icon]:stroke-white!">
        <Tile as="li" icon="screen" plain>
          <template #before><span class="number block font-display text-6xl/none font-extrabold text-accent" aria-hidden="true">1</span></template>
          <strong class="block text-lead">下載並安裝 Orca</strong>
          <p>到官網下載，有 Mac、Windows、Linux 版。</p>
          <div class="cta-row mt-3 flex flex-wrap gap-4"><Btn href="https://orca.dev/download" target="_blank" rel="noopener noreferrer" inverted>官方下載 ↗</Btn></div>
        </Tile>
        <Tile as="li" icon="chat" plain>
          <template #before><span class="number block font-display text-6xl/none font-extrabold text-accent" aria-hidden="true">2</span></template>
          <strong class="block text-lead">準備你的 AI 助手</strong>
          <p>例如 Claude Code、Codex，裝好並登入。</p>
        </Tile>
        <Tile as="li" icon="folder" plain>
          <template #before><span class="number block font-display text-6xl/none font-extrabold text-accent" aria-hidden="true">3</span></template>
          <strong class="block text-lead">打開一個專案</strong>
          <p>先用測試專案。不要讓 AI 直接改正在使用的系統。</p>
        </Tile>
      </ol>

      <div class="grid gap-6 md:grid-cols-2">
        <Tile class="accent">
          <p class="eyebrow text-note font-bold text-accent-ink">路線 A · PM／PO／SA</p>
          <h3 class="text-lead">我只要整理文件</h3>
          <Flow label="整理文件的步驟，橘色由人核准" :steps="['AI 只讀不改', '分清確定與猜測', '整理成草稿', '人核准再寫入|human']" />
          <Callout><b>這條路徑不需要獨立工作資料夾（Worktree）。</b></Callout>
          <Jump href="#role-pm">PM 計畫提示詞 →</Jump>
          <span> · </span>
          <Jump href="#role-sa">SA 規格提示詞 →</Jump>
        </Tile>

        <Tile>
          <p class="eyebrow text-note font-bold text-accent-ink">路線 B · 設計與開發</p>
          <h3 class="text-lead">我要改畫面或程式</h3>
          <Flow label="改畫面或程式的步驟，橘色由人來做" :steps="['開獨立資料夾', '讀規格', 'AI 製作', '看修改、跑測試', '人看過才送審|human']" />
          <p class="first-loop"><Jump href="#orca-ui-first-loop">先用介面完成一輪（實作步驟）→</Jump></p>
          <Jump href="#frontend">前端開發步驟 →</Jump>
          <span> · </span>
          <Jump href="#designer">設計師操作 →</Jump>
        </Tile>
      </div>

      <Fold title="完整步驟與進階用法">
        <p class="note"><b>準備：</b>先做完一件小事就好，設定可能超過五分鐘。只整理會議紀錄，不一定需要 Orca。選你有權限的專案資料夾（Repo）。先用測試專案或低風險的事。AI 助手要先裝好指令工具（CLI）並登入。</p>
        <p class="note"><b>路線 A：</b>把資料交給 AI，要它只讀、不改。要它分成已確認、推論、待確認，並附出處。拿到流程、情境、需求差異與驗收草稿。由 PO／業務／SA 核准，再決定要不要寫進規格。要改專案檔案、規格或程式時，才需要獨立工作資料夾。</p>
        <p class="note"><b>路線 B：</b>從團隊指定的版本，開一個獨立工作資料夾（Worktree）。先讀規格（OpenSpec），確認哪些可以改。啟動 AI 助手，需要時打開預覽畫面。看畫面、手機版和修改前後對照（Diff），再跑測試。人看過沒問題，才存檔、上傳、送審。一個完整功能，一個工作資料夾；畫面、假資料、互動與驗收放在一起。</p>
        <p class="note"><b>路線 B 工程細節：</b>從正確的整合分支建立一個功能 Worktree。先讀相關 SPEC／OpenSpec，確認允許修改的範圍。啟動 Agent 與必要的 dev server／Browser。檢查畫面、RWD、Diff、lint／test／build。人工 Review 後再 Commit、Push、開 PR。</p>
        <Card class="soft">
        
        <p>當你有多個獨立任務、長時間 Worker 或需要協調多個 Agent，才開始學 Orchestration、Heartbeat、Watchdog。不要為了使用 Orca 而刻意把簡單工作複雜化。</p>
        <div class="cta-row mt-3 flex flex-wrap gap-4"><Btn href="#orchestration">學多 Agent 協作 →</Btn><Btn href="#watchdog">學心跳與故障恢復 →</Btn></div>
      </Card>
        </Fold>
      </Chapter>


</template>
