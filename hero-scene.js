/* The hero projects stay in place and link directly to their carousel cards. */
(() => {
  'use strict';
  document.querySelectorAll('.hero-scene .float-project').forEach(card => {
    card.addEventListener('click', event => {
      event.preventDefault();
      window.dispatchEvent(new CustomEvent('portfolio:select-project', {
        detail: Number(card.dataset.project)
      }));
    });
  });
})();
