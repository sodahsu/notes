<script setup>
const steps = [
  { name: 'Max　單次投入最高', use: '棘手問題、架構權衡', width: 100 },
  { name: 'Extra High / xhigh', use: '跨模組除錯、深入驗證', width: 82 },
  { name: 'High', use: '複雜功能、審查', width: 64 },
  { name: 'Medium　均衡，先從這裡試', use: '一般功能開發、除錯', width: 46, start: true },
  { name: 'Low', use: '切版、明確局部修改、格式整理', width: 28 },
];
</script>
<template>
  <svg viewBox="0 0 360 384" role="img" aria-label="示意圖：推理程度的階梯，越往上越慢、越花額度。Low 用在切版、明確局部修改、格式整理；Medium 用在一般功能開發、除錯，先從這裡試；High 用在複雜功能、審查；Extra High 用在跨模組除錯、深入驗證；Max 用在棘手問題、架構權衡，單次推理投入最高。結果真的變好才往上一階。None 只有部分模型有，給最輕量的任務。" class="text-[16.2px] md:text-[14px]" fill="#111">
    <text x="0" y="17" font-weight="700">越往上越慢、越花額度</text>
    <g v-for="(step, i) in steps" :key="step.name">
      <rect x="0" :y="28 + i * 52" :width="step.width" height="52" />
      <path v-if="step.start" :d="`M109 ${28 + i * 52}h249v48H109z`" fill="#f4f4f2" stroke="#111" stroke-width="3" />
      <text x="115" :y="48 + i * 52" font-weight="700">{{ step.name }}</text>
      <text x="115" :y="69 + i * 52">{{ step.use }}</text>
    </g>
    <path d="M2 298h356v56H2z" fill="none" stroke="#4a4a48" stroke-width="3" stroke-dasharray="7 5" />
    <text x="12" y="321">None（部分模型）：最輕量任務</text>
    <text x="12" y="344">投入依支援而定</text>
    <text x="0" y="379" font-weight="700">結果真的變好，才往上一階</text>
  </svg>
</template>
