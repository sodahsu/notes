<script setup>
// 一個功能的開、做、合、收：粗線是整合分支，方塊是資料夾。合併順序只寫在 #merge
const label = '示意圖：從整合分支的同一點開出功能 A 和功能 B 兩個資料夾，A 先合回整合分支，B 拿到最新的版本後再合回。';
const badges = [{ x: 40, text: '開' }, { x: 180, text: '合' }, { x: 292, text: '合' }];
import Card from './Card.vue';
const points = [
  { term: '開', text: '從最新的整合分支開。' },
  { term: '做', text: '能驗收就存檔（Commit）。' },
  { term: '合', text: '在整合分支再測一次。' },
  { term: '收', text: '先移除資料夾，再刪分支。' },
];
</script>
<template>
  <Card>
    <template #pic>
    <svg viewBox="0 0 320 196" role="img" :aria-label="label" font-size="15" fill="#111">
      <path d="M72 82h32v8h48v28H72zM72 152h32v8h48v28H72z" fill="#f4f4f2" stroke="#111" stroke-width="2" />
      <path d="M4 40H312M40 40V174H72M40 104H72M152 104H180V40M152 174H292V40" fill="none" stroke="#111" stroke-width="3" />
      <path d="M308 33.2 L317 40 L308 46.8z" />
      <path d="M208 43V164" stroke="#111" stroke-width="1.5" stroke-dasharray="6 5" />
      <path d="M203.5 161 L208 168.5 L212.5 161z" />
      <text x="4" y="18">整合分支</text>
      <g text-anchor="middle"><text x="112" y="109">功能 A</text><text x="112" y="179">功能 B</text></g>
      <text x="216" y="142">拿最新的</text>
      <g v-for="badge in badges" :key="badge.x" text-anchor="middle">
        <rect :x="badge.x - 12" y="28" width="24" height="24" />
        <text :x="badge.x" y="45" fill="#fff">{{ badge.text }}</text>
      </g>
    </svg>
    </template>
    <slot />
    <ul>
      <li v-for="point in points" :key="point.term"><strong>{{ point.term }}</strong>：{{ point.text }}</li>
    </ul>
  </Card>
</template>
