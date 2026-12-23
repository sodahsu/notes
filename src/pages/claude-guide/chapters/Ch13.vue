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
    <p class="path"><strong>介面對照：</strong>自訂 → 連接器 → 權限；本機擴充由 IT 設定</p>
    <ScreenGuide no="12" title="MCP／雲端連接器" :steps="steps12" href="https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities" />
    <ScreenGuide no="13" title="MCP：工具權限與最小授權" :steps="steps13" href="https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities" />
    <ScreenGuide no="14" title="MCP：桌面擴充功能（IT 管理）" :steps="steps14" href="https://support.claude.com/en/articles/10949351-getting-started-with-local-mcp-servers-on-claude-desktop" />
    <p class="subtitle">MCP（Model Context Protocol，模型上下文協定）是 AI 與外部工具及資料來源溝通的標準；不等於已取得資料授權。</p>
    <h3 id="ch13-s1" class="heading-2">1. 先認識兩種連接方式</h3>
    <LabTable class="table-tight">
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
              <p>自訂 → 連接器（Connectors）。</p>
              <p>使用經核准的雲端服務，例如 Google Drive、Gmail、行事曆。</p>
              <p>功能與權限依連接器而異。</p>
            </td>
          </tr>
          <tr>
            <td data-label="方式">本機 MCP（Desktop extensions）</td>
            <td data-label="操作入口與適用情境">
              <p>設定 → 此電腦／桌面應用程式 → 擴充功能 → 管理。</p>
              <p>部分版本可直接選「擴充功能」。</p>
              <p>由 IT 審查、安裝及限定本機存取範圍。</p>
            </td>
          </tr>
        </tbody>
      </table>
    </LabTable>
    <h3 id="ch13-s2" class="heading-2">2. 初次連接：只使用公司已核准的工具</h3>
    <p class="normal">接工具前，先看第 14 章的<a href="#ch14-s2">「防範提示詞注入」</a>。</p>
    <ol class="steps">
      <li>開啟<b>自訂（Customize）→ 連接器（Connectors）</b>，選擇<b>新增（Add）</b>或目錄內已核准的連接器。</li>
      <li><p>按<b>連接（Connect）</b>並登入核准的測試帳號；閱讀授權畫面。</p><p>若要求不必要的讀寫權限，取消並詢問 IT。</p></li>
      <li><p>開啟該連接器的<b>權限（Permissions）</b>。</p><p>可用時，將寫入、發送及刪除等工具設為<b>阻擋（Blocked）</b>或<b>每次詢問（Always ask）</b>，避免<b>一律允許（Always allow）</b>。</p><p>未提供限制時先不要使用。</p></li>
      <li><p>回到新對話，透過「＋」→ 連接器啟用該工具（若介面提供開關）。</p><p>接著做下面的<a href="#ch13-s4">「MCP 唯讀練習」</a>。</p></li>
    </ol>
    <h3 id="ch13-s3" class="heading-2">3. 驗收及中止</h3>
    <p class="normal">對照原始行事曆確認活動及時區正確。若無法連接、權限不足或找不到測試帳號，改用人工提供的虛構資料。</p>
    <p class="small">自訂遠端 MCP 的 URL、OAuth、金鑰及本機 .mcpb 擴充套件由 IT 或有權限的管理員設定；不要自行開放內網服務。即使 MCP 在本機執行，AI 處理仍可能涉及雲端。</p>
    <p class="small">官方：<a href="https://support.claude.com/en/articles/11176164" rel="noopener noreferrer" target="_blank">https://support.claude.com/en/articles/11176164</a></p>
    <p class="small">本機 MCP：<a href="https://support.claude.com/en/articles/10949351" rel="noopener noreferrer" target="_blank">https://support.claude.com/en/articles/10949351</a></p>
    <div class="v2-block">
      <h3 id="ch13-s4">MCP 唯讀練習：先建立可核對的測試活動</h3>
      <p>由本人在 IT 核准的測試行事曆手動新增一個「Claude MCP 練習」活動：</p>
      <ul>
        <li>日期選本週可辨識的一天，時間 10:00–10:30，台灣時區。</li>
        <li>不要加入真實參加者、地址或內容。</li>
        <li>記下所選日期。</li>
      </ul>
      <PromptBox title="練習提示詞" :text="prompt1" />
      <ul>
        <li>參考結果：僅列出本人剛建立的活動及正確日期、時間、時區。</li>
        <li>若讀到其他行事曆或要求寫入權限，停止。</li>
        <li>測完回自訂 → 連接器 → 該工具 → 中斷連接（依畫面），必要時從原服務撤銷 OAuth 授權。</li>
        <li>用新對話確認已無法使用連接器。</li>
        <li>沒有核准帳號就只練習權限判斷，不建立正式連線。</li>
      </ul>
    </div>
  </Chapter>
</template>
