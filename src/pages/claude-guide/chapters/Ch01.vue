<script setup>
import Chapter from './Chapter.vue';
import PromptBox from './PromptBox.vue';
import ScreenGuide from './ScreenGuide.vue';

const steps01 = [
  '左下角帳號頭像',
  '語言（Language）',
  '選擇中文（繁體）',
];

const steps02 = [
  '新對話：開始新對話',
  '輸入需求',
  '＋：附件與工具',
  '模型選單',
  '送出訊息',
];

const prompt1 = '請用台灣繁體中文，幫我寫一封簡短、禮貌的內部 Email，提醒同仁在 12 月 10 日下班前繳交教育訓練回饋表。包含主旨與內文。';
</script>

<template>
  <Chapter
    id="ch1"
    num="01"
    stage="初階"
    title="第一次使用 Claude"
    check="能開啟新對話、送出指令，並接續修改第一個回答。"
  >
    <ScreenGuide no="01" title="切換繁體中文介面" :steps="steps01" href="https://support.claude.com/en/articles/10769299" />
    <ScreenGuide no="02" title="首頁與第一個對話" :steps="steps02" href="https://academy.claude.com/zh-TW/tutorials/getting-started-with-claude" />
    <h3 id="ch1-s1" class="heading-2">1. 安裝、登入與切換繁體中文</h3>
    <ol class="steps">
      <li>到 <a href="https://claude.com/download" rel="noopener noreferrer" target="_blank">https://claude.com/download</a> 下載 Windows 或 macOS 版。</li>
      <li><p>安裝並以公司核准帳號登入。</p></li>
      <li><p>找不到中文選項時，先更新官方桌面版。</p><p>還是沒有就用英文介面，直接打中文。</p><p>禁止安裝時依 IT 規範使用 <a href="https://claude.ai" rel="noopener noreferrer" target="_blank">https://claude.ai</a>。</p></li>
    </ol>
    <h3 id="ch1-s2" class="heading-2">2. 認識基本操作</h3>
    <ul>
      <li>不同工作各開一個新對話（New chat）。</li>
      <li>需求用平常講話的方式打就可以。</li>
      <li>附件只放核准的文件或圖片。</li>
      <li>模型先用預設的就好。</li>
    </ul>
    <h3 id="ch1-s3" class="heading-2">3. 開始第一個對話</h3>
    <PromptBox :text="prompt1" />
    <p class="normal">看完回答，接著輸入「語氣自然一點，內文控制在 100 字內」。</p>
    <p class="small">只用官方安裝程式，不裝第三方漢化補丁。部分功能仍顯示英文。</p>
    <div class="v2-block">
      <h3 id="ch1-s4">第一次使用前：方案、版本與登入異常</h3>
      <ul>
        <li><strong>確認方案：</strong>左下角帳號 → 設定，核對帳號、方案和組織。</li>
        <li><strong>看不到功能：</strong>查方案和公司有沒有開，再更新桌面版。不要改用私人帳號繞過限制。</li>
        <li><strong>登入失敗：</strong>查網路、VPN、帳號和單一登入（SSO），再找 IT。</li>
      </ul>
      <p>試送「請用繁體中文說明你的回答格式」，確認自己會追問，也會開新對話。</p>
    </div>
  </Chapter>
</template>
