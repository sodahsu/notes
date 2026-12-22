<script setup>
import {ref,computed,onMounted,nextTick} from 'vue';
import Btn from './Btn.vue';
import cases from './tutorials.json';
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const noscriptHtml=cases.map(c=>`<section><h4>${esc(c.label)}</h4><p>${esc(c.summary)}</p><p>${esc(c.swap)}</p>${c.steps.map(s=>`<article><h5>${esc(s.title)}</h5><p>${esc(s.input)}</p><p>${esc(s.action)}</p><pre>${esc(s.prompt)}</pre><p>${esc(s.output)}</p><p>${esc(s.review)}</p></article>`).join('')}</section>`).join('');
const active=ref(0), index=ref(0), status=ref(''), field=ref(null);
const item=computed(()=>cases[active.value]); const step=computed(()=>item.value.steps[index.value]);
function select(i,focus=false){active.value=i;index.value=0;status.value='';if(focus)nextTick(()=>document.getElementById(cases[i].id)?.focus())}
function keys(e,i){if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return;e.preventDefault();select(e.key==='Home'?0:e.key==='End'?cases.length-1:(i+(e.key==='ArrowRight'?1:-1)+cases.length)%cases.length,true)}
// 只在使用者換步時定位；首次載入與 ?case= 深層連結維持原行為
async function go(delta,event){
 const pressed=event.currentTarget, hadFocus=document.activeElement===pressed;
 index.value+=delta;status.value='';
 await nextTick();
 const title=document.getElementById('tutorialStepTitle');
 // 按鈕到頭尾會停用，停用後焦點會掉到 body，改交給步驟標題
 if(hadFocus&&pressed.disabled)title.focus({preventScroll:true});
 const {top,bottom}=title.getBoundingClientRect();
 if(top<0||bottom>window.innerHeight)title.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
}
async function copy(){let text=step.value.prompt, a=active.value, i=index.value;try{if(!navigator.clipboard?.writeText)throw Error();await navigator.clipboard.writeText(text);if(a===active.value&&i===index.value)status.value='已複製本步 Prompt。'}catch{if(a===active.value&&i===index.value){field.value.focus();field.value.select();status.value='無法自動複製；已選取 Prompt，請手動複製。'}}}
onMounted(()=>{const requested=new URLSearchParams(location.search).get('case');const i=cases.findIndex(c=>c.id===requested);if(i>=0)select(i)});
</script>
<template>
<div id="tutorialLab" class="tutorial-lab [:where(&>*+*)]:mt-5" aria-label="跟著操作的 Orca 教學">
<div class="tutorial-heading"><div><p class="eyebrow text-note font-bold text-accent-ink">互動實作教學</p><h3 class="text-lead">選一個情境，照著步驟操作</h3></div><p>這是可跟著做的<strong>教學模擬</strong>：不會連線 Orca、不會執行 Agent 或自行核准。你可以自由切換步驟，並用文字與參考成果核對。</p></div>
<div class="tutorial-tabs flex flex-wrap items-center gap-3" role="tablist" aria-label="選擇教學案例"><button v-for="(c,i) in cases" :key="c.id" :id="c.id" class="tutorial-tab inline-flex min-h-11 cursor-pointer items-center border border-ink px-4 py-2 font-semibold aria-selected:bg-ink aria-selected:text-white" role="tab" type="button" aria-controls="tutorialPanel" :aria-selected="i===active" :tabindex="i===active?0:-1" :data-tutorial="c.id" @click="select(i)" @keydown="keys($event,i)">{{ ['PM／SA · 需求','UX／Design · 畫面','Engineering · 多 Agent'][i] }}</button></div>
<div id="tutorialPanel" class="tutorial-panel border border-ink bg-surface p-4 md:p-6 [:where(&>*+*)]:mt-4" role="tabpanel" tabindex="0" :aria-labelledby="item.id"><p id="tutorialCaseLabel" class="tutorial-case-label font-bold">{{item.label}}</p><p id="tutorialSummary" class="tutorial-summary">{{item.summary}}</p><div class="tutorial-step-position border-t border-ink pt-4"><span id="tutorialStepIndex" class="badge inline-block border border-ink px-2 text-note font-semibold" aria-live="polite">步驟 {{ index+1 }} / {{ item.steps.length }}</span></div><h4 id="tutorialStepTitle" class="tutorial-step-title scroll-mt-16 text-card" tabindex="-1">{{step.title}}</h4><div class="tutorial-fields grid gap-6 md:grid-cols-2"><div class="tutorial-field border-t border-line-soft pt-3"><div class="label mb-1 text-note font-bold text-ink-2">輸入／前置條件</div><p id="tutorialInput">{{step.input}}</p></div><div class="tutorial-field border-t border-line-soft pt-3"><div class="label mb-1 text-note font-bold text-ink-2">在 Orca／Agent 中做什麼</div><p id="tutorialAction">{{step.action}}</p></div><div class="tutorial-field border-t border-line-soft pt-3"><div class="label mb-1 text-note font-bold text-ink-2">預期輸出</div><p id="tutorialOutput">{{step.output}}</p></div><div class="tutorial-field tutorial-review border-t-2 border-ink pt-3"><div class="label mb-1 text-note font-bold text-ink-2">人工檢查點（不可自動核准）</div><p id="tutorialReview">{{step.review}}</p></div></div><div class="tutorial-prompt"><p id="tutorialSwap" class="tutorial-swap">{{item.swap}}</p><label for="tutorialPrompt" class="label mb-1 text-note font-bold text-ink-2">這一步可交給 AI 的 Prompt（可選取、手動複製）</label><textarea id="tutorialPrompt" ref="field" rows="6" readonly spellcheck="false" :value="step.prompt"></textarea><div class="tutorial-copy-line flex flex-wrap items-center gap-3"><Btn id="tutorialCopy" type="button" @click="copy">複製本步 Prompt</Btn><span id="tutorialCopyStatus" role="status" aria-live="polite">{{status}}</span></div></div><div class="tutorial-controls flex flex-wrap items-center gap-3"><Btn id="tutorialPrev" type="button" :disabled="index===0" @click="go(-1,$event)">← 上一步</Btn><Btn id="tutorialNext" type="button" :disabled="index===item.steps.length-1" @click="go(1,$event)" primary>下一步 →</Btn></div><p class="note">僅使用虛構示範資料；不要貼入政府客戶個資、正式 Token 或機敏檔案。此頁不會連線或執行 Orca，請依每步的人工檢查點核對成果。</p></div>
<noscript v-html="noscriptHtml"></noscript>
</div>
</template>
