<script setup>
defineProps({ title: String });
</script>

<template>
  <div class="mb-6 md:flex md:items-baseline md:gap-6">
    <h2 class="text-title font-bold">{{ title }}</h2>
    <p v-if="$slots.default" class="mt-1 text-body text-ink-2 md:mt-0"><slot /></p>
  </div>
</template>
