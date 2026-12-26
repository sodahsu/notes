<script setup>
// 一步一個大段：編號、名稱、工具、由誰決定都用 id 從 steps.js 查
import Container from '../../components/ui/Container.vue';
import { steps } from './steps.js';
const props = defineProps({ id: { type: String, required: true } });
const number = steps.findIndex(step => step.id === props.id) + 1;
const step = steps[number - 1];
</script>
<template>
  <section :id="id" class="scroll-mt-6">
    <Container class="pb-4 md:pb-6">
      <div class="border-t-2 border-ink pt-4">
        <!-- 有 side 時：說明排在標題下面，右欄整塊留給 side，640px 起就並排，頁面才不會變長 -->
        <div :class="['mb-3 lg:grid-cols-[22rem_minmax(0,1fr)]', $slots.side ? 'sm:grid sm:grid-cols-[18rem_minmax(0,1fr)] sm:grid-rows-[auto_1fr] sm:items-start sm:gap-x-4' : 'md:grid md:grid-cols-[18rem_minmax(0,1fr)] md:items-start md:gap-x-4']">
          <div class="flex flex-wrap items-center gap-x-3 gap-y-2">
            <h2 class="flex items-center gap-3 text-title font-bold">
              <span :class="['shrink-0 text-center', step.mine ? 'bg-accent' : 'bg-ink text-white']" style="width:44px;line-height:44px">{{ number }}</span> {{ step.name }}
            </h2>
            <span v-if="step.mine" class="bg-accent px-2 text-note">由我決定</span>
          </div>
          <div :class="['mt-3 space-y-3', { 'md:mt-0': !$slots.side }]">
            <slot name="lead" />
          </div>
          <div v-if="$slots.side" class="mt-4 min-w-0 sm:col-start-2 sm:row-span-2 sm:row-start-1 sm:mt-0">
            <slot name="side" />
          </div>
        </div>
        <slot />
      </div>
    </Container>
  </section>
</template>
