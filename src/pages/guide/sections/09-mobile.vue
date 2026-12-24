<script setup>
import Chapter from "../Chapter.vue";
import Fold from "../Fold.vue";
import Device from "../art/Device.vue";
const cases = [
  { pic: 'width', title: '只想看手機版排版？', text: '用瀏覽器模擬手機尺寸，最快。' },
  { pic: 'emulator', title: '要測手機 App？', text: '用手機模擬器，可測鍵盤和手勢。' },
  { pic: 'remote', title: '人在外面看 AI？', text: '用 Orca 手機版遙控，它不能測試。' },
];
</script>
<template>
<Chapter id="mobile" title="手機與裝置測試" description="三種手機情境各用哪個工具">
      <ul class="grid list-none! gap-4 pl-0! md:grid-cols-3 md:gap-8">
        <li v-for="c in cases" :key="c.pic" class="flex items-center gap-3 md:flex-col md:text-center">
          <div class="w-32 shrink-0 md:w-full md:max-w-56"><Device :name="c.pic" /></div>
          <p class="min-w-0"><strong class="block text-lead">{{ c.title }}</strong>{{ c.text }}</p>
        </li>
      </ul>
      <Fold title="瀏覽器、iOS、Android 指令與手機驗收條件" bare>
        <div class="grid items-start gap-x-8 lg:grid-cols-2">
        <div class="detail-body min-w-0 max-w-none!">
        <h3>A｜Browser Device Emulation：RWD 最常用</h3>
        <p>把本機網頁（localhost）換成手機尺寸，檢查下面手機 QA 提示詞的七項。</p>
          <pre class="code">orca status --json
orca set device --name "iPhone 12" --worktree active --json
orca screenshot --worktree active --json
orca full-screenshot --worktree active --json</pre>
          <p><b>注意：</b>瀏覽器模擬正常，不代表真的 iPhone 或 Android 一定正常。它主要查版面有沒有跟著螢幕寬度調整。</p>
        <h3>B｜iOS Simulator：真的讓 AI 點手機</h3>
        <p>要一台裝好 Apple 模擬器的 Mac。適合測 App 或內嵌網頁（WebView）、鍵盤擋住、旋轉、手勢和系統按鍵。</p>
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
        </div>
        <div class="detail-body min-w-0 max-w-none!">
        <h3>C｜Android Emulator / 實機：adb skill</h3>
        <pre class="code">npx skills add https://github.com/stablyai/orca --skill orca-emulator-android --global
orca skills get orca-emulator-android</pre>
          <p>這個 skill 可以操作模擬器（AVD）或用 adb 接上的手機。能開機、點、滑、打字、按實體鍵。</p>
          <p>也能安裝和開啟 App、設權限、讀畫面結構和系統紀錄（logcat）。</p>
          <p>用之前先讀即時說明（live guide），不要憑記憶猜參數。</p>
        <h3>D｜OpenSpec 手機驗收要怎麼寫？</h3>
        <p>不要只寫「支援 RWD」。寫成能一條一條檢查的條件：</p>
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
        </div>
      </Fold>
      </Chapter>
</template>
