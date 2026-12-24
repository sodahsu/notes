<script setup>
import Robot from '../../workflow/Robot.vue';
import Person from '../../workflow/Person.vue';
import Folder from './Folder.vue';
</script>
<template>
  <!-- 兩張圖的欄寬照 viewBox 分，字和機器人才一樣大 -->
  <div class="art-why">
    <svg viewBox="0 0 200 215" role="img" aria-label="示意圖：只問一句，你和一個 AI 一問一答，聊天就好。" class="art art-small" font-size="15" fill="#111">
      <text x="100" y="18" text-anchor="middle" font-weight="700">只問一句</text>
      <path d="M12 42h80v40H58l-12 14V82H12zM108 42h80v40h-34v14l-12-14h-34z" fill="#f4f4f2" stroke="#111" stroke-width="2" />
      <text x="52" y="68" text-anchor="middle" font-weight="700">？</text>
      <path d="M122 56h52M122 70h34" stroke="#111" stroke-width="3" />
      <Person :x="48" :y="138" :size="1.6" />
      <Robot :x="150" :y="138" :size="1.3" />
      <text x="100" y="208" text-anchor="middle">聊天就好</text>
    </svg>
    <svg viewBox="0 0 300 215" role="img" aria-label="示意圖：好幾個 AI 同時做就用 Orca。你交代工作，三個 AI 在各自的資料夾裡做，最後你檢查。" class="art" font-size="15" fill="#111">
      <text x="150" y="18" text-anchor="middle" font-weight="700">好幾個 AI 同時做</text>
      <path d="M46 104H96M66 104V58H96M66 104V150H96M186 58H216V104H244M186 104H244M186 150H216V104" fill="none" stroke="#111" stroke-width="2" />
      <template v-for="y in [32, 82, 132]" :key="y">
        <Folder :x="100" :y="y" :width="84" :height="44" />
        <Robot :x="142" :y="y + 28" :size=".68" />
      </template>
      <Person :x="26" :y="102" :size="1.4" />
      <Person :x="268" :y="102" :size="1.4" />
      <text x="26" y="150" text-anchor="middle">交代</text>
      <text x="268" y="150" text-anchor="middle">檢查</text>
      <text x="150" y="208" text-anchor="middle">用 Orca</text>
    </svg>
  </div>
</template>
