<script setup>
import './page.css';
import SiteNav from '../../components/SiteNav.vue';
import SiteFooter from '../../components/SiteFooter.vue';
import Content from './Content.vue';
</script>
<template>
  <SiteNav current="hub" />
  <Content />
  <SiteFooter><span>AI Learning Hub · 繁體中文實務學習</span><a href="guide.html">Orca × OpenSpec 完整手冊</a><a href="https://github.com/sodahsu/notes">專案與維護資訊 ↗</a></SiteFooter>
</template>
