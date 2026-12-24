<script setup>
import {computed} from 'vue';
// 文字格式「主標|小字」；沒有 to 時是判斷圖（一個起點、多種結果），有 to 時是分工圖（分頭做再收回來）
const props=defineProps({label:{type:String,required:true},from:{type:String,required:true},items:{type:Array,required:true},to:{type:String,default:''},people:{type:Boolean,default:false},byYou:{type:Boolean,default:false},roomy:{type:Boolean,default:false}});
// roomy：分工圖的小字較長時加寬方塊，箭頭跟著縮短
const wide=props.roomy,W=wide?370:350,FROM=wide?99:94,X=wide?118:125,ITEM=wide?125:100,END=wide?108:94,BEND=wide?108:110,END_X=wide?261:255,BEND2=X+ITEM+(wide?9:15);
const GAP=64,H=52;
const height=computed(()=>props.items.length*GAP-12);
const box=(text,x,y,w,kind='')=>{const [main,sub]=text.split('|');return {main,sub,x,y,w,kind}};
const side=computed(()=>props.people?'person':'lead');
const mid=computed(()=>(height.value-H)/2+1);
const boxes=computed(()=>[box(props.from,1,mid.value,FROM,side.value),...props.items.map((t,i)=>box(t,X,i*GAP+1,props.to?ITEM:224)),...(props.to?[box(props.to,END_X,mid.value,END,props.byYou?'person':side.value)]:[])]);
const lines=computed(()=>props.items.flatMap((_,i)=>{const y=i*GAP+1+H/2,c=mid.value+H/2;return [`M${FROM+1} ${c}H${BEND}V${y}H${X-3}m-6 -4l6 4l-6 4`,...(props.to?[`M${X+ITEM} ${y}H${BEND2}V${c}H${END_X-3}m-6 -4l6 4l-6 4`]:[])]}));
</script>
<template><svg class="flow-map" :viewBox="`0 0 ${W} ${height+2}`" role="img" :aria-label="label"><path v-for="d in lines" :key="d" :d="d"/><g v-for="(b,i) in boxes" :key="i" :class="b.kind"><rect :x="b.x" :y="b.y" :width="b.w" :height="H"/><text :x="b.x+b.w/2" :y="b.y+(b.sub?22:31)">{{ b.main }}</text><text v-if="b.sub" class="sub" :x="b.x+b.w/2" :y="b.y+41">{{ b.sub }}</text></g></svg></template>
