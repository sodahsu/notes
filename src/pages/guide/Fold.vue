<script setup>
// bare 給內容自帶版面的收合區。
defineProps({ id: String, title: String, bare: Boolean });
</script>

<template>
  <details class="lab-accordion" :id="id">
    <summary><slot name="summary">{{ title }}</slot></summary>
    <slot v-if="bare" />
    <div v-else class="detail-body">
      <slot />
    </div>
  </details>
</template>
