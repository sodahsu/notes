<script setup>
import { submitTable } from './case.js';
const [period, proof] = submitTable.conditions;
</script>
<template>
  <svg viewBox="0 0 320 236" role="img" :aria-label="`示意圖：按下送出時先問${period}嗎，否就擋下；是的話再問${proof}嗎，否就擋下；兩個都是才可以送出。`" class="mx-auto block h-auto w-full max-w-80" font-size="15" fill="#111" text-anchor="middle">
    <path d="M2 2h182v48H2zM2 94h182v48H2z" fill="#f4f4f2" stroke="#111" stroke-width="2" />
    <path d="M226 2h92v48h-92zM226 94h92v48h-92z" fill="#fff" stroke="#111" stroke-width="2" />
    <path d="M2 188h182v44H2z" fill="#fff" stroke="#111" stroke-width="3" />
    <path d="M184 26H226m-6 -4l6 4l-6 4M184 118H226m-6 -4l6 4l-6 4M93 50V94m-4 -6l4 6l4 -6M93 142V188m-4 -6l4 6l4 -6" fill="none" stroke="#111" stroke-width="2" />
    <text x="93" y="31">{{ period }}？</text><text x="93" y="123">{{ proof }}？</text>
    <text x="272" y="22">擋下</text><text x="272" y="42">R1</text>
    <text x="272" y="114">擋下</text><text x="272" y="134">R2</text>
    <text x="205" y="19">否</text><text x="205" y="111">否</text>
    <text x="106" y="77">是</text><text x="106" y="170">是</text>
    <text x="93" y="215" font-weight="700">可以送出</text>
  </svg>
</template>
