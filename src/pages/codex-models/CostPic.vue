<script setup>
const rows = [
  { name: 'GPT-6 Astra Ultra', found: 142, cost: 'US$0.77' },
  { name: 'GPT-6.1 Sol Ultra', found: 131, cost: 'US$0.12' },
  { name: 'GPT-6.1 Sol Medium', found: 86, cost: 'US$0.06' },
];
</script>
<template>
  <svg viewBox="0 0 360 296" role="img" aria-label="示意圖：舊版模型在特定任務的 API 實測。GPT-6 Astra Ultra 有效發現 142 個，每項成本 US$0.77；GPT-6.1 Sol Ultra 131 個，每項 US$0.12；GPT-6.1 Sol Medium 86 個，每項 US$0.06。" class="text-[16.2px] md:text-[13px]" fill="#111">
    <text x="0" y="17">長條：有效發現（個）</text>
    <g v-for="(row, i) in rows" :key="row.name">
      <text x="0" :y="54 + i * 88" font-weight="700">{{ row.name }}</text>
      <rect x="0" :y="64 + i * 88" :width="row.found * 2" height="28" />
      <text :x="row.found * 2 + 10" :y="84 + i * 88" font-weight="700">{{ row.found }}</text>
      <text x="0" :y="112 + i * 88">每項發現 API 成本 {{ row.cost }}</text>
    </g>
  </svg>
</template>
