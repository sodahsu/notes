<script setup>
// 推理起步的格數，由低到高是 Low、Medium、High、Extra High、Max；虛線是必要時再調到的那一格
defineProps({ start: { type: Number, required: true }, upTo: { type: Number, default: 0 } });
</script>
<template>
  <span class="mt-1 flex gap-0.5 md:ml-2 md:mt-0 md:inline-flex md:align-middle" aria-hidden="true">
    <span v-for="n in 5" :key="n" :class="['h-2.5 w-3.5 border md:w-3.5', n <= start ? 'border-white bg-white' : n <= upTo ? 'border-dashed border-white' : 'border-ink-2 bg-ink-2']" />
  </span>
</template>
