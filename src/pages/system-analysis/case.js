// 虛構的「考試報名與資格審核」案例，全頁唯一的資料來源：
// 規則、狀態、權限、需求與測試都從這裡取，章節之間才不會互相矛盾。
// confirmed: false 代表還沒有人拍板，頁面必須標「待確認」，不得寫成規則。

export const roles = [
  { id: 'applicant', name: '報名者', wants: '送出報名，知道現在到哪一步' },
  { id: 'reviewer', name: '審核人員', wants: '看資料、決定通過或請人補件' },
  { id: 'manager', name: '考務主管', wants: '掌握進度，處理有爭議的案件' },
];

export const rules = [
  { id: 'R1', text: '報名期間內才能送出。', source: '虛構簡章第 2 條', confirmed: true },
  { id: 'R2', text: '沒有附學歷證明，不能送出。', source: '虛構簡章第 3 條', confirmed: true },
  { id: 'R3', text: '審核人員不能審自己的報名。', source: '考務主管訪談', confirmed: true },
  { id: 'R4', text: '要求補件時，必須寫明缺什麼。', source: '考務主管訪談', confirmed: true },
  { id: 'R5', text: '有審核結果之前，報名者可以取消。', source: '虛構簡章第 6 條', confirmed: true },
];

export const questions = [
  { id: 'Q1', text: '最多可以補件幾次？', owner: '考務主管' },
  { id: 'Q2', text: '逾期沒補件，是自動不通過，還是由人決定？', owner: '考務主管' },
  { id: 'Q3', text: '考務主管能不能改掉已經通過的結果？', owner: '考務主管' },
];

// 送出時的決策表：每一欄是一種情況，條件的組合不重疊、不遺漏
export const submitTable = {
  conditions: ['在報名期間內', '已附學歷證明'],
  cases: [
    { when: ['是', '是'], then: '可以送出', rule: 'R1、R2' },
    { when: ['是', '否'], then: '擋下，提示補附件', rule: 'R2' },
    { when: ['否', '不用看'], then: '擋下，說明報名已截止或尚未開始', rule: 'R1' },
  ],
};

export const states = ['草稿', '待審核', '待補件', '通過', '不通過', '已取消'];
export const finalStates = ['通過', '不通過', '已取消'];

export const transitions = [
  { from: '草稿', event: '送出', by: 'applicant', to: '待審核', guard: '符合 R1、R2' },
  { from: '待審核', event: '要求補件', by: 'reviewer', to: '待補件', guard: '寫明缺什麼（R4）；不是自己的報名（R3）' },
  { from: '待補件', event: '重新送出', by: 'applicant', to: '待審核', guard: '補上缺的資料；次數與期限待確認（Q1、Q2）；要不要在報名期間內也待確認（Q2）' },
  { from: '待審核', event: '核准', by: 'reviewer', to: '通過', guard: '不是自己的報名（R3）' },
  { from: '待審核', event: '不核准', by: 'reviewer', to: '不通過', guard: '不是自己的報名（R3）' },
  { from: '草稿', event: '取消', by: 'applicant', to: '已取消', guard: 'R5' },
  { from: '待審核', event: '取消', by: 'applicant', to: '已取消', guard: 'R5' },
  { from: '待補件', event: '取消', by: 'applicant', to: '已取消', guard: 'R5' },
];

export const illegal = [
  { from: '草稿', to: '通過', why: '沒有人審過' },
  { from: '不通過', to: '待審核', why: '已經有結果；要重來就另外報名' },
  { from: '通過', to: '已取消', why: '有結果之後不能取消（R5）' },
];

// 基數讀法：一位報名者可以有多筆報名，一筆報名只屬於一位報名者
export const relations = [
  { one: '報名者', many: '報名' },
  { one: '考試', many: '報名' },
  { one: '報名', many: '附件' },
  { one: '報名', many: '審核紀錄' },
];

export const dictionary = [
  { field: '姓名', entity: '報名者', meaning: '和證件相同的全名', from: '報名者填寫', sensitive: true },
  { field: '證件號碼', entity: '報名者', meaning: '用來確認是同一個人', from: '報名者填寫', sensitive: true },
  { field: '報名狀態', entity: '報名', meaning: '六種狀態之一', from: '系統依事件更新', sensitive: false },
  { field: '學歷證明', entity: '附件', meaning: '畢業證書的圖檔或 PDF', from: '報名者上傳', sensitive: true },
  { field: '補件說明', entity: '審核紀錄', meaning: '缺什麼、要怎麼補', from: '審核人員填寫', sensitive: false },
];

// scope 寫看得到哪些資料；deny 是一定要由後端擋下的操作
export const access = [
  { role: 'applicant', can: '填寫、送出、補件、取消', scope: '只有自己的報名', deny: '看別人的報名、改審核結果' },
  { role: 'reviewer', can: '看資料、要求補件、核准、不核准', scope: '分派給自己的報名', deny: '審自己的報名、看沒分派給自己的報名' },
  { role: 'manager', can: '看進度、重新分派', scope: '所有報名', deny: '改掉已通過的結果（Q3 待確認，確認前先擋）' },
];

// 每條需求都要指得出來源規則，也要有測試；測試涵蓋正常、例外、未授權
export const requirements = [
  {
    id: 'REQ-1', rules: ['R1', 'R2'], text: '系統只接受報名期間內、附了學歷證明的報名。',
    tests: [
      { id: 'T1', kind: '正常', given: '在報名期間內，已附學歷證明', when: '報名者按送出', then: '狀態變成待審核' },
      { id: 'T2', kind: '例外', given: '在報名期間內，沒有附學歷證明', when: '報名者按送出', then: '維持草稿，並提示缺學歷證明' },
      { id: 'T3', kind: '例外', given: '報名已截止', when: '報名者按送出', then: '維持草稿，並說明已截止' },
    ],
  },
  {
    id: 'REQ-2', rules: ['R3'], text: '系統拒絕審核人員審自己的報名。',
    tests: [
      { id: 'T4', kind: '未授權', given: '審核人員自己也報了名', when: '他直接呼叫核准', then: '後端拒絕，狀態維持待審核' },
    ],
  },
  {
    id: 'REQ-3', rules: ['R4'], text: '要求補件時，系統必須記下缺什麼。',
    tests: [
      { id: 'T5', kind: '正常', given: '待審核的報名，已寫明缺什麼', when: '審核人員要求補件', then: '狀態變成待補件，報名者看得到說明' },
      { id: 'T6', kind: '例外', given: '待審核的報名，沒寫缺什麼', when: '審核人員要求補件', then: '維持待審核，並提示要寫說明' },
    ],
  },
  {
    id: 'REQ-4', rules: ['R5'], text: '報名者可以取消還沒有結果的報名。',
    tests: [
      { id: 'T7', kind: '正常', given: '待審核的報名', when: '報名者取消', then: '狀態變成已取消' },
      { id: 'T8', kind: '例外', given: '已通過的報名', when: '報名者取消', then: '維持通過，並說明不能取消' },
    ],
  },
];
