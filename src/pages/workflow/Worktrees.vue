<script setup>
import Robot from './Robot.vue';
// 只用分支和一人一個 worktree 的對照：方塊是資料夾，線是分支
const options = [
  { title: '只用分支', label: '示意圖：一個資料夾裡擠兩個機器人，三條分支只有 A 連著資料夾，B 和 C 沒連上。A 使用中，B、C 沒在用。',
    folders: [{ x: 60, width: 200 }], robots: [115, 205], left: 58.5,
    pros: '簡單。不多佔空間，也不用另外收拾。',
    cons: '一次只能做一件。兩個代理人擠在同一個資料夾，會蓋掉對方的修改。',
    fit: '一次改一件事。' },
  { title: '一人一個 worktree', label: '示意圖：三個資料夾並排，各有一個機器人，各連一條分支 A、B、C，最後合併成一條。',
    folders: [{ x: 16, width: 80 }, { x: 120, width: 80 }, { x: 224, width: 80 }], robots: [56, 160, 264], left: 14.5,
    pros: '可以同時改、同時測試。做壞了，丟掉那個資料夾就好。',
    cons: '每個多佔空間，這個網站約 110 MB。改到同一個檔案，合併時照樣衝突。',
    fit: '兩個以上的代理人要改檔案。' },
];
</script>
<template>
  <div class="my-6 space-y-8 md:grid md:grid-cols-2 md:gap-x-4 md:space-y-0">
    <div v-for="(option, i) in options" :key="option.title" class="space-y-3">
      <h4 class="font-bold">{{ option.title }}</h4>
      <svg :viewBox="`${option.left} 0 320 200`" width="320" role="img" :aria-label="option.label" style="max-width:100%;height:auto" font-size="15" fill="#111">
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
      <p><strong>優點：</strong>{{ option.pros }}</p>
      <p><strong>缺點：</strong>{{ option.cons }}</p>
      <p><strong>適合：</strong>{{ option.fit }}</p>
    </div>
  </div>
</template>
