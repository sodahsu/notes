import { ASSETS } from './data.js';
import { OFFICE_SAFETY_ASSET } from './office-safety-asset.js';

export function downloadAsset(assetId, notify) {
  try {
    const asset = assetId === 'office-safety' ? OFFICE_SAFETY_ASSET : ASSETS[assetId];
    if (!asset) throw new Error('Unknown asset');
    const raw = atob(asset.b64);
    const bytes = Uint8Array.from(raw, ch => ch.charCodeAt(0));
    const url = URL.createObjectURL(new Blob([bytes], { type: asset.mime }));
    const link = document.createElement('a');
    link.href = url;
    link.download = asset.name;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    notify(`已要求瀏覽器下載 ${asset.name}；請查看下載資料夾。`);
  } catch {
    notify('無法下載，請檢查瀏覽器下載權限後重試。');
  }
}

export async function copyPromptFromButton(button, notify) {
  const pre = button?.closest('.prompt')?.querySelector('pre');
  if (!pre) return;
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
  notify(ok ? '已複製提示詞' : '已選取文字，請手動複製');
}
