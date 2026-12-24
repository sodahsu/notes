<script setup>
import Robot from '../../workflow/Robot.vue';
import Person from '../../workflow/Person.vue';
import Folder from './Folder.vue';
const labels = {
  reach: '示意圖：AI 在自己的工作樹裡，手卻伸得到資料夾外的其他資料。',
  secret: '示意圖：金鑰、個資卡和機密檔案都打叉，不交給 AI。',
  approve: '示意圖：部署、刪除這類收不回的事，先由你蓋章核准。',
};
defineProps({ name: { type: String, required: true } });
</script>
<template>
  <svg viewBox="0 0 160 104" role="img" :aria-label="labels[name]" class="art" fill="#111">
    <template v-if="name === 'reach'">
      <Folder :x="3" :y="14" :width="80" :height="82" />
      <Robot :x="38" :y="64" />
      <path d="M62 66h56M108 54l12 12-12 12" fill="none" stroke="#111" stroke-width="3" />
      <path d="M126 34h30v64h-30z" fill="#fff" stroke="#111" stroke-width="2" /><path d="M133 50h16M133 66h16M133 82h16" stroke="#111" stroke-width="3" />
    </template>
    <template v-else-if="name === 'secret'">
      <path d="M22 30a13 13 0 1 0 .1 0zM22 56v34M22 74h12M22 88h10" fill="none" stroke="#111" stroke-width="3" />
      <path d="M48 32h56v44H48z" fill="#f4f4f2" stroke="#111" stroke-width="2" /><path d="M58 44h14v14H58zM80 46h16M80 58h12M58 68h36" stroke="#111" stroke-width="2" fill="none" />
      <path d="M116 22h28l12 12v56h-40z" fill="#f4f4f2" stroke="#111" stroke-width="2" /><path d="M124 48h24M124 62h24" stroke="#111" stroke-width="3" />
      <path d="M8 6l144 92M152 6L8 98" stroke="#111" stroke-width="3" />
    </template>
    <template v-else>
      <Person :x="28" :y="60" :size="1.4" />
      <path d="M66 46h36M84 46V22h-8V8h16v14h-8" fill="none" stroke="#ff4a1c" stroke-width="3" />
      <path d="M62 50h44v14H62z" fill="#ff4a1c" />
      <path d="M58 76h52v18H58z" fill="#f4f4f2" stroke="#111" stroke-width="2" />
      <path d="M122 16h32M132 16V9h12v7M126 16l3 32h18l3-32M134 24v16M142 24v16" fill="none" stroke="#111" stroke-width="2" />
      <path d="M122 82v12h32V82M138 86V62M128 71l10-10 10 10" fill="none" stroke="#111" stroke-width="3" />
    </template>
  </svg>
</template>
