/* Estus Training Hub: the catalogue shell on every page.
   Load in <head>, not deferred, after manual-data.js:
     <script src="manual-data.js"></script><script src="manual.js"></script>
   It sets light or dark before first paint, then once the page is parsed it draws:
   the top bar, the running head (call number, where it sits, Keep on my desk, Mark read,
   reading list context), the division tabs, the spine label on a guide's title block,
   the catalogue record card, nearby on the shelf, see also, the footer and
   Search the catalogue (/ or Ctrl+K). Read marks are "hub_done" and the desk is "m_pins",
   in this browser only. */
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
  var isHome = file === 'index.html', isBrowse = file === 'contents.html';
  root.setAttribute('data-sec', home ? home.s.n : 'home');

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function page(s) { return MAN.P[s]; }
  function done() { return get('hub_done', {}); }
  function isDone(s) { return !!done()[s]; }
  function trackable(s) { var k = page(s) && page(s).k; return k && k !== 'Builder' && k !== 'Handout'; }
  function pins() { var p = get('m_pins', null); return Array.isArray(p) ? p.filter(function (s) { return MAN.P[s]; }) : MAN.TOOLS.slice(); }
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function fmtDate(d) { if (!d) return ''; var p = d.split('-'); return parseInt(p[2], 10) + ' ' + MON[parseInt(p[1], 10) - 1] + ' ' + p[0]; }
  function call(s) { return MAN.CODE[s] + ' ' + MAN.CUT[s]; }
  function spine(s, cls) { return '<span class="m-spine' + (cls ? ' ' + cls : '') + '" aria-label="Call number ' + esc(call(s)) + '"><b>' + esc(MAN.CODE[s]) + '</b><i>' + esc(MAN.CUT[s]) + '</i></span>'; }
  function href(s, list) { return page(s).f + (list ? '?list=' + encodeURIComponent(list) : ''); }
  function suLink(h) { return '<a href="contents.html#su=' + encodeURIComponent(h) + '">' + esc(h) + '</a>'; }
  function listsWith(s) { return MAN.LISTS.filter(function (l) { return l.steps.some(function (st) { return st.p.indexOf(s) > -1; }); }); }
  function listSlugs(l) { var o = []; l.steps.forEach(function (st) { st.p.forEach(function (s) { if (o.indexOf(s) < 0) o.push(s); }); }); return o; }
  function stepDone(st) { return st.p.every(isDone); }
  function listProgress(l) { var n = l.steps.filter(stepDone).length; return { n: n, of: l.steps.length }; }

  /* see also: items sharing the most subject headings, outside this item's division */
  function seeAlso(s, max) {
    var mine = MAN.SU[s] || [], div = MAN.HOME[s] ? MAN.HOME[s].c : null;
    return MAN.ORDER.filter(function (o) { return o !== s && !(div && div.p.indexOf(o) > -1); })
      .map(function (o) { var shared = (MAN.SU[o] || []).filter(function (h) { return mine.indexOf(h) > -1; }); return { s: o, shared: shared }; })
      .filter(function (x) { return x.shared.length; })
      .sort(function (a, b) { return b.shared.length - a.shared.length || MAN.ORDER.indexOf(a.s) - MAN.ORDER.indexOf(b.s); })
      .slice(0, max || 4);
  }

  var SVG = {
    find: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/></svg>',
    sun: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
    moon: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>'
  };
  var MAC = /Mac|iPhone|iPad/.test(navigator.platform || '');

  /* ---------- top bar ---------- */
  function view() { var m = /(?:^|[#&])view=([a-z]+)/.exec(location.hash); return m ? m[1] : ''; }
  function topBar() {
    var h = document.createElement('header');
    h.className = 'm-top';
    var v = isBrowse ? view() : '';
    var items = [
      ['index.html', 'Catalogue', isHome],
      ['contents.html#view=subjects', 'Subjects', v === 'subjects'],
      ['contents.html#view=shelf', 'Shelf list', isBrowse && (v === 'shelf' || v === '')],
      ['contents.html#view=lists', 'Reading lists', v === 'lists']
    ];
    var nav = items.map(function (it) { return '<a href="' + it[0] + '"' + (it[2] ? ' aria-current="true"' : '') + '>' + it[1] + '</a>'; }).join('');
    h.innerHTML = '<div class="m-wrap">' +
      '<a class="m-brand" href="index.html" aria-label="Estus Health Training Hub catalogue"><span class="m-logo" aria-hidden="true"><i></i><b>ESTUS</b><small>HEALTH</small></span><span>Training Hub<br>Catalogue</span></a>' +
      '<nav class="m-nav" aria-label="Catalogue">' + nav + '</nav>' +
      '<div class="m-tools"><button type="button" class="m-find" aria-label="Search the catalogue (' + (MAC ? 'Cmd' : 'Ctrl') + '+K)">' + SVG.find + '<span>Search the catalogue</span><kbd>/</kbd></button>' +
      '<button type="button" class="m-icon m-theme"></button></div></div>';
    h.querySelector('.m-find').addEventListener('click', function () { openFind(); });
    var tb = h.querySelector('.m-theme');
    function paint() { var d = themeNow() === 'dark'; tb.innerHTML = d ? SVG.sun : SVG.moon; tb.setAttribute('aria-label', d ? 'Switch to light' : 'Switch to dark'); tb.title = tb.getAttribute('aria-label'); }
    tb.addEventListener('click', function () { var n = themeNow() === 'dark' ? 'light' : 'dark'; try { localStorage.setItem(TK, n); } catch (e) {} applyTheme(n); paint(); });
    paint();
    if (isBrowse) window.addEventListener('hashchange', function () { var nv = view(); [].forEach.call(h.querySelectorAll('.m-nav a'), function (a, i) { var on = i === 0 ? false : i === 1 ? nv === 'subjects' : i === 2 ? (nv === 'shelf' || nv === '') : nv === 'lists'; if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); }); });
    return h;
  }

  /* ---------- reading list context (?list=id) ---------- */
  var LIST = null;
  (function () {
    var m = /[?&]list=([a-z0-9-]+)/.exec(location.search); if (!m || !slug) return;
    var l = MAN.LISTS.filter(function (x) { return x.id === m[1]; })[0];
    var cur = slug === 'actgame' ? 'act' : slug;
    if (l && listSlugs(l).indexOf(cur) > -1) LIST = l;
  })();

  /* ---------- running head ---------- */
  function runHead() {
    var d = document.createElement('div');
    d.className = 'm-run';
    var p = page(slug), cur = slug === 'actgame' ? 'act' : slug;
    var crumb = spine(cur, 'sm') + '<span class="m-crumbt"><a href="contents.html#class=' + home.s.n + '">' + home.s.n + ' ' + esc(home.s.t) + '</a><i>/</i>' +
      (home.c.p.length > 1 ? '<a href="contents.html#class=' + home.s.n + '&div=' + home.c.n + '">' + home.c.n + ' ' + esc(home.c.t) + '</a><i>/</i>' : '') +
      '<b>' + esc(p.t) + '</b></span>';
    var acts = '<button type="button" class="m-btn sm m-pin" aria-pressed="false"></button>';
    if (trackable(cur)) acts += '<button type="button" class="m-btn sm m-done" aria-pressed="false"></button>';
    acts += '<a class="m-btn sm" href="#m-record">Catalogue record</a>';
    d.innerHTML = '<div class="m-wrap"><nav class="m-crumb" aria-label="Where this sits">' + crumb + '</nav><div class="m-acts">' + acts + '</div></div>';
    if (LIST) {
      var sl = listSlugs(LIST), i = sl.indexOf(cur), nx = sl[i + 1];
      var bar = document.createElement('div'); bar.className = 'm-listbar';
      bar.innerHTML = '<div class="m-wrap"><span class="m-label">Reading list</span><a href="contents.html#view=lists&list=' + LIST.id + '"><b>' + esc(LIST.t) + '</b></a><span class="m-label">Item ' + (i + 1) + ' of ' + sl.length + '</span>' +
        (nx ? '<a class="m-btn sm ink" href="' + href(nx, LIST.id) + '">Next on the list: ' + esc(page(nx).t) + ' &#8594;</a>' : '<span class="m-label">End of the list</span>') + '</div>';
      d.appendChild(bar);
    }

    var pin = d.querySelector('.m-pin');
    function paintPin() { var on = pins().indexOf(cur) > -1; pin.textContent = on ? 'On my desk ✓' : 'Keep on my desk'; pin.setAttribute('aria-pressed', on ? 'true' : 'false'); }
    pin.addEventListener('click', function () { var l = pins(), i = l.indexOf(cur); if (i > -1) l.splice(i, 1); else l.push(cur); put('m_pins', l); paintPin(); });
    paintPin();
    var db = d.querySelector('.m-done');
    if (db) {
      var paintDone = function () { var on = isDone(cur); db.setAttribute('aria-pressed', on ? 'true' : 'false'); db.textContent = on ? '✓ Read' : 'Mark read'; };
      db.addEventListener('click', function () { var v = done(); if (v[cur]) delete v[cur]; else v[cur] = 1; put('hub_done', v); paintDone(); paintTabs(); });
      paintDone();
    }
    return d;
  }

  /* ---------- division tabs ---------- */
  var tabsEl = null;
  function tabs() {
    if (home.c.p.length < 2) return null;
    tabsEl = document.createElement('nav');
    tabsEl.className = 'm-tabs'; tabsEl.setAttribute('aria-label', home.c.n + ' ' + home.c.t);
    paintTabs();
    return tabsEl;
  }
  function paintTabs() {
    if (!tabsEl) return;
    var cur = slug === 'actgame' ? 'act' : slug;
    tabsEl.innerHTML = '<div class="m-wrap"><span class="m-label">' + home.c.n + ' ' + esc(home.c.t) + '</span>' + home.c.p.map(function (s) {
      return '<a href="' + href(s, LIST && listSlugs(LIST).indexOf(s) > -1 ? LIST.id : '') + '"' + (s === cur ? ' aria-current="page"' : '') + '><small>' + esc(MAN.CODE[s]) + '</small>' + esc(page(s).t) + (isDone(s) ? ' <span class="ok" aria-label="read">✓</span>' : '') + '</a>';
    }).join('') + '</div>';
  }

  /* ---------- the catalogue record, nearby on the shelf, see also ---------- */
  function record(s) {
    var p = page(s), h = MAN.HOME[s], ls = listsWith(s);
    var tr = (MAN.SU[s] || []).map(function (x, i) { return (i + 1) + '. ' + suLink(x) + '.'; }).join(' ');
    return '<article class="m-card m-rec" id="m-record" aria-label="Catalogue record">' +
      '<div class="m-rec-top">' + spine(s) + '<div><h2 class="m-rec-t">' + esc(p.t) + '</h2><p class="m-rec-d">' + esc(p.d) + '</p></div></div>' +
      '<dl class="m-rec-f">' +
      '<div><dt>Call no.</dt><dd>' + esc(call(s)) + '</dd></div>' +
      '<div><dt>Class</dt><dd><a href="contents.html#class=' + h.s.n + '">' + h.s.n + ' ' + esc(h.s.t) + '</a> &rsaquo; <a href="contents.html#class=' + h.s.n + '&div=' + h.c.n + '">' + h.c.n + ' ' + esc(h.c.t) + '</a></dd></div>' +
      '<div><dt>Format</dt><dd><a href="contents.html#k=' + encodeURIComponent(p.k) + '">' + esc(p.k) + '</a></dd></div>' +
      '<div><dt>Audience</dt><dd>' + MAN.AU[s].map(function (a) { return '<a href="contents.html#au=' + encodeURIComponent(a) + '">' + esc(a) + '</a>'; }).join(', ') + '</dd></div>' +
      (p.acc ? '<div><dt>Added</dt><dd>' + fmtDate(p.acc) + '</dd></div>' : '') +
      (ls.length ? '<div><dt>Lists</dt><dd>' + ls.map(function (l) { return '<a href="contents.html#view=lists&list=' + l.id + '">' + esc(l.t) + '</a>'; }).join(', ') + '</dd></div>' : '') +
      '</dl>' +
      '<p class="m-rec-tr"><span class="m-label">Subjects</span> ' + tr + '</p>' +
      '<i class="m-hole" aria-hidden="true"></i></article>';
  }
  function shelf(s) {
    var i = MAN.ORDER.indexOf(s), from = Math.max(0, i - 2), to = Math.min(MAN.ORDER.length, from + 5);
    return '<ol class="m-shelf">' + MAN.ORDER.slice(from, to).map(function (o) {
      return '<li><a href="' + page(o).f + '"' + (o === s ? ' aria-current="page"' : '') + ' title="' + esc(call(o) + ' ' + page(o).t) + '">' + spine(o) + '<span>' + esc(page(o).t) + '</span></a></li>';
    }).join('') + '</ol>';
  }
  function backMatter() {
    var cur = slug === 'actgame' ? 'act' : slug;
    var sec = document.createElement('section'); sec.className = 'm-back'; sec.setAttribute('aria-label', 'Catalogue record and related items');
    var sa = seeAlso(cur, 4);
    sec.innerHTML = '<div class="m-wrap"><div class="m-back-g">' +
      '<div><p class="m-label">Catalogue record</p>' + record(cur) + '</div>' +
      '<div><p class="m-label">Nearby on the shelf</p>' + shelf(cur) +
      (sa.length ? '<p class="m-label" style="margin-top:26px">See also</p><ul class="m-see">' + sa.map(function (x) {
        return '<li><a href="' + page(x.s).f + '">' + spine(x.s, 'sm') + '<span><b>' + esc(page(x.s).t) + '</b><small>' + esc(x.shared.join(' · ')) + '</small></span></a></li>';
      }).join('') + '</ul>' : '') + '</div></div></div>';
    return sec;
  }

  /* ---------- footer ---------- */
  function footer() {
    var ft = document.createElement('footer'); ft.className = 'm-foot';
    ft.innerHTML = '<div class="m-wrap"><span>Estus Health Training Hub. Internal, for the Estus team.</span><span><a href="index.html">Catalogue</a> &middot; <a href="contents.html#view=subjects">Subjects</a> &middot; <a href="contents.html#view=shelf">Shelf list</a> &middot; <a href="contents.html#view=lists">Reading lists</a></span><span>Read marks and your desk save in this browser only.</span></div>';
    return ft;
  }

  /* ---------- search the catalogue ---------- */
  var ov, inp, body, res = [], hi = 0, last = null;
  var INDEX = Object.keys(MAN.P).filter(function (s) { return !MAN.P[s].hide; }).map(function (s) {
    var p = MAN.P[s], hm = MAN.HOME[s];
    return { s: s, t: p.t, d: p.d, f: p.f, c: call(s), where: hm ? hm.c.t : '',
      hay: (p.t + ' ' + p.d + ' ' + p.k + ' ' + p.w + ' ' + (MAN.SU[s] || []).join(' ') + ' ' + (hm ? hm.s.t + ' ' + hm.c.t : '') + ' ' + call(s)).toLowerCase() };
  });
  function words(q) { return q.toLowerCase().split(/\s+/).filter(Boolean); }
  function search(q) {
    var w = words(q); if (!w.length) return [];
    return INDEX.filter(function (x) { return w.every(function (t) { return x.hay.indexOf(t) > -1; }); })
      .sort(function (a, b) { var q0 = w[0], at = a.t.toLowerCase(), bt = b.t.toLowerCase(); return (at.indexOf(q0) === 0 ? 0 : at.indexOf(q0) > -1 ? 1 : 2) - (bt.indexOf(q0) === 0 ? 0 : bt.indexOf(q0) > -1 ? 1 : 2) || MAN.ORDER.indexOf(a.s) - MAN.ORDER.indexOf(b.s); });
  }
  function subjectHits(q) {
    var w = words(q); if (!w.length) return [];
    return Object.keys(MAN.SUBJECTS).filter(function (h) { var l = h.toLowerCase(); return w.every(function (t) { return l.indexOf(t) > -1; }); });
  }
  function suCount(h) { return MAN.ORDER.filter(function (s) { return (MAN.SU[s] || []).indexOf(h) > -1; }).length; }
  function row(x, i) { return '<li><a href="' + x.f + '"' + (i === hi ? ' class="on"' : '') + '><span class="c">' + esc(x.c) + '</span><b>' + esc(x.t) + '</b><i>' + esc(x.where) + '</i><span>' + esc(x.d) + '</span></a></li>'; }
  function draw() {
    var q = inp.value.trim(); hi = 0;
    if (!q) {
      res = pins().map(function (s) { return INDEX.filter(function (x) { return x.s === s; })[0]; }).filter(Boolean);
      body.innerHTML = '<p class="m-label m-pal-h">On your desk</p><ul class="m-res">' + res.map(row).join('') + '</ul><p class="m-label m-pal-h">Search ' + INDEX.length + ' items by title, subject, format, audience or call number. Enter opens. Esc closes.</p>';
      return;
    }
    res = search(q);
    var sh = subjectHits(q).slice(0, 4);
    var subs = sh.length ? '<p class="m-label m-pal-h">Subject headings</p><ul class="m-res m-res-su">' + sh.map(function (h) {
      return '<li><a href="contents.html#su=' + encodeURIComponent(h) + '"><span class="c">SU</span><b>' + esc(h) + '</b><i>' + suCount(h) + ' items</i><span>' + esc(MAN.SUBJECTS[h]) + '</span></a></li>';
    }).join('') + '</ul>' : '';
    var all = '<p class="m-pal-h"><a class="m-label" href="contents.html#q=' + encodeURIComponent(q) + '">See all results with filters &#8594;</a></p>';
    body.innerHTML = (res.length ? '<p class="m-label m-pal-h">Items</p><ul class="m-res">' + res.slice(0, 30).map(row).join('') + '</ul>' : '') + subs +
      (!res.length && !sh.length ? '<p class="m-none">Nothing in the catalogue matches. Try another word, or browse the subjects.</p>' : all);
    mark();
  }
  function mark() { var a = body.querySelectorAll('.m-res a'); a.forEach(function (el, i) { el.classList.toggle('on', i === hi); }); if (a[hi]) a[hi].scrollIntoView({ block: 'nearest' }); }
  function build() {
    ov = document.createElement('div'); ov.className = 'm-ov'; ov.hidden = true;
    ov.innerHTML = '<div class="m-pal" role="dialog" aria-modal="true" aria-label="Search the catalogue"><div class="m-pal-top">' + SVG.find +
      '<input type="search" placeholder="Title, subject, format or call number" aria-label="Search the catalogue" autocomplete="off" spellcheck="false"><button type="button" class="m-btn sm">Close</button></div><div class="m-pal-b"></div></div>';
    document.body.appendChild(ov);
    inp = ov.querySelector('input'); body = ov.querySelector('.m-pal-b');
    inp.addEventListener('input', draw);
    inp.addEventListener('keydown', function (e) {
      var n = body.querySelectorAll('.m-res a').length; if (!n) return;
      if (e.key === 'ArrowDown') { hi = Math.min(hi + 1, n - 1); mark(); e.preventDefault(); }
      else if (e.key === 'ArrowUp') { hi = Math.max(hi - 1, 0); mark(); e.preventDefault(); }
      else if (e.key === 'Enter') { var a = body.querySelectorAll('.m-res a')[hi]; if (a) { closeFind(); location.href = a.getAttribute('href'); e.preventDefault(); } }
    });
    ov.querySelector('.m-btn').addEventListener('click', closeFind);
    ov.addEventListener('click', function (e) { if (e.target === ov) closeFind(); });
  }
  function openFind(q) { if (!ov) build(); last = document.activeElement; inp.value = q || ''; draw(); ov.hidden = false; root.style.overflow = 'hidden'; setTimeout(function () { inp.focus(); }, 0); }
  function closeFind() { if (!ov || ov.hidden) return; ov.hidden = true; root.style.overflow = ''; if (last && last.focus) last.focus(); }
  document.addEventListener('keydown', function (e) {
    var t = e.target, typing = t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
    if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey)) { e.preventDefault(); ov && !ov.hidden ? closeFind() : openFind(); return; }
    if (e.key === '/' && !typing && !e.metaKey && !e.ctrlKey && !e.altKey) { e.preventDefault(); var box = document.querySelector('[data-search]'); if (box) box.focus(); else openFind(); return; }
    if (e.key === 'Escape' && ov && !ov.hidden) { e.preventDefault(); closeFind(); }
  });

  /* ---------- section rail: light up the section you are reading ---------- */
  function rail() {
    var links = [].slice.call(document.querySelectorAll('.g-rail a[href^="#"]')); if (!links.length || !('IntersectionObserver' in window)) return;
    /* move only the rail sideways; never scroll the page, or it fights the reader's own scrolling */
    var bar = links[0].parentNode, pending = null;
    function slide(a) {
      if (pending) cancelAnimationFrame(pending);
      pending = requestAnimationFrame(function () {
        pending = null;
        var l = a.offsetLeft - bar.offsetLeft, r = l + a.offsetWidth;
        if (l < bar.scrollLeft) bar.scrollLeft = l - 12;
        else if (r > bar.scrollLeft + bar.clientWidth) bar.scrollLeft = r - bar.clientWidth + 12;
      });
    }
    var map = {}; links.forEach(function (a) { var el = document.getElementById(a.getAttribute('href').slice(1)); if (el) map[el.id] = a; });
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) { if (en.isIntersecting) { links.forEach(function (a) { a.classList.remove('on'); }); var a = map[en.target.id]; if (a) { a.classList.add('on'); slide(a); } } });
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
      var cur = slug === 'actgame' ? 'act' : slug;
      b.insertBefore(runHead(), first);
      var tb = tabs(); if (tb) b.insertBefore(tb, first);
      var hero = document.querySelector('.g-hero .g-wrap > div');
      if (hero) { var c = document.createElement('div'); c.className = 'm-code'; c.innerHTML = spine(cur) + '<small>' + esc(page(cur).k) + '<br>' + esc(home.c.n + ' ' + home.c.t) + '</small>'; hero.insertBefore(c, hero.firstChild); }
      document.title = page(slug).t + ' · ' + call(cur) + ' · Estus Training Hub';
    }
    [].forEach.call(document.querySelectorAll('.g-side'), function (ol) {
      var ns = [].map.call(ol.querySelectorAll('.n'), function (n) { return parseInt(n.textContent, 10); });
      var seq = ns.length > 1 && ns.every(function (v, i) { return v === i + 1; });
      ol.setAttribute('data-label', seq ? 'Procedure' : 'At a glance');
      [].forEach.call(ol.querySelectorAll('.n'), function (n) { if (/^\d$/.test(n.textContent.trim())) n.textContent = '0' + n.textContent.trim(); });
    });
    if (slug && home) b.appendChild(backMatter());
    b.appendChild(footer());
    rail();
    window.dispatchEvent(new Event('manual:ready'));
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();

  /* for the catalogue home and the browse page */
  MAN.done = done; MAN.isDone = isDone; MAN.pins = pins; MAN.setPins = function (l) { put('m_pins', l); }; MAN.trackable = trackable;
  MAN.openFind = openFind; MAN.esc = esc; MAN.spine = spine; MAN.call = call; MAN.fmtDate = fmtDate; MAN.seeAlso = seeAlso;
  MAN.search = search; MAN.subjectHits = subjectHits; MAN.suCount = suCount; MAN.listSlugs = listSlugs; MAN.listProgress = listProgress;
  MAN.stepDone = stepDone; MAN.href = href; MAN.listsWith = listsWith;
})();
