<script setup>
import SiteLink from '../../components/SiteLink.vue';
import FeatureFlow from './FeatureFlow.vue';
import FlowExample from './FlowExample.vue';
import Card from './Card.vue';
const conditions = ['能分開驗收', '能分開存檔', '不常改同一批檔案', '不用等對方的半成品'];
const label = `示意圖：左邊一個資料夾是一個 worktree，裝著一個完整功能的畫面、假資料、操作。右邊要拆成兩個資料夾，四項都要成立：${conditions.join('、')}。`;
</script>
<template>
  <div class="grid gap-8 lg:grid-cols-2">
    <FeatureFlow>
      <p>代理人開 worktree 之前，會先讀這套做法（Skill）。是我自己寫的，沒有公開；範例裡有每一步的指令。</p>
      <FlowExample />
      <p>整合分支是隨時能預覽的最新版，只放做完、測過的。</p>
    </FeatureFlow>
    <Card>
      <template #pic>
        <svg viewBox="0 0 320 224" role="img" :aria-label="label" font-size="15" fill="#111">
          <path d="M4 26h44v12h82v178H4z" fill="#f4f4f2" stroke="#111" stroke-width="3" />
          <g fill="#fff" stroke="#111" stroke-width="3"><path d="M18 54h98v38H18zM18 106h98v38H18zM18 158h98v38H18z" /></g>
          <g text-anchor="middle"><text x="67" y="78">畫面</text><text x="67" y="130">假資料</text><text x="67" y="182">操作</text></g>
          <text x="4" y="16" font-weight="700">一個 worktree</text>
          <text x="148" y="16" font-weight="700">四項都成立才拆</text>
          <path d="M150 28h26v8h40v40h-66zM240 28h26v8h40v40h-66z" fill="#f4f4f2" stroke="#111" stroke-width="3" />
          <g v-for="(condition, i) in conditions" :key="condition">
            <path :d="`M148 ${107 + i * 32}l6 6l11-13`" fill="none" stroke="#111" stroke-width="4" />
            <text x="172" :y="112 + i * 32">{{ condition }}</text>
          </g>
        </svg>
      </template>
      <h4 class="font-bold">一個 worktree 放多少</h4>
      <p>換代理人接手，繼續用同一個，不另開。</p>
      <p>想一起看兩個功能，各自驗收、存檔，再合進整合分支；worktree 不會自己疊在一起。</p>
      <SiteLink class="inline-flex min-h-11 items-center underline" href="#merge">怎麼合併、怎麼收拾 →</SiteLink>
    </Card>
  </div>
</template>
