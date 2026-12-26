<script setup>
import Chapter from './Chapter.vue';
import PromptBox from './PromptBox.vue';
import RoleContext from './RoleContext.vue';
import ScreenGuide from './ScreenGuide.vue';

const steps07 = [
  '新版沒有這個選項，直接輸入；舊版選 Cowork',
  '限定測試資料夾',
  '選手動核准（Manual）',
  '送出後監看與審查結果',
];

const prompt1 = '請讀取已授權的練習資料夾內所有到貨 CSV。先列出檔名、欄位、總筆數及疑似重複資料；等我確認後，再將資料整理成一份 Excel 報表及未到貨清單，輸出至 output 子資料夾。不得修改、移動或刪除原始檔案，不得連接其他資料夾或對外傳送資料。';
</script>

<template>
  <Chapter
    id="ch8"
    num="08"
    stage="進階"
    title="交辦工作：讓 Claude 完成多步驟任務"
    check="能說明提問與交辦的差別；用同一組虛構資料比較兩種方式；核對輸出、原檔及權限紀錄。"
  >
    <ScreenGuide no="07" title="交辦多步驟工作" :steps="steps07" href="https://academy.claude.com/zh-TW/tutorials/get-started-in-claude-cowork-in-three-steps" />
    <p class="subtitle">交辦時說清楚三件事：要什麼成果、什麼格式、用哪些資料。</p>
    <h3 id="ch8-s1" class="heading-2">1. 提問與交辦有什麼不同？</h3>
    <p class="normal">一問一答用提問；檔案多、步驟多就交辦。詳見<a href="#compare">提問或交辦</a>。</p>
    <h3 id="ch8-s2" class="heading-2">同一情境：整理本月到貨紀錄</h3>
    <p class="normal">提問：上傳一份練習 CSV，請它列未到貨清單，再追問「補上數量與狀態」。結果由你自己下載或複製。</p>
    <p class="normal">交辦：指定一個放了幾份練習 CSV 的資料夾，請它盤點、合併、查重複，再把報表和清單存到 output。</p>
    <p class="small"><a href="https://academy.claude.com/zh-TW/tutorials/choosing-between-claude-cowork-or-chat" rel="noopener noreferrer" target="_blank">官方比較教學（舊版 Chat 與 Cowork）</a></p>
    <h3 id="ch8-s3" class="heading-2">2. 第一次交辦工作</h3>
    <ol class="steps">
      <li><p>用公司核准的付費帳號開新對話，把整件工作講清楚。</p><p>寫明要交什麼、能看哪些資料、不能做什麼、哪幾步先停下來問你。</p><p class="small">換到新版後，原本的 Cowork 任務、專案、連接器和 Skill 留在 Recents。</p></li>
      <li><p>要用電腦檔案就開桌面版，在輸入框選資料夾。僅授權練習資料夾並備份原檔。</p><p class="small">第一次可照畫面引導，或用 /setup-claude。</p></li>
      <li><p>權限設為<b>手動（Manual）</b>，讓 Claude 動作前先問你。</p><p class="small">這個設定管整個對話。個人和 Team 方案的預設正在改成自動（Auto）：它會做安全檢查，但可能漏掉危險動作。設成 Always allow 的工具，不會先問就執行。</p></li>
      <li><p>看它的計畫、活動紀錄和權限要求。一出現超出範圍、覆寫、外傳或刪除，就停下來。</p><p>沒有這個功能或權限，就改用上傳附件的對話，不要繞過管理員。</p></li>
      <li>打開報表核對來源、筆數、重複和公式，也確認原檔沒有被改或刪。</li>
    </ol>
    <p class="small">安全指示和 Skill 只是提醒，不是強制阻擋。</p>
    <h3 id="ch8-s4" class="heading-2">3. 實作｜多份到貨資料整理</h3>
    <PromptBox :text="prompt1" />
    <p class="small">長任務可以在雲端跑；如果用到電腦裡的檔案或 App，Claude Desktop 要開著。</p>
    <p class="small"><a href="https://academy.claude.com/zh-TW/tutorials/get-started-in-claude-cowork-in-three-steps" rel="noopener noreferrer" target="_blank">官方入門三步驟（舊版 Cowork 畫面）</a></p>
    <p class="small"><a href="https://support.claude.com/en/articles/16761823" rel="noopener noreferrer" target="_blank">官方：Chat 與 Cowork 合併說明</a></p>
    <p><strong>實作：</strong></p>
    <ol class="steps">
      <li>下載職務案例 ZIP 並解壓。</li>
      <li><p>授權時，選包含 input 和 output 的父資料夾，不是只選 input。</p><p>無法安全授權就改用上傳附件提問。</p></li>
      <li>核對原檔筆數、內容和輸出位置。</li>
      <li>做完撤銷資料夾權限。</li>
    </ol>
    <RoleContext chapter="8" />
  </Chapter>
</template>
