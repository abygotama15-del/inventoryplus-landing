import { SALES_EMAIL, COMPANY_NAME, PLANS_CONFIG } from '../data/pricing-data.js';
import { formatIdr, formatNumberId } from '../utils/dom.js';

function buildMailtoHref(planKey, billingMode) {
  const plan = PLANS_CONFIG[planKey];
  const isAnnual = billingMode === 'annual';
  const cycleName = isAnnual ? 'Tahunan' : 'Bulanan';

  let billingDetail = `${cycleName} (Penawaran Kustom Enterprise)`;
  if (plan.monthlyPrice !== null) {
    const unitPrice = isAnnual ? plan.annualMonthlyPrice : plan.monthlyPrice;
    billingDetail = isAnnual
      ? `Tahunan (${formatIdr(unitPrice)}/bulan — Hemat 20%, total ${formatIdr(plan.annualTotal)}/tahun)`
      : `Bulanan (${formatIdr(unitPrice)}/bulan)`;
  }

  const subject = `Pemesanan / Konsultasi InventoryPlus.id — Paket ${plan.name} (${cycleName})`;
  const bodyLines = [
    `Halo Tim ${COMPANY_NAME} (InventoryPlus.id),`,
    '',
    'Saya tertarik untuk menggunakan sistem InventoryPlus.id dengan rincian paket berikut:',
    `- Paket Pilihan: ${plan.name} (${plan.capacity})`,
    `- Periode Penagihan: ${billingDetail}`,
    '',
    'Data Pemohon:',
    '- Nama Lengkap: ',
    '- Nama Perusahaan / Organisasi: ',
    '- Nomor WhatsApp / Telepon: ',
    '',
    'Mohon informasi langkah aktivasi selanjutnya. Terima kasih.'
  ];

  return `mailto:${SALES_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
}

export function initPricing() {
  let billingMode = 'annual';

  function renderPricing() {
    const isAnnual = billingMode === 'annual';

    document.querySelectorAll('[data-billing]').forEach((btn) => {
      const bMode = btn.getAttribute('data-billing');
      const active = bMode === billingMode;
      btn.setAttribute('aria-pressed', String(active));
      const base =
        bMode === 'annual'
          ? 'inline-flex min-h-10 cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-all '
          : 'min-h-10 cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-all ';
      btn.className = base + (active ? 'bg-[#006B38] text-white' : 'text-[#3B5347] hover:text-[#006B38]');
    });

    const saveBadge = document.getElementById('billing-save-badge');
    if (saveBadge) {
      saveBadge.className =
        'rounded-full px-2 py-0.5 text-[10px] font-bold ' +
        (isAnnual ? 'bg-[#8DC600] text-[#052215]' : 'bg-[#E7F5EC] text-[#006B38]');
    }

    const starterEl = document.getElementById('price-starter');
    const starterStrikeEl = document.getElementById('price-strike-starter');
    const starterNoteEl = document.getElementById('price-note-starter');

    if (starterEl) {
      starterEl.textContent = formatNumberId(
        isAnnual ? PLANS_CONFIG.starter.annualMonthlyPrice : PLANS_CONFIG.starter.monthlyPrice
      );
    }
    if (starterStrikeEl) starterStrikeEl.classList.toggle('hidden', !isAnnual);
    if (starterNoteEl) {
      starterNoteEl.textContent = isAnnual
        ? `Ditagih ${formatIdr(PLANS_CONFIG.starter.annualTotal)}/thn · Hemat ${formatIdr(PLANS_CONFIG.starter.annualSavings)}`
        : 'Tagihan fleksibel bulanan · Hemat 20% jika tahunan';
    }

    const businessEl = document.getElementById('price-business');
    const businessStrikeEl = document.getElementById('price-strike-business');
    const businessNoteEl = document.getElementById('price-note-business');

    if (businessEl) {
      businessEl.textContent = formatNumberId(
        isAnnual ? PLANS_CONFIG.business.annualMonthlyPrice : PLANS_CONFIG.business.monthlyPrice
      );
    }
    if (businessStrikeEl) businessStrikeEl.classList.toggle('hidden', !isAnnual);
    if (businessNoteEl) {
      businessNoteEl.textContent = isAnnual
        ? `Ditagih ${formatIdr(PLANS_CONFIG.business.annualTotal)}/thn · Hemat ${formatIdr(PLANS_CONFIG.business.annualSavings)}`
        : 'Tagihan fleksibel bulanan · Hemat 20% jika tahunan';
    }

    ['starter', 'business', 'enterprise'].forEach((planKey) => {
      const ctaEl = document.getElementById(`cta-plan-${planKey}`);
      if (ctaEl) {
        ctaEl.setAttribute('href', buildMailtoHref(planKey, billingMode));
      }
    });
  }

  document.querySelectorAll('[data-billing]').forEach((btn) => {
    btn.addEventListener('click', () => {
      billingMode = btn.getAttribute('data-billing') || 'annual';
      renderPricing();
    });
  });

  renderPricing();
}
