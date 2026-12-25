<script setup>
import Btn from "../Btn.vue";
import Callout from "../Callout.vue";
import Card from "../Card.vue";
import CopyPrompt from "../CopyPrompt.vue";
import Fold from "../Fold.vue";
import Jump from "../Jump.vue";
import Tile from "../Tile.vue";
import FlowMap from "../../../components/FlowMap.vue";
import Term from "../Term.vue";
import Glyph from "../art/Glyph.vue";
import DiffCheck from "../art/DiffCheck.vue";
import Container from "../../../components/ui/Container.vue";
</script>
<template>
<section id="quickstart" class="section chapter-open py-6 md:py-10">
  <Container class="[:where(&>*+*)]:mt-4 md:[:where(&>*+*)]:mt-6">
      <h2 class="text-title font-bold">第一次開始</h2>
      <p>只整理文件、不改檔案？不用開工作樹，直接用 <Jump href="#role-pm">PM 提示詞 →</Jump>、<Jump href="#role-sa">SA 提示詞 →</Jump></p>

      <ol class="big-steps grid gap-6 bg-ink p-5 text-white md:grid-cols-3 md:p-10 [&_.lab-icon]:stroke-white!">
        <Tile as="li" icon="screen" plain>
          <template #before><span class="number mb-3 block text-title/none font-bold text-accent" aria-hidden="true">1</span></template>
          <strong class="block text-lead">下載 Orca</strong>
          <div class="cta-row mt-3 flex flex-wrap gap-4"><Btn href="https://orca.dev/download" target="_blank" rel="noopener noreferrer" inverted>官方下載 ↗</Btn></div>
        </Tile>
        <Tile as="li" icon="chat" plain>
          <template #before><span class="number mb-3 block text-title/none font-bold text-accent" aria-hidden="true">2</span></template>
          <strong class="block text-lead">裝好並登入 Claude Code 或 Codex</strong>
          <div class="cta-row mt-3 flex flex-wrap gap-4"><Btn href="https://code.claude.com/docs/zh-TW/quickstart" target="_blank" rel="noopener noreferrer" inverted>Claude Code ↗</Btn><Btn href="https://learn.chatgpt.com/docs/codex/cli" target="_blank" rel="noopener noreferrer" inverted>Codex ↗</Btn></div>
          <p class="mt-3">Claude Code 要付費方案或 API 帳號；Codex 用 ChatGPT 帳號登入。</p>
        </Tile>
        <Tile as="li" icon="folder" plain>
          <template #before><span class="number mb-3 block text-title/none font-bold text-accent" aria-hidden="true">3</span></template>
          <strong class="block break-keep text-lead">準備一個弄壞也沒關係的<wbr>測試專案</strong>
          <p class="mt-3">沒有就請工程師給一個用 Git 管理的，並確認電腦裝了 Git。</p>
        </Tile>
      </ol>

      <div id="git-worktree" class="scroll-mt-4 space-y-4 pt-6 md:pt-4 lg:pt-8">
        <h3 class="text-lead">先懂兩個詞：Git 和工作樹</h3>
        <div class="duo max-md:[&>.flow-map]:my-2! md:flex md:items-center md:gap-12 md:[&>.flow-map]:w-1/2! md:[&>.flow-map]:shrink-0">
          <FlowMap label="原本的版本先不動，兩個 AI 各在自己的工作樹裡改，你看過才併回去" from="原本的版本|先不動" :items="['AI 一號|工作樹 A 改畫面','AI 二號|工作樹 B 改文件']" to="你|看過才併回去" by-you roomy />
          <div>
            <Term name="Git" class="max-lg:py-2!">把版本存下來（Commit），改壞了能回到存過的那一版。沒存的可能救不回。</Term>
            <Term name="工作樹（Worktree）" class="max-lg:py-2!">每個 AI 一個獨立資料夾，各改各的。同一份檔案不要交給兩個 AI，合併時會衝突。</Term>
          </div>
        </div>
        <Callout>工作樹擋不住 AI 碰到電腦裡的其他資料。<Jump href="#safety">看安全與權限 →</Jump></Callout>
      </div>

      <div id="orca-ui-first-loop" class="scroll-mt-4 space-y-4 pt-6 md:pt-4 lg:pt-8">
        <h3 class="text-lead">第一個任務：請 AI 幫專案寫一段說明（15–20 分鐘）</h3>
        <div class="space-y-3 lg:grid lg:grid-cols-2 lg:items-start lg:gap-x-8 lg:space-y-0">
          <ol class="list-decimal space-y-3 pl-6">
            <li>按 <code>Add Repo</code>，選測試專案。裡面不能有密碼、金鑰、個資、客戶資料，也不能是正在使用的系統。</li>
            <li>按專案名稱旁的 <code>+</code>，開一個工作樹，取名 <code>orca-ui-practice</code>。</li>
            <li>選 Claude Code 或 Codex，再選 Chat。權限選 Manual 或 Ask（會先問你）。貼上這段話，送出。
              <div class="role-prompt mt-2">
                <pre class="code">只在 README 新增一個小節，說明這個專案的用途。不要安裝套件、不要執行部署、不要修改其他檔案。</pre>
                <CopyPrompt />
              </div>
            </li>
          </ol>
          <div class="space-y-4">
            <ol start="4" class="list-decimal space-y-3 pl-6">
            <li><div class="md:max-lg:flex md:max-lg:items-center md:max-lg:gap-4"><p>做完後打開修改對照（Diff），照圖檢查（README 是專案說明檔）。改到別的檔案就不要存，請它還原。</p><DiffCheck class="mt-3 md:max-lg:mt-0 md:max-lg:shrink-0" /></div></li>
            <li>滿意再存檔（Commit）。修改還只在這個工作樹裡，原本的資料夾看不到，這是正常的。</li>
            </ol>
            <Callout>AI 說完成不算，你看過才算。部署、刪除、付款、對外寄送，都要由人核准。</Callout>
          </div>
        </div>
      </div>

      <Fold title="每一步的細節與進階用法" bare>
        <div class="space-y-4">
          <div class="space-y-4 md:grid md:grid-cols-2 md:items-start md:gap-x-8 md:space-y-0 lg:grid-cols-3">
          <div class="space-y-4">
          <h3>準備</h3>
          <ul>
            <li>Orca 有 Mac、Windows、Linux 版。第一次設定可能超過五分鐘。</li>
            <li>只整理會議紀錄，不一定需要 Orca。</li>
            <li>用可丟棄的測試 Git Repo（專案資料夾），要是你有權限的。先確認 working tree clean，記下目前 branch。</li>
            <li>
              <p>加入專案時指定本機 Git checkout。Orca 讀 Git 狀態，用預設 branch 當新 Worktree 的 base。</p>
              <p>起始 ref 通常是 <code>origin/dev</code> 或團隊指定的基線（測試 Repo 選它的指定基線）。</p>
              <p>任務名稱取清楚。Orca 會建立真正的 Git Worktree 與 branch。</p>
            </li>
          </ul>

          </div>
          <div class="space-y-4">
          <h3>做的時候</h3>
          <ul>
            <li>
              <p>在 Workspace Launcher 選 Chat 或 CLI。</p>
              <p>Chat 適合讀對話、追蹤工具步驟、排隊追加指令。CLI 適合需要完整終端控制的情境。</p>
              <p>切換偏好不會轉換既有的工作階段。</p>
            </li>
            <li>
              <p>找回工作：從 Sidebar 的 Agent 狀態、Agents Feed 或通知鈴鐺回到那個 Worktree。</p>
              <p>Activity Center（Experimental）是待處理收件匣，不是即時執行看板。</p>
            </li>
            <li>
              <p>審查：逐檔看變更，確認沒有多出依賴、設定檔或不預期的檔案。</p>
              <p>不滿意可以在那一行留言（Annotate AI Diff），寫清楚要改什麼，送回 Agent 重改。</p>
            </li>
          </ul>

          </div>
          <div class="space-y-4 md:col-span-2 lg:col-span-1">
          <h3>做完之後</h3>
          <ul>
            <li>
              <p>交付：跑 Repo 已有的 Markdown／基本測試（若有），確認測試與 Git 狀態，再用 Orca Commit／Push，或走原本的 GitHub PR 流程。</p>
              <p>第一次練習不需要 Push、開 PR 或部署。</p>
            </li>
            <li>放回原本的版本叫合併（Merge），第一次不用做。兩個工作樹改到同一個地方，合併時會衝突，要由人決定留哪一個。</li>
            <li>清理：沒採用的實驗分支／Worktree，確認無未提交成果後才清理。</li>
            <li>
              <p>畫面對不上或按了沒反應：先停，不要重複建立，也不要刪除。</p>
              <p>看 Sidebar 有沒有那個工作樹，沒存檔的修改先留著。</p>
              <p>還是找不到，請工程師用 <code>git worktree list</code> 和 <code>git status</code> 查實際狀態。</p>
            </li>
          </ul>

          </div>
          </div>

          <div class="grid gap-4 md:grid-cols-2 md:gap-8">
            <Card>
              <Glyph name="read" class="w-20 max-md:float-right md:w-28" />
              <p class="note">只整理文件：</p>
              <ol class="steps">
                <li>把資料交給 AI，要它只讀、不改。</li>
                <li>要它分成已確認、推論、待確認，並附出處。</li>
                <li>拿到流程、情境、需求差異與驗收草稿。</li>
                <li>由 PO／業務／SA 核准，再決定要不要寫進規格。</li>
              </ol>
            </Card>
            <Card>
              <Glyph name="build" class="w-20 max-md:float-right md:w-28" />
              <p class="note">改畫面或程式：</p>
              <ol class="steps">
                <li>從團隊指定的整合分支開一個功能 Worktree。一個完整功能一個，畫面、假資料、互動與驗收放一起。</li>
                <li>先讀相關 SPEC／OpenSpec，確認哪些可以改。</li>
                <li>啟動 AI 助手，需要時開 dev server 與 Browser 預覽。</li>
                <li>檢查畫面、手機版、Diff，跑 lint／test／build。</li>
                <li>人看過沒問題才 Commit、Push、開 PR。</li>
              </ol>
            </Card>
          </div>

          <div class="space-y-4 md:grid md:grid-cols-2 md:items-start md:gap-x-8 md:space-y-0 md:[&>.callout]:mt-0">
          <Callout>
            <p>三個介面位置先記住：</p>
            <ul>
              <li>Sidebar 管專案與 Worktree。</li>
              <li>中央 Tabs／Panes 管 Chat、Terminal、Editor、Browser 與 Diff。</li>
              <li>Agents Feed／通知鈴鐺管跨工作區的待處理事件。</li>
            </ul>
          </Callout>
          <Callout>
            <p>第一個任務的完成標準：</p>
            <ul>
              <li>建立了獨立 Worktree。</li>
              <li>Agent 只改了指定的 README。</li>
              <li>你能從 Feed 找回工作。</li>
              <li>你親自看過 Diff。</li>
              <li>Git working tree 的最後狀態符合預期。</li>
            </ul>
          </Callout>
          </div>
          <p class="mb-3!">日常工作多半用桌面介面就夠。要 Coordinator／Worker 任務、跨 Agent 派工或自動化，再學多 Agent 協作章的 CLI 與原生 Orchestration。</p>
          <div class="cta-row mt-3 flex flex-wrap gap-4"><Btn href="#orchestration">學多 Agent 協作 →</Btn><Btn href="#watchdog">學心跳與故障恢復 →</Btn></div>
        </div>
      </Fold>
  </Container>
</section>
</template>
