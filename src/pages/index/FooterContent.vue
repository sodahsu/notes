<script setup>
import SiteFooter from '../../components/SiteFooter.vue';
</script>
<template>
  <!-- .lab-footer 的樣式未分層，手機改直排要加 ! 才蓋得過 -->
  <SiteFooter class="gap-6! max-md:flex-col! max-md:px-5! max-md:py-8!">
    <div class="flex flex-wrap items-center gap-4"><span>Orca 是 AI coding-agent 的工作環境；本頁為虛構情境示範，無執行、無登入、無資料傳送。</span><a class="underline" href="https://orca.dev/" target="_blank" rel="noopener noreferrer">Orca 官方網站 ↗</a></div>
  </SiteFooter>
</template>
