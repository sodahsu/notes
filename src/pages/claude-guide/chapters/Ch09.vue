<script setup>
import Chapter from './Chapter.vue';
import PromptBox from './PromptBox.vue';
import ScreenGuide from './ScreenGuide.vue';

const steps08 = [
  'Code 分頁',
  '本機：本機測試',
  '指定測試資料夾',
  '先選「規劃」或適用的核准模式',
];

const prompt1 = '請先規劃一個離線 HTML 小工具，讓我手動選取練習用 CSV，檢查「item（品項）、qty（數量）、status（狀態）」英文欄位是否齊全，列出缺值與 qty 非數字的異常。只讀取我選取的測試檔案，不修改原檔，不上傳資料、不連外、不安裝套件。先列出計畫、預計新增檔案與測試案例，等我核准再建立。';
</script>

<template>
  <Chapter
    id="ch9"
    num="09"
    stage="進階"
    title="Claude Code：建立小型工作工具"
    check="能說明規劃、手動核准的用途；取得 IT 核准後才測試工具。"
  >
    <p class="path"><strong>介面對照：</strong>Claude 桌面版 → Code → 本機 → 規劃／手動核准</p>
    <ScreenGuide no="08" title="Claude Code：先規劃再執行" :steps="steps08" href="https://code.claude.com/docs/en/desktop-quickstart" />
    <p class="subtitle">不必先會寫程式；但涉及執行程式與本機檔案，須比一般對話更嚴格地控管。</p>
    <h3 id="ch9-s1" class="heading-2">1. 什麼時候才需要 Code？</h3>
    <p class="normal">當工作需要反覆執行同樣的檔案處理，且交辦 Claude 或現有 Excel 功能不足時，才考慮請 Claude Code 建立可重複使用的小工具。</p>
    <p class="normal">例如 CSV 欄位檢查、檔名格式檢查或離線 HTML 清單。</p>
    <p class="normal">一般行政文書在對話裡提問或交辦就夠。</p>
    <h3 id="ch9-s2" class="heading-2">2. 第一次使用桌面版 Code</h3>
    <ol class="steps">
      <li><p>確認公司 IT 核准與付費方案。</p><p>開啟 Claude Desktop 側邊欄的 Code 分頁；不需另外安裝 CLI。</p><p class="data-buttons"><strong>先下載測試用 CSV</strong> <button class="btn asset-download" data-asset="code-zip" type="button">下載 Code CSV 測試包（ZIP）</button></p></li>
      <li><p>建立獨立的練習資料夾，放入虛構的 CSV 測試資料。</p><p>選<b>本機（Local）</b>與該資料夾。</p></li>
      <li>在權限選單先選<b>規劃（Plan）</b>或<b>手動核准（Manual）</b>；模型選 Sonnet、推理程度先用中。</li>
      <li><p>要求 Claude 說明計畫、將新增的檔案、執行命令及測試方法。</p><p>先由 IT 或技術同仁確認，再核准執行。</p></li>
      <li>檢查檔案差異與測試結果，使用測試資料確認，正式導入前須取得核准。</li>
    </ol>
    <h3 id="ch9-s3" class="heading-2">3. 實作｜製作 CSV 欄位檢查小工具</h3>
    <PromptBox :text="prompt1" />
    <p class="normal">驗收：請技術同仁檢視程式碼；以正常、缺欄位、空值與異常格式資料測試。確定沒有外部連線、原檔改動或不明套件。</p>
    <p class="small">不要選取整個磁碟、公司正式資料夾或正式系統專案，也不要自行核准不理解的命令。Code 可執行程式及修改檔案，不應當成一般聊天工具。</p>
    <div class="v2-block">
      <h3 id="ch9-s4">Code 專用四份驗收素材</h3>
      <p>解壓到專用資料夾。由 IT 審查工具，逐一測試：</p>
      <ul>
        <li>normal.csv 應無錯。</li>
        <li>missing-column.csv 缺 qty。</li>
        <li>blank-value.csv 第 2 列 qty 空白。</li>
        <li>bad-format.csv 第 2 列 qty 為 abc、非數字。</li>
      </ul>
      <p>不能接受靜默略過錯誤。若 Code 不可用，請停止在規劃階段。</p>
    </div>
  </Chapter>
</template>
