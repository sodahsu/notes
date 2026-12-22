<script setup>
import SectionHeading from "../../../components/SectionHeading.vue";
</script>
<template>
<section id="safety" class="section">
    <div class="section-card">
      <div class="section-head">
        <div><SectionHeading number="12" eyebrow="GOVERNANCE / 安全與權限" title="安全與權限" /><p class="chapter-subtitle">先確認 Agent 能做什麼，再決定放手到什麼程度</p></div>
        <p>Orca 可提高 Agent 自主性；Worktree 只隔離 Git 工作目錄，不是完整作業系統安全沙箱。對政府與客戶專案，權限、資料與部署核准仍要獨立把關。</p>
      </div>
      <div class="grid three">
        <div class="card accent"><strong>啟動權限</strong><p>Orca 對支援的 Agent 可能預設帶入高自主權啟動參數。先到 Settings → Agents → Agent Permissions 檢查權限預設與各 Agent 的 launch arguments，依專案敏感度調整為最小權限；不要假設每次工具操作都會再詢問。你自己填過的自訂值，Orca 不會覆蓋。</p></div>
        <div class="card"><strong>資料與憑證</strong><p>正式 API Key、Token、個資、機敏客戶檔案、未授權連接器不得提供給 Agent。使用去識別化資料、最小權限、獨立測試環境。</p></div>
        <div class="card"><strong>不可逆操作</strong><p>正式部署、刪除資料、權限調整、強制推送、資料庫 migration、對外寄送與付款相關動作都要指定人審核，不能因 Worker 回報完成而自動放行。</p></div>
      </div>
      <div class="grid two" style="margin-top:14px;">
        <div class="card"><strong>Skills／MCP 與模型供應商</strong><p>先檢查套件來源、安裝指令、授權範圍、資料外傳路徑和供應商政策；產品遙測設定不等於模型服務資料保證。未經批准不要新增具有客戶資料寫入權的連接器。</p></div>
        <div class="card"><strong>前端資安與個資遮罩</strong><p>姓名遮罩、身分證部分隱碼、404／405／403 畫面及表單檢核是體驗與防護的一部分；真正的存取控制與敏感資料保護必須在後端可信任邊界落實。</p></div>
      </div>
      <details class="lab-accordion">
        <summary>不能只改 AI Prompt，規格要同步</summary>
        <div class="detail-body">
        <h3>規格與文件要同步修改，不能只修改 AI Prompt</h3>
        <div class="steps">
        <div class="step"><b>1</b><span><strong>先確認來源：</strong>業務意圖看核准需求，現行行為看 API、程式與實測。不同時標成 SPEC_DRIFT，交 SA／業務負責人判斷。</span></div>
        <div class="step"><b>2</b><span><strong>同一變更同步：</strong>需求或功能改變時，更新 Change／Scenario、受影響設計與 API／Mock 契約，以及測試案例；未實作／未確認規則留在 Change。</span></div>
        <div class="step"><b>3</b><span><strong>經驗證才成現行規格：</strong>只把確認且實作驗證的行為整理到 openspec/specs/，別讓 Mock 或 AI 推論變成系統真實規則。</span></div>
        <div class="step"><b>4</b><span><strong>本站也要同步：</strong>變更教學章節或職能時，同一個 PR 更新 <a href="https://github.com/sodahsu/notes/blob/main/SPEC.md" target="_blank" rel="noopener noreferrer">SPEC.md</a>、兩份 HTML、README 與相關 tests，通過驗證後才整合。</span></div>
      </div>
        <div class="prompt">
        <div class="label">規格漂移檢查 Prompt（預設唯讀）</div>
        <pre>請以唯讀稽核角度比較已批准需求、OpenSpec、SA 原型、Mock、OpenAPI、前後端實作與測試。
區分：已確認業務意圖／可重現現況／推測／衝突。
標出 INTENT_GAP、CONTRACT_GAP、IMPLEMENTATION_DRIFT、SPEC_DRIFT、UNKNOWN，
每一項列來源路徑、影響、責任人、建議的最小修正。
沒有批准和驗證的規則不得寫入 openspec/specs/。
只回報差異；經批准後才更新 Change、程式、文件與驗收測試。</pre>
      </div>
        </div>
      </details>
      <p class="note">官方權限參考：<a href="https://orca.dev/docs/agents/supported" target="_blank" rel="noopener noreferrer">Supported agents &amp; permission defaults</a>、<a href="https://orca.dev/docs/settings" target="_blank" rel="noopener noreferrer">Settings</a>。請依實際 Orca 版本確認設定名稱。</p>
      <p class="chapter-back"><a href="#chapter-toc">回本頁目錄</a></p>
    </div>
  </section>


</template>
