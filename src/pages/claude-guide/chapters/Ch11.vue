<script setup>
import Chapter from './Chapter.vue';
import LabTable from './LabTable.vue';
import PromptBox from './PromptBox.vue';
import RoleContext from './RoleContext.vue';
import ScreenGuide from './ScreenGuide.vue';

const steps10 = [
  '確認主任務和範圍',
  '核對實際子任務、輸出與來源',
];

const prompt1 = '請處理這份虛構週報資料。先規劃：資料整理者只列來源事實；報告撰寫者依已確認資料完成草稿；審查者檢查數字、期限與缺漏。如支援子代理人再委派，否則依序執行並說明。主代理人最後彙整，等我核准，不要寄送或修改來源。';
</script>

<template>
  <Chapter
    id="ch11"
    num="11"
    stage="進階"
    title="代理人（Agent）：讓 AI 執行與分工"
    check="能核對代理人工作紀錄、來源、草稿與審查結果。"
  >
    <p class="path"><strong>介面對照</strong> 新對話 → 權限選手動（Manual） → 明確交辦與查閱任務紀錄</p>
    <ScreenGuide no="10" title="代理人：任務與結果查核" :steps="steps10" href="https://support.claude.com/en/articles/13345190-get-started-with-claude-cowork" />
    <p class="subtitle">代理人是能依目標規劃、使用工具並完成多步驟工作的 AI；子代理人是被委派特定任務的助手。</p>
    <h3 id="ch11-s1" class="heading-2">1. 不同概念的分工</h3>
    <LabTable>
      <table>
        <thead>
          <tr>
            <th scope="col">概念</th>
            <th scope="col">工作方式</th>
            <th scope="col">行政範例</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td data-label="概念">技能（Skill）</td>
            <td data-label="工作方式">提供固定方法</td>
            <td data-label="行政範例">套用會議紀錄或週報 SOP。</td>
          </tr>
          <tr>
            <td data-label="概念">代理人（Agent）</td>
            <td data-label="工作方式">依目標執行任務</td>
            <td data-label="行政範例">讀取資料、彙整並產出草稿。</td>
          </tr>
          <tr>
            <td data-label="概念">子代理人（Subagent）</td>
            <td data-label="工作方式">處理被委派的子任務</td>
            <td data-label="行政範例">分別檢查來源、數字與缺漏。</td>
          </tr>
          <tr>
            <td data-label="概念">連接器（Connector）</td>
            <td data-label="工作方式">存取核准的外部工具</td>
            <td data-label="行政範例">讀取經授權的行事曆或雲端文件。</td>
          </tr>
        </tbody>
      </table>
    </LabTable>
    <h3 id="ch11-s2" class="heading-2">2. 練習交辦分工</h3>
    <p class="step">1. 先從一個交辦任務開始（舊版選 Cowork），限定資料範圍與交付物，採手動核准模式。</p>
    <p class="step">2. 如果工作需要獨立分工，可要求 Claude 在功能支援時使用子代理人；由主代理人彙整結果。</p>
    <p class="step">3. 檢查實際任務紀錄是否真的有委派與回傳。若沒有，只能稱為同一代理人的分步處理。</p>
    <p class="step">4. 核對每個角色的輸出、來源與錯誤。未經核准不允許發信、刪檔、外傳或修改正式系統。</p>
    <h3 id="ch11-s3" class="heading-2">3. 實作｜週報分工</h3>
    <PromptBox :text="prompt1" />
    <p class="normal">驗收：有來源、有草稿、有審查結果，且主代理人說明仍待確認的事項。</p>
    <p class="small">子代理人能不能用，依帳號、版本與管理員設定；舊版只有 Cowork 與 Claude Code 可執行。多代理可能增加額度消耗；簡單任務不必分工。Code 自訂子代理人由技術同仁協助。</p>
    <div class="v2-block">
      <h3 id="ch11-s4">代理人失敗處理與額度控制</h3>
      <p>先用本職務的進階案例，要求整理者只列來源、分析者出草稿、審查者檢查缺漏與矛盾。必須交付三部分與彙整結果；只有活動紀錄有真實委派時才算子代理人執行。若審查者失敗或額度不足，保留已完成結果，標記未驗證項目，停止或改成單一代理逐項查核。不要無限制重新派工。</p>
    </div>
    <RoleContext chapter="11" />
  </Chapter>
</template>
