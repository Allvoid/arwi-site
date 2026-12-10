/* ArWi site: effects shared by every page (nav, reveal on scroll, the demo bar wave, the theme gallery, the typed
   "theme as code" demo, the real footage, the hero clock, pausing decorations off screen). The builder itself lives in
   app.js (demo.html only). */
(() => {
'use strict';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const p2 = n => String(n).padStart(2, '0');
function rgba(h, a) {
  h = h.replace('#', '');
  if (h.length === 3) h = [...h].map(c => c + c).join('');
  const n = parseInt(h.slice(0, 6), 16);
  return `rgba(${n >> 16 & 255},${n >> 8 & 255},${n & 255},${a})`;
}

// the bar clock in the hero
const hc = $('#heroClock');
if (hc) { const t = () => { const d = new Date(); hc.textContent = `${p2(d.getHours())}:${p2(d.getMinutes())}`; }; t(); setInterval(t, 10000); }

// nav background after scroll
const nav = $('#nav');
const onScroll = () => nav && nav.classList.toggle('scrolled', scrollY > 20);
addEventListener('scroll', onScroll, { passive: true }); onScroll();

// the burger menu on phones: a small dropdown under the header. It closes by a link, a tap outside, Escape (focus goes
// back to the button) or a wider window, and its label says what the next tap does.
(() => {
  const burger = $('.nav-burger'), links = $('#navLinks');
  if (!burger || !links) return;
  const isOpen = () => burger.getAttribute('aria-expanded') === 'true';
  const label = () => burger.setAttribute('aria-label', window.tr(isOpen() ? 'Закрыть меню' : 'Открыть меню'));
  const set = open => {
    links.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
    label();
  };
  burger.addEventListener('click', () => set(!isOpen()));
  links.addEventListener('click', event => { if (event.target.closest('a')) set(false); });
  addEventListener('pointerdown', event => { if (isOpen() && !event.target.closest('#navLinks, .nav-burger')) set(false); }, { passive: true });
  addEventListener('keydown', event => { if (event.key === 'Escape' && isOpen()) { set(false); burger.focus(); } });
  addEventListener('resize', () => { if (innerWidth > 860 && isOpen()) set(false); }, { passive: true });
  document.addEventListener('arwi:lang', label);
})();

// reveal on scroll; without IntersectionObserver everything is simply shown at once.
// On the hub and the project pages a card hands itself back to its own hover transitions once it has appeared
// (the reveal rule used to override them: cards popped in with no animation and hovered with a slow 0.8 s lift).
const settles = document.body.classList.contains('hub-page') || document.body.classList.contains('project-page');
const settle = el => {
  const delay = parseFloat(getComputedStyle(el).transitionDelay) || 0;
  setTimeout(() => el.classList.remove('reveal', 'in'), (delay + .9) * 1000);
};
const show = el => { el.classList.add('in'); if (settles && el.classList.contains('reveal')) settle(el); };
const io = 'IntersectionObserver' in window
  ? new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { show(en.target); io.unobserve(en.target); } }), { threshold: .12, rootMargin: '0px 0px -40px 0px' })
  : null;
$$('.reveal, .engine').forEach(el => io ? io.observe(el) : el.classList.add('in'));

// the in-page section strip on the long pages: marks the section being read and keeps its chip in view
(() => {
  const strip = $('.subnav');
  if (!strip || !('IntersectionObserver' in window)) return;
  const chips = $$('a[href^="#"]', strip);
  const sections = chips.map(a => $(a.getAttribute('href'))).filter(Boolean);
  if (!sections.length) return;
  const inner = $('.subnav-in', strip);
  // the strip shows only once the hero is scrolled away
  const hero = $('.hero');
  if (hero) new IntersectionObserver(([en]) => strip.classList.toggle('show', !en.isIntersecting && en.boundingClientRect.bottom < 200), { rootMargin: '-160px 0px 0px 0px' }).observe(hero);
  const mark = id => chips.forEach(a => {
    const on = a.getAttribute('href') === '#' + id;
    if (on) { a.setAttribute('aria-current', 'location'); } else a.removeAttribute('aria-current');
    if (on && inner && inner.scrollWidth > inner.clientWidth) {
      const target = a.offsetLeft - (inner.clientWidth - a.offsetWidth) / 2;
      inner.scrollTo({ left: Math.max(0, target), behavior: reduceMotion ? 'auto' : 'smooth' });
    }
  });
  // a section counts as current while it crosses the line just under the sticky bars
  const spy = new IntersectionObserver(es => es.forEach(en => {
    if (en.isIntersecting) mark(en.target.id);
    else if (en.target === sections[0] && en.boundingClientRect.top > 0) mark('');   // scrolled back above the first section
  }), { rootMargin: '-120px 0px -65% 0px' });
  sections.forEach(s => spy.observe(s));
})();

