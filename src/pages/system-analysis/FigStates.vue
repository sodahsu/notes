<script setup>
// 框的名稱和箭頭上的事件都取自 case.js；取消有三條，用虛線框合成一條箭頭（R5）
import { finalStates, transitions } from './case.js';
const at = { 草稿: [20, 40], 待審核: [20, 126], 待補件: [204, 126], 通過: [6, 246], 不通過: [114, 246], 已取消: [222, 246] };
const arrows = {
  '草稿>待審核': { d: 'M68 76V126m-4 -6l4 6l4 -6', x: 76, y: 106, anchor: 'start' },
  '待審核>待補件': { d: 'M116 136H204m-6 -4l6 4l-6 4', x: 160, y: 128 },
  '待補件>待審核': { d: 'M204 154H116m6 -4l-6 4l6 4', x: 160, y: 174 },
  '待審核>通過': { d: 'M40 162V246m-4 -6l4 6l4 -6', x: 46, y: 228, anchor: 'start' },
  '待審核>不通過': { d: 'M96 162V214H158V246m-4 -6l4 6l4 -6', x: 127, y: 207 },
};
const edges = transitions.filter(t => t.to !== '已取消').map(t => {
  const arrow = arrows[`${t.from}>${t.to}`];
  if (!arrow) throw new Error(`狀態圖缺少箭頭：${t.from} → ${t.to}`);
  return { ...arrow, event: t.event };
});
const label = '示意圖：狀態轉換。' + transitions.map(t => `${t.from}按${t.event}到${t.to}`).join('；') + `。${finalStates.join('、')}是結束狀態。`;
</script>
<template>
  <svg viewBox="0 0 320 308" role="img" :aria-label="label" class="mx-auto block h-auto w-full max-w-80" font-size="15" fill="#111" text-anchor="middle">
    <path d="M2 2h316v188H2z" fill="none" stroke="#4a4a48" stroke-width="1.5" stroke-dasharray="6 5" />
    <text x="308" y="24" text-anchor="end" fill="#4a4a48">還沒有結果</text>
    <g v-for="([x, y], name) in at" :key="name">
      <rect :x="x" :y="y" :width="finalStates.includes(name) ? 92 : 96" height="36" :fill="finalStates.includes(name) ? '#fff' : '#f4f4f2'" stroke="#111" :stroke-width="finalStates.includes(name) ? 3 : 2" />
      <text :x="x + (finalStates.includes(name) ? 46 : 48)" :y="y + 23">{{ name }}</text>
    </g>
    <g v-for="edge in edges" :key="edge.d">
      <path :d="edge.d" fill="none" stroke="#111" stroke-width="2" />
      <text :x="edge.x" :y="edge.y" :text-anchor="edge.anchor">{{ edge.event }}</text>
    </g>
    <path d="M268 190V246m-4 -6l4 6l4 -6" fill="none" stroke="#111" stroke-width="2" />
    <text x="262" y="222" text-anchor="end">取消</text>
    <text x="252" y="116">次數待確認</text>
    <text x="2" y="302" text-anchor="start">粗框是結束，不會再換</text>
  </svg>
</template>
