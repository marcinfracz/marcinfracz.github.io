/* v1 (Dec 14): "?" quick guide. Dims the page and spotlights one spot at a time.
   Home (index.html), the Career timeline and its role pages. Plain JS, no library.
   Next/Back, arrow keys, Esc or a click on the dimmed page to leave. */
(function () {
  var isHome = !!document.getElementById('welcome');
  var isTimeline = !!document.getElementById('layer') && !!document.getElementById('modal');
  var isOffice = !isHome && !!document.getElementById('gl') && !!document.getElementById('ctl');
  if (!isHome && !isTimeline && !isOffice) return;

  var touch = matchMedia('(hover: none), (pointer: coarse)').matches;
  var tap = touch ? 'Tap' : 'Click';
  var SEEN = isOffice ? 'mf-guide-seen-office-v1' : 'mf-guide-seen-v1';

  /* ---------- styles ---------- */
  var css = document.createElement('style');
  css.textContent =
    '.gd-q{position:relative}' +
    '.gd-q svg{display:block}' +
    '#ctl .gd-q{position:relative}#ctl .gd-q.gd-hi::after{border-color:rgba(170,210,255,.9);border-radius:13px}' +
    /* Dec 18: a soft ring now and then (4 times, about 9 s apart) for first-time visitors; it rests at opacity 0, so nothing stays lit */
    '.gd-q.gd-hi::after{content:"";position:absolute;inset:-2px;border-radius:999px;border:1.5px solid rgba(37,99,235,.75);opacity:0;animation:gdPing 9s ease-out 2s 4;pointer-events:none}' +
    '@keyframes gdPing{0%{transform:scale(.92);opacity:0}5%{opacity:.8}22%,100%{transform:scale(1.3);opacity:0}}' +
    '.gd-in{position:absolute;top:16px;right:62px;width:38px;height:38px;border-radius:50%;border:1px solid var(--line);background:var(--surface);color:var(--ink);cursor:pointer;display:grid;place-items:center;z-index:3;padding:0}' +
    '.gd-in:hover{background:var(--surface2)}' +
    '@media (max-width:767px){.gd-in{top:12px;right:58px}}' +
    '.gd-catch{position:fixed;inset:0;z-index:2147483000;background:transparent;cursor:pointer;touch-action:none}' +
    '.gd-spot{position:fixed;z-index:2147483001;pointer-events:none;border-radius:14px;box-shadow:0 0 0 3px rgba(255,255,255,.95),0 0 0 9999px rgba(8,12,20,.66);transition:top .38s cubic-bezier(.2,.8,.2,1),left .38s cubic-bezier(.2,.8,.2,1),width .38s cubic-bezier(.2,.8,.2,1),height .38s cubic-bezier(.2,.8,.2,1),border-radius .38s}' +
    '.gd-spot::after{content:"";position:absolute;inset:-3px;border-radius:inherit;border:3px solid #60a5fa;animation:gdPulse 1.8s ease-out infinite}' +
    '@keyframes gdPulse{0%{opacity:.9;transform:scale(1)}100%{opacity:0;transform:scale(1.06)}}' +
    '.gd-tip{position:fixed;z-index:2147483002;width:min(330px,calc(100vw - 24px));box-sizing:border-box;background:#fff;color:#15202b;border-radius:18px;padding:16px 16px 12px;box-shadow:0 24px 60px -16px rgba(0,0,0,.55),0 0 0 1px rgba(0,0,0,.06);font:15px/1.45 Inter,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;text-align:left;transition:top .38s cubic-bezier(.2,.8,.2,1),left .38s cubic-bezier(.2,.8,.2,1)}' +
    '.gd-tip.gd-pop{animation:gdPop .3s cubic-bezier(.2,.8,.2,1) both}' +
    '@keyframes gdPop{0%{opacity:0;transform:translateY(8px) scale(.97)}100%{opacity:1;transform:none}}' +
    'html[data-theme="dark"] .gd-tip{background:#1b2430;color:#e9eef4;box-shadow:0 24px 60px -16px rgba(0,0,0,.8),0 0 0 1px rgba(255,255,255,.1)}' +
    '.gd-top{display:flex;align-items:center;gap:8px;margin-bottom:6px}' +
    '.gd-n{font-size:11.5px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#2563eb}' +
    'html[data-theme="dark"] .gd-n{color:#7fb0ff}' +
    '.gd-x{margin-left:auto;width:30px;height:30px;border:0;border-radius:50%;background:transparent;color:inherit;font-size:20px;line-height:1;cursor:pointer;opacity:.6;padding:0}' +
    '.gd-x:hover{opacity:1;background:rgba(127,127,127,.15)}' +
    '.gd-t{margin:0 0 4px;font-size:18px;font-weight:800;line-height:1.2}' +
    '.gd-d{margin:0;color:inherit;opacity:.8}' +
    '.gd-bot{display:flex;align-items:center;gap:8px;margin-top:14px}' +
    '.gd-dots{display:flex;gap:5px;margin-right:auto}' +
    '.gd-dots i{width:7px;height:7px;border-radius:99px;background:currentColor;opacity:.2;transition:width .25s,opacity .25s}' +
    '.gd-dots i.on{width:20px;opacity:1;background:#2563eb}' +
    '.gd-b{font:700 14px/1 inherit;font-family:inherit;height:38px;padding:0 16px;border-radius:999px;cursor:pointer;border:1px solid rgba(127,127,127,.35);background:transparent;color:inherit}' +
    '.gd-b.pri{border-color:#2563eb;background:#2563eb;color:#fff}' +
    '.gd-b.pri:hover{background:#1d4ed8}' +
    '.gd-b[hidden]{display:none}' +
    /* round 20: the hand that clicks the screen for the visitor */
    '.gd-ptr{position:fixed;left:0;top:0;z-index:2147483003;width:34px;height:34px;margin:-5px 0 0 -9px;pointer-events:none;opacity:0;filter:drop-shadow(0 4px 8px rgba(0,0,0,.45));transition:transform .9s cubic-bezier(.45,0,.2,1),opacity .25s}' +
    '.gd-ptr svg{display:block;transition:transform .14s;transform-origin:30% 20%}.gd-ptr.on{opacity:1}.gd-ptr.dn svg{transform:scale(.8)}' +
    '.gd-rip{position:fixed;z-index:2147483002;width:16px;height:16px;margin:-8px 0 0 -8px;border-radius:50%;border:3px solid #60a5fa;pointer-events:none;animation:gdRip .6s ease-out forwards}' +
    '@keyframes gdRip{0%{opacity:1;transform:scale(.4)}100%{opacity:0;transform:scale(4.2)}}' +
    '@media (prefers-reduced-motion:reduce){.gd-spot,.gd-tip{transition:none}.gd-spot::after,.gd-q.gd-hi::after{animation:none}.gd-tip.gd-pop{animation:none}}';
  document.head.appendChild(css);

  var Q_SVG = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><path d="M9.3 9.2a2.8 2.8 0 0 1 5.4 1c0 1.9-2.7 2.5-2.7 4.1"/><path d="M12 17.4h.01" stroke-width="2.6"/></svg>';

  /* ---------- helpers ---------- */
  function $(s, r) { return (r || document).querySelector(s); }
  function shown(el) {
    if (!el) return false;
    var r = el.getBoundingClientRect();
    if (r.width < 4 || r.height < 4) return false;
    var cs = getComputedStyle(el);
    return cs.visibility !== 'hidden' && cs.display !== 'none' && el.closest('[hidden]') === null;
  }
  function first(list) {
    for (var i = 0; i < list.length; i++) {
      var el = typeof list[i] === 'string' ? $(list[i]) : list[i];
      if (shown(el)) return el;
    }
    return null;
  }
  function firstOf(sel, root) {
    var all = (root || document).querySelectorAll(sel);
    for (var i = 0; i < all.length; i++) if (shown(all[i])) return all[i];
    return null;
  }
  function modalOpen() { var m = $('#modal'); return !!(m && !m.hidden && $('#sv') && $('#sv').hidden); }

  /* ---------- steps ---------- */
  function homeSteps() {
    var road = function () { return first(['#tour .tourbtn', '.dock a[href="road.html"]']); };
    return [
      { el: function () { return first(['#photo']); }, t: 'Just saying hi?', d: tap + ' my photo for a short video hello.', r: 999 },
      { el: function () { return first(['#lever', '#cards']); }, also: function () { return first(['#cards']); }, t: 'Short on time?', d: 'Pick what you need. Each card shows the problem, what I did and the result.' + (touch ? ' Swipe for more.' : '') },
      { el: function () { return first(['.dock a[href="assets/resume.pdf"]']); }, t: 'Prefer the classic version?', d: 'My CV, as a PDF.' },
      { el: function () { return first(['.dock a[href="about.html"]']); }, t: 'Want the person behind it?', d: 'Who I am and how I work.' },
      { el: function () { return first(['.dock a[href="work/timeline.html"]']); }, t: 'Like to explore?', d: 'Every role on one line. Zoom in, filter by skill and open any story.' },
      { el: function () { return first(['.dock a[href="work/tools.html"]']); }, t: 'Curious what I built?', d: 'Live demos of the AI tools I made.' },
      { el: road, t: 'Have a few minutes?', d: 'Take the tour and drive my whole career, stop by stop.' },
      { el: function () { return first(['#conBtn']); }, t: 'Ready to talk?', d: 'LinkedIn or a quick message. Explore in any order you like.' }
    ];
  }
  function officeSteps() {
    var desk = document.body.classList.contains('desk') && !document.body.classList.contains('tex');
    var hour = function () { return first(['#ctl [data-t="day"]']); }, hourAll = function () { return first(['#ctl [data-t="night"]']); };
    var lr = function () { return first(['#lightBtn']); }, lrAll = function () { return first(['#roomBtn']); };
    /* Dec 18: on the laptop the guide clicks the screen for the visitor, explains it close up, then walks back out to the room */
    var O = window.mfOffice, B = document.body.classList;
    var walk = desk && O && B.contains('tap');
    if (desk && walk) {
      var scr = [
        { el: function () { return first(['#screen .lever']); }, also: function () { return first(['#screen .cards']); }, t: 'Short on time?', d: 'Pick what you need. Each card shows the problem, what I did and the result.' },
        { el: function () { return first(['#screen .tourBox']); }, t: 'Have a few minutes?', d: 'Take the tour and drive my whole career, stop by stop.' },
        { el: function () { return first(['#screen nav']); }, t: 'More ways in', d: 'Who I am, every role on one line, and the tools I built.' },
        { el: function () { return first(['#screen .dock a[data-contact]', '#screen .dock']); }, t: 'Ready to talk?', d: 'Send me a quick message or find me on LinkedIn.' }
      ];
      var room = [
        { el: hour, also: hourAll, t: 'Pick the hour', d: 'The room opens in daylight. Try dusk or night too.' },
        { el: lr, also: lrAll, t: 'Lights and view', d: 'Switch the lights, or move between my apartment above the clouds and my riverside office.' },
        { el: function () { return first(['#menuBtn']); }, t: 'Everything in one place', d: 'The menu lists every page, plus the time of day, lights and room. Explore in any order you like.' }
      ];
      var backEl = function () { return first(['#deskBack']); };
      if (B.contains('opened')) return scr.concat([
        { el: backEl, keep: true, t: 'Back to the desk', d: 'Click here to leave the screen and look around the room, where you can pick the hour, switch the lights and change rooms.', r: 999 }
      ]);
      return [
        /* round 20: step 1 does itself: the hand moves to the screen, clicks it, the camera zooms in and the guide carries on there */
        { el: function () { return first(['#screen']); }, t: 'Welcome to my office', d: 'My site lives on this screen. Watch: I\u2019ll click it for you to sit down and look closer. Later, drag anywhere else to look around the room.', next: 'Click the screen', auto: 2600, demo: true, act: function (done) { O.open(done); } }
      ].concat(scr, [
        { el: backEl, keep: true, t: 'Back to the desk', d: 'When you are done here, click Back to the desk to return to the room.', r: 999, next: 'Back to the desk', act: function (done) { O.close(done); } }
      ], room);
    }
    if (desk) return [
      { el: function () { return first(['#screen']); }, t: 'Welcome to my office', d: 'My site lives on this screen. Click it to sit down and look closer. Drag anywhere else to look around the room.' },
      { el: function () { return first(['#screen .lever']); }, also: function () { return first(['#screen .cards']); }, t: 'Short on time?', d: 'Pick what you need. Each card shows the problem, what I did and the result.' },
      { el: function () { return first(['#screen .tourBox']); }, t: 'Have a few minutes?', d: 'Take the tour and drive my whole career, stop by stop.' },
      { el: function () { return first(['#screen nav']); }, t: 'More ways in', d: 'Who I am, every role on one line, and the tools I built.' },
      { el: function () { return first(['#screen .dock a[data-contact]', '#screen .dock']); }, t: 'Ready to talk?', d: 'Send me a quick message or find me on LinkedIn.' },
      { el: hour, also: hourAll, t: 'Pick the hour', d: 'The room opens in daylight. Try dusk or night too.' },
      { el: lr, also: lrAll, t: 'Lights and view', d: 'Switch the lights, or move between my apartment above the clouds and my riverside office.' },
      { el: function () { return first(['#menuBtn']); }, t: 'Everything in one place', d: 'The menu lists every page, plus the time of day, lights and room. Explore in any order you like.' }
    ];
    return [
      { el: function () { return first(['#cue']); }, t: 'Welcome to my office', d: 'Scroll down to see my work. Swipe the room to look around.', r: 999 },
      { el: function () { return first(['#dockFixed']); }, t: 'Quick links', d: 'Everything is one tap away: about me, my timeline, The Road, a short video, my portfolio, my CV and a way to reach me.' },
      { el: hour, also: hourAll, t: 'Pick the hour', d: 'The room opens in daylight. Try dusk or night too.' },
      { el: lr, also: lrAll, t: 'Lights and view', d: 'Switch the lights, or move between my apartment above the clouds and my riverside office.' },
      { el: function () { return first(['#menuBtn']); }, t: 'Everything in one place', d: 'The menu lists every page, plus the time of day, lights and room.' },
      { el: function () { return first(['#below .lever']); }, also: function () { return first(['#below .cards']); }, t: 'Short on time?', d: 'Pick what you need. Each card shows the problem and the result. Tap one for the story.' },
      { el: function () { return first(['#below .tourRow']); }, t: 'Have a few minutes?', d: 'Take the tour and drive my whole career, stop by stop. Explore in any order you like.' }
    ];
  }
  function timelineSteps() {
    return [
      { el: function () { return first([$('.bx[data-open="shanghai"]'), firstOf('#layer .bx'), firstOf('.vt-row[data-open]') || firstOf('.vt-row')]); }, t: 'Every block is a role', d: tap + ' any role to open its full story.' },
      { el: function () { return first(['.zoom']); }, t: 'Zoom in and out', d: 'Go from the whole career down to one role. Drag or scroll to move along the years.' },
      { el: function () { return first(['#lenses']); }, t: 'Highlight by skill', d: 'Pick a skill to light up the roles behind it.' },
      { el: function () { var o = $('#order'), s = $('#scale'); return (shown(o) && shown(s) && o.parentElement === s.parentElement) ? o.parentElement : first([o]); }, t: 'Change the view', d: touch && !shown($('#scale')) ? 'Flip between newest first and oldest first.' : 'Flip the order, or show each role at its true length.' },
      { el: function () { return first(['nav.pill.links a[href="../assets/resume.pdf"]']); }, t: 'Prefer the classic version?', d: 'My CV, as a PDF.' },
      { el: function () { return first(['nav.pill.links a[href="../road.html"]']); }, t: 'Have a few minutes?', d: 'Drive my whole career on The Road, stop by stop.' },
      { el: function () { return shown($('nav.pill.links a[href="../road.html"]')) ? null : first(['.pm-btn']); }, t: 'Other ways in', d: 'Open the menu for The Road, the video, my CV and more.' }
    ];
  }
  function roleSteps() {
    var sh = $('#sheet');
    return [
      { el: function () { return first([$('.m-top', sh)]); }, t: 'The role at a glance', d: 'Title, place, years and focus, right at the top.' },
      { el: function () { return first([$('.m-acts', sh)]); }, t: 'Jump in', d: $('.m-acts .lnk', sh) ? 'See this stop on The Road, or open the live demo.' : 'See this stop on The Road.' },
      { el: function () { return first([$('.kpis', sh)]); }, t: 'Highlights', d: 'The results that mattered most in this role.' },
      { el: function () { return first([$('.stl', sh)]); }, t: 'Stories', d: tap + ' a story for the problem, what I did and the result.' },
      { el: function () { return first(['#m-next', '#m-prev']); }, t: 'Earlier and later', d: 'Step to the next role without closing.' + (touch ? '' : ' Arrow keys work too.') },
      { el: function () { return first([$(':scope > .m-x', sh)]); }, t: 'Back to the timeline', d: 'Close this role' + (touch ? '.' : ', or press Esc.'), r: 999 }
    ];
  }

  /* ---------- the guide ---------- */
  var catcher, spot, tip, steps = [], idx = 0, raf = 0, active = false, curEl = null, curAlso = null, lastFocus = null, autoT = 0, ptr = null;
  var calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* a hand pointer glides from the guide card to the middle of el, presses, and a ring spreads where it clicked */
  function demoClick(el, cb) {
    if (!ptr) { ptr = document.createElement('div'); ptr.className = 'gd-ptr'; ptr.innerHTML = '<svg viewBox="0 0 24 24" width="34" height="34"><path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V10m0-1.5a1.5 1.5 0 0 1 3 0V11m0-1a1.5 1.5 0 0 1 3 0v4.5a6 6 0 0 1-6 6h-1a6 6 0 0 1-4.6-2.2L4 16a1.6 1.6 0 0 1 2.4-2.1L9 16" fill="#fff" stroke="#111" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/></svg>'; }
    document.body.appendChild(ptr);
    var r = el.getBoundingClientRect(), b = tip.querySelector('.gd-next').getBoundingClientRect();
    var tx = r.left + r.width * .5, ty = r.top + r.height * .45;
    ptr.style.transition = 'none'; ptr.style.transform = 'translate(' + (b.left + b.width / 2) + 'px,' + (b.top + b.height / 2) + 'px)'; ptr.className = 'gd-ptr'; void ptr.offsetWidth; ptr.style.transition = '';
    ptr.classList.add('on');
    var t1 = calm ? 0 : 60, t2 = calm ? 200 : 1050;
    setTimeout(function () { ptr.style.transform = 'translate(' + tx + 'px,' + ty + 'px)'; }, t1);
    setTimeout(function () {
      if (!active) { ptr.className = 'gd-ptr'; return; }
      ptr.classList.add('dn');
      var rip = document.createElement('div'); rip.className = 'gd-rip'; rip.style.left = tx + 'px'; rip.style.top = ty + 'px'; document.body.appendChild(rip);
      setTimeout(function () { if (rip.parentNode) rip.parentNode.removeChild(rip); }, 700);
      setTimeout(function () { ptr.classList.remove('dn'); cb(); setTimeout(function () { ptr.classList.remove('on'); }, 350); }, 180);
    }, t2);
  }
  function rectOf() {
    var r = curEl.getBoundingClientRect();
    if (!curAlso || curAlso === curEl || !shown(curAlso)) return r;
    var b = curAlso.getBoundingClientRect(), L = Math.min(r.left, b.left), T = Math.min(r.top, b.top), R = Math.max(r.right, b.right), B = Math.max(r.bottom, b.bottom);
    return { left: L, top: T, right: R, bottom: B, width: R - L, height: B - T };
  }

  function build() {
    catcher = document.createElement('div'); catcher.className = 'gd-catch';
    spot = document.createElement('div'); spot.className = 'gd-spot';
    tip = document.createElement('div'); tip.className = 'gd-tip';
    tip.setAttribute('role', 'dialog'); tip.setAttribute('aria-modal', 'true'); tip.setAttribute('aria-labelledby', 'gd-t');
    tip.innerHTML = '<div class="gd-top"><span class="gd-n"></span><button type="button" class="gd-x" aria-label="Close the guide">&times;</button></div>' +
      '<p class="gd-t" id="gd-t"></p><p class="gd-d"></p>' +
      '<div class="gd-bot"><span class="gd-dots" aria-hidden="true"></span><button type="button" class="gd-b gd-back">Back</button><button type="button" class="gd-b pri gd-next">Next</button></div>';
    catcher.addEventListener('click', close);
    ['wheel', 'touchmove'].forEach(function (ev) { catcher.addEventListener(ev, function (e) { e.preventDefault(); }, { passive: false }); });
    tip.querySelector('.gd-x').addEventListener('click', close);
    tip.querySelector('.gd-back').addEventListener('click', function () { go(idx - 1); });
    tip.querySelector('.gd-next').addEventListener('click', next);
  }

  function open() {
    var list = isHome ? homeSteps() : isOffice ? officeSteps() : (modalOpen() ? roleSteps() : timelineSteps());
    steps = list.filter(function (s) { return s.keep || s.el(); });
    if (!steps.length) return;
    if (!catcher) build();
    lastFocus = document.activeElement;
    document.body.appendChild(catcher); document.body.appendChild(spot); document.body.appendChild(tip);
    active = true;
    try { localStorage.setItem(SEEN, '1'); } catch (e) {}
    [].forEach.call(document.querySelectorAll('.gd-q'), function (b) { b.classList.remove('gd-hi'); });
    addEventListener('keydown', onKey, true);
    go(0, true);
    loop();
  }

  function close() {
    if (!active) return;
    active = false; cancelAnimationFrame(raf); clearTimeout(autoT); if (ptr) ptr.className = 'gd-ptr';
    removeEventListener('keydown', onKey, true);
    [catcher, spot, tip].forEach(function (n) { if (n && n.parentNode) n.parentNode.removeChild(n); });
    if (lastFocus && lastFocus.focus) try { lastFocus.focus({ preventScroll: true }); } catch (e) {}
  }

  function onKey(e) {
    if (!active) return;
    var k = e.key;
    if (k === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); close(); return; }
    if (k === 'ArrowRight' || k === 'ArrowDown') { e.preventDefault(); e.stopImmediatePropagation(); if (idx < steps.length - 1 || steps[idx].act) next(); return; }
    if (k === 'ArrowLeft' || k === 'ArrowUp') { e.preventDefault(); e.stopImmediatePropagation(); if (idx > 0) go(idx - 1); return; }
    if (k === 'Tab') { /* keep focus inside the guide card */
      var f = [].filter.call(tip.querySelectorAll('button'), function (b) { return !b.hidden; });
      if (!f.length) return;
      var i = f.indexOf(document.activeElement);
      e.preventDefault(); e.stopImmediatePropagation();
      f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
      return;
    }
    if (k !== 'Enter' && k !== ' ') { e.stopImmediatePropagation(); }
  }

  var busy = false;
  function next() {
    if (busy) return;
    clearTimeout(autoT);
    var s = steps[idx];
    if (s && s.act && s.demo && !s.demoed) {
      s.demoed = true; busy = true;
      demoClick(curEl, function () { busy = false; s.demoed = false; if (active) runAct(s); });
      return;
    }
    if (s && s.act) { runAct(s); return; }
    if (idx >= steps.length - 1) close(); else go(idx + 1);
  }
  function runAct(s) {
    {
      busy = true; spot.style.visibility = 'hidden'; tip.style.visibility = 'hidden';
      var fired = false, cont = function () {
        if (fired) return; fired = true; busy = false;
        spot.style.visibility = ''; tip.style.visibility = '';
        if (!active) return;
        if (idx >= steps.length - 1) close(); else go(idx + 1, true);
      };
      s.act(cont); setTimeout(cont, 5000);
    }
  }

  function go(n, firstTime) {
    if (n < 0 || n >= steps.length) return;
    idx = n;
    var s = steps[n];
    curEl = s.el();
    if (!curEl) { close(); return; }
    curAlso = s.also ? s.also() : null;
    var r = rectOf();
    if (r.top < 60 || r.bottom > innerHeight - 20) {
      try { curEl.scrollIntoView({ block: (curAlso || r.height > innerHeight * 0.6) ? 'start' : 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); } catch (e) { curEl.scrollIntoView(); }
    }
    spot.style.borderRadius = (s.r || 14) + 'px';
    tip.querySelector('.gd-n').textContent = (n + 1) + ' of ' + steps.length;
    tip.querySelector('.gd-t').textContent = s.t;
    tip.querySelector('.gd-d').textContent = s.d;
    tip.querySelector('.gd-dots').innerHTML = steps.map(function (_, i) { return '<i' + (i === n ? ' class="on"' : '') + '></i>'; }).join('');
    tip.querySelector('.gd-back').hidden = n === 0 || !!steps[n - 1].act;
    tip.querySelector('.gd-next').textContent = s.next || (n === steps.length - 1 ? 'Got it' : 'Next');
    tip.classList.remove('gd-pop'); void tip.offsetWidth; tip.classList.add('gd-pop');
    if (firstTime) { spot.style.transition = 'none'; tip.style.transition = 'none'; place(); void spot.offsetWidth; spot.style.transition = ''; tip.style.transition = ''; }
    else place();
    try { tip.querySelector('.gd-next').focus({ preventScroll: true }); } catch (e) {}
    clearTimeout(autoT); if (s.auto) autoT = setTimeout(function () { if (active && steps[idx] === s) next(); }, calm ? 1800 : s.auto);
  }

  function place() {
    if (!curEl) return;
    var r = rectOf();
    var vw = innerWidth, vh = innerHeight, pad = 8;
    var x = Math.max(4, r.left - pad), y = Math.max(4, r.top - pad);
    var w = Math.min(vw - 8, r.right + pad) - x, h = Math.min(vh - 8, r.bottom + pad) - y;
    if (h < 10) h = 10; if (w < 10) w = 10;
    spot.style.left = x + 'px'; spot.style.top = y + 'px'; spot.style.width = w + 'px'; spot.style.height = h + 'px';
    var tw = tip.offsetWidth, th = tip.offsetHeight, gap = 14, m = 12;
    var below = vh - (y + h), above = y, tx, ty;
    if (x + w < vw * 0.3 && vw - (x + w) >= tw + gap + m && w < vw * 0.2) { /* side dock: card to the right */
      tx = x + w + gap; ty = Math.max(m, Math.min(vh - th - m, y + h / 2 - th / 2));
      tip.style.left = Math.round(tx) + 'px'; tip.style.top = Math.round(ty) + 'px'; return;
    }
    if (below >= th + gap + m) ty = y + h + gap;
    else if (above >= th + gap + m) ty = y - gap - th;
    else ty = vh - th - m; /* big spot: sit at the bottom edge */
    tx = r.left + r.width / 2 - tw / 2;
    tx = Math.max(m, Math.min(vw - tw - m, tx));
    if (ty < m) ty = m;
    tip.style.left = Math.round(tx) + 'px'; tip.style.top = Math.round(ty) + 'px';
  }

  function loop() { if (!active) return; place(); raf = requestAnimationFrame(loop); }

  /* ---------- the "?" buttons ---------- */
  function qButton(cls) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'gd-q ' + (cls || '');
    b.setAttribute('aria-label', 'How this page works'); b.title = 'How this page works';
    b.innerHTML = Q_SVG;
    b.addEventListener('click', function (e) { e.stopPropagation(); open(); });
    return b;
  }

  var firstVisit = false;
  try { firstVisit = !localStorage.getItem(SEEN); } catch (e) {}

  if (isHome) {
    var anchor = document.getElementById('wpBtn') || document.getElementById('theme');
    if (anchor) { var hb = qButton(firstVisit ? 'gd-hi' : ''); anchor.parentNode.insertBefore(hb, anchor); }
  }

  if (isTimeline) {
    var th = document.getElementById('theme');
    if (th) { var tb = qButton('theme-btn' + (firstVisit ? ' gd-hi' : '')); th.parentNode.insertBefore(tb, th); }
    /* role pages: a "?" next to the close button; the sheet redraws on each role, so add it back each time */
    var sheet = document.getElementById('sheet');
    if (sheet) {
      var addIn = function () {
        if (sheet.querySelector(':scope > .gd-in')) return;
        var x = sheet.querySelector(':scope > .m-x');
        if (!x) return;
        var ib = qButton('gd-in');
        x.parentNode.insertBefore(ib, x.nextSibling);
      };
      new MutationObserver(addIn).observe(sheet, { childList: true });
      addIn();
    }
  }

  if (isOffice) {
    var ctl = document.getElementById('ctl'), clk = document.getElementById('clock');
    var ob = qButton('');
    ob.innerHTML = Q_SVG.replace('width="16" height="16"', 'width="18" height="18"') + '<span class="lbl">Guide</span>';
    ctl.insertBefore(ob, clk || null);
    /* the bar fades in after the intro, so the first-visit pulse waits for it */
    var pulse = function () { if (firstVisit && ctl.classList.contains('on') && !ob.classList.contains('gd-seen')) { ob.classList.add('gd-hi', 'gd-seen'); return true; } };
    if (!pulse()) { var mo = new MutationObserver(function () { if (pulse()) mo.disconnect(); }); mo.observe(ctl, { attributes: true, attributeFilter: ['class'] }); }
  }

  window.mfGuide = { open: open, close: close };
})();
