<script setup>
import SectionHeading from '../../components/SectionHeading.vue';
import NextTopic from '../../components/NextTopic.vue';
import PageHero from './hero.vue';
import models from './models.vue';
import effort from './effort.vue';
import dispatch from './dispatch.vue';
import luna from './luna.vue';
import sources from './sources.vue';
const next = [{ href:'guide.html#orchestration', title:'多 Agent 協作', description:'要讓多個 AI 分頭做事時，看 Orca 怎麼分派工作、追蹤進度與回報。' }];
const sections = [
  { id: 'models', number: '01', eyebrow: 'CODEX / GUIDE', title: '手上的工作該用哪個模型？', content: models },
  { id: 'effort', number: '02', eyebrow: 'CODEX / GUIDE', title: '推理程度、Max／Ultra 與成本', content: effort },
  { id: 'dispatch', number: '03', eyebrow: 'CODEX / DISPATCH', title: 'Orca 派工建議', content: dispatch },
  { id: 'luna', number: '04', eyebrow: 'LUNA × ULTRACODE', title: 'Luna × UltraCode：把小任務分給多個 AI', content: luna },
  { id: 'sources', number: '05', eyebrow: 'CODEX / GUIDE', title: '官方來源', content: sources }
];
</script>
<template><main class="shell"><PageHero /><section v-for="section in sections" :id="section.id" :key="section.id" class="panel"><SectionHeading :number="section.number" :eyebrow="section.eyebrow" :title="section.title" /><div class="lesson-body"><div class="lesson-html"><component :is="section.content" /></div></div></section></main><NextTopic class-name="next-topic" :links="next" /></template>
