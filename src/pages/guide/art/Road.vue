<script setup>
import Person from '../../workflow/Person.vue';
import Robot from '../../workflow/Robot.vue';
// 六步一條路：上排往右、下排往左；橘色兩站由人來做
const stops = [
  { x: 48, y: 66, lines: ['需求與來源'], kind: 'doc' },
  { x: 156, y: 66, lines: ['只讀不改', '的調查'], kind: 'look' },
  { x: 258, y: 66, lines: ['草擬計畫'], kind: 'draft' },
  { x: 258, y: 144, lines: ['人工確認'], kind: 'human' },
  { x: 156, y: 144, lines: ['分工執行'], kind: 'team' },
  { x: 48, y: 144, lines: ['驗收與交接'], kind: 'human' },
];
</script>
<template>
  <svg viewBox="0 0 320 212" role="img" aria-label="示意圖：一條路走六步：需求與來源、只讀不改的調查、草擬計畫、人工確認、分工執行、驗收與交接。人工確認和驗收與交接由人來做。" class="art art-mid" font-size="15" fill="#111">
    <path d="M48 66H304V144H48" fill="none" stroke="#111" stroke-width="6" />
    <path d="M97 58l12 8-12 8zM202 58l12 8-12 8zM296 99l8 12 8-12zM214 136l-12 8 12 8zM109 136l-12 8 12 8z" />
    <g v-for="(s, i) in stops" :key="i">
      <path :d="`M${s.x - 22} ${s.y - 22}h44v44h-44z`" :fill="s.kind === 'human' ? '#ff4a1c' : '#f4f4f2'" stroke="#111" stroke-width="3" />
      <g :transform="`translate(${s.x} ${s.y})`">
        <path v-if="s.kind === 'doc'" d="M-10 -14h14l8 8v20h-22zM-5 -2h12M-5 6h12" fill="none" stroke="#111" stroke-width="3" />
        <path v-else-if="s.kind === 'look'" d="M-4 -14a10 10 0 1 0 .1 0zM3 3l11 11" fill="none" stroke="#111" stroke-width="4" />
        <path v-else-if="s.kind === 'draft'" d="M-12 12l3-10L7 -14l7 7L-2 9zM-12 16h26" fill="none" stroke="#111" stroke-width="3" />
        <Robot v-else-if="s.kind === 'team'" :y="3" :size=".65" />
        <Person v-else :y="2" :size=".8" color="#111" />
      </g>
      <text v-for="(line, n) in s.lines" :key="line" :x="s.x" :y="i < 3 ? s.y - 30 - (s.lines.length - 1 - n) * 19 : s.y + 40 + n * 19" text-anchor="middle" :font-weight="s.kind === 'human' ? 700 : 400">{{ line }}</text>
    </g>
  </svg>
</template>
