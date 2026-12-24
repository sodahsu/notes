<script setup>
// 章首：圖佔三欄、話佔兩欄；手機先圖後字
</script>
<template>
  <div class="lead space-y-4 md:grid md:grid-cols-[3fr_2fr] md:items-center md:gap-x-8 md:space-y-0">
    <div class="min-w-0"><slot name="pic" /></div>
    <div class="min-w-0 space-y-3"><slot /></div>
  </div>
</template>
