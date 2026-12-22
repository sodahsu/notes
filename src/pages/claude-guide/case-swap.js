import { ASSETS } from './data.js';

// 18 個引導案例的替換說明由案例資料產生，JS 版與無 JS 版共用同一句（HUB-27）。
export function caseSwapLine(c) {
  const parts = [`檔名 ${c.files.map(id => ASSETS[id].name).join('、')}`, `欄位 ${c.swapFields}`];
  if (c.swapDates) parts.push(`日期 ${c.swapDates}`);
  return `改用自己的資料時要換：${parts.join('；')}。只用公司核准的資料。`;
}