// FAQ: an answer slides open and shut instead of snapping. <details> cannot animate its own height, so the click is
// taken over: the height runs from the current value to the target, and `open` is dropped only after the closing run.
(() => {
  const items = $$('.faq details');
  if (!items.length || reduceMotion || !('animate' in Element.prototype)) return;
  items.forEach(d => {
    const sum = $('summary', d), body = sum && sum.nextElementSibling;
    if (!sum || !body) return;
    sum.addEventListener('click', e => {
      e.preventDefault();
      const from = d.getBoundingClientRect().height;
      if (d._run) d._run.cancel();
      const opening = !d.open || d.classList.contains('is-closing');
      d.classList.toggle('is-closing', !opening);
      if (opening) d.open = true;
      const to = opening ? d.getBoundingClientRect().height : sum.getBoundingClientRect().height + (d.offsetHeight - d.clientHeight);
      if (Math.abs(to - from) < 1) { if (!opening) { d.open = false; d.classList.remove('is-closing'); } return; }
      const run = d._run = d.animate({ height: [from + 'px', to + 'px'] }, { duration: opening ? 380 : 300, easing: 'cubic-bezier(.22, 1, .36, 1)' });
      if (opening) body.animate({ opacity: [0, 1], transform: ['translateY(-6px)', 'none'] }, { duration: 320, delay: 60, easing: 'ease-out', fill: 'backwards' });
      run.onfinish = () => {
        if (d._run !== run) return;
        d._run = null;
        if (!opening) { d.open = false; d.classList.remove('is-closing'); }
      };
    });
  });
})();

// endless decorations run only while they are on screen: off screen the browser stops painting them altogether
(() => {
  const els = $$('[data-pause-offscreen]');
  if (!els.length || !('IntersectionObserver' in window)) return;
  const ioAnim = new IntersectionObserver(
    es => es.forEach(en => en.target.classList.toggle('anim-paused', !en.isIntersecting)),
    { rootMargin: '120px' }
  );
  els.forEach(el => ioAnim.observe(el));
})();

// dock wave on the feature card demo bar
(() => {
  const dbar = $('.db-bar');
  if (!dbar) return;
  const apps = $$('.db-app', dbar);
  let pt = null, raf = 0;
  const cur = apps.map(() => 1);
  let base = null;
  const frame = () => {
    raf = 0; let moving = false;
    if (!base && cur.every(c => c === 1)) base = apps.map(el => { const r = el.getBoundingClientRect(); return r.left + r.width / 2; });
    apps.forEach((el, i) => {
      let target = 1;
      if (pt != null && base) { const d = Math.abs(pt - base[i]); const R0 = 110; target = 1 + .75 * (d >= R0 ? 0 : (Math.cos(Math.PI * d / R0) + 1) / 2); }
      cur[i] += (target - cur[i]) * .3;
      if (Math.abs(cur[i] - target) > .002) moving = true; else cur[i] = target;
      el.style.transform = `scale(${cur[i].toFixed(3)})`;
      el.style.margin = `0 ${((cur[i] - 1) * 17).toFixed(1)}px`;
    });
    if (moving) raf = requestAnimationFrame(frame);
    else if (pt == null) base = null;
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(frame); };
  dbar.addEventListener('pointermove', e => { pt = e.clientX; kick(); });
  dbar.addEventListener('pointerleave', () => { pt = null; kick(); });
  // touch screens: an automatic sweep once the card is visible
  new IntersectionObserver(([en], obs) => {
    if (!en.isIntersecting) return;
    obs.disconnect();
    const a = apps[0].getBoundingClientRect(), b = apps.at(-1).getBoundingClientRect();
    const t0 = performance.now();
    const run = now => { const k = Math.min(1, (now - t0) / 1400); const e = k < .5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2; const ra = apps[0].getBoundingClientRect(); pt = ra.left + (b.right - a.left) * e; kick(); if (k < 1) requestAnimationFrame(run); else { pt = null; kick(); } };
    setTimeout(() => requestAnimationFrame(run), 500);
  }, { threshold: .6 }).observe(dbar);
})();

