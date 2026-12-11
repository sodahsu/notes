<script setup>
import './page.css';
import SiteNav from '../../components/SiteNav.vue';
import SiteFooter from '../../components/SiteFooter.vue';
import Content from './Content.vue';
import footerContent from './footer.html?raw';
</script>
<template>
  <SiteNav current="luna" />
  <Content />
  <SiteFooter><div v-html="footerContent"></div><a href="learning.html">返回學習中心</a></SiteFooter>
</template>
