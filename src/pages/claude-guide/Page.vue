<script setup>
import './page.css';
import SiteNav from '../../components/SiteNav.vue';
import Content from './Content.vue';
import FooterContent from './FooterContent.vue';
</script>
<template><div class="claude-page"><a class="skip fixed -top-20 left-4 z-100 bg-ink px-4 py-3 text-white focus:top-4" href="#main">跳至主要內容</a><SiteNav current="claude" /><Content /><FooterContent /></div></template>
