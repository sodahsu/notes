<script setup>
import Icon from "../../../components/Icon.vue";
import SectionHeading from "../../../components/SectionHeading.vue";
</script>
<template>
<section id="mobile" class="section">
    <div class="section-card">
      <div class="section-head">
        <div><SectionHeading number="09" eyebrow="每天怎麼用" title="手機與裝置測試" /><p class="chapter-subtitle">先判斷你要測哪一種手機情境</p></div>
      </div>

      <div class="grid three" style="margin-bottom:14px;">
        <div class="card accent icon-card"><Icon name="screen" /><strong>只想看手機版排版？</strong><p>用瀏覽器模擬手機尺寸，最快。</p></div>
        <div class="card icon-card"><Icon name="phone" /><strong>要測手機 App？</strong><p>用手機模擬器，可測鍵盤和手勢。</p></div>
        <div class="card icon-card"><Icon name="people" /><strong>人在外面看 AI？</strong><p>用 Orca 手機版遙控，它不能測試。</p></div>
      </div>





      <details class="lab-accordion">
        <summary>操作步驟與手機檢查提示詞</summary>
        <div class="detail-body">
        <p class="note"><b>只想看手機版排版？</b>用瀏覽器的手機尺寸模擬。最快，適合前端與設計師。<b>要測手機 App？</b>用手機模擬器（iOS、Android）。可測鍵盤、旋轉、手勢、權限。<b>人在外面看 AI？</b>用 Orca 手機版。它是遙控器，不是測試工具。</p>
        <p><b>工程用語：</b>Browser Device Emulation、iOS / Android Emulator、App / WebView、Mobile Companion。</p>
        <p>這章是進階驗證。只是看 RWD，先用 Browser Device Emulation；真的要測 App / WebView / 手勢，再進 Emulator。</p>
        <h3>A｜Browser Device Emulation：RWD 最常用</h3>
        同一個 localhost，只把 viewport 切成手機尺寸。適合檢查：horizontal overflow、CTA、中文字換行、表格 / Modal、sticky / fixed、touch target、spacing。
          <pre class="code">orca status --json
orca set device --name "iPhone 12" --worktree active --json
orca screenshot --worktree active --json
orca full-screenshot --worktree active --json</pre>
          <p><b>注意：</b>Browser 模擬正常，不代表 iPhone Safari / Android WebView 一定正常。它主要驗 responsive CSS 與 viewport 行為。</p>
        <h3>B｜iOS Simulator：真的讓 AI 點手機</h3>
        需要 Apple Simulator 環境的 Mac host。適合 App / WebView、鍵盤遮擋、旋轉、手勢、系統按鍵。
          <pre class="code">npx skills add https://github.com/stablyai/orca --skill orca-emulator --global
orca skills get orca-emulator
orca emulator list --worktree active --json
orca emulator attach "&lt;device-name-or-udid&gt;" --worktree active --json
orca emulator tap 0.5 0.7 --worktree active --json
orca emulator type "hello" --worktree active --json
orca emulator rotate landscape_left --worktree active --json
orca emulator button home --worktree active --json
orca emulator shutdown --worktree active --json</pre>
          <p>座標使用 0～1 的相對值：<code>0,0</code> 左上、<code>0.5,0.5</code> 中央、<code>1,1</code> 右下。</p>
        <h3>C｜Android Emulator / 實機：adb skill</h3>
        <pre class="code">npx skills add https://github.com/stablyai/orca --skill orca-emulator-android --global
orca skills get orca-emulator-android</pre>
          可用於 AVD / adb-connected device 的啟動、tap、swipe、type、hardware button、安裝 / 啟動 App、permissions、accessibility tree、logcat。建議先讀 live guide，不要從記憶猜 flags。
        <h3>D｜OpenSpec 手機驗收要怎麼寫？</h3>
        不要只寫「支援 RWD」。改成可驗收條件：
          <pre class="code">- 390px viewport 不得出現非預期水平捲軸
- 手機版主要 CTA 必須滿寬
- CTA 不得被 fixed footer 或 virtual keyboard 遮住
- 中文標題可以換行，但不得截字
- 表格使用既定 mobile pattern，不由 AI 自行發明
- WebView 與一般 Browser 不一致時先標記待確認</pre>
        <div class="prompt">
        <div class="label">手機 QA Prompt</div>
        <pre>先不要修改程式。

請用 iPhone 12 viewport 檢查目前頁面，依 OpenSpec 驗證：
1. horizontal overflow
2. CTA 行為
3. 中文換行 / 裁切
4. 表格 / Modal
5. sticky / fixed
6. touch target
7. spacing

先回報「問題 → 證據 → 最小修改建議」。
我確認後再實作。</pre>
      </div>
        </div>
      </details>
      <p class="chapter-back"><a href="#chapter-toc">回本頁目錄</a></p>
    </div>
  </section>


</template>
