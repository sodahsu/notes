<script setup>
// 12 種職能的小圖：左邊是手上的東西，右邊是 AI 交回來的東西
const roles = {
  pm: ['會議紀錄', 'talk', '里程碑', 'line'], po: ['需求與限制', 'list', '驗收條件', 'check'],
  sa: ['訪談紀錄', 'talk', '流程與狀態', 'flow'], ux: ['雛形畫面', 'screen', '問題清單', 'list'],
  frontdesign: ['雛形畫面', 'screen', '可操作元件', 'parts'], frontend: ['核准情境', 'check', '功能修改', 'diff'],
  backend: ['API 文件', 'doc', '契約差異', 'diff'], qa: ['核准規格', 'doc', '測試案例', 'check'],
  security: ['資料流', 'flow', '風險清單', 'shield'], devops: ['部署架構', 'server', '回復計畫', 'back'],
  support: ['使用者通報', 'talk', 'Issue 草稿', 'doc'], lead: ['各案需求', 'list', '優先順序', 'rank'],
};
const paths = {
  talk: 'M4 4h36v24H20l-9 9v-9H4zM22 36h24v18h-6v7l-7-7H22z',
  list: 'M6 4h40v54H6zM14 17h4M24 17h14M14 31h4M24 31h14M14 45h4M24 45h14',
  doc: 'M8 4h26l12 12v42H8zM16 26h22M16 36h22M16 46h14',
  screen: 'M2 10h48v42H2zM2 20h48M10 30h20M10 40h30',
  flow: 'M4 6h20v14H4zM28 6h20v14H28zM16 42h20v14H16zM24 13h4M38 20v12H26v10',
  check: 'M4 6h44v50H4zM12 19l4 4 7-8M28 19h12M12 39l4 4 7-8M28 39h12',
  diff: 'M4 6h20v50H4zM28 6h20v50H28zM8 18h12M14 36v12M8 42h12M32 18h12M32 42h12',
  line: 'M2 32h48M4 26h10v12H4zM21 26h10v12H21zM38 26h10v12H38zM43 26V8l-10 5 10 5',
  parts: 'M4 6h44v14H4zM4 26h20v28H4zM28 26h20v12H28zM28 44h20v10H28z',
  shield: 'M26 4l20 7v17c0 15-9 23-20 29C15 51 6 43 6 28V11zM26 18v18M26 42v5',
  server: 'M6 6h40v14H6zM6 24h40v14H6zM6 42h40v14H6zM13 13h6M13 31h6M13 49h6',
  back: 'M8 4h36v54H8zM34 26a11 11 0 1 1-13 3M18 20l3 10 10-3',
  rank: 'M4 46h12V58H4zM20 30h12v28H20zM36 8h12v50H36z',
};
defineProps({ id: { type: String, required: true } });
</script>
<template>
  <svg viewBox="0 0 160 90" aria-hidden="true" class="art" font-size="14" fill="#111">
    <g stroke="#111" stroke-width="2" fill="#f4f4f2"><path :d="paths[roles[id][1]]" transform="translate(14 2)" /><path :d="paths[roles[id][3]]" transform="translate(94 2)" /></g>
    <path d="M70 32h18M82 24l9 8-9 8" fill="none" stroke="#111" stroke-width="3" />
    <g text-anchor="middle"><text x="40" y="82">{{ roles[id][0] }}</text><text x="120" y="82">{{ roles[id][2] }}</text></g>
  </svg>
</template>
