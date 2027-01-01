<template>
  <svg viewBox="0 0 320 180" role="img" aria-label="示意圖：使用者經過畫面到後端。畫面把按鈕藏起來只是看不到；使用者可以繞過畫面直接呼叫後端，所以後端要檢查身分和資料範圍，在這裡真正擋下。" class="mx-auto block h-auto w-full max-w-80" font-size="15" fill="#111" text-anchor="middle">
    <path d="M2 74h80v48H2zM116 74h84v48h-84z" fill="#f4f4f2" stroke="#111" stroke-width="2" />
    <path d="M236 74h82v48h-82z" fill="#fff" stroke="#111" stroke-width="3" />
    <path d="M82 98H116m-6 -4l6 4l-6 4M200 98H236m-6 -4l6 4l-6 4" fill="none" stroke="#111" stroke-width="2" />
    <path d="M42 74V32H277V74m-4 -6l4 6l4 -6" fill="none" stroke="#111" stroke-width="2" stroke-dasharray="6 5" />
    <text x="160" y="22">直接呼叫，繞過畫面</text>
    <text x="42" y="103">使用者</text><text x="158" y="103">畫面</text><text x="277" y="103" font-weight="700">後端</text>
    <text x="158" y="146">藏按鈕</text><text x="158" y="166">只是看不到</text>
    <text x="277" y="146">檢查身分</text><text x="277" y="166">真的擋下</text>
  </svg>
</template>
