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
    <ScreenGuide no="08" title="Claude Code：先規劃再執行" :steps="steps08" href="https://code.claude.com/docs/en/desktop-quickstart" />
    <p class="subtitle">你不用會寫程式。但 Code 會執行程式、改動本機檔案，所以要管得更嚴。</p>
    <h3 id="ch9-s1" class="heading-2">1. 什麼時候才需要 Code？</h3>
    <p class="normal">有重複的檔案處理工作，而且交辦和 Excel 都不夠用時，才考慮 Code。</p>
    <p class="normal">可做 CSV 欄位檢查、檔名格式檢查、離線 HTML 清單等小工具。</p>
    <h3 id="ch9-s2" class="heading-2">2. 第一次使用桌面版 Code</h3>
    <ol class="steps">
      <li><p>確認 IT 核准與付費方案，開 Claude Desktop 的 Code 分頁（不用裝 CLI）。</p><p class="data-buttons"><strong>先下載測試用 CSV</strong> <button class="btn asset-download" data-asset="code-zip" type="button">下載 Code CSV 測試包（ZIP）</button></p></li>
      <li>開獨立練習資料夾，只放虛構 CSV。</li>
      <li>模型選 Sonnet，推理程度先用中。權限用<b>規劃（Plan）</b>或<b>手動核准（Manual）</b>。</li>
      <li>請 Claude 說明計畫、新增檔案、命令和測試方法；IT 或技術同仁確認後才核准。</li>
      <li>查檔案差異和測試結果；正式導入前要核准。</li>
    </ol>
    <h3 id="ch9-s3" class="heading-2">3. 實作｜製作 CSV 欄位檢查小工具</h3>
    <PromptBox :text="prompt1" />
    <p class="normal">驗收：請技術同仁看程式碼，再用下面四份素材測試。要確認它沒有連到外部、沒有改原檔，也沒有不明套件。</p>
    <p class="small">不要選整顆磁碟、正式資料夾或系統專案；看不懂的命令，不要核准。</p>
    <div class="v2-block">
      <h3 id="ch9-s4">Code 專用四份驗收素材</h3>
      <p>解壓到專用資料夾，IT 審查工具後逐一測：</p>
      <ul>
        <li>normal.csv 應無錯。</li>
        <li>missing-column.csv 缺 qty。</li>
        <li>blank-value.csv 第 2 列 qty 空白。</li>
        <li>bad-format.csv 第 2 列 qty 為 abc、非數字。</li>
      </ul>
      <p>工具遇到錯誤要講出來，不能默默略過。如果 Code 不能用，做到規劃就好。</p>
    </div>
  </Chapter>
</template>
