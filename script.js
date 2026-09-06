(() => {
  'use strict';
  const root = document.documentElement;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const motionButton = document.getElementById('motion-toggle');
  let paused = reducedMotion.matches;
  try { paused = paused || localStorage.getItem('ryan-motion') === 'paused'; } catch {}
  function updateMotion() {
    root.dataset.motion = paused ? 'paused' : 'playing';
    motionButton.textContent = paused ? 'Enable motion' : 'Pause motion';
    motionButton.setAttribute('aria-pressed', String(paused));
    if (paused) document.querySelectorAll('.magnetic').forEach(button => { button.style.transform = ''; });
  }
  updateMotion();
  motionButton.addEventListener('click', () => {
    paused = !paused;
    updateMotion();
    try { localStorage.setItem('ryan-motion', paused ? 'paused' : 'playing'); } catch {}
  });
  reducedMotion.addEventListener('change', event => { paused = event.matches; updateMotion(); });
  const menu = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('.nav-links');
  function closeMenu(returnFocus = false) {
    navigation.classList.remove('open');
    menu.setAttribute('aria-expanded', 'false');
    menu.setAttribute('aria-label', 'Open navigation');
    menu.querySelector('span').textContent = '+';
    if (returnFocus) menu.focus();
  }
  menu.addEventListener('click', () => {
    const open = navigation.classList.toggle('open');
    menu.setAttribute('aria-expanded', String(open));
    menu.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    menu.querySelector('span').textContent = open ? '−' : '+';
  });
  navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => closeMenu()));
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && navigation.classList.contains('open')) closeMenu(true); });
  document.addEventListener('click', event => { if (!event.target.closest('.nav')) closeMenu(); });
  matchMedia('(min-width: 761px)').addEventListener('change', event => { if (event.matches) closeMenu(); });
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add('visible'); observer.unobserve(entry.target); }
      });
    }, { threshold: .08 });
    document.querySelectorAll('.reveal').forEach(element => observer.observe(element));
    root.classList.add('motion-ready');
  }
  if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll('.magnetic').forEach(button => {
      button.addEventListener('pointermove', event => {
        if (paused || reducedMotion.matches) return;
        const rect = button.getBoundingClientRect();
        button.style.transform = `translate(${(event.clientX - rect.left - rect.width / 2) * .12}px, ${(event.clientY - rect.top - rect.height / 2) * .18}px)`;
      });
      button.addEventListener('pointerleave', () => { button.style.transform = ''; });
    });
  }
  const form = document.querySelector('.contact-form');
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const submit = form.querySelector('button[type="submit"]');
    const status = form.querySelector('.form-status');
    submit.disabled = true;
    form.setAttribute('aria-busy', 'true');
    status.classList.remove('error');
    status.textContent = 'Sending your message…';
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 20000);
    try {
      const response = await fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' }, signal: controller.signal });
      if (!response.ok) throw new Error('Submission failed');
      status.textContent = 'Thanks for reaching out! Your message is on its way to Ryan.';
      form.reset();
    } catch {
      status.textContent = 'Your message couldn’t be sent. Please try again — your text is still here.';
      status.classList.add('error');
    } finally {
      clearTimeout(timeout);
      submit.disabled = false;
      form.removeAttribute('aria-busy');
    }
  });
  document.getElementById('year').textContent = new Date().getFullYear();
})();
