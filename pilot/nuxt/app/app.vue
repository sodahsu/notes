<script setup>
import { provide } from 'vue'
import PilotLink from './components/PilotLink.vue'
provide('notes-site-link', PilotLink)
</script>
<template><NuxtLayout><NuxtPage /></NuxtLayout></template>
