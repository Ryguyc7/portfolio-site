/* Quiet project columns: one in focus, the others waiting beside it. */
(() => {
  'use strict';
  const projects = [
    { title: 'Word Surge', mark: 'WS', icon: 'images/app-word-surge.png', kind: 'GAME / iOS + WEB', type: 'Word game', description: 'A colorful daily word challenge built for one more round, and then another.', tools: 'Unity · iOS · Web', url: 'https://word-surge.web.app/', images: ['images/WordSurge1.png', 'images/WordSurge.png'], colors: ['#208de4', '#164bc2'] },
    { title: 'All Talk', mark: 'AT', icon: 'images/app-all-talk.png', kind: 'PRODUCTIVITY / DESKTOP', type: 'Voice dictation', description: 'Speak naturally and turn your words into clean text, with private dictation that runs on your computer.', tools: 'React · Node.js · Whisper', colors: ['#8b77df', '#453490'], upcoming: true },
    { title: 'Zoo Zoo', mark: 'ZZ', icon: 'images/app-zoo-zoo.png', kind: 'LEARNING / WEB', type: 'Vocabulary app', description: 'A playful vocabulary adventure where kids learn new words, earn stars, and unlock animal friends.', tools: 'Next.js · TypeScript · Tailwind', colors: ['#76c4a8', '#287d80'], upcoming: true },
    { title: 'Bombsy', mark: 'Bo', icon: 'images/app-bombsy.png', kind: 'GAME / iOS + WEB', type: 'Logic puzzle', description: 'Find the hidden bombs, follow the colors, and solve a bright little logic puzzle one tile at a time.', tools: 'JavaScript · Capacitor · iOS', colors: ['#ed9e80', '#a54c80'], upcoming: true },
    { title: 'Forget It', mark: 'FI', icon: 'images/app-forget-it.png', kind: 'PRODUCTIVITY / iOS + WEB', type: 'AI memory assistant', description: 'Save a thought by speaking it, then ask questions to find the details when you need them again.', tools: 'React · Firebase · Capacitor', colors: ['#70a4da', '#3f4eab'], upcoming: true },
    { title: 'Bayberry Hill Holdings', mark: 'BH', icon: 'images/app-bayberry-hill-holdings.png', kind: 'CLIENT WEBSITE / WEB', type: 'Real estate website', description: 'A polished real estate website with coastal imagery, local service areas, and a clear path for homeowners.', tools: 'HTML · CSS · JavaScript', colors: ['#b4a071', '#776248'], upcoming: true },
    { title: 'Routine EZ', mark: 'RE', icon: 'images/app-routine-ez.png', kind: 'PRODUCTIVITY / iOS + WEB', type: 'Routine tracker', description: 'Small routines, easier days. Build daily checklists, track your progress, and keep your day moving.', tools: 'React · TypeScript · Capacitor', colors: ['#d4a0c9', '#925b99'], upcoming: true },
    { title: 'Endless Ink', mark: 'EI', icon: 'images/app-endless-ink-v2.png', kind: 'CREATIVE TOOL / WEB', type: 'Infinite drawing canvas', description: 'An endless canvas for sketching ideas at any scale, with room to keep drawing wherever inspiration leads.', tools: 'React · TypeScript · Canvas', colors: ['#8aa6d8', '#354f96'], upcoming: true }
  ];
  const overviews = {
    'Word Surge': {
      heading: 'One more word. One more round.',
      description: 'A colorful word game with a daily challenge and endless rounds, built around quick decisions and satisfying discoveries.',
      features: [
        ['A fresh daily challenge', 'Return for the daily puzzle and put your word-finding skills to work.'],
        ['Keep the words coming', 'Explore endless mode and choose different grid sizes for a new kind of challenge.'],
        ['Play for your best score', 'Keep improving your results and check the leaderboard as you build your word-game skills.']
      ]
    },
    'All Talk': {
      heading: 'Your voice, wherever you work.',
      description: 'A desktop dictation app that turns speech into usable text while keeping transcription on your own computer.',
      features: [
        ['Speak into any app', 'Hold the push-to-talk shortcut, speak, and paste the result into the text field you were using.'],
        ['Private transcription', 'Whisper runs locally, so microphone audio stays on your computer during transcription.'],
        ['Make it your own', 'Adjust the shortcut and microphone, clean up transcripts, and revisit your dictation history.']
      ]
    },
    'Zoo Zoo': {
      heading: 'Learn a word. Meet a new friend.',
      description: 'A vocabulary adventure for children that pairs short lessons with animal companions and playful rewards.',
      features: [
        ['Learn and practice', 'Explore jungle vocabulary through varied exercises, pronunciation, and review sessions.'],
        ['Grow your zoo', 'Earn stars and unlock new animal friends as you complete lessons.'],
        ['Play with your companion', 'Choose a favorite animal and spend earned stars on a playground and its additions.']
      ]
    },
    'Bombsy': {
      heading: 'A small grid. A satisfying challenge.',
      description: 'A colorful logic game where each move helps reveal the one arrangement that fits every rule.',
      features: [
        ['Follow the clues', 'Find one bomb in every row, column, and colored region, without letting bombs touch.'],
        ['Mark your next move', 'Tap or drag to mark safe tiles, then double-tap to place a bomb.'],
        ['Keep coming back', 'Explore campaign puzzles, daily challenges, and customizable bomb designs.']
      ]
    },
    'Forget It': {
      heading: 'Keep the thought. Find it later.',
      description: 'A memory assistant for capturing the things you want to remember and finding them again through natural questions.',
      features: [
        ['Capture by speaking', 'Save spoken thoughts and details without stopping to type everything out.'],
        ['Ask about your memories', 'Use questions to bring useful details back from the information you have saved.'],
        ['Return to what matters', 'Keep your memories together in one place, ready to revisit when you need them.']
      ]
    },
    'Bayberry Hill Holdings': {
      heading: 'A clear path for homeowners.',
      description: 'A responsive real estate website concept with a coastal visual identity and an easy-to-follow selling process.',
      features: [
        ['A distinct local identity', 'Coastal photography, deep navy, warm gold, and the tree logo set the tone.'],
        ['Explore the service area', 'An interactive map helps visitors browse the communities represented on the site.'],
        ['A focused inquiry flow', 'The concept includes an offer form with local validation and a clearly marked demo result.']
      ]
    },
    'Routine EZ': {
      heading: 'A little structure for every day.',
      description: 'A calm routine tracker that brings daily tasks, flexible schedules, and progress into one view.',
      features: [
        ['Plan around your day', 'Create routines for specific days and organize them by morning, afternoon, evening, or anytime.'],
        ['Track your way', 'Use checklists, quantity goals, or a combination to match the routine you are building.'],
        ['See your progress', 'Review your calendar and history to see what you completed and what you skipped.']
      ]
    },
    'Endless Ink': {
      heading: 'Room for every idea.',
      description: 'A drawing workspace that lets you move across scales and keep developing an idea beyond the edge of a single page.',
      features: [
        ['Keep the canvas growing', 'Pan and zoom to explore your work and add more detail at different scales.'],
        ['Draw and refine', 'Build sketches with drawing tools, colors, and undo as your ideas take shape.'],
        ['Keep your work close', 'Save your drawing locally and return to it when inspiration strikes again.']
      ]
    }
  };
  const section = document.querySelector('.project-reel');
  const stage = section?.querySelector('.reel-stage');
  const track = section?.querySelector('.reel-track');
  if (!stage || !track) return;
  const announcement = section.querySelector('.reel-announcement');
  const detail = section.querySelector('.reel-detail');
  const gallery = detail.querySelector('.reel-detail-gallery');
  const overviewColumn = section.querySelector('.reel-overview-column');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const cards = [];
  let selected = 0;
  let position = 0;
  let target = 0;
  let springVelocity = 0;
  let frame = 0;
  let pointer = null;
  let suppressClickUntil = 0;
  let expanded = false;
  let detailTimer = 0;
  let openFrame = 0;

  projects.forEach((project, index) => {
    const card = document.createElement('article');
    card.className = 'reel-item';
    card.style.setProperty('--icon-a', project.colors[0]);
    card.style.setProperty('--icon-b', project.colors[1]);
    card.classList.toggle('is-upcoming', !!project.upcoming);
    const status = project.upcoming ? 'Coming soon' : project.url ? 'Live' : 'In progress';
    const actions = `<div class="reel-actions"><button class="reel-more" type="button" aria-expanded="false" aria-controls="project-detail"><span class="reel-action-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14m-6-6 6 6-6 6"/></svg></span><span class="reel-more-text">More details</span></button>${project.url ? `<a class="reel-detail-visit" href="${project.url}" target="_blank" rel="noopener noreferrer" hidden><span>Visit site</span><span class="reel-action-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M7 7h10v10"/></svg></span></a>` : ''}</div>`;
    const details = `<p class="reel-description">${project.description}</p><div class="reel-facts"><div><span>TYPE</span><strong>${project.type}</strong></div><div><span>MADE WITH</span><strong>${project.tools}</strong></div><div><span>STATUS</span><strong>${status}</strong></div></div>${actions}`;
    const icon = project.icon
      ? `<img class="reel-app-art" src="${project.icon}" alt="" loading="lazy" draggable="false">`
      : `<span class="reel-mark" aria-hidden="true">${project.mark}</span>`;
    card.innerHTML = `<button class="reel-select" type="button" aria-label="Show ${project.title}" aria-pressed="false"><span class="reel-app-icon${project.icon ? ' has-artwork' : ''}">${icon}</span></button><div class="reel-copy"><p class="reel-kind">${project.kind}</p><h3>${project.title}</h3>${details}</div>`;
    card.querySelector('.reel-more')?.addEventListener('click', event => {
      event.stopPropagation();
      if (index !== selected) return;
      if (expanded) closeDetail();
      else openDetail(index);
    });
    card.addEventListener('click', event => { if (!expanded && !event.target.closest('.reel-more')) select(index); });
    cards.push(card);
    track.append(card);
  });

  function wrap(index) {
    return ((index % projects.length) + projects.length) % projects.length;
  }
  function distance(index) {
    const length = projects.length;
    return ((index - position + length * 10 + length / 2) % length) - length / 2;
  }
  function render(announce = false) {
    const current = wrap(Math.round(position));
    if (current !== selected || announce) {
      selected = current;
      if (announce) announcement.textContent = `${projects[selected].title}. ${projects[selected].description}${projects[selected].upcoming ? ' Coming soon.' : ''}`;
    }
    cards.forEach((card, index) => {
      const offset = distance(index);
      const depth = Math.abs(offset);
      const active = index === selected;
      card.style.setProperty('--offset', offset);
      card.style.setProperty('--scale', 1 - Math.min(.25, depth * .15));
      card.style.setProperty('--item-opacity', depth < 1 ? 1 - depth * .24 : depth < 2 ? .76 - (depth - 1) * .35 : Math.max(0, .41 - (depth - 2) * .41));
      card.style.setProperty('--copy-opacity', Math.max(.12, 1 - depth * .48));
      card.style.setProperty('--copy-blur', `${Math.min(2.5, depth * 1.4)}px`);
      card.style.zIndex = String(20 - Math.round(depth * 4));
      card.classList.toggle('is-active', active);
      card.setAttribute('aria-hidden', String(expanded ? !active : depth > 2.6));
      card.querySelector('.reel-select').setAttribute('aria-pressed', String(active));
      card.querySelector('.reel-select').tabIndex = expanded || depth > 2.6 ? -1 : 0;
      const more = card.querySelector('.reel-more');
      if (more) {
        more.tabIndex = active ? 0 : -1;
        more.setAttribute('aria-expanded', String(active && expanded));
        more.querySelector('.reel-more-text').textContent = active && expanded ? 'Back' : 'More details';
      }
      const visit = card.querySelector('.reel-detail-visit');
      if (visit) visit.hidden = !(active && expanded);
    });
  }
  function fillDetail(project) {
    const overview = overviews[project.title];
    overviewColumn.innerHTML = `<section class="reel-overview" aria-label="About ${project.title}"><h4>${overview.heading}</h4><p class="reel-overview-description">${overview.description}</p><ul class="reel-feature-list">${overview.features.map(([title, description], featureIndex) => `<li><span class="reel-feature-number" aria-hidden="true">${String(featureIndex + 1).padStart(2, '0')}</span><div><h5>${title}</h5><p>${description}</p></div></li>`).join('')}</ul></section>`;
    const count = project.images?.length || 0;
    stage.classList.toggle('has-artwork-preview', count === 0);
    stage.classList.toggle('has-single-image', count === 1);
    gallery.classList.toggle('is-single', count === 1);
    detail.style.setProperty('--detail-accent', project.colors[0]);
    if (!count) {
      gallery.innerHTML = `<figure class="reel-artwork-preview"><img src="${project.icon}" alt="${project.title} app artwork" loading="eager" draggable="false"><figcaption>App artwork</figcaption></figure>`;
      return;
    }
    gallery.innerHTML = `<figure class="reel-detail-shot is-main"><div class="reel-preview-bar" aria-hidden="true"><span class="reel-preview-dots"><i></i><i></i><i></i></span><span class="reel-preview-name">${project.title}</span><span class="reel-preview-label"></span></div><img id="project-preview-image" src="${project.images[0]}" alt="${project.title} screenshot 1 of ${count}" loading="eager" draggable="false"></figure><div class="reel-thumbnails" role="group" aria-label="${project.title} screenshots">${project.images.map((src, index) => `<button class="reel-thumbnail" type="button" aria-label="Show ${project.title} screenshot ${index + 1} of ${count}" aria-controls="project-preview-image" aria-pressed="false"><img src="${src}" alt="" loading="eager" draggable="false"></button>`).join('')}</div>`;
    const preview = gallery.querySelector('#project-preview-image');
    const counter = gallery.querySelector('.reel-preview-label');
    const thumbnails = [...gallery.querySelectorAll('.reel-thumbnail')];
    function showImage(index, announce = true) {
      preview.src = project.images[index];
      preview.alt = `${project.title} screenshot ${index + 1} of ${count}`;
      counter.textContent = `${String(index + 1).padStart(2, '0')} / ${String(count).padStart(2, '0')}`;
      thumbnails.forEach((button, buttonIndex) => {
        const active = buttonIndex === index;
        button.classList.toggle('is-selected', active);
        button.setAttribute('aria-pressed', String(active));
      });
      if (announce) announcement.textContent = `${project.title}. Image ${index + 1} of ${count}.`;
    }
    thumbnails.forEach((button, index) => {
      button.addEventListener('click', () => showImage(index));
      button.addEventListener('keydown', event => {
        let next;
        if (event.key === 'ArrowRight') next = (index + 1) % count;
        else if (event.key === 'ArrowLeft') next = (index - 1 + count) % count;
        else if (event.key === 'Home') next = 0;
        else if (event.key === 'End') next = count - 1;
        else return;
        event.preventDefault();
        event.stopPropagation();
        showImage(next);
        thumbnails[next].focus({ preventScroll: true });
      });
    });
    showImage(0, false);
  }
  function openDetail(index) {
    stopAnimation();
    position = Math.round(position);
    target = position;
    expanded = true;
    clearTimeout(detailTimer);
    fillDetail(projects[index]);
    overviewColumn.hidden = false;
    overviewColumn.inert = false;
    detail.hidden = false;
    detail.inert = false;
    detail.removeAttribute('aria-hidden');
    stage.classList.add('is-transitioning');
    openFrame = requestAnimationFrame(() => {
      if (expanded) stage.classList.add('is-expanded');
      openFrame = 0;
    });
    stage.setAttribute('aria-label', `${projects[index].title} project details. Press Escape to return to the carousel.`);
    render(true);
    announcement.textContent = `More details about ${projects[index].title}.${projects[index].images?.length ? ' Project screenshots are shown alongside the overview.' : ''}`;
  }
  function closeDetail(immediate = false) {
    if (!expanded) return;
    expanded = false;
    if (openFrame) cancelAnimationFrame(openFrame);
    openFrame = 0;
    clearTimeout(detailTimer);
    stage.classList.remove('is-expanded');
    overviewColumn.hidden = true;
    overviewColumn.inert = true;
    stage.setAttribute('aria-label', 'Projects. Swipe, drag, or use left and right arrow keys to browse.');
    detail.inert = true;
    detail.setAttribute('aria-hidden', 'true');
    render(true);
    if (immediate || reduced.matches || document.documentElement.dataset.motion === 'paused') {
      detail.hidden = true;
      stage.classList.remove('is-transitioning');
    } else {
      detailTimer = setTimeout(() => {
        detail.hidden = true;
        stage.classList.remove('is-transitioning');
      }, 520);
    }
  }
  function stopAnimation() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
  }
  function settle(destination, launchVelocity = 0) {
    stopAnimation();
    target = destination;
    if (reduced.matches || document.documentElement.dataset.motion === 'paused') {
      position = target;
      render(true);
      return;
    }
    springVelocity = Math.max(-6, Math.min(6, launchVelocity));
    let lastTime = 0;
    function tick(time) {
      const dt = Math.min(.04, (time - (lastTime || time - 16)) / 1000);
      lastTime = time;
      springVelocity = (springVelocity + (target - position) * 90 * dt) * Math.exp(-17 * dt);
      position += springVelocity * dt;
      if (Math.abs(target - position) < .001 && Math.abs(springVelocity) < .015) {
        position = target;
        springVelocity = 0;
        frame = 0;
        render(true);
        return;
      }
      render();
      frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
  }
  function select(index) {
    if (expanded) closeDetail(true);
    const desired = wrap(index);
    const base = Math.floor(position / projects.length) * projects.length + desired;
    const destination = [base - projects.length, base, base + projects.length]
      .reduce((closest, candidate) => Math.abs(candidate - position) < Math.abs(closest - position) ? candidate : closest);
    settle(destination);
  }
  function stepSize() {
    const width = window.innerWidth;
    if (width <= 650) return Math.min(width <= 390 ? 250 : 265, width - 48) - 8;
    if (width <= 850) return Math.max(220, Math.min(300, width * .35));
    return Math.max(255, Math.min(335, width * .25));
  }
  stage.addEventListener('pointerdown', event => {
    if (expanded || event.button !== 0 || !event.isPrimary || pointer) return;
    stopAnimation();
    const time = performance.now();
    pointer = { id: event.pointerId, startX: event.clientX, startPosition: position, step: stepSize(), moved: false, samples: [{ x: event.clientX, time }] };
  });
  window.addEventListener('pointermove', event => {
    if (!pointer || event.pointerId !== pointer.id) return;
    const delta = event.clientX - pointer.startX;
    if (!pointer.moved && Math.abs(delta) > 5) {
      pointer.moved = true;
      stage.classList.add('is-dragging');
      stage.setPointerCapture(event.pointerId);
    }
    if (!pointer.moved) return;
    event.preventDefault();
    position = pointer.startPosition - delta / pointer.step;
    const time = performance.now();
    pointer.samples.push({ x: event.clientX, time });
    pointer.samples = pointer.samples.filter(sample => time - sample.time <= 100);
    render();
  });
  function finishDrag(event, cancelled = false) {
    if (!pointer || event.pointerId !== pointer.id) return;
    const { moved, samples, step } = pointer;
    if (stage.hasPointerCapture(event.pointerId)) stage.releasePointerCapture(event.pointerId);
    pointer = null;
    stage.classList.remove('is-dragging');
    if (!moved) {
      if (Math.abs(position - Math.round(position)) > .001) settle(Math.round(position));
      return;
    }
    suppressClickUntil = performance.now() + 350;
    const first = samples[0];
    const last = samples[samples.length - 1];
    const pxPerMs = last.time > first.time ? (last.x - first.x) / (last.time - first.time) : 0;
    const velocity = cancelled ? 0 : -pxPerMs / step * 1000;
    const projected = Math.max(-1.8, Math.min(1.8, velocity * .18));
    const destination = Math.round(position + projected);
    settle(destination, velocity);
  }
  window.addEventListener('pointerup', event => finishDrag(event));
  window.addEventListener('pointercancel', event => finishDrag(event, true));
  stage.addEventListener('click', event => {
    if (performance.now() < suppressClickUntil) { event.preventDefault(); event.stopPropagation(); }
  }, true);
  stage.addEventListener('keydown', event => {
    if (expanded) {
      if (event.key === 'Escape') {
        closeDetail();
        cards[selected].querySelector('.reel-more').focus({ preventScroll: true });
        event.preventDefault();
      }
      return;
    }
    if (event.key === 'ArrowRight') settle(Math.round(target) + 1);
    else if (event.key === 'ArrowLeft') settle(Math.round(target) - 1);
    else if (event.key === 'Home') select(0);
    else if (event.key === 'End') select(projects.length - 1);
    else return;
    event.preventDefault();
  });
  window.addEventListener('portfolio:select-project', event => {
    select(event.detail);
    section.scrollIntoView({ behavior: reduced.matches ? 'instant' : 'smooth', block: 'start' });
    stage.focus({ preventScroll: true });
  });
  render(true);
})();
