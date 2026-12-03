export function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function formatNumberId(num) {
  return new Intl.NumberFormat('id-ID').format(num);
}

export function formatIdr(num) {
  return 'Rp ' + formatNumberId(num);
}

export function retriggerAnimation(el) {
  if (!el) return;
  el.classList.remove('animate-panel-in');
  void el.offsetWidth;
  el.classList.add('animate-panel-in');
}
