<script setup>
import SectionHeading from '../../components/SectionHeading.vue';
import NextTopic from '../../components/NextTopic.vue';
import ModelReasoningTable from '../../components/ModelReasoningTable.vue';
import PageTop from './PageTop.vue';
import PageHero from './hero.vue';
import PageBottom from './bottom.vue';
import models from './models-after-frame.vue';
import effort from './effort.vue';
import ultra from './ultra.vue';
import cost from './cost.vue';
import dispatch from './dispatch.vue';
import sources from './sources.vue';
import './page.css';
const next = [{ href:'luna-ultracode-guide.html', title:'Luna × UltraCode', description:'有多個邊界明確的小任務（切版、Mock 資料、測試、文件）時，看 Luna 怎麼分工；評級仍是暫定。' }];
const sections = [
  { id: 'models', number: '01', eyebrow: 'CODEX / GUIDE', title: '手上的工作該用哪個模型？', content: models },
  { id: 'effort', number: '02', eyebrow: 'CODEX / GUIDE', title: '推理等級', content: effort },
  { id: 'ultra', number: '03', eyebrow: 'CODEX / GUIDE', title: '什麼時候需要 Max 或 Ultra？', content: ultra },
  { id: 'cost', number: '04', eyebrow: 'CODEX / GUIDE', title: '成本與有效成果', content: cost },
  { id: 'dispatch', number: '05', eyebrow: 'CODEX / GUIDE', title: 'Orca 派工建議', content: dispatch },
  { id: 'sources', number: '06', eyebrow: 'CODEX / GUIDE', title: '官方來源', content: sources }
];
</script>
<template><div><PageTop /><main class="shell"><PageHero /><section v-for="section in sections" :id="section.id" :key="section.id" class="panel"><SectionHeading :number="section.number" :eyebrow="section.eyebrow" :title="section.title" /><div class="lesson-body"><ModelReasoningTable v-if="section.id === 'models'" model="官方建議多數 Codex 工作可先用 Sol，複雜工作用 Astra，小型重複任務用 Luna，視覺推理用 Terra。" reasoning="推理程度（Effort）是模型在一次任務中投入的思考程度。模型本身的能力也很重要，較強模型的 Low 可能比較弱模型的 High 更合適。" collaboration="如果問題能拆成互不干擾的調查工作，可交給多個子代理分頭調查，再整合結果。" /><div class="lesson-html"><component :is="section.content" /></div></div></section></main><NextTopic class-name="next-topic" :links="next" /><PageBottom /></div></template>
