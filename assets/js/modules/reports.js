import { REPORTS_MAP } from '../data/reports-data.js';
import { escapeHtml, retriggerAnimation } from '../utils/dom.js';

export function initReports() {
  document.querySelectorAll('[data-report-id]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.getAttribute('data-report-id');
      const report = REPORTS_MAP[id];
      if (!report) return;

      document.querySelectorAll('[data-report-id]').forEach((b) => {
        const active = b.getAttribute('data-report-id') === id;
        b.setAttribute('aria-pressed', String(active));
        b.className =
          'flex w-full cursor-pointer items-center justify-between gap-3 rounded-2xl border px-4 py-3.5 text-left transition-all ' +
          (active
            ? 'border-[#006B38] bg-[#006B38] text-white shadow-[0_12px_28px_-14px_rgba(0,107,56,0.75)]'
            : 'border-[#DFE9E3] bg-white text-[#142B20] hover:border-[#B5D3C1]');

        const cat = b.querySelector('[data-report-cat]');
        const desc = b.querySelector('[data-report-desc]');
        const chev = b.querySelector('[data-report-chev]');
        if (cat) {
          cat.className =
            'rounded-full px-2 py-0.5 text-[10px] font-semibold ' +
            (active ? 'bg-white text-[#00582E]' : 'bg-[#E8F4EC] text-[#006B38]');
        }
        if (desc) {
          desc.className = 'mt-0.5 truncate text-xs ' + (active ? 'text-emerald-50' : 'text-[#3F584C]');
        }
        if (chev) {
          chev.setAttribute(
            'class',
            'h-4 w-4 shrink-0 transition-transform ' +
              (active ? 'translate-x-0.5 text-white' : 'text-[#455F52]')
          );
        }
      });

      const formatEl = document.getElementById('report-format');
      const titleEl = document.getElementById('report-title');
      const descEl = document.getElementById('report-description');
      const metricEl = document.getElementById('report-metric');
      const metricLabelEl = document.getElementById('report-metric-label');
      const theadRow = document.getElementById('report-thead-row');
      const tbody = document.getElementById('report-tbody');

      if (formatEl) formatEl.textContent = report.format;
      if (titleEl) titleEl.textContent = report.title;
      if (descEl) descEl.textContent = report.description;
      if (metricEl) metricEl.textContent = report.highlightMetric;
      if (metricLabelEl) metricLabelEl.textContent = report.highlightLabel;

      if (theadRow) {
        theadRow.innerHTML = report.columns
          .map((col, idx) => {
            const align = idx === report.columns.length - 1 ? ' text-right' : '';
            return `<th scope="col" class="px-4 py-3${align}">${escapeHtml(col)}</th>`;
          })
          .join('');
      }

      if (tbody) {
        tbody.innerHTML = report.rows
          .map((row) => {
            const cells = row
              .map((cell, idx) => {
                const cls =
                  idx === 0
                    ? 'font-mono font-semibold text-[#0D1F17]'
                    : idx === row.length - 1
                      ? 'text-right font-mono font-bold text-[#006B38]'
                      : 'text-[#354E42]';
                return `<td class="px-4 py-3 ${cls}">${escapeHtml(cell)}</td>`;
              })
              .join('');
            return `<tr class="hover:bg-[#FAFDFB]">${cells}</tr>`;
          })
          .join('');
      }

      retriggerAnimation(document.getElementById('report-preview-body'));
    });
  });
}
