<script setup>
// 四站的先後用路線圖表示：手機直的、桌機橫的。mine 是由我決定的那一站（HUB-31）
const stations = [
  { name: '代理人的分支', text: '做完就存檔' },
  { name: '整合分支', text: '合一條，測一次' },
  { name: '開發版', text: '整套測試都過' },
  { name: '正式站', text: '我說「發布」', mine: true },
];
</script>
<template>
  <ol class="m-0 list-none p-0 md:flex" aria-label="從分支到正式站的四站">
    <li v-for="(station, i) in stations" :key="station.name" class="relative m-0 pb-6 pl-9 last:pb-0 md:flex-1 md:pt-8 md:pr-4 md:pb-0 md:pl-0">
      <!-- 線從這一站的圓心接到下一站的圓心，最後一站不畫 -->
      <span v-if="i < stations.length - 1" class="absolute top-3 left-[7px] h-full w-1.5 bg-ink md:top-[7px] md:left-2.5 md:h-1.5 md:w-full" aria-hidden="true" />
      <span :class="['absolute top-0.5 left-0 size-5 rounded-full border-4 md:top-0', station.mine ? 'border-accent bg-accent' : 'border-ink bg-surface']" aria-hidden="true" />
      <p class="m-0 font-bold"><span :class="{ 'bg-accent px-2': station.mine }">{{ station.name }}</span></p>
      <p class="m-0 mt-1 text-note">{{ station.text }}</p>
    </li>
  </ol>
</template>
