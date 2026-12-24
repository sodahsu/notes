<script setup>
import Robot from './Robot.vue';
// 只用分支和一人一個 worktree 的對照：方塊是資料夾，線是分支
const options = [
  { title: '只用分支', label: '示意圖：一個資料夾裡擠兩個機器人，三條分支只有 A 連著資料夾，B 和 C 沒連上。A 使用中，B、C 沒在用。',
    folders: [{ x: 60, width: 200 }], robots: [115, 205], left: 58.5, width: 208,
    pros: '不多佔空間，不用收拾。',
    cons: '擠在一起，會蓋掉對方的修改。',
    fit: '一次改一件事。' },
  { title: '一人一個 worktree', label: '示意圖：三個資料夾並排，各有一個機器人，各連一條分支 A、B、C，最後合併成一條。',
    folders: [{ x: 16, width: 80 }, { x: 120, width: 80 }, { x: 224, width: 80 }], robots: [56, 160, 264], left: 14.5, width: 302,
    pros: '同時改、同時測，做壞了整夾丟掉。',
    cons: '這個網站每個約 110 MB。改到同一個檔案，合併時照樣衝突。',
    fit: '兩個以上代理人改檔案。' },
];
</script>
<template>
  <!-- 左組的圖比較窄，欄寬照著分，兩邊的字才一樣寬 -->
  <div class="my-2 space-y-3 md:my-4 md:grid md:grid-cols-2 md:gap-x-4 md:space-y-0 xl:grid-cols-[calc(50%-5rem)_minmax(0,1fr)] xl:gap-x-6">
    <div v-for="(option, i) in options" :key="option.title" :class="['space-y-2 xl:grid xl:grid-cols-[auto_minmax(0,1fr)] xl:content-start xl:gap-x-6 xl:space-y-0', i && 'xl:border-l xl:border-[#c4c4c1] xl:pl-6']">
      <h4 class="font-bold xl:col-span-2">{{ option.title }}</h4>
      <!-- 寬度跟著 viewBox 走：兩張圖的縮放比例一樣，字和機器人才會一樣大 -->
      <svg :viewBox="`${option.left} 0 ${option.width} 200`" :style="{ '--w': option.width }" role="img" :aria-label="option.label" class="h-auto w-[calc(var(--w)*0.85px)] max-w-full md:w-[calc(var(--w)*0.9375px)]" font-size="15" fill="#111">
        <path v-for="f in option.folders" :key="f.x" :d="`M${f.x} 8h36v12h${f.width - 36}v80h-${f.width}z`" fill="#f4f4f2" stroke="#111" stroke-width="3" />
        <Robot v-for="x in option.robots" :key="x" :x="x" :y="64" />
        <template v-if="i === 0">
          <path d="M80 100V160" stroke="#111" stroke-width="6" />
          <path d="M160 120V160M240 120V160" stroke="#4a4a48" stroke-width="4" stroke-dasharray="6 5" />
          <g text-anchor="middle"><text x="80" y="178">分支 A</text><text x="80" y="196">使用中</text></g>
          <g fill="#4a4a48" text-anchor="middle"><text x="160" y="178">分支 B</text><text x="240" y="178">分支 C</text><text x="160" y="196">沒在用</text><text x="240" y="196">沒在用</text></g>
        </template>
        <template v-else>
          <path d="M56 100V134L160 164L264 134V100M160 100V188" fill="none" stroke="#111" stroke-width="6" stroke-linejoin="round" />
          <text x="62" y="122">分支 A</text><text x="166" y="122">分支 B</text><text x="270" y="122">分支 C</text>
          <text x="172" y="188">合併</text>
        </template>
      </svg>
      <!-- 共用的段落間距只會落在最後一段，用 gap 三行才等距 -->
      <div class="grid content-start gap-1 xl:gap-2 [&>p]:m-0">
        <p><strong>優點：</strong>{{ option.pros }}</p>
        <p><strong>缺點：</strong>{{ option.cons }}</p>
        <p><strong>適合：</strong>{{ option.fit }}</p>
      </div>
    </div>
  </div>
</template>
