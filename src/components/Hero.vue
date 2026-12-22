<script setup>
import SiteLink from "./SiteLink.vue";
import HeroArt from "./HeroArt.vue";
defineProps({eyebrow:String,title:String,subtitle:String,description:String,descriptionSecondary:String,art:String,marker:String,href:String,cta:String});
</script>
<template><section class="lab-hero"><div class="lab-hero-copy"><p class="lab-eyebrow">{{ eyebrow }}</p><header class="lab-hero-title"><h1>{{ title }}</h1><p v-if="subtitle" class="lab-hero-subtitle">{{ subtitle }}</p></header><div class="lab-hero-descriptions"><p>{{ description }}<slot name="description-end" /></p><p v-if="descriptionSecondary">{{ descriptionSecondary }}</p></div><slot /></div><div class="lab-hero-number" aria-hidden="true">001</div><div class="lab-hero-marker">{{ marker }}</div><div class="lab-hero-band"><SiteLink v-if="href" :href="href" class="lab-arrow" :aria-label="cta"><span aria-hidden="true">→</span></SiteLink><span>{{ cta }}</span><div v-if="art" class="lab-hero-art" aria-hidden="true"><HeroArt :name="art" /></div></div></section></template>
