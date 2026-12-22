<script setup>
import SectionHeading from "../../../components/SectionHeading.vue";
import CopyPrompt from "../CopyPrompt.vue";
</script>
<template>
<section id="crossroles" class="section">
    <div class="section-card">
      <div class="section-head">
        <div><SectionHeading number="04" eyebrow="ROLE / 依職能找用法" title="依職能找用法" /><p class="chapter-subtitle">先選你要完成的工作，不必先學完整個 Orca</p></div>
        <p>每個職能只需要先學與自己工作相關的部分。以下是 Orca + Agent 的建議工作法，不代表 Orca 內建 PM／SA 專屬管理功能；PM／SA 仍使用公司既有的 Issue、專案與核准流程。</p>
      </div>
      <p class="note">先把【】換成自己的內容；機敏資料先去識別化。</p>

      <h3 style="margin-block:22px 12px;">各職能可複製的 Prompt｜點選情境展開</h3>

      <details class="lab-accordion" id="role-pm">
        <summary>PM｜排計畫、找依賴</summary>
        <div class="detail-body">
          <p>專案需求新增：先排計畫、找依賴，不直接叫 AI 開發。</p>
          <p><b>輸入：</b>合約範圍、需求變更、會議紀錄、交期與可用人力。<b>交付：</b>WBS、里程碑、依賴、風險、決策紀錄；沒有來源的工期不得假裝精確。</p>
          <div class="role-prompt">
<pre class="code">專案：【專案名稱】
資料來源：【貼上或附上已去識別化的合約範圍、需求變更與會議紀錄】
交期與人力：【交期與可用人力】

請擔任 PM 計畫分析助手，先唯讀整理本次需求。
根據已提供的合約、需求與會議紀錄：
1. 區分既定範圍、變更需求及待確認事項
2. 列出可驗收交付物、WBS、相依工作、責任角色
3. 標出時程風險、跨組阻塞與需要業主決策的問題
4. 產出里程碑草案和決策清單，禁止自行承諾工期
5. 將需求來源與每項結論對應；無證據請標記假設
目前只提出計畫，等待 PM 核准，不修改專案檔案。</pre>
          <CopyPrompt />
          </div>
          <p><b>人工驗收：</b>確認 WBS 對應合約、責任與決策者清楚，變更範圍經授權。</p>
        </div>
      </details>

      <details class="lab-accordion" id="role-po">
        <summary>PO｜決定做什麼</summary>
        <div class="detail-body">
          <p>決定做什麼、哪些規則可交付。</p>
          <p><b>輸入：</b>業務目標、使用者需求、法規或合約限制、SA 問題清單。<b>交付：</b>優先順序、驗收條件、核准／駁回紀錄。</p>
          <div class="role-prompt">
<pre class="code">業務目標：【這次要達成的目標】
限制：【適用的法規或合約限制】
資料來源：【貼上或附上已去識別化的使用者需求與 SA 問題清單】

請協助我檢視此次需求決策，不要替我批准。
根據已提供的目標、合約及 SA 問題清單：
1. 對照每項需求的使用者價值與限制
2. 分開列出已批准、被否決、尚待確認的規則
3. 定義完成驗收時可觀察的業務結果
4. 檢查新增需求是否影響成本、交期與角色權限
5. 產出要由 PO／業主親自回答的決策清單
先產生供審核的版本，不發訊息、不修改正式規格。</pre>
          <CopyPrompt />
          </div>
          <p><b>人工驗收：</b>PO／業務權責確認價值、範圍、業務規則與接受條件；AI 不能代簽核准。</p>
        </div>
      </details>

      <details class="lab-accordion" id="role-sa">
        <summary>SA｜整理流程與契約</summary>
        <div class="detail-body">
          <p>從服務流程與 HTML 原型整理需求、狀態與 API 契約。</p>
          <p><b>輸入：</b>核准的需求、訪談記錄、既有資料、API 文件、前後台原型。<b>交付：</b>角色／流程／狀態表、資料契約、OpenSpec 草稿及差異報告。</p>
          <div class="role-prompt">
