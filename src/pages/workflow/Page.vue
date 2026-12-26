<script setup>
import SiteNav from '../../components/SiteNav.vue';
import SiteFooter from '../../components/SiteFooter.vue';
import PageHeader from '../../components/PageHeader.vue';
import Content from './Content.vue';
import './page.css';
const menu = [
  { label: '第一次', href: '#first' },
  { label: '寫規格', href: '#spec' }, { label: '派工', href: '#dispatch' }, { label: '同時做', href: '#worktree' },
  { label: '驗收合併', href: '#check' }, { label: '上線', href: '#launch' }, { label: '真實的一次', href: '#flow' },
];
</script>
<template>
  <SiteNav current="workflow" />
  <PageHeader title="我的 AI 工作流程" subtitle="一個人帶多個 AI · 2026.12" href="workflow.html" :links="menu" />
  <Content />
  <!-- .lab-footer 的樣式未分層，手機改直排要加 ! 才蓋得過 -->
  <SiteFooter class="gap-6! max-md:flex-col! max-md:px-5! max-md:py-8!">
    <div class="flex flex-wrap items-center gap-4"><span>AI Learning Hub · 我的 AI 工作流程</span><a class="underline" href="learning.html">返回學習中心</a></div>
  </SiteFooter>
</template>
