<script setup>
import SectionHeading from "../../../components/SectionHeading.vue";
</script>
<template>
<section id="designer" class="section">
    <div class="section-card">
      <div class="section-head">
        <div><SectionHeading number="07" eyebrow="DESIGN / 設計師實作" title="設計師工作法" /><p class="chapter-subtitle">不用先變工程師，先學會「指、看、改、驗」</p></div>
      </div>

      <div class="roles">
        <div class="role">
          <h3>設計師看這條</h3>
          <ol>
            <li>開功能 Worktree。</li>
            <li>讓 AI 先看懂現有畫面與 OpenSpec。</li>
            <li>Browser 打開 localhost。</li>
            <li>Design Mode 直接點要改的元件。</li>
            <li>看畫面是否符合需求。</li>
            <li>Diff Review：確認 AI 沒順手亂改。</li>
            <li>手機尺寸再驗一次。</li>
          </ol>
        </div>
      </div>

      <div class="callout"><b>設計師的工作不是「相信 AI」。</b> 你的價值是定義需求、看畫面、找出不對的地方、決定哪些修改可以收。</div>
      <div class="cta-row"><a class="btn" href="#mobile">手機與裝置測試指南 →</a></div>
      <details class="lab-accordion">
        <summary>設計師最常用的 4 個功能</summary>
        <div class="detail-body">
        <p>設計師最有感的是 Browser、Design Mode、Diff Review、手機 QA。你負責判斷結果，AI 負責動程式。</p>
        <div class="role">
          
          <ol>
            <li><b>Worktree：</b>功能不要互相踩。</li>
            <li><b>Design Mode：</b>看到哪裡怪，就點哪裡。</li>
            <li><b>Diff：</b>不要只聽 AI 說完成。</li>
            <li><b>Device Emulation：</b>快速檢查 RWD / 手機版。</li>
          </ol>
        </div>
        </div>
      </details>
      <p class="chapter-back"><a href="#chapter-toc">回本頁目錄</a></p>
    </div>
  </section>


</template>
