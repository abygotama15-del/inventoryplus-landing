export function initFaqAndFooter() {
  let openFaqIdx = 0;

  document.querySelectorAll('[data-faq-trigger]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.getAttribute('data-faq-trigger'));
      openFaqIdx = openFaqIdx === idx ? -1 : idx;

      document.querySelectorAll('[data-faq-trigger]').forEach((b) => {
        const bIdx = Number(b.getAttribute('data-faq-trigger'));
        const isOpen = bIdx === openFaqIdx;
        b.setAttribute('aria-expanded', String(isOpen));

        const panel = document.getElementById(`faq-content-${bIdx}`);
        const chev = b.querySelector('[data-faq-chevron]');
        if (panel) panel.classList.toggle('hidden', !isOpen);
        if (chev) {
          chev.setAttribute(
            'class',
            'h-5 w-5 shrink-0 text-[#006B38] transition-transform duration-200' +
              (isOpen ? ' rotate-180' : '')
          );
        }
      });
    });
  });

  const yearEl = document.getElementById('footer-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}
