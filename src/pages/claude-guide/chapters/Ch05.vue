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
    <p class="path"><strong>介面對照：</strong>聊天 → ＋（附件）→ 新增測試檔案</p>
    <ScreenGuide no="05" title="上傳檔案與查核" :steps="steps05" href="https://support.claude.com/en/articles/8241126" />
    <p class="subtitle">Claude 是協助整理與起草的工具，最後仍由行政人員確認。</p>
    <h3 id="ch5-s1" class="heading-2">1. 讓 Claude 閱讀附件</h3>
    <ol class="steps">
      <li>先確認檔案可以上傳至外部 AI 服務，必要時使用去識別化副本。</li>
      <li>在聊天輸入框按「＋」，選擇<b>新增檔案或相片</b>，或把檔案拖到對話中。</li>
      <li>確認附件已加入後，清楚指定希望 Claude 如何閱讀與輸出。</li>
    </ol>
    <PromptBox :text="prompt1" />
    <p class="normal">常用格式：PDF、DOCX、CSV、TXT、圖片等。XLSX 須視帳號的程式碼執行與檔案建立功能而定。掃描文件、圖片及圖表可能辨識不完整，務必回看原檔。</p>
    <h3 id="ch5-s2" class="heading-2">2. 上傳前先判斷資料是否可以使用</h3>
    <LabTable>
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
            <td data-label="處理方式">可用於練習，不需使用真實同仁或客戶資料。</td>
          </tr>
          <tr>
            <td data-label="資料類型">公司內部資料</td>
            <td data-label="處理方式">先確認公司 AI 使用規範及授權；不明確就不傳。</td>
          </tr>
          <tr>
            <td data-label="資料類型">個資、薪資、人事、未公開標案或合約</td>
            <td data-label="處理方式">不得任意上傳。僅在明確核准、符合資料治理要求的情況下處理。</td>
          </tr>
          <tr>
            <td data-label="資料類型">密碼、驗證碼、API 金鑰</td>
            <td data-label="處理方式">不要輸入或上傳；憑證僅可由核准的安全授權流程處理。</td>
          </tr>
        </tbody>
      </table>
    </LabTable>
    <h3 id="ch5-s3" class="heading-2">3. 初階實作與驗收</h3>
    <p class="normal">練習：以第 4 章的會議筆記，產出會議紀錄與一封提醒 Email。再要求 Claude 檢查兩份內容是否一致。</p>
    <ul>
      <li>能獨立開啟新對話、描述需求及選擇適當模型與推理程度。</li>
      <li>能修改 Claude 的回答及整理成指定格式。</li>
      <li>能查看 5 小時及每週額度，並辨識不該上傳的資料。</li>
      <li>能檢查日期、姓名、金額、決議及缺漏，不直接照貼送出。</li>
    </ul>
    <div class="v2-block">
      <h3 id="ch5-s4">附件失敗怎麼辦</h3>
      <ul>
        <li>上傳前看支援格式、大小與數量，以<a href="https://support.claude.com/en/articles/8241126" rel="noopener noreferrer" target="_blank">官方附件限制</a>及帳號畫面為準。</li>
        <li>若失敗，先檢查檔案是否損毀、格式是否支援、網路與額度。</li>
        <li>不要改用私人帳號或不明轉檔網站。</li>
        <li>可用核准的本機工具轉成 CSV/TXT，或先用更小的虛構檔案練習。</li>
      </ul>
    </div>
    <RoleContext chapter="5" />
  </Chapter>
</template>
