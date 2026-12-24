<script setup>
import Callout from "../Callout.vue";
import Chapter from "../Chapter.vue";
import Fold from "../Fold.vue";
import CopyPrompt from "../CopyPrompt.vue";
import Role from "../art/Role.vue";
</script>
<template>
<Chapter id="crossroles" title="依職能找用法" description="12 種工作各自的做法和提示詞">
      <p>這些是建議做法，不是 Orca 內建功能。Orca 幫你分工和留紀錄。決定和品質由人負責。</p>
      <p class="note">先把【】換成自己的內容；機敏資料先去識別化。</p>

      <div class="roles">
      <Fold id="role-pm" title="PM 專案經理｜排計畫">
          <template #summary><Role id="pm" /><span>PM 專案經理｜排計畫</span></template>
          <p>有新需求，先不要叫 AI 開發。也不讓 AI 自行承諾時程。</p>
          <p><b>輸入：</b>合約範圍、需求變更、會議紀錄、交期和人力。<br><b>交付：</b>工作拆解表（WBS）、里程碑、相依關係、風險和決策紀錄。沒有依據的工期，不要寫得很精確。</p>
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
          <p><b>人工驗收：</b>工作拆解表對得上合約。誰負責、誰決定寫清楚。範圍變更有人授權。</p>
        </Fold>

      <Fold id="role-po" title="PO 業務負責人｜決定做什麼">
          <template #summary><Role id="po" /><span>PO 業務負責人｜決定做什麼</span></template>
          <p><b>輸入：</b>業務目標、使用者需求、法規或合約限制、SA 的問題清單。<br><b>交付：</b>優先順序、驗收條件、核准或駁回紀錄。</p>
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
          <p><b>人工驗收：</b>PO 或業務主管確認價值、範圍、規則和接受條件。AI 不能代簽核准。</p>
        </Fold>

      <Fold id="role-sa" title="SA 系統分析｜整理流程">
          <template #summary><Role id="sa" /><span>SA 系統分析｜整理流程</span></template>
          <p><b>輸入：</b>核准的需求、訪談紀錄、現有資料、API 文件、前後台原型。<br><b>交付：</b>角色、流程和狀態表、資料格式約定（契約）、OpenSpec 草稿和差異報告。</p>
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
          <p><b>人工驗收：</b>規則、資料格式和權限，由有權責的人確認。沒批准的內容，不能寫進 openspec/specs。</p>
        </Fold>

      <Fold id="role-ux" title="UX/UI 設計師｜檢查雛形">
          <template #summary><Role id="ux" /><span>UX/UI 設計師｜檢查雛形</span></template>
          <p><b>輸入：</b>SA／PM 的 HTML 原型、流程和設計規範。<br><b>交付：</b>指得出位置的問題清單、優先順序、改好的畫面和測試結果。</p>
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
          <p><b>人工驗收：</b>設計師確認使用者走得完流程。錯誤提示、手機版和無障礙都通過指定情境。</p>
        </Fold>

      <Fold id="role-frontdesign" title="前端設計師｜做可操作元件">
          <template #summary><Role id="frontdesign" /><span>前端設計師｜做可操作元件</span></template>
          <p><b>輸入：</b>核准的流程、設計系統、原型和 API／Mock（假資料）範圍。<br><b>交付：</b>可操作的 Vue 頁面、元件狀態、手機版和無障礙紀錄。</p>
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
          <p><b>人工驗收：</b>設計負責人看互動和畫面。前端工程師看程式品質，以及共用元件能不能相容。</p>
        </Fold>

      <Fold id="role-frontend" title="Frontend 前端｜先確認規格">
          <template #summary><Role id="frontend" /><span>Frontend 前端｜先確認規格</span></template>
          <p>規格確認後才開工作樹。Mock、API 整合和互動放同一個功能。也要顧好共用元件與工程品質。</p>
          <p><b>輸入：</b>核准的情境、現有 Vue 專案、API／Mock 約定。<br><b>交付：</b>改了哪些（Diff）、測試、瀏覽器操作紀錄、提交紀錄。</p>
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
計畫核准後才實作，完成後先審查 Diff，再合併到團隊的整合分支。</pre>
          <CopyPrompt />
          </div>
          <p><b>人工驗收：</b>測試要真的跑過，修改只含這次需求。沒做完的測試，不能寫通過。</p>
        </Fold>

      <Fold id="role-backend" title="Backend 後端｜查 API 與授權">
          <template #summary><Role id="backend" /><span>Backend 後端｜查 API 與授權</span></template>
          <p><b>輸入：</b>SA 批准的流程、API 文件（OpenAPI／Swagger）、資料模型和現有後端程式。<br><b>交付：</b>和約定不一樣的地方、交易和錯誤處理做法、整合測試結果。</p>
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
          <p><b>人工驗收：</b>SA 確認規則，後端負責人確認做得對，QA 測 API。</p>
        </Fold>

      <Fold id="role-qa" title="QA 測試｜列出測試情況">
          <template #summary><Role id="qa" /><span>QA 測試｜列出測試情況</span></template>
          <p><b>輸入：</b>核准的規格、測試環境和帳號權限。<br><b>交付：</b>測試案例和結果、截圖或重現證據、缺陷清單。</p>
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
          <p><b>人工驗收：</b>測試負責人查有沒有漏測、缺陷影響多大。業務負責人確認預期結果。</p>
        </Fold>

      <Fold id="role-security" title="資安／個資｜提早找風險">
          <template #summary><Role id="security" /><span>資安／個資｜提早找風險</span></template>
          <p>設計和開發時就要盤點。包含資料最小化與供應商資料處理界線。</p>
          <p><b>輸入：</b>資料分類、權限表、資料怎麼流、前後端程式和公司資安政策。<br><b>交付：</b>風險清單、證據、誰要修、複驗結果。</p>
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
          <p><b>人工驗收：</b>資安或個資負責人決定怎麼處理風險。畫面遮住資料，不能代替後端權限管制。</p>
        </Fold>

      <Fold id="role-devops" title="DevOps 維運｜上線與復原">
          <template #summary><Role id="devops" /><span>DevOps 維運｜上線與復原</span></template>
          <p><b>輸入：</b>部署架構、環境設定、CI/CD、資料變更、驗收結果和維運窗口。<br><b>交付：</b>上線前檢查表、回復方法、監控和交接紀錄。</p>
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
          <p><b>人工驗收：</b>維運負責人確認部署和回復做得到。正式上線由有權的人核准。</p>
        </Fold>

      <Fold id="role-support" title="系統管理／客服｜追蹤修復">
          <template #summary><Role id="support" /><span>系統管理／客服｜追蹤修復</span></template>
          <p><b>輸入：</b>拿掉個資的通報、操作步驟、系統版本、錯誤紀錄和支援知識庫。<br><b>交付：</b>問題分類、重現方法、Issue、操作說明與維運交接。</p>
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
          <p><b>人工驗收：</b>客服或維運確認分類和對外回覆。QA 確認問題重現得出來。PM 決定排程。</p>
        </Fold>

      <Fold id="role-lead" title="主管／協調者｜排優先順序">
          <template #summary><Role id="lead" /><span>主管／協調者｜排優先順序</span></template>
          <p><b>輸入：</b>各專案需求、已答應的事、團隊人力和卡住的事。<br><b>交付：</b>專案先後順序、負責人、AI 哪些能同時做、決策和驗收關卡。</p>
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
          <p><b>人工驗收：</b>主管確認人力和順序。協調 AI（Coordinator）可以協調技術決定，不能代替業務批准。</p>
        </Fold>
      </div>

      </Chapter>


</template>
