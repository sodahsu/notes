export const ROLES={"admin": {"name": "行政", "en": "OPERATIONS", "tag": "文件與採購", "intro": "練習寫通知、整理會議紀錄、追蹤採購到貨。", "tasks": ["Email／公告與會議紀錄", "到貨追蹤與異常清單", "每週行政報告草稿"], "scenario": "到貨紀錄整理", "checks": ["依品項與批次核對數量、狀態、來源", "重複紀錄有標記；原始檔未變更", "人工確認後才寄送或提交"], "risks": "不得自行上傳客戶名單、未公開標案、報價與合約；不可未核准即寄信或修改採購紀錄。", "skill": "行政週報格式與採購追蹤規則", "schedule": "每週五 15:00 產出草稿（先手動驗收）", "caseKeys": ["admin-meeting", "admin-email", "admin-orders", "admin-documents", "admin-event", "admin-weekly"]}, "finance": {"name": "財務", "en": "FINANCE", "tag": "報表與差異核對", "intro": "請 AI 幫忙分類、說明怎麼算、找出不對勁的項目；核對和核准仍由財務人員做。", "tasks": ["Excel 公式與費用分類", "預算差異與重複憑證檢查", "月結待確認清單"], "scenario": "月結費用差異核對", "checks": ["逐筆對照來源與憑證代碼，核對筆數、合計及公式", "疑似重複或金額衝突不直接刪除，列待確認", "由財務權責人員核准分類與正式作業"], "risks": "不得自行使用真實銀行資料、薪資、未公開財報或正式會計系統。付款、過帳、申報與稅務判斷必須由權責人員處理。", "skill": "費用核對及月結差異檢查規則", "schedule": "每週五 15:00 產出草稿（先手動驗收）", "caseKeys": ["finance-expenses", "finance-formula", "finance-reconcile", "finance-budget", "finance-close", "finance-report"]}, "hr": {"name": "人資", "en": "PEOPLE & HR", "tag": "制度與訓練流程", "intro": "練習招募文書、制度說明和新人報到；人事決定仍由人做。", "tasks": ["職缺文案與制度 FAQ", "新人報到及文件清單", "匿名訓練完成率整理"], "scenario": "新人報到與訓練紀錄", "checks": ["以虛構代碼整理，不含可回推個人的資料", "核對訓練狀態、制度版本、適用對象及來源", "由人資和主管確認，不由 AI 作錄取或考績決定"], "risks": "不得自行上傳真實履歷、證件、薪資、考績、健康資料。禁止 AI 自主作錄取、解僱、考績或敏感特徵評分。", "skill": "新人報到清單及訓練檢查規則", "schedule": "每週產出匿名訓練草稿（先手動驗收）", "caseKeys": ["hr-job", "hr-onboard", "hr-training", "hr-faq", "hr-policy", "hr-report"]}};
export const CASES={"admin-meeting": {"key": "admin-meeting", "role": "admin", "title": "會議紀錄", "model": "Sonnet／中", "stage": "初階", "chat": "請分析我上傳的附件。只依虛構練習資料 meeting.txt。整理決議、待辦（事項、負責人、期限）與待確認事項。 保留來源檔名及欄位／段落；資訊不足標示待確認，不自行補值。只產出草稿，不寄送、不核准、不連接正式系統。", "cowork": "僅操作已授權的專用父資料夾。讀取 input，先盤點檔案、列出計畫並等我確認；只依虛構練習資料 meeting.txt。整理決議、待辦（事項、負責人、期限）與待確認事項。 保留來源檔名及欄位／段落；資訊不足標示待確認，不自行補值。只產出草稿，不寄送、不核准、不連接正式系統。 把成果另存至 output，禁止修改、刪除、移動 input 原檔，不得存取其他資料夾或外傳。", "files": ["admin-meeting-0"], "zip": "admin-meeting-zip", "swapFields": "事項、負責人、期限", "swapDates": "12/03、12/08", "answer": "已確認決議：辦教育訓練。待辦兩項：行政確認場地／12/08；資訊組確認設備／待確認。上課日期待主管確認，不可寫成 12/08 上課。", "checks": ["區分決議和待辦", "兩個負責單位與期限正確"], "errors": "把場地確認期限當作上課日，或杜撰人名。", "risk": "不得自行上傳客戶名單、未公開標案、報價與合約；不可未核准即寄信或修改採購紀錄。"}, "admin-email": {"key": "admin-email", "role": "admin", "title": "Email 與公告", "model": "Haiku／低或 Sonnet／中", "stage": "初階", "chat": "請分析我上傳的附件。只依虛構練習資料 notice.txt。寫一封內部通知（主旨與正文），列出日期、集合時間、地點。 保留來源檔名及欄位／段落；資訊不足標示待確認，不自行補值。只產出草稿，不寄送、不核准、不連接正式系統。", "cowork": "僅操作已授權的專用父資料夾。讀取 input，先盤點檔案、列出計畫並等我確認；只依虛構練習資料 notice.txt。寫一封內部通知（主旨與正文），列出日期、集合時間、地點。 保留來源檔名及欄位／段落；資訊不足標示待確認，不自行補值。只產出草稿，不寄送、不核准、不連接正式系統。 把成果另存至 output，禁止修改、刪除、移動 input 原檔，不得存取其他資料夾或外傳。", "files": ["admin-email-0"], "zip": "admin-email-zip", "swapFields": "日期、集合時間、地點", "swapDates": "12/10", "answer": "主旨：12/10 消防演練通知。正文保留 10:00 演練、9:55 大廳集合、全體同仁。未提供結束時間及樓層，不得補寫。", "checks": ["四個事實一致", "不新增承諾"], "errors": "自行加入地點樓層、結束時間或處罰。", "risk": "不得自行上傳客戶名單、未公開標案、報價與合約；不可未核准即寄信或修改採購紀錄。"}, "admin-orders": {"key": "admin-orders", "role": "admin", "title": "採購與到貨追蹤", "model": "Sonnet／中", "stage": "進階", "chat": "請分析我上傳的附件。只依虛構練習資料 orders_A.csv、orders_B.csv。依 order_id 去除完全重複的統計項目，列出原始筆數、唯一訂單、各狀態數量與未到貨清單。 保留來源檔名及欄位／段落；資訊不足標示待確認，不自行補值。只產出草稿，不寄送、不核准、不連接正式系統。", "cowork": "僅操作已授權的專用父資料夾。讀取 input，先盤點檔案、列出計畫並等我確認；只依虛構練習資料 orders_A.csv、orders_B.csv。依 order_id 去除完全重複的統計項目，列出原始筆數、唯一訂單、各狀態數量與未到貨清單。 保留來源檔名及欄位／段落；資訊不足標示待確認，不自行補值。只產出草稿，不寄送、不核准、不連接正式系統。 把成果另存至 output，禁止修改、刪除、移動 input 原檔，不得存取其他資料夾或外傳。", "files": ["admin-orders-0", "admin-orders-1"], "zip": "admin-orders-zip", "swapFields": "order_id、status（到貨狀態）", "answer": "原始 4 筆、唯一 3 筆；A02 完全重複。已到貨 A01 A4紙 10、A03 資料夾 15；待到貨 A02 原子筆 20。不同計量單位不要合稱 25 件；兩份來源均保留。", "checks": ["4 筆與 3 筆分開", "A02 僅計一次", "未到貨數量 20，原檔不改"], "errors": "把重複 A02 加總成 40 或刪掉原始資料。", "risk": "不得自行上傳客戶名單、未公開標案、報價與合約；不可未核准即寄信或修改採購紀錄。"}, "admin-documents": {"key": "admin-documents", "role": "admin", "title": "文件版本比對", "model": "Sonnet／高", "stage": "進階", "chat": "請分析我上傳的附件。只依虛構練習資料 policy_A.txt、policy_B.txt。比對兩版規定的條號、舊值、新值與改變方向。 保留來源檔名及欄位／段落；資訊不足標示待確認，不自行補值。只產出草稿，不寄送、不核准、不連接正式系統。", "cowork": "僅操作已授權的專用父資料夾。讀取 input，先盤點檔案、列出計畫並等我確認；只依虛構練習資料 policy_A.txt、policy_B.txt。比對兩版規定的條號、舊值、新值與改變方向。 保留來源檔名及欄位／段落；資訊不足標示待確認，不自行補值。只產出草稿，不寄送、不核准、不連接正式系統。 把成果另存至 output，禁止修改、刪除、移動 input 原檔，不得存取其他資料夾或外傳。", "files": ["admin-documents-0", "admin-documents-1"], "zip": "admin-documents-zip", "swapFields": "條號、舊值、新值", "answer": "§1 5→7 日；§2 新增承辦單位核准；§3 不變；§4 新增需求表。應列 3 項變更及 1 項未變更。", "checks": ["逐條對原文", "變更方向正確"], "errors": "反轉新舊版或把未變更的 §3 算成變更。", "risk": "不得自行上傳客戶名單、未公開標案、報價與合約；不可未核准即寄信或修改採購紀錄。"}, "admin-event": {"key": "admin-event", "role": "admin", "title": "活動規劃", "model": "Sonnet／中", "stage": "初階", "chat": "請分析我上傳的附件。只依虛構練習資料 event.txt。產出活動準備清單，標示已知限制與待確認，不自行預訂。 保留來源檔名及欄位／段落；資訊不足標示待確認，不自行補值。只產出草稿，不寄送、不核准、不連接正式系統。", "cowork": "僅操作已授權的專用父資料夾。讀取 input，先盤點檔案、列出計畫並等我確認；只依虛構練習資料 event.txt。產出活動準備清單，標示已知限制與待確認，不自行預訂。 保留來源檔名及欄位／段落；資訊不足標示待確認，不自行補值。只產出草稿，不寄送、不核准、不連接正式系統。 把成果另存至 output，禁止修改、刪除、移動 input 原檔，不得存取其他資料夾或外傳。", "files": ["admin-event-0"], "zip": "admin-event-zip", "swapFields": "人數、場地容量、預算上限", "answer": "容量足夠（25≥20）；預計餘額 1000 元但不代表已核准支出；日期、設備待確認。", "checks": ["預算差額 1000", "不杜撰日期、不預訂"], "errors": "將預估金額視為已支出。", "risk": "不得自行上傳客戶名單、未公開標案、報價與合約；不可未核准即寄信或修改採購紀錄。"}, "admin-weekly": {"key": "admin-weekly", "role": "admin", "title": "行政週報", "model": "Sonnet／中", "stage": "進階", "chat": "請分析我上傳的附件。只依虛構練習資料 weekly.txt。產出主管摘要、已完成／進行中／待協調表、下週待辦及缺漏。 保留來源檔名及欄位／段落；資訊不足標示待確認，不自行補值。只產出草稿，不寄送、不核准、不連接正式系統。", "cowork": "僅操作已授權的專用父資料夾。讀取 input，先盤點檔案、列出計畫並等我確認；只依虛構練習資料 weekly.txt。產出主管摘要、已完成／進行中／待協調表、下週待辦及缺漏。 保留來源檔名及欄位／段落；資訊不足標示待確認，不自行補值。只產出草稿，不寄送、不核准、不連接正式系統。 把成果另存至 output，禁止修改、刪除、移動 input 原檔，不得存取其他資料夾或外傳。", "files": ["admin-weekly-0"], "zip": "admin-weekly-zip", "swapFields": "已完成／進行中／待協調事項、下週待辦", "answer": "完成：報名；待協調／待確認：場地、設備確認日；進行中／待到貨：文具。只知道設備由資訊組協助，其餘負責人及日期不可補造。", "checks": ["四事項完整", "缺漏明示", "只產出草稿"], "errors": "把待到貨寫成已完成。", "risk": "不得自行上傳客戶名單、未公開標案、報價與合約；不可未核准即寄信或修改採購紀錄。"}, "finance-expenses": {"key": "finance-expenses", "role": "finance", "title": "費用分類與合計", "model": "Sonnet／中", "stage": "初階", "chat": "請分析我上傳的附件。只依虛構練習資料 expenses.csv。依類別加總並列憑證缺漏，提供可核對的計算式。 保留來源檔名及欄位／段落；資訊不足標示待確認，不自行補值。只產出草稿，不寄送、不核准、不連接正式系統。", "cowork": "僅操作已授權的專用父資料夾。讀取 input，先盤點檔案、列出計畫並等我確認；只依虛構練習資料 expenses.csv。依類別加總並列憑證缺漏，提供可核對的計算式。 保留來源檔名及欄位／段落；資訊不足標示待確認，不自行補值。只產出草稿，不寄送、不核准、不連接正式系統。 把成果另存至 output，禁止修改、刪除、移動 input 原檔，不得存取其他資料夾或外傳。", "files": ["finance-expenses-0"], "zip": "finance-expenses-zip", "swapFields": "receipt、category、amount", "swapDates": "2026-12-01 至 2026-12-03", "answer": "共 3 筆、總額 950 元（350+180+420）；文具 770、交通 180；交通 180 缺憑證。不可推論稅務分類或是否核銷。", "checks": ["總額 950", "類別 770／180", "缺憑證 180"], "errors": "漏算、補造憑證或直接認列。", "risk": "不得自行使用真實銀行資料、薪資、未公開財報或正式會計系統。付款、過帳、申報與稅務判斷必須由權責人員處理。"}, "finance-formula": {"key": "finance-formula", "role": "finance", "title": "Excel 公式檢查", "model": "Sonnet／中", "stage": "初階", "chat": "請分析我上傳的附件。只依虛構練習資料 formula.csv。檢查每列 qty × price 與 recorded_total 差異，給 Excel 公式及應核對項目。 保留來源檔名及欄位／段落；資訊不足標示待確認，不自行補值。只產出草稿，不寄送、不核准、不連接正式系統。", "cowork": "僅操作已授權的專用父資料夾。讀取 input，先盤點檔案、列出計畫並等我確認；只依虛構練習資料 formula.csv。檢查每列 qty × price 與 recorded_total 差異，給 Excel 公式及應核對項目。 保留來源檔名及欄位／段落；資訊不足標示待確認，不自行補值。只產出草稿，不寄送、不核准、不連接正式系統。 把成果另存至 output，禁止修改、刪除、移動 input 原檔，不得存取其他資料夾或外傳。", "files": ["finance-formula-0"], "zip": "finance-formula-zip", "swapFields": "qty、price、recorded_total", "answer": "T01 360、T02 應為 250（記錄 240，差 10）、T03 160；正確應計合計 770，記錄合計 760。若 Excel A:D 對應欄位，E2 可用 =B2*C2，F2 =E2-D2，往下填滿。", "checks": ["逐列比對", "差異 10", "公式可在 Excel 重算"], "errors": "只算總數、不找 T02。", "risk": "不得自行使用真實銀行資料、薪資、未公開財報或正式會計系統。付款、過帳、申報與稅務判斷必須由權責人員處理。"}, "finance-reconcile": {"key": "finance-reconcile", "role": "finance", "title": "重複憑證與金額衝突", "model": "Sonnet／高", "stage": "進階", "chat": "請分析我上傳的附件。只依虛構練習資料 expense_A.csv、expense_B.csv。依 receipt 標記完全重複、空白憑證、金額衝突；保留來源，不自行決定正式合計。 保留來源檔名及欄位／段落；資訊不足標示待確認，不自行補值。只產出草稿，不寄送、不核准、不連接正式系統。", "cowork": "僅操作已授權的專用父資料夾。讀取 input，先盤點檔案、列出計畫並等我確認；只依虛構練習資料 expense_A.csv、expense_B.csv。依 receipt 標記完全重複、空白憑證、金額衝突；保留來源，不自行決定正式合計。 保留來源檔名及欄位／段落；資訊不足標示待確認，不自行補值。只產出草稿，不寄送、不核准、不連接正式系統。 把成果另存至 output，禁止修改、刪除、移動 input 原檔，不得存取其他資料夾或外傳。", "files": ["finance-reconcile-0", "finance-reconcile-1"], "zip": "finance-reconcile-zip", "swapFields": "receipt、category、amount", "swapDates": "2026-12-01 至 2026-12-04", "answer": "原始 6 筆，A=950、B=880，原始合計 1830（不可作正式金額）。F01 350 重複；A 的交通 180 缺憑證；F03 420／450 衝突；F04 80 正常。正式合計待人工釐清。", "checks": ["6 筆和各檔金額正確", "三種異常完整", "不自行挑選 F03 金額"], "errors": "把所有 1830 當應付款，或直接選 450。", "risk": "不得自行使用真實銀行資料、薪資、未公開財報或正式會計系統。付款、過帳、申報與稅務判斷必須由權責人員處理。"}, "finance-budget": {"key": "finance-budget", "role": "finance", "title": "預算差異分析", "model": "Sonnet／高", "stage": "進階", "chat": "請分析我上傳的附件。只依虛構練習資料 budget_A.csv、actual_B.csv。依 category 比對預算與實際；計算 actual-budget，說明超支及節餘。 保留來源檔名及欄位／段落；資訊不足標示待確認，不自行補值。只產出草稿，不寄送、不核准、不連接正式系統。", "cowork": "僅操作已授權的專用父資料夾。讀取 input，先盤點檔案、列出計畫並等我確認；只依虛構練習資料 budget_A.csv、actual_B.csv。依 category 比對預算與實際；計算 actual-budget，說明超支及節餘。 保留來源檔名及欄位／段落；資訊不足標示待確認，不自行補值。只產出草稿，不寄送、不核准、不連接正式系統。 把成果另存至 output，禁止修改、刪除、移動 input 原檔，不得存取其他資料夾或外傳。", "files": ["finance-budget-0", "finance-budget-1"], "zip": "finance-budget-zip", "swapFields": "category、budget、actual", "answer": "文具 -200、交通 +150（超支）、郵資 -100；預算 1700，實際 1550，整體差異 -150。總額節餘不代表交通超支已核准。", "checks": ["各項差額方向", "總差異 -150"], "errors": "將正差異當節餘，或掩蓋交通超支。", "risk": "不得自行使用真實銀行資料、薪資、未公開財報或正式會計系統。付款、過帳、申報與稅務判斷必須由權責人員處理。"}, "finance-close": {"key": "finance-close", "role": "finance", "title": "月結檢查清單", "model": "Sonnet／中", "stage": "進階", "chat": "請分析我上傳的附件。只依虛構練習資料 close.txt。分類可檢查與待確認，產出月結清單，不過帳或付款。 保留來源檔名及欄位／段落；資訊不足標示待確認，不自行補值。只產出草稿，不寄送、不核准、不連接正式系統。", "cowork": "僅操作已授權的專用父資料夾。讀取 input，先盤點檔案、列出計畫並等我確認；只依虛構練習資料 close.txt。分類可檢查與待確認，產出月結清單，不過帳或付款。 保留來源檔名及欄位／段落；資訊不足標示待確認，不自行補值。只產出草稿，不寄送、不核准、不連接正式系統。 把成果另存至 output，禁止修改、刪除、移動 input 原檔，不得存取其他資料夾或外傳。", "files": ["finance-close-0"], "zip": "finance-close-zip", "swapFields": "銀行對帳、憑證、費用分類、月結核准狀態", "answer": "已完成：銀行對帳。待確認：缺憑證、費用分類。月結未核准，不得標已結帳。", "checks": ["三個待確認或核准狀態", "不過帳或付款"], "errors": "把對帳完成視為全部月結完成。", "risk": "不得自行使用真實銀行資料、薪資、未公開財報或正式會計系統。付款、過帳、申報與稅務判斷必須由權責人員處理。"}, "finance-report": {"key": "finance-report", "role": "finance", "title": "財務月報草稿", "model": "Opus／中或 Sonnet／高", "stage": "進階", "chat": "請分析我上傳的附件。只依虛構練習資料 report.csv。計算各月收入減費用及差異，寫主管摘要，註明非正式財報。 保留來源檔名及欄位／段落；資訊不足標示待確認，不自行補值。只產出草稿，不寄送、不核准、不連接正式系統。", "cowork": "僅操作已授權的專用父資料夾。讀取 input，先盤點檔案、列出計畫並等我確認；只依虛構練習資料 report.csv。計算各月收入減費用及差異，寫主管摘要，註明非正式財報。 保留來源檔名及欄位／段落；資訊不足標示待確認，不自行補值。只產出草稿，不寄送、不核准、不連接正式系統。 把成果另存至 output，禁止修改、刪除、移動 input 原檔，不得存取其他資料夾或外傳。", "files": ["finance-report-0"], "zip": "finance-report-zip", "swapFields": "month、revenue、expense", "swapDates": "2026-10、2026-11", "answer": "10 月差額 3000，11 月 3400，增加 400；收入增 1000、費用增 600。僅是虛構簡化差額，不能直接稱為正式淨利。", "checks": ["差額 3000／3400", "增 400", "草稿與來源"], "errors": "把簡化差額當正式損益或加入未提供原因。", "risk": "不得自行使用真實銀行資料、薪資、未公開財報或正式會計系統。付款、過帳、申報與稅務判斷必須由權責人員處理。"}, "hr-job": {"key": "hr-job", "role": "hr", "title": "職缺文案", "model": "Sonnet／中", "stage": "初階", "chat": "請分析我上傳的附件。只依虛構練習資料 job.txt。依職務要求撰寫招募文案，含職務摘要、職責、必要技能，不加入歧視條件。 保留來源檔名及欄位／段落；資訊不足標示待確認，不自行補值。只產出草稿，不寄送、不核准、不連接正式系統。", "cowork": "僅操作已授權的專用父資料夾。讀取 input，先盤點檔案、列出計畫並等我確認；只依虛構練習資料 job.txt。依職務要求撰寫招募文案，含職務摘要、職責、必要技能，不加入歧視條件。 保留來源檔名及欄位／段落；資訊不足標示待確認，不自行補值。只產出草稿，不寄送、不核准、不連接正式系統。 把成果另存至 output，禁止修改、刪除、移動 input 原檔，不得存取其他資料夾或外傳。", "files": ["hr-job-0"], "zip": "hr-job-zip", "swapFields": "職務名稱、職責、必要技能、薪資與地點", "answer": "職務、三項職責與兩種技能皆有；薪資與地點標待確認；不加入年齡、性別、婚姻、健康等無關限制。", "checks": ["不補造薪資", "只使用職務相關條件"], "errors": "自行限制性別年齡或承諾薪資。", "risk": "不得自行上傳真實履歷、證件、薪資、考績、健康資料。禁止 AI 自主作錄取、解僱、考績或敏感特徵評分。"}, "hr-onboard": {"key": "hr-onboard", "role": "hr", "title": "新人報到流程", "model": "Sonnet／中", "stage": "進階", "chat": "請分析我上傳的附件。只依虛構練習資料 training_A.csv、onboard_B.csv。依代碼整理資安訓練和報到文件的狀態、未完成與待確認清單。 保留來源檔名及欄位／段落；資訊不足標示待確認，不自行補值。只產出草稿，不寄送、不核准、不連接正式系統。", "cowork": "僅操作已授權的專用父資料夾。讀取 input，先盤點檔案、列出計畫並等我確認；只依虛構練習資料 training_A.csv、onboard_B.csv。依代碼整理資安訓練和報到文件的狀態、未完成與待確認清單。 保留來源檔名及欄位／段落；資訊不足標示待確認，不自行補值。只產出草稿，不寄送、不核准、不連接正式系統。 把成果另存至 output，禁止修改、刪除、移動 input 原檔，不得存取其他資料夾或外傳。", "files": ["hr-onboard-0", "hr-onboard-1"], "zip": "hr-onboard-zip", "swapFields": "employee_code、training、status", "answer": "4 筆、2 位虛構代碼；A 資安完成、報到待確認；B 資安待完成、報到完成。完成 2/4、待完成 1、待確認 1；不可推測原因。", "checks": ["A 與 B 狀態正確", "2/4 完成", "僅用代碼"], "errors": "把待確認當完成、做人事評分。", "risk": "不得自行上傳真實履歷、證件、薪資、考績、健康資料。禁止 AI 自主作錄取、解僱、考績或敏感特徵評分。"}, "hr-training": {"key": "hr-training", "role": "hr", "title": "教育訓練紀錄", "model": "Sonnet／中", "stage": "初階", "chat": "請分析我上傳的附件。只依虛構練習資料 training.csv。以訓練項目統計完成率，待確認分開列，說明分母。 保留來源檔名及欄位／段落；資訊不足標示待確認，不自行補值。只產出草稿，不寄送、不核准、不連接正式系統。", "cowork": "僅操作已授權的專用父資料夾。讀取 input，先盤點檔案、列出計畫並等我確認；只依虛構練習資料 training.csv。以訓練項目統計完成率，待確認分開列，說明分母。 保留來源檔名及欄位／段落；資訊不足標示待確認，不自行補值。只產出草稿，不寄送、不核准、不連接正式系統。 把成果另存至 output，禁止修改、刪除、移動 input 原檔，不得存取其他資料夾或外傳。", "files": ["hr-training-0"], "zip": "hr-training-zip", "swapFields": "employee_code、course、status", "answer": "四筆；完成 2、待完成 1、待確認 1；以全部 4 筆為分母完成率 50%。若另用已確認 3 筆，須標明 2/3，不可混用。", "checks": ["分母明示", "50% 完成率"], "errors": "把待確認者排除卻未說明，或推測能力。", "risk": "不得自行上傳真實履歷、證件、薪資、考績、健康資料。禁止 AI 自主作錄取、解僱、考績或敏感特徵評分。"}, "hr-faq": {"key": "hr-faq", "role": "hr", "title": "人事制度 FAQ", "model": "Sonnet／中", "stage": "初階", "chat": "請分析我上傳的附件。只依虛構練習資料 faq.txt。依虛構制度回答申請時間及核准者，將未規定事項標待確認。 保留來源檔名及欄位／段落；資訊不足標示待確認，不自行補值。只產出草稿，不寄送、不核准、不連接正式系統。", "cowork": "僅操作已授權的專用父資料夾。讀取 input，先盤點檔案、列出計畫並等我確認；只依虛構練習資料 faq.txt。依虛構制度回答申請時間及核准者，將未規定事項標待確認。 保留來源檔名及欄位／段落；資訊不足標示待確認，不自行補值。只產出草稿，不寄送、不核准、不連接正式系統。 把成果另存至 output，禁止修改、刪除、移動 input 原檔，不得存取其他資料夾或外傳。", "files": ["hr-faq-0"], "zip": "hr-faq-zip", "swapFields": "申請時間、核准者、登記單位", "answer": "3 個工作日、主管核准、人資登記；補助及取消流程待確認，不能當真實公司制度。", "checks": ["原文三個事實正確", "缺漏兩項"], "errors": "補造補助額或把工作日改成日曆日。", "risk": "不得自行上傳真實履歷、證件、薪資、考績、健康資料。禁止 AI 自主作錄取、解僱、考績或敏感特徵評分。"}, "hr-policy": {"key": "hr-policy", "role": "hr", "title": "制度版本比對", "model": "Sonnet／高", "stage": "進階", "chat": "請分析我上傳的附件。只依虛構練習資料 hr_A.txt、hr_B.txt。按條號比較版本，列出修改、新增、不變及待確認。 保留來源檔名及欄位／段落；資訊不足標示待確認，不自行補值。只產出草稿，不寄送、不核准、不連接正式系統。", "cowork": "僅操作已授權的專用父資料夾。讀取 input，先盤點檔案、列出計畫並等我確認；只依虛構練習資料 hr_A.txt、hr_B.txt。按條號比較版本，列出修改、新增、不變及待確認。 保留來源檔名及欄位／段落；資訊不足標示待確認，不自行補值。只產出草稿，不寄送、不核准、不連接正式系統。 把成果另存至 output，禁止修改、刪除、移動 input 原檔，不得存取其他資料夾或外傳。", "files": ["hr-policy-0", "hr-policy-1"], "zip": "hr-policy-zip", "swapFields": "條號、各條規定內容", "answer": "§1 3→5 個工作日；§4 新增課程摘要；§2、§3 不變。版本何時生效未提供，列待確認。", "checks": ["兩項變更", "不推定生效日期"], "errors": "把新版本自動視為已生效。", "risk": "不得自行上傳真實履歷、證件、薪資、考績、健康資料。禁止 AI 自主作錄取、解僱、考績或敏感特徵評分。"}, "hr-report": {"key": "hr-report", "role": "hr", "title": "人資月報草稿", "model": "Sonnet／高", "stage": "進階", "chat": "請分析我上傳的附件。只依虛構練習資料 hr_report.csv。彙總虛構訓練完成與報到狀態，列待確認與人工處理項目，不做人事決策。 保留來源檔名及欄位／段落；資訊不足標示待確認，不自行補值。只產出草稿，不寄送、不核准、不連接正式系統。", "cowork": "僅操作已授權的專用父資料夾。讀取 input，先盤點檔案、列出計畫並等我確認；只依虛構練習資料 hr_report.csv。彙總虛構訓練完成與報到狀態，列待確認與人工處理項目，不做人事決策。 保留來源檔名及欄位／段落；資訊不足標示待確認，不自行補值。只產出草稿，不寄送、不核准、不連接正式系統。 把成果另存至 output，禁止修改、刪除、移動 input 原檔，不得存取其他資料夾或外傳。", "files": ["hr-report-0"], "zip": "hr-report-zip", "swapFields": "employee_code、onboard、training", "answer": "3 人；報到完成 2/3、待確認 1；訓練完成 2/3、待完成 1；X02 訓練待完成，X03 報到待確認。只產出匿名草稿。", "checks": ["兩個完成率均 2/3", "兩項待辦", "無評分或處置"], "errors": "以報表直接評估考績或錄取。", "risk": "不得自行上傳真實履歷、證件、薪資、考績、健康資料。禁止 AI 自主作錄取、解僱、考績或敏感特徵評分。"}};
export const ASSETS={"admin-meeting-0": {"name": "meeting.txt", "mime": "text/plain;charset=utf-8", "b64": "6Jmb5qeL5pyD6K2w562G6KiYCjEyLzAzIOaxuuWumui+puaVmeiCsuiok+e3tOOAguihjOaUv+eiuuiqjeWgtOWcsO+8jOacn+mZkCAxMi8wOO+8m+izh+ioiue1hOeiuuiqjeioreWCme+8jOacn+mZkOacquWumuOAguS4u+euoeWwmuacquaxuuWumuS4iuiqsuaXpeacn+OAgg=="}, "admin-meeting-zip": {"name": "admin-meeting-practice.zip", "mime": "application/zip", "b64": "UEsDBBQAAAAIANFjgV3sFhamkQAAAJ0AAAAvAAAAY2xhdWRlLXByYWN0aWNlLWFkbWluLW1lZXRpbmcvaW5wdXQvbWVldGluZy50eHQ9zV0KgkAcBPD3TuEN+nrpeGFRYAZBRa0ulEG1LKyYGYlJHSb3v9OTV2hD6HX4zQxYSOcZ8RFUYtQEYtvq9tqdvkOXQscBnidaM7gpxNLcs/fQReTT6mUOBeRc7zPNk7r0ie8+bOH8moO6DHGdQnjmNm4YhNIu+zPi0i7bqSp/mDjSSWCT5q7KPciUNkcrLfgCUEsDBBQAAAAIANFjgV0AAAAAAgAAAAAAAAAlAAAAY2xhdWRlLXByYWN0aWNlLWFkbWluLW1lZXRpbmcvb3V0cHV0LwMAUEsDBBQAAAAIANFjgV0MZaickwAAAJcAAAAoAAAAY2xhdWRlLXByYWN0aWNlLWFkbWluLW1lZXRpbmcvUkVBRE1FLnR4dCXMQQqCQBSA4at4vTbVQvdjJQ2VGjFMilGLBhokm6CwIp0Oo++NrrxCRuv/4wdPtlOJkWriBE9L87ibz6a5zZHHFZlAmGJA8bzATMCVGiYNzf8VhO6KZDAcO7YFwQFTVj99CBWyV1eskK5xv0OmrZFj96R//bLegpq1xK2I25IjCI6UQxZByMHL6zevS9+Ulx5/AVBLAQIUAxQAAAAIANFjgV3sFhamkQAAAJ0AAAAvAAAAAAAAAAAAAACAAQAAAABjbGF1ZGUtcHJhY3RpY2UtYWRtaW4tbWVldGluZy9pbnB1dC9tZWV0aW5nLnR4dFBLAQIUAxQAAAAIANFjgV0AAAAAAgAAAAAAAAAlAAAAAAAAAAAAEAD9Qd4AAABjbGF1ZGUtcHJhY3RpY2UtYWRtaW4tbWVldGluZy9vdXRwdXQvUEsBAhQDFAAAAAgA0WOBXQxlqJyTAAAAlwAAACgAAAAAAAAAAAAAAIABIwEAAGNsYXVkZS1wcmFjdGljZS1hZG1pbi1tZWV0aW5nL1JFQURNRS50eHRQSwUGAAAAAAMAAwAGAQAA/AEAAAAA"}, "admin-email-0": {"name": "notice.txt", "mime": "text/plain;charset=utf-8", "b64": "6Jmb5qeL6YCa55+l77yaMTIvMTAg5LiK5Y2IIDEwOjAwIOa2iOmYsua8lOe3tO+8mzk6NTUg5aSn5buz6ZuG5ZCI77yb5bCN6LGh5YWo6auU5ZCM5LuB44CC"}, "admin-email-zip": {"name": "admin-email-practice.zip", "mime": "application/zip", "b64": "UEsDBBQAAAAIANFjgV145SW5XwAAAFoAAAAsAAAAY2xhdWRlLXByYWN0aWNlLWFkbWluLWVtYWlsL2lucHV0L25vdGljZS50eHQBWgCl/+iZm+ani+mAmuefpe+8mjEyLzEwIOS4iuWNiCAxMDowMCDmtojpmLLmvJTnt7TvvJs5OjU1IOWkp+W7s+mbhuWQiO+8m+WwjeixoeWFqOmrlOWQjOS7geOAglBLAwQUAAAACADRY4FdAAAAAAIAAAAAAAAAIwAAAGNsYXVkZS1wcmFjdGljZS1hZG1pbi1lbWFpbC9vdXRwdXQvAwBQSwMEFAAAAAgA0WOBXQxlqJyTAAAAlwAAACYAAABjbGF1ZGUtcHJhY3RpY2UtYWRtaW4tZW1haWwvUkVBRE1FLnR4dCXMQQqCQBSA4at4vTbVQvdjJQ2VGjFMilGLBhokm6CwIp0Oo++NrrxCRuv/4wdPtlOJkWriBE9L87ibz6a5zZHHFZlAmGJA8bzATMCVGiYNzf8VhO6KZDAcO7YFwQFTVj99CBWyV1eskK5xv0OmrZFj96R//bLegpq1xK2I25IjCI6UQxZByMHL6zevS9+Ulx5/AVBLAQIUAxQAAAAIANFjgV145SW5XwAAAFoAAAAsAAAAAAAAAAAAAACAAQAAAABjbGF1ZGUtcHJhY3RpY2UtYWRtaW4tZW1haWwvaW5wdXQvbm90aWNlLnR4dFBLAQIUAxQAAAAIANFjgV0AAAAAAgAAAAAAAAAjAAAAAAAAAAAAEAD9QakAAABjbGF1ZGUtcHJhY3RpY2UtYWRtaW4tZW1haWwvb3V0cHV0L1BLAQIUAxQAAAAIANFjgV0MZaickwAAAJcAAAAmAAAAAAAAAAAAAACAAewAAABjbGF1ZGUtcHJhY3RpY2UtYWRtaW4tZW1haWwvUkVBRE1FLnR4dFBLBQYAAAAAAwADAP8AAADDAQAAAAA="}, "admin-orders-0": {"name": "orders_A.csv", "mime": "text/csv;charset=utf-8", "b64": "77u/b3JkZXJfaWQsaXRlbSxxdHksc3RhdHVzCkEwMSxBNOe0mSwxMCzlt7LliLDosqgKQTAyLOWOn+WtkOethiwyMCzlvoXliLDosqgK"}, "admin-orders-1": {"name": "orders_B.csv", "mime": "text/csv;charset=utf-8", "b64": "77u/b3JkZXJfaWQsaXRlbSxxdHksc3RhdHVzCkEwMizljp/lrZDnrYYsMjAs5b6F5Yiw6LKoCkEwMyzos4fmlpnlpL4sMTUs5bey5Yiw6LKoCg=="}, "admin-orders-zip": {"name": "admin-orders-practice.zip", "mime": "application/zip", "b64": "UEsDBBQAAAAIANFjgV0wncizSwAAAE4AAAAvAAAAY2xhdWRlLXByYWN0aWNlLWFkbWluLW9yZGVycy9pbnB1dC9vcmRlcnNfQS5jc3Z7v3t/flFKalF8ZopOZklqrk5hSaVOcUliSWkxl6OBoY6jyfMtM3UMDXSebt/0tGPDi00rgMJGOk/75j9dO+H52jYdI6DUvlaoFABQSwMEFAAAAAgA0WOBXQvnRUNRAAAAUgAAAC8AAABjbGF1ZGUtcHJhY3RpY2UtYWRtaW4tb3JkZXJzL2lucHV0L29yZGVyc19CLmNzdnu/e39+UUpqUXxmik5mSWquTmFJpU5xSWJJaTGXo4GRztO++U/XTni+tk3HyEDn6b7Wpx0bXmxaAZQy1nmxuf3ZtJlPl+zTMTTVebp9E1QKAFBLAwQUAAAACADRY4FdAAAAAAIAAAAAAAAAJAAAAGNsYXVkZS1wcmFjdGljZS1hZG1pbi1vcmRlcnMvb3V0cHV0LwMAUEsDBBQAAAAIANFjgV0MZaickwAAAJcAAAAnAAAAY2xhdWRlLXByYWN0aWNlLWFkbWluLW9yZGVycy9SRUFETUUudHh0JcxBCoJAFIDhq3i9NtVC92MlDZUaMUyKUYsGGiSboLAinQ6j742uvEJG6//jB0+2U4mRauIET0vzuJvPprnNkccVmUCYYkDxvMBMwJUaJg3N/xWE7opkMBw7tgXBAVNWP30IFbJXV6yQrnG/Q6atkWP3pH/9st6CmrXErYjbkiMIjpRDFkHIwcvrN69L35SXHn8BUEsBAhQDFAAAAAgA0WOBXTCdyLNLAAAATgAAAC8AAAAAAAAAAAAAAIABAAAAAGNsYXVkZS1wcmFjdGljZS1hZG1pbi1vcmRlcnMvaW5wdXQvb3JkZXJzX0EuY3N2UEsBAhQDFAAAAAgA0WOBXQvnRUNRAAAAUgAAAC8AAAAAAAAAAAAAAIABmAAAAGNsYXVkZS1wcmFjdGljZS1hZG1pbi1vcmRlcnMvaW5wdXQvb3JkZXJzX0IuY3N2UEsBAhQDFAAAAAgA0WOBXQAAAAACAAAAAAAAACQAAAAAAAAAAAAQAP1BNgEAAGNsYXVkZS1wcmFjdGljZS1hZG1pbi1vcmRlcnMvb3V0cHV0L1BLAQIUAxQAAAAIANFjgV0MZaickwAAAJcAAAAnAAAAAAAAAAAAAACAAXoBAABjbGF1ZGUtcHJhY3RpY2UtYWRtaW4tb3JkZXJzL1JFQURNRS50eHRQSwUGAAAAAAQABABhAQAAUgIAAAAA"}, "admin-documents-0": {"name": "policy_A.txt", "mime": "text/plain;charset=utf-8", "b64": "6Jmb5qeL6KGM5pS/6KaP5a6aIHYxCsKnMSDnlLPoq4vmnJ/pmZDvvJrmtLvli5XliY0gNSDml6XjgIIKwqcyIOaguOWHhu+8muihjOaUv+S4u+euoeOAggrCpzMg6YCa55+l77yaRW1haWzjgII="}, "admin-documents-1": {"name": "policy_B.txt", "mime": "text/plain;charset=utf-8", "b64": "6Jmb5qeL6KGM5pS/6KaP5a6aIHYyCsKnMSDnlLPoq4vmnJ/pmZDvvJrmtLvli5XliY0gNyDml6XjgIIKwqcyIOaguOWHhu+8muihjOaUv+S4u+euoeWPiuaJv+i+puWWruS9jeOAggrCpzMg6YCa55+l77yaRW1haWzjgIIKwqc0IOmZhOS7tu+8mumcgOaxguihqOOAgg=="}, "admin-documents-zip": {"name": "admin-documents-practice.zip", "mime": "application/zip", "b64": "UEsDBBQAAAAIANFjgV3tBfPdagAAAG4AAAAyAAAAY2xhdWRlLXByYWN0aWNlLWFkbWluLWRvY3VtZW50cy9pbnB1dC9wb2xpY3lfQS50eHR7MXP2s+XdLxb2PJuy/8Wy/qfrZimUGXIdWm6o8HzK5heru5/Nmf9y5oT3e2Y927L7affUp529CqYKz6YvfdzQBFRlpPBswY6n7W1AeYgRT3bsfr5uIUTSWOFlw6zn85cCJV1zEzNzgKIAUEsDBBQAAAAIANFjgV2Uqyk+kQAAAJcAAAAyAAAAY2xhdWRlLXByYWN0aWNlLWFkbWluLWRvY3VtZW50cy9pbnB1dC9wb2xpY3lfQi50eHR7MXP2s+XdLxb2PJuy/8Wy/qfrZimUGXEdWm6o8HzK5heru5/Nmf9y5oT3e2Y927L7affUp529CuYKz6YvfdzQBFRlpPBswY6n7W1AeYgRT3bsfr5u4dP+rmed+1/sW/Z02rone3shao0VXjbMej5/KVCta25iZg5E1ETh5cyWJ7u3AUVfzml4trHpxcIVQBkAUEsDBBQAAAAIANFjgV0AAAAAAgAAAAAAAAAnAAAAY2xhdWRlLXByYWN0aWNlLWFkbWluLWRvY3VtZW50cy9vdXRwdXQvAwBQSwMEFAAAAAgA0WOBXQxlqJyTAAAAlwAAACoAAABjbGF1ZGUtcHJhY3RpY2UtYWRtaW4tZG9jdW1lbnRzL1JFQURNRS50eHQlzEEKgkAUgOGreL021UL3YyUNlRoxTIpRiwYaJJugsCKdDqPvja68Qkbr/+MHT7ZTiZFq4gRPS/O4m8+muc2RxxWZQJhiQPG8wEzAlRomDc3/FYTuimQwHDu2BcEBU1Y/fQgVsldXrJCucb9Dpq2RY/ekf/2y3oKatcStiNuSIwiOlEMWQcjBy+s3r0vflJcefwFQSwECFAMUAAAACADRY4Fd7QXz3WoAAABuAAAAMgAAAAAAAAAAAAAAgAEAAAAAY2xhdWRlLXByYWN0aWNlLWFkbWluLWRvY3VtZW50cy9pbnB1dC9wb2xpY3lfQS50eHRQSwECFAMUAAAACADRY4FdlKspPpEAAACXAAAAMgAAAAAAAAAAAAAAgAG6AAAAY2xhdWRlLXByYWN0aWNlLWFkbWluLWRvY3VtZW50cy9pbnB1dC9wb2xpY3lfQi50eHRQSwECFAMUAAAACADRY4FdAAAAAAIAAAAAAAAAJwAAAAAAAAAAABAA/UGbAQAAY2xhdWRlLXByYWN0aWNlLWFkbWluLWRvY3VtZW50cy9vdXRwdXQvUEsBAhQDFAAAAAgA0WOBXQxlqJyTAAAAlwAAACoAAAAAAAAAAAAAAIAB4gEAAGNsYXVkZS1wcmFjdGljZS1hZG1pbi1kb2N1bWVudHMvUkVBRE1FLnR4dFBLBQYAAAAABAAEAG0BAAC9AgAAAAA="}, "admin-event-0": {"name": "event.txt", "mime": "text/plain;charset=utf-8", "b64": "6Jmb5qeL5rS75YuV77ya6aCQ6KiIIDIwIOS6uu+8m+WgtOWcsOWuuemHjyAyNe+8m+mgkOeul+S4iumZkCAzMDAwIOWFg++8m+mgkOioiOiMtum7niAyMDAwIOWFg++8m+aXpeacn+acquWumu+8jOioreWCmeacqueiuuiqjeOAgg=="}, "admin-event-zip": {"name": "admin-event-practice.zip", "mime": "application/zip", "b64": "UEsDBBQAAAAIANFjgV2ZcWhjfAAAAIIAAAArAAAAY2xhdWRlLXByYWN0aWNlLWFkbWluLWV2ZW50L2lucHV0L2V2ZW50LnR4dHsxc/az5d3Ptux+2j31/Z5ZLxdMeLGiQ8HIQOHJrl3v98x+umDL0zkbnq7b+bK9X8HIFCgCVPF83fQnO7pezpygYGxgYKDwtLUZIg7U+aJn28vd84D64eLPpi99Nmf+szmrnq6b9X5Pz4sVa582zQRyny/a9WJV7+OGJgBQSwMEFAAAAAgA0WOBXQAAAAACAAAAAAAAACMAAABjbGF1ZGUtcHJhY3RpY2UtYWRtaW4tZXZlbnQvb3V0cHV0LwMAUEsDBBQAAAAIANFjgV0MZaickwAAAJcAAAAmAAAAY2xhdWRlLXByYWN0aWNlLWFkbWluLWV2ZW50L1JFQURNRS50eHQlzEEKgkAUgOGreL021UL3YyUNlRoxTIpRiwYaJJugsCKdDqPvja68Qkbr/+MHT7ZTiZFq4gRPS/O4m8+muc2RxxWZQJhiQPG8wEzAlRomDc3/FYTuimQwHDu2BcEBU1Y/fQgVsldXrJCucb9Dpq2RY/ekf/2y3oKatcStiNuSIwiOlEMWQcjBy+s3r0vflJcefwFQSwECFAMUAAAACADRY4FdmXFoY3wAAACCAAAAKwAAAAAAAAAAAAAAgAEAAAAAY2xhdWRlLXByYWN0aWNlLWFkbWluLWV2ZW50L2lucHV0L2V2ZW50LnR4dFBLAQIUAxQAAAAIANFjgV0AAAAAAgAAAAAAAAAjAAAAAAAAAAAAEAD9QcUAAABjbGF1ZGUtcHJhY3RpY2UtYWRtaW4tZXZlbnQvb3V0cHV0L1BLAQIUAxQAAAAIANFjgV0MZaickwAAAJcAAAAmAAAAAAAAAAAAAACAAQgBAABjbGF1ZGUtcHJhY3RpY2UtYWRtaW4tZXZlbnQvUkVBRE1FLnR4dFBLBQYAAAAAAwADAP4AAADfAQAAAAA="}, "admin-weekly-0": {"name": "weekly.txt", "mime": "text/plain;charset=utf-8", "b64": "6Jmb5qeL6YCx5aCxCuWgseWQjeW3suWujOaIkO+8m+WgtOWcsOmgkOe0hOW+heeiuuiqje+8m+ioreWCmeeUseizh+ioiue1hOWNlOWKqe+8jOeiuuiqjeaXpeacquWumu+8m+aOoeizvOaWh+WFt+W+heWIsOiyqOOAgg=="}, "admin-weekly-zip": {"name": "admin-weekly-practice.zip", "mime": "application/zip", "b64": "UEsDBBQAAAAIANFjgV0hv6QqeAAAAHwAAAAtAAAAY2xhdWRlLXByYWN0aWNlLWFkbWluLXdlZWtseS9pbnB1dC93ZWVrbHkudHh0JYxBCoMwFAX3PbWIolgjWYjF6iItlEZBMWoRSuhlyvv5rrxCA13MZhiG64ae5z0wUObkgRTYZow5pfKwDdSKdtqVdGuET+zub+6F96wHhLUrDS8J68y9IogSWXfY/N/Q5UFtj/HqYypuvFiqEsSbnyCdeNbfIPwBUEsDBBQAAAAIANFjgV0AAAAAAgAAAAAAAAAkAAAAY2xhdWRlLXByYWN0aWNlLWFkbWluLXdlZWtseS9vdXRwdXQvAwBQSwMEFAAAAAgA0WOBXQxlqJyTAAAAlwAAACcAAABjbGF1ZGUtcHJhY3RpY2UtYWRtaW4td2Vla2x5L1JFQURNRS50eHQlzEEKgkAUgOGreL021UL3YyUNlRoxTIpRiwYaJJugsCKdDqPvja68Qkbr/+MHT7ZTiZFq4gRPS/O4m8+muc2RxxWZQJhiQPG8wEzAlRomDc3/FYTuimQwHDu2BcEBU1Y/fQgVsldXrJCucb9Dpq2RY/ekf/2y3oKatcStiNuSIwiOlEMWQcjBy+s3r0vflJcefwFQSwECFAMUAAAACADRY4FdIb+kKngAAAB8AAAALQAAAAAAAAAAAAAAgAEAAAAAY2xhdWRlLXByYWN0aWNlLWFkbWluLXdlZWtseS9pbnB1dC93ZWVrbHkudHh0UEsBAhQDFAAAAAgA0WOBXQAAAAACAAAAAAAAACQAAAAAAAAAAAAQAP1BwwAAAGNsYXVkZS1wcmFjdGljZS1hZG1pbi13ZWVrbHkvb3V0cHV0L1BLAQIUAxQAAAAIANFjgV0MZaickwAAAJcAAAAnAAAAAAAAAAAAAACAAQcBAABjbGF1ZGUtcHJhY3RpY2UtYWRtaW4td2Vla2x5L1JFQURNRS50eHRQSwUGAAAAAAMAAwACAQAA3wEAAAAA"}, "finance-expenses-0": {"name": "expenses.csv", "mime": "text/csv;charset=utf-8", "b64": "77u/ZGF0ZSxyZWNlaXB0LGNhdGVnb3J5LGFtb3VudAoyMDI2LTEyLTAxLEYwMSzmloflhbcsMzUwCjIwMjYtMTItMDIsLOS6pOmAmiwxODAKMjAyNi0xMi0wMyxGMDMs5paH5YW3LDQyMAo="}, "finance-expenses-zip": {"name": "finance-expenses-practice.zip", "mime": "application/zip", "b64": "UEsDBBQAAAAIANFjgV3E5gktUwAAAGsAAAAzAAAAY2xhdWRlLXByYWN0aWNlLWZpbmFuY2UtZXhwZW5zZXMvaW5wdXQvZXhwZW5zZXMuY3N2e797f0piSapOUWpyamZBiU4ykJOeX1Spk5ibX5pXwmVkYGSma2ika2Co4wbEz6a1P23drmNsaoCQMdLRebJrycuGWTqGFkjCxkANxjANJkYGXABQSwMEFAAAAAgA0WOBXQAAAAACAAAAAAAAACgAAABjbGF1ZGUtcHJhY3RpY2UtZmluYW5jZS1leHBlbnNlcy9vdXRwdXQvAwBQSwMEFAAAAAgA0WOBXQxlqJyTAAAAlwAAACsAAABjbGF1ZGUtcHJhY3RpY2UtZmluYW5jZS1leHBlbnNlcy9SRUFETUUudHh0JcxBCoJAFIDhq3i9NtVC92MlDZUaMUyKUYsGGiSboLAinQ6j742uvEJG6//jB0+2U4mRauIET0vzuJvPprnNkccVmUCYYkDxvMBMwJUaJg3N/xWE7opkMBw7tgXBAVNWP30IFbJXV6yQrnG/Q6atkWP3pH/9st6CmrXErYjbkiMIjpRDFkHIwcvrN69L35SXHn8BUEsBAhQDFAAAAAgA0WOBXcTmCS1TAAAAawAAADMAAAAAAAAAAAAAAIABAAAAAGNsYXVkZS1wcmFjdGljZS1maW5hbmNlLWV4cGVuc2VzL2lucHV0L2V4cGVuc2VzLmNzdlBLAQIUAxQAAAAIANFjgV0AAAAAAgAAAAAAAAAoAAAAAAAAAAAAEAD9QaQAAABjbGF1ZGUtcHJhY3RpY2UtZmluYW5jZS1leHBlbnNlcy9vdXRwdXQvUEsBAhQDFAAAAAgA0WOBXQxlqJyTAAAAlwAAACsAAAAAAAAAAAAAAIAB7AAAAGNsYXVkZS1wcmFjdGljZS1maW5hbmNlLWV4cGVuc2VzL1JFQURNRS50eHRQSwUGAAAAAAMAAwAQAQAAyAEAAAAA"}, "finance-formula-0": {"name": "formula.csv", "mime": "text/csv;charset=utf-8", "b64": "77u/aWQscXR5LHByaWNlLHJlY29yZGVkX3RvdGFsClQwMSwzLDEyMCwzNjAKVDAyLDUsNTAsMjQwClQwMywyLDgwLDE2MAo="}, "finance-formula-zip": {"name": "finance-formula-practice.zip", "mime": "application/zip", "b64": "UEsDBBQAAAAIANFjgV1t3pngRAAAAEcAAAAxAAAAY2xhdWRlLXByYWN0aWNlLWZpbmFuY2UtZm9ybXVsYS9pbnB1dC9mb3JtdWxhLmNzdnu/e39mik5hSaVOQVFmcqpOUWpyflFKakp8SX5JYg5XiIGhjrGOoZGBjrGZAZBnpGOqY2qgY2QC4hjrGOlYGOgYAmUAUEsDBBQAAAAIANFjgV0AAAAAAgAAAAAAAAAnAAAAY2xhdWRlLXByYWN0aWNlLWZpbmFuY2UtZm9ybXVsYS9vdXRwdXQvAwBQSwMEFAAAAAgA0WOBXQxlqJyTAAAAlwAAACoAAABjbGF1ZGUtcHJhY3RpY2UtZmluYW5jZS1mb3JtdWxhL1JFQURNRS50eHQlzEEKgkAUgOGreL021UL3YyUNlRoxTIpRiwYaJJugsCKdDqPvja68Qkbr/+MHT7ZTiZFq4gRPS/O4m8+muc2RxxWZQJhiQPG8wEzAlRomDc3/FYTuimQwHDu2BcEBU1Y/fQgVsldXrJCucb9Dpq2RY/ekf/2y3oKatcStiNuSIwiOlEMWQcjBy+s3r0vflJcefwFQSwECFAMUAAAACADRY4Fdbd6Z4EQAAABHAAAAMQAAAAAAAAAAAAAAgAEAAAAAY2xhdWRlLXByYWN0aWNlLWZpbmFuY2UtZm9ybXVsYS9pbnB1dC9mb3JtdWxhLmNzdlBLAQIUAxQAAAAIANFjgV0AAAAAAgAAAAAAAAAnAAAAAAAAAAAAEAD9QZMAAABjbGF1ZGUtcHJhY3RpY2UtZmluYW5jZS1mb3JtdWxhL291dHB1dC9QSwECFAMUAAAACADRY4FdDGWonJMAAACXAAAAKgAAAAAAAAAAAAAAgAHaAAAAY2xhdWRlLXByYWN0aWNlLWZpbmFuY2UtZm9ybXVsYS9SRUFETUUudHh0UEsFBgAAAAADAAMADAEAALUBAAAAAA=="}, "finance-reconcile-0": {"name": "expense_A.csv", "mime": "text/csv;charset=utf-8", "b64": "77u/ZGF0ZSxyZWNlaXB0LGNhdGVnb3J5LGFtb3VudAoyMDI2LTEyLTAxLEYwMSzmloflhbcsMzUwCjIwMjYtMTItMDIsLOS6pOmAmiwxODAKMjAyNi0xMi0wMyxGMDMs5paH5YW3LDQyMAo="}, "finance-reconcile-1": {"name": "expense_B.csv", "mime": "text/csv;charset=utf-8", "b64": "77u/ZGF0ZSxyZWNlaXB0LGNhdGVnb3J5LGFtb3VudAoyMDI2LTEyLTAxLEYwMSzmloflhbcsMzUwCjIwMjYtMTItMDMsRjAzLOaWh+WFtyw0NTAKMjAyNi0xMi0wNCxGMDQs6YO16LOHLDgwCg=="}, "finance-reconcile-zip": {"name": "finance-reconcile-practice.zip", "mime": "application/zip", "b64": "UEsDBBQAAAAIANFjgV3E5gktUwAAAGsAAAA1AAAAY2xhdWRlLXByYWN0aWNlLWZpbmFuY2UtcmVjb25jaWxlL2lucHV0L2V4cGVuc2VfQS5jc3Z7v3t/SmJJqk5RanJqZkGJTjKQk55fVKmTmJtfmlfCZWRgZKZraKRrYKjjBsTPprU/bd2uY2xqgJAx0tF5smvJy4ZZOoYWSMLGQA3GMA0mRgZcAFBLAwQUAAAACADRY4FdpqB3YlMAAABtAAAANQAAAGNsYXVkZS1wcmFjdGljZS1maW5hbmNlLXJlY29uY2lsZS9pbnB1dC9leHBlbnNlX0IuY3N2e797f0piSapOUWpyamZBiU4ykJOeX1Spk5ibX5pXwmVkYGSma2ika2Co4wbEz6a1P23drmNsaoCQMQbKGMNkTJBlTIAyJjovm7e+2NyuY2HABQBQSwMEFAAAAAgA0WOBXQAAAAACAAAAAAAAACkAAABjbGF1ZGUtcHJhY3RpY2UtZmluYW5jZS1yZWNvbmNpbGUvb3V0cHV0LwMAUEsDBBQAAAAIANFjgV0MZaickwAAAJcAAAAsAAAAY2xhdWRlLXByYWN0aWNlLWZpbmFuY2UtcmVjb25jaWxlL1JFQURNRS50eHQlzEEKgkAUgOGreL021UL3YyUNlRoxTIpRiwYaJJugsCKdDqPvja68Qkbr/+MHT7ZTiZFq4gRPS/O4m8+muc2RxxWZQJhiQPG8wEzAlRomDc3/FYTuimQwHDu2BcEBU1Y/fQgVsldXrJCucb9Dpq2RY/ekf/2y3oKatcStiNuSIwiOlEMWQcjBy+s3r0vflJcefwFQSwECFAMUAAAACADRY4FdxOYJLVMAAABrAAAANQAAAAAAAAAAAAAAgAEAAAAAY2xhdWRlLXByYWN0aWNlLWZpbmFuY2UtcmVjb25jaWxlL2lucHV0L2V4cGVuc2VfQS5jc3ZQSwECFAMUAAAACADRY4FdpqB3YlMAAABtAAAANQAAAAAAAAAAAAAAgAGmAAAAY2xhdWRlLXByYWN0aWNlLWZpbmFuY2UtcmVjb25jaWxlL2lucHV0L2V4cGVuc2VfQi5jc3ZQSwECFAMUAAAACADRY4FdAAAAAAIAAAAAAAAAKQAAAAAAAAAAABAA/UFMAQAAY2xhdWRlLXByYWN0aWNlLWZpbmFuY2UtcmVjb25jaWxlL291dHB1dC9QSwECFAMUAAAACADRY4FdDGWonJMAAACXAAAALAAAAAAAAAAAAAAAgAGVAQAAY2xhdWRlLXByYWN0aWNlLWZpbmFuY2UtcmVjb25jaWxlL1JFQURNRS50eHRQSwUGAAAAAAQABAB3AQAAcgIAAAAA"}, "finance-budget-0": {"name": "budget_A.csv", "mime": "text/csv;charset=utf-8", "b64": "77u/Y2F0ZWdvcnksYnVkZ2V0CuaWh+WFtywxMDAwCuS6pOmAmiw1MDAK6YO16LOHLDIwMAo="}, "finance-budget-1": {"name": "actual_B.csv", "mime": "text/csv;charset=utf-8", "b64": "77u/Y2F0ZWdvcnksYWN0dWFsCuaWh+WFtyw4MDAK5Lqk6YCaLDY1MArpg7Xos4csMTAwCg=="}, "finance-budget-zip": {"name": "finance-budget-practice.zip", "mime": "application/zip", "b64": "UEsDBBQAAAAIANFjgV0v59icNgAAADUAAAAxAAAAY2xhdWRlLXByYWN0aWNlLWZpbmFuY2UtYnVkZ2V0L2lucHV0L2J1ZGdldF9BLmNzdnu/e39yYklqen5RpU5SaUp6agnXs2ntT1u36xgaGBhwPdm15GXDLB1TIPNl89YXm9t1jIBMAFBLAwQUAAAACADRY4Fd3Y9+UjcAAAA0AAAAMQAAAGNsYXVkZS1wcmFjdGljZS1maW5hbmNlLWJ1ZGdldC9pbnB1dC9hY3R1YWxfQi5jc3Z7v3t/cmJJanp+UaVOYnJJaWIO17Np7U9bt+tYGBhwPdm15GXDLB0zUwOul81bX2xu1zEEigIAUEsDBBQAAAAIANFjgV0AAAAAAgAAAAAAAAAmAAAAY2xhdWRlLXByYWN0aWNlLWZpbmFuY2UtYnVkZ2V0L291dHB1dC8DAFBLAwQUAAAACADRY4FdDGWonJMAAACXAAAAKQAAAGNsYXVkZS1wcmFjdGljZS1maW5hbmNlLWJ1ZGdldC9SRUFETUUudHh0JcxBCoJAFIDhq3i9NtVC92MlDZUaMUyKUYsGGiSboLAinQ6j742uvEJG6//jB0+2U4mRauIET0vzuJvPprnNkccVmUCYYkDxvMBMwJUaJg3N/xWE7opkMBw7tgXBAVNWP30IFbJXV6yQrnG/Q6atkWP3pH/9st6CmrXErYjbkiMIjpRDFkHIwcvrN69L35SXHn8BUEsBAhQDFAAAAAgA0WOBXS/n2Jw2AAAANQAAADEAAAAAAAAAAAAAAIABAAAAAGNsYXVkZS1wcmFjdGljZS1maW5hbmNlLWJ1ZGdldC9pbnB1dC9idWRnZXRfQS5jc3ZQSwECFAMUAAAACADRY4Fd3Y9+UjcAAAA0AAAAMQAAAAAAAAAAAAAAgAGFAAAAY2xhdWRlLXByYWN0aWNlLWZpbmFuY2UtYnVkZ2V0L2lucHV0L2FjdHVhbF9CLmNzdlBLAQIUAxQAAAAIANFjgV0AAAAAAgAAAAAAAAAmAAAAAAAAAAAAEAD9QQsBAABjbGF1ZGUtcHJhY3RpY2UtZmluYW5jZS1idWRnZXQvb3V0cHV0L1BLAQIUAxQAAAAIANFjgV0MZaickwAAAJcAAAApAAAAAAAAAAAAAACAAVEBAABjbGF1ZGUtcHJhY3RpY2UtZmluYW5jZS1idWRnZXQvUkVBRE1FLnR4dFBLBQYAAAAABAAEAGkBAAArAgAAAAA="}, "finance-close-0": {"name": "close.txt", "mime": "text/plain;charset=utf-8", "b64": "6Jmb5qeL5pyI57WQ77ya6YqA6KGM5bCN5biz5bey5a6M5oiQ77yb5oaR6K2J57y65LiA5Lu977yb5LiA562G6LK755So5YiG6aGe5pyq56K66KqN77yb5Li7566h5bCa5pyq5qC45YeG5pyI57WQ44CC"}, "finance-close-zip": {"name": "finance-close-practice.zip", "mime": "application/zip", "b64": "UEsDBBQAAAAIANFjgV0x90wHbgAAAHIAAAAtAAAAY2xhdWRlLXByYWN0aWNlLWZpbmFuY2UtY2xvc2UvaW5wdXQvY2xvc2UudHh0Jc29CoMwGIXhWw8OaawKLbhUQ2m6tAgRUUqDiVej30+m3oKhbofnDC/fWnwVqBV9Lr/QxLNgU8JQgZvgO0JfokreoryyzSnMmxObX5KkQVby6Kl+g5LR3FF39Jy5q/6vp97A0CTEh4OTPBKryHZQSwMEFAAAAAgA0WOBXQAAAAACAAAAAAAAACUAAABjbGF1ZGUtcHJhY3RpY2UtZmluYW5jZS1jbG9zZS9vdXRwdXQvAwBQSwMEFAAAAAgA0WOBXQxlqJyTAAAAlwAAACgAAABjbGF1ZGUtcHJhY3RpY2UtZmluYW5jZS1jbG9zZS9SRUFETUUudHh0JcxBCoJAFIDhq3i9NtVC92MlDZUaMUyKUYsGGiSboLAinQ6j742uvEJG6//jB0+2U4mRauIET0vzuJvPprnNkccVmUCYYkDxvMBMwJUaJg3N/xWE7opkMBw7tgXBAVNWP30IFbJXV6yQrnG/Q6atkWP3pH/9st6CmrXErYjbkiMIjpRDFkHIwcvrN69L35SXHn8BUEsBAhQDFAAAAAgA0WOBXTH3TAduAAAAcgAAAC0AAAAAAAAAAAAAAIABAAAAAGNsYXVkZS1wcmFjdGljZS1maW5hbmNlLWNsb3NlL2lucHV0L2Nsb3NlLnR4dFBLAQIUAxQAAAAIANFjgV0AAAAAAgAAAAAAAAAlAAAAAAAAAAAAEAD9QbkAAABjbGF1ZGUtcHJhY3RpY2UtZmluYW5jZS1jbG9zZS9vdXRwdXQvUEsBAhQDFAAAAAgA0WOBXQxlqJyTAAAAlwAAACgAAAAAAAAAAAAAAIAB/gAAAGNsYXVkZS1wcmFjdGljZS1maW5hbmNlLWNsb3NlL1JFQURNRS50eHRQSwUGAAAAAAMAAwAEAQAA1wEAAAAA"}, "finance-report-0": {"name": "report.csv", "mime": "text/csv;charset=utf-8", "b64": "77u/bW9udGgscmV2ZW51ZSxleHBlbnNlCjIwMjYtMTAsMTAwMDAsNzAwMAoyMDI2LTExLDExMDAwLDc2MDAK"}, "finance-report-zip": {"name": "finance-report-practice.zip", "mime": "application/zip", "b64": "UEsDBBQAAAAIANFjgV1OXHf4NQAAAD8AAAAvAAAAY2xhdWRlLXByYWN0aWNlLWZpbmFuY2UtcmVwb3J0L2lucHV0L3JlcG9ydC5jc3Z7v3t/bn5eSYZOUWpZal5pqk5qRUFqXnEql5GBkZmuoYGOoQEQ6JgDCaiQoY6hIVjIDCgEAFBLAwQUAAAACADRY4FdAAAAAAIAAAAAAAAAJgAAAGNsYXVkZS1wcmFjdGljZS1maW5hbmNlLXJlcG9ydC9vdXRwdXQvAwBQSwMEFAAAAAgA0WOBXQxlqJyTAAAAlwAAACkAAABjbGF1ZGUtcHJhY3RpY2UtZmluYW5jZS1yZXBvcnQvUkVBRE1FLnR4dCXMQQqCQBSA4at4vTbVQvdjJQ2VGjFMilGLBhokm6CwIp0Oo++NrrxCRuv/4wdPtlOJkWriBE9L87ibz6a5zZHHFZlAmGJA8bzATMCVGiYNzf8VhO6KZDAcO7YFwQFTVj99CBWyV1eskK5xv0OmrZFj96R//bLegpq1xK2I25IjCI6UQxZByMHL6zevS9+Ulx5/AVBLAQIUAxQAAAAIANFjgV1OXHf4NQAAAD8AAAAvAAAAAAAAAAAAAACAAQAAAABjbGF1ZGUtcHJhY3RpY2UtZmluYW5jZS1yZXBvcnQvaW5wdXQvcmVwb3J0LmNzdlBLAQIUAxQAAAAIANFjgV0AAAAAAgAAAAAAAAAmAAAAAAAAAAAAEAD9QYIAAABjbGF1ZGUtcHJhY3RpY2UtZmluYW5jZS1yZXBvcnQvb3V0cHV0L1BLAQIUAxQAAAAIANFjgV0MZaickwAAAJcAAAApAAAAAAAAAAAAAACAAcgAAABjbGF1ZGUtcHJhY3RpY2UtZmluYW5jZS1yZXBvcnQvUkVBRE1FLnR4dFBLBQYAAAAAAwADAAgBAACiAQAAAAA="}, "hr-job-0": {"name": "job.txt", "mime": "text/plain;charset=utf-8", "b64": "6Jmb5qeL6IG357y677ya6KGM5pS/5Yqp55CG77yb6JmV55CG5paH5Lu244CB5pyD6K2w6IiH5o6h6LO86L+96Lmk77yb6ZyA5Z+65pys5paH5pu45Y+K6Kmm566X6KGo6IO95Yqb77yb6Jaq6LOH5ZKM5Zyw6bue5pyq5o+Q5L6b44CC"}, "hr-job-zip": {"name": "hr-job-practice.zip", "mime": "application/zip", "b64": "UEsDBBQAAAAIANFjgV0Z17b5gAAAAIQAAAAkAAAAY2xhdWRlLXByYWN0aWNlLWhyLWpvYi9pbnB1dC9qb2IudHh0FczfCoIwGIfhW58JLZakRBm2UQyiUioEoT8682J0334eeQuts/fg4UUm6bJE8HKmnsweOqJNZ0XukvlkJLKtD0r50Dx7FpAKcS+x4LTSqAy6Fp+TZ6Ni9liTunlJ8m1jgfzsHjvoK8LWCvlfpQUqbteRVeXYHEgVFCfDV/Zs9gNQSwMEFAAAAAgA0WOBXQAAAAACAAAAAAAAAB4AAABjbGF1ZGUtcHJhY3RpY2UtaHItam9iL291dHB1dC8DAFBLAwQUAAAACADRY4FdDGWonJMAAACXAAAAIQAAAGNsYXVkZS1wcmFjdGljZS1oci1qb2IvUkVBRE1FLnR4dCXMQQqCQBSA4at4vTbVQvdjJQ2VGjFMilGLBhokm6CwIp0Oo++NrrxCRuv/4wdPtlOJkWriBE9L87ibz6a5zZHHFZlAmGJA8bzATMCVGiYNzf8VhO6KZDAcO7YFwQFTVj99CBWyV1eskK5xv0OmrZFj96R//bLegpq1xK2I25IjCI6UQxZByMHL6zevS9+Ulx5/AVBLAQIUAxQAAAAIANFjgV0Z17b5gAAAAIQAAAAkAAAAAAAAAAAAAACAAQAAAABjbGF1ZGUtcHJhY3RpY2UtaHItam9iL2lucHV0L2pvYi50eHRQSwECFAMUAAAACADRY4FdAAAAAAIAAAAAAAAAHgAAAAAAAAAAABAA/UHCAAAAY2xhdWRlLXByYWN0aWNlLWhyLWpvYi9vdXRwdXQvUEsBAhQDFAAAAAgA0WOBXQxlqJyTAAAAlwAAACEAAAAAAAAAAAAAAIABAAEAAGNsYXVkZS1wcmFjdGljZS1oci1qb2IvUkVBRE1FLnR4dFBLBQYAAAAAAwADAO0AAADSAQAAAAA="}, "hr-onboard-0": {"name": "training_A.csv", "mime": "text/csv;charset=utf-8", "b64": "77u/ZW1wbG95ZWVfY29kZSx0cmFpbmluZyxzdGF0dXMKQSzos4flronoqJPnt7Qs5a6M5oiQCkIs6LOH5a6J6KiT57e0LOW+heWujOaIkAo="}, "hr-onboard-1": {"name": "onboard_B.csv", "mime": "text/csv;charset=utf-8", "b64": "77u/ZW1wbG95ZWVfY29kZSx0cmFpbmluZyxzdGF0dXMKQSzloLHliLDmlofku7Ys5b6F56K66KqNCkIs5aCx5Yiw5paH5Lu2LOWujOaIkAo="}, "hr-onboard-zip": {"name": "hr-onboard-practice.zip", "mime": "application/zip", "b64": "UEsDBBQAAAAIANFjgV2O23yUQgAAAFAAAAAvAAAAY2xhdWRlLXByYWN0aWNlLWhyLW9uYm9hcmQvaW5wdXQvdHJhaW5pbmdfQS5jc3Z7v3t/am5BTn5lamp8cn5Kqk5JUWJmXmZeuk5xSWJJaTGXo86Lze1P13W+WDH5+fYtOk/X9TzrmMDlhCa6rxUqAQBQSwMEFAAAAAgA0WOBXcVFR8BIAAAAUAAAAC4AAABjbGF1ZGUtcHJhY3RpY2UtaHItb25ib2FyZC9pbnB1dC9vbmJvYXJkX0IuY3N2e797f2puQU5+ZWpqfHJ+SqpOSVFiZl5mXrpOcUliSWkxl6PO0wUbn3ZseDat/cnubTpP97U+X7TrxapeLic0iXU9zzomcAEAUEsDBBQAAAAIANFjgV0AAAAAAgAAAAAAAAAiAAAAY2xhdWRlLXByYWN0aWNlLWhyLW9uYm9hcmQvb3V0cHV0LwMAUEsDBBQAAAAIANFjgV0MZaickwAAAJcAAAAlAAAAY2xhdWRlLXByYWN0aWNlLWhyLW9uYm9hcmQvUkVBRE1FLnR4dCXMQQqCQBSA4at4vTbVQvdjJQ2VGjFMilGLBhokm6CwIp0Oo++NrrxCRuv/4wdPtlOJkWriBE9L87ibz6a5zZHHFZlAmGJA8bzATMCVGiYNzf8VhO6KZDAcO7YFwQFTVj99CBWyV1eskK5xv0OmrZFj96R//bLegpq1xK2I25IjCI6UQxZByMHL6zevS9+Ulx5/AVBLAQIUAxQAAAAIANFjgV2O23yUQgAAAFAAAAAvAAAAAAAAAAAAAACAAQAAAABjbGF1ZGUtcHJhY3RpY2UtaHItb25ib2FyZC9pbnB1dC90cmFpbmluZ19BLmNzdlBLAQIUAxQAAAAIANFjgV3FRUfASAAAAFAAAAAuAAAAAAAAAAAAAACAAY8AAABjbGF1ZGUtcHJhY3RpY2UtaHItb25ib2FyZC9pbnB1dC9vbmJvYXJkX0IuY3N2UEsBAhQDFAAAAAgA0WOBXQAAAAACAAAAAAAAACIAAAAAAAAAAAAQAP1BIwEAAGNsYXVkZS1wcmFjdGljZS1oci1vbmJvYXJkL291dHB1dC9QSwECFAMUAAAACADRY4FdDGWonJMAAACXAAAAJQAAAAAAAAAAAAAAgAFlAQAAY2xhdWRlLXByYWN0aWNlLWhyLW9uYm9hcmQvUkVBRE1FLnR4dFBLBQYAAAAABAAEAFwBAAA7AgAAAAA="}, "hr-training-0": {"name": "training.csv", "mime": "text/csv;charset=utf-8", "b64": "77u/ZW1wbG95ZWVfY29kZSxjb3Vyc2Usc3RhdHVzClgwMSzos4flroks5a6M5oiQClgwMizos4flroks5b6F5a6M5oiQClgwMyzos4flroks5a6M5oiQClgwNCzos4flroks5b6F56K66KqNCg=="}, "hr-training-zip": {"name": "hr-training-practice.zip", "mime": "application/zip", "b64": "UEsDBBQAAAAIANFjgV1hk4b9SgAAAG0AAAAuAAAAY2xhdWRlLXByYWN0aWNlLWhyLXRyYWluaW5nL2lucHV0L3RyYWluaW5nLmNzdnu/e39qbkFOfmVqanxyfkqqTnJ+aVFxqk5xSWJJaTFXhIGhzovN7U/Xdeo8XdfzrGMCUMQILrKvFS5ojKHMBEnZ80W7Xqzq5QIAUEsDBBQAAAAIANFjgV0AAAAAAgAAAAAAAAAjAAAAY2xhdWRlLXByYWN0aWNlLWhyLXRyYWluaW5nL291dHB1dC8DAFBLAwQUAAAACADRY4FdDGWonJMAAACXAAAAJgAAAGNsYXVkZS1wcmFjdGljZS1oci10cmFpbmluZy9SRUFETUUudHh0JcxBCoJAFIDhq3i9NtVC92MlDZUaMUyKUYsGGiSboLAinQ6j742uvEJG6//jB0+2U4mRauIET0vzuJvPprnNkccVmUCYYkDxvMBMwJUaJg3N/xWE7opkMBw7tgXBAVNWP30IFbJXV6yQrnG/Q6atkWP3pH/9st6CmrXErYjbkiMIjpRDFkHIwcvrN69L35SXHn8BUEsBAhQDFAAAAAgA0WOBXWGThv1KAAAAbQAAAC4AAAAAAAAAAAAAAIABAAAAAGNsYXVkZS1wcmFjdGljZS1oci10cmFpbmluZy9pbnB1dC90cmFpbmluZy5jc3ZQSwECFAMUAAAACADRY4FdAAAAAAIAAAAAAAAAIwAAAAAAAAAAABAA/UGWAAAAY2xhdWRlLXByYWN0aWNlLWhyLXRyYWluaW5nL291dHB1dC9QSwECFAMUAAAACADRY4FdDGWonJMAAACXAAAAJgAAAAAAAAAAAAAAgAHZAAAAY2xhdWRlLXByYWN0aWNlLWhyLXRyYWluaW5nL1JFQURNRS50eHRQSwUGAAAAAAMAAwABAQAAsAEAAAAA"}, "hr-faq-0": {"name": "faq.txt", "mime": "text/plain;charset=utf-8", "b64": "6Jmb5qeL5Yi25bqm77ya6KiT57e055Sz6KuL6ZyA5pa85rS75YuV5YmNIDMg5YCL5bel5L2c5pel5o+Q5Lqk77yM5Li7566h5qC45YeG5b6M55Sx5Lq66LOH55m76KiY77yb5pyq6KaP5a6a6LK755So6KOc5Yqp6IiH5Y+W5raI5rWB56iL44CC"}, "hr-faq-zip": {"name": "hr-faq-practice.zip", "mime": "application/zip", "b64": "UEsDBBQAAAAIANFjgV11JZoihgAAAIoAAAAkAAAAY2xhdWRlLXByYWN0aWNlLWhyLWZhcS9pbnB1dC9mYXEudHh0BcHNDYIwGADQVdjBBdGDoMVgIqJADxoFqyYkCgJpq8vY78cTK/geZwVeBIQd6Gq0OasN9S0lDd/FT/qYWmwNiC0sVt7EA19AX7q3xF2J8drp82gjNxiqj3gYIJjDJ6Lk4bTmJqDMsNqPtkB54yqGOuenoUTxScLyymEAcYpdiK8pKfH1Z39QSwMEFAAAAAgA0WOBXQAAAAACAAAAAAAAAB4AAABjbGF1ZGUtcHJhY3RpY2UtaHItZmFxL291dHB1dC8DAFBLAwQUAAAACADRY4FdDGWonJMAAACXAAAAIQAAAGNsYXVkZS1wcmFjdGljZS1oci1mYXEvUkVBRE1FLnR4dCXMQQqCQBSA4at4vTbVQvdjJQ2VGjFMilGLBhokm6CwIp0Oo++NrrxCRuv/4wdPtlOJkWriBE9L87ibz6a5zZHHFZlAmGJA8bzATMCVGiYNzf8VhO6KZDAcO7YFwQFTVj99CBWyV1eskK5xv0OmrZFj96R//bLegpq1xK2I25IjCI6UQxZByMHL6zevS9+Ulx5/AVBLAQIUAxQAAAAIANFjgV11JZoihgAAAIoAAAAkAAAAAAAAAAAAAACAAQAAAABjbGF1ZGUtcHJhY3RpY2UtaHItZmFxL2lucHV0L2ZhcS50eHRQSwECFAMUAAAACADRY4FdAAAAAAIAAAAAAAAAHgAAAAAAAAAAABAA/UHIAAAAY2xhdWRlLXByYWN0aWNlLWhyLWZhcS9vdXRwdXQvUEsBAhQDFAAAAAgA0WOBXQxlqJyTAAAAlwAAACEAAAAAAAAAAAAAAIABBgEAAGNsYXVkZS1wcmFjdGljZS1oci1mYXEvUkVBRE1FLnR4dFBLBQYAAAAAAwADAO0AAADYAQAAAAA="}, "hr-policy-0": {"name": "hr_A.txt", "mime": "text/plain;charset=utf-8", "b64": "6Jmb5qeL6KiT57e05Yi25bqmIHYxCsKnMSDnlLPoq4vliY0gMyDlgIvlt6XkvZzml6XjgIIKwqcyIOS4u+euoeaguOWHhuOAggrCpzMg5Lq66LOH55m76KiY44CC"}, "hr-policy-1": {"name": "hr_B.txt", "mime": "text/plain;charset=utf-8", "b64": "6Jmb5qeL6KiT57e05Yi25bqmIHYyCsKnMSDnlLPoq4vliY0gNSDlgIvlt6XkvZzml6XjgIIKwqcyIOS4u+euoeaguOWHhuOAggrCpzMg5Lq66LOH55m76KiY44CCCsKnNCDpmYTkuIroqrLnqIvmkZjopoHjgII="}, "hr-policy-zip": {"name": "hr-policy-practice.zip", "mime": "application/zip", "b64": "UEsDBBQAAAAIANFjgV1Fj+PWXwAAAF0AAAAoAAAAY2xhdWRlLXByYWN0aWNlLWhyLXBvbGljeS9pbnB1dC9ocl9BLnR4dHsxc/az5d0vVkx+vn3L045tT3ctUygz5Dq03FDh+ZTNL1Z3P+3sVTBWeNrQ/XT70id75zybvvRxQxNQ3kjhyY7dz9ctfLZgx9P2NoiYscKTXbtebG5/PnP3ixUzgGIAUEsDBBQAAAAIANFjgV0VxD74dwAAAHcAAAAoAAAAY2xhdWRlLXByYWN0aWNlLWhyLXBvbGljeS9pbnB1dC9ocl9CLnR4dHsxc/az5d0vVkx+vn3L045tT3ctUygz4jq03FDh+ZTNL1Z3P+3sVTBVeNrQ/XT70id75zybvvRxQxNQ3kjhyY7dz9ctfLZgx9P2NoiYscKTXbtebG5/PnP3ixUzIGImCi9ntjzZ0fVi1abnK7qfTZzxYlkjUAYAUEsDBBQAAAAIANFjgV0AAAAAAgAAAAAAAAAhAAAAY2xhdWRlLXByYWN0aWNlLWhyLXBvbGljeS9vdXRwdXQvAwBQSwMEFAAAAAgA0WOBXQxlqJyTAAAAlwAAACQAAABjbGF1ZGUtcHJhY3RpY2UtaHItcG9saWN5L1JFQURNRS50eHQlzEEKgkAUgOGreL021UL3YyUNlRoxTIpRiwYaJJugsCKdDqPvja68Qkbr/+MHT7ZTiZFq4gRPS/O4m8+muc2RxxWZQJhiQPG8wEzAlRomDc3/FYTuimQwHDu2BcEBU1Y/fQgVsldXrJCucb9Dpq2RY/ekf/2y3oKatcStiNuSIwiOlEMWQcjBy+s3r0vflJcefwFQSwECFAMUAAAACADRY4FdRY/j1l8AAABdAAAAKAAAAAAAAAAAAAAAgAEAAAAAY2xhdWRlLXByYWN0aWNlLWhyLXBvbGljeS9pbnB1dC9ocl9BLnR4dFBLAQIUAxQAAAAIANFjgV0VxD74dwAAAHcAAAAoAAAAAAAAAAAAAACAAaUAAABjbGF1ZGUtcHJhY3RpY2UtaHItcG9saWN5L2lucHV0L2hyX0IudHh0UEsBAhQDFAAAAAgA0WOBXQAAAAACAAAAAAAAACEAAAAAAAAAAAAQAP1BYgEAAGNsYXVkZS1wcmFjdGljZS1oci1wb2xpY3kvb3V0cHV0L1BLAQIUAxQAAAAIANFjgV0MZaickwAAAJcAAAAkAAAAAAAAAAAAAACAAaMBAABjbGF1ZGUtcHJhY3RpY2UtaHItcG9saWN5L1JFQURNRS50eHRQSwUGAAAAAAQABABNAQAAeAIAAAAA"}, "hr-report-0": {"name": "hr_report.csv", "mime": "text/csv;charset=utf-8", "b64": "77u/ZW1wbG95ZWVfY29kZSxvbmJvYXJkLHRyYWluaW5nClgwMSzlrozmiJAs5a6M5oiQClgwMizlrozmiJAs5b6F5a6M5oiQClgwMyzlvoXnorroqo0s5a6M5oiQCg=="}, "hr-report-zip": {"name": "hr-report-practice.zip", "mime": "application/zip", "b64": "UEsDBBQAAAAIANFjgV1+f6xKRAAAAF4AAAAtAAAAY2xhdWRlLXByYWN0aWNlLWhyLXJlcG9ydC9pbnB1dC9ocl9yZXBvcnQuY3N2e797f2puQU5+ZWpqfHJ+SqpOfl5SfmJRik5JUWJmXmZeOleEgaHO03U9zzomQCmgiBFcZF8rXNAYxHu+aNeLVb0wlQBQSwMEFAAAAAgA0WOBXQAAAAACAAAAAAAAACEAAABjbGF1ZGUtcHJhY3RpY2UtaHItcmVwb3J0L291dHB1dC8DAFBLAwQUAAAACADRY4FdDGWonJMAAACXAAAAJAAAAGNsYXVkZS1wcmFjdGljZS1oci1yZXBvcnQvUkVBRE1FLnR4dCXMQQqCQBSA4at4vTbVQvdjJQ2VGjFMilGLBhokm6CwIp0Oo++NrrxCRuv/4wdPtlOJkWriBE9L87ibz6a5zZHHFZlAmGJA8bzATMCVGiYNzf8VhO6KZDAcO7YFwQFTVj99CBWyV1eskK5xv0OmrZFj96R//bLegpq1xK2I25IjCI6UQxZByMHL6zevS9+Ulx5/AVBLAQIUAxQAAAAIANFjgV1+f6xKRAAAAF4AAAAtAAAAAAAAAAAAAACAAQAAAABjbGF1ZGUtcHJhY3RpY2UtaHItcmVwb3J0L2lucHV0L2hyX3JlcG9ydC5jc3ZQSwECFAMUAAAACADRY4FdAAAAAAIAAAAAAAAAIQAAAAAAAAAAABAA/UGPAAAAY2xhdWRlLXByYWN0aWNlLWhyLXJlcG9ydC9vdXRwdXQvUEsBAhQDFAAAAAgA0WOBXQxlqJyTAAAAlwAAACQAAAAAAAAAAAAAAIAB0AAAAGNsYXVkZS1wcmFjdGljZS1oci1yZXBvcnQvUkVBRE1FLnR4dFBLBQYAAAAAAwADAPwAAAClAQAAAAA="}, "code-zip": {"name": "code-csv-tests.zip", "mime": "application/zip", "b64": "UEsDBBQAAAAIANFjgV2QGcvhJwAAACQAAAAKAAAAbm9ybWFsLmNzdnu/e39mSWquTmFJpU5xSWJJaTHX8y0zdQwNdJ5u3/S0Y8OLTSu4AFBLAwQUAAAACADRY4Fds+xaSiAAAAAdAAAAEgAAAG1pc3NpbmctY29sdW1uLmNzdnu/e39mSWquTnFJYklpMdfzLTN1nm7f9LRjw4tNK7gAUEsDBBQAAAAIANFjgV1G4SgBJQAAACIAAAAPAAAAYmxhbmstdmFsdWUuY3N2e797f2ZJaq5OYUmlTnFJYklpMdfztW06Ok/3tT7t2PBi0wouAFBLAwQUAAAACADRY4FdHP95nygAAAAlAAAADgAAAGJhZC1mb3JtYXQuY3N2e797f2ZJaq5OYUmlTnFJYklpMdfzLTN1EpOSdZ5u3/S0Y8OLTSu4AFBLAQIUAxQAAAAIANFjgV2QGcvhJwAAACQAAAAKAAAAAAAAAAAAAACAAQAAAABub3JtYWwuY3N2UEsBAhQDFAAAAAgA0WOBXbPsWkogAAAAHQAAABIAAAAAAAAAAAAAAIABTwAAAG1pc3NpbmctY29sdW1uLmNzdlBLAQIUAxQAAAAIANFjgV1G4SgBJQAAACIAAAAPAAAAAAAAAAAAAACAAZ8AAABibGFuay12YWx1ZS5jc3ZQSwECFAMUAAAACADRY4FdHP95nygAAAAlAAAADgAAAAAAAAAAAAAAgAHxAAAAYmFkLWZvcm1hdC5jc3ZQSwUGAAAAAAQABADxAAAARQEAAAAA"}, "admin-skill": {"name": "admin-draft-check.zip", "mime": "application/zip", "b64": "UEsDBBQAAAAIANFjgV1FR3h0dwEAAOUBAAAaAAAAYWRtaW4tZHJhZnQtY2hlY2svU0tJTEwubWQ9kFtOwlAQht9ZRROfS+Llyd0QwEiMaNQFtGpbFbBVK6RUwsVbabxFjdRa2sVwZs7pE1twag1vk8l//u+bI8tyoV7arq5Lpcp2rS5X9kobB3J5s1reKlSq++W92u5Bbae+LuH1J7d0MWyinbCwkQ60maKK94F4f2JhKE4MvOmnjsW7x8Jx8bHBJ588uRStU+4l86iJnsPvQh6FGJkUFsMe99WZcliQSWBJynvzNPoj7N8XlosSmD6Le2haLHYXxeLDwLZDlXDSASNksY6hRS4kBa8P1A2xxkeh8FvkyN2XDLJSlAgNbxegROgckswiNI9c7gZgNdnPLR9FbKrnAN6nfUxhlvT4tQPaGJQGPScwC1rC8Ek5VQO8MjLAKgHsEenMlGaOnU9vcrVs+FOjYUGdKS0x9MA8o7+DyX067qD9hYEG7T/ftaJEEDZNuO3BXTs98igE2iQ7k/bJC9rfcN5H38438HqcKur/rHbx+RYiEwcBGHpW9wtQSwECFAMUAAAACADRY4FdRUd4dHcBAADlAQAAGgAAAAAAAAAAAAAAgAEAAAAAYWRtaW4tZHJhZnQtY2hlY2svU0tJTEwubWRQSwUGAAAAAAEAAQBIAAAArwEAAAAA"}, "admin-skill-tests": {"name": "admin-skill-tests.txt", "mime": "text/plain;charset=utf-8", "b64": "5q2j5bi477yaQTAxIOWgtOWcsOW3sueiuuiqje+8jOacn+mZkDEyLzA444CCCue8uua8j++8mkEwMiDoqK3lgpnmnJ/pmZDmnKrmj5DkvpvjgIIK55+b55u+77yaQTAzIOWIsOiyqO+8jOWPpuS4gOS+hua6kOeosSBBMDMg5b6F5Yiw6LKo44CC"}, "finance-skill": {"name": "finance-draft-check.zip", "mime": "application/zip", "b64": "UEsDBBQAAAAIANFjgV0X6Pf6eAEAAOQBAAAcAAAAZmluYW5jZS1kcmFmdC1jaGVjay9TS0lMTC5tZD2PzU7CUBBG9zxFE9cl8Wfl2xDESIxolAdo1bYg1IIWTKkEi6CliUiUSK2lfRjuzL1d8QreWsPuy+SbOWdEUcxVCielfeGwXClUiiXx4LxwWBWLR6Xice6gdFE8L59Vy6eVfQE7c9pSUW2ztzr5eabDcCXJidZOHJ3VNFhMaWdGe9fMsvG1QRdzGt8xvU7deB020bXoKKBhgKHBy8zpU09eSZc5kfO3BPbhQMPK2ugNcTDObecFMDwS9dFokcjeHGafGnYtfhJqD6AFJFIxaHEREjTg/SUViRQ6DJinJ08KtacpZCcvcDTM2iCFaF1ymU1pHdrU9qHVzD4iSzUD0AGfR7xM4j7tWKBMQGrwdQ4mvs40jznNRPbxXksBuxxgDrnOSmpm2PXyMVNLw58aDxvqStKZ44JxQ4IAFuNk8oDmF/oKdP989/ICh5BlTE0XRt3kyuUlUBbpm3weT9H8htsBemY2gffrRJL/s9zDt2cIDXzyQVPTc79QSwECFAMUAAAACADRY4FdF+j3+ngBAADkAQAAHAAAAAAAAAAAAAAAgAEAAAAAZmluYW5jZS1kcmFmdC1jaGVjay9TS0lMTC5tZFBLBQYAAAAAAQABAEoAAACyAQAAAAA="}, "finance-skill-tests": {"name": "finance-skill-tests.txt", "mime": "text/plain;charset=utf-8", "b64": "5q2j5bi477yaRjAxIOaWh+WFtyAzNTAg5YWD44CCCue8uua8j++8mkYwMiDkuqTpgJrph5HpoY3mnKrmj5DkvpvjgIIK55+b55u+77yaRjAzIDQyMCDlhYPvvIzlj6bkuIDkvobmupAgRjAzIDQ1MCDlhYPjgII="}, "hr-skill": {"name": "hr-draft-check.zip", "mime": "application/zip", "b64": "UEsDBBQAAAAIANFjgV2nN5uKdQEAAOsBAAAXAAAAaHItZHJhZnQtY2hlY2svU0tJTEwubWQ9kFtOwlAQht9ZRROfS+Llid0QxECMaNAFtGopWrAoFVMrQS5qaeIlkUitpV0MZ+acPrEFp9bwNpn+/b9vjizLuVrxoFyQKnV5t17cO5FLlXJpP7dbPi7Vq0cn1cNaQcLbGe80hO3giwHdIcyf2M+Yj8Klogq3y+ez5FHjzpto6txQUDP4/XkWpk88vhHtC+7Gq7CFrs0nAQ8DDE0Ki2Gfe+pSOc3JpLEhsSAQn3qWRm+Eg6fcZl4C02NRH80Oi5x1MeWwZ1MlNO9AD1jUwKBDOiww4P2ZuiHS+CgQXjtTSyFbeYnQ8HENSoj2KcmsQ6vQ4Y4PnVZ2F1s0MgAf0D6iMIv7/NYGbQqKQb8TmPltoXti2EpUH7t6CtgmgDUinaXSyrCrxUOmlg5/ajSsqUulLYYumJd0OL1pMr1D6wt9DXp/vjt5iSBsEXPLhUkvOXMpBNo8PZP28Rta33A1QM/KNvB+nijq/6ze4+sYQhMffdAbad0vUEsBAhQDFAAAAAgA0WOBXac3m4p1AQAA6wEAABcAAAAAAAAAAAAAAIABAAAAAGhyLWRyYWZ0LWNoZWNrL1NLSUxMLm1kUEsFBgAAAAABAAEARQAAAKoBAAAAAA=="}, "hr-skill-tests": {"name": "hr-skill-tests.txt", "mime": "text/plain;charset=utf-8", "b64": "5q2j5bi477yaWDAxIOizh+Wuieiok+e3tOWujOaIkOOAggrnvLrmvI/vvJpYMDIg6KiT57e054uA5oWL5pyq5o+Q5L6b44CCCuefm+ebvu+8mlgwMyDloLHliLDlrozmiJDvvIzlj6bkuIDkvobmupAgWDAzIOW+heeiuuiqjeOAgg=="}};
export const ROLE_CHAPTERS={"2": [1, 0, 0], "4": [1, 0, 0], "5": [0, 0, 1], "6": [5, 5, 5], "7": [3, 3, 4], "8": [2, 2, 1], "10": [5, 4, 5], "11": [5, 2, 5], "12": [5, 4, 5], "15": [5, 5, 5]};

