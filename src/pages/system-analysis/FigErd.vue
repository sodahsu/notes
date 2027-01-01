<script setup>
// 方框和連線依 case.js 的關係畫；一端標 1，另一端標多
import { relations } from './case.js';
const at = { 報名者: [2, 4], 考試: [206, 4], 報名: [104, 98], 附件: [2, 192], 審核紀錄: [206, 192] };
const lines = {
  '報名者>報名': { d: 'M58 44L130 98', one: [58, 66], many: [94, 100] },
  '考試>報名': { d: 'M262 44L190 98', one: [262, 66], many: [226, 100] },
  '報名>附件': { d: 'M130 138L58 192', one: [98, 155], many: [56, 180] },
  '報名>審核紀錄': { d: 'M190 138L262 192', one: [222, 155], many: [264, 180] },
};
const edges = relations.map(r => {
  const line = lines[`${r.one}>${r.many}`];
  if (!line) throw new Error(`ERD 缺少連線：${r.one} → ${r.many}`);
  return line;
});
const label = '示意圖：概念 ERD。' + relations.map(r => `${r.one}對${r.many}是一對多`).join('；') + '。';
</script>
<template>
  <svg viewBox="0 0 320 236" role="img" :aria-label="label" class="mx-auto block h-auto w-full max-w-80" font-size="15" fill="#111" text-anchor="middle">
    <g v-for="edge in edges" :key="edge.d">
      <path :d="edge.d" fill="none" stroke="#111" stroke-width="2" />
      <text :x="edge.one[0]" :y="edge.one[1]">1</text><text :x="edge.many[0]" :y="edge.many[1]">多</text>
    </g>
    <g v-for="([x, y], name) in at" :key="name">
      <rect :x="x" :y="y" width="112" height="40" fill="#f4f4f2" stroke="#111" stroke-width="2" />
      <text :x="x + 56" :y="y + 25">{{ name }}</text>
    </g>
  </svg>
</template>
