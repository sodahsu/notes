<script setup>
import SiteNav from '../../components/SiteNav.vue';
import SiteFooter from '../../components/SiteFooter.vue';
import Content from './Content.vue';
import './page.css';
</script>
<template>
  <!-- 這一頁不屬於任何專題，導覽不標目前位置（HUB-39） -->
  <SiteNav current="" />
  <Content />
  <SiteFooter />
</template>
