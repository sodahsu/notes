<script setup>
defineProps({href:String});
</script>
<template><a v-if="href" class="lab-button lab-button-primary" :href="href"><slot /> <span aria-hidden="true">→</span></a><button v-else type="button" class="lab-button lab-button-primary"><slot /> <span aria-hidden="true">→</span></button></template>
