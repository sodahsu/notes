<script setup>
import './page.css';
import SiteNav from '../../components/SiteNav.vue';
import SiteFooter from '../../components/SiteFooter.vue';
import PageHeader from '../../components/PageHeader.vue';
import Content from './Content.vue';
const menu = [
  { label: '選模型', href: '#models' }, { label: '推理程度', href: '#effort' }, { label: '派工建議', href: '#dispatch' },
  { label: 'Luna 分工', href: '#luna' }, { label: '官方來源', href: '#sources' },
];
</script>
<template>
  <SiteNav current="codex" />
  <PageHeader title="Codex 模型與派工" subtitle="模型選型與派工 · 2026.12" href="codex-models.html" :links="menu" />
  <Content />
  <!-- .lab-footer 的樣式未分層，手機改直排要加 ! 才蓋得過 -->
  <SiteFooter class="gap-6! max-md:flex-col! max-md:px-5! max-md:py-8!">
    <div class="flex flex-wrap items-center gap-4"><span>AI Learning Hub · Codex 模型與派工</span><a class="underline" href="learning.html">返回學習中心</a></div>
  </SiteFooter>
</template>
