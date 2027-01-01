<script setup>
import NextTopic from '../../components/NextTopic.vue';
import PageHeader from '../../components/PageHeader.vue';
import SiteFooter from '../../components/SiteFooter.vue';
import SiteNav from '../../components/SiteNav.vue';
import Container from '../../components/ui/Container.vue';
import Hero from '../../components/ui/Hero.vue';
import SectionTitle from '../../components/ui/SectionTitle.vue';
import Chapter from './Chapter.vue';
import First from './First.vue';
import { chapters } from './data.js';
const menu = [
  { label: '認識案例', href: '#case' }, { label: '需求', href: '#explore' }, { label: '規則', href: '#rules' },
  { label: '規格', href: '#spec' }, { label: '學習路徑', href: '#path' },
];
const next = [{ href: 'workflow.html#spec', title: '我的 AI 工作流程', description: '看寫好的規格怎麼交給 AI 做。' }];
</script>
<template>
  <SiteNav current="system-analysis" />
  <PageHeader title="系統分析入門" subtitle="虛構報名案例" href="system-analysis.html" :links="menu" />
  <!-- body 在 Vue 樹外，用 :has 變體從這裡設定整頁底色與字級 -->
  <main class="system-main [&_li]:text-pretty [body:has(&)]:bg-bg [body:has(&)]:text-body">
    <Hero id="system-title" href="#first" cta="先做一個練習" art="analysis">
      <template #title>系統分析<wbr>入門</template>
      <template #subtitle>畫畫面之前，<wbr>先弄清楚誰能做什麼。</template>
      給設計師，不用會寫程式。用一個虛構的報名案例練一次。
    </Hero>
    <section id="first" class="scroll-mt-6">
      <Container class="pt-5 pb-6 md:pt-8"><First /></Container>
    </section>
    <section id="chapters" class="scroll-mt-6">
      <Container class="pb-4 md:pb-8">
        <div class="border-t-2 border-ink pt-4">
          <SectionTitle title="一章一章看">照順序讀，或直接挑一章。</SectionTitle>
          <Chapter v-for="chapter in chapters" :key="chapter.id" :chapter="chapter" />
        </div>
      </Container>
    </section>
  </main>
  <Container class="py-10 md:py-16"><NextTopic :links="next" /></Container>
  <!-- .lab-footer 的樣式未分層，手機改直排要加 ! 才蓋得過 -->
  <SiteFooter class="gap-6! max-md:flex-col! max-md:px-5! max-md:py-8!">
    <div class="flex flex-wrap items-center gap-4"><span>AI Learning Hub · 系統分析入門</span><a class="underline" href="learning.html">返回學習中心</a></div>
  </SiteFooter>
</template>