<pre class="code">分析對象：【你的系統與流程名稱，取代下方的考選繳費舉例】
資料來源：【貼上或附上已去識別化的核准需求、訪談記錄與 API 文件】
原型與既有資料：【前後台原型與既有資料的位置】

你是 SA 分析助手，只做唯讀比對，不能將推測寫入正式規格。
以考選系統「報考繳費、受訓繳費、證書核發前繳費」為例：
1. 列出各階段的參與角色、前置條件、狀態與資料流
2. 區分已核准規則、原型暗示、Mock 假設與未知事項
3. 標出正常、逾期、失敗、補件、重複付款等待確認路徑
4. 盤點欄位、API 請求／回應、錯誤狀態、權限邊界
5. 產出需求與驗收 Scenario 草稿，附來源與衝突清單
未確認的付款／通知規則要寫「待確認」，不可自行決定。
請先交 SA 和業務負責人審核，再建議後續實作。</pre>
          <CopyPrompt />
          </div>
          <p><b>人工驗收：</b>規則、資料契約及權限已由相關權責確認；未批准內容不得直接寫成 openspec/specs 的真實規格。</p>
        </div>
      </details>

      <details class="lab-accordion" id="role-ux">
        <summary>UX/UI｜檢查 HTML 雛形</summary>
        <div class="detail-body">
          <p>檢查 SA／PM 產生的 HTML 雛形，讓 AI 幫忙整理體驗。</p>
          <p><b>輸入：</b>原型、流程與設計規範。<b>交付：</b>可定位的問題清單、優先順序、調整後畫面與測試結果。</p>
          <div class="role-prompt">
<pre class="code">原型：【原型連結或檔案位置】
流程與規範：【使用者要走的流程與適用的設計規範】

先觀察現有原型，不修改任何檔案。
檢查資訊架構、流程節點、欄位辨識、操作回饋、空狀態、
404／405／權限不足、個資遮罩、鍵盤操作和手機尺寸。
依「問題－證據－使用者影響－最小改善建議」整理。
區分設計缺陷與尚未確認的業務規則。
等我選定改善項目，才透過 Browser／Design Mode 指定修改。
完成後需提供畫面證據與 Diff，不得順手重構無關程式。</pre>
          <CopyPrompt />
          </div>
          <p><b>人工驗收：</b>設計師確認使用者可完成流程，錯誤回饋、手機版及無障礙通過指定情境。</p>
        </div>
      </details>

      <details class="lab-accordion" id="role-frontdesign">
        <summary>前端設計師｜做可操作元件</summary>
        <div class="detail-body">
          <p>原型變成可操作的 Vue 互動與可驗收元件。</p>
          <p><b>輸入：</b>核准流程、設計系統、原型與 API／Mock 範圍。<b>交付：</b>可操作頁面、元件狀態、RWD／無障礙紀錄。</p>
          <div class="role-prompt">
<pre class="code">指定功能：【功能名稱】
依據：【核准流程、設計系統、原型與 API／Mock 範圍】

先唯讀檢查設計系統、Vue／PrimeVue 既有元件與核准的 Scenario。
針對指定功能：
1. 列出資訊架構、版面、互動與表單狀態
2. 沿用既有元件、design token 和互動模式
3. 將 loading、empty、error、403／404／405 等體驗補齊
4. 明確標出尚未確認的業務規則與 Mock 假設
5. 提出同一個功能 Worktree 的最小實作與 RWD 驗收計畫
我確認後才修改，完成時提供 Browser 證據與 Diff。</pre>
          <CopyPrompt />
          </div>
          <p><b>人工驗收：</b>設計負責人確認互動與視覺，前端工程師審查工程品質與共用資產相容性。</p>
        </div>
      </details>

      <details class="lab-accordion" id="role-frontend">
        <summary>Frontend｜確認規格再開發</summary>
        <div class="detail-body">
          <p>規格確認後再切 Worktree，Mock 與互動留同一功能。</p>
          <p><b>輸入：</b>已核准 Scenario、既有 Vue 專案、API／Mock 契約。<b>交付：</b>功能 Diff、測試、Browser 操作證據、提交紀錄。</p>
          <div class="role-prompt">
