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
    <p class="path"><strong>介面對照：</strong>從新對話交辦（舊版先選 Cowork） → 選擇專案／資料夾 → 檢查權限與執行紀錄</p>
    <ScreenGuide no="07" title="交辦多步驟工作" :steps="steps07" href="https://academy.claude.com/zh-TW/tutorials/get-started-in-claude-cowork-in-three-steps" />
    <p class="subtitle">交辦時說清楚三件事：要什麼成果、什麼格式、用哪些資料。</p>
    <h3 id="ch8-s1" class="heading-2">1. 提問與交辦有什麼不同？</h3>
    <p class="normal">向 Claude 提問是由你逐輪引導；交辦是由你訂目標與限制，Claude 執行多步驟工作並回報。</p>
    <p class="normal">提問和交辦的完整比較，見<a href="#compare">「什麼時候提問，什麼時候交辦？」</a></p>
    <h3 id="ch8-s2" class="heading-2">同一情境：整理本月到貨紀錄</h3>
    <p class="normal">提問：上傳一份練習 CSV，請 Claude 整理未到貨清單，再追問「補上數量與狀態」。確認後自行下載或複製結果。</p>
    <p class="normal">交辦：指定含多份練習 CSV 的資料夾，要求先盤點、合併及檢查重複，再將報表與未到貨清單儲存到 output 子資料夾；完成後核對。</p>
    <p class="small">交辦也不能保證成功，不會因為選擇較強模型就獲得更多資料權限。</p>
    <p class="small"><a href="https://academy.claude.com/zh-TW/tutorials/choosing-between-claude-cowork-or-chat" rel="noopener noreferrer" target="_blank">官方比較教學（舊版 Chat 與 Cowork）</a></p>
    <h3 id="ch8-s3" class="heading-2">2. 第一次交辦工作</h3>
    <ol class="steps">
      <li><p>開啟公司核准的付費帳號，從新對話描述完整任務。</p><p>若訊息框還有 Chat、Cowork 兩個選項，先選 Cowork。</p></li>
      <li><p>首次使用可依畫面引導設定（官方也提供 /setup-claude）。</p><p>本機檔案請使用桌面版，在提示欄選擇專案或資料夾。</p><p>僅授權練習資料夾並備份原檔。</p></li>
      <li><p>在訊息框把權限設為<b>手動（Manual）</b>，讓 Claude 動作前先問你。</p><p>設定會套用整個對話，個人方案與 Team 的預設正逐步改為自動（Auto），開始前先看一眼。</p><p>在指令中明訂交付物、資料範圍、不可操作事項及必須停下確認的步驟。</p></li>
      <li><p>檢查計畫、側邊活動紀錄及任何權限要求。</p><p>超出範圍、覆寫、外傳或刪除時停止，不任意核准。</p></li>
      <li>完成後查看實際輸出位置，開啟報表，核對來源、筆數、重複資料、公式及原始檔是否完整。</li>
    </ol>
    <p class="small">安全指示和 Skill 只是提醒，不是強制阻擋。</p>
    <h3 id="ch8-s4" class="heading-2">3. 實作｜多份到貨資料整理</h3>
    <PromptBox :text="prompt1" />
    <p class="small">多步驟執行通常較耗額度。長任務可在雲端繼續跑；用到電腦上的檔案或 App 時，Claude Desktop 要開著。</p>
    <p class="small"><a href="https://academy.claude.com/zh-TW/tutorials/get-started-in-claude-cowork-in-three-steps" rel="noopener noreferrer" target="_blank">官方入門三步驟（舊版 Cowork 畫面）</a></p>
    <div class="v2-block">
      <h3 id="ch8-s5">你的畫面是新版還是舊版？</h3>
      <p>Claude 畫面沒有 Chat／Cowork 選項的是新版，還看得到這兩個選項的是舊版。</p>
      <div class="compare-grid v2-compare">
        <article class="compare-card">
          <header>
            <h4>新版</h4>
          </header>
          <div class="v2-pad">
            <p>從新對話直接描述工作；簡短文書就提問，跨工具任務交代交付物、資料範圍與停止點。</p>
            <p>原本的 Cowork 任務、專案、連接器與 Skill 會保留，一起列在 Recents。</p>
            <p>在訊息框檢查權限，練習選 Manual。Auto 有自動安全檢查，但仍可能漏掉有風險的動作；工具設為 Always allow 時會直接執行。</p>
          </div>
        </article>
        <article class="compare-card">
          <header>
            <h4>舊版</h4>
          </header>
          <div class="v2-pad">
            <p>官方分批推出，不用自己啟用；Team、Enterprise 要看公司是否開啟。</p>
            <p>交辦時選專用練習資料夾，再確認權限模式、提出計畫、執行與查看成果。</p>
            <p>沒有對應功能或資料夾權限時，改用附件＋逐輪對話，不繞過管理員設定。</p>
          </div>
        </article>
      </div>
      <p><a href="https://support.claude.com/en/articles/16761823" rel="noopener noreferrer" target="_blank">官方：Chat 與 Cowork 合併說明</a></p>
      <p><strong>實作：</strong></p>
      <ol class="steps">
        <li>在本頁職務案例下載 ZIP 並解壓。</li>
        <li><p>只授權解壓後的專用父資料夾，內含 input 與 output。不要只授權 input 然後要求寫入同層 output。</p><p>若無法安全授權，停止並改用上傳附件提問。</p></li>
        <li>確認原檔筆數、內容及輸出位置。</li>
        <li>完成後撤銷不再需要的資料夾權限（依 App／作業系統提供方式）。</li>
      </ol>
    </div>
    <RoleContext chapter="8" />
  </Chapter>
</template>
