<script setup>
import SectionHeading from '../../components/SectionHeading.vue';
import NextTopic from '../../components/NextTopic.vue';
import ModelReasoningTable from '../../components/ModelReasoningTable.vue';
import PageHero from './hero.vue';
import models from './models-after-frame.vue';
import effort from './effort.vue';
import ultra from './ultra.vue';
import cost from './cost.vue';
import dispatch from './dispatch.vue';
import luna from './luna.vue';
import lunaTasks from './luna-tasks.vue';
import lunaFleet from './luna-fleet.vue';
import lunaRules from './luna-rules.vue';
import sources from './sources.vue';
const next = [{ href:'guide.html#orchestration', title:'多 Agent 協作', description:'要讓多個 Worker 各有任務與負責人時，看 Orca 的 Orchestration 怎麼拆 Task、追蹤完成與回報。' }];
const sections = [
  { id: 'models', number: '01', eyebrow: 'CODEX / GUIDE', title: '手上的工作該用哪個模型？', content: models },
  { id: 'effort', number: '02', eyebrow: 'CODEX / GUIDE', title: '推理程度', content: effort },
  { id: 'ultra', number: '03', eyebrow: 'CODEX / GUIDE', title: '什麼時候需要 Max 或 Ultra？', content: ultra },
  { id: 'cost', number: '04', eyebrow: 'CODEX / GUIDE', title: '成本與有效成果', content: cost },
  { id: 'dispatch', number: '05', eyebrow: 'CODEX / DISPATCH', title: 'Orca 派工建議', content: dispatch },
  { id: 'luna', number: '06', eyebrow: 'LUNA × ULTRACODE', title: 'Luna × UltraCode：把小任務分給多個 AI', content: luna },
  { id: 'luna-tasks', number: '07', eyebrow: 'LUNA × ULTRACODE', title: '哪些任務適合先交給 Luna？', content: lunaTasks },
  { id: 'luna-fleet', number: '08', eyebrow: 'LUNA × ULTRACODE', title: '派工配置：Sol 拆解、Luna 執行、Sol 審查', content: lunaFleet },
  { id: 'luna-rules', number: '09', eyebrow: 'LUNA × ULTRACODE', title: '何時值得開 UltraCode，怎麼證明划算？', content: lunaRules },
  { id: 'sources', number: '10', eyebrow: 'CODEX / GUIDE', title: '官方來源', content: sources }
];
</script>
<template><main class="shell"><PageHero /><section v-for="section in sections" :id="section.id" :key="section.id" class="panel"><SectionHeading :number="section.number" :eyebrow="section.eyebrow" :title="section.title" /><div class="lesson-body"><ModelReasoningTable v-if="section.id === 'models'" model="官方建議多數 Codex 工作可先用 Sol，複雜工作用 Astra，小型重複任務用 Luna，視覺推理用 Terra。" reasoning="推理程度（Effort）是模型在一次任務中投入的思考程度。模型本身的能力也很重要，較強模型的 Low 可能比較弱模型的 High 更合適。" collaboration="如果問題能拆成互不干擾的調查工作，可交給多個子代理分頭調查，再整合結果。" /><div class="lesson-html"><component :is="section.content" /></div></div></section></main><NextTopic class-name="next-topic" :links="next" /></template>
