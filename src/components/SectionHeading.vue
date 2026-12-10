<script setup>
defineProps({number:String,eyebrow:String,title:String});
</script>
<template><div class="lab-heading"><span class="lab-heading-number">{{ number }}</span><div><p class="lab-eyebrow">{{ eyebrow }}</p><h2>{{ title }}</h2></div></div></template>
