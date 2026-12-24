<script setup>
import SiteLink from '../../components/SiteLink.vue';
import Person from './Person.vue';
import Pic from './Pic.vue';
import Robot from './Robot.vue';
</script>
<template>
  <Pic>
    <template #pic>
      <svg viewBox="0 0 320 290" role="img" aria-label="示意圖：三步。第一步裝 Orca 和 Claude Code 兩個程式；第二步在終端機打一行指令；第三步我把開工的話貼給機器人。" font-size="15" fill="#111">
        <g text-anchor="middle">
          <text x="160" y="16">1. 裝兩個程式</text>
          <path d="M24 28H146V80H24zM166 28H296V80H166z" fill="#f4f4f2" stroke="#111" stroke-width="2" />
          <text x="85" y="60">Orca</text><text x="231" y="60">Claude Code</text>
          <text x="160" y="110">2. 終端機一行指令</text>
          <rect x="24" y="120" width="272" height="54" />
          <path d="M44 137l12 10l-12 10M66 158H86" fill="none" stroke="#fff" stroke-width="2" />
          <path d="M98 147H270" stroke="#fff" stroke-width="3" />
          <text x="160" y="204">3. 貼上開工的話</text>
        </g>
        <Person :x="48" :y="250" :size="1.5" />
        <path d="M82 222H212V268H82z" fill="#f4f4f2" stroke="#111" stroke-width="2" />
        <path d="M98 238H196M98 252H170" stroke="#4a4a48" stroke-width="2" />
        <path d="M216 245H232" stroke="#111" stroke-width="3" /><path d="M230 237.5 L240.5 245 L230 252.5z" />
        <Robot :x="282" :y="250" />
      </svg>
    </template>
    <ol>
      <li>Orca 免費。Claude Code 要付費方案或 API 帳號。<SiteLink class="inline-flex min-h-11 items-center underline" href="guide.html#quickstart">第一次用 Orca →</SiteLink></li>
      <li>在 Orca 開終端機，執行 <code>orca skills install --skill orchestration</code>。</li>
      <li>在 Orca 開 Claude Code，貼上面那段話。</li>
    </ol>
    <p>畫面上找不到 Orchestration 開關就跳過，它目前停用。</p>
  </Pic>
</template>
