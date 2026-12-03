export function initNavbar() {
  const header = document.getElementById('site-header');
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileMenu = document.getElementById('mobile-nav-menu');
  const iconMenuOpen = document.getElementById('icon-menu-open');
  const iconMenuClose = document.getElementById('icon-menu-close');
  let mobileOpen = false;

  function updateHeaderScroll() {
    if (!header) return;
    const scrolled = window.scrollY > 18;
    header.classList.toggle('border-b', scrolled);
    header.classList.toggle('border-[#E2EAE5]/90', scrolled);
    header.classList.toggle('bg-white/92', scrolled);
    header.classList.toggle('shadow-[0_6px_28px_-18px_rgba(9,53,34,0.18)]', scrolled);
    header.classList.toggle('backdrop-blur-md', scrolled);
    header.classList.toggle('bg-transparent', !scrolled);
  }

  function setMobileMenu(open) {
    mobileOpen = open;
    if (!mobileMenu || !mobileToggle) return;
    mobileMenu.classList.toggle('hidden', !open);
    mobileToggle.setAttribute('aria-expanded', String(open));
    mobileToggle.setAttribute('aria-label', open ? 'Tutup menu navigasi' : 'Buka menu navigasi');
    if (iconMenuOpen) iconMenuOpen.classList.toggle('hidden', open);
    if (iconMenuClose) iconMenuClose.classList.toggle('hidden', !open);
  }

  updateHeaderScroll();
  window.addEventListener('scroll', updateHeaderScroll, { passive: true });

  if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
      setMobileMenu(!mobileOpen);
    });
  }

  document.querySelectorAll('[data-mobile-nav-link]').forEach((link) => {
    link.addEventListener('click', () => {
      setMobileMenu(false);
    });
  });
}
