import { WORKSPACE_PRESETS } from '../data/workspace-data.js';
import { escapeHtml } from '../utils/dom.js';

export function initHero() {
  const circumference = 2 * Math.PI * 40;
  const heroNotifBtn = document.getElementById('hero-notif-btn');
  const heroNotifPopover = document.getElementById('hero-notif-popover');
  const heroNotifClose = document.getElementById('hero-notif-close');

  function setHeroNotif(open) {
    if (!heroNotifPopover || !heroNotifBtn) return;
    heroNotifPopover.classList.toggle('hidden', !open);
    heroNotifBtn.setAttribute('aria-expanded', String(open));
  }

  if (heroNotifBtn) {
    heroNotifBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isHidden = heroNotifPopover.classList.contains('hidden');
      setHeroNotif(isHidden);
    });
  }

  if (heroNotifClose) {
    heroNotifClose.addEventListener('click', () => {
      setHeroNotif(false);
    });
  }

  document.addEventListener('click', (e) => {
    if (
      heroNotifPopover &&
      !heroNotifPopover.classList.contains('hidden') &&
      !heroNotifPopover.contains(e.target) &&
      e.target !== heroNotifBtn
    ) {
      setHeroNotif(false);
    }
  });

  document.querySelectorAll('[data-hero-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-hero-preset');
      const preset = WORKSPACE_PRESETS[id];
      if (!preset) return;

      document.querySelectorAll('[data-hero-preset]').forEach((b) => {
        const active = b.getAttribute('data-hero-preset') === id;
        b.setAttribute('aria-selected', String(active));
        b.setAttribute('tabindex', active ? '0' : '-1');
        b.className =
          'min-h-8 cursor-pointer rounded-full px-3.5 py-1.5 text-[11px] font-semibold transition-all ' +
          (active ? 'bg-[#006B38] text-white shadow-xs' : 'text-[#3B5347] hover:text-[#006B38]');
      });

      const panel = document.getElementById('hero-workspace-panel');
      if (panel) panel.setAttribute('aria-labelledby', `hero-workspace-tab-${id}`);

      const setText = (elId, text) => {
        const el = document.getElementById(elId);
        if (el) el.textContent = text;
      };

      setText('hero-org-sidebar', preset.orgName);
      setText('hero-greeting-name', `Halo, ${preset.orgName}!`);
      setText('hero-banner-balances', `${preset.recordedBalances} saldo tercatat`);
      setText('hero-banner-locations', `${preset.activeLocations} lokasi aktif`);
      setText('hero-kpi-items', String(preset.itemTypes));
      setText('hero-kpi-locations', String(preset.activeLocations));
      setText('hero-kpi-balances', String(preset.recordedBalances));
      setText('hero-kpi-attention', String(preset.needsAttention));
      setText('hero-donut-attention', String(preset.needsAttention));
      setText('hero-donut-monitored', String(preset.monitoredCount));
      setText('hero-donut-percent', `${preset.safePercent}%`);
      setText('hero-flow-in', `+${preset.stockIn} masuk`);
      setText('hero-flow-out', `-${preset.stockOut} keluar`);
      setText('hero-flow-net', `Net +${preset.netChange}`);
      setText('hero-alert-title', preset.alertTitle);
      setText('hero-alert-detail', preset.alertDetail);

      const ring = document.getElementById('hero-donut-ring');
      if (ring) {
        const offset = circumference - (preset.safePercent / 100) * circumference;
        ring.setAttribute('stroke-dashoffset', String(offset));
      }

      const listEl = document.getElementById('hero-recent-items');
      if (listEl) {
        listEl.innerHTML = preset.recentItems
          .map((item) => {
            const isLow = item.status === 'rendah';
            const badgeClass = isLow
              ? 'bg-[#FEF3D9] text-[#804B00]'
              : 'bg-[#E6F6EC] text-[#006B38]';
            const badgeText = isLow ? 'Batas min.' : 'Aman';
            return (
              '<div class="flex items-center justify-between gap-2 py-2 text-xs first:pt-0 last:pb-0">' +
              '<div class="min-w-0">' +
              '<p class="truncate font-semibold text-[#13291F]">' + escapeHtml(item.name) + '</p>' +
              '<p class="font-mono text-[10px] text-[#455F52]">' + escapeHtml(`${item.code} · ${item.location}`) + '</p>' +
              '</div>' +
              '<div class="flex shrink-0 items-center gap-2">' +
              `<span class="rounded-full px-2 py-0.5 text-[10px] font-semibold ${badgeClass}">${badgeText}</span>` +
              '<span class="font-mono text-xs font-bold text-[#0D1F17]">' + escapeHtml(`${item.qty} ${item.unit}`) + '</span>' +
              '</div>' +
              '</div>'
            );
          })
          .join('');
      }
    });
  });
}
