<script setup>
const solutions = [{ x: 2, text: '送出時檢查' }, { x: 111, text: '寄提醒信' }, { x: 220, text: '附件清單' }];
</script>
<template>
  <svg viewBox="0 0 320 244" role="img" aria-label="示意圖：聽到的要求是加一個提醒按鈕，這是解法。追問為什麼要，才知道問題是截止日才發現缺附件。同一個問題可以有三種解法：送出時檢查、寄提醒信、附件清單。" class="mx-auto block h-auto w-full max-w-80" font-size="15" fill="#111" text-anchor="middle">
    <path d="M60 2h200v48H60z" fill="#f4f4f2" stroke="#111" stroke-width="2" />
    <text x="160" y="22">加一個提醒按鈕</text><text x="160" y="42" fill="#4a4a48">聽到的（解法）</text>
    <path d="M160 50V86m-4 -6l4 6l4 -6" fill="none" stroke="#111" stroke-width="2" />
    <text x="168" y="73" text-anchor="start">為什麼要？</text>
    <path d="M40 88h240v48H40z" fill="#fff" stroke="#111" stroke-width="3" />
    <text x="160" y="108" font-weight="700">截止日才發現缺附件</text><text x="160" y="128" fill="#4a4a48">要先寫的（問題）</text>
    <path d="M160 136V156M51 180V156H269V180M160 156V180m-4 -6l4 6l4 -6M47 174l4 6l4 -6M265 174l4 6l4 -6" fill="none" stroke="#111" stroke-width="1.5" />
    <g v-for="item in solutions" :key="item.text">
      <rect :x="item.x" y="182" width="98" height="36" fill="#f4f4f2" stroke="#111" stroke-width="2" />
      <text :x="item.x + 49" y="205">{{ item.text }}</text>
    </g>
    <text x="160" y="238">解法可以好幾種</text>
  </svg>
</template>
