<script setup>
defineProps({ title: String, initialOpen: Boolean });
// 不需要預設展開時完全不綁 open：否則 hydration 會把深層連結剛展開的區塊又收起來。
</script>
<template><details class="lab-accordion" v-bind="initialOpen ? { open: true } : {}"><summary>{{ title }}</summary><slot /></details></template>
