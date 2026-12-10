<script setup>
import { onMounted, onUnmounted, reactive } from 'vue';
import SiteNav from '../../components/SiteNav.vue';
import PageHeader from '../../components/PageHeader.vue';
import Hero from '../../components/Hero.vue';
import SectionHeading from '../../components/SectionHeading.vue';
import NextTopic from '../../components/NextTopic.vue';
import SiteFooter from '../../components/SiteFooter.vue';
import content from './content.html?raw';
import tail from './tail.html?raw';
import fallback from './fallback.html?raw';
import heroArt from './hero-art.html?raw';
import { mountGuide } from './interaction.js';
import './page.css';
const menu = [{ href:'learning.html',label:'學習中心' }, { href:'#guide',label:'跟著學' }, { href:'#advanced',label:'進階選學' }, { href:'#library',label:'完整教材' }];
const next = [{ href:'codex-models.html', title:'Codex 模型與推理程度', description:'工作開始碰到切版、開發功能或除錯時再讀：這是另一套工具 Codex，說明怎麼依工作選模型、調推理。' }];
const state = reactive({ role:'admin', selection:{}, mode:'chat', guideStep:0 });
let controller;
onMounted(() => { controller = mountGuide(state); });
onUnmounted(() => controller?.destroy());
const dispatch = (name, event) => controller?.[name](event);
</script>
<template>
  <div class="claude-page" @click="dispatch('click', $event)" @change="dispatch('change', $event)" @input="dispatch('input', $event)" @submit="dispatch('submit', $event)" @reset="dispatch('reset', $event)" @close.capture="dispatch('close', $event)">
    <a class="skip" href="#main">跳至主要內容</a>
    <SiteNav current="claude" />
    <PageHeader title="Claude App" subtitle="引導式自學 · v3.0" href="#top" :links="menu" />
    <main id="main" class="lab-container" tabindex="-1">
      <div id="top"><Hero eyebrow="CLAUDE LEARNING HUB / 2026.12" title="Claude App" subtitle="辦公應用入門" description="給行政、財務、人資的入門教材。從第一次對話開始，依職務選擇練習。依需求自由閱讀與練習，不必依序完成。" :hero-words="['Claude']" marker="CLAUDE / LEARNING HUB" href="#guide" cta="開始學習 →">
        <div class="hero-links"><a href="https://claude.ai" rel="noopener noreferrer" target="_blank">開啟 Claude 網頁版 ↗</a><p>五個學習階段 · 初階約 50 分鐘 · 進階依需求選學</p></div>
        <div class="legacy-art" aria-hidden="true" v-html="heroArt"></div>
      </Hero></div>
      <section class="lab-section claude-section-heading"><SectionHeading number="01" eyebrow="GUIDED LEARNING" title="從第一次操作開始" /></section>
      <noscript v-html="fallback"></noscript>
      <div class="claude-content" v-html="content"></div>
      <NextTopic class-name="lab-next" :links="next" />
    </main>
    <SiteFooter><div><strong>Claude App · 行政、財務、人資 AI 工作實務</strong><br>v3.0 引導式自學版｜2026.12｜以 Claude 官方說明及實際介面為準</div><div><a href="https://academy.claude.com/zh-TW/tutorials/navigating-the-claude-desktop-app" rel="noopener noreferrer" target="_blank">官方操作教學 ↗</a> · <a href="#ch16">來源與速查</a> · <a href="#top">回到頂端 ↑</a><br>本頁不連接 Claude 或收集工作資料；線上字體使用 CDN，離線時使用備援字體。</div></SiteFooter>
    <div v-html="tail"></div>
  </div>
</template>
