<script setup>
// 主調度驗收做的四件事：一件一張，窄的地方兩張一列，字才不會太小
</script>
<template>
  <ol class="!list-none m-0 grid grid-cols-2 gap-1 lg:gap-3 !pl-0 lg:grid-cols-4">
    <li class="m-0!">
      <svg viewBox="0 0 160 142" role="img" aria-label="示意圖：看實際改動有沒有超出範圍。" class="mx-auto block h-auto w-full max-w-40" font-size="15" fill="#111">
        <path d="M14 14h88v68H14z" fill="none" stroke="#111" stroke-width="2" stroke-dasharray="7 5" />
        <path d="M26 26h24v40H26zM62 26h24v40H62z" fill="#f4f4f2" stroke="#111" stroke-width="2" />
        <path d="M116 34h24v40h-24z" fill="#f4f4f2" stroke="#111" stroke-width="2" />
        <path d="M112 40l32 30M144 40l-32 30" stroke="#111" stroke-width="3" />
        <g text-anchor="middle"><text x="80" y="116">改動有沒有</text><text x="80" y="136">超出範圍</text></g>
      </svg>
    </li>
    <li class="m-0!">
      <svg viewBox="0 0 160 142" role="img" aria-label="示意圖：在最後那一版重跑測試。" class="mx-auto block h-auto w-full max-w-40" font-size="15" fill="#111">
        <path d="M18 54h108" stroke="#111" stroke-width="3" />
        <path d="M18 44h20v20H18zM62 44h20v20H62z" fill="#f4f4f2" stroke="#111" stroke-width="2" />
        <path d="M108 36h36v36h-36z" />
        <path d="M116 54l8 8 13-15" fill="none" stroke="#fff" stroke-width="3" />
        <path d="M104 24a26 20 0 0 1 40 2" fill="none" stroke="#111" stroke-width="2" />
        <path d="M149 19v13h-13z" />
        <g text-anchor="middle"><text x="80" y="116">最後那一版</text><text x="80" y="136">重跑測試</text></g>
      </svg>
    </li>
    <li class="m-0!">
      <svg viewBox="0 0 160 142" role="img" aria-label="示意圖：抽幾條回原始資料核對。" class="mx-auto block h-auto w-full max-w-40" font-size="15" fill="#111">
        <path d="M14 14h50v70H14z" fill="#f4f4f2" stroke="#111" stroke-width="2" />
        <path d="M22 30h34M22 68h34" stroke="#4a4a48" stroke-width="2" />
        <path d="M22 49h34" stroke="#111" stroke-width="3" />
        <path d="M70 49h24M88 41l8 8-8 8" fill="none" stroke="#111" stroke-width="2" />
        <path d="M102 14h44v70h-44z" />
        <circle cx="124" cy="49" r="14" fill="#fff" stroke="#4a4a48" stroke-width="3" />
        <path d="M134 59l14 14" stroke="#4a4a48" stroke-width="3" />
        <g text-anchor="middle"><text x="80" y="116">抽幾條回</text><text x="80" y="136">原始資料核對</text></g>
      </svg>
    </li>
    <li class="m-0!">
      <svg viewBox="0 0 160 142" role="img" aria-label="示意圖：最後把桌機、手機和打開的收合區全部看過。" class="mx-auto block h-auto w-full max-w-40" font-size="15" fill="#111">
        <path d="M14 16h76v48H14zM52 64v14M36 80h32" fill="none" stroke="#111" stroke-width="2" />
        <path d="M102 22h28v58h-28z" fill="none" stroke="#111" stroke-width="2" />
        <path d="M24 30h56M24 42h40M108 38h16M108 50h16" stroke="#4a4a48" stroke-width="2" />
        <g text-anchor="middle"><text x="80" y="116">桌機、手機、</text><text x="80" y="136">收合區全看</text></g>
      </svg>
    </li>
  </ol>
</template>
