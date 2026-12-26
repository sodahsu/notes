<script setup>
import Chapter from './Chapter.vue';
import LabTable from './LabTable.vue';
import PromptBox from './PromptBox.vue';
import ScreenGuide from './ScreenGuide.vue';

const steps12 = [
  '自訂',
  '連接器',
  '新增核准連接器',
  '權限：確認工具權限',
];

const steps13 = [
  '權限：查看工具清單',
  '讀取：只使用必要資料',
  '寫入／發送：逐項確認',
  '刪除／分享：阻擋或由 IT 移除權限',
];

const steps14 = [
  '設定',
  '此電腦／桌面應用程式 → 擴充功能 → 管理',
  '瀏覽擴充功能：須經公司核准',
];

const prompt1 = '只使用已核准的測試行事曆，查找本週名稱為「Claude MCP 練習」的活動。回傳日期、10:00–10:30、時區及來源；唯讀，不建立、修改、寄送或刪除。找不到就回報。';
</script>

<template>
  <Chapter
    id="ch13"
    num="13"
    stage="進階"
    title="MCP：連接 Claude 與外部工具"
    check="能查閱 MCP 權限、完成唯讀測試並停用連接器。"
  >
    <ScreenGuide no="12" title="MCP／雲端連接器" :steps="steps12" href="https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities" />
    <ScreenGuide no="13" title="MCP：工具權限與最小授權" :steps="steps13" href="https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities" />
    <ScreenGuide no="14" title="MCP：桌面擴充功能（IT 管理）" :steps="steps14" href="https://support.claude.com/en/articles/10949351-getting-started-with-local-mcp-servers-on-claude-desktop" />
    <p class="subtitle">MCP（Model Context Protocol）：AI 連外部工具和資料的共同規格。接得上不代表有權使用。</p>
    <h3 id="ch13-s1" class="heading-2">1. 先認識兩種連接方式</h3>
    <LabTable labelledby="ch13-s1" class="table-tight">
      <table>
        <thead>
          <tr>
            <th scope="col">方式</th>
            <th scope="col">操作入口與適用情境</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td data-label="方式">遠端連接器（Remote MCP）</td>
            <td data-label="操作入口與適用情境">
              <p>雲端服務，例如 Google Drive、Gmail、行事曆；能做什麼，看各連接器的權限。</p>
            </td>
          </tr>
          <tr>
            <td data-label="方式">本機 MCP（Desktop extensions）</td>
            <td data-label="操作入口與適用情境">
              <p>入口是「擴充功能」（部分版本才有）；由 IT 審查、安裝，並限定能存取的範圍。</p>
            </td>
          </tr>
        </tbody>
      </table>
    </LabTable>
    <h3 id="ch13-s2" class="heading-2">2. 初次連接：只使用公司已核准的工具</h3>
    <p class="normal">接工具前，先看第 14 章的<a href="#ch14-s2">「防範提示詞注入」</a>。</p>
    <ol class="steps">
      <li><p>到自訂 → 連接器，按<b>連接（Connect）</b>，登入核准的測試帳號，看授權畫面。</p><p>如果它要求用不到的讀寫權限，就取消並問 IT。</p></li>
      <li><p>打開<b>權限（Permissions）</b>，把寫入、發送和刪除設成阻擋（Blocked）或每次詢問（Always ask）。</p><p>不要設成一律允許（Always allow）；沒辦法設限制的工具，先不要用。</p></li>
      <li>回新對話從「＋」→ 連接器啟用（若有開關），接著做<a href="#ch13-s4">「MCP 唯讀練習」</a>。</li>
    </ol>
    <h3 id="ch13-s3" class="heading-2">3. 驗收及中止</h3>
    <p class="normal">回到原本的行事曆，核對活動和時區。如果連不上或沒有測試帳號，改貼虛構資料練習。</p>
    <p class="small">自訂 MCP 網址、OAuth、金鑰、.mcpb 交給 IT；不要自己開放內網。就算裝在本機，AI 處理資料時仍可能經過雲端。</p>
    <p class="small">官方：<a href="https://support.claude.com/en/articles/11176164" rel="noopener noreferrer" target="_blank">https://support.claude.com/en/articles/11176164</a></p>
    <p class="small">本機 MCP：<a href="https://support.claude.com/en/articles/10949351" rel="noopener noreferrer" target="_blank">https://support.claude.com/en/articles/10949351</a></p>
    <div class="v2-block">
      <h3 id="ch13-s4">MCP 唯讀練習：先建立可核對的測試活動</h3>
      <p>在 IT 核准的測試行事曆手動新增「Claude MCP 練習」：</p>
      <ul>
        <li>本週任一天（記下日期），10:00–10:30，台灣時區。</li>
        <li>不加真實參加者、地址或內容。</li>
      </ul>
      <PromptBox title="練習提示詞" :text="prompt1" />
      <ul>
        <li>參考結果：只列出剛建的活動，日期、時間、時區正確。</li>
        <li>如果它讀到別的行事曆，或要求寫入，就停止。</li>
        <li>測完到自訂 → 連接器中斷連接（必要時到原服務撤銷 OAuth），用新對話確認用不了。</li>
        <li>沒有核准帳號就只練權限判斷，不連線。</li>
      </ul>
    </div>
  </Chapter>
</template>
