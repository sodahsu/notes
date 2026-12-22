<script setup>
import SectionHeading from "../../../components/SectionHeading.vue";
</script>
<template>
<section id="quickstart" class="section">
    <div class="section-card">
      <div class="section-head">
        <div><SectionHeading number="02" eyebrow="START / 第一次開始" title="第一次開始" /><p class="chapter-subtitle">第一次使用：選擇需求整理或程式開發</p></div>
        <p>共通前提是 Orca 與你要使用的 Agent CLI／帳號已安裝並完成登入。第一次設定可能超過五分鐘，先完成一個小任務即可。</p>
      </div>

      <div class="grid three">
        <div class="card">
          <strong>① 下載並安裝 Orca</strong>
          <p>從官方下載對應 macOS、Windows 或 Linux 的版本。</p>
          <div class="cta-row"><a class="btn primary" href="https://orca.dev/download" target="_blank" rel="noopener noreferrer">官方下載 ↗</a></div>
        </div>
        <div class="card">
          <strong>② 準備你已使用的 Agent</strong>
          <p>例如 Claude Code、Codex。Orca 是工作環境，不是另一個模型；先完成 CLI 與帳號登入。</p>
        </div>
        <div class="card">
          <strong>③ 加入既有專案</strong>
          <p>選擇你有權限的 Git Repository。第一次先用測試專案或低風險任務，不要直接讓 Agent 修改正式環境。</p>
        </div>
      </div>

      <div class="grid two" style="margin-top:16px;">
        <div class="card accent">
          <p class="eyebrow">PATH A · PM / PO / SA</p>
          <h3>我先整理需求、流程或規格</h3>
          <p>如果需要讀取專案 Repo、既有規格、Mock 或 API 上下文，才在 Orca 開啟該專案與 Agent。純會議紀錄整理不一定需要 Orca。</p>
          <div class="steps" style="margin-top:12px;">
            <div class="step"><b>1</b><span>提供需求來源，要求 Agent 先唯讀調查。</span></div>
            <div class="step"><b>2</b><span>請它區分已確認、推論、待確認，列出來源證據。</span></div>
            <div class="step"><b>3</b><span>取得流程、Scenario、需求差異與驗收草稿。</span></div>
            <div class="step"><b>4</b><span>由 PO／業務／SA 核准規則，再決定是否寫入 Change／Spec。</span></div>
          </div>
          <div class="callout"><b>這條路徑不需要 Worktree。</b> 只有要修改 Repo、規格檔或程式碼時，才進入 Git 工作區流程。</div>
          <a class="role-jump" href="#role-pm">PM 計畫 Prompt →</a>
          <span> · </span>
          <a class="role-jump" href="#role-sa">SA 規格 Prompt →</a>
        </div>

        <div class="card">
          <p class="eyebrow">PATH B · UX / FRONTEND / ENGINEERING</p>
          <h3>我要修改畫面或開發功能</h3>
          <p>這條路徑會碰到 Git，因此先隔離工作目錄，再讓 Agent 修改。</p>
          <div class="steps" style="margin-top:12px;">
            <div class="step"><b>1</b><span>從正確的整合分支建立一個功能 Worktree。</span></div>
            <div class="step"><b>2</b><span>先讀相關 SPEC／OpenSpec，確認允許修改的範圍。</span></div>
            <div class="step"><b>3</b><span>啟動 Agent 與必要的 dev server／Browser。</span></div>
            <div class="step"><b>4</b><span>檢查畫面、RWD、Diff、lint／test／build。</span></div>
            <div class="step"><b>5</b><span>人工 Review 後再 Commit、Push、開 PR。</span></div>
          </div>
          <div class="callout"><b>一個完整功能一張工作桌。</b> UI、Mock、互動與驗收通常留在同一個 Worktree。</div>
          <p class="first-loop"><a class="role-jump" href="#orca-ui-first-loop">先用介面完成一輪（實作步驟）→</a></p>
          <a class="role-jump" href="#frontend">前端開發 SOP →</a>
          <span> · </span>
          <a class="role-jump" href="#designer">設計師操作 →</a>
        </div>
      </div>

      <details class="lab-accordion">
        <summary>什麼時候才需要進階？</summary>
        <div class="detail-body">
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
