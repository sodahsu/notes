<script setup>
defineProps({ name: String });
</script>

<template><div class="term"><b class="block">{{ name }}</b><span><slot /></span></div></template>
