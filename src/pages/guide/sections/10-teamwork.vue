<script setup>
import Callout from "../Callout.vue";
import Card from "../Card.vue";
import Chapter from "../Chapter.vue";
import Fold from "../Fold.vue";
import Relay from "../Relay.vue";
</script>
<template>
<Chapter id="teamwork" title="從需求到交付" description="每個階段誰負責、誰批准">
      <Relay />
      <div class="callout-pair md:grid md:grid-cols-2 md:items-start md:gap-x-6">
      <Callout><b>AI 不能代簽核准。</b>值不值得做、範圍、規則和怎樣算過，由 PO 或業務確認。</Callout>
      <Callout><b>AI 說做完，不代表驗收過了。</b></Callout>
      </div>
      <Fold title="各階段要交什麼證據" bare>
        <h3 id="teamwork-handoff">每一站要留下什麼</h3>
      <div class="table-scroll">
        <div class="lab-table" role="region" tabindex="0" aria-labelledby="teamwork-handoff"><span class="table-scroll-hint" aria-hidden="true">← 左右滑動查看表格 →</span><table class="workflow-table w-full [&_:is(th,td)]:text-left [&_:is(th,td)]:align-top">
          <thead><tr><th scope="col">階段</th><th scope="col">要留下什麼</th></tr></thead>
          <tbody>
            <tr><td data-label="階段">需求／變更</td><td data-label="要留下什麼">範圍、決定、Issue 和待確認的規則。新需求先寫進變更草稿（Change）。</td></tr>
            <tr><td data-label="階段">流程／契約</td><td data-label="要留下什麼">流程、角色、狀態、情境（Scenario），以及 API 文件（OpenAPI）和假資料的差異。確認原意後才改規格。</td></tr>
            <tr><td data-label="階段">設計／實作</td><td data-label="要留下什麼">功能工作樹、修改對照、元件和格式檢查、測試。需求一改，變更草稿也跟著改。</td></tr>
            <tr><td data-label="階段">品質／風險</td><td data-label="要留下什麼">情境、測試表、缺陷和風險複驗。沒測的標 NOT_RUN 或 BLOCKED（卡住）。</td></tr>
            <tr><td data-label="階段">上線／維運</td><td data-label="要留下什麼">PR、核准、部署、回復方法、監控和交接。驗證過的做法才寫成正式規格。</td></tr>
          </tbody>
        </table></div>
      </div>
      </Fold>
      <Fold title="進階功能、PM 實務與官方參考" bare>
        <div class="grid items-start gap-x-8 lg:grid-cols-2">
        <div class="detail-body min-w-0 max-w-none!">
        <p>進度和業務核准，仍以公司原本的系統為準。</p>
        <Callout><b>注意：</b>這是建議做法。不代表你的 Orca 已登入這些服務，或有寫入權限。</Callout>
      <h3>進階功能</h3>
      <div class="grid gap-4 md:gap-6 md:grid-cols-2 my-4">
        <Card><strong>固定做法與外接工具（Skills、MCP）</strong><p>把公司重複的規格、品牌、資安檢查固定下來。先查來源和權限，避免讀到別專案不該看的資料。</p></Card>
        <Card><strong>定時執行與遠端連線（Automations、SSH）</strong><p>需要時才開。先確認何時執行、在哪台電腦、誰授權、會不會改到正在使用的系統。</p></Card>
      </div>
        <Card>
          <strong>狀態不能混為一談</strong>
          <ul>
            <li><b>工作項目（Issue、Projects）：</b>做完沒、誰負責。</li>
            <li><b>工作樹、PR、CI：</b>版本、審查和測試的證據。</li>
            <li><b>AI 看板（Agent Dashboard，若你的版本有）：</b>只代表 AI 在跑、做完或在等你。</li>
          </ul>
        </Card>
        <p class="note">官方參考：<a href="https://orca.dev/docs/review/github" target="_blank" rel="noopener noreferrer">GitHub Tasks／PR／Actions</a>、<a href="https://orca.dev/docs/review/jira" target="_blank" rel="noopener noreferrer">Jira</a>、<a href="https://orca.dev/docs/model/worktrees" target="_blank" rel="noopener noreferrer">Worktree 與 Issue 關聯</a>。</p>
        </div>
        <div class="detail-body min-w-0 max-w-none!">
        <Card class="accent">
          <strong>PM 實務：從 Issue 走到可驗收交付</strong>
          <ol class="steps">
            <li>在公司原本的工具開工作項目，例如 GitHub、GitLab、Linear 或 Jira。</li>
            <li>SA 附上驗收情境、已批准的決定和待確認的事。</li>
            <li>在接好任務來源的 Orca 裡，把 Issue 連到正確專案的功能工作樹。</li>
            <li>追蹤 PR、CI、驗收、風險和上線關卡。做完的項目由 PM 關掉。</li>
          </ol>
        </Card>
        </div>
        </div>
      </Fold>
      </Chapter>
</template>
