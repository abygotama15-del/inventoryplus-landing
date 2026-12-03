import { WORKFLOW_STEPS } from '../data/workflow-data.js';
import { escapeHtml, retriggerAnimation } from '../utils/dom.js';

const CHECK_CIRCLE_MINT_SVG =
  '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mt-0.5 h-4 w-4 shrink-0 text-[#3AC08A]" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><path d="m9 12 2 2 4-4"></path></svg>';

export function initWorkflow() {
  let activeWorkflowIndex = 0;

  function setWorkflowStep(idx) {
    activeWorkflowIndex = ((idx % WORKFLOW_STEPS.length) + WORKFLOW_STEPS.length) % WORKFLOW_STEPS.length;
    const step = WORKFLOW_STEPS[activeWorkflowIndex];

    document.querySelectorAll('[data-workflow-step]').forEach((btn) => {
      const bIdx = Number(btn.getAttribute('data-workflow-step'));
      const active = bIdx === activeWorkflowIndex;
      btn.setAttribute('aria-pressed', String(active));
      btn.className =
        'group relative flex cursor-pointer flex-col justify-between rounded-2xl border p-4 text-left transition-all ' +
        (active
          ? 'border-[#8DC600]/80 bg-[#0D3D27] shadow-[0_14px_34px_-14px_rgba(0,0,0,0.65)]'
          : 'border-white/15 bg-white/[0.04] hover:border-white/30 hover:bg-white/[0.08]');

      const numEl = btn.querySelector('[data-wf-num]');
      const codeEl = btn.querySelector('[data-wf-code]');
      if (numEl) {
        numEl.className = 'font-mono text-xs font-bold ' + (active ? 'text-[#9BE04D]' : 'text-emerald-100');
      }
      if (codeEl) {
        codeEl.className =
          'rounded-md px-2 py-0.5 font-mono text-[10px] font-semibold ' +
          (active ? 'bg-[#8DC600] text-[#052215]' : 'bg-white/15 text-emerald-50');
      }
    });

    const badgeEl = document.getElementById('workflow-badge');
    const titleEl = document.getElementById('workflow-title');
    const summaryEl = document.getElementById('workflow-summary');
    const triggerEl = document.getElementById('workflow-trigger');
    const outcomesEl = document.getElementById('workflow-outcomes');
    const counterEl = document.getElementById('workflow-counter');

    if (badgeEl) badgeEl.textContent = `Tahap ${step.number} · ${step.docExample}`;
    if (titleEl) titleEl.textContent = step.title;
    if (summaryEl) summaryEl.textContent = step.summary;
    if (triggerEl) triggerEl.textContent = step.autoTrigger;
    if (counterEl) {
      counterEl.textContent = `Langkah ${activeWorkflowIndex + 1} dari ${WORKFLOW_STEPS.length}`;
    }

    if (outcomesEl) {
      outcomesEl.innerHTML = step.outcomes
        .map(
          (o) =>
            '<li class="flex items-start gap-2.5 text-sm text-emerald-50">' +
            CHECK_CIRCLE_MINT_SVG +
            `<span>${escapeHtml(o)}</span>` +
            '</li>'
        )
        .join('');
    }

    retriggerAnimation(document.getElementById('workflow-spotlight'));
  }

  document.querySelectorAll('[data-workflow-step]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setWorkflowStep(Number(btn.getAttribute('data-workflow-step')));
    });
  });

  const wfNextBtn = document.getElementById('workflow-next-btn');
  if (wfNextBtn) {
    wfNextBtn.addEventListener('click', () => {
      setWorkflowStep(activeWorkflowIndex + 1);
    });
  }
}