<pre class="code">指定功能：【這次要處理的完整功能名稱】
依據：【已核准 Scenario 與 API／Mock 契約的位置】

先唯讀檢查 AGENTS.md／README／OpenSpec 與 Git 狀態。
這次只處理指定的完整功能，先提出：
1. 影響的 route、元件、store、API layer、Mock
2. 能沿用的現有模式和不可修改範圍
3. loading、empty、error、403／404／405 等驗收情境
4. 對應的 lint／typecheck／test／build／Browser 驗證
5. 一個功能 Worktree 的實作與提交計畫
API 未確認時不得自行新增業務規則。
計畫核准後才實作，完成後先審查 Diff，再整合至 soda。</pre>
          <CopyPrompt />
          </div>
          <p><b>人工驗收：</b>測試有實際執行證據，Diff 僅含需求修改；不得將未完成測試報成通過。</p>
        </div>
      </details>

      <details class="lab-accordion" id="role-backend">
        <summary>Backend｜檢查 API 與授權</summary>
        <div class="detail-body">
          <p>從 SA 契約檢查 API、授權及資料交易。</p>
          <p><b>輸入：</b>已批准流程、OpenAPI／Swagger、資料模型與現有後端實作。<b>交付：</b>契約差異、交易及錯誤處理方案、整合測試結果。</p>
          <div class="role-prompt">
<pre class="code">指定功能：【功能或 API 名稱】
依據：【已批准流程、OpenAPI／Swagger 與資料模型的位置】

目前只做後端契約分析，不修改程式或資料庫。
1. 以批准的 Scenario 對照 API 請求、回應、狀態及權限
2. 檢查輸入驗證、授權、敏感欄位與資料一致性邊界
3. 列出重複請求、逾時、部分成功、交易失敗的處置
4. 將 Frontend Mock、OpenAPI 與實際程式碼的差異分類
5. 設計可測試的 integration case 與 migration／回復策略
未獲 SA／業務確認的規則不得補成既有契約。待核准再實作。</pre>
          <CopyPrompt />
          </div>
          <p><b>人工驗收：</b>SA 確認契約與規則，後端負責人確認正確性，QA 驗證 API 行為。</p>
        </div>
      </details>

      <details class="lab-accordion" id="role-qa">
        <summary>QA｜產生測試矩陣</summary>
        <div class="detail-body">
          <p>從驗收 Scenario 產生測試矩陣，而不是讓 AI 猜預期結果。</p>
          <p><b>輸入：</b>核准規格、環境與測試帳號權限。<b>交付：</b>案例表、結果、截圖或重現證據、缺陷清單。</p>
          <div class="role-prompt">
<pre class="code">測試對象：【功能或流程名稱，取代下方的報名／繳費／補件舉例】
依據：【核准規格、測試環境與帳號權限範圍，不要貼密碼】

以已核准需求與可驗證系統行為為準，先整理測試計畫。
針對報名／繳費／補件流程：
1. 列正常、錯誤、空資料、逾期、重複操作及權限案例
2. 每案標明前置條件、操作、預期結果與規格來源
3. 尚無核准規則的預期結果標示 BLOCKED／待確認
4. 可執行時使用 Browser 檢查並留存結果和重現步驟
5. 區分 PASS、FAIL、NOT_RUN、BLOCKED，不臆測成功
請勿修改正式資料、權限設定或程式碼。</pre>
          <CopyPrompt />
          </div>
          <p><b>人工驗收：</b>測試負責人查核案例覆蓋和缺陷影響，業務負責人確認預期結果。</p>
        </div>
      </details>

      <details class="lab-accordion" id="role-security">
        <summary>資安／個資｜提早盤點風險</summary>
        <div class="detail-body">
          <p>在設計與開發階段提早做風險盤點。</p>
          <p><b>輸入：</b>資料分類、權限矩陣、資料流、前後端程式及企業資安政策。<b>交付：</b>風險清單、證據、修正責任與複驗結果。</p>
          <div class="role-prompt">
