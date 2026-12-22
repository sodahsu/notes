<script setup>
import FlowMap from "../../components/FlowMap.vue";
import Container from "../../components/ui/Container.vue";
import Disclosure from "../../components/ui/Disclosure.vue";
import SectionTitle from "../../components/ui/SectionTitle.vue";

const emit = defineEmits(["reveal"]);
</script>

<template>
  <section id="compare" class="scroll-mt-6" aria-labelledby="compare-title">
    <span id="compare-title" class="sr-only">什麼時候提問，什麼時候交辦？</span>
    <Container class="py-10 md:py-14">
    <SectionTitle title="什麼時候提問，什麼時候交辦？" />
    <div class="grid gap-6 lg:grid-cols-12 lg:items-start">
      <div class="lg:col-span-5 [&_.flow-map]:my-0">
      <FlowMap
        label="先看工作：一問一答，直接提問；檔案多、步驟多，交辦整件工作；要寫程式，交給 IT 評估 Claude Code"
        from="先看工作"
        :items="['一問一答|直接提問', '檔案多、步驟多|交辦整件工作', '要寫程式|交給 IT 評估 Claude Code']"
        people
      />
      </div>
      <div class="min-w-0 lg:col-span-7">
      <p class="callout">
        新版在同一個對話就能提問和交辦，不用選模式。還看到 Chat、Cowork 兩個選項？提問選 Chat，交辦選 Cowork。<a class="simple-link" href="#ch8" @click="emit('reveal', 'ch8')">學會交辦工作 →</a>
      </p>
      <Disclosure id="compare-table" title="展開比較表：目的、主導權、資料、交付與額度（含舊版對照）">
          <p>官方已把 Chat 和 Cowork 合併成單一入口，分批推出：Pro、Max、Ultra 換到新版後不能切回；Team、Enterprise 要看公司是否開啟。畫面以自己的帳號為準。兩種做法都可能使用工具及產出檔案，差別在你交代多少、AI 自己做多少。</p>
          <p><strong>選用原則：</strong>先從提問開始；資料多、步驟多或需要實際操作檔案，再交辦整件工作。若需建立可重複執行的程式工具，評估 Claude Code 並交 IT 審查。</p>
          <div class="compare-grid grid gap-6 md:grid-cols-2">
            <article class="compare-card border border-ink bg-surface p-5">
              <header class="border-b border-ink pb-3"><h3 class="text-lead font-bold">提問</h3><span class="text-note text-ink-2">逐輪引導 · 舊版選 Chat</span></header>
              <dl>
                <div class="border-b border-line-soft py-3 last:border-b-0"><dt class="font-bold">適用目的</dt><dd class="text-ink-2">提問、討論、起草、分析、反覆修改。</dd></div>
                <div class="border-b border-line-soft py-3 last:border-b-0"><dt class="font-bold">誰主導</dt><dd class="text-ink-2">你控制每輪需求並檢查結果。</dd></div>
                <div class="border-b border-line-soft py-3 last:border-b-0"><dt class="font-bold">資料與工具</dt><dd class="text-ink-2">上傳核准附件，使用已授權連接器及支援的工具。</dd></div>
                <div class="border-b border-line-soft py-3 last:border-b-0"><dt class="font-bold">交付方式</dt><dd class="text-ink-2">回答、草稿、表格或下載檔案。</dd></div>
                <div class="border-b border-line-soft py-3 last:border-b-0"><dt class="font-bold">額度與資安</dt><dd class="text-ink-2">簡單問答通常較省用量；輸入前審查資料，核對來源。</dd></div>
              </dl>
            </article>
            <article class="compare-card cowork border border-ink bg-surface p-5">
              <header class="border-b border-ink pb-3"><h3 class="text-lead font-bold">交辦</h3><span class="text-note text-ink-2">委派完整成果 · 舊版選 Cowork</span></header>
              <dl>
                <div class="border-b border-line-soft py-3 last:border-b-0"><dt class="font-bold">適用目的</dt><dd class="text-ink-2">多份檔案、跨工具與需要多步驟的工作。</dd></div>
                <div class="border-b border-line-soft py-3 last:border-b-0"><dt class="font-bold">誰主導</dt><dd class="text-ink-2">你訂目標、範圍及限制；AI 規劃、執行與回報。</dd></div>
                <div class="border-b border-line-soft py-3 last:border-b-0"><dt class="font-bold">資料與工具</dt><dd class="text-ink-2">在核准環境內讀寫指定資料夾、使用連接工具。</dd></div>
                <div class="border-b border-line-soft py-3 last:border-b-0"><dt class="font-bold">交付方式</dt><dd class="text-ink-2">完整工作成果及可供核對的活動紀錄。</dd></div>
                <div class="border-b border-line-soft py-3 last:border-b-0"><dt class="font-bold">額度與資安</dt><dd class="text-ink-2">複雜工作通常較耗量；限縮操作範圍，人工核准重要動作。</dd></div>
              </dl>
            </article>
          </div>
      </Disclosure>
      </div>
    </div>
    </Container>
  </section>
</template>
