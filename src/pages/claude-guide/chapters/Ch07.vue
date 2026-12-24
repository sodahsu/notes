<script setup>
import Chapter from './Chapter.vue';
import ChapterGrid from '../ChapterGrid.vue';
import ChapterPic from '../ChapterPic.vue';
import PromptBox from './PromptBox.vue';
import RoleContext from './RoleContext.vue';
import Ch07Pic from '../art/Ch07Pic.vue';

const prompt1 = '請比對附件 A（舊版）與 B（新版），依「項目｜舊版｜新版｜差異｜行政影響｜原文位置」製作表格。區分新增、刪除、修改。只依附件內容，不確定時標記待確認。';

const prompt2 = '請分析附件中的到貨資料。先列出欄位、資料筆數、空白與重複資料，再依到貨狀態統計數量，另列出未到貨品項。不修改原始資料；請說明統計方式。若功能允許，產出可下載的 XLSX。';

const prompt3 = '請搜尋官方網站，整理我指定的公開作業規定。列出發布單位、更新日期、原文連結及重點，並區分已確認資訊與尚未確認的事項。';

const prompt4 = '依已確認的內容製作一份正式行政報告，包含標題、摘要、現況、待辦及附件說明。若帳號支援，請輸出可編輯的 Word 檔；不支援時，提供可複製的完整文字。';
</script>

<template>
  <Chapter
    id="ch7"
    num="07"
    stage="進階"
    title="文件比對、試算表與資料查證"
    check="能從兩份練習文件列出差異並核對原文位置。"
  >
    <ChapterGrid kind="picLast">
      <div>
        <p class="path"><strong>介面對照：</strong>聊天 → ＋ → 選取核准附件</p>
        <div class="v2-block">
          <h3 id="ch7-s1">可下載的文件與試算表實作</h3>
          <p>下載對應兩個版本／兩份 CSV，再複製提示詞；比對原文段落或欄位，查看參考答案。</p>
        </div>
      </div>
      <ChapterPic><Ch07Pic /></ChapterPic>
    </ChapterGrid>
    <ChapterGrid kind="scenes">
      <div>
        <PromptBox heading="情境 A｜比對兩份文件" level="h3" heading-id="ch7-s2" :text="prompt1" />
        <p class="normal">驗收：抽查變更前後的原文，確認頁碼、條款與差異方向。不要把 AI 的解讀當成主管決議。</p>
      </div>
      <div>
        <PromptBox heading="情境 B｜整理 Excel 或 CSV 資料" level="h3" heading-id="ch7-s3" :text="prompt2" />
        <p class="normal">驗收：在 Excel 開啟檔案，核對總筆數、合計、欄位及公式；注意日期格式、前導零與重複資料。不要直接覆蓋原檔。</p>
      </div>
      <div>
        <PromptBox heading="情境 C｜查詢公開規定與最新資訊" level="h3" heading-id="ch7-s4" :text="prompt3" />
        <p class="normal">驗收：點開官方來源，確認生效日期及適用範圍。若無法啟用網路搜尋，請自行提供官方資料，不讓 Claude 猜測最新規定。</p>
      </div>
      <div>
        <PromptBox heading="情境 D｜產出 Word、Excel、簡報或 PDF" level="h3" heading-id="ch7-s5" :text="prompt4" />
        <p class="normal">驗收：下載後用原生軟體開啟，檢查版面、資料完整性與公式。依公司規定儲存、命名及送審。</p>
      </div>
    </ChapterGrid>
    <p class="small">功能不能用時，改用純文字、CSV 或手動整理。</p>
    <RoleContext chapter="7" />
  </Chapter>
</template>
