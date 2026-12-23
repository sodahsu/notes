<script setup>
// HUB-31 的循序步驟方塊；「文字|human」是要由人來做的步驟。
const props = defineProps({ label: String, steps: { type: Array, required: true } });
const nodes = props.steps.map(step => step.split('|'));
</script>

<template>
  <ol class="sop" :aria-label="label">
    <li v-for="[text, kind] in nodes" :key="text" :class="['node', kind]">{{ text }}</li>
  </ol>
</template>
