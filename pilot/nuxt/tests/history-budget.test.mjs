import test from 'node:test';
import assert from 'node:assert/strict';
import {createHistoryBudget} from '../history-budget.mjs';
test('normal routing never sleeps and burst allowance is bounded',async()=>{
  let t=0;const sleeps=[];
  const reserve=createHistoryBudget({now:()=>t,sleep:async ms=>{sleeps.push(ms);t+=ms}});
  for(let i=0;i<35;i++)assert.equal(await reserve(),true);
  assert.deepEqual(sleeps,[]);
  assert.equal(await reserve(),true);
  assert.deepEqual(sleeps,[10500]);
});
test('rolling window admits requests as old reservations expire',async()=>{
  let t=0;const sleeps=[];
  const reserve=createHistoryBudget({limit:2,windowMs:100,now:()=>t,sleep:async ms=>{sleeps.push(ms);t+=ms}});
  assert.equal(await reserve(),true);t=30;assert.equal(await reserve(),true);
  t=60;assert.equal(await reserve(),true);assert.deepEqual(sleeps,[40]);
  t=101;assert.equal(await reserve(),true);assert.deepEqual(sleeps,[40,29]);
});
test('latest navigation wins when multiple intents wait for capacity',async()=>{
  let t=0;const pending=[];
  const reserve=createHistoryBudget({limit:1,windowMs:100,now:()=>t,sleep:ms=>new Promise(resolve=>pending.push({ms,resolve}))});
  assert.equal(await reserve(),true);
  const a=reserve(),b=reserve(),c=reserve();
  assert.equal(pending.length,3);assert.ok(pending.every(x=>x.ms===100));
  t=100;for(const p of pending)p.resolve();
  assert.deepEqual(await Promise.all([a,b,c]),[false,false,true]);
});
