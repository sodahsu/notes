<script setup>
defineProps({ n: [String, Number] });
</script>

<template><div class="step flex gap-3"><b class="min-w-5 flex-none">{{ n }}</b><span><slot /></span></div></template>
