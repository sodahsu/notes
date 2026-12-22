<script setup>
import SectionHeading from "../../../components/SectionHeading.vue";
import Problems from "../Problems.vue";
</script>
<template>
<section id="problems" class="section">
    <div class="section-card">
      <div class="section-head">
        <div><SectionHeading number="13" eyebrow="TROUBLESHOOT / 常見卡關" title="常見痛點" /><p class="chapter-subtitle">我現在遇到這個問題，要用哪個 Orca 功能？</p></div>
        <p>每個案例都固定用同一個結構：白話 → 在哪裡按 → 工程師要知道什麼 → OpenSpec → 操作 → 驗證。</p>
      </div>

      <Problems />
      <p class="chapter-back"><a href="#chapter-toc">回本頁目錄</a></p>
    </div>
  </section>


</template>