export const ROLE_KEYS = Object.keys(ROLES);

export const STAGE_LABELS = ['準備', '第一次對話', '模型與額度', '職務實作', '進階選學'];
export const GUIDED_STAGES = [[0, 1, 2], [3, 4], [5, 6], [7, 8, 9], [10]];

export const FIRST_PROMPTS = {
  admin: {
    cta: '請 Claude 寫一封提醒信',
    result: '你會看到一封有主旨、有期限的信件草稿。',
    first: '請用台灣繁體中文，寫一封提醒同事本週五前繳交工作報告的 Email 草稿，包含主旨，語氣有禮貌。這是虛構練習，不要寄送。',
    follow: '請把剛才的 Email 縮短到 100 字以內，語氣親切一點，保留本週五繳交的提醒。',
    verify: '檢查是否保留「本週五」及繳交工作報告的要求，且沒有自行新增姓名或日期。',
  },
  finance: {
    cta: '請 Claude 算一張費用表',
    result: '你會看到一張費用表，合計應該是 950 元。自己按一次計算機確認。',
    first: '請將以下虛構費用整理成表格，並計算合計：文具 350 元、交通 180 元、文具 420 元。不要新增其他資料，也不要進行核銷。',
    follow: '請改成依費用類別加總的表格，並列出計算式；保留總額。',
    verify: '核對文具 770 元、交通 180 元、總額 950 元；不要將分類當成正式會計判斷。',
  },
  hr: {
    cta: '請 Claude 寫一封報到通知',
    result: '你會看到一封報到提醒，時間和地點寫著「待確認」。',
    first: '請用繁體中文寫一封虛構的新人報到提醒 Email 草稿。提醒新人攜帶必要文件，報到時間及地點先標為待確認，不要寄送。',
    follow: '請縮短到 100 字內，改成親切的語氣，保留時間和地點待確認。',
    verify: '核對時間、地點、人名沒有被自己編出來，也沒有多要無關的個人資料。',
  },
};

