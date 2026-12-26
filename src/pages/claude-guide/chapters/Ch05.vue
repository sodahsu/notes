<script setup>
import Chapter from './Chapter.vue';
import LabTable from './LabTable.vue';
import PromptBox from './PromptBox.vue';
import RoleContext from './RoleContext.vue';
import ScreenGuide from './ScreenGuide.vue';

const steps05 = [
  '＋：選取附件',
  '確認檔名及內容',
  '提交前再次核對資料敏感性',
];

const prompt1 = '請只依這份附件整理：① 文件目的；② 三個重點；③ 需要行政處理的事項；④ 期限與負責人。找不到就填「待確認」，並標示原文所在的頁面或段落。';
</script>

<template>
  <Chapter
    id="ch5"
    num="05"
    stage="初階"
    title="附件、資料安全與基本驗收"
    check="能用核准的測試附件整理重點，核對原文並辨識敏感資料。"
  >
    <ScreenGuide no="05" title="上傳檔案與查核" :steps="steps05" href="https://support.claude.com/en/articles/8241126" />
    <h3 id="ch5-s1" class="heading-2">1. 讓 Claude 閱讀附件</h3>
    <ol class="steps">
      <li>先確認這份檔案可以傳到外部 AI 服務；必要時改用去識別化的副本。</li>
      <li>「＋」裡選<b>新增檔案或相片</b>，或直接拖進對話。</li>
      <li>附件出現後，說明要怎麼讀、輸出什麼。</li>
    </ol>
    <PromptBox :text="prompt1" />
    <p class="normal">格式：PDF、DOCX、CSV、TXT、圖片等；XLSX 要帳號開啟程式碼執行與檔案建立才能讀。掃描檔和圖表可能讀不全，要回去看原檔。</p>
    <h3 id="ch5-s2" class="heading-2">2. 上傳前先判斷資料是否可以使用</h3>
    <LabTable labelledby="ch5-s2">
      <table>
        <thead>
          <tr>
            <th scope="col">資料類型</th>
            <th scope="col">處理方式</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td data-label="資料類型">公開或虛構的練習資料</td>
            <td data-label="處理方式">可用於練習。</td>
          </tr>
          <tr>
            <td data-label="資料類型">公司內部資料</td>
            <td data-label="處理方式">先確認公司 AI 使用規範及授權；不明確就不傳。</td>
          </tr>
          <tr>
            <td data-label="資料類型">個資、薪資、人事、未公開標案或合約</td>
            <td data-label="處理方式">不得任意上傳；要明確核准並符合資料治理。</td>
          </tr>
          <tr>
            <td data-label="資料類型">密碼、驗證碼、API 金鑰</td>
            <td data-label="處理方式">不要輸入或上傳；只走核准的授權流程。</td>
          </tr>
        </tbody>
      </table>
    </LabTable>
    <h3 id="ch5-s3" class="heading-2">3. 初階實作與驗收</h3>
    <p class="normal">用第 4 章的會議筆記產出會議紀錄和提醒 Email，再請 Claude 檢查兩份是否一致。</p>
    <ul>
      <li>看得懂 5 小時和每週額度。</li><li>認得出哪些資料不該上傳。</li>
      <li>會檢查日期、姓名、金額、決議和缺漏，不直接照貼送出。</li>
    </ul>
    <div class="v2-block">
      <h3 id="ch5-s4">附件失敗怎麼辦</h3>
      <ul>
        <li>格式、大小、數量限制以<a href="https://support.claude.com/en/articles/8241126" rel="noopener noreferrer" target="_blank">官方附件限制</a>和帳號畫面為準。</li>
        <li>上傳失敗時，檢查檔案有沒有壞掉，再看格式、網路和額度。</li>
        <li>不要改用私人帳號，也不要丟到不明的轉檔網站。</li>
        <li>可以用核准的本機工具轉成 CSV/TXT，或換一個小的虛構檔案。</li>
      </ul>
    </div>
    <RoleContext chapter="5" />
  </Chapter>
</template>
