<script setup>
// 進階功能卡上的小圖，一張一個用途。卡片是連結，圖對輔助科技隱藏
import Person from '../../workflow/Person.vue';
import Robot from '../../workflow/Robot.vue';
defineProps({ id: { type: String, required: true } });
</script>
<template>
  <svg viewBox="0 0 200 120" aria-hidden="true" font-size="15" fill="#111" text-anchor="middle" class="h-auto">
    <!-- 交辦：多份檔案進去，一份成果出來 -->
    <template v-if="id === 'ch8'">
      <g fill="#f4f4f2" stroke="#111" stroke-width="2"><path d="M20 8h32v42H20z" /><path d="M12 18h32v42H12z" /><path d="M4 28h32v42H4z" /></g>
      <path d="M56 46h16m-7-7l7 7-7 7M128 46h16m-7-7l7 7-7 7" fill="none" stroke="#111" stroke-width="2" />
      <Robot :x="100" :y="50" />
      <path d="M150 12h46v64h-46z" fill="#f4f4f2" stroke="#111" stroke-width="2" />
      <path d="M160 48l10 10 18-22" fill="none" stroke="#111" stroke-width="3" />
      <text x="30" y="108">很多檔案</text><text x="170" y="108">一份成果</text>
    </template>
    <!-- 專案：資料和規則放一起，每個對話都用得到 -->
    <template v-else-if="id === 'ch6'">
      <path d="M4 8h34v10h66v68H4z" fill="#f4f4f2" stroke="#111" stroke-width="2" />
      <path d="M14 30h34v46H14z" fill="#fff" stroke="#111" stroke-width="2" />
      <path d="M60 30h34v46H60z" />
      <path d="M21 42h20M21 54h20M21 66h12" stroke="#111" stroke-width="2" />
      <path d="M67 42h20M67 54h20M67 66h12" stroke="#fff" stroke-width="2" />
      <path d="M108 46h18m0 0l14-24m-14 24h14m-14 0l14 24" fill="none" stroke="#111" stroke-width="2" />
      <path d="M144 10h52v20h-42l-10 8zM144 40h52v20h-42l-10 8zM144 70h52v20h-42l-10 8z" />
      <text x="54" y="112">資料＋規則</text><text x="168" y="112">每次都帶</text>
    </template>
    <!-- Skill：步驟存起來，每次做出同一個樣子 -->
    <template v-else-if="id === 'ch10'">
      <path d="M4 6h62v78H4z" />
      <g fill="#fff"><text x="17" y="30">1</text><text x="17" y="52">2</text><text x="17" y="74">3</text></g>
      <path d="M28 25h28M28 47h28M28 69h28" stroke="#fff" stroke-width="2" />
      <path d="M74 45h18m-7-7l7 7-7 7" fill="none" stroke="#111" stroke-width="2" />
      <g v-for="x in [100, 134, 168]" :key="x">
        <path :d="`M${x} 14h28v62h-28z`" fill="#f4f4f2" stroke="#111" stroke-width="2" />
        <path :d="`M${x} 14h28v14h-28z`" />
        <path :d="`M${x + 6} 42h16M${x + 6} 54h16M${x + 6} 66h10`" stroke="#111" stroke-width="2" />
      </g>
      <text x="35" y="110">存好步驟</text><text x="148" y="110">格式都一樣</text>
    </template>
    <!-- 代理人：一個拆給三個，再檢查 -->
    <template v-else-if="id === 'ch11'">
      <Robot :x="28" :y="52" />
      <path d="M54 50L80 20M54 50h26M54 50l26 34" fill="none" stroke="#111" stroke-width="2" />
      <Robot :x="96" :y="22" :size="0.6" /><Robot :x="96" :y="55" :size="0.6" /><Robot :x="96" :y="88" :size="0.6" />
      <path d="M118 50h16m-7-7l7 7-7 7" fill="none" stroke="#111" stroke-width="2" />
      <circle cx="166" cy="44" r="23" fill="#f4f4f2" stroke="#111" stroke-width="3" />
      <path d="M182 61l15 17" stroke="#111" stroke-width="3" />
      <path d="M155 44l8 8 15-17" fill="none" stroke="#111" stroke-width="3" />
      <text x="40" y="114">分工</text><text x="166" y="114">審查</text>
    </template>
    <!-- 排程：時間到了產出草稿 -->
    <template v-else-if="id === 'ch12'">
      <path d="M4 14h96v72H4z" fill="#f4f4f2" stroke="#111" stroke-width="2" />
      <path d="M4 14h96v18H4z" />
      <path d="M24 6v14M80 6v14" stroke="#111" stroke-width="3" />
      <path d="M16 46h12v12H16zM34 46h12v12H34zM52 46h12v12H52zM70 66h12v12H70z" fill="#c4c4c1" />
      <path d="M70 46h12v12H70z" />
      <path d="M110 50h24m-8-8l8 8-8 8" fill="none" stroke="#111" stroke-width="2" />
      <path d="M144 14h48v72h-48z" fill="#f4f4f2" stroke="#111" stroke-width="2" stroke-dasharray="8 5" />
      <path d="M154 32h28M154 46h28M154 60h18" stroke="#111" stroke-width="2" />
      <text x="52" y="112">每週五</text><text x="168" y="112">出草稿</text>
    </template>
    <!-- 連接器：經核准的郵件和行事曆才接上 -->
    <template v-else-if="id === 'ch13'">
      <Robot :x="28" :y="52" />
      <path d="M52 50h30M104 50h14m0 0V26h14m-14 24v24h14" fill="none" stroke="#111" stroke-width="3" />
      <path d="M82 36h22v28H82z" /><path d="M104 42h8M104 58h8" stroke="#111" stroke-width="2" />
      <path d="M134 8h60v36h-60z" fill="#f4f4f2" stroke="#111" stroke-width="2" />
      <path d="M134 8l30 20 30-20" fill="none" stroke="#111" stroke-width="2" />
      <path d="M140 58h48v36h-48z" fill="#f4f4f2" stroke="#111" stroke-width="2" />
      <path d="M140 58h48v10h-48z" />
      <path d="M148 76h8v8h-8zM160 76h8v8h-8zM172 76h8v8h-8z" />
      <text x="66" y="114">核准才接</text><text x="160" y="114">郵件行事曆</text>
    </template>
    <!-- Code：做出小工具，由 IT 審查 -->
    <template v-else>
      <path d="M4 10h80v74H4z" />
      <path d="M32 34L18 48l14 14M56 34l14 14-14 14M49 30L39 66" fill="none" stroke="#fff" stroke-width="3" />
      <path d="M94 48h22m-8-8l8 8-8 8" fill="none" stroke="#111" stroke-width="2" />
      <path d="M126 4h70v90h-70z" fill="#ff4a1c" />
      <Person :x="161" :y="42" :size="1.3" color="#111" />
      <text x="161" y="88" font-weight="700">IT 審查</text>
      <text x="44" y="112">寫小工具</text>
    </template>
  </svg>
</template>
