<script setup>
// 呼叫 feature-worktree-flow 之後會發生的事，畫成可以按的圖。全是演示，沒有接上 AI。
// 讀者代替主調度：測過的合併、沒過的退回去；沒測完和正在測整合分支時按了只回一句話
import { computed, onBeforeUnmount, ref } from 'vue';
import Person from './Person.vue';
import Robot from './Robot.vue';
// 例子和「拆一個後台給你看」同一個，reason 對應那裡的驗收句；每跑一次換一份沒過
const jobs = [{ name: '名單', reason: '電話沒有遮住' }, { name: '審核', reason: '兩個人同時審，沒擋下來' }, { name: '統計', reason: '數字和名單對不上' }];
const plates = { work: '在做', test: '在測', fail: '退回去', pass: '合併', merged: '收掉了' };
const spoken = { wait: '還沒開工', work: '在做', test: '在測', fail: '測試沒過，退回去', pass: '測過了，合併', merged: '已經合併，資料夾收掉了' };
const states = ref(jobs.map(() => 'wait')), checking = ref(-1), reply = ref(''), round = ref(0);
const done = computed(() => checking.value < 0 && states.value.every(state => state === 'merged'));
const message = computed(() => {
  const at = state => states.value.indexOf(state);
  if (reply.value) return reply.value;
  if (!round.value) return '';
  if (checking.value >= 0) return `${jobs[checking.value].name}合進去了，整合分支再測一次。`;
  if (done.value) return '三份都合好、測過了，資料夾也收掉了。';
  if (at('fail') >= 0) return `${jobs[at('fail')].name}沒過：${jobs[at('fail')].reason}。`;
  if (at('pass') >= 0) return `${jobs.filter((_, i) => states.value[i] === 'pass').map(job => job.name).join('、')}測過了，可以合併。`;
  return at('merged') >= 0 ? '其他的還在做。' : '你當主調度：測過的合併，沒過的退回去。';
});
let timers = [], replying;
const later = (ms, run) => { const timer = setTimeout(run, ms); timers.push(timer); return timer; };
const stop = () => { timers.forEach(clearTimeout); timers = []; };
function say(words) { clearTimeout(replying); reply.value = words; replying = later(1600, () => { reply.value = ''; }); }
function work(i, ms, result) {
  states.value[i] = 'work';
  later(ms, () => { states.value[i] = 'test'; });
  later(ms + 800, () => { states.value[i] = result; });
}
function call() {
  stop(); reply.value = ''; checking.value = -1;
  const failing = [1, 0, 2][round.value++ % 3];
  jobs.forEach((_, i) => work(i, 1200 + i * 450, i === failing ? 'fail' : 'pass'));
}
function press(i) {
  const state = states.value[i], { name } = jobs[i];
  if (state === 'fail') { say('退回去，只補沒過的地方。'); work(i, 900, 'pass'); return; }
  if (state === 'pass' && checking.value < 0) {
    reply.value = ''; states.value[i] = 'merged'; checking.value = i;
    later(1000, () => { checking.value = -1; });
    return;
  }
  say({ wait: '先按「呼叫」。', pass: '先等這一條測完，再合下一條。', merged: `${name}已經合併，資料夾收掉了。` }[state] ?? `${name}還沒測完，不能合併。`);
}
onBeforeUnmount(stop);
</script>
<template>
  <div class="play" role="group" aria-label="可以按的示意圖：呼叫 skill，三份工作各自測過才合併">
    <div class="play-bar">
      <!-- 一句一塊，折行只折在標點後面；放不下時句子自己還能再折 -->
      <p role="status"><span v-if="message"><span v-for="(part, i) in message.match(/[^，：。、]+[，：。、]*/g)" :key="i" class="inline-block">{{ part }}</span></span><span v-else><span class="inline-block">/feature-worktree-flow</span> <span class="inline-block">做報名後台（虛構）</span></span></p>
      <button type="button" :class="round ? 'bg-ink text-white' : 'bg-accent text-ink'" @click="call">{{ round ? '重來' : '呼叫' }}</button>
    </div>
    <div class="play-row">
      <button v-for="(job, i) in jobs" :key="job.name" type="button" class="play-folder" :data-state="states[i]" :aria-label="`${job.name}：${spoken[states[i]]}`" :aria-disabled="!['fail', 'pass'].includes(states[i])" @click="press(i)">
        <span class="play-tab">{{ job.name }}</span>
        <span class="play-body">
          <svg v-if="states[i] !== 'wait'" :key="round" viewBox="-44 -31 88 40" width="88" height="40" fill="#111" aria-hidden="true" class="play-pic">
            <g class="play-bot"><Robot :size="0.82" /></g>
            <path v-if="states[i] === 'pass'" d="M28 -5l6 6 11-13" fill="none" stroke="#111" stroke-width="3" />
            <path v-if="states[i] === 'fail'" d="M30 -12l13 13M43 -12l-13 13" stroke="#111" stroke-width="3" />
          </svg>
          <span class="play-plate"><i v-if="states[i] === 'test'" class="play-progress" style="--ms:800ms" />{{ plates[states[i]] }}<svg v-if="states[i] === 'pass'" viewBox="0 0 12 14" width="12" height="14" aria-hidden="true"><path d="M6 1v11M1.5 7.5l4.5 4.5 4.5-4.5" fill="none" stroke="#fff" stroke-width="2" /></svg></span>
        </span>
      </button>
    </div>
    <div class="play-main">
      <div class="play-title"><span>整合分支</span><span v-if="done" class="play-me"><svg viewBox="-20 -26 40 48" width="20" height="24" aria-hidden="true"><Person /></svg><span class="bg-accent px-2 text-ink">我看預覽</span></span></div>
      <ul class="play-row" role="list" aria-label="已經合進整合分支的">
        <li v-if="!states.includes('merged')" class="play-empty">測過的才放進來</li>
        <template v-for="(job, i) in jobs" :key="job.name">
          <li v-if="states[i] === 'merged'" class="play-chip" :style="{ gridColumn: i + 1 }" :data-checking="checking === i"><i v-if="checking === i" class="play-progress" style="--ms:1000ms" />{{ job.name }}<template v-if="checking === i"> 在測</template><svg v-else viewBox="0 0 18 14" width="18" height="14" role="img" aria-label="測過了"><path d="M2 7l5 5 9-10" fill="none" stroke="#fff" stroke-width="2.5" /></svg></li>
        </template>
      </ul>
    </div>
  </div>
</template>
