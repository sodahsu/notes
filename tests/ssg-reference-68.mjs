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
await writeFile(file,after);
console.log('Applied only #68 approved CSS to archived reference; original dist preserved separately.');
