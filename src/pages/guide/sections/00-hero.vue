<script setup>
import Callout from "../../../components/Callout.vue";
import SectionHeading from "../../../components/SectionHeading.vue";
</script>
<template>
<div class="guide-intro hero">


    <div class="cta-row">
      <a class="btn primary" href="#quickstart">從第一個任務開始 →</a>
      <a class="btn" href="#crossroles">依職能找用法 →</a>
      <a class="btn" href="#journey">看一個任務如何完成 →</a>
      <a class="btn" href="#problems">我遇到問題，需要排查 →</a>
    </div>
    <Callout class="callout"><b>先說清楚：</b>Orca 是 AI coding-agent 開發環境，不是模型、Jira 或 no-code 工具。若只是一般文字整理，普通 AI 聊天可能更簡單；當工作需要讀取 Repo、規格、原型、程式、Browser 或多 Agent 協作時，Orca 才更有價值。</Callout>
  </div>

<nav class="chapter-toc section-card" id="chapter-toc" aria-label="本頁目錄">
    <details class="lab-accordion" open>
      <summary>本頁目錄</summary>
      <div class="chapter-toc-groups">
        <div class="chapter-toc-group">
          <p>入門</p>
          <ul>
            <li><a href="#why">Orca 能幫什麼</a></li>
            <li><a href="#quickstart">第一次開始</a></li>
            <li><a href="#journey">看一個任務如何完成</a></li>
            <li><a href="#crossroles">依職能找用法</a></li>
          </ul>
        </div>
        <div class="chapter-toc-group">
          <p>每天怎麼用</p>
          <ul>
            <li><a href="#planning">計畫與規格</a></li>
            <li><a href="#openspec">OpenSpec 同步</a></li>
            <li><a href="#designer">設計師工作法</a></li>
            <li><a href="#frontend">前端工程流程</a></li>
            <li><a href="#mobile">手機與裝置測試</a></li>
          </ul>
        </div>
        <div class="chapter-toc-group">
          <p>團隊協作</p>
          <ul>
            <li><a href="#teamwork">從需求到交付</a></li>
            <li><a href="#orchestration">多 Agent 協作</a></li>
            <li><a href="#safety">安全與權限</a></li>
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
