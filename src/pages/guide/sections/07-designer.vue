<script setup>
import SectionHeading from "../../../components/SectionHeading.vue";
</script>
<template>
<section id="designer" class="section">
    <div class="section-card">
      <div class="section-head">
        <div><SectionHeading number="07" eyebrow="每天怎麼用" title="設計師工作法" /><p class="chapter-subtitle">不用先變工程師，先學會「指、看、改、驗」</p></div>
      </div>

      <div class="sop" aria-label="設計師的七個步驟，橘色要由你判斷">
        <span class="node">開獨立資料夾</span><span class="arrow">→</span>
        <span class="node">AI 讀規格</span><span class="arrow">→</span>
        <span class="node">打開預覽</span><span class="arrow">→</span>
        <span class="node">Design Mode 點選</span><span class="arrow">→</span>
        <span class="node human">看畫面</span><span class="arrow">→</span>
        <span class="node human">看修改對照</span><span class="arrow">→</span>
        <span class="node human">手機再看</span>
      </div>
      <div class="callout"><b>橘色步驟別交給 AI。</b>哪些修改能收，由你決定。</div>
      <div class="cta-row"><a class="btn" href="#mobile">手機與裝置測試指南 →</a></div>
      <details class="lab-accordion">
        <summary>設計師最常用的 4 個功能</summary>
        <div class="detail-body">
        <p class="note"><b>完整步驟：</b>開一個獨立工作資料夾（Worktree）。讓 AI 先看懂目前畫面與規格（OpenSpec）。用瀏覽器打開本機預覽。開 Design Mode，點要改的地方。看畫面是否符合需求。看修改前後對照（Diff），確認 AI 沒順手亂改。用手機尺寸再看一次。</p>
        <p class="note">設計師的工作不是「相信 AI」。你要定需求、看畫面、挑問題，決定哪些修改能收。</p>
        <p><b>工程用語：</b>Browser 打開 localhost。</p>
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
