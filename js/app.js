/* =====================================================================
   Calendario de Adviento · lógica
   No necesitas tocar este archivo. El contenido está en js/config.js
   ===================================================================== */
(() => {
  'use strict';

  const CFG = window.ADVENT;
  if (!CFG) { document.body.textContent = 'Falta js/config.js'; return; }
  const S = Object.assign({
    herName: 'Mi amor', fromName: 'Yo', title: 'Calendario de Adviento', year: 2026,
    since: '2026-11-08', allowPastDays: true, photoFilter: 'none', whatsapp: '', previewKey: ''
  }, CFG.settings);
  const DAYS = CFG.days;
  const TOTAL = 25;
  const REDUCE = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------------------- utilidades */
  const tpl = s => String(s == null ? '' : s).split('{her}').join(S.herName).split('{me}').join(S.fromName);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const rich = s => esc(tpl(s)).replace(/&lt;em&gt;/g, '<em>').replace(/&lt;\/em&gt;/g, '</em>'); // solo permite <em>
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

  const h = (tag, props, ...kids) => {
    const el = document.createElement(tag);
    for (const [k, v] of Object.entries(props || {})) {
      if (v == null || v === false) continue;
      if (k === 'class') el.className = v;
      else if (k === 'html') el.innerHTML = v;
      else if (k === 'vars') for (const [a, b] of Object.entries(v)) el.style.setProperty(a, b);
      else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2), v);
      else el.setAttribute(k, v === true ? '' : v);
    }
    const add = c => {
      if (c == null || c === false) return;
      if (Array.isArray(c)) c.forEach(add);
      else el.append(c.nodeType ? c : document.createTextNode(String(c)));
    };
    kids.forEach(add);
    return el;
  };

  const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  const ICON = {
    heart: svg('M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z'),
    star: svg('M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z'),
    lock: svg('M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zM9 8V6c0-1.66 1.34-3 3-3s3 1.34 3 3v2H9z'),
    letter: svg('M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z'),
    photo: svg('M9 2L7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2H9zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8.2a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4z'),
    vinyl: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="6.4" fill="none" stroke="currentColor" stroke-width=".8" opacity=".6"/><circle cx="12" cy="12" r="3.2" fill="currentColor"/></svg>',
    note: svg('M12 3v10.55A4 4 0 1 0 14 17V7h4V3h-6z'),
    coupon: svg('M22 10V6c0-1.1-.9-2-2-2H4c-1.1 0-1.99.9-1.99 2v4c1.1 0 1.99.9 1.99 2s-.89 2-2 2v4c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2v-4c-1.1 0-2-.9-2-2s.9-2 2-2zm-9 7.5h-2v-2h2v2zm0-4.5h-2v-2h2v2zm0-4.5h-2v-2h2v2z'),
    quiz: svg('M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H8c0-2.21 1.79-4 4-4s4 1.79 4 4c0 .88-.36 1.68-.93 2.25z'),
    video: svg('M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z'),
    play: svg('M8 5v14l11-7z'),
    pause: svg('M6 19h4V5H6v14zm8-14v14h4V5h-4z'),
    close: svg('M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z'),
    volOn: svg('M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 7.97v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z'),
    volOff: svg('M16.5 12A4.5 4.5 0 0 0 14 7.97v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51A8.8 8.8 0 0 0 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06a8.99 8.99 0 0 0 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z'),
    prev: svg('M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z'),
    next: svg('M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6z')
  };
  const ico = (name, cls = '') => h('span', { class: 'ico ' + cls, html: ICON[name] });
  const TYPE_ICON = { letter: 'letter', photo: 'photo', vinyl: 'vinyl', coupon: 'coupon', reasons: 'heart', quiz: 'quiz', video: 'video', story: 'star' };

  /* Stickers dibujados para la tarjeta de vinilo */
  const STICKER = {
    flower: `<svg viewBox="-50 -50 100 100"><g fill="#F6EEF0" stroke="#D3BEC5" stroke-width="1.2">${[0, 72, 144, 216, 288].map(r => `<path transform="rotate(${r})" d="M0 0C-17-10-17-40 0-47 17-40 17-10 0 0Z"/>`).join('')}</g><circle r="10" fill="#E3C79F"/><circle r="4.5" fill="#B58A62"/></svg>`,
    leaf: `<svg viewBox="0 0 60 90"><path d="M30 2C58 28 58 66 30 88 2 66 2 28 30 2Z" fill="#D8B58F"/><path d="M30 8V84" stroke="#B58A62" stroke-width="2" fill="none"/></svg>`,
    star: `<svg viewBox="0 0 24 24"><path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" fill="#E3C79F" stroke="#B58A62" stroke-width=".8" stroke-linejoin="round"/></svg>`,
    camera: `<svg viewBox="0 0 120 92"><rect x="6" y="24" width="108" height="64" rx="9" fill="#2B1219"/><rect x="6" y="40" width="108" height="26" fill="#DFD4D8" opacity=".12"/><rect x="14" y="12" width="30" height="16" rx="3" fill="#3B1823"/><rect x="80" y="10" width="22" height="12" rx="3" fill="#C6B3BA"/><rect x="14" y="32" width="16" height="9" rx="2" fill="#DFD4D8"/><circle cx="62" cy="56" r="27" fill="#C6B3BA"/><circle cx="62" cy="56" r="22" fill="#1C0A10"/><circle cx="62" cy="56" r="14" fill="#4A2A35"/><circle cx="55" cy="49" r="4.5" fill="#DFD4D8" opacity=".75"/></svg>`
  };

  /* ------------------------------------------------------- imágenes con respaldo */
  const PLACEHOLDER = 'data:image/svg+xml;utf8,' + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 480"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E9DFE3"/><stop offset="1" stop-color="#C6B3BA"/></linearGradient></defs>' +
    '<rect width="400" height="480" fill="url(#g)"/><g fill="#7B3B4B" opacity=".6" transform="translate(140 150) scale(5)"><path d="M9 2L7.17 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2h-3.17L15 2H9zm3 15c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8.2a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4z"/></g>' +
    '<text x="200" y="330" font-family="Segoe Script, cursive" font-size="30" fill="#7B3B4B" opacity=".7" text-anchor="middle">tu foto aquí</text></svg>');

  function photoEl(src, alt = '') {
    const img = new Image();
    img.alt = alt; img.decoding = 'async'; img.draggable = false;
    img.onerror = () => { img.onerror = null; img.src = PLACEHOLDER; };
    img.src = src || PLACEHOLDER;
    return img;
  }

  /* ----------------------------------------------------------------- estado */
  const params = new URLSearchParams(location.search);
  let preview = false;
  if (S.previewKey && params.get('preview') === S.previewKey) {
    preview = true;
    try { sessionStorage.setItem('adv-preview', '1'); } catch (e) { /* sin storage */ }
  } else {
    try { preview = !!S.previewKey && sessionStorage.getItem('adv-preview') === '1'; } catch (e) { /* sin storage */ }
  }
  const KEY = 'adv-' + S.year + (preview ? '-preview' : '');
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY) || '{}'); } catch (e) { return {}; } };
  const state = Object.assign({ opened: {}, coupons: {}, seenIntro: false }, load());
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* sin storage */ } };

  /* ------------------------------------------------------------------ fechas */
  let fake = null; // fecha simulada (solo modo vista previa)
  const now = () => fake ? new Date(fake) : new Date();
  const sod = d => new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const doorDate = n => new Date(S.year, 11, n);
  const dayDiff = (a, b) => Math.round((sod(a) - sod(b)) / 864e5);
  const short = n => new Intl.DateTimeFormat('es', { day: 'numeric', month: 'short' }).format(doorDate(n)).replace('.', '');
  const fmt = n => cap(new Intl.DateTimeFormat('es', { weekday: 'long', day: 'numeric', month: 'long' }).format(doorDate(n)));

  function stateOf(n) {
    const diff = dayDiff(doorDate(n), now());
    if (diff > 0) return 'locked';
    if (diff === 0) return 'today';
    return 'past';
  }
  const canOpen = n => state.opened[n] || stateOf(n) !== 'locked' && (S.allowPastDays || stateOf(n) === 'today');

  function countdownText(n) {
    const mins = Math.max(1, Math.ceil((doorDate(n) - now()) / 60000));
    const d = Math.floor(mins / 1440), hh = Math.floor((mins % 1440) / 60), mm = mins % 60;
    if (d >= 1) return `${d} ${d === 1 ? 'día' : 'días'}${hh ? ` y ${hh} h` : ''}`;
    if (hh >= 1) return `${hh} h${mm ? ` ${mm} min` : ''}`;
    return `${mm} min`;
  }

  const LOCKED_MSGS = [
    n => `Paciencia, curiosa Se abre el ${fmt(n).toLowerCase()}. Faltan ${countdownText(n)}.`,
    n => `Todavía no… la sorpresa se está preparando 💌 Se abre el ${fmt(n).toLowerCase()}, en ${countdownText(n)}.`,
    n => `Shhh, aún no. Vuelve el ${fmt(n).toLowerCase()}.`,
    n => `Buen intento Este se abre el ${fmt(n).toLowerCase()}.`
  ];

  let toastTimer;
  function toast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg; t.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('is-show'), 3800);
  }

  /* ------------------------------------------------------- efectos (canvas) */
  function createFX(container, mode = 'snow') {
    if (REDUCE) return { stop() {}, burst() {} };
    const canvas = h('canvas', { class: mode === 'none' ? 'fx fx--top' : 'fx', 'aria-hidden': 'true' });
    container.prepend(canvas);
    const g = canvas.getContext('2d');
    let W = 0, H = 0, raf = 0, last = 0, alive = true;
    const parts = [], bits = [];
    const PETAL = ['#F3E6EA', '#DFD4D8', '#E6B8C5', '#C98A9C'];
    const CONF = ['#DFD4D8', '#F3ECEF', '#E6B8C5', '#D8B58F', '#C98A9C', '#9A5266'];
    const pick = a => a[Math.floor(Math.random() * a.length)];

    function resize() {
      const r = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = r.width; H = r.height;
      canvas.width = Math.max(1, W * dpr); canvas.height = Math.max(1, H * dpr);
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    const make = initial => {
      const petal = mode === 'petals';
      return {
        x: Math.random() * W, y: initial ? Math.random() * H : -20,
        r: petal ? 5 + Math.random() * 7 : 1 + Math.random() * 2.4,
        vy: petal ? 26 + Math.random() * 34 : 12 + Math.random() * 24,
        vx: (Math.random() - .5) * 10, sw: Math.random() * 6.28, sws: .6 + Math.random(),
        rot: Math.random() * 6.28, vr: (Math.random() - .5) * 2,
        c: petal ? pick(PETAL) : '#F3ECEF', a: petal ? .75 : .22 + Math.random() * .4
      };
    };
    let ready = false;
    const target = () => mode === 'none' ? 0 : Math.round((mode === 'petals' ? 22 : 42) * Math.max(.6, Math.min(1.6, (W * H) / (390 * 800))));
    function init() { // el contenedor puede aún no estar en el DOM: se inicia cuando tenga tamaño
      resize();
      if (W > 0 && H > 0 && !ready) { ready = true; for (let i = 0, n = target(); i < n; i++) parts.push(make(true)); }
    }
    init();

    function tick(t) {
      if (!alive) return;
      if (!ready) { init(); if (!ready) { raf = requestAnimationFrame(tick); return; } }
      const dt = Math.min(.05, (t - last) / 1000 || .016); last = t;
      g.clearRect(0, 0, W, H);
      for (const p of parts) {
        p.sw += p.sws * dt; p.y += p.vy * dt; p.x += (p.vx + Math.sin(p.sw) * 16) * dt; p.rot += p.vr * dt;
        if (p.y > H + 20) Object.assign(p, make(false));
        g.globalAlpha = p.a; g.fillStyle = p.c; g.beginPath();
        if (mode === 'petals') {
          g.save(); g.translate(p.x, p.y); g.rotate(p.rot); g.scale(1, .55 + .45 * Math.abs(Math.sin(p.sw)));
          g.ellipse(0, 0, p.r, p.r * .6, 0, 0, 6.283); g.fill(); g.restore();
        } else { g.arc(p.x, p.y, p.r, 0, 6.283); g.fill(); }
      }
      for (let i = bits.length - 1; i >= 0; i--) {
        const b = bits[i];
        b.vy += 560 * dt; b.vx *= .992; b.x += b.vx * dt; b.y += b.vy * dt; b.rot += b.vr * dt; b.life -= dt / 3;
        if (b.life <= 0 || b.y > H + 30) { bits.splice(i, 1); continue; }
        g.globalAlpha = Math.min(1, b.life * 2); g.fillStyle = b.c;
        g.save(); g.translate(b.x, b.y); g.rotate(b.rot); g.fillRect(-b.w / 2, -b.h / 2, b.w, b.h); g.restore();
      }
      g.globalAlpha = 1;
      raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
    window.addEventListener('resize', resize);

    return {
      burst(x = W / 2, y = H * .38, n = 140) {
        for (let i = 0; i < n; i++) {
          const a = Math.random() * 6.283, sp = 140 + Math.random() * 420;
          bits.push({ x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 260, w: 5 + Math.random() * 7, h: 3 + Math.random() * 5, rot: Math.random() * 6.28, vr: (Math.random() - .5) * 14, life: .8 + Math.random() * .6, c: pick(CONF) });
        }
      },
      stop() { alive = false; cancelAnimationFrame(raf); window.removeEventListener('resize', resize); canvas.remove(); }
    };
  }

  /* ----------------------------------------------------------- visor (modal) */
  let viewer = null, cleanups = [], lastFocus = null, viewerFx = null;

  function closeViewer() {
    if (!viewer) return;
    cleanups.forEach(fn => { try { fn(); } catch (e) { /* noop */ } });
    cleanups = []; viewerFx = null;
    viewer.remove(); viewer = null;
    document.documentElement.classList.remove('no-scroll');
    renderCalendar();
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }

  function openViewer(n) {
    const day = DAYS[n - 1];
    if (!day) return;
    lastFocus = document.activeElement;
    const ctx = {
      n, day,
      onClose: fn => cleanups.push(fn),
      close: closeViewer,
      burst: (x, y, c) => { viewerFx = viewerFx || createFX(viewer, 'none'); if (viewerFx.burst) viewerFx.burst(x, y, c); }
    };
    ctx.onClose(() => { if (viewerFx && viewerFx.stop) viewerFx.stop(); });
    const builder = RENDER[day.type] || RENDER.letter;
    const scene = builder(day, ctx);
    const isStory = day.type === 'story';

    viewer = h('div', { class: 'viewer viewer--' + day.type, role: 'dialog', 'aria-modal': 'true', 'aria-label': day.title || ('Día ' + n) },
      isStory ? scene : [
        h('header', { class: 'viewer__bar' },
          h('span', { class: 'viewer__badge' }, `Día ${n} · ${fmt(n).replace(/^\S+\s/, '')}`),
          h('button', { class: 'iconbtn', type: 'button', 'aria-label': 'Cerrar', onclick: closeViewer }, ico('close'))),
        h('div', { class: 'viewer__scroll' },
          h('div', { class: 'scene' }, day.title && day.type !== 'letter' && h('h2', { class: 'scene__title' }, tpl(day.title)), scene))
      ]);
    document.getElementById('viewer-root').append(viewer);
    document.documentElement.classList.add('no-scroll');
    const x = viewer.querySelector('.iconbtn'); if (x) x.focus({ preventScroll: true });
  }

  document.addEventListener('keydown', e => { if (e.key === 'Escape' && viewer) closeViewer(); });

  /* =========================================================== renderizadores */
  const RENDER = {};

  /* ---- CARTA ---- */
  function paperBlock(day) {
    const kids = (day.text || []).map((p, i) => h('p', { class: 'paper__p', vars: { '--i': i } }, tpl(p)));
    const n = kids.length;
    if (day.signature) kids.push(h('p', { class: 'paper__sign', vars: { '--n': n } }, tpl(day.signature)));
    if (day.ps) kids.push(h('p', { class: 'paper__ps', vars: { '--n': n } }, tpl(day.ps)));
    return h('article', { class: 'paper' }, kids);
  }

  RENDER.letter = (day) => {
    const stage = h('div', { class: 'letter-stage' });
    const hint = h('p', { class: 'hint' }, 'Toca el sobre para abrirlo');
    const env = h('button', { class: 'envelope', type: 'button', 'aria-label': 'Abrir carta', onclick: open },
      h('span', { class: 'env__back' }),
      h('span', { class: 'env__letter' }, h('i'), h('i'), h('i')),
      h('span', { class: 'env__front' }),
      h('span', { class: 'env__flap' }),
      h('span', { class: 'env__seal', html: ICON.heart }));
    function open() {
      if (env.classList.contains('is-open')) return;
      env.classList.add('is-open'); hint.style.opacity = 0;
      const wait = REDUCE ? 0 : 1250;
      setTimeout(() => env.classList.add('is-gone'), wait);
      setTimeout(() => {
        const wrap = h('div', { class: 'letter-wrap' },
          day.photo && h('figure', { class: 'paper-photo' }, photoEl(day.photo), day.photoCaption && h('figcaption', {}, tpl(day.photoCaption))),
          paperBlock(day));
        stage.replaceChildren(wrap);
      }, wait + (REDUCE ? 0 : 380));
    }
    stage.append(h('h2', { class: 'scene__title' }, tpl(day.title)), env, hint);
    return stage;
  };

  /* ---- FOTOS ---- */
  RENDER.photo = (day) => {
    const photos = (day.photos && day.photos.length) ? day.photos : [{ src: '' }];
    const rots = [-2.5, 2.2, -1.2, 3, -3, 1.6];
    const cards = photos.map((p, i) => h('figure', { class: 'polaroid', vars: { '--r': rots[i % rots.length] + 'deg' } },
      h('span', { class: 'tape' }), photoEl(p.src, p.caption || ''), h('figcaption', {}, tpl(p.caption || ''))));
    let order = photos.map((_, i) => i), busy = false;
    const multi = photos.length > 1;
    const counter = h('p', { class: 'counter' }, multi ? `1 / ${photos.length}` : '');
    const stack = h('div', { class: 'stack', 'data-multi': multi || null, role: multi ? 'button' : null, tabindex: multi ? '0' : null, 'aria-label': multi ? 'Ver la siguiente foto' : null }, cards);
    const layout = () => order.forEach((idx, pos) => { cards[idx].style.setProperty('--i', pos); cards[idx].style.zIndex = photos.length - pos; });
    layout();
    const next = () => {
      if (!multi || busy) return; busy = true;
      const top = cards[order[0]]; top.classList.add('is-flying');
      setTimeout(() => { order.push(order.shift()); top.classList.remove('is-flying'); layout(); counter.textContent = `${order[0] + 1} / ${photos.length}`; busy = false; }, REDUCE ? 0 : 420);
    };
    if (multi) { stack.addEventListener('click', next); stack.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); next(); } }); }
    return h('div', { class: 'scene', style: 'margin:0', 'data-filter': S.photoFilter },
      h('div', { class: S.photoFilter !== 'none' ? 'f-' + S.photoFilter : '' }, stack),
      multi && h('p', { class: 'hint' }, 'Toca la foto para ver la siguiente'), counter,
      day.note && h('p', { class: 'note' }, tpl(day.note)));
  };

  /* ---- VINILO + CANCIÓN ---- */
  const mmss = s => { s = Math.max(0, Math.floor(s || 0)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };

  RENDER.vinyl = (day, ctx) => {
    const filter = day.filter || 'sepia';
    const vinyl = h('div', { class: 'vinyl vcard__vinyl vinyl--spin is-paused' },
      h('div', { class: 'vinyl__label' }, h('span', {}, 'Stereo'), h('small', {}, 'Side A')));
    const spotify = !!day.spotify;

    let player = null, audioNote = null;
    if (!spotify && day.audio) {
      const audio = new Audio(); audio.preload = 'auto'; audio.src = day.audio;
      const btn = h('button', { class: 'vplay', type: 'button', 'aria-label': 'Reproducir', html: ICON.play });
      const fill = h('i'); const bar = h('div', { class: 'vbar' }, fill);
      const time = h('span', { class: 'vtime' }, '0:00');
      const setPlaying = on => { btn.innerHTML = on ? ICON.pause : ICON.play; btn.setAttribute('aria-label', on ? 'Pausa' : 'Reproducir'); vinyl.classList.toggle('is-paused', !on); };
      btn.addEventListener('click', () => { if (audio.paused) audio.play().catch(() => {}); else audio.pause(); });
      audio.addEventListener('play', () => setPlaying(true));
      audio.addEventListener('pause', () => setPlaying(false));
      audio.addEventListener('ended', () => { setPlaying(false); fill.style.width = '0'; });
      audio.addEventListener('timeupdate', () => { if (audio.duration) fill.style.width = (audio.currentTime / audio.duration * 100) + '%'; time.textContent = mmss(audio.currentTime); });
      audio.addEventListener('error', () => { setPlaying(false); audioNote.hidden = false; });
      bar.addEventListener('click', e => { if (!audio.duration) return; const r = bar.getBoundingClientRect(); audio.currentTime = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)) * audio.duration; });
      player = h('div', { class: 'vplayer' }, btn, bar, time);
      audioNote = h('p', { class: 'audio-note', hidden: true }, `Aquí sonará la canción (falta el archivo ${day.audio}).`);
      ctx.onClose(() => { audio.pause(); audio.removeAttribute('src'); audio.load(); });
      audio.play().catch(() => { /* el navegador pide un toque; queda el botón de play */ });
    } else {
      vinyl.classList.remove('is-paused'); // sin audio propio: el vinilo gira siempre
    }

    const card = h('div', { class: 'vcard' },
      vinyl,
      h('figure', { class: 'vcard__photo f-' + filter }, photoEl(day.photo)),
      h('div', { class: 'vcard__music' },
        h('div', { class: 'vcard__meta' },
          h('div', { class: 'art', html: ICON.note }),
          h('div', {}, h('b', {}, tpl(day.song || 'Canción')), h('span', {}, tpl(day.artist || '')))),
        day.lyrics && h('p', { class: 'vcard__lyrics' }, tpl(day.lyrics)),
        player),
      h('div', { class: 'vcard__sticker vcard__flower', html: STICKER.flower }),
      h('div', { class: 'vcard__sticker vcard__leaf', html: STICKER.leaf }),
      h('div', { class: 'vcard__sticker vcard__camera', html: STICKER.camera }),
      h('div', { class: 'vcard__sticker vcard__star', html: STICKER.star }));

    return h('div', { class: 'scene', style: 'margin:0' }, card,
      spotify && h('iframe', { class: 'spotify', src: `https://open.spotify.com/embed/track/${encodeURIComponent(day.spotify)}?utm_source=generator&theme=0`, height: '80', allow: 'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture', loading: 'lazy', title: 'Canción' }),
      audioNote,
      day.note && h('p', { class: 'note' }, tpl(day.note)));
  };

  /* ---- CUPÓN ---- */
  RENDER.coupon = (day, ctx) => {
    const n = ctx.n;
    const stamp = h('div', { class: 'coupon__stamp' }, 'Canjeado', h('small', {}, state.coupons[n] || ''));
    const waLink = () => S.whatsapp ? `https://wa.me/${String(S.whatsapp).replace(/\D/g, '')}?text=${encodeURIComponent(`Quiero canjear mi vale del día ${n}: "${tpl(day.coupon)}" 💌`)}` : null;
    const btn = h('button', { class: 'btn', type: 'button', onclick: redeem }, S.whatsapp ? 'Canjear por WhatsApp' : 'Canjear ahora');
    const again = h('button', { class: 'linkish', type: 'button', hidden: true, onclick: () => { const l = waLink(); if (l) window.open(l, '_blank', 'noopener'); } }, 'Recordárselo por WhatsApp');
    function mark() { stamp.classList.add('is-on'); btn.disabled = true; btn.textContent = 'Canjeado ✓'; if (S.whatsapp) again.hidden = false; }
    function redeem() {
      if (state.coupons[n]) return;
      state.coupons[n] = new Intl.DateTimeFormat('es', { day: 'numeric', month: 'short' }).format(now());
      save(); stamp.lastChild.textContent = state.coupons[n]; mark();
      ctx.burst(); setTimeout(() => ctx.burst(window.innerWidth * .3, window.innerHeight * .4, 80), 250);
      const l = waLink(); if (l) setTimeout(() => window.open(l, '_blank', 'noopener'), 900);
    }
    const el = h('div', { class: 'coupon' },
      h('div', { class: 'coupon__main' }, h('p', { class: 'coupon__eyebrow' }, 'Vale por'), h('p', { class: 'coupon__text' }, tpl(day.coupon))),
      h('div', { class: 'coupon__tear' }),
      h('div', { class: 'coupon__foot' },
        h('p', { class: 'coupon__who' }, `Para: ${S.herName} · De: ${S.fromName}`),
        day.terms && h('p', { class: 'coupon__terms' }, tpl(day.terms)), btn, again),
      stamp);
    if (state.coupons[n]) mark();
    return el;
  };

  /* ---- RAZONES ---- */
  RENDER.reasons = (day) => {
    const list = day.reasons || []; let i = 0;
    const heartsRow = h('div', { class: 'hearts' }, list.map(() => ico('heart')));
    const card = h('div', { class: 'reason-card' }, ico('heart'));
    const btn = h('button', { class: 'btn', type: 'button', onclick: next }, 'Descubrir una razón');
    const all = h('ul', { class: 'allreasons', hidden: true });
    function next() {
      if (i >= list.length) return;
      const text = tpl(list[i]); i++;
      card.replaceChildren(h('span', { class: 'reason-card__n' }, i), h('p', {}, text));
      heartsRow.children[i - 1].classList.add('is-on');
      if (i < list.length) btn.textContent = 'Otra razón ♥';
      else {
        btn.disabled = true; btn.textContent = 'Eso es todo… por hoy';
        if (day.finale) setTimeout(() => card.replaceChildren(h('p', {}, tpl(day.finale))), 2600);
        list.forEach((r, k) => all.append(h('li', { style: `animation-delay:${k * .12}s` }, h('b', {}, k + 1), tpl(r))));
        all.hidden = false;
      }
    }
    return h('div', { class: 'reasons' }, card, heartsRow, btn, all);
  };

  /* ---- QUIZ ---- */
  RENDER.quiz = (day) => {
    const qs = day.questions || []; let qi = 0, score = 0;
    const card = h('div', { class: 'quiz__card' });
    function show() {
      if (qi >= qs.length) return end();
      const q = qs[qi]; let answered = false;
      const fb = h('p', { class: 'quiz__fb' });
      const nextBtn = h('button', { class: 'btn', type: 'button', hidden: true, onclick: () => { qi++; show(); } }, qi === qs.length - 1 ? 'Ver resultado' : 'Siguiente');
      const opts = h('div', { class: 'quiz__opts' }, q.options.map((o, k) => h('button', {
        class: 'opt', type: 'button', onclick: e => {
          if (answered) return; answered = true;
          const ok = k === q.answer; if (ok) score++;
          [...opts.children].forEach((b, j) => { b.disabled = true; if (j === q.answer) b.classList.add('is-right'); });
          if (!ok) e.currentTarget.classList.add('is-wrong');
          fb.textContent = tpl(ok ? (q.right || '¡Correcto!') : (q.wrong || 'Casi…'));
          nextBtn.hidden = false;
        }
      }, tpl(o))));
      card.replaceChildren(h('p', { class: 'quiz__count' }, `Pregunta ${qi + 1} de ${qs.length}`), h('h3', { class: 'quiz__q' }, tpl(q.q)), opts, fb, nextBtn);
    }
    function end() {
      card.replaceChildren(h('p', { class: 'quiz__count', style: 'text-align:center' }, 'Tu resultado'),
        h('p', { class: 'quiz__score' }, `${score}/${qs.length}`),
        h('p', { class: 'quiz__fb', style: 'text-align:center;font-size:1.6rem' }, tpl(day.outro || '¡Gracias por jugar!')));
    }
    show();
    return h('div', { class: 'quiz' }, card);
  };

  /* ---- VIDEO ---- */
  RENDER.video = (day, ctx) => {
    const frame = h('div', { class: 'video-frame' }, h('span', { class: 'tape' }));
    const placeholder = () => h('div', { class: 'video-ph' }, ico('video'), 'Aquí irá tu video');
    if (day.youtube) {
      frame.append(h('iframe', { src: `https://www.youtube-nocookie.com/embed/${encodeURIComponent(day.youtube)}?rel=0&playsinline=1`, allow: 'accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen', allowfullscreen: true, title: 'Video' }));
    } else if (day.src) {
      const v = h('video', { controls: true, playsinline: true, preload: 'metadata', poster: day.poster || null });
      v.src = day.src;
      v.addEventListener('error', () => v.replaceWith(placeholder()));
      ctx.onClose(() => { v.pause(); });
      frame.append(v);
    } else frame.append(placeholder());
    return h('div', { class: 'scene', style: 'margin:0' }, frame, day.note && h('p', { class: 'note' }, tpl(day.note)));
  };

  /* ---- HISTORIA (días especiales) ---- */
  RENDER.story = (day, ctx) => {
    const slides = day.slides || []; let idx = 0, audio = null, soundOn = false;
    const root = h('div', { class: 'story' });
    const fx = createFX(root, 'petals'); ctx.onClose(() => fx.stop());
    const bars = h('div', { class: 'story__bars' }, slides.map(() => h('i', {}, h('b'))));
    const stage = h('div', { class: 'story__stage' });
    const counter = h('small', {}, '');
    const prevBtn = h('button', { class: 'iconbtn', type: 'button', 'aria-label': 'Anterior', onclick: () => go(-1) }, ico('prev'));
    const nextBtn = h('button', { class: 'iconbtn', type: 'button', 'aria-label': 'Siguiente', onclick: () => go(1) }, ico('next'));
    const sound = h('button', { class: 'iconbtn', type: 'button', 'aria-label': 'Música', hidden: !day.audio, onclick: toggleSound }, ico('volOn'));

    if (day.audio) {
      audio = new Audio(); audio.src = day.audio; audio.loop = true; audio.volume = .85; audio.preload = 'auto';
      audio.addEventListener('play', () => { soundOn = true; sound.replaceChildren(ico('volOn')); });
      audio.addEventListener('pause', () => { soundOn = false; sound.replaceChildren(ico('volOff')); });
      audio.addEventListener('error', () => { sound.hidden = true; });
      ctx.onClose(() => { audio.pause(); audio.removeAttribute('src'); audio.load(); });
      audio.play().catch(() => { sound.replaceChildren(ico('volOff')); });
    }
    function toggleSound() { if (!audio) return; if (audio.paused) audio.play().catch(() => {}); else audio.pause(); }

    const top = h('div', { class: 'story__top' }, bars,
      h('div', { class: 'story__row' },
        h('span', { class: 'viewer__badge' }, `Día ${ctx.n} · ${day.title || ''}`),
        h('div', { class: 'btns' }, sound, h('button', { class: 'iconbtn', type: 'button', 'aria-label': 'Cerrar', onclick: ctx.close }, ico('close')))));
    const nav = h('div', { class: 'story__nav' }, prevBtn, counter, nextBtn);

    function go(d) {
      const j = idx + d;
      if (j < 0 || j >= slides.length) return;
      idx = j; show();
    }

    const SLIDE = {
      title: s => h('div', { class: 'slide' },
        s.kicker && h('p', { class: 'kicker' }, tpl(s.kicker)),
        h('h3', { html: rich(s.title || '') }),
        s.text && h('p', { class: 'lead' }, tpl(s.text)),
        h('span', { class: 'orn', html: ICON.heart }),
        h('p', { class: 'tap' }, 'Toca para continuar')),

      counter: s => {
        const days = Math.max(0, dayDiff(now(), new Date(s.since + 'T00:00:00')));
        const targets = [days, days * 24, days * 1440];
        const nums = targets.map(() => h('b', {}, '0'));
        const t0 = performance.now(), dur = REDUCE ? 1 : 1800;
        (function anim(t) {
          const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
          nums.forEach((el, q) => { el.textContent = Math.round(targets[q] * e).toLocaleString('es'); });
          if (k < 1 && viewer) requestAnimationFrame(anim);
        })(t0);
        return h('div', { class: 'slide' },
          s.kicker && h('p', { class: 'kicker' }, tpl(s.kicker)),
          h('p', { class: 'bigcount' }, tpl(s.big || '')),
          h('div', { class: 'stats' }, ['días', 'horas', 'minutos'].map((l, q) => h('div', { class: 'stat' }, nums[q], h('span', {}, l)))),
          s.after && h('p', { class: 'lead' }, tpl(s.after)));
      },

      photo: (s, i) => h('div', { class: 'slide' },
        h('figure', { class: 'polaroid', vars: { '--r': (i % 2 ? 2.4 : -2.4) + 'deg', '--i': 0 } },
          h('span', { class: 'tape' }), photoEl(s.src, s.caption || ''), h('figcaption', {}, tpl(s.caption || ''))),
        s.text && h('p', { class: 'lead' }, tpl(s.text))),

      song: s => h('div', { class: 'slide' },
        h('div', { class: 'vinyl vinyl--spin' + (soundOn ? '' : ' is-paused') }, h('div', { class: 'vinyl__label' }, h('span', {}, 'Stereo'), h('small', {}, 'Side A'))),
        h('p', { class: 'song-title' }, tpl(s.title || '')), s.artist && h('p', { class: 'song-artist' }, tpl(s.artist)),
        s.lyrics && h('p', { class: 'lead' }, tpl(s.lyrics))),

      text: s => h('div', { class: 'slide' }, paperBlock(s)),

      final: s => {
        const gift = s.gift && h('div', { class: 'gift', hidden: true }, h('h4', {}, tpl(s.gift.title || '')), h('p', {}, tpl(s.gift.text || '')));
        const open = h('button', { class: 'btn', type: 'button', onclick: () => {
          open.hidden = true; if (gift) gift.hidden = false;
          ctx.burst(); setTimeout(() => ctx.burst(window.innerWidth * .25, window.innerHeight * .3, 90), 300); setTimeout(() => ctx.burst(window.innerWidth * .75, window.innerHeight * .3, 90), 550);
        } }, tpl(s.button || 'Abrir regalo'));
        return h('div', { class: 'slide' },
          h('h3', { html: rich(s.title || '') }),
          s.text && h('p', { class: 'lead' }, tpl(s.text)),
          gift ? [open, gift] : null,
          h('button', { class: 'btn btn--ghost', type: 'button', onclick: ctx.close }, 'Volver al calendario'));
      }
    };

    function show() {
      const s = slides[idx];
      stage.scrollTop = 0;
      stage.replaceChildren((SLIDE[s.kind] || SLIDE.text)(s, idx));
      [...bars.children].forEach((b, k) => { b.classList.toggle('is-done', k < idx); b.classList.toggle('is-active', k === idx); });
      counter.textContent = `${idx + 1} / ${slides.length}`;
      prevBtn.style.visibility = idx === 0 ? 'hidden' : 'visible';
      nextBtn.style.visibility = idx === slides.length - 1 ? 'hidden' : 'visible';
    }

    // tocar la pantalla: izquierda = atrás, resto = adelante
    stage.addEventListener('click', e => {
      if (e.target.closest('button,a,input,iframe,.paper,.gift')) return;
      const r = stage.getBoundingClientRect();
      go((e.clientX - r.left) / r.width < .3 ? -1 : 1);
    });
    const onKey = e => { if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); };
    document.addEventListener('keydown', onKey); ctx.onClose(() => document.removeEventListener('keydown', onKey));

    root.append(top, stage, nav);
    show();
    return root;
  };

  /* ========================================================= calendario / UI */
  const app = document.getElementById('app');
  let introFx = null, introDone = false;

  function buildIntro() {
    const intro = h('section', { class: 'intro', 'aria-label': 'Portada' },
      h('div', { class: 'vinyl intro__vinyl' }, h('div', { class: 'vinyl__label' }, h('span', {}, 'Para ti'), h('small', {}, `Diciembre ${S.year}`))),
      h('div', { class: 'intro__body' },
        h('p', { class: 'eyebrow' }, `Diciembre ${S.year}`),
        h('h1', {}, 'Calendario de ', h('em', {}, 'Adviento')),
        h('p', { class: 'intro__for' }, `para ${S.herName}`),
        h('button', { class: 'btn', type: 'button', onclick: enter }, 'Abrir'),
        h('p', { class: 'intro__small' }, '25 detalles · uno cada día · hasta Navidad')));
    introFx = createFX(intro, 'petals');
    function enter() {
      state.seenIntro = true; save();
      intro.classList.add('is-leaving');
      setTimeout(() => { intro.remove(); if (introFx) introFx.stop(); introFx = null; }, 1000);
      window.scrollTo(0, 0);
    }
    return intro;
  }

  const head = h('header', { class: 'cal-head' });
  const grid = h('div', { class: 'grid grid--in' });
  const calendar = h('main', { class: 'calendar' }, head, grid);

  function renderHead() {
    const t = sod(now());
    const d1 = doorDate(1), d25 = doorDate(25);
    const opened = Object.keys(state.opened).length;
    let status;
    if (t < d1) status = h('p', { class: 'cal-status' }, 'El calendario se abre el ', h('b', {}, '1 de diciembre'), '. Faltan ', h('b', {}, countdownText(1)), '.');
    else if (t > d25) status = h('p', { class: 'cal-status' }, h('b', {}, 'Feliz Navidad'), '. Aquí quedan guardados todos tus detalles.');
    else {
      const today = dayDiff(t, d1) + 1, left = 25 - today;
      const pending = !state.opened[today];
      status = h('p', { class: 'cal-status' }, 'Hoy es el ', h('b', {}, `día ${today}`), left > 0 ? ` · faltan ${left} ${left === 1 ? 'día' : 'días'} para Navidad.` : ' · ¡es Navidad!',
        pending ? ' Tienes un detalle esperándote 💌' : ' Ya abriste el de hoy 🥰');
    }
    head.replaceChildren(
      h('p', { class: 'eyebrow' }, `Diciembre ${S.year}`),
      h('h1', { class: 'cal-title' }, 'Calendario de ', h('em', {}, 'Adviento')),
      h('p', { class: 'cal-for' }, `para ${S.herName}`),
      status,
      h('div', { class: 'progress' }, h('div', { class: 'progress__bar' }, h('i', { style: `width:${opened / TOTAL * 100}%` })), h('small', {}, `${opened} de ${TOTAL} abiertos`)));
  }

  function door(n) {
    const day = DAYS[n - 1] || {};
    const st = stateOf(n), opened = !!state.opened[n], locked = !canOpen(n);
    const badge = day.badge ? ico(day.badge === 'heart' ? 'heart' : 'star') : null;
    const cls = ['door', opened && 'is-open', locked && 'is-locked', st === 'today' && !opened && 'is-today', day.badge && 'is-special', n === TOTAL && 'door--wide'].filter(Boolean).join(' ');
    let tag = '';
    if (locked) tag = short(n);
    else if (opened) tag = 'Abierto';
    else tag = st === 'today' ? 'Hoy' : 'Para abrir';
    const face = h('span', { class: 'door__face' },
      badge && h('span', { class: 'door__badge' }, badge),
      h('span', { class: 'door__num' }, n),
      opened ? h('span', { class: 'door__ico' }, ico(TYPE_ICON[day.type] || 'heart')) : (locked ? h('span', { class: 'door__ico' }, ico('lock')) : null),
      h('span', { class: 'door__tag' }, tag));
    return h('button', {
      class: cls, type: 'button', vars: { '--n': n }, 'data-day': n,
      'aria-label': `Día ${n}: ${locked ? 'bloqueado, se abre el ' + fmt(n) : (opened ? 'abierto' : 'disponible')}`,
      onclick: e => onDoor(n, e.currentTarget)
    }, face);
  }

  function onDoor(n, el) {
    if (!canOpen(n)) {
      el.classList.remove('is-shake'); void el.offsetWidth; el.classList.add('is-shake');
      toast(LOCKED_MSGS[n % LOCKED_MSGS.length](n));
      return;
    }
    state.opened[n] = state.opened[n] || Date.now(); save();
    openViewer(n);
  }

  function renderCalendar() {
    renderHead();
    const frag = document.createDocumentFragment();
    for (let n = 1; n <= TOTAL; n++) frag.append(door(n));
    grid.replaceChildren(frag);
    if (introDone) grid.classList.remove('grid--in'); // las puertas solo se animan al cargar
    else setTimeout(() => { introDone = true; grid.classList.remove('grid--in'); }, 1400);
  }

  /* ---- Modo vista previa (solo tú) ---- */
  function buildPreview() {
    const input = h('input', { type: 'date', value: `${S.year}-12-01`, min: `${S.year}-11-25`, max: `${S.year + 1}-01-05` });
    const setDate = v => { if (!v) return; const [y, m, d] = v.split('-').map(Number); fake = new Date(y, m - 1, d, 12, 0, 0); input.value = v; renderCalendar(); };
    const shift = k => { const base = fake ? new Date(fake) : now(); base.setDate(base.getDate() + k); setDate(`${base.getFullYear()}-${String(base.getMonth() + 1).padStart(2, '0')}-${String(base.getDate()).padStart(2, '0')}`); };
    input.addEventListener('change', () => setDate(input.value));
    return h('div', { class: 'preview' }, h('b', {}, 'Vista previa'), input,
      h('button', { type: 'button', onclick: () => shift(-1) }, '−1 día'), h('button', { type: 'button', onclick: () => shift(1) }, '+1 día'),
      h('button', { type: 'button', onclick: () => { fake = null; input.value = ''; renderCalendar(); } }, 'Hoy real'),
      h('button', { type: 'button', onclick: () => { state.opened = {}; state.coupons = {}; save(); renderCalendar(); } }, 'Reiniciar'));
  }

  /* ---- arranque ---- */
  document.title = S.title + (S.herName ? ' · ' + S.herName : '');
  createFX(document.getElementById('fx-main'), 'snow');
  renderCalendar();
  app.append(calendar);
  if (!state.seenIntro || params.get('intro') === '1') app.append(buildIntro());
  if (preview) document.body.append(buildPreview());

  // si la página queda abierta pasada la medianoche, se actualiza sola
  let lastKey = sod(now()).getTime();
  const tickDay = () => { const k = sod(now()).getTime(); if (k !== lastKey) { lastKey = k; if (!viewer) renderCalendar(); } };
  setInterval(tickDay, 30000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) tickDay(); });
})();
