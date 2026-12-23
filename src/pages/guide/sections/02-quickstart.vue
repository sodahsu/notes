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

      <ol class="big-steps grid gap-6 bg-ink p-5 text-white md:grid-cols-3 md:p-10 [&_.lab-icon]:stroke-white!">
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

      <div class="grid gap-4 md:gap-6 md:grid-cols-2">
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
          <p class="first-loop"><Jump href="#orca-ui-first-loop">第一個任務：用介面做一輪 →</Jump></p>
          <Jump href="#frontend">前端開發步驟 →</Jump>
          <span> · </span>
          <Jump href="#designer">設計師操作 →</Jump>
        </Tile>
      </div>

      <Fold title="完整步驟與進階用法">
        <p class="note"><b>準備：</b>設定可能超過五分鐘。只整理會議紀錄，不一定需要 Orca。選你有權限的專案資料夾（Repo）。AI 助手要先裝好指令工具（CLI）並登入。</p>
        <p class="note"><b>路線 A：</b>把資料交給 AI，要它只讀、不改。要它分成已確認、推論、待確認，並附出處。拿到流程、情境、需求差異與驗收草稿。由 PO／業務／SA 核准，再決定要不要寫進規格。</p>
        <p class="note"><b>路線 B：</b>從團隊指定的整合分支開一個功能 Worktree，一個完整功能一個，畫面、假資料、互動與驗收放在一起。先讀相關 SPEC／OpenSpec，確認哪些可以改；啟動 AI 助手，需要時開 dev server 與 Browser 預覽。檢查畫面、手機版、Diff，跑 lint／test／build，人看過沒問題才 Commit、Push、開 PR。</p>
        <Card class="soft">
        
        <p>當你有多個獨立任務、長時間 Worker 或需要協調多個 Agent，才開始學 Orchestration、Heartbeat、Watchdog。</p>
        <div class="cta-row mt-3 flex flex-wrap gap-4"><Btn href="#orchestration">學多 Agent 協作 →</Btn><Btn href="#watchdog">學心跳與故障恢復 →</Btn></div>
      </Card>
        </Fold>
      <Fold id="orca-ui-first-loop" title="第一個任務：用介面做一輪">
          <p>多數日常工作用桌面介面就夠；需要 Coordinator／Worker 任務生命週期、跨 Agent 派工或自動化時，再看<Jump href="#orchestration">「多 Agent 協作」章</Jump>的 CLI 與原生 Orchestration。</p>
          <ol>
            <li><b>加入專案：</b>在左側 Sidebar 選 <code>Add Repo</code>，指定本機 Git checkout。Orca 讀取 Git 狀態，並以預設 branch 作為新 Worktree 的 base。</li>
            <li><b>建立工作區：</b>在 Repo 名稱旁按 <code>+</code>，輸入清楚的任務名稱；選擇起始 ref（通常是 <code>origin/dev</code> 或團隊指定基線），Orca 會建立真正的 Git Worktree 與 branch。</li>
            <li><b>啟動 Agent：</b>在 Workspace Launcher 選 Claude Code、Codex 等 Agent，並選 Chat 或 CLI。Chat 適合閱讀對話、追蹤工具步驟與排隊追加指令；CLI 適合需要完整終端控制的情境。新舊工作階段不會因切換偏好而自動轉換介面。</li>
            <li><b>查看進度：</b>從 Sidebar 的 Agent 狀態、Agents Feed 或通知鈴鐺回到對應 Worktree。Agents Feed 可跨 Worktree 查看完成、阻塞問題、回覆摘要與新 Worktree 事件；選取事件會直接跳到對應工作區與 Pane。</li>
            <li><b>審查結果：</b>開啟 Worktree 的 Diff，逐檔檢查變更；可用 Annotate AI Diff 在行內留言，再送回 Agent 修正。不要只看 Agent 說完成。</li>
            <li><b>交付：</b>確認測試與 Git 狀態後，再由 Orca Commit／Push 或回到既有 GitHub PR 流程。未採用的實驗分支／Worktree，確認無未提交成果後才清理。</li>
          </ol>
          <Callout><b>三個介面位置先記住：</b>Sidebar 管專案與 Worktree；中央 Tabs／Panes 管 Chat、Terminal、Editor、Browser 與 Diff；Agents Feed／通知鈴鐺管跨工作區的待處理事件。</Callout>
        </Fold>
      <Fold title="15–20 分鐘練習：安全完成一個小任務">
          <ol>
            <li><b>第 1–3 分鐘｜準備測試 Repo：</b>選一個沒有機密、可丟棄的測試 Git Repo，確認 working tree clean，記下目前 branch。不要用正式專案或含客戶資料的資料夾。</li>
            <li><b>第 4–6 分鐘｜建立 Worktree：</b>在 Sidebar 加入 Repo，建立名稱如 <code>orca-ui-practice</code> 的新 Workspace，起始 ref 選測試 Repo 的指定基線。</li>
            <li><b>第 7–10 分鐘｜啟動 Agent：</b>選支援的 Agent 與 Chat，使用 Manual／Ask 類權限，交辦「只新增一個 README 小節，說明這個測試 Repo 的用途；不要安裝套件、不要執行部署、不要修改其他檔案」。</li>
            <li><b>第 11–13 分鐘｜追蹤工作：</b>在 Chat 觀察工具步驟；切到 Agents Feed 找到完成或阻塞事件，點擊回到對應 Workspace。若使用 Activity Center，確認它是待處理收件匣，不是即時執行看板。</li>
            <li><b>第 14–17 分鐘｜審查 Diff：</b>檢查只改 README；若內容不清楚，用 Annotate AI Diff 留下具體修正要求。確認沒有新增依賴、設定檔或不預期檔案。</li>
            <li><b>第 18–20 分鐘｜完成交付：</b>執行 Repo 已有的 Markdown／基本測試（若有），確認 Git Diff 與狀態，再自行決定 Commit。第一次練習不需要 Push、開 PR 或部署。</li>
          </ol>
          <Callout><b>完成標準：</b>建立了獨立 Worktree；Agent 只修改指定 README；你能從 Feed 找回工作；你親自檢查 Diff；Git working tree 的最終狀態符合預期。Agent 說 Done 不等於練習完成。</Callout>
        </Fold>
      </Chapter>


</template>
