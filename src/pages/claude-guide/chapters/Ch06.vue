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
    <ScreenGuide no="06" title="專案與固定指示" :steps="steps06" href="https://support.claude.com/en/articles/9519177" />
    <h3 id="ch6-s1" class="heading-2">1. 使用專案（Projects）整理同類工作</h3>
    <ol class="steps">
      <li>打開專案（Projects）頁：<a href="https://claude.ai/projects" rel="noopener noreferrer" target="_blank">https://claude.ai/projects</a></li>
      <li>命名「行政通知與會議紀錄」，確認可見性與分享權限。</li>
      <li>把下方規則放進專案指示；沒有這個功能，就貼在新對話的第一則訊息。</li>
      <li>上傳核准的範本，之後同類工作在專案裡開新對話。</li>
    </ol>
    <PromptBox :text="prompt1" />
    <p class="small">檔案放進專案，不代表你有權上傳或分享它。</p>
    <h3 id="ch6-s2" class="heading-2">2. 建立可重複使用的提示詞範本</h3>
    <LabTable labelledby="ch6-s2">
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
    <p class="normal">請它照順序做：整理事實 → 寫草稿 → 檢查。某一步有錯，先改好再往下。</p>
    <div class="v2-block">
      <h3 id="ch6-s4">新版 Projects、記憶與分享</h3>
      <ul>
        <li><b>新版專案（Beta）</b>逐步開放。主對話可以拆成幾條同時進行，它們共用專案指示；在雲端跑的那幾條，也能用專案的記憶和檔案。</li>
        <li>新版目前只有建立者能用；舊版分享依方案。</li>
        <li>舊版要關掉記憶：在專案頁的 Memory 關閉 Use account memory（使用帳號記憶），或在送出第一則訊息前，從「＋」關掉 Memory（有的話）。</li>
        <li>開新任務前，先檢查專案知識、指示和記憶設定。</li>
        <li>不得將機密放在未核准的共享區。</li>
      </ul>
      <p><a href="https://support.claude.com/en/articles/9517075" rel="noopener noreferrer" target="_blank">官方 Projects</a> · <a href="https://support.claude.com/en/articles/9519177" rel="noopener noreferrer" target="_blank">記憶與管理</a>。</p>
      <p>練習：</p>
      <ol class="steps">
        <li>拿你職務的一個案例建專案，加入虛構附件和輸出規則。</li>
        <li>舊版就開兩個新對話，新版就交辦兩項任務，再檢查是不是都照規則做。</li>
      </ol>
    </div>
    <RoleContext chapter="6" />
  </Chapter>
</template>
