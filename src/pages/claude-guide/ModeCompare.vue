<script setup>
import SectionHeading from "../../components/SectionHeading.vue";
import FlowMap from "../../components/FlowMap.vue";

const emit = defineEmits(["reveal"]);
</script>

<template>
  <section id="compare" class="lab-section guide-shell" aria-labelledby="compare-title">
    <span id="compare-title" class="sr-only">對話（Chat）與 Cowork 怎麼選？</span>
    <SectionHeading number="01" eyebrow="WORK MODES" title="對話（Chat）與 Cowork 怎麼選？" />
    <div class="guide-column">
      <FlowMap
        label="先看工作：一問一答，先用 Chat；檔案多、步驟多，再考慮 Cowork；要寫程式，交給 IT 評估 Claude Code"
        from="先看工作"
        :items="['一問一答|先用 Chat', '檔案多、步驟多|再考慮 Cowork', '要寫程式|交給 IT 評估 Claude Code']"
        people
      />
      <p class="callout">
        同一個 Claude，不是兩種模型。<a href="#ch8" @click="emit('reveal', 'ch8')">進入完整 Cowork 教學 →</a>
      </p>
      <details class="lab-accordion optional-notes" id="compare-table">
        <summary><span>展開比較表：目的、主導權、資料、交付與額度</span></summary>
        <div class="optional-notes-body">
          <p>同一個 Claude、兩種工作方式，不是兩種模型。兩者都可能使用工具及產出檔案。開始練習前先決定用哪一種。</p>
          <p><strong>選用原則：</strong>先用對話；資料多、步驟多或需要實際操作檔案，再考慮 Cowork。若需建立可重複執行的程式工具，評估 Claude Code 並交 IT 審查。</p>
          <div class="compare-grid">
            <article class="compare-card">
              <header><h3>對話 Chat</h3><span>逐輪引導</span></header>
              <dl>
                <div><dt>適用目的</dt><dd>提問、討論、起草、分析、反覆修改。</dd></div>
                <div><dt>誰主導</dt><dd>你控制每輪需求並檢查結果。</dd></div>
                <div><dt>資料與工具</dt><dd>上傳核准附件，使用已授權連接器及支援的工具。</dd></div>
                <div><dt>交付方式</dt><dd>回答、草稿、表格或下載檔案。</dd></div>
                <div><dt>額度與資安</dt><dd>簡單問答通常較省用量；輸入前審查資料，核對來源。</dd></div>
              </dl>
            </article>
            <article class="compare-card cowork">
              <header><h3>Cowork</h3><span>委派完整成果</span></header>
              <dl>
                <div><dt>適用目的</dt><dd>多份檔案、跨工具與需要多步驟的工作。</dd></div>
                <div><dt>誰主導</dt><dd>你訂目標、範圍及限制；AI 規劃、執行與回報。</dd></div>
                <div><dt>資料與工具</dt><dd>在核准環境內讀寫指定資料夾、使用連接工具。</dd></div>
                <div><dt>交付方式</dt><dd>完整工作成果及可供核對的活動紀錄。</dd></div>
                <div><dt>額度與資安</dt><dd>複雜工作通常較耗量；限縮操作範圍，人工核准重要動作。</dd></div>
              </dl>
            </article>
          </div>
        </div>
      </details>
    </div>
  </section>
</template>
