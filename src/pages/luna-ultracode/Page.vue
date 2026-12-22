<script setup>
import './page.css';
import SiteNav from '../../components/SiteNav.vue';
import SiteFooter from '../../components/SiteFooter.vue';
import Content from './Content.vue';
</script>
<template>
  <SiteNav current="codex" />
  <Content />
  <SiteFooter><span>AI Learning Hub · Codex 模型與派工</span><a href="learning.html">返回學習中心</a></SiteFooter>
</template>
