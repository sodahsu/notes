<script setup>
import Btn from "../Btn.vue";
import Callout from "../Callout.vue";
import Chapter from "../Chapter.vue";
import Fold from "../Fold.vue";
import Flow from "../Flow.vue";
</script>
<template>
<Chapter id="designer" group="每天怎麼用" title="設計師工作法" subtitle="不用先變工程師，先學會「指、看、改、驗」">

      <Flow label="設計師的七個步驟，橘色要由你判斷" :steps="['開工作樹（Worktree，這份工作專用的獨立資料夾）', 'AI 讀規格', '打開預覽', '點要改處（Design Mode）', '看畫面|human', '看修改對照|human', '手機再看|human']" />
      <Callout><b>橘色步驟別交給 AI。</b>哪些修改能收，由你決定。</Callout>
      <div class="cta-row mt-3 flex flex-wrap gap-4"><Btn href="#mobile">手機與裝置測試指南 →</Btn></div>
      <Fold title="設計師最常用的 4 個功能">
        <div class="role">
          
          <ol>
            <li><b>Worktree：</b>功能不要互相踩。</li>
            <li><b>Design Mode：</b>看到哪裡怪，就點哪裡。</li>
            <li><b>Diff：</b>不要只聽 AI 說完成。</li>
            <li><b>Device Emulation：</b>快速檢查 RWD / 手機版。</li>
          </ol>
        </div>
        </Fold>
      </Chapter>


</template>
