<script setup>
const rows = [['比兩份文件', '抽查原文'], ['整理 Excel／CSV', '核對筆數合計'], ['查公開規定', '點開官方來源'], ['做 Word／簡報', '原生軟體開啟']];
</script>
<template>
  <svg viewBox="0 -3 320 189" role="img" aria-label="示意圖：四種工作各有一個要你動手的驗收。比兩份文件要抽查原文；整理 Excel 或 CSV 要核對筆數和合計；查公開規定要點開官方來源；做 Word 或簡報要用原生軟體開啟檢查。" font-size="15" fill="#111" text-anchor="middle">
    <g font-weight="700"><text x="72" y="14">請 Claude 做</text><text x="252" y="14">你驗收</text></g>
    <g v-for="([task, check], i) in rows" :key="task">
      <path :d="`M2 ${24 + i * 42}h140v34h-140z`" fill="#f4f4f2" stroke="#111" stroke-width="3" />
      <text x="72" :y="46 + i * 42">{{ task }}</text>
      <path :d="`M148 ${41 + i * 42}h30m-8-8l8 8-8 8`" fill="none" stroke="#111" stroke-width="4" />
      <path :d="`M186 ${22 + i * 42}h132v38h-132z`" fill="#ff4a1c" />
      <text x="252" :y="46 + i * 42">{{ check }}</text>
    </g>
  </svg>
</template>
