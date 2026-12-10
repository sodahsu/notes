<script setup>
defineProps({warning:Boolean});
</script>
<template><aside class="lab-callout" :class="{'lab-warning':warning}"><slot /></aside></template>
