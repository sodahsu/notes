<script setup>
import Btn from "../Btn.vue";
import Chapter from "../Chapter.vue";
import Steps from "../Steps.vue";
const steps = [
  { pic: 'worktree', alt: '開一個新的資料夾', text: '開工作樹（Worktree），功能不互相踩' },
  { pic: 'read', alt: 'AI 讀一份規格', text: 'AI 讀規格' },
  { pic: 'screen', alt: '瀏覽器裡的預覽畫面', text: '打開預覽' },
  { pic: 'point', alt: '游標圈出畫面上要改的地方', text: 'Design Mode：哪裡怪就點哪裡' },
  { pic: 'look', alt: '你在看電腦畫面', text: '你看畫面', human: true },
  { pic: 'review', alt: '你在比對修改前後', text: '看修改對照（Diff），別只聽 AI 說完成', human: true },
  { pic: 'phonecheck', alt: '你用手機檢查', text: '換手機尺寸再看一次（Device Emulation）', human: true },
];
</script>
<template>
<Chapter id="designer" title="設計師工作法" description="從打開預覽到手機檢查的七步">
      <Steps label="設計師的七個步驟，橘色要由你判斷" :steps="steps">
        <p><b>橘色三步自己做，別交給 AI。</b></p>
        <p><a class="inline-flex min-h-11 items-center underline underline-offset-4" href="#mobile">手機與裝置測試指南 →</a></p>
        <p><a class="inline-flex min-h-11 items-center underline underline-offset-4" href="workflow.html#first">照著做一次，附兩段提示詞 →</a></p>
      </Steps>
      </Chapter>
</template>
