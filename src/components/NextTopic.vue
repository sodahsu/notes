<script setup>
import SiteLink from "./SiteLink.vue";
defineProps({links:{type:Array,default:()=>[]},className:{type:String,default:'lab-next'}});
</script>
<template><aside :class="className" aria-labelledby="next-topic-title"><h2 id="next-topic-title">接著學</h2><SiteLink v-for="link in links" :key="link.href" :href="link.href"><strong>{{ link.title }}</strong><span>{{ link.description }}</span></SiteLink></aside></template>
