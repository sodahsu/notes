<script setup>
import { questions, requirements, rules } from './case.js';
const rule = rules.find(item => item.id === 'R4');
const req = requirements.find(item => item.id === 'REQ-3');
</script>
<template>
  <svg viewBox="0 0 320 276" role="img" :aria-label="`示意圖：追溯。規則 ${rule.id} 對到需求 ${req.id}，需求再對到測試 ${req.tests.map(t => t.id).join('、')}。${questions[0].id} 待確認，不寫成需求。`" class="mx-auto block h-auto w-full max-w-80" font-size="15" fill="#111" text-anchor="middle">
    <path d="M2 2h316v52H2zM2 82h316v52H2z" fill="#f4f4f2" stroke="#111" stroke-width="2" />
    <text x="160" y="23" font-weight="700">規則 {{ rule.id }}</text><text x="160" y="44">{{ rule.text }}</text>
    <text x="160" y="103" font-weight="700">需求 {{ req.id }}</text><text x="160" y="124">{{ req.text }}</text>
    <path d="M160 54V82m-4 -6l4 6l4 -6M84 134V162m-4 -6l4 6l4 -6M236 134V162m-4 -6l4 6l4 -6" fill="none" stroke="#111" stroke-width="2" />
    <g v-for="(item, i) in req.tests" :key="item.id">
      <rect :x="2 + i * 166" y="164" width="150" height="40" fill="#fff" stroke="#111" stroke-width="2" />
      <text :x="77 + i * 166" y="189">測試 {{ item.id }}（{{ item.kind }}）</text>
    </g>
    <path d="M2 222h316v52H2z" fill="#ff4a1c" />
    <text x="160" y="243" font-weight="700">{{ questions[0].id }} 待確認</text><text x="160" y="264">沒拍板，不寫成需求</text>
  </svg>
</template>
