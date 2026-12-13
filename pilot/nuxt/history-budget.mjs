// WebKit rejects >100 History API writes in 10 seconds. Vue Router may
// write twice per push (replace old position, push new entry). Reserve headroom
// for initial hydration and scroll/history writes. Normal navigation has no wait.
export function createHistoryBudget({limit=35,windowMs=10500,now=()=>performance.now(),sleep=ms=>new Promise(r=>setTimeout(r,ms))}={}) {
  const accepted=[];
  let generation=0;
  return async function reserve(){
    const id=++generation;
    for(;;){
      const t=now();
      while(accepted.length&&t-accepted[0]>=windowMs)accepted.shift();
      if(id!==generation)return false;
      if(accepted.length<limit){accepted.push(t);return true}
      await sleep(Math.max(1,windowMs-(t-accepted[0])));
    }
  };
}
