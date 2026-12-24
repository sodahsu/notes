<script setup>
import Stage from './art/Stage.vue';
import Person from '../workflow/Person.vue';
// 接力：一站做完交給下一站。灰色的人執行，橘色的人批准
const legs = [
  { pic: 'request', name: '需求／變更', doer: 'PM、PO', owner: 'PO／業主' },
  { pic: 'flow', name: '流程／契約', doer: 'SA、UX/UI、後端', owner: 'SA／業務權責' },
  { pic: 'build', name: '設計／實作', doer: '前端設計、前後端工程', owner: '技術與設計負責人' },
  { pic: 'check', name: '品質／風險', doer: 'QA、資安', owner: 'QA／資安／業務' },
  { pic: 'launch', name: '上線／監控維運', doer: 'DevOps、客服／系統管理', owner: '有權責的上線主管' },
];
</script>
<template>
  <ol class="list-none! space-y-3 pl-0! md:flex md:space-y-0" aria-label="五個階段的接力，灰色的人執行，橘色的人批准">
    <li v-for="(leg, i) in legs" :key="leg.name" class="flex min-w-0 items-center gap-3 md:flex-1 md:flex-col md:items-stretch md:gap-2 md:text-center">
      <div class="w-24 shrink-0 md:w-full"><Stage :name="leg.pic" class="mx-auto w-full max-w-36" /></div>
      <div class="min-w-0 flex-1 space-y-1">
        <p class="flex items-center gap-2 md:justify-center"><b class="bg-ink px-2 text-white">{{ i + 1 }}</b><b>{{ leg.name }}</b></p>
        <p class="flex items-center gap-2 text-note md:flex-col md:gap-0"><svg viewBox="-20 -26 40 48" class="h-8 w-7 shrink-0" aria-hidden="true"><Person color="#4a4a48" /></svg><span><span class="md:sr-only">執行：</span>{{ leg.doer }}</span></p>
        <p class="flex items-center gap-2 text-note md:flex-col md:gap-0"><svg viewBox="-20 -26 40 48" class="h-8 w-7 shrink-0" aria-hidden="true"><Person /></svg><span class="bg-accent px-1.5 font-bold"><span class="md:sr-only">批准：</span>{{ leg.owner }}</span></p>
      </div>
    </li>
  </ol>
</template>
