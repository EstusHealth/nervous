/* Estus Training Manual: the shell on every page.
   Load in <head>, not deferred, after manual-data.js:
     <script src="manual-data.js"></script><script src="manual.js"></script>
   It sets light or dark before first paint, then once the page is parsed it draws:
   the top bar, the running head (where you are, Pin, Mark done, Next), chapter tabs,
   the page code on a guide's title block, the section rail highlight, the footer and
   Find anything (/ or Ctrl+K). Progress is "hub_done" and pins are "m_pins", in this browser only. */
(function () {
  var MAN = window.MANUAL; if (!MAN) return;
  var root = document.documentElement;

  /* ---------- storage ---------- */
  function get(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function put(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

  /* ---------- theme, before paint ---------- */
  var TK = 'hub_theme';
  function themeSaved() { try { return localStorage.getItem(TK); } catch (e) { return null; } }
  var mq = window.matchMedia ? matchMedia('(prefers-color-scheme: dark)') : null;
  function applyTheme(v) { if (v === 'light' || v === 'dark') root.setAttribute('data-theme', v); else root.removeAttribute('data-theme'); }
  function themeNow() { var a = root.getAttribute('data-theme'); return a || (mq && mq.matches ? 'dark' : 'light'); }
  applyTheme(themeSaved());

  /* ---------- where am I ---------- */
  var file = (location.pathname.split('/').pop() || 'index.html');
  if (!/\.html$/.test(file)) file = (file || 'index') + '.html';
  var slug = MAN.BYFILE[file] || null;
  var home = slug ? MAN.HOME[slug] : null;
  var isToday = file === 'index.html', isContents = file === 'contents.html';
  var secN = home ? home.s.n : (isToday ? '00' : null);
  if (secN) root.setAttribute('data-sec', secN);

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function page(s) { return MAN.P[s]; }
  function done() { return get('hub_done', {}); }
  function isDone(s) { return !!done()[s]; }
  function trackable(s) { var k = page(s) && page(s).k; return k && k !== 'Builder' && k !== 'Handout'; }
  function pins() { var p = get('m_pins', null); return Array.isArray(p) ? p.filter(function (s) { return MAN.P[s]; }) : MAN.TOOLS.slice(); }

  var SVG = {
    find: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg>',
    sun: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    moon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>'
  };
  var MAC = /Mac|iPhone|iPad/.test(navigator.platform || '');

  /* ---------- top bar ---------- */
  function topBar() {
    var h = document.createElement('header');
    h.className = 'm-top';
    var nav = '<a href="index.html"' + (isToday ? ' aria-current="true"' : '') + '><b>00</b>Today</a>' +
      MAN.SECTIONS.map(function (s) {
        return '<a href="contents.html#s' + s.n + '"' + (secN === s.n ? ' aria-current="true"' : '') + '><b>' + s.n + '</b>' + esc(s.t) + '</a>';
      }).join('');
    h.innerHTML = '<div class="m-wrap">' +
      '<a class="m-brand" href="index.html"><b>ESTUS</b><span>TRAINING MANUAL</span></a>' +
      '<nav class="m-nav" aria-label="Manual sections">' + nav + '</nav>' +
      '<div class="m-tools"><button type="button" class="m-find" aria-label="Find anything (' + (MAC ? 'Cmd' : 'Ctrl') + '+K)">' + SVG.find + '<span>Find anything</span><kbd>/</kbd></button>' +
      '<button type="button" class="m-icon m-theme"></button></div></div>';
    h.querySelector('.m-find').addEventListener('click', openFind);
    var tb = h.querySelector('.m-theme');
    function paint() { var d = themeNow() === 'dark'; tb.innerHTML = d ? SVG.sun : SVG.moon; tb.setAttribute('aria-label', d ? 'Switch to light' : 'Switch to dark'); tb.title = tb.getAttribute('aria-label'); }
    tb.addEventListener('click', function () { var n = themeNow() === 'dark' ? 'light' : 'dark'; try { localStorage.setItem(TK, n); } catch (e) {} applyTheme(n); paint(); });
    paint();
    return h;
  }

  /* ---------- running head ---------- */
  function nextOf(s) { var i = MAN.ORDER.indexOf(s); return i > -1 && i < MAN.ORDER.length - 1 ? MAN.ORDER[i + 1] : null; }
  function prevOf(s) { var i = MAN.ORDER.indexOf(s); return i > 0 ? MAN.ORDER[i - 1] : null; }

  function runHead() {
    var d = document.createElement('div');
    d.className = 'm-run';
    var p = page(slug), code = MAN.CODE[slug], nx = nextOf(slug);
    var crumb = '<a href="contents.html#s' + home.s.n + '">' + home.s.n + ' ' + esc(home.s.t) + '</a><i>/</i>' +
      (home.c.p.length > 1 ? '<a href="contents.html#c' + home.c.n + '">' + home.c.n + ' ' + esc(home.c.t) + '</a><i>/</i>' : '') +
      '<b>' + code + ' ' + esc(p.t) + '</b>';
    var acts = '<button type="button" class="m-btn sm m-pin" aria-pressed="false"></button>';
    if (trackable(slug)) acts += '<button type="button" class="m-btn sm m-done" aria-pressed="false"></button>';
    if (nx) acts += '<a class="m-btn sm ink" href="' + page(nx).f + '">Next: ' + esc(page(nx).t) + ' &#8594;</a>';
    d.innerHTML = '<div class="m-wrap"><nav class="m-crumb" aria-label="You are here">' + crumb + '</nav><div class="m-acts">' + acts + '</div></div>';

    var pin = d.querySelector('.m-pin');
    function paintPin() { var on = pins().indexOf(slug) > -1; pin.setAttribute('aria-pressed', 'false'); pin.textContent = on ? 'Unpin from Today' : 'Pin to Today'; }
    pin.addEventListener('click', function () { var l = pins(), i = l.indexOf(slug); if (i > -1) l.splice(i, 1); else l.push(slug); put('m_pins', l); paintPin(); });
    paintPin();
    var db = d.querySelector('.m-done');
    if (db) {
      var paintDone = function () { var on = isDone(slug); db.setAttribute('aria-pressed', on ? 'true' : 'false'); db.textContent = on ? '✓ Done' : 'Mark done'; };
      db.addEventListener('click', function () { var v = done(); if (v[slug]) delete v[slug]; else v[slug] = 1; put('hub_done', v); paintDone(); paintTabs(); });
      paintDone();
    }
    return d;
  }

  /* ---------- chapter tabs ---------- */
  var tabsEl = null;
  function tabs() {
    if (home.c.p.length < 2) return null;
    tabsEl = document.createElement('nav');
    tabsEl.className = 'm-tabs'; tabsEl.setAttribute('aria-label', home.c.t);
    paintTabs();
    return tabsEl;
  }
  function paintTabs() {
    if (!tabsEl) return;
    var cur = slug === 'actgame' ? 'act' : slug;
    tabsEl.innerHTML = '<div class="m-wrap"><span class="m-label">' + home.c.n + ' ' + esc(home.c.t) + '</span>' + home.c.p.map(function (s, i) {
      return '<a href="' + page(s).f + '"' + (s === cur ? ' aria-current="page"' : '') + '><small>' + MAN.CODE[s] + '</small>' + esc(page(s).t) + (isDone(s) ? ' <span class="ok" aria-label="done">✓</span>' : '') + '</a>';
    }).join('') + '</div>';
  }

  /* ---------- footer ---------- */
  function footer() {
    var f = document.createDocumentFragment();
    if (slug) {
      var pv = prevOf(slug), nx = nextOf(slug);
      var pn = document.createElement('nav'); pn.className = 'm-pn'; pn.setAttribute('aria-label', 'Previous and next');
      pn.innerHTML = '<div class="m-wrap">' +
        (pv ? '<a href="' + page(pv).f + '"><span class="m-label">&#8592; ' + MAN.CODE[pv] + '</span><b>' + esc(page(pv).t) + '</b></a>' : '<span></span>') +
        (nx ? '<a href="' + page(nx).f + '"><span class="m-label">' + MAN.CODE[nx] + ' &#8594;</span><b>' + esc(page(nx).t) + '</b></a>' : '') + '</div>';
      f.appendChild(pn);
    }
    var ft = document.createElement('footer'); ft.className = 'm-foot';
    var more = slug ? '<div class="more"><span class="m-label">' + home.s.n + ' ' + esc(home.s.t) + ':</span>' + home.s.ch.map(function (c) {
      return '<a href="' + page(c.p[0]).f + '"' + (c === home.c ? ' aria-current="page"' : '') + '>' + c.n + ' ' + esc(c.t) + '</a>';
    }).join('') + '</div>' : '';
    ft.innerHTML = '<div class="m-wrap">' + more + '<span>Estus Health Training Manual. Internal, for the Estus team.</span><span><a href="contents.html">Contents</a> &middot; <a href="index.html">Today</a></span><span>Ticks, pins and drafts save in this browser only.</span></div>';
    f.appendChild(ft);
    return f;
  }

  /* ---------- find anything ---------- */
  var ov, inp, body, res = [], hi = 0, last = null;
  var INDEX = Object.keys(MAN.P).filter(function (s) { return !MAN.P[s].hide; }).map(function (s) {
    var p = MAN.P[s], hm = MAN.HOME[s];
    return { s: s, t: p.t, d: p.d, f: p.f, c: MAN.CODE[s], where: hm ? hm.s.t : '', hay: (p.t + ' ' + p.d + ' ' + p.k + ' ' + p.w + ' ' + (hm ? hm.s.t + ' ' + hm.c.t : '') + ' ' + MAN.CODE[s]).toLowerCase() };
  });
  function search(q) {
    var w = q.toLowerCase().split(/\s+/).filter(Boolean);
    return INDEX.filter(function (x) { return w.every(function (t) { return x.hay.indexOf(t) > -1; }); })
      .sort(function (a, b) { var q0 = w[0], at = a.t.toLowerCase(), bt = b.t.toLowerCase(); return (at.indexOf(q0) === 0 ? 0 : at.indexOf(q0) > -1 ? 1 : 2) - (bt.indexOf(q0) === 0 ? 0 : bt.indexOf(q0) > -1 ? 1 : 2); });
  }
  function row(x, i) { return '<li><a href="' + x.f + '"' + (i === hi ? ' class="on"' : '') + '><span class="c">' + x.c + '</span><b>' + esc(x.t) + '</b><i>' + esc(x.where) + '</i><span>' + esc(x.d) + '</span></a></li>'; }
  function draw() {
    var q = inp.value.trim(); hi = 0;
    if (!q) {
      res = pins().map(function (s) { return INDEX.filter(function (x) { return x.s === s; })[0]; }).filter(Boolean);
      body.innerHTML = '<p class="m-label m-pal-h">Your pinned tools</p><ul class="m-res">' + res.map(row).join('') + '</ul><p class="m-label m-pal-h">Type to search all ' + INDEX.length + ' pages. Enter opens. Esc closes.</p>';
      return;
    }
    res = search(q);
    body.innerHTML = res.length ? '<ul class="m-res">' + res.slice(0, 30).map(row).join('') + '</ul>' : '<p class="m-none">Nothing matches. Try another word.</p>';
  }
  function mark() { var a = body.querySelectorAll('.m-res a'); a.forEach(function (el, i) { el.classList.toggle('on', i === hi); }); if (a[hi]) a[hi].scrollIntoView({ block: 'nearest' }); }
  function build() {
    ov = document.createElement('div'); ov.className = 'm-ov'; ov.hidden = true;
    ov.innerHTML = '<div class="m-pal" role="dialog" aria-modal="true" aria-label="Find anything"><div class="m-pal-top">' + SVG.find +
      '<input type="search" placeholder="Find a page, tool or topic" aria-label="Find a page, tool or topic" autocomplete="off" spellcheck="false"><button type="button" class="m-btn sm">Close</button></div><div class="m-pal-b"></div></div>';
    document.body.appendChild(ov);
    inp = ov.querySelector('input'); body = ov.querySelector('.m-pal-b');
    inp.addEventListener('input', draw);
    inp.addEventListener('keydown', function (e) {
      var n = body.querySelectorAll('.m-res a').length; if (!n) return;
      if (e.key === 'ArrowDown') { hi = Math.min(hi + 1, n - 1); mark(); e.preventDefault(); }
      else if (e.key === 'ArrowUp') { hi = Math.max(hi - 1, 0); mark(); e.preventDefault(); }
      else if (e.key === 'Enter') { var a = body.querySelectorAll('.m-res a')[hi]; if (a) { location.href = a.getAttribute('href'); e.preventDefault(); } }
    });
    ov.querySelector('.m-btn').addEventListener('click', closeFind);
    ov.addEventListener('click', function (e) { if (e.target === ov) closeFind(); });
  }
  function openFind() { if (!ov) build(); last = document.activeElement; inp.value = ''; draw(); ov.hidden = false; root.style.overflow = 'hidden'; setTimeout(function () { inp.focus(); }, 0); }
  function closeFind() { if (!ov || ov.hidden) return; ov.hidden = true; root.style.overflow = ''; if (last && last.focus) last.focus(); }
  document.addEventListener('keydown', function (e) {
    var t = e.target, typing = t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
    if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey)) { e.preventDefault(); ov && !ov.hidden ? closeFind() : openFind(); return; }
    if (e.key === '/' && !typing && !e.metaKey && !e.ctrlKey && !e.altKey) { e.preventDefault(); openFind(); return; }
    if (e.key === 'Escape' && ov && !ov.hidden) { e.preventDefault(); closeFind(); }
  });

  /* ---------- section rail: light up the section you are reading ---------- */
  function rail() {
    var links = [].slice.call(document.querySelectorAll('.g-rail a[href^="#"]')); if (!links.length || !('IntersectionObserver' in window)) return;
    var map = {}; links.forEach(function (a) { var el = document.getElementById(a.getAttribute('href').slice(1)); if (el) map[el.id] = a; });
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { links.forEach(function (a) { a.classList.remove('on'); }); var a = map[en.target.id]; if (a) { a.classList.add('on'); a.scrollIntoView({ block: 'nearest', inline: 'nearest' }); } } });
    }, { rootMargin: '-30% 0px -60% 0px' });
    Object.keys(map).forEach(function (id) { io.observe(document.getElementById(id)); });
  }

  /* ---------- mount ---------- */
  function mount() {
    if (document.querySelector('.m-top')) return;
    var b = document.body;
    var skip = document.createElement('a'); skip.className = 'm-skip'; skip.href = '#main'; skip.textContent = 'Skip to content';
    var main = document.querySelector('main, .g-root, [data-main]');
    if (main && !main.id) main.id = 'main';
    var first = b.firstChild;
    b.insertBefore(skip, first);
    b.insertBefore(topBar(), first);
    if (slug && home) {
      b.insertBefore(runHead(), first);
      var tb = tabs(); if (tb) b.insertBefore(tb, first);
      var hero = document.querySelector('.g-hero .g-wrap > div');
      if (hero) { var c = document.createElement('span'); c.className = 'm-code'; c.innerHTML = MAN.CODE[slug] + '<small>' + esc(page(slug).k).toUpperCase() + '</small>'; hero.insertBefore(c, hero.firstChild); }
      document.title = MAN.CODE[slug] + ' ' + page(slug).t + ' · Estus Training Manual';
    }
    [].forEach.call(document.querySelectorAll('.g-side'), function (ol) {
      var ns = [].map.call(ol.querySelectorAll('.n'), function (n) { return parseInt(n.textContent, 10); });
      var seq = ns.length > 1 && ns.every(function (v, i) { return v === i + 1; });
      ol.setAttribute('data-label', seq ? 'Procedure' : 'At a glance');
      [].forEach.call(ol.querySelectorAll('.n'), function (n) { if (/^\d$/.test(n.textContent.trim())) n.textContent = '0' + n.textContent.trim(); });
    });
    b.appendChild(footer());
    rail();
    window.dispatchEvent(new Event('manual:ready'));
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();

  /* for Today and Contents */
  MAN.done = done; MAN.isDone = isDone; MAN.pins = pins; MAN.setPins = function (l) { put('m_pins', l); }; MAN.trackable = trackable; MAN.openFind = openFind; MAN.esc = esc;
})();
