<script setup>
import Chapter from './Chapter.vue';
import ChapterGrid from '../ChapterGrid.vue';
import ChapterPic from '../ChapterPic.vue';
import PromptBox from './PromptBox.vue';
import RoleContext from './RoleContext.vue';
import Ch04Pic from '../art/Ch04Pic.vue';

const prompt1 = `請幫我【完成任務】。
參考資料：【貼上已核准的內容】。
要求：【語氣、字數、對象、不得自行補充的事項】。
請輸出：【Email／條列／表格／待辦清單】。`;

const prompt2 = '請將以下內容寫成給全體同仁的內部公告：12/10 上午 10:00 進行消防演練，請於 9:55 到大廳集合。語氣清楚友善，包含標題、時間、地點及注意事項。未提供的資訊不要自行補充。';

const prompt3 = '請將這段文字改成自然、禮貌、符合台灣用語的行政通知，保留原意，不要新增承諾：「請各單位盡快回覆附件，未回覆會影響後續作業。」';

const prompt4 = '依以下筆記整理會議紀錄，分成討論事項、已確認決議、待辦事項。待辦以「事項｜負責人｜期限」表格呈現；沒有提供的資訊填「待確認」。筆記：下週教育訓練由行政安排場地，資訊組確認設備，日期待主管確認。';

const prompt5 = '請把以下資料整理成表格，欄位為物品、數量、狀態，不要自行增加內容：A4 紙 10 包已到貨；原子筆 20 支待到貨；資料夾 15 個已到貨。';
</script>

<template>
  <Chapter
    id="ch4"
    num="04"
    stage="初階"
    title="讓 Claude 聽懂你的工作需求"
    check="能用四要素完成一封公告，再依需要追問修改。"
  >
    <h3 id="ch4-s1" class="heading-2">1. 基本提示詞公式</h3>
    <ChapterGrid kind="picFirst">
      <ChapterPic><Ch04Pic /></ChapterPic>
      <PromptBox :text="prompt1" />
    </ChapterGrid>
    <h3 id="ch4-s2" class="heading-2">2. 日常行政情境｜可以直接複製練習</h3>
    <ChapterGrid kind="pair">
      <PromptBox heading="情境 A｜撰寫 Email 或公告" :text="prompt2" />
      <PromptBox heading="情境 B｜文字潤稿" :text="prompt3" />
      <PromptBox heading="情境 C｜整理會議紀錄" :text="prompt4" />
      <PromptBox heading="情境 D｜資料整理" :text="prompt5" />
    </ChapterGrid>
    <h3 id="ch4-s3" class="heading-2">3. 回答不理想時，直接追問</h3>
    <p class="normal">「改成主管閱讀的版本」、「縮短到 5 個重點」、「列出仍需確認的資訊」、「保留日期及金額，重新整理成表格」。不必重打一遍全部需求。</p>
    <RoleContext chapter="4" />
  </Chapter>
</template>
