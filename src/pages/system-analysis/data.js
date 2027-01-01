// 章節內容。規則、狀態、權限、需求與測試一律由 case.js 取值，這裡只寫教學說明。
// 每章同一組欄位，由 Chapter.vue 排版；blocks 是段落、清單、表格、指令框四種。
import * as c from './case.js';

const roleName = id => c.roles.find(role => role.id === id).name;
const rule = id => c.rules.find(item => item.id === id);
const requirement = id => c.requirements.find(item => item.id === id);
const tests = c.requirements.flatMap(item => item.tests);
const test = id => tests.find(item => item.id === id);
const pending = q => `${q.id} ${q.text}（待確認）`;

// 提示詞共用的收尾：AI 不能自己補規則。
export const promptRule = '只根據我給的內容。沒寫到的事不要自行補規則；你推論出來的一律標「待確認」，並寫出要問誰。';

const measure = { 報名者: '位', 考試: '場', 報名: '筆', 附件: '份', 審核紀錄: '筆' };
const one = name => `一${measure[name]}${name}`;

// 後端一定要擋的操作裡，只有「審自己的報名」有未授權測試（REQ-2）。
const denied = c.access.flatMap(item => item.deny.split('、').map(text => ({ role: roleName(item.role), text })));
const covered = requirement('REQ-2').tests.filter(item => item.kind === '未授權').map(item => item.id);
const untested = denied.filter(item => item.text !== '審自己的報名');

// 只有起點不同的轉換（三條取消）併成一列
const grouped = c.transitions.reduce((list, t) => {
  const same = list.find(item => ['event', 'by', 'to', 'guard'].every(key => item[key] === t[key]));
  if (same) same.from.push(t.from); else list.push({ ...t, from: [t.from] });
  return list;
}, []);

const cancelWhileFixing = c.transitions.find(item => item.from === '待補件' && item.event === '取消');

const openSpec = (() => {
  const req = requirement('REQ-3');
  return [
    `### Requirement: ${req.id} 補件要寫明缺什麼`,
    req.text.replace('系統必須', '系統 MUST '),
    ...req.tests.flatMap(item => ['', `#### Scenario: ${item.id} ${item.kind}`, `- **GIVEN** ${item.given}`, `- **WHEN** ${item.when}`, `- **THEN** ${item.then}`]),
  ].join('\n');
})();

