<script setup>
import Person from '../../workflow/Person.vue';
import Robot from '../../workflow/Robot.vue';
</script>
<template>
  <svg viewBox="0 -3 320 217" role="img" aria-label="示意圖：提問是你說一句、Claude 回一句，來回好幾次。交辦是你給一個目標，Claude 做完後交回一疊成果，再由你核對。" font-size="15" fill="#111">
    <text x="0" y="14" font-weight="700">提問：你一句，它一句</text>
    <Person :x="20" :y="56" />
    <Robot :x="296" :y="62" />
    <path d="M52 24h124v18H62L50 48z" fill="#ff4a1c" />
    <path d="M144 46h124l-2 24-12-6H144z" />
    <path d="M52 68h108v18H62L50 92z" fill="#ff4a1c" />
    <path d="M62 33h92M156 55h88M62 77h70" stroke="#fff" stroke-width="2" />
    <path d="M0 104h320" stroke="#4a4a48" stroke-width="1.5" />
    <text x="0" y="126" font-weight="700">交辦：你給目標，它交回一疊</text>
    <Person :x="20" :y="176" />
    <path d="M42 180h32m-8-8l8 8-8 8M128 180h20m-8-8l8 8-8 8M210 180h20m-8-8l8 8-8 8" fill="none" stroke="#111" stroke-width="2" />
    <text x="58" y="164" text-anchor="middle">目標</text>
    <Robot :x="101" :y="182" />
    <g fill="#f4f4f2" stroke="#111" stroke-width="2">
      <path d="M168 150h38v46h-38z" /><path d="M161 158h38v46h-38z" /><path d="M154 166h38v46h-38z" />
    </g>
    <path d="M162 180h22M162 192h22" stroke="#111" stroke-width="2" />
    <path d="M236 146h84v66h-84z" fill="#ff4a1c" />
    <path d="M260 168l12 12 22-24" fill="none" stroke="#111" stroke-width="3" />
    <text x="278" y="203" text-anchor="middle" font-weight="700">你核對</text>
  </svg>
</template>