<pre class="code">稽核對象：【功能名稱】
依據：【已去識別化的資料分類、權限矩陣、資料流與資安政策】

以唯讀稽核角色檢查此功能的實際風險與證據。
1. 梳理個資與機敏資料的收集、顯示、傳輸、儲存路徑
2. 對照權限矩陣、輸入驗證、錯誤頁與敏感資訊遮罩
3. 分開檢查前端 UI 防呆與後端真正的授權／資料保護
4. 參照適用 OWASP 項目，但不要在無證據時宣告漏洞
5. 每項輸出位置、影響、重現方式、責任人與複驗條件
不得讀取未授權資料、外傳憑證、修改正式權限或環境。</pre>
          <CopyPrompt />
          </div>
          <p><b>人工驗收：</b>資安／個資負責人決定處置風險與複驗，前端遮罩不能取代後端權限管制。</p>
        </div>
      </details>

      <details class="lab-accordion" id="role-devops">
        <summary>DevOps／維運｜部署與回復</summary>
        <div class="detail-body">
          <p>上線前產出部署與回復計畫。</p>
          <p><b>輸入：</b>部署架構、環境設定、CI/CD、資料變更、驗收結果與維運窗口。<b>交付：</b>部署檢查表、回復策略、監控及交接紀錄。</p>
          <div class="role-prompt">
<pre class="code">版本與範圍：【系統名稱、版本與這次變更】
依據：【部署架構、CI/CD、驗收結果與維運窗口，不要貼密鑰】

先唯讀盤點部署流程，不得自行部署或更動正式環境。
1. 確認版本、環境差異、變更範圍與相依服務
2. 盤點環境變數、密鑰讀取權限、資料 migration
3. 列出上線前的測試、負責人與人工 Approval Gate
4. 擬定回復條件、回復步驟、監控指標和通知窗口
5. 將部署與資料操作的風險標成待確認或阻塞
先交維運／專案負責人核准，再安排正式操作。</pre>
          <CopyPrompt />
          </div>
          <p><b>人工驗收：</b>維運負責人審核部署及回復可行性，正式上線由有權責人員核准。</p>
        </div>
      </details>

      <details class="lab-accordion" id="role-support">
        <summary>系統管理／客服｜追蹤修復</summary>
        <div class="detail-body">
          <p>將使用問題變成可追蹤修復工作。</p>
          <p><b>輸入：</b>去識別化通報、操作路徑、系統版本、錯誤紀錄與支援知識庫。<b>交付：</b>問題分類、重現方式、Issue 與操作說明。</p>
          <div class="role-prompt">
<pre class="code">系統：【系統名稱與版本】
通報內容：【貼上已去識別化的通報、操作路徑與錯誤紀錄】

請先整理使用者通報，不存取或更改正式資料。
1. 隱去個資、帳號、Token 與敏感截圖內容
2. 分辨操作問題、系統缺陷、權限問題及需求變更
3. 整理環境、版本、操作步驟、預期／實際結果
4. 無法重現或缺少依據時標成待確認，禁止編造原因
5. 產生可交 QA／SA 的 Issue 草稿和使用者回覆重點
須由支援負責人審查後才建立對外回覆或修復排程。</pre>
          <CopyPrompt />
          </div>
          <p><b>人工驗收：</b>客服／維運確認問題分類與外部回覆，QA 確認缺陷可重現，PM 決定排程。</p>
        </div>
      </details>

      <details class="lab-accordion" id="role-lead">
        <summary>主管／Coordinator｜排優先級</summary>
        <div class="detail-body">
          <p>跨專案決定工作優先級與 AI 派工邊界。</p>
          <p><b>輸入：</b>各專案需求、既有承諾、團隊容量及阻塞。<b>交付：</b>優先級、Owner、可並行範圍、決策與驗收閘門。</p>
          <div class="role-prompt">
<pre class="code">專案範圍：【要一起排序的專案】
依據：【各專案需求、既有承諾、團隊容量與阻塞】

