<script setup>
import Callout from "../../../components/Callout.vue";
import SectionHeading from "../../../components/SectionHeading.vue";
</script>
<template>
<div class="guide-intro hero">


    <div class="grid three" style="margin-top:22px;">
      <div class="card accent"><strong>把需求變清楚</strong><p>從會議紀錄、訪談或既有系統，整理出流程、角色、待確認問題與驗收條件。</p></div>
      <div class="card"><strong>把畫面做出來</strong><p>在 Orca 的瀏覽器（Browser）指出畫面問題，請 AI 代理（Agent）修改，再檢查桌機、手機及程式差異（Diff）。</p></div>
      <div class="card"><strong>讓 AI 工作可管理</strong><p>用 Git Worktree 分開各功能的工作目錄，透過 Orchestration 分派任務，再檢查工作狀態、心跳與驗收證據。</p></div>
    </div>

    <h2 style="margin-block:24px 12px;font-size:inherit;font-weight:inherit;text-wrap:wrap;">你現在最想完成哪件事？</h2>
    <div class="grid four">
      <a class="card entry role-jump" href="#role-pm"><strong>我是 PM／SA</strong><small>整理需求、服務流程、規格與待決策事項。</small></a>
      <a class="card entry role-jump" href="#role-ux"><strong>我是設計師</strong><small>檢查原型、改善互動、RWD 與無障礙。</small></a>
      <a class="card entry role-jump" href="#role-frontend"><strong>我是工程師</strong><small>開功能 Worktree、實作、測試與 Review。</small></a>
      <a class="card entry" href="#watchdog"><strong>我是團隊主管</strong><small>監督多個 Agent，及早發現卡住與失聯。</small></a>
    </div>
    <div class="cta-row">
      <a class="btn primary" href="#journey">先看 Orca 能完成什麼 →</a>
      <a class="btn" href="#quickstart">直接開始第一個任務 →</a>
      <a class="btn" href="#problems">我遇到問題，需要排查 →</a>
    </div>
    <Callout class="callout"><b>先說清楚：</b>Orca 是 AI coding-agent 開發環境，不是模型、Jira 或 no-code 工具。若只是一般文字整理，普通 AI 聊天可能更簡單；當工作需要讀取 Repo、規格、原型、程式、Browser 或多 Agent 協作時，Orca 才更有價值。</Callout>
  </div>

<nav class="chapter-toc section-card" aria-label="本頁目錄">
    <p class="chapter-toc-title" aria-hidden="true">本頁目錄</p>
    <details class="lab-accordion">
      <summary>本頁目錄</summary>
      <div class="chapter-toc-groups">
        <div class="chapter-toc-group">
          <p>入門</p>
          <ul>
            <li><a href="#why">Orca 能幫什麼</a></li>
            <li><a href="#journey">看一個任務如何完成</a></li>
            <li><a href="#crossroles">依職能找用法</a></li>
            <li><a href="#teamwork">從需求到交付</a></li>
            <li><a href="#quickstart">第一次開始</a></li>
          </ul>
        </div>
        <div class="chapter-toc-group">
          <p>每天怎麼用</p>
          <ul>
            <li><a href="#planning">計畫與規格</a></li>
            <li><a href="#openspec">OpenSpec 同步</a></li>
            <li><a href="#designer">設計師工作法</a></li>
            <li><a href="#frontend">前端工程流程</a></li>
            <li><a href="#orchestration">多 Agent 協作</a></li>
            <li><a href="#safety">安全與權限</a></li>
            <li><a href="#mobile">手機與裝置測試</a></li>
          </ul>
        </div>
        <div class="chapter-toc-group">
          <p>遇到問題查這裡</p>
          <ul>
            <li><a href="#problems">常見痛點</a></li>
            <li><a href="#watchdog">心跳與故障處理</a></li>
            <li><a href="#reference">名詞與指令速查</a></li>
          </ul>
        </div>
      </div>
    </details>
  </nav>


</template>
