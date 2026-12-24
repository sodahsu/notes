<script setup>
import NextTopic from '../../components/NextTopic.vue';
import Disclosure from '../../components/ui/Disclosure.vue';
import Container from '../../components/ui/Container.vue';
import Hero from '../../components/ui/Hero.vue';
import SectionTitle from '../../components/ui/SectionTitle.vue';
import Models from './models.vue';
import Effort from './effort.vue';
import Agents from './agents.vue';
import Sources from './sources.vue';
const next = [{ href:'guide.html#orchestration', title:'多個 AI 協作', description:'要讓多個 AI 分頭做事時，看 Orca 怎麼分派工作、追蹤進度與回報。' }, { href:'workflow.html#split', title:'我的 AI 工作流程', description:'看實際怎麼拆工作、派給誰、留多少額度。' }];
const rows = [
  { id: 'effort', title: '調高推理程度', description: '模型、推理、協作差在哪；什麼時候用 Max 或 Ultra', content: Effort },
  { id: 'dispatch', title: '把工作分給多個 AI', description: 'Orca 派工、Luna × UltraCode；第一次用可以先跳過', content: Agents },
  { id: 'sources', title: '官方來源與版本', description: '資料出處，和 12-23 起的改版', content: Sources },
];
</script>
<template>
  <!-- body 在 Vue 樹外，用 :has 變體從這裡設定整頁底色與字級 -->
  <main class="codex-main [body:has(&)]:bg-bg [body:has(&)]:text-body [body:has(&)]:text-ink">
    <Hero id="codex-title" href="#models" cta="選模型" art="codex" keep-backdrop title-class="max-w-[6em]">
      <template #title>Codex 模型<wbr>與派工</template>
      <template #subtitle><span class="break-keep">Codex 是 OpenAI 的<span class="whitespace-nowrap">寫程式 AI。</span><wbr>這頁幫你照手上的工作選模型。</span></template>
      資料核對日 2026-12-22
    </Hero>

    <section id="models" class="scroll-mt-6" aria-label="手上的工作該用哪個模型？">
      <Container class="pt-6 pb-12 md:pt-8 md:pb-16">
        <SectionTitle title="手上的工作該用哪個模型？" />
        <Models />
      </Container>
    </section>
    <Container class="pb-10 md:pb-16">
      <!-- 章節 id 放在 details 本身：client.js 只會打開目標自己或外層的 details -->
      <Disclosure v-for="row in rows" :id="row.id" :key="row.id" class="chapter-row">
        <template #summary>
          <h2>{{ row.title }}</h2>
          <span>{{ row.description }}</span>
        </template>
        <component :is="row.content" />
      </Disclosure>
    </Container>
  </main>
  <Container class="py-10 md:py-16"><NextTopic :links="next" /></Container>
</template>
