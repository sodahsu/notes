<script setup>
const lanes = [{ x: 52, text: '報名者' }, { x: 160, text: '系統' }, { x: 268, text: '審核人員' }];
const boxes = [
  { x: 4, y: 32, lines: ['填寫送出'] }, { x: 112, y: 32, lines: ['檢查期間', '和附件'] },
  { x: 4, y: 104, lines: ['看提示', '補齊資料'] },
  { x: 112, y: 172, lines: ['改成', '待審核'] }, { x: 220, y: 172, lines: ['看資料', '做決定'], person: true },
  { x: 4, y: 240, lines: ['補件後', '重新送出'] },
  { x: 112, y: 312, lines: ['記下結果'] }, { x: 4, y: 312, lines: ['看到結果'] },
];
</script>
<template>
  <svg viewBox="0 0 320 434" role="img" aria-label="示意圖：三個泳道，改完的流程。報名者填寫送出，系統檢查期間和附件；不符合就擋下，報名者補齊資料再送。符合就改成待審核，審核人員看資料做決定。要求補件時，報名者補件後重新送出，回到待審核。通過或不通過時，系統記下結果，報名者看到結果。" class="mx-auto block h-auto w-full max-w-80" font-size="15" fill="#111" text-anchor="middle">
    <path d="M106 4V364M214 4V364" stroke="#c4c4c1" stroke-width="1.5" />
    <text v-for="lane in lanes" :key="lane.text" :x="lane.x" y="20" font-weight="700">{{ lane.text }}</text>
    <g v-for="box in boxes" :key="box.lines.join()">
      <rect :x="box.x" :y="box.y" width="96" height="48" :fill="box.person ? '#ff4a1c' : '#f4f4f2'" stroke="#111" stroke-width="2" />
      <text v-for="(line, i) in box.lines" :key="line" :x="box.x + 48" :y="box.y + (box.lines.length > 1 ? 21 + i * 18 : 29)">{{ line }}</text>
    </g>
    <!-- 實線：順利的路 -->
    <g fill="none" stroke="#111" stroke-width="2">
      <path d="M100 56H112m-6 -4l6 4l-6 4M184 80V172m-4 -6l4 6l4 -6M208 196H220m-6 -4l6 4l-6 4" />
      <path d="M292 220V336H208m6 -4l-6 4l6 4M112 336H100m6 -4l-6 4l6 4" />
    </g>
    <!-- 虛線：擋下與補件 -->
    <path d="M124 80V128H100m6 -4l-6 4l6 4M36 104V80m-4 6l4 -6l4 6M244 220V264H100m6 -4l-6 4l6 4M76 240V196H112m-6 -4l6 4l-6 4" fill="none" stroke="#111" stroke-width="2" stroke-dasharray="6 5" />
    <text x="152" y="122">不符合</text><text x="184" y="256">要求補件</text>
    <text x="286" y="296" text-anchor="end">通過或</text><text x="286" y="314" text-anchor="end">不通過</text>
    <g text-anchor="start">
      <text x="4" y="386">這張畫的是改完（TO-BE）的做法</text><text x="4" y="406">實線順利，虛線擋下或補件</text><text x="4" y="426">橘色是由人決定</text>
    </g>
  </svg>
</template>
