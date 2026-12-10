<script setup>
import content from './content.html?raw';
import footerContent from './footer.html?raw';
import SiteNav from '../../components/SiteNav.vue';
import PageHeader from '../../components/PageHeader.vue';
import Hero from '../../components/Hero.vue';
import NextTopic from '../../components/NextTopic.vue';
import SiteFooter from '../../components/SiteFooter.vue';
import './page.css';

const next = [{
  href: 'guide.html#orchestration',
  title: '多 Agent 協作',
  description: '要讓多個 Worker 各有任務與負責人時，看 Orca 的 Orchestration 怎麼拆 Task、追蹤完成與回報。',
}];
</script>

<template>
  <SiteNav current="luna" />
  <PageHeader title="Luna × UltraCode" subtitle="AI 開發派工參考 · 2026.12.01" href="luna-ultracode-guide.html" :links="[{ href: 'learning.html', label: '返回學習中心' }]" />
  <Hero eyebrow="MODEL × ORCHESTRATION" title="Luna × UltraCode" description="有多個獨立的小任務，例如切版、整理 Mock 資料、測試或文件時，可以考慮讓 Luna 分工處理。先確認每個任務的範圍及驗收方式，高難度決策仍交給更強的模型。" marker="LUNA × ULTRACODE / 2026" :hero-words="['Luna', 'Ultra']" href="#definition-title" cta="查看派工指南">
    <span id="main-title" class="sr-only">Luna × UltraCode</span>
    <div class="luna-grade"><div class="lab-eyebrow">實務派工定位｜暫定評級</div><strong>B–B+</strong><b>執行任務的 Worker</b><p>團隊試行用的建議定位，不是官方 benchmark；尚未經同條件實測驗證。</p></div>
    <div class="luna-advantages"><div><b>優勢：高效率</b><span>適合頻繁、邊界明確的工作</span></div><div><b>增益：平行執行</b><span>可拆分任務更有機會受益</span></div><div><b>限制：複雜決策</b><span>不宜獨立承擔高風險工作</span></div></div>
  </Hero>
  <main class="luna-main lab-container" v-html="content"></main>
  <NextTopic :links="next" />
  <SiteFooter><div v-html="footerContent"></div><a href="learning.html">返回學習中心</a></SiteFooter>
</template>
