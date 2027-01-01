<script setup>
// 章節裡的一組：寬螢幕左欄小標、右欄內容，欄寬同章節列。1280px 以下表格需要整個版心，改成上下排
defineProps({ title: { type: String, default: '' } });
</script>
<template>
  <div class="xl:grid xl:grid-cols-[22rem_minmax(0,1fr)] xl:gap-x-4">
    <h4 v-if="title" class="mb-2 font-bold xl:mb-0">{{ title }}</h4>
    <div class="min-w-0 space-y-3 xl:col-start-2"><slot /></div>
  </div>
</template>