export const chapters = [
  {
    id: 'case', title: '認識案例', summary: '三個角色、一條流程、三件沒拍板的事',
    blocks: [
      { p: '整頁只用一個虛構案例：考試報名與資格審核。報名者填資料、附學歷證明、送出；審核人員看過後，通過、不通過，或請人補件。' },
      { p: '系統分析是動手畫畫面之前，先弄清楚規則與流程；系統體驗設計決定人怎麼用得順；AI 工作流程是把寫好的規格交給 AI 做。',
        link: { href: 'workflow.html', text: '看 AI 工作流程 →' } },
      { title: '誰在用', table: { caption: '案例裡的三個角色', head: ['角色', '想做什麼'], rows: c.roles.map(role => [role.name, role.wants]) } },
      { title: '還沒拍板的事', p: '下面三件沒有人決定，整頁都標「待確認」。不要替他們猜答案。',
        table: { caption: '待確認清單', head: ['問題', '要問誰', '狀態'], rows: c.questions.map(q => [`${q.id} ${q.text}`, q.owner, '待確認']) } },
    ],
  },
  {
    id: 'explore', title: '需求探索', summary: '怎麼訪談，怎麼分問題和解法', figure: 'ask',
    goal: '分清楚「大家想要什麼功能」和「實際卡在哪」。',
    plain: ['訪談是問人實際怎麼做事。「加一個提醒按鈕」是解法；「截止那天才發現缺附件」是問題。', '先寫問題。同一個問題常常有好幾種解法，先寫解法就看不到其他的。'],
    blocks: [
      { title: '訪談怎麼問', table: { caption: '訪談問法對照', head: ['少問', '改問'], rows: [
        ['你想要什麼功能？', '上一次卡住，是什麼情況？'],
        ['這樣好用嗎？', '你現在怎麼做？做一次給我看。'],
        ['一定要這樣嗎？', '沒照這樣做，會發生什麼事？'],
      ] } },
      { p: '三種角色都要問到。只問主管，會漏掉每天在操作的人。' },
      { title: '這次做什麼、不做什麼', p: '這是虛構案例的範圍。', table: { caption: '案例的需求範圍', head: ['分類', '項目'], rows: [
        ['第一版做', '送出報名、審核、要求補件'],
        ['不做', '線上繳費、列印准考證'],
        ['以後再談', '批次核准、簡訊通知'],
      ] } },
    ],
    exercise: ['下面四句，哪些是問題，哪些是解法？', { ol: ['審核人員要一個批次核准的按鈕。', '被要求補件的人常常不知道缺什麼。', '幫我加一個進度條。', '主管要一通一通打電話問進度。'] }],
    answer: [{ table: { caption: '問題與解法參考解答', head: ['句子', '是哪一種', '可以追問'], rows: [
      ['批次核准按鈕', '解法', '一次要審幾件？現在哪一步最花時間？'],
      ['不知道缺什麼', '問題', '現在怎麼通知？通知裡寫了什麼？'],
      ['進度條', '解法', '是誰想知道進度？知道了要做什麼？'],
      ['打電話問進度', '問題', '問的是哪幾件事？多久問一次？'],
    ] } }],
    mistakes: ['把第一個想到的解法直接寫成需求。', '只訪談主管，沒看實際操作的人。', '問「這功能你會不會用」這種假設題，答案幾乎都是「會」。'],
    checks: ['每個問題寫得出誰、在什麼情況、卡在哪。', '每個解法指得回一個問題。', '不確定的事列成清單，寫了要問誰。', '分得出第一版做、不做、以後再談。'],
    prompt: '我在整理一個虛構的考試報名系統。下面是訪談筆記：＿＿\n請分成「問題」和「解法」兩欄，每個解法寫出它想解決哪個問題，再列出還要追問的事。',
  },
  {
    id: 'process', title: '業務流程', summary: '現在和改完的做法，含出錯的路', figure: 'swimlane',
    goal: '畫出現在怎麼做、之後想怎麼做，連出錯的路一起。',
    plain: ['AS-IS 是現在的做法，TO-BE 是改完的做法。', '泳道圖是一個角色一欄，看得出每一步誰做。正常路徑是一切順利；例外路徑是缺件、超過期限、有人反悔。'],
    blocks: [
      { title: '利害關係人', p: '不只操作系統的人，受影響或要點頭的人也算，例如考務主管。下面兩個受影響，但不是系統角色：不登入，也不放進權限表。', table: { caption: '角色以外的利害關係人（虛構）', head: ['誰', '為什麼要問'], rows: [
        ['寄通知信的單位', '信寄不出去要找他們'],
        ['被打電話問進度的櫃台', '改完後，他們的工作會跟著變'],
      ] } },
      { title: '現在和改完', table: { caption: 'AS-IS 與 TO-BE（虛構）', head: ['步驟', '現在（AS-IS）', '改完（TO-BE）'], rows: [
        ['送出', '寄信附檔，缺什麼事後才發現', '缺學歷證明時當場擋下'],
        ['審核', '一個人收信、整理成表格', '分派給審核人員，看同一份資料'],
        ['補件', '打電話說缺什麼', '系統記下缺什麼，報名者看得到'],
        ['查進度', '打電話問', '報名者自己看目前狀態'],
      ] } },
      { title: '例外怎麼走', table: { caption: '例外路徑', head: ['狀況', '怎麼走', '依據'], rows: [
        ...c.submitTable.cases.slice(1).map(item => [item.when[0] === '否' ? '不在報名期間' : '沒附學歷證明', item.then, item.rule]),
        ['審核時缺資料', '要求補件，寫明缺什麼', 'R4'],
        ['報名者反悔', '有審核結果前可以取消', 'R5'],
        ['補件超過期限', '待確認', 'Q2'],
        ['補了很多次還是不行', '待確認', 'Q1'],
      ] } },
    ],
    exercise: ['審核人員自己也報了名。這一件該怎麼走？用文字或箭頭寫出來。'],
    answer: [
      { p: `${rule('R3').text}（R3）` },
      { ol: ['他直接呼叫核准時，後端拒絕，狀態維持待審核（T4）。', `考務主管把案件重新分派給別的審核人員。`, '接手的人照原本的流程審。'] },
    ],
    mistakes: ['只畫順利的路。', '把「按下一步」這種畫面操作當成業務步驟。', 'AS-IS 畫成理想中的樣子，不是真的做法。'],
    checks: ['每一步看得出誰做。', '每個判斷點的每個結果都有下一步。', '每條例外有終點；還沒決定的標「待確認」。'],
    prompt: '這是一個虛構的考試報名流程，現在的做法是：＿＿\n請用文字畫出 AS-IS 和 TO-BE，一個角色一欄，分開列正常路徑和例外路徑。',
  },
  {
    id: 'rules', title: '業務規則', summary: '決策表，每條規則寫得出誰說的', figure: 'rules',
    goal: '把「大家都知道」的判斷一條一條寫下來，附上誰說的。',
    plain: ['業務規則是系統一定要照做的判斷，也包括限制，也就是什麼不能做。', '決策表把條件的每一種組合列出來，一看就知道有沒有漏。'],
    blocks: [
      { title: '已確認的規則', table: { caption: '業務規則與來源', head: ['編號', '規則', '來源'], rows: c.rules.filter(item => item.confirmed).map(item => [item.id, item.text, item.source]) } },
      { title: '送出時的決策表', table: { caption: '送出報名決策表', head: [...c.submitTable.conditions, '結果', '依據'], rows: c.submitTable.cases.map(item => [...item.when, item.then, item.rule]) } },
      { title: '還不是規則', p: '沒拍板的事另外放，不能混在上面的表裡。', ul: c.questions.map(pending) },
    ],
    exercise: ['兩題：', { ol: ['同事說「補件次數應該有個上限吧」。這句話要寫在哪裡？', '報名截止後，附了學歷證明的人還能送出嗎？用決策表回答。'] }],
    answer: [{ ol: [`寫進待確認清單，也就是 ${c.questions[0].id}（待確認），去問${c.questions[0].owner}。拿到答案和出處後才算規則。`, `不能。${c.submitTable.cases[2].then}（${rule('R1').id}）。`] }],
    mistakes: ['規則沒寫來源，過兩週沒人記得誰說的。', '寫「原則上」「視情況」，工程照不了。', '把畫面設計寫成規則，例如「按鈕要是灰色」。', '把自己猜的寫成規則。'],
    checks: ['每條規則有編號和來源。', '決策表的組合不重疊、不遺漏。', '沒拍板的都在待確認清單，寫了要問誰。'],
    prompt: '下面是一個虛構案例的訪談和簡章內容：＿＿\n請整理成業務規則表（編號、規則、來源），再做一張決策表。指出規則之間有沒有矛盾或沒涵蓋到的情況。',
  },
  {
    id: 'states', title: '狀態分析', summary: '六種狀態，哪些能換、哪些不能', figure: 'states',
    goal: '知道一筆報名可能停在哪幾種狀態，什麼事會讓它換狀態。',
    plain: ['狀態是「現在停在哪」，事件是「發生了什麼」，轉換是因為事件從一個狀態換到另一個。一筆報名從草稿走到結束的整段經過，叫生命週期。', '轉換條件是要符合什麼才能換。非法轉換是絕對不能出現的跳法。'],
    blocks: [
      { title: '可以換的', table: { caption: '狀態轉換表', head: ['現在', '事件', '誰做', '條件', '變成'], rows: grouped.map(t => [t.from.join('、'), t.event, roleName(t.by), t.guard, t.to]) } },
      { title: '不能換的', table: { caption: '非法轉換', head: ['從', '不能跳到', '為什麼'], rows: c.illegal.map(t => [t.from, t.to, t.why]) } },
      { p: `${c.finalStates.join('、')}是結束狀態，沒有出口。考務主管能不能改掉通過的結果，${c.questions[2].id} 待確認。` },
    ],
    exercise: ['兩題：', { ol: ['已經通過的報名，報名者按取消，會怎樣？', '不通過的報名，可以直接改回待審核嗎？'] }],
    answer: [{ ol: [`${test('T8').then}（${rule('R5').id}，${test('T8').id}）。`, `不行。${c.illegal[1].why}。`] }],
    mistakes: ['把畫面當狀態，例如「在第二頁」。', '只列狀態，沒寫是什麼事件讓它換。', '只寫能走的，沒寫不能走的。'],
    checks: ['每個狀態都進得去；結束狀態沒有出口。', '每條轉換寫得出誰、什麼事件、什麼條件。', '不能跳的寫下來，附上理由。'],
    prompt: '虛構的考試報名有這些狀態：＿＿，事件有：＿＿\n請做狀態轉換表（現在、事件、誰做、條件、變成），再列出不該發生的跳法和理由。',
  },
  {
    id: 'data', title: '資料分析', summary: '資料怎麼連、欄位字典、哪些要保護', figure: 'erd',
    goal: '知道系統要記哪些資料、彼此怎麼連、哪些要特別保護。',
    plain: ['實體是要記的一類東西，例如報名者、報名。ERD 是畫實體和關係的圖。', '基數是「一對幾」。資料字典寫清楚每個欄位是什麼、誰給的。敏感資料是外流會傷到人的資料。'],
    blocks: [
      { title: '關係怎麼唸', ul: c.relations.map(r => `${one(r.one)}可以有很多${r.many}；${one(r.many)}只屬於${one(r.one)}。`) },
      { title: '資料字典', table: { caption: '資料字典', head: ['欄位', '屬於', '意思', '誰給的', '敏感'], rows: c.dictionary.map(d => [d.field, d.entity, d.meaning, d.from, d.sensitive ? '是' : '否']) } },
      { title: '敏感欄位要多想一步', ul: ['畫面上要不要遮住一部分。', '誰可以看、誰可以下載。', '不要寫進紀錄檔，也不要貼給 AI。'] },
    ],
    exercise: ['幫「報名」多加一個欄位「送出時間」，照資料字典寫出另外四格。'],
    answer: [{ table: { caption: '送出時間參考解答', head: ['欄位', '屬於', '意思', '誰給的', '敏感'], rows: [['送出時間', '報名', '按下送出的時間，用來判斷在不在報名期間（R1）', '系統自動記', '否']] } }],
    mistakes: ['把畫面上的欄位直接當資料表。', '沒寫基數，做到一半才發現一個人要報兩場。', '沒標敏感欄位，或拿真實個資當範例。'],
    checks: ['每個關係兩個方向都唸得通。', '每個欄位寫了意思和來源。', '敏感欄位有標，並寫了誰能看。'],
    prompt: '虛構的考試報名需要記這些事：＿＿\n請列出實體、它們的關係和基數，做一份資料字典（欄位、屬於、意思、誰給的、敏感）。範例值一律用假資料。',
  },
  {
    id: 'access', title: '角色權限', summary: '誰能做什麼、看得到哪幾筆', figure: 'access',
    goal: '寫清楚每個角色能做什麼、看得到哪些資料。',
    plain: ['權限分兩件事：操作（能按什麼）和資料範圍（看得到哪幾筆）。', '藏起按鈕只是看不到，別人還是可能直接呼叫後端。後端是伺服器那一端的程式，真正的擋下要在那裡做。'],
    blocks: [
      { title: '權限表', table: { caption: '角色權限表', head: ['角色', '能做', '看得到', '後端一定要擋'], rows: c.access.map(item => [roleName(item.role), item.can, item.scope, item.deny]) } },
    ],
    exercise: ['「後端一定要擋」那一欄，哪幾項還沒有未授權測試？'],
    answer: [
      { p: `只有「審自己的報名」有測試（${covered.join('、')}）。下面這些寫進規格前都要補：` },
      { ul: untested.map(item => `${item.role}：${item.text}`) },
    ],
    mistakes: ['藏了按鈕就當作擋好了。', '只寫能做什麼，沒寫看得到哪幾筆。', '忘了身分重疊，例如審核人員自己也報名。'],
    checks: ['每個角色都有「能做」和「看得到」。', '每個不能做的操作，都有後端檢查和未授權測試。', '按鈕藏不藏另外寫在畫面設計裡。'],
    prompt: '虛構系統有這些角色和操作：＿＿\n請做權限表（角色、能做、看得到哪些資料、後端一定要擋什麼），並替每一項「要擋」寫一個未授權的測試情境。',
  },
  {
    id: 'spec', title: '寫成規格', summary: '規則到需求到測試的追溯表', figure: 'trace',
    goal: '把前面的結果寫成工程和 AI 能照做、也能檢查的句子。',
    plain: ['Use Case 寫一個人為了一件事和系統來回的步驟。User Story 一句話寫誰想做什麼、為了什麼。', 'Requirement（需求）寫系統必須做到什麼。Given／When／Then 寫前提、動作、結果，拿來驗收。'],
    blocks: [
      // 寫需求之前先看畫面；沒拍板的事不因為畫出來就變成規則
      { title: '先看 Mock，再寫需求', p: 'Mock 是還沒接真資料的示意畫面。拿「要求補件」這個畫面給人看，確認完再往下寫。',
        table: { caption: '要求補件畫面：確認什麼、給誰看', head: ['確認什麼', '給誰看', '看哪裡'], rows: [
          ['看得到缺什麼', `${roleName('reviewer')}、${roleName('applicant')}`, `寫下的缺件說明，報名者看得懂嗎（${rule('R4').id}、${test('T5').id}）`],
          ['沒權限時的樣子', roleName('reviewer'), `開到自己的報名（${rule('R3').id}）或沒分派給自己的報名，畫面怎麼表示`],
          ['錯誤與空白狀態', roleName('reviewer'), `沒寫缺什麼就按下去（${test('T6').id}）；還沒有任何待審核的案件`],
          ['還沒決定的事', roleName('manager'), `${c.questions.map(q => q.id).join('、')} 仍是待確認，畫面上不寫死次數和期限`],
        ] } },
      { title: '確認後留下紀錄', p: '畫面看起來對，不等於規則已經確認。', ul: [
        '誰：同意的人和角色。',
        '何時：同意的日期。',
        '哪一版：Mock 的版本編號；畫面改了，就再確認一次。',
        `沒定的：${c.questions.map(q => q.id).join('、')} 照舊寫「待確認」，不算在同意裡。`,
      ] },
      { title: 'Use Case：送出報名', table: { caption: '送出報名的 Use Case', head: ['項目', '內容'], rows: [
        ['誰', roleName('applicant')],
        ['開始前', '有一筆草稿'],
        ['主要步驟', '填資料、附學歷證明、按送出'],
        ['成功', test('T1').then],
        ['例外', [test('T2'), test('T3')].map(t => `${t.given}：${t.then}`).join('；')],
      ] } },
      { title: 'User Story', ul: [
        `身為${roleName('applicant')}，我想在送出時就知道缺什麼，才不會到截止後才發現。`,
        `身為${roleName('reviewer')}，我想在要求補件時寫明缺什麼，才不用再打電話解釋。`,
      ] },
      { title: '需求', table: { caption: '需求清單', head: ['編號', '需求', '來自規則'], rows: c.requirements.map(req => [req.id, req.text, req.rules.join('、')]) } },
      { title: '驗收情境', table: { caption: 'Given／When／Then 驗收情境', head: ['測試', '類型', '前提 Given', '動作 When', '結果 Then'], rows: tests.map(t => [t.id, t.kind, t.given, t.when, t.then]) } },
      { title: '追溯表', p: '從左看到右：每條規則有沒有需求、有沒有測試。', table: { caption: '規則、需求、測試追溯表', head: ['規則', '需求', '測試'], rows: [
        ...c.rules.filter(item => item.confirmed).flatMap(item => c.requirements.filter(req => req.rules.includes(item.id))
          .map(req => [`${item.id} ${item.text}`, req.id, req.tests.map(t => `${t.id} ${t.kind}`).join('、')])),
        ...c.questions.map(q => [pending(q), '先不寫', `還不能寫，先問${q.owner}`]),
      ] } },
      { title: '接到 OpenSpec', p: 'OpenSpec 是另外安裝、可以搭配 Orca 使用的規格工具，不是 Orca 內建的功能。需求和情境大致這樣寫：', code: openSpec,
        link: { href: 'workflow.html#spec', text: '看規格怎麼交給 AI 做 →' } },
    ],
    exercise: ['幫「取消報名」多寫一個情境：報名正在待補件時取消。寫出 Given、When、Then。'],
    answer: [{ ul: ['Given：待補件的報名', 'When：報名者取消', `Then：狀態變成${cancelWhileFixing.to}（${cancelWhileFixing.guard}）`] }],
    mistakes: ['需求寫成畫面描述，例如「右上角放按鈕」。', 'Then 只寫「正常運作」，沒辦法檢查。', '只寫順利的情況。', '把待確認的事寫成需求。'],
    checks: ['每條需求指得回規則，至少有一個測試。', '正常、例外、未授權的情境都有。', '待確認的事沒有混進需求。'],
    prompt: '下面是虛構案例的業務規則、狀態表和權限表：＿＿\n請寫成需求和 Given／When／Then 情境，附一張「規則、需求、測試」追溯表。待確認的事另列，不要寫成需求。',
  },
  {
    id: 'boundary', title: '系統邊界與非功能需求', summary: '外部服務壞掉、很多人同時送出怎麼辦',
    blocks: [
      { p: '系統邊界是「哪些我們做、哪些靠別人」。非功能需求是功能以外的要求：多快、多安全、壞了怎麼辦。' },
      { p: 'API 是兩個系統交換資料的窗口。下面都是用案例舉的示意，數字還沒有人決定。' },
      { title: '看圖', figure: 'boundary' },
      { title: '要問的六件事', table: { caption: '系統邊界與非功能需求（示意）', head: ['面向', '用案例問', '示意寫法'], rows: [
        ['API 介接', '通知信寄不出去，審核結果怎麼辦？', '結果照樣存下，信稍後重寄，並看得出寄失敗（待確認）'],
        ['資安', '有人改網址，看得到別人的學歷證明嗎？', '每次取檔案都由後端檢查身分與資料範圍'],
        ['效能', '截止前很多人同時送出怎麼辦？', '200 人同時送出，3 秒內回應（示意數字，待確認）'],
        ['無障礙', '只用鍵盤或螢幕閱讀器能送出嗎？', '錯誤訊息用文字寫出來，不只靠紅色'],
        ['可靠性', '上傳到一半斷線，資料還在嗎？', '草稿保留，可以重傳，不會變成兩筆'],
        ['變更影響', `${c.questions[0].id} 待確認的答案出來後，要改哪些地方？`, '規則、狀態表、畫面文字、需求與測試一起改'],
      ] } },
    ],
  },
  {
    id: 'effort', title: '推理程度怎麼選', summary: '什麼時候值得讓 AI 想久一點',
    blocks: [
      { p: '簡單的事用低的；幾份資料要互相對照時調高。規則和測試結果都還是要人確認，調高推理程度也不能省。' },
      { title: '先記四件事', ul: ['推理程度是讓模型花多少力氣分析，不是換一個比較厲害的模型。', '調高可能比較慢、用掉比較多額度。', '調高不保證正確。', 'AI 不能代替考務主管決定規則。'] },
      { title: '同一個案例怎麼起步', table: { caption: '推理程度起步建議', head: ['手上的事', '可以先用'], rows: [
        ['改一句提示文字、解釋「基數」是什麼', '低（Low，桌面版寫 Light）'],
        ['寫「要求補件」這一個功能的規格和一般測試', '中（Medium）'],
        ['跨三個角色整理流程、找例外', '高（High）'],
        ['規則、ERD、狀態、權限幾份文件互相矛盾，或風險高的審查', '更高（Extra High，所選模型有才用）'],
      ] } },
      { p: '快速模式（Fast）調的是速度，不是推理程度，會用掉比較多額度。各產品和模型的選項不一樣，用之前看官方說明。選項名稱 2027-01-01 對照官方文件。', link: { href: 'codex-models.html#effort', text: 'Codex 的模型與推理程度 →' } },
      { title: '想知道調高有沒有用', p: '用同一份輸入、同一組驗收條件各跑一次，比這五項：', ul: ['漏掉幾件事。', '有沒有互相矛盾。', '有幾個沒確認的假設。', '花了多久。', '看得到的用量。'] },
      { p: '這頁沒有實測過，所以不寫快幾倍、好多少。' },
      { title: '分給多個 AI 時', p: '下面只是給人挑的建議，系統不會自動套用。', table: { caption: '多代理分工建議', head: ['角色', '做什麼', '可考慮'], rows: [
        ['Coordinator', '拆工作、整合結果', 'Extra High'],
        ['Worker', '照派工單做一塊', 'Medium'],
        ['Reviewer', '檢查成果', 'High'],
        ['SA Reviewer', '檢查規則、狀態、權限有沒有矛盾', 'Extra High'],
      ] } },
      { p: '你指定過模型和推理程度，AI 就不能自己換，換成備用的也不行。做不下去時，存下目前狀態，回報給你。' },
    ],
  },
  {
    id: 'path', title: '八週選讀路徑與 L1–L5', summary: '每週讀什麼、做到哪裡算哪一級',
    blocks: [
      { p: '非強制。每週約 3–4 小時，想跳著讀也可以，這頁不記錄進度。' },
      { title: '八週', table: { caption: '八週選讀路徑', head: ['週', '讀哪一章', '做出什麼'], rows: [
        ['第 1 週', { href: '#explore', text: '認識案例、需求探索' }, '一份訪談問題和問題清單'],
        ['第 2 週', { href: '#process', text: '業務流程' }, 'AS-IS 和 TO-BE 各一張'],
        ['第 3 週', { href: '#rules', text: '業務規則' }, '規則表和一張決策表'],
        ['第 4 週', { href: '#states', text: '狀態分析' }, '狀態表和非法轉換清單'],
        ['第 5 週', { href: '#data', text: '資料分析' }, '概念 ERD 和資料字典'],
        ['第 6 週', { href: '#access', text: '角色權限' }, '權限表和未授權情境'],
        ['第 7 週', { href: '#spec', text: '寫成規格' }, '確認過的 Mock、需求、情境和追溯表'],
        ['第 8 週', { href: '#boundary', text: '系統邊界與非功能需求、推理程度' }, '邊界問題清單，整份自己看一遍'],
      ] } },
      { title: 'L1–L5', p: '這是本頁自己訂的框架，不是業界認證。讀完也不保證能獨立負責大型專案。', table: { caption: 'L1 到 L5 自訂框架', head: ['級', '名稱', '做得到什麼'], rows: [
        ['L1', '介面設計', '照寫好的規格畫畫面，含空白、錯誤、沒權限的樣子'],
        ['L2', '功能分析', '訪談後分清問題和解法，畫出一個功能的流程和規則'],
        ['L3', '系統分析', '整理狀態、資料、權限，寫成可測試的需求，找出沒拍板的事'],
        ['L4', '跨系統分析', '理清和外部系統的往來：API 介接、失敗情境、改了會影響哪裡'],
        ['L5', '方案規劃', '比較幾個方案的代價和風險，建議先做哪一個'],
      ] } },
    ],
  },
];
