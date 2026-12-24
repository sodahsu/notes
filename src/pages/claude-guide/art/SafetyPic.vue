<script setup>
// 黑底上用：淺色格子放黑字，橘色只給要由人覆核的那一組
import Person from '../../workflow/Person.vue';
import Robot from '../../workflow/Robot.vue';
const secret = ['個資', '薪資', '銀行帳號', '密碼', '正式帳冊', '機密合約'];
const review = ['人事', '財務', '稅務', '法律'];
</script>
<template>
  <svg viewBox="0 -3 320 155" role="img" aria-label="示意圖：上半部，個資、薪資、銀行帳號、密碼、正式帳冊、機密合約這六種資料打叉，不能交給 AI。下半部，人事、財務、稅務、法律四類結果，交給負責的人覆核。" font-size="15" fill="#111" text-anchor="middle">
    <text x="0" y="14" fill="#fff" font-weight="700" text-anchor="start">不能貼、不能傳</text>
    <g v-for="(item, i) in secret" :key="item">
      <path :d="`M${(i % 3) * 79} ${22 + Math.floor(i / 3) * 28}h75v25h-75z`" fill="#f4f4f2" />
      <text :x="(i % 3) * 79 + 37.5" :y="40 + Math.floor(i / 3) * 28">{{ item }}</text>
    </g>
    <path d="M241 38l20 20M261 38l-20 20" stroke="#fff" stroke-width="3" />
    <path d="M268 22h52v53h-52z" fill="#f4f4f2" />
    <Robot :x="294" :y="53" :size="0.95" />
    <path d="M0 83h236" stroke="#4a4a48" stroke-width="1.5" />
    <text x="0" y="104" fill="#fff" font-weight="700" text-anchor="start">這些結果要人覆核</text>
    <g v-for="(item, i) in review" :key="item">
      <path :d="`M${i * 59} 114h55v27h-55z`" fill="#f4f4f2" />
      <text :x="i * 59 + 27.5" y="133">{{ item }}</text>
    </g>
    <path d="M238 127h24m-9-9l9 9-9 9" fill="none" stroke="#ff4a1c" stroke-width="3" />
    <path d="M268 84h52v68h-52z" fill="#ff4a1c" />
    <Person :x="294" :y="111" color="#111" />
    <text x="294" y="147" font-weight="700">你覆核</text>
  </svg>
</template>
