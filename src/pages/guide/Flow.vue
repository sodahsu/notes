<script setup>
// HUB-31 的循序步驟方塊；「文字|human」是要由人來做的步驟。
const props = defineProps({ label: String, steps: { type: Array, required: true } });
const nodes = props.steps.map(step => step.split('|'));
</script>

<template>
  <ol class="sop my-4 md:my-6 flex flex-wrap items-center gap-x-7 gap-y-3 pr-6" :aria-label="label">
    <li v-for="[text, kind] in nodes" :key="text" :class="['node', kind]">{{ text }}</li>
  </ol>
</template>
