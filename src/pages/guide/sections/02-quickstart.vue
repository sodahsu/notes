<script setup>
import Btn from "../Btn.vue";
import Callout from "../Callout.vue";
import Card from "../Card.vue";
import Chapter from "../Chapter.vue";
import CopyPrompt from "../CopyPrompt.vue";
import Fold from "../Fold.vue";
import Jump from "../Jump.vue";
import Tile from "../Tile.vue";
import Flow from "../Flow.vue";
import FlowMap from "../../../components/FlowMap.vue";
import Term from "../Term.vue";
</script>
<template>
<Chapter id="quickstart" group="入門" title="第一次開始" subtitle="裝好 Orca、準備一個練習專案，就能做第一個任務">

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
          <p>例如 Claude Code、Codex，裝好並登入。<a href="https://code.claude.com/docs/zh-TW/quickstart" target="_blank" rel="noopener noreferrer">Claude Code 安裝 ↗</a> · <a href="https://developers.openai.com/codex/cli" target="_blank" rel="noopener noreferrer">Codex 安裝 ↗</a></p>
        </Tile>
        <Tile as="li" icon="folder" plain>
          <template #before><span class="number block font-display text-6xl/none font-extrabold text-accent" aria-hidden="true">3</span></template>
          <strong class="block text-lead">打開一個專案</strong>
          <p>先用弄壞也沒關係的測試專案；沒有的話，請工程師給你一個。不要讓 AI 直接改正在使用的系統。</p>
        </Tile>
      </ol>

      <div class="grid gap-4 md:gap-6 md:grid-cols-2">
        <Tile class="accent">
          <p class="eyebrow text-note font-bold text-accent-ink">路線 A · PM／PO（業務負責人）／SA（系統分析）</p>
          <h3 class="text-lead">我只要整理文件</h3>
          <Flow label="整理文件的步驟，橘色由人核准" :steps="['AI 只讀不改', '分清確定與猜測', '整理成草稿', '人核准再寫入|human']" />
          <Callout><b>這條路徑不需要工作樹（Worktree，這份工作專用的獨立資料夾）。</b></Callout>
          <Jump href="#role-pm">PM 計畫提示詞 →</Jump>
          <span> · </span>
          <Jump href="#role-sa">SA 規格提示詞 →</Jump>
        </Tile>

        <Tile>
          <p class="eyebrow text-note font-bold text-accent-ink">路線 B · 設計與開發</p>
          <h3 class="text-lead">我要改畫面或程式</h3>
          <Flow label="改畫面或程式的步驟，橘色由人來做" :steps="['開工作樹', '讀規格', 'AI 製作', '看修改、跑測試', '人看過才送審|human']" />
          <p class="first-loop"><Jump href="#orca-ui-first-loop">做第一個任務 →</Jump></p>
          <Jump href="#frontend">前端開發步驟 →</Jump>
          <span> · </span>
          <Jump href="#designer">設計師操作 →</Jump>
        </Tile>
      </div>

      <div id="git-worktree" class="scroll-mt-4 space-y-4">
        <h3 class="text-lead">先懂兩件事：Git 和工作樹</h3>
        <p>要讓 AI 改檔案才需要懂這段；只整理文件（路線 A）可以跳過。</p>
        <p>做法就像兩個人改一份報告：原稿先不動，影印兩份，各改一份；你看過滿意，才改回原稿。</p>
        <div class="duo md:flex md:items-center md:gap-12 md:[&>.flow-map]:w-1/2! md:[&>.flow-map]:shrink-0">
          <FlowMap label="原本的版本先不動，兩個 AI 各在自己的工作樹裡改，你看過才併回去" from="原本的版本|先不動" :items="['AI 一號|工作樹 A 改畫面','AI 二號|工作樹 B 改文件']" to="你|看過才併回去" by-you />
          <div>
            <Term name="Git">幫專案記下每一次修改的工具。看得到改了什麼，改壞了也能回到之前存下的版本。</Term>
            <Term name="工作樹（Worktree）">同一個專案，多開一個獨立的資料夾。每個 AI 在自己的資料夾裡改，不會互相蓋掉。</Term>
          </div>
        </div>
        <p class="label">接下來會碰到：</p>
        <div class="glossary grid gap-x-6 md:grid-cols-4">
          <Term name="分支（Branch）">這份工作自己的版本線，每個工作樹用一條。</Term>
          <Term name="修改對照（Diff）">改之前和改之後的差別。</Term>
          <Term name="存檔（Commit）">把這次的修改存成一個可以回去的版本。</Term>
          <Term name="合併（Merge）">把你看過的修改放回原本的版本。</Term>
        </div>
        <Callout><b>工作樹不是保護措施。</b>它只把檔案分開，擋不住 AI 碰到電腦裡的其他資料。<Jump href="#safety">看安全與權限 →</Jump></Callout>
        <Callout>兩個 AI 改到同一個地方，合併時會衝突，要由人決定留哪一個。所以同一份檔案不要同時交給兩個 AI。</Callout>
      </div>
      <div id="orca-ui-first-loop" class="scroll-mt-4 space-y-4">
        <h3 class="text-lead">第一個任務：請 AI 幫測試專案寫一段說明（15–20 分鐘）</h3>
        <ol class="list-decimal space-y-2 pl-6">
          <li><b>加入專案：</b>在左側邊欄按 <code>Add Repo</code>，選你的測試專案（別放機密或客戶資料）。</li>
          <li><b>開一個工作樹：</b>按專案名稱旁的 <code>+</code>，取名 <code>orca-ui-practice</code>。AI 會在這個資料夾裡改，原本的版本先不動。</li>
          <li><b>叫 AI 開始：</b>選 Claude Code 或 Codex，再選 Chat；權限選會先問你的那種（Manual／Ask）。貼上下面這段話，送出。
            <div class="role-prompt mt-2">
              <pre class="code">只在 README 新增一個小節，說明這個專案的用途。不要安裝套件、不要執行部署、不要修改其他檔案。</pre>
              <CopyPrompt />
            </div>
          </li>
          <li><b>看它做：</b>Chat 會列出它做了哪些步驟。離開後，可以從 Agents Feed（AI 的動態清單）點回來。</li>
          <li><b>檢查修改：</b>打開修改對照（Diff），確認只改了 README（專案的說明檔）。不滿意就在那一行留言，請它重改。</li>
          <li><b>決定要不要留：</b>滿意再存檔（Commit）。第一次不用上傳，也不用部署。</li>
        </ol>
        <Callout><b>怎樣算成功：</b>AI 只改了 README，而且你親自看過修改內容。AI 說完成不算完成。</Callout>
      </div>
      <Fold title="每一步的細節">
          <p>多數日常工作用桌面介面就夠；需要 Coordinator／Worker 任務生命週期、跨 Agent 派工或自動化時，再看<Jump href="#orchestration">「多 Agent 協作」章</Jump>的 CLI 與原生 Orchestration。</p>
          <ul>
            <li><b>準備專案：</b>用可丟棄的測試 Git Repo，確認 working tree clean，記下目前 branch。不要用正式專案或含客戶資料的資料夾。</li>
            <li><b>加入專案：</b>指定本機 Git checkout。Orca 讀取 Git 狀態，並以預設 branch 作為新 Worktree 的 base。</li>
            <li><b>起始版本：</b>起始 ref 通常是 <code>origin/dev</code> 或團隊指定基線（測試 Repo 選它的指定基線）。任務名稱要清楚；Orca 會建立真正的 Git Worktree 與 branch。</li>
            <li><b>Chat 或 CLI：</b>在 Workspace Launcher 選。Chat 適合閱讀對話、追蹤工具步驟與排隊追加指令；CLI 適合需要完整終端控制的情境。新舊工作階段不會因切換偏好而自動轉換介面。</li>
            <li><b>找回工作：</b>從 Sidebar 的 Agent 狀態、Agents Feed 或通知鈴鐺回到對應 Worktree。Agents Feed 可跨 Worktree 查看完成、阻塞問題、回覆摘要與新 Worktree 事件；選取事件會直接跳到對應工作區與 Pane。Activity Center 是待處理收件匣，不是即時執行看板。</li>
            <li><b>審查：</b>逐檔檢查變更；用 Annotate AI Diff 在行內留下具體修正要求，再送回 Agent。確認沒有新增依賴、設定檔或不預期檔案。</li>
            <li><b>交付：</b>執行 Repo 已有的 Markdown／基本測試（若有），確認測試與 Git 狀態後，再由 Orca Commit／Push 或回到既有 GitHub PR 流程。第一次練習不需要 Push、開 PR 或部署。</li>
            <li><b>清理：</b>未採用的實驗分支／Worktree，確認無未提交成果後才清理。</li>
          </ul>
          <Callout><b>三個介面位置先記住：</b>Sidebar 管專案與 Worktree；中央 Tabs／Panes 管 Chat、Terminal、Editor、Browser 與 Diff；Agents Feed／通知鈴鐺管跨工作區的待處理事件。</Callout>
          <Callout><b>完成標準：</b>建立了獨立 Worktree；Agent 只修改指定 README；你能從 Feed 找回工作；你親自檢查 Diff；Git working tree 的最終狀態符合預期。</Callout>
        </Fold>
      <Fold title="完整步驟與進階用法">
        <p class="note"><b>準備：</b>設定可能超過五分鐘。只整理會議紀錄，不一定需要 Orca。選你有權限的專案資料夾（Repo）。AI 助手要先裝好指令工具（CLI）並登入。</p>
        <p class="note"><b>路線 A：</b>把資料交給 AI，要它只讀、不改。要它分成已確認、推論、待確認，並附出處。拿到流程、情境、需求差異與驗收草稿。由 PO／業務／SA 核准，再決定要不要寫進規格。</p>
        <p class="note"><b>路線 B：</b>從團隊指定的整合分支開一個功能 Worktree，一個完整功能一個，畫面、假資料、互動與驗收放在一起。先讀相關 SPEC／OpenSpec，確認哪些可以改；啟動 AI 助手，需要時開 dev server 與 Browser 預覽。檢查畫面、手機版、Diff，跑 lint／test／build，人看過沒問題才 Commit、Push、開 PR。</p>
        <Card class="soft">
        
        <p>當你有多個獨立任務、長時間 Worker 或需要協調多個 Agent，才開始學 Orchestration、Heartbeat、Watchdog。</p>
        <div class="cta-row mt-3 flex flex-wrap gap-4"><Btn href="#orchestration">學多 Agent 協作 →</Btn><Btn href="#watchdog">學心跳與故障恢復 →</Btn></div>
      </Card>
        </Fold>
      </Chapter>


</template>
