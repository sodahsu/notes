<script setup>
import Icon from "../../../components/Icon.vue";
import SectionHeading from "../../../components/SectionHeading.vue";
</script>
<template>
<section id="safety" class="section">
    <div class="section-card">
      <div class="section-head">
        <div><SectionHeading number="12" eyebrow="團隊協作" title="安全與權限" /><p class="chapter-subtitle">先確認 AI 能做什麼，再決定放手到什麼程度</p></div>
        <p>獨立工作資料夾（Worktree）不是安全沙箱，擋不住 AI 碰到其他資料。</p>
      </div>
      <div class="grid three">
        <div class="card accent icon-card"><Icon name="lock" /><strong>先檢查權限設定</strong><p>到 Settings → Agents → Agent Permissions 調到夠用就好。不要假設每個動作都會再問你。</p></div>
        <div class="card icon-card"><Icon name="key" /><strong>密碼、金鑰和個資不給 AI</strong><p>客戶機密檔案也不行。改用去掉身分的測試資料。</p></div>
        <div class="card icon-card"><Icon name="stop" /><strong>收不回的事，要指定人核准</strong><p>部署、刪除、改權限、對外寄送、付款，都要有人核准。AI 說完成，不能自動放行。</p></div>
      </div>
      <div class="grid two" style="margin-top:14px;">
        <div class="card icon-card"><Icon name="plug" /><strong>外掛和模型服務先查來源</strong><p>確認來源、權限和資料會傳去哪。沒批准，不要接上客戶資料。</p></div>
        <div class="card icon-card"><Icon name="hidden" /><strong>遮住畫面，不等於資料受保護</strong><p>誰能看資料，必須由後端伺服器把關。</p></div>
      </div>
      <details class="lab-accordion">
        <summary>完整安全說明與規格同步</summary>
        <div class="detail-body">
        <p class="note">設定名稱以你的 Orca 版本為準。</p>
        <p class="note">外掛包含 Skills 與 MCP。</p>
        <ul><li>獨立工作資料夾只分開版本管理的檔案。政府與客戶專案的權限、資料、上線，都要另外把關。</li><li>Orca 可能讓 AI 助手一啟動就有很大權限。到 Settings → Agents → Agent Permissions 檢查權限預設和每個 AI 助手的啟動參數。依專案敏感度，調到夠用就好。不要假設每個動作都會再問你。你自己填過的值，Orca 不會蓋掉。</li><li>正式系統的金鑰（API Key、Token）、個資、客戶機密檔案、沒授權的外接服務，都不能給 AI。改用去掉身分的資料、最小權限、另外的測試環境。</li><li>正式部署、刪除資料、改權限、強制推送、資料庫改版（migration）、對外寄送、付款，都要指定的人審核。AI 回報完成，不能自動放行。</li><li>先查來源、安裝指令、授權範圍、資料會傳去哪、供應商政策。產品的使用回報設定，不能保證模型服務怎麼處理資料。沒批准，不要接上能寫入客戶資料的服務。</li><li>遮姓名、遮部分身分證字號、錯誤頁（404／405／403）、表單檢查，有幫助，但只是畫面上的防護。誰能看資料、資料怎麼保護，必須由後端伺服器把關。</li></ul>
        <p class="note">官方權限參考：<a href="https://orca.dev/docs/agents/supported" target="_blank" rel="noopener noreferrer">Supported agents &amp; permission defaults</a>、<a href="https://orca.dev/docs/settings" target="_blank" rel="noopener noreferrer">Settings</a>。請依實際 Orca 版本確認設定名稱。</p>
        <p class="note"><b>工程用語原文：</b>依專案敏感度檢查各 Agent 的 launch arguments。真正的存取控制與敏感資料保護必須在後端可信任邊界落實。</p>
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
      <p class="chapter-back"><a href="#chapter-toc">回本頁目錄</a></p>
    </div>
  </section>


</template>
