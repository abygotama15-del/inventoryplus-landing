import { FEATURE_TABS, ROLES_DATA, ASSETS_DATA } from '../data/features-data.js';
import { escapeHtml, formatIdr, retriggerAnimation } from '../utils/dom.js';

const CHECK_SVG =
  '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-3 w-3" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>';

export function initFeatures() {
  /* 1. Main 5 Module Tabs */
  document.querySelectorAll('[data-feature-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-feature-tab');
      const meta = FEATURE_TABS[key];
      if (!meta) return;

      document.querySelectorAll('[data-feature-tab]').forEach((b) => {
        const active = b.getAttribute('data-feature-tab') === key;
        b.setAttribute('aria-selected', String(active));
        b.setAttribute('tabindex', active ? '0' : '-1');
        b.className =
          'inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition-all ' +
          (active
            ? 'border-[#006B38] bg-[#006B38] text-white shadow-[0_10px_24px_-12px_rgba(0,107,56,0.7)]'
            : 'border-[#D3E1D9] bg-white text-[#2F483C] hover:border-[#9EC4AE] hover:text-[#006B38]');
      });

      const panel = document.getElementById('feature-panel');
      if (panel) panel.setAttribute('aria-labelledby', `feature-tab-${key}`);

      const eyebrowEl = document.getElementById('feature-eyebrow');
      const titleEl = document.getElementById('feature-title');
      const descEl = document.getElementById('feature-description');
      const bulletsEl = document.getElementById('feature-bullets');
      const tagsEl = document.getElementById('feature-tags');

      if (eyebrowEl) eyebrowEl.textContent = meta.eyebrow;
      if (titleEl) titleEl.textContent = meta.title;
      if (descEl) descEl.textContent = meta.description;

      if (bulletsEl) {
        bulletsEl.innerHTML = meta.bullets
          .map(
            (b) =>
              '<li class="flex items-start gap-2.5 text-sm text-[#1E362B]">' +
              `<span class="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#006B38] text-white">${CHECK_SVG}</span>` +
              `<span>${escapeHtml(b)}</span>` +
              '</li>'
          )
          .join('');
      }

      if (tagsEl) {
        tagsEl.innerHTML = meta.tags
          .map(
            (t) =>
              `<span class="rounded-lg border border-[#D2E2D8] bg-white px-2.5 py-1 text-xs font-medium text-[#354F42]">${escapeHtml(t)}</span>`
          )
          .join('');
      }

      document.querySelectorAll('[data-sim-panel]').forEach((sim) => {
        sim.classList.toggle('hidden', sim.getAttribute('data-sim-panel') !== key);
      });

      retriggerAnimation(document.getElementById('feature-panel-grid'));
    });
  });

  /* 2. Inventaris Simulation Controls */
  let invScanned = false;
  const invScanBtn = document.getElementById('inv-scan-btn');
  const invScanLabel = document.getElementById('inv-scan-label');
  const invRowMb01 = document.getElementById('inv-row-mb01');

  if (invScanBtn) {
    invScanBtn.addEventListener('click', () => {
      invScanned = !invScanned;
      invScanBtn.setAttribute('aria-pressed', String(invScanned));
      invScanBtn.className =
        'inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold transition-all ' +
        (invScanned
          ? 'border-[#006B38] bg-[#E8F6EC] text-[#006B38]'
          : 'border-[#CFE0D6] bg-white text-[#1E372B] hover:border-[#006B38]');
      if (invScanLabel) invScanLabel.textContent = invScanned ? 'MB-01 Terpindai' : 'Scan barcode';
      if (invRowMb01) {
        invRowMb01.classList.toggle('bg-[#E9F7EE]', invScanned);
        invRowMb01.classList.toggle('bg-white', !invScanned);
      }
    });
  }

  document.querySelectorAll('[data-inv-view]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const view = btn.getAttribute('data-inv-view');
      document.querySelectorAll('[data-inv-view]').forEach((b) => {
        const active = b.getAttribute('data-inv-view') === view;
        b.setAttribute('aria-pressed', String(active));
        b.className =
          'min-h-8 cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ' +
          (active ? 'bg-[#006B38] text-white' : 'text-[#3B5347]');
      });
      const invTitle = document.getElementById('inv-title');
      const saldoView = document.getElementById('inv-view-saldo');
      const opnameView = document.getElementById('inv-view-opname');
      if (invTitle) invTitle.textContent = view === 'saldo' ? 'Saldo stok' : 'Stock opname';
      if (saldoView) saldoView.classList.toggle('hidden', view !== 'saldo');
      if (opnameView) opnameView.classList.toggle('hidden', view !== 'opname');
    });
  });

  /* 3. Pembelian Simulation Controls */
  document.querySelectorAll('[data-pembelian-mode]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const mode = btn.getAttribute('data-pembelian-mode');
      document.querySelectorAll('[data-pembelian-mode]').forEach((b) => {
        const active = b.getAttribute('data-pembelian-mode') === mode;
        b.setAttribute('aria-pressed', String(active));
        b.className =
          'min-h-8 cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ' +
          (active ? 'bg-[#006B38] text-white' : 'text-[#3B5347]');
      });
      const titleEl = document.getElementById('pembelian-title');
      const poView = document.getElementById('pembelian-view-po');
      const directView = document.getElementById('pembelian-view-direct');
      if (titleEl) {
        titleEl.textContent = mode === 'po' ? 'Alur PR → PO → Penerimaan' : 'Pembelian langsung';
      }
      if (poView) poView.classList.toggle('hidden', mode !== 'po');
      if (directView) directView.classList.toggle('hidden', mode !== 'direct');
    });
  });

  /* 4. Aset Depreciation Simulation Controls */
  const asetPeriodSelect = document.getElementById('aset-period-select');
  const asetCalcBtn = document.getElementById('aset-calc-btn');
  let asetCalculated = true;

  function renderAsetTable() {
    const period = asetPeriodSelect ? asetPeriodSelect.value : 'Nov 2026';
    const multiplier = period === 'Nov 2026' ? 1 : period === 'Des 2026' ? 2 : 3;

    const colPeriod = document.getElementById('aset-col-period');
    const footerPeriod = document.getElementById('aset-footer-period');
    const footerTotal = document.getElementById('aset-footer-total');

    if (colPeriod) colPeriod.textContent = `Akumulasi (${period})`;
    if (footerPeriod) footerPeriod.textContent = `Siap posting 3 aset untuk periode ${period}`;
    if (footerTotal) {
      footerTotal.textContent = asetCalculated ? formatIdr(3285000) : 'Menunggu preview';
    }

    ASSETS_DATA.forEach((asset, idx) => {
      const mEl = document.getElementById(`aset-monthly-${idx}`);
      const aEl = document.getElementById(`aset-acc-${idx}`);
      if (mEl) mEl.textContent = asetCalculated ? formatIdr(asset.monthly) : '—';
      if (aEl) {
        aEl.textContent = asetCalculated
          ? formatIdr(asset.baseAcc + asset.monthly * multiplier)
          : 'Klik hitung';
      }
    });
  }

  if (asetPeriodSelect) {
    asetPeriodSelect.addEventListener('change', () => {
      asetCalculated = false;
      renderAsetTable();
    });
  }

  if (asetCalcBtn) {
    asetCalcBtn.addEventListener('click', () => {
      asetCalculated = true;
      renderAsetTable();
    });
  }

  /* 5. Laporan Simulation Controls */
  document.querySelectorAll('[data-laporan-sheet]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const sheet = btn.getAttribute('data-laporan-sheet');
      document.querySelectorAll('[data-laporan-sheet]').forEach((b) => {
        const active = b.getAttribute('data-laporan-sheet') === sheet;
        b.setAttribute('aria-pressed', String(active));
        b.className =
          'min-h-8 cursor-pointer rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ' +
          (active ? 'bg-[#006B38] text-white' : 'text-[#3B5347]');
      });
      const heading = document.getElementById('laporan-sheet-heading');
      const ringkasan = document.getElementById('laporan-rows-ringkasan');
      const lokasi = document.getElementById('laporan-rows-lokasi');
      if (heading) {
        heading.textContent =
          sheet === 'ringkasan'
            ? 'Ringkasan Nilai Persediaan Organisasi'
            : 'Rincian HPP · Gudang Pusat';
      }
      if (ringkasan) ringkasan.classList.toggle('hidden', sheet !== 'ringkasan');
      if (lokasi) lokasi.classList.toggle('hidden', sheet !== 'lokasi');
    });
  });

  /* 6. Akses RBAC Simulation Controls */
  document.querySelectorAll('[data-akses-role]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-akses-role'));
      const role = ROLES_DATA[idx];
      if (!role) return;

      document.querySelectorAll('[data-akses-role]').forEach((b) => {
        const active = Number(b.getAttribute('data-akses-role')) === idx;
        b.setAttribute('aria-pressed', String(active));
        b.className =
          'cursor-pointer rounded-xl border px-3 py-2 text-left text-xs transition-all ' +
          (active
            ? 'border-[#006B38] bg-[#EBF7EF] text-[#00582E]'
            : 'border-[#DCE7E0] bg-white text-[#3F584C] hover:border-[#BFD7C8]');
      });

      const heading = document.getElementById('akses-role-heading');
      const typeBadge = document.getElementById('akses-role-type');
      const permsList = document.getElementById('akses-perms-list');

      if (heading) heading.textContent = `Izin untuk ${role.name}`;
      if (typeBadge) typeBadge.textContent = `Jenis: ${role.type}`;
      if (permsList) {
        permsList.innerHTML = role.perms
          .map((perm) => {
            const badgeClass = perm.allowed
              ? 'bg-[#E6F6EC] text-[#006B38]'
              : 'bg-[#EEF2F0] text-[#42584E]';
            const badgeLabel = perm.allowed ? 'Diizinkan' : 'Dibatasi';
            return (
              '<div class="flex items-center justify-between rounded-lg border border-[#ECF2EE] bg-white px-3 py-2 text-xs">' +
              `<span class="text-[#1F372C]">${escapeHtml(perm.label)}</span>` +
              `<span class="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${badgeClass}">${badgeLabel}</span>` +
              '</div>'
            );
          })
          .join('');
      }
    });
  });
}
