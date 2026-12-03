const SECTION_NAMES = [
  'navbar',
  'hero',
  'metrics',
  'features',
  'workflow',
  'operations',
  'reports',
  'pricing',
  'faq',
  'footer'
];

export function sanitizePartialHtml(raw) {
  return String(raw)
    .replace(/<!-- Code injected by live-server -->[\s\S]*?<\/script>/gi, '')
    .replace(/<template data-ls="[^"]*">[\s\S]*?<\/template>/gi, '')
    .trim();
}

export async function loadAllSections() {
  if (window.location.protocol === 'file:') {
    return false;
  }

  const results = await Promise.all(
    SECTION_NAMES.map(async (name) => {
      const response = await fetch(`./sections/${name}.html`);
      if (!response.ok) {
        throw new Error(`Gagal memuat bagian sections/${name}.html (${response.status})`);
      }
      const raw = await response.text();
      return { name, html: sanitizePartialHtml(raw) };
    })
  );

  results.forEach(({ name, html }) => {
    const slot = document.querySelector(`[data-section="${name}"]`);
    if (slot) {
      slot.outerHTML = html;
    }
  });

  return true;
}

export function scrollToInitialHash() {
  if (!window.location.hash || window.location.hash === '#') return;
  const target = document.querySelector(window.location.hash);
  if (target) {
    requestAnimationFrame(() => {
      target.scrollIntoView({ behavior: 'smooth' });
    });
  }
}
