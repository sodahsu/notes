<!-- 沒傳 class 的頁面手機上也要直排，授權說明才不會被擠成窄欄；.lab-footer 未分層，要加 ! -->
<template><footer class="lab-footer max-md:flex-col! max-md:gap-6! max-md:px-5! max-md:py-8!"><strong>learn.</strong><div><slot /><p>文字和圖採 <a class="inline-flex min-h-11 items-center underline" href="https://creativecommons.org/licenses/by/4.0/deed.zh-hant" rel="license">CC BY 4.0</a>，歡迎分享，請註明出處。</p></div></footer></template>
