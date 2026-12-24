<script setup>
// 章節裡的一組：左欄小標、右欄內容，欄寬同章節列
defineProps({ title: { type: String, required: true } });
</script>
<template>
  <div class="md:grid md:grid-cols-[18rem_minmax(0,1fr)] md:items-start md:gap-x-4 lg:grid-cols-[22rem_minmax(0,1fr)]">
    <h4 class="font-bold">{{ title }}</h4>
    <div class="mt-2 space-y-3 md:mt-0"><slot /></div>
  </div>
</template>