以管理者協調模式整理目前專案工作，不直接派工或修改。
請依實際可取得的資料：
1. 列出工作目標、業務價值、期限、風險與阻塞
2. 區分可獨立驗收與共享檔案／共用元件依賴的工作
3. 建議 Solo、唯讀多代理分析或獨立 Worktree 的原因
4. 明確界定每個 Agent 的讀／寫範圍、成果與驗收者
5. 排出需要人工審核的範圍、權限與整合決策
6. 將未知工時、資源與風險明確標成待確認
先輸出控制表；我核准後，才使用正式 Orchestration 派工。</pre>
          <CopyPrompt />
          </div>
          <p><b>人工驗收：</b>主管確認資源與優先順序；Coordinator 可協調技術決策，但不能代替業務批准。</p>
        </div>
      </details>

      <details class="lab-accordion">
        <summary>12 種職能各負責什麼</summary>
        <div class="detail-body">
        <div class="grid three">
        <div class="card accent"><strong>PM｜專案經理</strong><p>需求變更、WBS、里程碑與風險；確認交付、時程及責任，不能讓 AI 自行承諾。</p><a class="role-jump" href="#role-pm">查看情境與 Prompt</a></div>
        <div class="card accent"><strong>PO｜業務負責人</strong><p>釐清業務價值、優先順序、接受條件；負責需求與規則的核准。</p><a class="role-jump" href="#role-po">查看情境與 Prompt</a></div>
        <div class="card accent"><strong>SA｜系統分析師</strong><p>服務流程、角色權限、狀態轉換、API 契約；區分批准需求與原型假設。</p><a class="role-jump" href="#role-sa">查看情境與 Prompt</a></div>
        <div class="card"><strong>UX/UI｜設計師</strong><p>資訊架構、原型可用性、RWD、無障礙、例外狀態的體驗驗收。</p><a class="role-jump" href="#role-ux">查看情境與 Prompt</a></div>
        <div class="card"><strong>前端設計師</strong><p>將互動原型落成可測的 Vue 頁面，治理元件與版面品質。</p><a class="role-jump" href="#role-frontdesign">查看情境與 Prompt</a></div>
        <div class="card"><strong>Frontend｜前端工程師</strong><p>功能 Worktree、共用元件、Mock／API 整合、工程品質與 Diff。</p><a class="role-jump" href="#role-frontend">查看情境與 Prompt</a></div>
        <div class="card"><strong>Backend｜後端工程師</strong><p>API 契約、權限、狀態交易與資料完整性，配合前端整合測試。</p><a class="role-jump" href="#role-backend">查看情境與 Prompt</a></div>
        <div class="card"><strong>QA｜測試人員</strong><p>從已核准 Scenario 建立正常、邊界、失敗、權限案例與證據。</p><a class="role-jump" href="#role-qa">查看情境與 Prompt</a></div>
        <div class="card"><strong>資安／個資負責人</strong><p>資料最小化、風險評估、權限與供應商資料處理界線。</p><a class="role-jump" href="#role-security">查看情境與 Prompt</a></div>
        <div class="card"><strong>DevOps｜維運</strong><p>部署計畫、環境、回復策略、監控及上線變更管制。</p><a class="role-jump" href="#role-devops">查看情境與 Prompt</a></div>
        <div class="card"><strong>系統管理／客服</strong><p>操作回饋、障礙重現、知識庫與維運交接。</p><a class="role-jump" href="#role-support">查看情境與 Prompt</a></div>
        <div class="card"><strong>Lead｜主管／協調者</strong><p>多專案優先順序、AI 寫入邊界、審查 Gate 與交付決策。</p><a class="role-jump" href="#role-lead">查看情境與 Prompt</a></div>
      </div>
        </div>
      </details>
      <div class="callout"><b>把各職能串起來：</b>PM 整理計畫 → PO 核准業務 → SA 建立契約 → UX/UI／前端設計師定義體驗 → 前後端實作 → QA／資安驗收 → 維運與支援交接 → 主管依權責決定交付。Orca 負責協作與可追溯工作；人負責業務決策和品質責任。</div>
      <p class="chapter-back"><a href="#chapter-toc">回本頁目錄</a></p>
    </div>
  </section>


</template>
