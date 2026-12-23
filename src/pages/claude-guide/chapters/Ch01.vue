<script setup>
import Chapter from './Chapter.vue';
import LabTable from './LabTable.vue';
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
    <p class="path"><strong>介面對照：</strong>左下角帳號 → 語言 → 中文（繁體）；再開啟新對話</p>
    <ScreenGuide no="01" title="切換繁體中文介面" :steps="steps01" href="https://support.claude.com/en/articles/10769299" />
    <ScreenGuide no="02" title="首頁與第一個對話" :steps="steps02" href="https://academy.claude.com/zh-TW/tutorials/getting-started-with-claude" />
    <h3 id="ch1-s1" class="heading-2">1. 安裝、登入與切換繁體中文</h3>
    <ol class="steps">
      <li>開啟官方下載頁：<a href="https://claude.com/download" rel="noopener noreferrer" target="_blank">https://claude.com/download</a>，選擇 Windows 或 macOS 版本。</li>
      <li><p>安裝並以公司核准帳號登入。</p><p>點左下角帳號頭像 →<b>語言（Language）→ 中文（繁體）</b>，介面會切換。</p></li>
      <li><p>找不到中文選項時，先更新官方桌面版。</p><p>仍無選項可暫用英文介面並直接以中文對話。</p><p>禁止安裝時依 IT 規範使用 <a href="https://claude.ai" rel="noopener noreferrer" target="_blank">https://claude.ai</a>。</p></li>
    </ol>
    <h3 id="ch1-s2" class="heading-2">2. 認識基本操作</h3>
    <LabTable>
      <table>
        <thead>
          <tr>
            <th scope="col">功能</th>
            <th scope="col">用途</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td data-label="功能">新對話（New chat）</td>
            <td data-label="用途">開始新的工作。不同案件或工作主題，建議各自建立對話。</td>
          </tr>
          <tr>
            <td data-label="功能">訊息輸入框</td>
            <td data-label="用途">輸入工作需求；用平常說話的方式即可，不必寫程式。</td>
          </tr>
          <tr>
            <td data-label="功能">＋／附件</td>
            <td data-label="用途">加入經核准的文件或圖片，讓 Claude 依資料處理。</td>
          </tr>
          <tr>
            <td data-label="功能">模型選擇（如有）</td>
            <td data-label="用途">新手先使用預設模型；不必每次挑選最強模型。</td>
          </tr>
        </tbody>
      </table>
    </LabTable>
    <h3 id="ch1-s3" class="heading-2">3. 開始第一個對話</h3>
    <PromptBox :text="prompt1" />
    <p class="normal">送出後閱讀回答，再試著輸入「語氣自然一點，內文控制在 100 字內」。Claude 可以接續前面的內容修改。</p>
    <p class="small">僅使用官方安裝程式，不裝第三方漢化補丁。中文選單依版本與帳號而異；部分功能仍顯示英文。</p>
    <p class="normal">要交辦多步驟工作，見第 8 章。</p>
    <div class="v2-block">
      <h3 id="ch1-s4">第一次使用前：方案、版本與登入異常</h3>
      <ul>
        <li><strong>確認方案：</strong>左下角帳號 → 設定，確認登入的公司核准帳號、方案及組織；使用量頁可查看實際額度。</li>
        <li><strong>看不到功能：</strong>先確認方案、組織開關及官方桌面版更新；不要切換私人帳號繞過公司限制。</li>
        <li><strong>登入失敗：</strong>先檢查網路／VPN、帳號及公司單一登入（SSO），仍無法登入請 IT 協助。</li>
      </ul>
      <p>先用虛構內容發一則「請用繁體中文說明你的回答格式」，確認可正常送出、追問及開啟新對話。</p>
    </div>
  </Chapter>
</template>
