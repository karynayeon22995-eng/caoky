(() => {
  'use strict';
  const root = document.documentElement;

  /* ---------- Language (VI / EN) ---------- */
  const KEY = 'ky-home-lang';
  const titles = {
    vi: 'Dương Lê Cao Kỳ — Video Editor & Content Producer',
    en: 'Dương Lê Cao Kỳ — Video Editor & Content Producer'
  };
  const read = () => { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
  const write = lang => { try { localStorage.setItem(KEY, lang); } catch (e) { /* ignore */ } };

  const setLang = (lang, save) => {
    if (lang !== 'vi' && lang !== 'en') lang = 'vi';
    root.dataset.lang = lang;
    root.lang = lang;
    document.title = titles[lang];
    document.querySelectorAll('[data-set-lang]').forEach(btn => {
      btn.setAttribute('aria-pressed', String(btn.dataset.setLang === lang));
    });
    if (save) write(lang);
  };
  document.querySelectorAll('[data-set-lang]').forEach(btn => {
    btn.addEventListener('click', () => setLang(btn.dataset.setLang, true));
  });
  setLang(read() || 'vi', false);

  /* ---------- Video cards (from home-data.js) ---------- */
  const make = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  };
  const card = (video, eager) => {
    const el = make('article', 'video-card');
    const cover = make('a', 'video-cover');
    cover.href = video.url;
    cover.target = '_blank';
    cover.rel = 'noopener noreferrer';
    // The title link below is the keyboard/screen-reader target; the cover is a mouse/touch shortcut.
    cover.tabIndex = -1;
    cover.setAttribute('aria-hidden', 'true');
    const img = make('img');
    img.src = video.thumbnail;
    img.alt = '';
    img.loading = eager ? 'eager' : 'lazy';
    img.decoding = 'async';
    const play = make('span', 'play-icon');
    play.setAttribute('aria-hidden', 'true');
    cover.append(img, play);
    if (video.duration) cover.append(make('span', 'duration', video.duration));

    const meta = make('p', 'video-meta', homeChannels[video.channel]);
    const h3 = make('h3');
    const link = make('a');
    link.href = video.url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    const vi = make('span', '', video.titleVi || video.title); vi.lang = 'vi';
    const en = make('span', '', video.title); en.lang = 'en';
    link.append(vi, en);
    h3.append(link);
    el.append(cover, meta, h3);
    return el;
  };

  // One workplace = its first 3 featured videos (see home-data.js)
  document.querySelectorAll('[data-work-videos]').forEach(container => {
    const channel = container.dataset.workVideos;
    const items = homeVideos
      .filter(v => v.channel === channel && v.featured !== false)
      .slice(0, 3);
    if (!items.length) return;
    const grid = make('div', 'video-grid ' + (items[0].platform === 'tiktok' ? 'is-tt' : 'is-yt'));
    items.forEach(v => grid.append(card(v, false)));
    container.append(grid);
  });

  /* ---------- Scroll-spy for the top bar ---------- */
  const links = [...document.querySelectorAll('[data-spy]')];
  const sections = links.map(a => document.getElementById(a.dataset.spy)).filter(Boolean);
  if ('IntersectionObserver' in window && sections.length) {
    const spy = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        links.forEach(a => a.classList.toggle('is-active', a.dataset.spy === entry.target.id));
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    sections.forEach(s => spy.observe(s));
  }

  /* ---------- CV menu: close on outside click / Escape ---------- */
  const menu = document.querySelector('.cv-menu');
  if (menu) {
    document.addEventListener('click', e => { if (!menu.contains(e.target)) menu.open = false; });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') menu.open = false; });
  }

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