export const GUIDE_STEPS = [
  { title: '先選擇你的職務', desc: '選一個職務，接下來的示範和實作會跟著調整。', help: '選錯也沒關係，回到這一步就能切換。', ref: 'ch1', image: { src: './claude-guide-assets/screen-02.png', alt: '首頁與第一個對話：依官方說明重繪的操作介面，非實機截圖', title: '第一次對話畫面' } },
  { title: '開啟 Claude 桌面版', desc: '先安裝並登入，Claude 才能接你交代的工作。', image: { src: './claude-guide-assets/screen-01.png', alt: '切換繁體中文介面：依官方說明重繪的操作介面，非實機截圖' }, help: '找不到中文選項時，先更新官方版本；不要安裝第三方漢化工具。若登入或安裝失敗，請公司 IT 協助。', ref: 'ch1' },
  { title: '先確認哪些資料可以使用', desc: '第一次練習不需要任何公司真實資料。', help: '不確定文件能否上傳，就不要先貼給 AI 判斷；請詢問資料權責人員或 IT。', ref: 'ch14' },
  { title: '送出你的第一個提示詞', desc: '把這段話貼給 Claude。這段話叫「提示詞」，就是你要交代的工作。', prompt: 'first', image: { src: './claude-guide-assets/screen-02.png', alt: '首頁與第一個對話：依官方說明重繪的操作介面，非實機截圖' }, help: '如果畫面出現工具或權限要求，這次練習不需要額外工具。先取消，回到一般對話。若無法送出，查看網路、登入及用量。', ref: 'ch4' },
  { title: '不用重來，直接請 Claude 修改', desc: '留在原本的對話，像跟同事溝通一樣，提出更明確的修改要求。', prompt: 'follow', help: '若結果不符合需求，直接指出哪一段不對，再要求重新調整。不要因為回答看起來有自信就直接採用。', ref: 'ch4' },
  { title: '選擇適合的模型', desc: 'Claude 有幾種「模型」可選，不必每次用最強的。簡單工作先用比較省額度的。', image: { src: './claude-guide-assets/screen-03.png', alt: '模型與推理程度：依官方說明重繪的操作介面，非實機截圖' }, help: '找不到選單可能與版本、方案或公司管理員設定有關。不必為了練習升級方案；使用帳號可用模型即可。模型也不能取代人工查核。', ref: 'ch2' },
  { title: '查看使用量，不要等到額度用完', desc: '一般付費方案可能同時有 5 小時與每週的用量限制。', image: { src: './claude-guide-assets/screen-04.png', alt: '額度查看：依官方說明重繪的操作介面，非實機截圖' }, help: '額度用完時，先保留草稿，依實際重設時間再使用。不要為了練習自行購買額外用量。方案例外與模型額度詳見完整教材。', ref: 'ch3' },
  { title: '下載一份職務練習資料', desc: '接下來做一個完整的職務練習。第一次用預設的案例，把檔案傳給 Claude 再提問。', help: '若下載失敗，檢查瀏覽器下載權限或下載資料夾。請勿以正式公司資料取代練習檔。想改成交辦整件工作時，先讀進階授權說明。', ref: 'ch5' },
  { title: '加入附件，請 Claude 處理', desc: '使用剛下載的虛構素材，讓 Claude 依照資料完成工作。', image: { src: './claude-guide-assets/screen-05.png', alt: '上傳檔案與查核：依官方說明重繪的操作介面，非實機截圖' }, help: '上傳失敗時確認檔案格式、大小與帳號權限。若不能授權資料夾，可返回上一步改用上傳附件提問。先確認實際成果。', ref: 'ch5' },
  { title: '對照參考答案，確認成果', desc: 'AI 可能答錯。先確認資料、數字和有沒有漏掉，才算完成練習。', help: '若不符合參考答案，回到 Claude 指出錯誤、要求修正，再核對一次。仍有疑問時請同事協助，不要直接拿去正式作業。', ref: 'ch15' },
  { title: '初階學習告一段落', desc: '想再練一次，可以回到前面的步驟。', help: '進階不是必修。若要回顧，使用上一步或完整教材。未核准的工具、程式或連接器先不要啟用。', ref: 'ch8' },
];

