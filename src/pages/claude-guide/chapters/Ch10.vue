<script setup>
import { computed, inject } from 'vue';
import { ROLES } from '../data.js';
import Chapter from './Chapter.vue';
import LabTable from './LabTable.vue';
import PromptBox from './PromptBox.vue';
import RoleContext from './RoleContext.vue';
import ScreenGuide from './ScreenGuide.vue';

const role = inject('claudeRole');
const roleName = computed(() => ROLES[role.value].name);

const steps09 = [
  '自訂',
  'Skills（新版分組可能不同）',
  '新增或上傳經核准的 Skill',
  '確認開關與實際輸出',
];

const prompt1 = '請協助規劃一個「行政週報整理」Skill：輸入為核准的週報筆記；輸出為已完成、進行中、待協調、下週待辦。保留來源，缺少資訊標記待確認，不自行補寫數字、期限或人名。列出技能規則、範例及三個測試案例，先不要安裝或執行。';
</script>

<template>
  <Chapter
    id="ch10"
    num="10"
    stage="進階"
    title="技能（Skill）：讓 Claude 記住工作方法"
    check="能以三組虛構資料檢驗技能的規則與輸出。"
  >
    <ScreenGuide no="09" title="Skill：新增、啟用及停用" :steps="steps09" href="https://academy.claude.com/zh-TW/tutorials/teach-claude-your-way-of-working-using-skills" />
    <h3 id="ch10-s1" class="heading-2">1. Skill、提示詞與專案的差別</h3>
    <LabTable labelledby="ch10-s1">
      <table>
        <thead>
          <tr>
            <th scope="col">工具</th>
            <th scope="col">適用情境</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td data-label="工具">提示詞（Prompt）</td>
            <td data-label="適用情境">這一次的需求，例如寫公告。</td>
          </tr>
          <tr>
            <td data-label="工具">專案（Projects）</td>
            <td data-label="適用情境">集中同一主題的資料、範本與指示。</td>
          </tr>
          <tr>
            <td data-label="工具">技能（Skill）</td>
            <td data-label="適用情境">可重複用的步驟、格式、檢查規則。</td>
          </tr>
          <tr>
            <td data-label="工具">外掛程式（Plugin）</td>
            <td data-label="適用情境">整合技能、連接器或子代理人等能力。</td>
          </tr>
        </tbody>
      </table>
    </LabTable>
    <h3 id="ch10-s2" class="heading-2">2. 啟用與使用技能</h3>
    <ol class="steps">
      <li><p>確認公司允許 Skills。</p><p>設定 → 功能：開啟程式碼執行和檔案建立（可能由管理員設定）。</p></li>
      <li>部分版本可從「外掛程式」篩選技能。</li>
      <li>Word、Excel、PowerPoint、PDF 是內建技能，Claude 會自動使用，你也可以指定。</li>
      <li>要自訂就用下方提示詞，請 Claude 整理規則和測試案例。</li>
    </ol>
    <h3 id="ch10-s3" class="heading-2">3. 實作｜行政週報技能</h3>
    <PromptBox :text="prompt1" />
    <p class="small">技能可能含可執行程式或引用資料。只用核准來源的技能，也不要把機密或密碼寫進去。</p>
    <div class="v2-block">
      <h3 id="ch10-s4">Skill 實際建立、安裝、測試與停用</h3>
      <ol class="steps">
        <li>請 IT 核准下方 ZIP（只有 SKILL.md，無程式碼）。</li>
        <li><p>到自訂 → Skills → ＋ → 建立技能 → 上傳技能。</p><p class="small">路徑依版本可能不同。</p></li>
        <li>選 ZIP 上傳，確認開關打開。</li>
      </ol>
      <p>不能上傳的話，就把 SKILL.md 當提示詞來練習，不要自己改設定。</p>
      <div class="data-buttons" id="skill-downloads">
        <button class="btn asset-download" :data-asset="`${role}-skill`" type="button">下載{{ roleName }} Skill（ZIP）</button><button class="btn asset-download" :data-asset="`${role}-skill-tests`" type="button">下載三組 Skill 測試資料（TXT）</button>
      </div>
      <ol class="steps">
        <li>開新對話輸入「請使用剛啟用的本職務草稿檢查 Skill，依規則處理以下虛構資料」。</li>
        <li><p>正常、缺漏、矛盾三組各測一次。</p><p>預期結果：它列出已知事實，缺的資料標「待確認」，互相矛盾的兩個數值都保留。</p></li>
        <li>核對輸出和技能使用紀錄（若有）。</li>
        <li>停用技能，確認新對話不再套用。</li>
      </ol>
      <p><a href="https://support.claude.com/en/articles/12512198" rel="noopener noreferrer" target="_blank">官方建立 Skill</a> · <a href="https://support.claude.com/en/articles/12512180" rel="noopener noreferrer" target="_blank">官方安裝與啟用</a>。</p>
    </div>
    <RoleContext chapter="10" />
  </Chapter>
</template>
