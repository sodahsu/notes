<script setup>
defineProps({number:String,eyebrow:String,title:String});
</script>
<template><div class="lab-section-meta"><span>{{ number }}</span><small>{{ eyebrow }}</small></div><h2 class="lab-section-title">{{ title }}</h2></template>
