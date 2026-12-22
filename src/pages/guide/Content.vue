<script setup>
import {onMounted,onUnmounted} from 'vue';
import PageHeader from '../../components/PageHeader.vue';import Container from '../../components/ui/Container.vue';import Hero from '../../components/ui/Hero.vue';
import S00 from './sections/00-hero.vue';import S01 from './sections/01-why.vue';import S02 from './sections/02-quickstart.vue';import S03 from './sections/03-journey.vue';import S04 from './sections/04-crossroles.vue';import S05 from './sections/05-planning.vue';import S06 from './sections/06-openspec.vue';import S07 from './sections/07-designer.vue';import S08 from './sections/08-frontend.vue';import S09 from './sections/09-mobile.vue';import S10 from './sections/10-teamwork.vue';import S11 from './sections/11-orchestration.vue';import S12 from './sections/12-safety.vue';import S13 from './sections/13-problems.vue';import S14 from './sections/14-watchdog.vue';import S15 from './sections/15-reference.vue';import S16 from './sections/16-closing.vue';
// 教材內文的元素是逐段手寫的長文，樣式寫在 <main> 一次，不在每個元素重複。
const content = [
  'wrap-anywhere text-body text-ink [body:has(&)]:bg-bg',
  // ui/Hero 沒有開放標題與按鈕文字的樣式
  '[&_h1]:max-w-[8em] [&_h1]:text-[length:clamp(2.125rem,10.5vw,2.75rem)] md:[&_h1]:text-[length:clamp(2.5rem,5vw,4rem)]',
  '[&_.lab-arrow+span]:text-balance max-[380px]:[&_.lab-arrow+span]:max-w-[4.5em]',
  '[:where(&_.section_a)]:underline [:where(&_.section_a)]:underline-offset-4',
  'subhead:mb-2 subhead:font-bold',
  '[&_summary]:text-balance',
  '[:where(&_.detail-body>*+*)]:mt-4 body-ul:list-disc body-ul:pl-6 body-ol:list-decimal body-ol:pl-6 [&_.detail-body_li+li:not(.node)]:mt-1',
  'figure-img:w-full figure-img:border figure-img:border-ink [&_figcaption]:mt-2 [&_figcaption]:text-note',
];
let media, sync;
function reveal(id){let target;try{target=document.getElementById(decodeURIComponent(id))}catch{target=null}if(target?.id==='chapter-toc')target=target.querySelector('details');for(let detail=target?.closest('details');detail;detail=detail.parentElement?.closest('details'))detail.open=true}
function updateNav(){reveal(location.hash.slice(1));document.querySelectorAll('.chapter-toc a').forEach(a=>{if(location.hash&&a.getAttribute('href')===location.hash)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})}
function jump(e){const a=e.target.closest('.role-jump[href^="#"],.chapter-back a');if(a)reveal(a.getAttribute('href').slice(1))}
onMounted(()=>{media=matchMedia('(min-width:768px)');sync=()=>{const d=document.querySelector('.chapter-toc details');if(d)d.open=media.matches};sync();media.addEventListener('change',sync);window.addEventListener('hashchange',updateNav);document.addEventListener('click',jump);updateNav()});
onUnmounted(()=>{media?.removeEventListener('change',sync);window.removeEventListener('hashchange',updateNav);document.removeEventListener('click',jump)});
</script>
<template>
  <PageHeader title="Orca × OpenSpec 完整手冊" subtitle="依工作情境查步驟、技術細節與提示詞" href="guide.html" :links="[{href:'./',label:'Orca 入門頁'},{href:'#quickstart',label:'第一次開始'},{href:'#problems',label:'遇到問題'},{href:'#reference',label:'速查'}]"/>
  <main class="wrap" :class="content">
    <Hero art="guide" href="#quickstart" cta="從第一個任務開始">
      <template #title>從一件<wbr>你想完成的<wbr>工作開始</template>
      <template #subtitle><span class="break-keep">給 PM、設計師、工程師與主管的<wbr> <span class="whitespace-nowrap">Orca × OpenSpec</span> 使用手冊。</span></template>
      <b>先說清楚：</b>Orca 讓多個 AI 助手分頭做事，再由你檢查。它不是 AI 模型，也不是專案管理工具。
    </Hero>
    <Container><S00/></Container>
    <S01/><S02/><S03/><S04/><S05/><S06/><S07/><S08/><S09/><S10/><S11/><S12/><S13/><S14/><S15/><S16/>
  </main>
</template>