// themes gallery (home page): each card opens the demo with that theme
const gal = $('#themeGallery');
if (gal && window.ARWI_THEMES) {
  gal.innerHTML = window.ARWI_THEMES.map(t => `
  <a class="tg-item reveal" href="demo.html#t=${t.id}" data-id="${t.id}" style="--c:${t.accent};--fg2:${t.fg}">
    <div class="tg-thumb"><img src="assets/wall/thumb/${t.id}.webp" alt="" loading="lazy" decoding="async" width="640" height="360"><div class="tg-minibar" style="--bb:${rgba(t.barBg, t.barOp / 100)};--br:${Math.min(t.barR, 8)}px"><i></i><i></i><i></i><i></i></div></div>
    <div class="tg-meta"><b>${t.name}</b><span>${t.desc}</span><div class="tg-sw">${t.sw.map(c => `<i style="--c:${c}"></i>`).join('')}</div></div>
  </a>`).join('');
  $$('.tg-item', gal).forEach((el, i) => { el.style.setProperty('--d', (i % 4) * .05 + 's'); io.observe(el); });
}

// "theme written as code" typing demo
(() => {
  const el = $('#edCode'), prev = $('#ctPreview');
  if (!el || !prev) return;
  const parts = [
    ['c', '/* бар без скруглений, с градиентом */\n'], ['k', '.bar'], ['', ' {\n  '], ['p', 'border-radius'], ['', ': '], ['v', '0'], ['', ';\n  '], ['p', 'background'], ['', ': '], ['v', 'linear-gradient'], ['', '(90deg, '], ['s', '#ff3d7f'], ['', ', '], ['s', '#7a5cff'], ['', ');\n}\n', 1],
    ['c', '/* круглые значки, которые подпрыгивают */\n'], ['k', '.task'], ['', ' { '], ['p', 'border-radius'], ['', ': '], ['v', '50%'], ['', '; }\n'], ['k', '.task:hover'], ['', ' { '], ['p', 'transform'], ['', ': '], ['v', 'translateY(-4px) scale(1.2)'], ['', '; }\n', 2],
    ['c', '/* неоновые часы */\n'], ['k', '.clock'], ['', ' { '], ['p', 'letter-spacing'], ['', ': '], ['v', '.25em'], ['', '; '], ['p', 'text-shadow'], ['', ': '], ['v', '0 0 8px #ff3d7f'], ['', '; }', 3],
  ];
  // typing runs only while the editor is on screen: off screen it waits instead of changing the page every 22 ms
  let started = false, visible = false, wake = null;
  const onScreen = () => visible ? Promise.resolve() : new Promise(r => { wake = r; });
  const run = async () => {
    for (;;) {
      await onScreen();
      el.innerHTML = ''; prev.className = 'ct-preview';
      $('.ed-head span').textContent = window.tr('моя-тема.rcss');
      const caret = document.createElement('span'); caret.className = 'ed-caret';
      el.appendChild(caret);
      for (const [cls, raw, step] of parts) {
        const text = cls === 'c' ? window.tr(raw.trim()) + '\n' : raw;
        const span = document.createElement('span'); if (cls) span.className = cls;
        el.insertBefore(span, caret);
        for (const ch of text) { await onScreen(); span.textContent += ch; await new Promise(r => setTimeout(r, reduceMotion ? 0 : ch === '\n' ? 90 : 22)); }
        if (step) prev.classList.add('s' + step);
      }
      await new Promise(r => setTimeout(r, 4200));
    }
  };
  new IntersectionObserver(([en]) => {
    visible = en.isIntersecting;
    if (visible && wake) { wake(); wake = null; }
    if (visible && !started) { started = true; run(); }
  }, { threshold: .1 }).observe(el);
})();

// real footage plays only while it is on screen
(() => {
  const v = $('#realVideo');
  if (!v) return;
  new IntersectionObserver(([en]) => { if (en.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { threshold: .25 }).observe(v);
})();
})();
