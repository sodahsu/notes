// 無 JavaScript 版的職務練習與測驗答案由 data.js 產生，與互動版共用同一份教材，不在 fallback.html 再抄一次。
import { ASSETS, CASES, FIRST_PROMPTS, QUIZ_ITEMS, ROLE_KEYS, ROLES } from './data.js';
import { caseSwapLine } from './case-swap.js';

const esc = text => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const prompt = text => `<div class="prompt"><pre>${esc(text)}</pre></div>`;
const download = (id, label) => {
  const { name, mime, b64 } = ASSETS[id];
  return `<a class="nojs-download" download="${name}" href="data:${mime};base64,${b64}">${esc(label ?? `下載 ${name}`)}</a>`;
};
const buttons = links => `<p class="data-buttons">${links.join(' ')}</p>`;

function caseSection(c) {
  const files = [...c.files.map(id => download(id)), download(c.zip, `下載完整練習資料夾（${ASSETS[c.zip].name}）`)];
  return `<details class="lab-accordion"><summary><span>${esc(`${c.stage}｜${c.title}｜${c.model}`)}</span></summary><div class="nojs-case">`
    + `<h4>一般對話提示詞</h4>${prompt(c.chat)}`
    + `<h4>交辦提示詞（舊版選 Cowork）</h4>${prompt(c.cowork)}<p class="case-swap">${esc(caseSwapLine(c))}</p>`
    + `<h4>人工核對</h4><ul>${c.checks.map(item => `<li>${esc(item)}</li>`).join('')}</ul>`
    + `<p><strong>參考答案：</strong>${esc(c.answer)}</p><p><strong>常見錯誤：</strong>${esc(c.errors)}</p>`
    + `<p class="small"><strong>資安限制：</strong>${esc(c.risk)}</p>${buttons(files)}</div></details>`;
}

function roleSection(key) {
  const role = ROLES[key];
  const { first, follow, verify, result } = FIRST_PROMPTS[key];
  return `<section class="nojs-role"><h3>${esc(`${role.name}職務練習（${role.en}）`)}</h3><p>${esc(role.intro)}</p>`
    + `<div class="callout warning"><strong>資安限制：</strong>${esc(role.risks)}</div>`
    + `<p class="small">可重複流程：${esc(role.skill)} → ${esc(role.schedule)}</p>`
    + `<h4>第一次提示詞</h4>${prompt(first)}<p>${esc(result)}</p><h4>修改追問提示詞</h4>${prompt(follow)}`
    + `<p><strong>人工核對要點：</strong>${esc(verify)}</p>`
    + role.caseKeys.map(id => caseSection(CASES[id])).join('')
    + buttons([download(`${key}-skill`, `下載${role.name} Skill（ZIP）`), download(`${key}-skill-tests`, '下載三組 Skill 測試資料（TXT）')])
    + '</section>';
}

const quizAnswers = () => QUIZ_ITEMS.map(q =>
  `<li><strong>${esc(`${q.num} ${q.question}`)}</strong><br>參考答案：${esc(`${q.options[q.answer]}（${q.feedback}）`)}</li>`).join('');

export const buildNoscript = template => template
  .replace('<!--roles-->', () => ROLE_KEYS.map(roleSection).join(''))
  .replace('<!--quiz-answers-->', quizAnswers);
