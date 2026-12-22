<script setup>
import SectionHeading from "../../../components/SectionHeading.vue";
</script>
<template>
<section id="teamwork" class="section">
    <div class="section-card">
      <div class="section-head">
        <div><SectionHeading number="10" eyebrow="從需求到交付" title="從需求到交付" /><p class="chapter-subtitle">每一棒都有負責人、交付物與驗收證據</p></div>
        <p>導入 AI，不是每個人各開各的聊天視窗。需求、規格、程式、測試與上線要能一路追查。Orca 幫忙串起任務；進度和業務核准仍以公司原本的系統為準。</p>
      </div>
      <div class="sop" aria-label="專案端到端交付流程">
        <span class="node">需求登記</span><span class="arrow">→</span>
        <span class="node spec">SA／PO 核准</span><span class="arrow">→</span>
        <span class="node">設計／製作</span><span class="arrow">→</span>
        <span class="node">測試／資安</span><span class="arrow">→</span>
        <span class="node">送審／上線</span><span class="arrow">→</span>
        <span class="node">監控／維運</span>
      </div>
      <div class="callout"><b>AI 不能代簽核准。</b>價值、範圍、業務規則與接受條件，由 PO／業務確認。</div>
      <details class="lab-accordion">
        <summary>各階段誰負責、誰批准</summary>
        <h3 style="margin-block:18px 12px;">責任矩陣｜誰執行、誰批准、看什麼證據？</h3>
      <div class="table-scroll">
        <div class="lab-table" role="region" tabindex="0" aria-label="表格，可水平捲動"><span class="table-scroll-hint" aria-hidden="true">← 左右滑動查看表格 →</span><table class="workflow-table">
          <thead><tr><th scope="col">階段</th><th scope="col">主要執行</th><th scope="col">人工決策／核准</th><th scope="col">必要證據與規格同步</th></tr></thead>
          <tbody>
            <tr><td data-label="階段">需求／變更</td><td data-label="主要執行">PM、PO</td><td data-label="人工決策／核准">PO／業主</td><td data-label="必要證據與規格同步">範圍、決策、Issue、待確認規則；新增需求先進 Change 草稿</td></tr>
            <tr><td data-label="階段">流程／契約</td><td data-label="主要執行">SA、UX/UI、後端</td><td data-label="人工決策／核准">SA／業務權責</td><td data-label="必要證據與規格同步">流程、角色、狀態、Scenario、OpenAPI 與 Mock 差異；確認意圖再更新規格</td></tr>
            <tr><td data-label="階段">設計／實作</td><td data-label="主要執行">前端設計、前後端工程</td><td data-label="人工決策／核准">技術與設計負責人</td><td data-label="必要證據與規格同步">功能 Worktree、Diff、元件／契約檢查、測試；需求改動時連同 Change 同步</td></tr>
            <tr><td data-label="階段">品質／風險</td><td data-label="主要執行">QA、資安</td><td data-label="人工決策／核准">QA／資安／業務</td><td data-label="必要證據與規格同步">Scenario、測試矩陣、缺陷與風險複驗；未執行項目標 NOT_RUN／BLOCKED</td></tr>
            <tr><td data-label="階段">上線／維運</td><td data-label="主要執行">DevOps、客服／系統管理</td><td data-label="人工決策／核准">有權責的上線主管</td><td data-label="必要證據與規格同步">PR、核准、部署、回復方案、監控、交接；已驗證現況才成為現行 Spec</td></tr>
          </tbody>
        </table></div>
      </div>
      </details>
      <div>
        <div class="card">
          <strong>AI 顯示完成，不等於工作已驗收。</strong>
        </div>
      </div>
      <h3 style="margin-block:20px 12px;">進階功能：何時使用？</h3>
      <div class="grid two">
        <div class="card"><strong>固定做法與外接工具（Skills、MCP）</strong><p>把公司重複的規格、品牌、資安檢查固定下來。先查來源和權限，避免讀到別專案不該看的資料。</p></div>
        <div class="card"><strong>定時執行與遠端連線（Automations、SSH）</strong><p>需要時才開。先確認何時執行、在哪台電腦、誰授權、會不會改到正在使用的系統。</p></div>
      </div>
      <details class="lab-accordion">
        <summary>PM 實務、狀態說明與官方參考</summary>
        <div class="detail-body">
        <div class="card">
          <strong>狀態不能混為一談</strong>
          <p><b>Issue／Projects 狀態：</b>代表工作是否完成與誰負責。<br><b>Worktree／PR／CI：</b>代表程式版本、審查與測試證據。<br>
          <b>Agent Dashboard（若你的版本有）的 Working／Done／Needs You：</b>代表代理的執行或等待狀態，<b>不等於 PM 驗收或正式交付完成</b>。</p>
        </div>
        <div class="callout"><b>版本與連線注意：</b>此流程是整合工作法，不代表所有提供者在你的 Orca 都已登入或已取得寫入權限。官方參考：<a href="https://orca.dev/docs/review/github" target="_blank" rel="noopener noreferrer">GitHub Tasks／PR／Actions</a>、<a href="https://orca.dev/docs/review/jira" target="_blank" rel="noopener noreferrer">Jira</a>、<a href="https://orca.dev/docs/model/worktrees" target="_blank" rel="noopener noreferrer">Worktree 與 Issue 關聯</a>。</div>
        <div class="card accent">
          <strong>PM 實務：從 Issue 走到可驗收交付</strong>
          <p>1. 在公司既有 GitHub Projects／GitHub Issues、GitLab、Linear 或 Jira 建立工作項目。<br>
          2. 由 SA 附上可驗收 Scenario、已批准決策與待確認事項。<br>
          3. 在實際連接任務來源的 Orca 中，將 Issue 關聯到正確 Repo 的功能 Worktree。<br>
          4. 追蹤 PR、CI、驗收、風險及上線 Gate；由 PM 關閉已完成的交付項目。</p>
        </div>
        <div class="card"><strong>Agent Dashboard／Checkpoint</strong><p>適合監督多個 Agent、紀錄已完成／未完成／卡住項目；仍須以 Issue、Git 與驗收證據作為實際交付依據。</p></div>
        </div>
      </details>
      <div class="callout"><b>注意：</b>這是建議做法。不代表你的 Orca 已登入這些服務，或有寫入權限。</div>
      <p class="chapter-back"><a href="#chapter-toc">回本頁目錄</a></p>
    </div>
  </section>


</template>
