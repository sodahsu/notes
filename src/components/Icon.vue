<script setup>
// 圖示只用來代表旁邊文字說的那件事，不單獨承載資訊，所以對輔助科技隱藏
const paths={
 doc:'M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6',
 chat:'M4 5h16v11H10l-5 4v-4H4z',
 screen:'M3 5h18v12H3zM9 21h6M12 17v4M3 9h18',
 phone:'M7 3h10v18H7zM11 18h2',
 code:'M8 7l-5 5 5 5M16 7l5 5-5 5M14 4l-4 16',
 people:'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7M2 20c0-4 3-6 7-6s7 2 7 6M16 4.5a3.5 3.5 0 0 1 0 6M18 14.500c2.500.8 4 2.700 4 5.500',
 check:'M4 4h16v16H4zM8 12l3 3 5-6',
 lock:'M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4M12 15v2',
 key:'M8 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8M12 12h9M18 12v4M15 12v3',
 plug:'M9 3v5M15 3v5M6 8h12v4a6 6 0 0 1-12 0zM12 18v3',
 hidden:'M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12M4 20L20 4',
 stop:'M8 3h8l5 5v8l-5 5H8l-5-5V8zM12 7v6M12 16v1',
 folder:'M3 6h7l2 3h9v11H3z',
 clock:'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18M12 7v5l4 2',
 table:'M3 5h18v14H3zM3 10h18M9 5v14',
 search:'M10.500 17a6.500 6.500 0 1 0 0-13 6.500 6.500 0 0 0 0 13M15.500 15.500L21 21',
};
defineProps({name:{type:String,required:true}});
</script>
<template><svg class="lab-icon" viewBox="0 0 24 24" aria-hidden="true"><path :d="paths[name]"/></svg></template>
