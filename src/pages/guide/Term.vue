<script setup>
defineProps({ name: String });
</script>

<template><div class="term border-t border-line-soft py-3"><b class="block">{{ name }}</b><span><slot /></span></div></template>
