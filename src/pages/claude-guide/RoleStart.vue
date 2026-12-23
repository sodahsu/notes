<script setup>
import FlowMap from '../../components/FlowMap.vue';
import Icon from '../../components/Icon.vue';
import Container from '../../components/ui/Container.vue';
import SectionTitle from '../../components/ui/SectionTitle.vue';
import { FIRST_PROMPTS, ROLE_KEYS, ROLES } from './data.js';

// 開頭就讓讀者用自己的職務進第一個練習；無 JavaScript 時仍是到引導區的一般連結。
const emit = defineEmits(['start']);
const icons = { admin: 'doc', finance: 'table', hr: 'people' };
</script>

<template>
  <section id="start" class="scroll-mt-6" aria-label="選職務開始練習">
    <Container class="pt-6 pb-8 md:pt-8 md:pb-12">
      <SectionTitle title="先選擇你的職務">選一個，直接跳到你的第一個練習。用的是虛構資料，不用準備。</SectionTitle>
      <ul class="grid gap-3 md:grid-cols-3 md:gap-6">
        <li v-for="key in ROLE_KEYS" :key="key" class="min-w-0">
          <a href="#guide" class="group flex h-full items-stretch border border-ink bg-surface md:flex-col" :data-start-role="key" @click.prevent="emit('start', key)">
            <span class="flex flex-1 items-center gap-4 px-4 py-3 md:p-6 md:max-lg:flex-col md:max-lg:items-start md:max-lg:p-4">
              <Icon :name="icons[key]" class="m-0! shrink-0 md:size-14!" />
              <span class="min-w-0">
                <strong class="block text-card font-bold underline-offset-4 group-hover:underline">我是{{ ROLES[key].name }}</strong>
                <span class="block text-body text-ink-2 max-md:hidden">{{ ROLES[key].tag }}</span>
                <span class="block text-body text-ink-2 md:hidden">{{ FIRST_PROMPTS[key].cta }}</span>
              </span>
            </span>
            <span class="flex w-14 shrink-0 items-center justify-center bg-ink text-white md:min-h-14 md:w-auto md:justify-between md:px-6">
              <span class="font-bold max-md:hidden">{{ FIRST_PROMPTS[key].cta }}</span><span class="text-2xl transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
            </span>
          </a>
        </li>
      </ul>
      <div class="mt-6 grid items-center gap-4 md:grid-cols-[minmax(0,480px)_1fr] md:gap-8 [&_.flow-map]:my-0">
        <FlowMap label="你準備核准的資料，交給 Claude 整理，最後由你核對結果" from="你|準備核准的資料" :items="['Claude|整理']" to="你|核對結果" people />
      </div>
    </Container>
  </section>
</template>
