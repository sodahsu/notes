<script setup>
import Chapter from './Chapter.vue';
import LabTable from './LabTable.vue';
import PromptBox from './PromptBox.vue';
import RoleContext from './RoleContext.vue';
import ScreenGuide from './ScreenGuide.vue';

const steps06 = [
  '專案',
  '新增專案',
  '建立行政週報練習專案',
  '專案指示：固定輸出規則',
];

const prompt1 = `你是行政文書助手。請使用台灣繁體中文，語氣專業且自然。
1. 依我提供的資料及核准範本處理，不自行編造日期、金額、姓名或規定。
2. 資訊不足時標記「待確認」。
3. 會議紀錄須區分討論、決議及待辦；Email 須有主旨。
4. 最後列出需要人工確認的事項，不代替我核准或發送。`;
</script>

<template>
  <Chapter
    id="ch6"
    num="06"
    stage="進階"
    title="建立自己的工作助手"
    check="能建立專案或固定提示詞，確認可見性及使用範圍。"
  >
    <p class="path"><strong>介面對照：</strong>專案（Projects）→ 新增專案</p>
    <ScreenGuide no="06" title="專案與固定指示" :steps="steps06" href="https://support.claude.com/en/articles/9519177" />
    <h3 id="ch6-s1" class="heading-2">1. 使用專案（Projects）整理同類工作</h3>
    <p class="normal">例如建立「行政通知與會議紀錄」專案，把可使用的公告範本、會議紀錄格式、核准的作業流程放在同一個工作區。</p>
    <ol class="steps">
      <li>在側邊選單進入<b>專案（Projects）</b>，或開啟 <a href="https://claude.ai/projects" rel="noopener noreferrer" target="_blank">https://claude.ai/projects</a>。</li>
      <li>新增專案，命名為「行政通知與會議紀錄」，先確認專案的可見性與分享權限。</li>
      <li><p>若介面提供專案指示，加入下方規則。</p><p>沒有該功能時，將規則貼在每次新對話的第一則訊息。</p></li>
      <li><p>上傳公司已核准的範本。</p><p>日後在該專案中開新對話處理同類任務。</p></li>
    </ol>
    <PromptBox :text="prompt1" />
    <p class="small">專案是整理工作的工具，不代表資料自動獲得上傳或分享授權。</p>
    <h3 id="ch6-s2" class="heading-2">2. 建立可重複使用的提示詞範本</h3>
    <LabTable>
      <table>
        <thead>
          <tr>
            <th scope="col">範本</th>
            <th scope="col">固定輸出</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td data-label="範本">會議紀錄整理</td>
            <td data-label="固定輸出">會議資訊、討論、決議、待辦、缺漏。</td>
          </tr>
          <tr>
            <td data-label="範本">行政公告撰寫</td>
            <td data-label="固定輸出">標題、對象、時間、地點、行動事項。</td>
          </tr>
          <tr>
            <td data-label="範本">每週工作彙整</td>
            <td data-label="固定輸出">已完成、進行中、待協調、下週重點。</td>
          </tr>
          <tr>
            <td data-label="範本">文件檢查</td>
            <td data-label="固定輸出">錯字、不一致、缺少資料、需人工核對。</td>
          </tr>
        </tbody>
      </table>
    </LabTable>
    <h3 id="ch6-s3" class="heading-2">3. 多步驟工作，不要只要求「幫我完成」</h3>
    <p class="normal">先請 Claude 整理事實，再產出草稿，最後檢查結果。若第一步就有錯誤，先修正再繼續，避免錯誤一路帶入正式文件。</p>
    <div class="v2-block">
      <h3 id="ch6-s4">新版 Projects、記憶與分享</h3>
      <ul>
        <li><b>新版專案（Beta）</b>逐步開放：以一個主對話拆出平行工作執行緒，共用專案指示；雲端執行緒可使用專案記憶與檔案。</li>
        <li>新版專案目前為建立者私人使用；舊版專案的分享能力依方案而異。</li>
        <li>舊版可在專案頁 Memory 關閉 Use account memory（使用帳號記憶），或在新對話第一則訊息前從「＋」關閉 Memory（如提供）。</li>
        <li>開新任務前確認實際專案知識、指示與記憶設定。</li>
        <li>不得將機密放在未核准的共享區。</li>
      </ul>
      <p><a href="https://support.claude.com/en/articles/9517075" rel="noopener noreferrer" target="_blank">官方 Projects</a> · <a href="https://support.claude.com/en/articles/9519177" rel="noopener noreferrer" target="_blank">記憶與管理</a>。</p>
      <p>練習：</p>
      <ol class="steps">
        <li>以本職務一個案例建立專案，加入虛構附件與固定輸出規則。</li>
        <li>舊版開兩個新對話，新版則交辦兩項獨立任務。</li>
        <li>檢查是否都使用指定規則。</li>
      </ol>
      <p>缺少專案功能時，改用新對話貼同樣的指示。</p>
    </div>
    <RoleContext chapter="6" />
  </Chapter>
</template>
