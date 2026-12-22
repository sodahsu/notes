<script setup>
import SectionHeading from "../../../components/SectionHeading.vue";
</script>
<template>
<section id="quickstart" class="section">
    <div class="section-card">
      <div class="section-head">
        <div><SectionHeading number="02" eyebrow="第一次開始" title="第一次開始" /><p class="chapter-subtitle">第一次使用：選擇需求整理或程式開發</p></div>
        <p>先做完一件小事就好。設定可能超過五分鐘。</p>
      </div>

      <div class="grid three">
        <div class="card">
          <strong>① 下載並安裝 Orca</strong>
          <p>到官方網站下載。有 Mac、Windows、Linux 版。</p>
          <div class="cta-row"><a class="btn primary" href="https://orca.dev/download" target="_blank" rel="noopener noreferrer">官方下載 ↗</a></div>
        </div>
        <div class="card">
          <strong>② 準備你的 AI 助手</strong>
          <p>例如 Claude Code、Codex。先裝好指令工具（CLI）並登入。</p>
        </div>
        <div class="card">
          <strong>③ 打開一個專案</strong>
          <p>選你有權限的專案資料夾（Repo）。先用測試專案或低風險的事。不要讓 AI 直接改正在使用的系統。</p>
        </div>
      </div>

      <div class="grid two" style="margin-top:16px;">
        <div class="card accent">
          <p class="eyebrow">路線 A · PM／PO／SA</p>
          <h3>我只要整理文件</h3>
          <p>只整理會議紀錄，不一定需要 Orca。要 AI 讀專案資料時，才打開專案和 AI 助手。例如舊規格、模擬畫面（Mock）、介接資料（API）。</p>
          <div class="steps" style="margin-top:12px;">
            <div class="step"><b>1</b><span>把資料交給 AI，要它只讀、不改。</span></div>
            <div class="step"><b>2</b><span>要它分成已確認、推論、待確認，並附出處。</span></div>
            <div class="step"><b>3</b><span>拿到流程、情境、需求差異與驗收草稿。</span></div>
            <div class="step"><b>4</b><span>由 PO／業務／SA 核准，再決定要不要寫進規格。</span></div>
          </div>
          <div class="callout"><b>這條路徑不需要獨立工作資料夾（Worktree）。</b> 要改專案檔案、規格或程式時，才需要。</div>
          <a class="role-jump" href="#role-pm">PM 計畫提示詞 →</a>
          <span> · </span>
          <a class="role-jump" href="#role-sa">SA 規格提示詞 →</a>
        </div>

        <div class="card">
          <p class="eyebrow">路線 B · 設計與開發</p>
          <h3>我要改畫面或程式</h3>
          <div class="steps" style="margin-top:12px;">
            <div class="step"><b>1</b><span>從團隊指定的版本，開一個獨立工作資料夾（Worktree）。</span></div>
            <div class="step"><b>2</b><span>先讀規格（OpenSpec），確認哪些可以改。</span></div>
            <div class="step"><b>3</b><span>啟動 AI 助手，需要時打開預覽畫面。</span></div>
            <div class="step"><b>4</b><span>看畫面、手機版和修改前後對照（Diff），再跑測試。</span></div>
            <div class="step"><b>5</b><span>人看過沒問題，才存檔、上傳、送審。</span></div>
          </div>
          <div class="callout"><b>一個完整功能，一個工作資料夾。</b> 畫面、假資料、互動與驗收放在一起。</div>
          <p class="first-loop"><a class="role-jump" href="#orca-ui-first-loop">先用介面完成一輪（實作步驟）→</a></p>
          <a class="role-jump" href="#frontend">前端開發步驟 →</a>
          <span> · </span>
          <a class="role-jump" href="#designer">設計師操作 →</a>
        </div>
      </div>

      <details class="lab-accordion">
        <summary>什麼時候才需要進階？</summary>
        <div class="detail-body">
        <p class="note"><b>路線 B 工程細節：</b>從正確的整合分支建立一個功能 Worktree。先讀相關 SPEC／OpenSpec，確認允許修改的範圍。啟動 Agent 與必要的 dev server／Browser。檢查畫面、RWD、Diff、lint／test／build。人工 Review 後再 Commit、Push、開 PR。</p>
        <div class="card soft" style="margin-top:14px;">
        
        <p>當你有多個獨立任務、長時間 Worker 或需要協調多個 Agent，才開始學 Orchestration、Heartbeat、Watchdog。不要為了使用 Orca 而刻意把簡單工作複雜化。</p>
        <div class="cta-row"><a class="btn" href="#orchestration">學多 Agent 協作 →</a><a class="btn" href="#watchdog">學心跳與故障恢復 →</a></div>
      </div>
        </div>
      </details>
      <p class="chapter-back"><a href="#chapter-toc">回本頁目錄</a></p>
    </div>
  </section>


</template>
