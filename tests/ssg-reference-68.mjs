// Apply only the reviewed #68 change to the archived immutable Vite source.
import {readFile,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
const reference=process.argv[2];
if(!reference)throw Error('Missing reference archive directory');
const file=resolve(reference,'src/pages/index/page.css');
const before=await readFile(file,'utf8');
const marker='.index-page .mission-tab{min-width:0;';
if(before.split(marker).length!==2||before.includes('grid-template-rows:subgrid'))throw Error('Unexpected original CSS');
const after=before.replace(marker,'.index-page .mission-tab{display:flex;flex-direction:column;align-items:flex-start;justify-content:flex-start;min-width:0;')+"\n/* Keep all three text rows aligned, including wrapped titles, on wide screens. */\n@supports (grid-template-rows:subgrid){\n @media(min-width:768px){\n  .index-page .missions{row-gap:0}\n  .index-page .mission-tab{display:grid;grid-row:span 3;grid-template-rows:subgrid;align-items:start}\n }\n}\n";
await writeFile(file,after+"\n/* #72: compact, centered reading area for this interactive section only. */\n.index-page .index-journey{inline-size:100%;max-inline-size:1040px;min-inline-size:0;margin-inline:auto;grid-template-columns:minmax(0,1fr)}\n.index-page .index-journey>*{grid-column:1/-1;min-inline-size:0;max-inline-size:100%}\n.index-page .index-journey>.lab-section-meta{grid-column:1/-1;grid-row:auto;flex-wrap:wrap;gap:8px 16px;margin-bottom:12px}\n.index-page .index-journey>.lab-section-title{grid-column:1/-1;grid-row:auto}\n.index-page .index-journey .section-desc{grid-column:1/-1}\n.index-page .index-journey :is(.mission-tab,.try-panel,.example,.panel-head h3,.panel-actions>*,.prompt-actions>* ){min-inline-size:0;max-inline-size:100%;overflow-wrap:anywhere}\n.index-page .index-journey .demo-tag{white-space:normal;flex-shrink:0;max-inline-size:100%}\n.index-page .index-journey .panel-head,.index-page .index-journey .prompt-actions{flex-wrap:wrap}\n.index-page .index-journey .before-after{grid-template-columns:repeat(2,minmax(0,1fr))}\n@media(max-width:767px){.index-page .index-journey .before-after{grid-template-columns:minmax(0,1fr)}}\n");
console.log('Applied only #68 and #72 approved CSS to archived reference; original dist preserved separately.');