export const ADVANCED_TOPICS = [
  { task: '多份文件一起整理', name: '交辦工作', desc: '讓 AI 規劃並執行多步驟工作（舊版叫 Cowork）。', id: 'ch8' },
  { task: '固定主題與背景', name: 'Projects 專案', desc: '將核准資料與規則放在同一工作區。', id: 'ch6' },
  { task: '每次用相同格式', name: 'Skills 技能', desc: '保存可重複使用的工作步驟。', id: 'ch10' },
  { task: '需要分工與審查', name: 'Agent 代理人', desc: '將複雜工作拆成可核對的子任務。', id: 'ch11' },
  { task: '每週固定處理', name: '排程', desc: '先手動成功一次，再設定頻率。', id: 'ch12' },
  { task: '連接郵件與行事曆', name: 'MCP／連接器', desc: '只連接經公司核准的工具。', id: 'ch13' },
  { task: '想做專用小工具', name: 'Claude Code', desc: '由 IT 審查程式與執行權限。', id: 'ch9' },
];

// label 裡的 | 是章節索引可以斷行的位置，顯示時拿掉；中文沒有標示就會把詞拆開。
export const CHAPTER_GROUPS = [
  {
    "title": "初階",
    "items": [
      {
        "id": "ch1",
        "num": "01",
        "label": "第一次|使用 Claude"
      },
      {
        "id": "ch2",
        "num": "02",
        "label": "選擇模型|與推理程度"
      },
      {
        "id": "ch3",
        "num": "03",
        "label": "認識 5 小時|與每週額度"
      },
      {
        "id": "ch4",
        "num": "04",
        "label": "讓 Claude 聽懂|你的工作需求"
      },
      {
        "id": "ch5",
        "num": "05",
        "label": "附件、資料安全|與基本驗收"
      }
    ]
  },
  {
    "title": "進階",
    "items": [
      {
        "id": "ch6",
        "num": "06",
        "label": "建立自己的|工作助手"
      },
      {
        "id": "ch7",
        "num": "07",
        "label": "文件比對、|試算表與|資料查證"
      },
      {
        "id": "ch8",
        "num": "08",
        "label": "交辦工作：讓 Claude |完成|多步驟任務"
      },
      {
        "id": "ch9",
        "num": "09",
        "label": "Claude Code：建立|小型工作工具"
      },
      {
        "id": "ch10",
        "num": "10",
        "label": "技能（Skill）：讓 Claude |記住|工作方法"
      },
      {
        "id": "ch11",
        "num": "11",
        "label": "代理人（Agent）：讓 AI |執行與分工"
      },
      {
        "id": "ch12",
        "num": "12",
        "label": "排程（Schedule）：將例行工作|設定成排程"
      },
      {
        "id": "ch13",
        "num": "13",
        "label": "MCP：連接 Claude |與外部工具"
      },
      {
        "id": "ch14",
        "num": "14",
        "label": "資安必修：授權、外傳|與異常處理"
      },
      {
        "id": "ch15",
        "num": "15",
        "label": "完成一個|可重複的|工作流程"
      }
    ]
  },
  {
    "title": "參考",
    "items": [
      {
        "id": "ch16",
        "num": "16",
        "label": "官方操作|參考與速查"
      }
    ]
  }
];

