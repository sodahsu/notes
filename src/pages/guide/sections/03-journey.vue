<script setup>
import SectionHeading from "../../../components/SectionHeading.vue";
import Tutorial from "../Tutorial.vue";
import tutorials from "../tutorials.json";
const tutorialDataScript = `<script type="application/json" id="tutorialData">${JSON.stringify(tutorials).replaceAll("<", "\\u003c")}</scr` + `ipt>`;
</script>
<template>
<section id="journey" class="section">
    <div class="section-card">
      <div class="section-head">
        <div><SectionHeading number="03" eyebrow="SEE THE RESULT / 看實際案例" title="看一個任務如何完成" /><p class="chapter-subtitle">從需求、畫面到程式：三個實際工作案例</p></div>
      </div>

      <div class="grid three">
        <article class="card accent">
          <p class="eyebrow">PM / SA · 需求與規格</p>
          <h3>把一堆需求討論，整理成可以開發的工作</h3>
          <div class="callout"><b>成果：</b>可審查的需求與規格草稿，不是 AI 自動核准的業務規則。</div>
          <a class="role-jump" href="#role-sa">看 SA 實際 Prompt →</a>
        </article>

        <article class="card">
          <p class="eyebrow">UX / DESIGN · 畫面與互動</p>
          <h3>把「這個畫面不順」變成可定位、可修改的問題</h3>
          <div class="callout"><b>成果：</b>可操作的介面修改與可檢查的變更紀錄。</div>
          <a class="role-jump" href="#role-ux">看設計師實際 Prompt →</a>
        </article>

        <article class="card">
          <p class="eyebrow">ENGINEERING · 開發與協作</p>
          <h3>讓多個功能並行開發，仍然知道誰在做、如何驗收</h3>
          <div class="callout"><b>成果：</b>隔離的功能變更、測試證據與可追蹤交付。</div>
          <a class="role-jump" href="#orchestration">看多 Agent 協作方式 →</a>
        </article>
      </div>

<div v-html="tutorialDataScript"></div>

      <details class="lab-accordion" id="tutorial-practice">
        <summary>案例步驟、互動實作與四階路線</summary>
        <div class="grid three case-steps">
          <div class="card">
            <p class="eyebrow">PM / SA · 需求與規格</p>
            <div class="steps">
            <div class="step"><b>1</b><span>提供會議紀錄、現有流程、Repo／規格等可用來源。</span></div>
            <div class="step"><b>2</b><span>Agent 唯讀整理角色、流程、狀態、例外與未知事項。</span></div>
            <div class="step"><b>3</b><span>產出流程草稿、Scenario、需求差異與決策清單。</span></div>
          </div>
            <p class="note">適合：需求反覆、SA 原型不一致、前後端對流程理解不同。</p>
          </div>
          <div class="card">
            <p class="eyebrow">UX / DESIGN · 畫面與互動</p>
            <div class="steps">
            <div class="step"><b>1</b><span>在 Orca Browser 開啟正在開發的頁面。</span></div>
            <div class="step"><b>2</b><span>用 Design Mode 點選元件，描述預期互動與畫面。</span></div>
            <div class="step"><b>3</b><span>Agent 修改後，檢查 Diff、桌機與手機狀態。</span></div>
          </div>
            <p class="note">適合：AI 產生的 HTML 雛形品質不一、畫面需要快速迭代。</p>
          </div>
          <div class="card">
            <p class="eyebrow">ENGINEERING · 開發與協作</p>
            <div class="steps">
            <div class="step"><b>1</b><span>每個可獨立驗收的功能建立自己的 Worktree。</span></div>
            <div class="step"><b>2</b><span>Coordinator 分派 Task，Worker 回報進度與阻塞。</span></div>
            <div class="step"><b>3</b><span>檢查 Heartbeat、Diff、測試與 PR，再決定整合。</span></div>
          </div>
            <p class="note">適合：多個 Agent 同時開發、任務容易互相踩檔或需要長時間執行。</p>
          </div>
        </div>
        <div class="detail-body">
        <p>先看你熟悉的工作，再理解背後用了哪些 Orca 功能。每個案例都標出 Agent 能做的事，以及仍需由人決定的部分。</p>
        <Tutorial />
        <h3 style="margin-block:24px 12px;">依你的熟悉程度，逐步學習</h3>
        <div class="grid four">
        <a class="card entry" href="#quickstart"><strong><span class="badge">LEVEL 1</span> 先完成一件事</strong><p>一個 Agent、一個任務。先學會開始、看成果與驗收。</p></a>
        <a class="card entry" href="#designer"><strong><span class="badge">LEVEL 2</span> 日常工作流</strong><p>Browser、Design Mode、Worktree、Diff 與測試。</p></a>
        <a class="card entry" href="#orchestration"><strong><span class="badge">LEVEL 3</span> 多 Agent 協作</strong><p>Coordinator、Worker、Task、Heartbeat 與訊息處理。</p></a>
        <a class="card entry" href="#watchdog"><strong><span class="badge">LEVEL 4</span> 團隊治理</strong><p>Watchdog、Recovery、資安權限、規格同步與交付 Gate。</p></a>
      </div>
        <p class="note">不需要從 Level 1 一路讀到 Level 4。依工作需求進入即可；只有在多任務、長時間或多人協作時，才需要進階監督能力。</p>
        </div>
      </details>
      <p class="chapter-back"><a href="#chapter-toc">回本頁目錄</a></p>
    </div>
  </section>


</template>
