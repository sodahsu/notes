<script setup>
import Person from './Person.vue';
import Pic from './Pic.vue';
import Robot from './Robot.vue';
const auto = ['派工', '改得回來的做法', '測試沒過就修', '合併到開發版', '清自己的 worktree'];
const ask = ['放上正式站', '刪資料', '花錢', '對外送出', '放寬權限', '用最貴的模型', '改變範圍或方向'];
</script>
<template>
  <Pic>
    <template #pic>
      <svg viewBox="4 0 312 290" role="img" aria-label="示意圖：兩堆事情。機器人這邊是 AI 自己決定的五件：派工、改得回來的做法、測試沒過就修、合併到開發版、清掉自己用完的 worktree。橘色的人這邊是一定先問我的七件：放上正式站、刪資料、花錢、對外送出、放寬權限、用最貴的模型、改變範圍或方向。" font-size="15" fill="#111">
        <Robot :x="78" :y="36" />
        <Person :x="242" :y="30" />
        <g text-anchor="middle">
          <text x="78" y="76" font-size="15">AI 自己決定</text><text x="242" y="76" font-size="15">一定先問我</text>
          <g v-for="(item, i) in auto" :key="item">
            <path :d="`M6 ${86 + i * 29}h144v25H6z`" fill="#f4f4f2" stroke="#111" stroke-width="1.5" />
            <text x="78" :y="103 + i * 29">{{ item }}</text>
          </g>
          <g v-for="(item, i) in ask" :key="item">
            <path :d="`M170 ${86 + i * 29}h144v25H170z`" fill="#ff4a1c" />
            <text x="242" :y="103 + i * 29">{{ item }}</text>
          </g>
        </g>
      </svg>
    </template>
    <p>派工：先給我分工表，一分鐘沒回就照表派。</p>
    <p>檢查全過才合併到開發版，合完告訴我。</p>
    <p><strong>橘色這七件，我沒回，就是還沒同意。</strong></p>
  </Pic>
</template>
