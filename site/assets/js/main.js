// Mobile menu: toggle, close on Escape, close on link click. Everything else works without JS.
(() => {
  'use strict';
  const button = document.querySelector('.menu-toggle');
  const nav = document.getElementById('site-nav');
  if (!button || !nav) return;

  const setOpen = (open) => {
    button.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  };

  button.addEventListener('click', () => setOpen(button.getAttribute('aria-expanded') !== 'true'));

  nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) setOpen(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && button.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      button.focus();
    }
  });

  // Leaving the mobile layout closes the menu, so it is never stuck open on resize.
  const wide = window.matchMedia('(min-width: 900px)');
  wide.addEventListener('change', (event) => {
    if (event.matches) setOpen(false);
  });
})();
