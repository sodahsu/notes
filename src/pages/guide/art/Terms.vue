<script setup>
import Robot from '../../workflow/Robot.vue';
import Person from '../../workflow/Person.vue';
import Folder from './Folder.vue';
</script>
<template>
  <svg viewBox="0 0 320 196" role="img" aria-label="示意圖：名詞的關係。協調者 Coordinator 分派工作給兩個 Worker；Repo 裡每個 Worker 有自己的工作樹和分支；Worker 回報後，你看過修改對照才合併。" class="art art-terms" font-size="15" fill="#111">
    <path d="M102 3h215v190H102z" fill="none" stroke="#4a4a48" stroke-width="3" stroke-dasharray="7 5" />
    <text x="311" y="188" text-anchor="end" font-weight="700">Repo</text>
    <Folder :x="120" :y="12" :width="84" :height="76" /><Folder :x="120" :y="102" :width="84" :height="76" />
    <Robot :x="162" :y="48" :size=".75" /><Robot :x="162" :y="138" :size=".75" />
    <g text-anchor="middle"><text x="162" y="81">Worker</text><text x="162" y="171">Worker</text></g>
    <text x="210" y="17" font-size="14">工作樹</text>
    <path d="M204 54H266V80M204 144H266V126" fill="none" stroke="#111" stroke-width="6" />
    <text x="220" y="46">分支</text><text x="220" y="136">分支</text>
    <Person :x="266" :y="102" />
    <g text-anchor="middle"><text x="262" y="166" font-size="14">看過才合併</text></g>
    <Robot :x="42" :y="96" />
    <path d="M68 86H84V54H110M68 106H84V144H110M102 46l10 8-10 8M102 136l10 8-10 8" fill="none" stroke="#111" stroke-width="4" />
    <g text-anchor="middle"><text x="42" y="30">派工</text><text x="42" y="50">回報</text><text x="47" y="138" font-weight="700">協調者</text><text x="47" y="158" font-size="14">Coordinator</text></g>
  </svg>
</template>
