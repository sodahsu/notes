<script setup>
// 三套教材的練習順序。每一列一套，由左到右
const rows = [
  { name: 'Claude App', note: '熟悉後選學', steps: [['第一次', '對話'], ['行政、財務', '或人資練習'], ['交辦工作', 'Skills', '與 MCP']] },
  { name: 'Orca × OpenSpec', note: '手冊學規格', steps: [['選一個', '常見問題'], ['看整理', '前後差異'], ['Worktree', '多 Agent', '協作、驗收']] },
  { name: 'Codex', steps: [['比較 Astra', 'Sol、Terra', 'Luna'], ['推理程度', 'Max、Ultra', '與成本'], ['Luna ×', 'UltraCode', '分工與驗收']] },
];
// 最長的字寬 87，格寬 101 讓左右各留 6
const boxes = [1, 109, 217].map(x => ({ x, w: 101 }));
</script>
<template>
  <svg viewBox="0 0 320 338" role="img" aria-label="示意圖：三套教材的練習順序。Claude App：第一次對話，接著行政、財務或人資練習，熟悉後選學交辦工作、Skills、MCP。Orca × OpenSpec：選一個常見問題，看整理前後差異，再到完整手冊學規格、Worktree、多 Agent 協作與驗收。Codex：比較 Astra、Sol、Terra、Luna，再看推理程度、Max、Ultra 與成本，最後看 Luna × UltraCode 怎麼分工與驗收。" font-size="15" fill="#111">
    <g v-for="(row, r) in rows" :key="row.name" :transform="`translate(0 ${r * 116})`">
      <text x="2" y="16" font-weight="700">{{ row.name }}</text>
      <text v-if="row.note" x="267.5" y="16" text-anchor="middle">{{ row.note }}</text>
      <template v-for="(lines, i) in row.steps" :key="i">
        <rect :x="boxes[i].x" y="24" :width="boxes[i].w" height="80" fill="#f4f4f2" stroke="#111" stroke-width="1.5" />
        <text text-anchor="middle"><tspan v-for="(line, n) in lines" :key="line" :x="boxes[i].x + boxes[i].w / 2" :y="69 - (lines.length - 1) * 9 + n * 18">{{ line }}</tspan></text>
      </template>
      <path d="M103 59.5 L106.8 64 L103 68.5zM211 59.5 L214.8 64 L211 68.5z" />
    </g>
  </svg>
</template>
