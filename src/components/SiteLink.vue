<script setup>
import { inject } from 'vue';
defineOptions({ inheritAttrs: false });
defineProps({ href: String });
// Vite retains a native anchor; Nuxt provides a router-aware adapter.
const siteLink = inject('notes-site-link', 'a');
</script>
<template><component :is="siteLink" :href="href" v-bind="$attrs"><slot /></component></template>
