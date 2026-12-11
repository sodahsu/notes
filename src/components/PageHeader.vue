<script setup>
import SiteLink from "./SiteLink.vue";
defineProps({title:String,subtitle:String,href:String,links:{type:Array,default:()=>[]}});
</script>
<template><header class="lab-page-header"><SiteLink :href="href"><strong>{{ title }}</strong><small>{{ subtitle }}</small></SiteLink><nav aria-label="本頁選單"><SiteLink v-for="link in links" :key="link.href" :href="link.href">{{ link.label }}</SiteLink></nav></header></template>
