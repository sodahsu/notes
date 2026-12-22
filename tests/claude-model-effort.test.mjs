import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFileSync } from './helpers.mjs';
const read=p=>readFileSync(p,'utf8');
test('Claude #83 advanced comparison remains in static chapter 2',()=>{
  const html=read('claude-guide.html');
  const start=html.indexOf('id="ch2"'), end=html.indexOf('id="ch3"');
  assert.ok(start>=0 && end>start);
  const chapter=html.slice(start,end);
  for(const id of ['claude-model-effort','claude-model-api','claude-effort-matrix','claude-effort-benchmarks','claude-dispatch-matrix']){
    assert.equal((html.match(new RegExp('id="'+id+'"','g'))||[]).length,1,id);
    assert.ok(chapter.includes('id="'+id+'"'),id);
  }
  for(const value of ['2026-12-22','Haiku 5.5','Sonnet 5.6','Opus 5.6','Opus 5.5','Fable 5.2','49.1%','45.3%','45.5%','52.5%','Adaptive Thinking','v2.1.284','--effort ultracode','Usage Credits','不是通用排名','不是絕對能力排名']) assert.ok(chapter.includes(value),value);
  for(const url of ['https://platform.claude.com/docs/en/models/overview','https://platform.claude.com/docs/en/build-with-claude/effort','https://code.claude.com/docs/en/model-config','https://www.anthropic.com/claude-fable-and-mythos-5-2','https://www.anthropic.com/claude-opus-5-5']) assert.ok(chapter.includes(url),url);
  assert.equal((html.match(/class="lab-accordion lesson"/g)||[]).length,16);
  assert.match(read('SPEC.md'),/HUB-20/);
  assert.match(read('README.md'),/claude-guide\.html#ch2/);
});
