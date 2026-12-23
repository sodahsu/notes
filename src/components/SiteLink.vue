<script setup>
defineOptions({ inheritAttrs: false });
defineProps({ href: String });
</script>
<template><a :href="href" v-bind="$attrs"><slot /></a></template>
