// 最後一次逐條核對的日期，沒有重新核對就不要改
export const updated = '2026-12-24';

// 五個步驟只寫在這裡：流程圖、段落標題、真實案例都讀它，編號和名稱才不會對不起來
export const steps = [
  { id: 'spec', name: '寫規格', tool: 'OpenSpec', mine: true, text: '大改先寫清楚，我同意才動工。' },
  { id: 'dispatch', name: '派工', tool: 'Orca orchestration', text: '主調度把工作拆開，一人一張派工單。' },
  { id: 'worktree', name: '同時做', tool: 'Git worktree', text: '一個代理人一個資料夾、一條分支。' },
  { id: 'check', name: '驗收、合併', tool: 'Git 分支', text: '主調度看改動、重跑測試，再合成一份。' },
  { id: 'launch', name: '上線', tool: '預覽網址', mine: true, text: '我看過預覽，點頭才換正式站。' },
];
