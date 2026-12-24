<script setup>
import Callout from "../Callout.vue";
import Chapter from "../Chapter.vue";
import Lead from "../Lead.vue";
import Road from "../art/Road.vue";
import Glyph from "../art/Glyph.vue";
</script>
<template>
<Chapter id="planning" title="計畫與規格" description="從需求到驗收的六步，附計畫提示詞">
      <Lead>
        <template #pic><Road /></template>
        <Callout><b>橘色兩站由人來做。</b>AI 不能代替 PM、SA 或業務負責人核准。</Callout>
        <p>只分析文件，不必開工作樹。要改版控檔案、開發或測試，才依權限開。</p>
        <p>Planning（先計畫再做）是工作方法，不是 Orca 內建功能。</p>
      </Lead>
      <div class="grid gap-4 md:grid-cols-[3fr_2fr] md:items-start md:gap-x-8">
        <ul class="list-none! space-y-3 pl-0! md:order-2">
          <li class="flex gap-3 border-t border-line-soft pt-3">
            <Glyph name="solo" label="示意圖：一個 AI 看一份文件。" class="w-20 self-start md:w-28" />
            <div><strong>簡單任務｜Solo</strong><p class="mt-1">一個 AI 查完，列出怎麼改。適合小改文件、修一個畫面問題，不用硬多開 AI。</p></div>
          </li>
          <li class="flex gap-3 border-t border-line-soft pt-3">
            <Glyph name="recon" label="示意圖：三個 AI 只讀同一份文件。" class="w-20 self-start md:w-28" />
            <div><strong>複雜分析｜Recon Fleet</strong><p class="mt-1">幾個只讀不改的 AI，分頭看需求、流程、技術、測試。一個 AI 彙整，先不改檔。</p></div>
          </li>
          <li class="flex gap-3 border-t border-line-soft pt-3">
            <Glyph name="folders" label="示意圖：三個 AI 各在自己的工作樹。" class="w-20 self-start md:w-28" />
            <div><strong>獨立功能｜Worktree Fleet</strong><p class="mt-1">功能能分開驗收、檔案不重疊，才各開工作樹。同一功能的畫面、假資料、互動放一起。</p></div>
          </li>
        </ul>
        <div class="prompt min-w-0">
        <div class="label">通用 Planning 提示詞｜先貼給 Agent，確認後才開工</div>
        <pre>你是這次工作的計畫協調者，現在只做唯讀分析，不能修改程式、文件或 Git。
先檢查我提供的需求來源、現況、既有規格及可取得的專案證據。
請輸出：
1. 目標、非目標、已確認的依據
2. 需求與目前行為的差距
3. 建議步驟、相依關係、負責角色及交付物
4. 必須修改／不可修改的範圍
5. 待確認的業務規則、風險及替代方案
6. 每一階段的驗收方式與決策者
7. 建議使用 Solo、唯讀並行分析或 Worktree 多代理的原因
把「已確認」「推論」「待確認」分開，不得把 AI 猜測寫成正式規格。
最後標示：計畫完成，尚未執行。等待人工核准。</pre>
        </div>
      </div>
      </Chapter>
</template>
