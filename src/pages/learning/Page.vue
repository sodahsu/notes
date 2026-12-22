<script setup>
import './page.css';
import SiteNav from '../../components/SiteNav.vue';
import SiteFooter from '../../components/SiteFooter.vue';
import Content from './Content.vue';
</script>
<template>
  <SiteNav current="hub" />
  <Content />
  <!-- .lab-footer 的樣式未分層，手機改直排要加 ! 才蓋得過 -->
  <SiteFooter class="gap-6! max-md:flex-col! max-md:px-5! max-md:py-8!">
    <div class="flex flex-wrap items-center gap-4"><span>AI Learning Hub · 繁體中文實務學習</span><a href="guide.html">Orca × OpenSpec 完整手冊</a><a href="https://github.com/sodahsu/notes">專案與維護資訊 ↗</a></div>
  </SiteFooter>
</template>
