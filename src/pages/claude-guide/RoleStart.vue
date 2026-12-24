<script setup>
import Container from '../../components/ui/Container.vue';
import SectionTitle from '../../components/ui/SectionTitle.vue';
import { FIRST_PROMPTS, ROLE_KEYS, ROLES } from './data.js';
import RolePic from './art/RolePic.vue';

// 開頭就讓讀者用自己的職務進第一個練習；無 JavaScript 時仍是到引導區的一般連結。
const emit = defineEmits(['start']);
</script>

<template>
  <section id="start" class="scroll-mt-6" aria-label="選職務開始練習">
    <Container class="py-5 md:py-8">
      <SectionTitle title="先選擇你的職務" class="mb-3! md:mb-6!">用虛構資料，不用準備。</SectionTitle>
      <ul class="grid gap-2 md:grid-cols-3 md:gap-6">
        <li v-for="key in ROLE_KEYS" :key="key" class="min-w-0">
          <a href="#guide" class="group flex h-full items-stretch border border-ink bg-surface md:flex-col" :data-start-role="key" @click.prevent="emit('start', key)">
            <span class="flex min-w-0 flex-1 items-center gap-3 p-2 max-[359px]:flex-col max-[359px]:items-start md:p-4 md:max-lg:flex-col md:max-lg:items-start md:max-lg:p-3">
              <RolePic :role="key" class="w-1/2 shrink-0 max-[359px]:w-full md:w-3/5 md:max-w-46 md:max-lg:w-full" />
              <span class="min-w-0">
                <strong class="block text-card font-bold underline-offset-4 group-hover:underline">我是{{ ROLES[key].name }}</strong>
                <span class="block text-body text-ink-2 md:hidden">{{ FIRST_PROMPTS[key].cta }}</span>
              </span>
            </span>
            <span class="flex w-11 shrink-0 items-center justify-center bg-ink text-white md:min-h-14 md:w-auto md:justify-between md:px-6">
              <span class="font-bold max-md:hidden">{{ FIRST_PROMPTS[key].cta }}</span><span class="text-2xl transition-transform group-hover:translate-x-1" aria-hidden="true">→</span>
            </span>
          </a>
        </li>
      </ul>
    </Container>
  </section>
</template>
