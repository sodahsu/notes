<script setup>
defineProps({href:String});
</script>
<template><a v-if="href" class="lab-button lab-button-secondary" :href="href"><slot /></a><button v-else type="button" class="lab-button lab-button-secondary"><slot /></button></template>
