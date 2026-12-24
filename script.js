(() => {
  'use strict';
  const root = document.documentElement;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = reducedMotion.matches;
  function updateMotion() {
    root.dataset.motion = paused ? 'paused' : 'playing';
    if (paused) document.querySelectorAll('.magnetic').forEach(button => { button.style.transform = ''; });
  }
  updateMotion();
  reducedMotion.addEventListener('change', event => { paused = event.matches; updateMotion(); });
  const navigation = document.querySelector('.nav-links');
  const navBar = document.querySelector('.hero-nav');
  const navLinks = [...navigation.querySelectorAll('a[href^="#"]')];
  let navUpdatePending = false;
  function updateNavigation() {
    navUpdatePending = false;
    navBar.classList.toggle('is-scrolled', window.scrollY > 72);
    const marker = window.scrollY + Math.min(window.innerHeight * .34, 280);
    let current = 'home';
    for (const id of ['projects', 'about', 'contact']) {
      const section = document.getElementById(id);
      if (section && marker >= section.getBoundingClientRect().top + window.scrollY) current = id;
    }
    navLinks.forEach(link => {
      const active = link.getAttribute('href') === `#${current}`;
      link.classList.toggle('is-current', active);
      if (active) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
  }
  window.addEventListener('scroll', () => {
    if (navUpdatePending) return;
    navUpdatePending = true;
    requestAnimationFrame(updateNavigation);
  }, { passive: true });
  window.addEventListener('pageshow', updateNavigation);
  updateNavigation();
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
