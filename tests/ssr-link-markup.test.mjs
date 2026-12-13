import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readTaskCards, stripSlotBoundaries } from './ssr-link-markup.mjs';
test('slot markers and attribute order do not change task-card semantics',()=>{
  const native='<a class="task-card" href="guide.html#designer"><strong>改畫面</strong><span>檢查結果</span></a>';
  const component='<a href="guide.html#designer" class="task-card"><!--[--><strong>改畫面</strong><span>檢查結果</span><!--]--></a>';
  const expected=[{href:'guide.html#designer',label:'改畫面',situation:'檢查結果'}];
  assert.deepEqual(readTaskCards(native),expected);
  assert.deepEqual(readTaskCards(component),expected);
  assert.notDeepEqual(readTaskCards(component.replace('guide.html#designer','guide.html#wrong')),expected);
  assert.notDeepEqual(readTaskCards(component.replace('檢查結果','遺失內容')),expected);
  assert.deepEqual(readTaskCards(component.replace('class="task-card"','class="other"')),[]);
  assert.equal(stripSlotBoundaries('<!--[--><strong>text</strong><!--]--><!-- authored -->'),'<strong>text</strong><!-- authored -->');
});
