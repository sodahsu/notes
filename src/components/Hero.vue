<script setup>
defineProps({eyebrow:String,title:String,description:String,marker:String,href:String,cta:String});
</script>
<template><section class="lab-hero"><div class="lab-hero-copy"><p class="lab-eyebrow">{{ eyebrow }}</p><h1>{{ title }}</h1><p>{{ description }}</p><slot /></div><div class="lab-hero-marker">{{ marker }}</div><div class="lab-hero-band"><a v-if="href" :href="href" class="lab-arrow" :aria-label="cta"><span aria-hidden="true">→</span></a><span>{{ cta }}</span><div class="lab-hero-art"><slot name="visual" /></div></div></section></template>
