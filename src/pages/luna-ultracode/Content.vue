<script setup>
import SiteLink from "../../components/SiteLink.vue";
import content from './content.html?raw';
import PageHeader from '../../components/PageHeader.vue';
import Hero from '../../components/Hero.vue';
import NextTopic from '../../components/NextTopic.vue';

const next = [{
  href: 'guide.html#orchestration',
  title: '多 Agent 協作',
  description: '要讓多個 Worker 各有任務與負責人時，看 Orca 的 Orchestration 怎麼拆 Task、追蹤完成與回報。',
}];
</script>

<template>
  
  <PageHeader title="Luna × UltraCode" subtitle="AI 開發派工參考 · 2026.12" href="luna-ultracode-guide.html" :links="[{ href: '#models-title', label: '模型怎麼選' }, { href: '#tasks-title', label: '適合的任務' }, { href: '#rules-title', label: '何時開 UltraCode' }, { href: '#metrics-title', label: '驗證成本' }]" />
  <Hero eyebrow="MODEL × ORCHESTRATION" title="Luna × UltraCode" description="有多個獨立的小任務，例如切版、整理 Mock 資料、測試或文件時，可以考慮讓 Luna 分工處理。先確認每個任務的範圍及驗收方式，高難度決策仍交給更強的模型。" marker="LUNA × ULTRACODE / 2026" :hero-words="['Luna', 'Ultra']" href="#definition-title" cta="查看派工指南">
    <span id="main-title" class="sr-only">Luna × UltraCode</span>
    <div class="luna-grade"><div class="lab-eyebrow">實務派工定位</div><strong>輕量執行</strong><b>執行任務的 Worker</b><p>Luna 是小型、快速的模型，推理強度最高到 Max、不支援 Ultra；適合範圍清楚、可獨立驗收的任務，複雜架構判斷交給 Sol 或 Astra。</p></div>
    <div class="luna-advantages"><div><b>優勢：高效率</b><span>適合頻繁、邊界明確的工作</span></div><div><b>增益：平行執行</b><span>可拆分任務更有機會受益</span></div><div><b>限制：複雜決策</b><span>不宜獨立承擔高風險工作</span></div></div>
  </Hero>
  <main class="luna-main lab-container" v-html="content"></main>
  <NextTopic :links="next" />
  
</template>