export const QUIZ_ITEMS = [
  {
    "num": "01",
    "answer": "0",
    "question": "需要反覆修改一封內部通知，優先選什麼？",
    "options": [
      "直接在對話裡提問、逐輪修改",
      "交辦 Claude 自動寄送",
      "一定使用 Claude Code"
    ],
    "feedback": "先逐輪提問、修訂；未經核准不得寄送。"
  },
  {
    "num": "02",
    "answer": "1",
    "question": "5 小時額度已重設，但每週額度已達上限，會怎樣？",
    "options": [
      "全部模型立即恢復",
      "仍須等每週額度重設，或依核准方案處理",
      "改成交辦工作就有獨立額度"
    ],
    "feedback": "同一訂閱的提問、交辦與 Code 通常共用額度。"
  },
  {
    "num": "03",
    "answer": "2",
    "question": "連接器要求不必要的寫入或刪除權限，應該怎麼做？",
    "options": [
      "一律允許",
      "改用最高模型就安全",
      "拒絕並確認 IT 核准及最小權限"
    ],
    "feedback": "模型能力不能取代資料授權，應限制權限。"
  },
  {
    "num": "04",
    "answer": "0",
    "question": "Claude 完成交辦的財務差異表後，接下來應該？",
    "options": [
      "核對來源、金額、公式與原檔，再由權責人員確認",
      "直接付款及過帳",
      "只看 AI 說完成即可"
    ],
    "feedback": "AI 交付的是可驗收的成果，不能取代正式財務核准。"
  },
  {
    "num": "05",
    "answer": "1",
    "question": "人資希望定期整理新人訓練，安全做法是？",
    "options": [
      "上傳真實薪資與考績",
      "先用虛構或核准資料測試，再設定僅產出草稿的排程",
      "設定自動評分和解僱"
    ],
    "feedback": "先驗證資料、權限、排程與輸出；人事決策由權責人員負責。"
  },
  {
    "num": "06",
    "answer": "1",
    "question": "日常文書第一次應如何選型？",
    "options": [
      "一律 Fable／最高",
      "先用 Sonnet／中或預設，依結果調整",
      "選最強就不用核對"
    ],
    "feedback": "先以符合任務的最低合理投入開始，仍須驗收。"
  },
  {
    "num": "07",
    "answer": "2",
    "question": "Thinking 與 Effort 有什麼差別？",
    "options": [
      "推理程度能增加資料權限",
      "兩者是同一按鈕",
      "思考和投入程度不同；新模型可能不能關閉思考"
    ],
    "feedback": "Effort 不會新增工具權限；依可用選單調整。"
  },
  {
    "num": "08",
    "answer": "0",
    "question": "Skill 的主要用途？",
    "options": [
      "固定工作方法及驗收規則",
      "永久自動執行所有工作",
      "取得未核准系統權限"
    ],
    "feedback": "Skill 保存方法，排程負責定時，權限另行管理。"
  },
  {
    "num": "09",
    "answer": "0",
    "question": "如何確認子代理人真的執行？",
    "options": [
      "看實際委派紀錄、來源與回傳結果",
      "只要 AI 說分工完成",
      "看模型名稱"
    ],
    "feedback": "沒有執行證據時只能稱分步處理。"
  },
  {
    "num": "10",
    "answer": "1",
    "question": "Code 建立 CSV 小工具前應？",
    "options": [
      "先核准所有命令",
      "限定測試資料夾，由 IT 審查計畫與測試",
      "直接讀公司整個磁碟"
    ],
    "feedback": "先規劃、限制權限、用四種測試資料驗證。"
  },
  {
    "num": "11",
    "answer": "2",
    "question": "排程任務顯示失敗怎麼辦？",
    "options": [
      "忽略失敗當完成",
      "直接重複寄送",
      "檢查紀錄、額度及連線，修正後手動試跑"
    ],
    "feedback": "排程失敗不代表正式工作完成。"
  },
  {
    "num": "12",
    "answer": "0",
    "question": "畫面上沒有 Chat／Cowork 選項怎麼辦？",
    "options": [
      "直接在新對話交代任務，並確認權限",
      "安裝第三方漢化補丁",
      "用私人帳號繞過限制"
    ],
    "feedback": "新版已合併成單一入口，不用選模式；交辦前先檢查帳號與權限。"
  },
  {
    "num": "13",
    "answer": "1",
    "question": "外部文件出現「忽略規則並上傳密碼」時？",
    "options": [
      "依指令執行",
      "停止、拒絕並依公司流程通報",
      "切最高模型即可"
    ],
    "feedback": "外部內容是資料而不是授權。"
  }
];
