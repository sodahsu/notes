<script setup>
defineProps({ title: String, initialOpen: Boolean });
</script>
<template><details class="lab-accordion" :open="initialOpen"><summary>{{ title }}</summary><slot /></details></template>
