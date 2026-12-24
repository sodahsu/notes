<script setup>
// 圖佔三欄、字佔兩欄；手機先圖後字
</script>
<template>
  <div class="space-y-4 md:grid md:grid-cols-[3fr_2fr] md:items-center md:gap-x-6 md:space-y-0">
    <div class="[&_svg]:mx-auto [&_svg]:block [&_svg]:h-auto [&_svg]:w-full [&_svg]:max-w-68 md:[&_svg]:max-w-75"><slot name="pic" /></div>
    <div class="space-y-3"><slot /></div>
  </div>
</template>
