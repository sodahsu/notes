<script setup>
import SiteLink from '../../components/SiteLink.vue';
import Pic from './Pic.vue';
const papers = [
  { x: 6, y: 6, name: '提案', ask: '為什麼改' }, { x: 166, y: 6, name: '規格', ask: '應該看到什麼' },
  { x: 6, y: 112, name: '設計', ask: '打算怎麼做' }, { x: 166, y: 112, name: '待辦', ask: '做到哪了' },
];
</script>
<template>
  <Pic>
    <template #pic>
      <svg viewBox="0 0 320 214" role="img" aria-label="示意圖：一份規格有四張紙。提案回答為什麼改，規格回答應該看到什麼，設計回答打算怎麼做，待辦回答做到哪了。" font-size="15" fill="#111">
        <g v-for="paper in papers" :key="paper.name" :transform="`translate(${paper.x} ${paper.y})`" text-anchor="middle">
          <path d="M0 0H126L148 22V96H0z" fill="#f4f4f2" stroke="#111" stroke-width="2" />
          <path d="M126 0V22H148" fill="none" stroke="#111" stroke-width="2" />
          <text x="74" y="42" font-weight="700">{{ paper.name }}</text>
          <path d="M30 56H118" stroke="#4a4a48" stroke-width="2" />
          <text x="74" y="80">{{ paper.ask }}</text>
        </g>
      </svg>
    </template>
    <p>沒有要選的做法，就不寫設計。</p>
    <p>沒測的待辦，寫「沒測」。</p>
    <SiteLink class="inline-flex min-h-11 items-center underline" href="guide.html#openspec">OpenSpec 怎麼搭配 Orca →</SiteLink>
  </Pic>
</template>
