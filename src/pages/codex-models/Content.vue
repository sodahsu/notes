<script setup>
import NextTopic from '../../components/NextTopic.vue';
import Container from '../../components/ui/Container.vue';
import Hero from '../../components/ui/Hero.vue';
import SectionTitle from '../../components/ui/SectionTitle.vue';
import Models from './models.vue';
import Effort from './effort.vue';
import Dispatch from './dispatch.vue';
import Luna from './luna.vue';
import Sources from './sources.vue';
const next = [{ href:'guide.html#orchestration', title:'多個 AI 協作', description:'要讓多個 AI 分頭做事時，看 Orca 怎麼分派工作、追蹤進度與回報。' }];
</script>
<template>
  <!-- body 在 Vue 樹外，用 :has 變體從這裡設定整頁底色與字級 -->
  <main class="codex-main [body:has(&)]:bg-bg [body:has(&)]:text-body [body:has(&)]:text-ink">
    <Hero id="codex-title" href="#models" cta="選模型" art="codex" keep-backdrop title-class="max-w-[6em]">
      <template #title>Codex 模型<wbr>與派工</template>
      <template #subtitle><span class="break-keep">Codex 是 OpenAI 的寫程式 AI，<wbr>有好幾個模型。<wbr>這頁幫你照手上的工作選，<wbr>不多花額度。</span></template>
      資料核對日 2026-12-22
    </Hero>

    <section id="models" class="scroll-mt-6" aria-label="手上的工作該用哪個模型？">
      <Container class="pt-6 pb-12 md:pt-8 md:pb-16">
        <SectionTitle title="手上的工作該用哪個模型？" />
        <Models />
      </Container>
    </section>
    <section id="effort" class="scroll-mt-6" aria-label="推理程度、Max／Ultra 與成本">
      <Container class="border-t border-ink pt-10 pb-12 md:pb-16">
        <SectionTitle title="推理程度、Max／Ultra 與成本" />
        <Effort />
      </Container>
    </section>
    <section id="dispatch" class="scroll-mt-6" aria-label="Orca 派工建議">
      <Container class="border-t border-ink pt-10 pb-12 md:pb-16">
        <SectionTitle title="Orca 派工建議" />
        <Dispatch />
      </Container>
    </section>
    <section id="luna" class="scroll-mt-6" aria-label="Luna × UltraCode：把小任務分給多個 AI">
      <Container class="border-t border-ink pt-10">
        <SectionTitle title="Luna × UltraCode：把小任務分給多個 AI" />
      </Container>
      <Luna />
    </section>
    <section id="sources" class="scroll-mt-6" aria-label="官方來源">
      <Container class="border-t border-ink pt-10">
        <SectionTitle title="官方來源" />
        <Sources />
      </Container>
    </section>
  </main>
  <Container class="py-10 md:py-16"><NextTopic :links="next" /></Container>
</template>
