// 完整教材搜尋（HUB-28）。同義詞只供比對，不顯示在頁面上；要補常見問法只改這份表。
export const CHAPTER_SYNONYMS = {
  ch1: ['安裝', '下載', '登入不了', '中文介面', '改成中文'],
  ch2: ['選模型', '哪個模型', '模型差別', '推理程度', 'Effort'],
  ch3: ['額度用完', '額度不足', '用量', '配額', '限額', '超過上限'],
  ch4: ['提示詞', 'prompt', '怎麼下指令', '怎麼問'],
  ch5: ['上傳失敗', '附件上傳失敗', '讀不到檔案', '檔案打不開', '傳不上去', '個資'],
  ch6: ['Projects', '專案', '範本', '固定指示'],
  ch7: ['文件比對', '版本比對', 'Excel', 'CSV', '查證'],
  ch8: ['Cowork', 'Chat', '交辦', '委派', '資料夾'],
  ch9: ['Claude Code', '寫程式', '小工具'],
  ch10: ['Skill', '技能'],
  ch11: ['Agent', '代理人', '分工'],
  ch12: ['排程', '定時', '自動執行'],
  ch13: ['MCP', '連接器', '串接'],
  ch14: ['資安', '個資', '外洩', '提示詞注入', '誤傳'],
  ch15: ['工作流程', 'SOP'],
  ch16: ['官方文件', '速查'],
};

// 無結果時建議改搜的詞，每個都要能找到章節。
export const SUGGESTED_TERMS = ['額度', '附件', 'Projects', 'Skill', 'MCP', '排程'];

export const searchTerms = query => query.toLocaleLowerCase().split(/\s+/).filter(Boolean);

export const includesAll = (text, terms) => terms.every(term => text.includes(term));

export function matchesChapter(text, id, terms) {
  const synonyms = (CHAPTER_SYNONYMS[id] || []).map(word => word.toLocaleLowerCase());
  return terms.every(term => text.includes(term) || synonyms.some(word => word.includes(term)));
}

// 回傳章節可比對的全文與各 h3 小節；每章重複插入的職務練習與「回章節索引」不算內容。
export function readChapter(lesson) {
  let text = '';
  const sections = [];
  const walker = document.createTreeWalker(lesson, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, node =>
    node.nodeType === Node.ELEMENT_NODE && node.matches('.role-context, .chapter-back')
      ? NodeFilter.FILTER_REJECT
      : NodeFilter.FILTER_ACCEPT);
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    if (node.nodeType === Node.ELEMENT_NODE) {
      if (node.tagName === 'H3') sections.push({ id: node.id, title: node.textContent.trim(), text: '' });
      continue;
    }
    const value = node.nodeValue.toLocaleLowerCase();
    text += value;
    if (sections.length) sections.at(-1).text += value;
  }
  return { text, sections };
}
