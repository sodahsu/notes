<script setup>
import Person from '../../workflow/Person.vue';
import Robot from '../../workflow/Robot.vue';
import Folder from './Folder.vue';
// 不含字的小圖，一張一件事。有 label 是示意圖；放在按鈕裡或旁邊已寫明時不給 label
defineProps({ name: { type: String, required: true }, label: { type: String, default: '' } });
</script>
<template>
  <svg viewBox="0 0 96 72" :role="label ? 'img' : null" :aria-label="label || null" :aria-hidden="label ? null : 'true'" class="glyph" fill="#111">
    <!-- 各做各的資料夾 -->
    <template v-if="name === 'folders'">
      <template v-for="x in [1, 34, 67]" :key="x"><Folder :x="x" :y="14" :width="28" :height="44" /><Robot :x="x + 14" :y="42" :size=".45" /></template>
    </template>
    <template v-else-if="name === 'solo'">
      <Robot :x="28" :y="44" :size=".9" />
      <path d="M58 12h24l10 10v40H58z" fill="#f4f4f2" stroke="#111" stroke-width="2" /><path d="M66 32h18M66 42h18M66 52h12" stroke="#111" stroke-width="2" />
    </template>
    <!-- 多個唯讀角色看同一份文件 -->
    <template v-else-if="name === 'recon'">
      <path d="M32 4h24l8 8v26H32z" fill="#f4f4f2" stroke="#111" stroke-width="2" /><path d="M39 18h18M39 27h18" stroke="#111" stroke-width="2" />
      <path d="M17 50L32 30M48 50V42M79 50L64 30" stroke="#4a4a48" stroke-width="2" stroke-dasharray="5 4" />
      <Robot v-for="x in [17, 48, 79]" :key="x" :x="x" :y="62" :size=".52" />
    </template>
    <!-- 你看修改對照 -->
    <template v-else-if="name === 'review'">
      <path d="M4 8h54v56H4z" fill="#f4f4f2" stroke="#111" stroke-width="2" />
      <path d="M12 22h8M16 18v8M26 22h24M12 38h8M26 38h24M12 54h8M16 50v8M26 54h16" stroke="#111" stroke-width="2" />
      <Person :x="78" :y="40" :size="1" />
    </template>
    <!-- 誰在做什麼：三列狀態 -->
    <template v-else-if="name === 'board'">
      <path d="M4 4h88v64H4z" fill="#f4f4f2" stroke="#111" stroke-width="2" />
      <template v-for="y in [16, 36, 56]" :key="y"><path :d="`M12 ${y - 6}h12v12H12z`" /></template>
      <path d="M32 16h48M32 36h30M32 56h40" stroke="#111" stroke-width="3" />
      <path d="M70 33h8v8h-8z" fill="none" stroke="#111" stroke-width="2" />
    </template>
    <!-- 規格 -->
    <template v-else-if="name === 'spec'">
      <path d="M24 4h34l14 14v50H24z" fill="#f4f4f2" stroke="#111" stroke-width="2" />
      <path d="M34 28h28M34 40h28M34 52h18" stroke="#111" stroke-width="2" />
    </template>
    <template v-else-if="name === 'screen'">
      <path d="M8 8h80v56H8zM8 20h80" fill="#f4f4f2" stroke="#111" stroke-width="2" />
      <path d="M18 30h40M18 40h28" stroke="#111" stroke-width="2" /><path d="M58 46h20v10H58z" />
    </template>
    <template v-else-if="name === 'diff'">
      <path d="M8 8h36v56H8zM52 8h36v56H52z" fill="#f4f4f2" stroke="#111" stroke-width="2" />
      <path d="M15 22h22M15 36h22M15 50h14M59 22h22M59 50h14" stroke="#4a4a48" stroke-width="2" /><path d="M59 36h22" stroke="#111" stroke-width="3" />
    </template>
    <!-- 開一個新的工作樹 -->
    <template v-else-if="name === 'worktree'">
      <Folder :x="14" :y="12" :width="68" :height="50" /><path d="M48 28v24M36 40h24" stroke="#111" stroke-width="3" />
    </template>
    <template v-else-if="name === 'read'">
      <path d="M46 8h28l12 12v44H46z" fill="#f4f4f2" stroke="#111" stroke-width="2" /><path d="M54 30h24M54 42h24M54 52h16" stroke="#111" stroke-width="2" />
      <Robot :x="22" :y="44" :size=".75" />
    </template>
    <template v-else-if="name === 'build'">
      <path d="M40 12h52v48H40zM40 24h52" fill="#f4f4f2" stroke="#111" stroke-width="2" /><path d="M48 36h30M48 48h18" stroke="#111" stroke-width="3" />
      <Robot :x="22" :y="44" :size=".75" />
    </template>
    <template v-else-if="name === 'test'">
      <path d="M8 8h80v56H8zM8 20h80" fill="#f4f4f2" stroke="#111" stroke-width="2" /><path d="M32 42l11 11 22-23" fill="none" stroke="#111" stroke-width="3" />
    </template>
    <template v-else-if="name === 'upload'">
      <path d="M16 46v18h64V46" fill="none" stroke="#111" stroke-width="3" /><path d="M48 50V12M32 26L48 10l16 16" fill="none" stroke="#111" stroke-width="3" />
    </template>
    <template v-else-if="name === 'merge'">
      <path d="M12 16H36L54 40H84M12 62H36L54 40" fill="none" stroke="#111" stroke-width="3" />
      <path d="M6 10h12v12H6zM6 56h12v12H6z" /><path d="M76 30h20v20H76z" />
    </template>
    <!-- 點哪裡怪 -->
    <template v-else-if="name === 'point'">
      <path d="M8 8h80v56H8zM8 20h80" fill="#f4f4f2" stroke="#111" stroke-width="2" />
      <path d="M22 30h40v18H22z" fill="none" stroke="#111" stroke-width="2" stroke-dasharray="6 4" />
      <path d="M52 40l26 12-11 2 6 12-8 3-5-12-8 7z" />
    </template>
    <!-- 你看畫面 -->
    <template v-else-if="name === 'look'">
      <path d="M4 12h56v40H4zM32 52v10M18 62h28" fill="#f4f4f2" stroke="#111" stroke-width="2" /><path d="M14 24h34M14 36h22" stroke="#111" stroke-width="2" />
      <Person :x="79" :y="42" :size="1" />
    </template>
    <template v-else-if="name === 'phonecheck'">
      <path d="M12 4h36v64H12z" fill="#f4f4f2" stroke="#111" stroke-width="2" /><path d="M20 18h20M20 30h20M24 58h12" stroke="#111" stroke-width="2" />
      <Person :x="76" :y="40" :size="1" />
    </template>
    <!-- 多 Agent 章的入口與介面 -->
    <template v-else-if="name === 'inbox'">
      <path d="M12 36l10-28h52l10 28v28H12z" fill="#f4f4f2" stroke="#111" stroke-width="2" /><path d="M12 36h22l6 12h16l6-12h22" fill="none" stroke="#111" stroke-width="3" />
    </template>
    <template v-else-if="name === 'bell'">
      <path d="M24 54c8-8 8-16 8-24a16 16 0 0 1 32 0c0 8 0 16 8 24z" fill="#f4f4f2" stroke="#111" stroke-width="2" /><path d="M42 62h12M48 8v6" stroke="#111" stroke-width="3" />
    </template>
    <template v-else-if="name === 'chat'">
      <path d="M8 6h60v28H24L12 44V34H8z" fill="#f4f4f2" stroke="#111" stroke-width="2" /><path d="M34 42h54v22H34z" /><path d="M18 16h38M18 24h24" stroke="#111" stroke-width="2" />
    </template>
    <template v-else-if="name === 'terminal'">
      <path d="M8 8h80v56H8z" /><path d="M20 24l12 10-12 10M40 48h28" fill="none" stroke="#fff" stroke-width="3" />
    </template>
  </svg>
</template>
