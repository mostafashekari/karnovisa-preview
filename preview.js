'use strict';
(() => {
  const accessBar = document.querySelector('.kv-live-actions');
  if (accessBar) {
    const offsetHeader = () => document.documentElement.style.setProperty('--kv-live-offset', Math.max(0, Math.ceil(accessBar.getBoundingClientRect().bottom)) + 'px');
    offsetHeader();
    new ResizeObserver(offsetHeader).observe(accessBar);
    window.addEventListener('scroll', offsetHeader, {passive:true});
    window.addEventListener('resize', offsetHeader, {passive:true});
  }
  const drawer = document.querySelector('.mobile-drawer');
  const homeToggles = Array.from(document.querySelectorAll('.mobile-menu-button,button[aria-controls="mobile-main-menu"]'));
  let opener = null;
  function toggleDrawer(open) {
    if (!drawer) return;
    drawer.classList.toggle('mobile-drawer--open', open);
    drawer.inert = !open;
    drawer.setAttribute('aria-hidden', String(!open));
    homeToggles.forEach(b => b.setAttribute('aria-expanded', String(open)));
    if (open) drawer.querySelector('.mobile-drawer__collapse')?.focus();
    else opener?.focus();
  }
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && drawer?.classList.contains('mobile-drawer--open')) toggleDrawer(false);
  });
  for (const b of document.querySelectorAll('[data-kv-interaction]')) {
    b.addEventListener('click', () => {
      if (homeToggles.includes(b)) { opener = b; toggleDrawer(true); return; }
      if (b.matches('.mobile-drawer__backdrop,.mobile-drawer__collapse')) { toggleDrawer(false); return; }
      if (b.matches('.site-scroll-top')) { window.scrollTo({top:0, behavior:'smooth'}); return; }
      const id = b.getAttribute('aria-controls');
      const opened = b.getAttribute('aria-expanded') === 'true';
      const panel = id && document.getElementById(id);
      if (id?.startsWith('mobile-submenu-')) {
        b.closest('.mobile-menu-group')?.classList.toggle('mobile-menu-group--open', !opened);
      } else if (id === 'site-contact-popover') {
        panel?.toggleAttribute('hidden', opened);
        panel?.setAttribute('aria-hidden', String(opened));
      } else {
        const faq = b.closest('.faq-item');
        faq?.classList.toggle('faq-item--open', !opened);
        const answer = panel || faq?.querySelector('.faq-answer');
        if (answer) { answer.toggleAttribute('hidden', opened); answer.setAttribute('aria-hidden', String(opened)); }
      }
      b.setAttribute('aria-expanded', String(!opened));
    });
  }
  const top = document.querySelector('.site-scroll-top');
  if (top) window.addEventListener('scroll', () => top.classList.toggle('is-visible', window.scrollY > 420), {passive:true});
})();
