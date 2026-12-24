<script setup>
import FlowMap from "../../components/FlowMap.vue";
import Disclosure from "../../components/ui/Disclosure.vue";
import ComparePic from "./art/ComparePic.vue";

const emit = defineEmits(["reveal"]);
</script>

<template>
  <Disclosure id="compare" class="chapter-row">
    <template #summary><h2><span id="compare-title">什麼時候提問，什麼時候交辦？</span></h2><span>一問一答用提問；檔案多、步驟多用交辦</span></template>
    <div class="grid gap-4 lg:grid-cols-[22.5rem_25rem] lg:items-center lg:justify-center lg:gap-8">
      <ComparePic class="mx-auto block h-auto w-full max-w-120 md:max-w-90" />
      <div class="[&_.flow-map]:mx-auto [&_.flow-map]:my-0! [&_.flow-map]:max-w-100!">
        <FlowMap
          label="先看工作：一問一答，直接提問；檔案多、步驟多，交辦整件工作；要寫程式，交給 IT 評估 Claude Code"
          from="先看工作"
          :items="['一問一答|直接提問', '檔案多、步驟多|交辦整件工作', '要寫程式|交給 IT 評估 Claude Code']"
          people
          />
      </div>
    </div>
    <div class="grid gap-x-8 gap-y-4 lg:grid-cols-3 lg:items-start">
      <p class="callout my-0!">
        新版在同一個對話就能提問和交辦，不用選模式。還看到 Chat、Cowork 兩個選項？提問選 Chat，交辦選 Cowork。<a class="simple-link" href="#ch8" @click="emit('reveal', 'ch8')">學會交辦工作 →</a>
      </p>
      <div class="min-w-0">
        <p>官方把 Chat 和 Cowork 合併，分批推出。畫面以自己的帳號為準。</p>
        <ul>
          <li>Pro、Max、Ultra 換到新版後不能切回。</li>
          <li>Team、Enterprise 要看公司是否開啟。</li>
        </ul>
      </div>
      <div class="min-w-0">
        <p>兩種做法都可能使用工具及產出檔案。</p>
        <p><strong>選用原則：</strong>先從提問開始。若需建立可重複執行的程式工具，評估 Claude Code 並交 IT 審查。</p>
      </div>
    </div>
    <div id="compare-table">
      <div class="compare-grid">
        <article class="compare-card">
          <header><h3>提問</h3><span>舊版選 Chat</span></header>
          <dl>
            <div class="flex gap-3"><dt class="w-20 shrink-0">適用目的</dt><dd class="mt-0!">提問、討論、起草、分析、反覆修改。</dd></div>
            <div class="flex gap-3"><dt class="w-20 shrink-0">誰主導</dt><dd class="mt-0!">你控制每輪需求並檢查結果。</dd></div>
            <div class="flex gap-3"><dt class="w-20 shrink-0">資料與工具</dt><dd class="mt-0!">上傳核准附件，使用已授權連接器及支援的工具。</dd></div>
            <div class="flex gap-3"><dt class="w-20 shrink-0">交付方式</dt><dd class="mt-0!">回答、草稿、表格或下載檔案。</dd></div>
            <div class="flex gap-3"><dt class="w-20 shrink-0">額度與資安</dt><dd class="mt-0!">簡單問答通常較省用量；輸入前審查資料，核對來源。</dd></div>
          </dl>
        </article>
        <article class="compare-card cowork">
          <header><h3>交辦</h3><span>舊版選 Cowork</span></header>
          <dl>
            <div class="flex gap-3"><dt class="w-20 shrink-0">適用目的</dt><dd class="mt-0!">多份檔案、跨工具與需要多步驟的工作。</dd></div>
            <div class="flex gap-3"><dt class="w-20 shrink-0">誰主導</dt><dd class="mt-0!">你訂目標、範圍及限制；AI 規劃、執行與回報。</dd></div>
            <div class="flex gap-3"><dt class="w-20 shrink-0">資料與工具</dt><dd class="mt-0!">在核准環境內讀寫指定資料夾、使用連接工具。</dd></div>
            <div class="flex gap-3"><dt class="w-20 shrink-0">交付方式</dt><dd class="mt-0!">完整工作成果及可供核對的活動紀錄。</dd></div>
            <div class="flex gap-3"><dt class="w-20 shrink-0">額度與資安</dt><dd class="mt-0!">複雜工作通常較耗量；限縮操作範圍，人工核准重要動作。</dd></div>
          </dl>
        </article>
      </div>
    </div>
  </Disclosure>
</template>
