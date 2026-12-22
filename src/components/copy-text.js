// 複製 <pre> 內的全文：Clipboard API 失敗時退回 execCommand，兩者都失敗就選取全文讓使用者手動複製。
export async function copyPre(pre, button) {
  const text = pre.textContent ?? '';
  let ok = false;
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      ok = true;
    }
  } catch {
    ok = false;
  }
  if (!ok) {
    const area = document.createElement('textarea');
    area.value = text;
    area.style.position = 'fixed';
    area.style.left = '-10000px';
    document.body.append(area);
    area.select();
    try {
      ok = Boolean(document.execCommand('copy'));
    } catch {
      ok = false;
    }
    area.remove();
    button.focus();
  }
  if (!ok) {
    const sel = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(pre);
    sel.removeAllRanges();
    sel.addRange(range);
  }
  return ok;
}
