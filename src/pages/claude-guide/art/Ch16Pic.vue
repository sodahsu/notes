<script setup>
const rows = [['寫通知、摘要', '提問'], ['多份檔案出報表', '交辦'], ['固定週報', 'Skill＋交辦'], ['定期出草稿', '排程'], ['做小工具', 'Code']];
</script>
<template>
  <svg viewBox="0 -3 320 209" role="img" aria-label="示意圖：工作對照工具。寫通知和摘要用提問；多份檔案出報表用交辦；固定週報用 Skill 加交辦；定期出草稿用排程；做小工具用 Claude Code，須經 IT 核准。" font-size="15" fill="#111" text-anchor="middle">
    <g font-weight="700"><text x="78" y="14">我要做</text><text x="256" y="14">用這個</text></g>
    <g v-for="([job, tool], i) in rows" :key="job">
      <path :d="`M2 ${24 + i * 37}h152v31H2z`" fill="#f4f4f2" stroke="#111" stroke-width="2" />
      <text x="78" :y="45 + i * 37">{{ job }}</text>
      <path :d="`M160 ${39 + i * 37}h26m-8-8l8 8-8 8`" fill="none" stroke="#111" stroke-width="2" />
      <path :d="`M194 ${23 + i * 37}h${i === 4 ? 50 : 124}v33h-${i === 4 ? 50 : 124}z`" />
      <text :x="i === 4 ? 219 : 256" :y="45 + i * 37" fill="#fff">{{ tool }}</text>
    </g>
    <path d="M248 171h70v33h-70z" fill="#ff4a1c" />
    <text x="283" y="193">IT 核准</text>
  </svg>
</template>
