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
    <p class="path"><strong>介面對照：</strong>自訂 → Skills（技能）；部分版本由外掛程式篩選</p>
    <ScreenGuide no="09" title="Skill：新增、啟用及停用" :steps="steps09" href="https://academy.claude.com/zh-TW/tutorials/teach-claude-your-way-of-working-using-skills" />
    <h3 id="ch10-s1" class="heading-2">1. Skill、提示詞與專案的差別</h3>
    <LabTable>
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
            <td data-label="適用情境">當次交代需求，例如寫一封公告。</td>
          </tr>
          <tr>
            <td data-label="工具">專案（Projects）</td>
            <td data-label="適用情境">集中同一主題的資料、範本與指示。</td>
          </tr>
          <tr>
            <td data-label="工具">技能（Skill）</td>
            <td data-label="適用情境">保存一套可重複執行的作業步驟、格式與檢查規則。</td>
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
      <li>確認公司允許使用 Skills，以及已啟用程式碼執行及檔案建立功能（設定 → 功能，或由管理員設定）。</li>
      <li><p>開啟「自訂」→「Skills（技能）」。</p><p>部分版本可從「外掛程式」篩選技能。</p><p>選擇公司核准的技能並啟用。</p></li>
      <li>內建 Word、Excel、PowerPoint、PDF 技能可在適合的工作中自動使用；亦可明確指定要使用的技能。</li>
      <li><p>需要自訂技能時，先請 Claude 協助整理規則、範例與測試案例。</p><p>檢查後依介面建立或上傳技能 ZIP。</p></li>
    </ol>
    <h3 id="ch10-s3" class="heading-2">3. 實作｜行政週報技能</h3>
    <PromptBox :text="prompt1" />
    <p class="small">自訂技能可能包含可執行程式或引用資料。只使用經核准的來源，不把機密或密碼寫進技能。</p>
    <div class="v2-block">
      <h3 id="ch10-s4">Skill 實際建立、安裝、測試與停用</h3>
      <p>本頁提供三職務的無程式碼示範 Skill ZIP 與三組測試文字。</p>
      <ol class="steps">
        <li>先由 IT 核准 ZIP 內容（僅 SKILL.md）。</li>
        <li>在自訂 → Skills → ＋ → 建立技能 → 上傳技能（依版本）。</li>
        <li>選取 ZIP，確認開關。</li>
      </ol>
      <p>若公司禁用或找不到入口，將 SKILL.md 的文字當一般提示詞練習，不自行更改設定。</p>
      <div class="data-buttons" id="skill-downloads">
        <button class="btn asset-download" :data-asset="`${role}-skill`" type="button">下載{{ roleName }} Skill（ZIP）</button><button class="btn asset-download" :data-asset="`${role}-skill-tests`" type="button">下載三組 Skill 測試資料（TXT）</button>
      </div>
      <ol class="steps">
        <li>開新對話，輸入「請使用剛啟用的本職務草稿檢查 Skill，依規則處理以下虛構資料」。</li>
        <li><p>貼上正常、缺漏、矛盾三組資料各測一次。</p><p>預期：正常列出已知事實；缺漏標待確認；矛盾兩值保留、不自行選值。</p></li>
        <li>核對活動／技能使用資訊（若有）及輸出。</li>
        <li>測完停用技能並確認新對話不再主動套用。</li>
      </ol>
      <p>只安裝核准來源。<a href="https://support.claude.com/en/articles/12512198" rel="noopener noreferrer" target="_blank">官方建立 Skill</a> · <a href="https://support.claude.com/en/articles/12512180" rel="noopener noreferrer" target="_blank">官方安裝與啟用</a>。</p>
    </div>
    <RoleContext chapter="10" />
  </Chapter>
</template>
