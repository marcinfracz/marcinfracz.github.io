/* Hover help (Dec 18): on a laptop or desktop, resting the mouse on a link or button for a moment
   shows a small rounded note that says what it is and where it goes. Touch screens get nothing.
   One shared file: Home, About, Career timeline, Portfolio, The Road and Meet me load it. */
(function () {
  if (window.__mfTips) return; window.__mfTips = 1;
  var mq = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)');
  if (!mq || !mq.matches) return;
  var DELAY = 700;

  /* where a link goes -> [name, what it is] */
  function byHref(a) {
    var raw = a.getAttribute('href') || '';
    if (/^mailto:/i.test(raw)) return ['Email', 'Write to me from your mail app'];
    if (/^tel:/i.test(raw)) return ['Call', 'Call me'];
    var u; try { u = new URL(raw, location.href); } catch (e) { return null; }
    if (!/^https?:$/.test(u.protocol)) return null;
    var same = u.hostname === location.hostname || /(^|\.)marcinfracz\.ai$/.test(u.hostname);
    if (!same) {
      var h = u.hostname.replace(/^www\./, '');
      if (/linkedin\.com$/.test(h)) return ['LinkedIn', 'My LinkedIn profile, in a new tab'];
      if (/github\.com$/.test(h)) return ['GitHub', 'Opens GitHub in a new tab'];
      if (/youtube\.com$|youtu\.be$/.test(h)) return ['Video', 'Opens YouTube in a new tab'];
      return [null, 'Opens ' + h + ' in a new tab'];
    }
    var p = u.pathname.replace(/\/index\.html$/, '/'), q = u.search, hs = u.hash;
    if (/[?&]about=1/.test(q) || /\/about\.html$/.test(p)) return ['About me', 'Who I am and how I work'];
    if (hs === '#contact' && (p === '/' || p === location.pathname)) return ['Contact', 'Send me a short note'];
    if (/\.pdf$/i.test(p) && /resume|cv/i.test(p)) return ['Resume', 'My resume as a PDF'];
    if (/\/work\/timeline\.html$/.test(p) && !hs) return ['Career timeline', 'Every role I had, year by year'];
    if (/\/work\/timeline\.html$/.test(p)) return ['Career timeline', 'Opens this story on my timeline'];
    if (/\/road\.html$/.test(p)) return ['The Road', 'My career as one drive, stop by stop'];
    if (/\/reel\.html$/.test(p)) return ['Meet me', 'A short video about me'];
    if (/\/work\/tools\.html$/.test(p) && !hs) return ['Portfolio', 'Things I built and led'];
    if (/\/work\/tools\/patents\.html$/.test(p)) return ['Patents', 'My five gasket patents, with drawings'];
    if (/\/work\/tools\/[^/]+\.html$/.test(p)) return ['Portfolio', 'The full story of this piece of work'];
    if (/^\/talks\/china\//.test(p)) return ['China talk', 'My talk on how China changed cars'];
    if (/^\/apps\//.test(p)) return ['Apps', 'Small apps I built'];
    if (/^\/ev-charging\//.test(p)) return ['EV charging app', 'Cost and time of a home charge, live'];
    if (/\/drive\.html$/.test(p)) return /play/.test(q) ? ['Games', 'Play the driving games'] : ['Drive it yourself', 'Drive the road at your own pace'];
    if (/\/privacy\.html$/.test(p)) return ['Privacy', 'What this site measures and why'];
    if (p === '/' && !q && !hs) return ['Home', 'Back to my office'];
    return null;
  }

  /* buttons and links named by their label */
  var NAMED = {
    'room lights': ['Lights', 'Turn the room lights on or off'],
    'contact': ['Contact', 'Send me a short note'],
    'click the screen': ['Step closer', 'Zoom in to the computer screen'],
    'day': ['Day', 'See Shanghai in daylight'],
    'dusk': ['Dusk', 'See Shanghai at sunset'],
    'night': ['Night', 'See Shanghai at night'],
    'change room': ['Room', 'Switch to the other office'],
    'how this page works': ['Guide', 'A quick tour of this page'],
    'guide': ['Guide', 'A quick tour of this page'],
    'back to the desk': ['Back to the desk', 'Step back and see the whole room'],
    'back to home': ['Home', 'Back to my office'],
    'menu': ['Menu', 'Every page on the site'],
    'site menu': ['Menu', 'Every page on the site'],
    'switch light and dark': ['Light or dark', 'Switch the page colors'],
    'zoom in': ['Zoom in', 'See the years closer'],
    'zoom out': ['Zoom out', 'See my whole career at once'],
    'close': ['Close', 'Close this card'],
    'close story': ['Close', 'Close this story'],
    'strategy and consulting': ['Strategy & consulting', 'Show examples of my strategy work'],
    'product and marketing': ['Product & marketing', 'Show examples of my product work'],
    'transformation and joint ventures': ['Transformation & JVs', 'Show examples of my transformation and JV work']
  };

  function clean(s) { return (s || '').replace(/\s+/g, ' ').replace(/[→›»]+\s*$/, '').trim(); }
  /* a timeline role reads "Role, Company, City, ST, years. Skills": name the role, then company and years */
  function details(label) {
    var head = label.split('. ')[0], parts = head.split(', ');
    if (label.length < 60 || parts.length < 5) return [label, 'Open the details'];
    var yrs = parts.pop(); parts.pop(); parts.pop(); var co = parts.pop();
    return [parts.join(', '), co + ', ' + yrs + '. Click for the story'];
  }
  function textFor(el) {
    var dt = el.getAttribute('data-tip'); if (dt) return [null, dt];
    if (el.querySelector(':scope > .tip')) return null; /* already shows its own label on hover */
    if (el.hasAttribute('data-lens')) return el.getAttribute('data-lens') ? [clean(el.textContent), 'Highlight the roles where I did this'] : ['All roles', 'Show every role in full color'];
    if (el.getAttribute('data-k') && el.closest('.lever')) return [clean(el.textContent), 'Show examples of this kind of work'];
    var label = clean(el.getAttribute('aria-label') || el.getAttribute('data-tip-title') || '');
    var vis = clean(el.textContent);
    var key = (label || vis).toLowerCase();
    if (NAMED[key]) return NAMED[key];
    if (el.tagName === 'A' && el.hasAttribute('href')) {
      var raw = el.getAttribute('href');
      if (raw.charAt(0) === '#' && el.hasAttribute('data-open')) return details(label || vis);
      var m = byHref(el);
      if (m && m[0] === 'Portfolio' && m[1].indexOf('full story') > 0) {
        var h = el.querySelector('.tc-t,h3,h2'); var nm = h ? clean(h.textContent) : clean(label || vis).replace(/^(previous|next)( tool:)?\s*[←→]?\s*/i, '').replace(/\s*[←→]$/, '').replace(/^\d+\.\s*/, '').replace(/,[^,]*\d{4}[^,]*$/, '');
        if (nm && nm.length < 60) return [nm, 'Open the full story'];
      }
      if (m) return m;
      if (raw.charAt(0) === '#') return label || vis ? [null, 'Jump to ' + (label || vis)] : null;
    }
    if (el.hasAttribute('data-open')) return details(label || vis);
    if (label && label.toLowerCase() !== vis.toLowerCase()) return [null, label];
    return null;
  }

  var tip = null, timer = 0, cur = null, px = 0, py = 0;
  function make() {
    tip = document.createElement('div'); tip.id = 'mf-tip'; tip.setAttribute('role', 'tooltip');
    var st = document.createElement('style');
    st.textContent = '#mf-tip{position:fixed;z-index:2147483000;left:0;top:0;max-width:260px;padding:8px 12px;border-radius:12px;' +
      'background:rgba(24,27,33,.94);color:#fff;font:500 13px/1.35 Inter,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;letter-spacing:0;' +
      'box-shadow:0 10px 28px -8px rgba(0,0,0,.45),0 0 0 1px rgba(255,255,255,.08) inset;pointer-events:none;opacity:0;transform:translateY(3px);' +
      'transition:opacity .16s ease,transform .16s ease;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}' +
      '#mf-tip.on{opacity:1;transform:none}#mf-tip b{display:block;font-weight:700;margin-bottom:1px}#mf-tip span{color:rgba(255,255,255,.8)}' +
      'html[data-theme="dark"] #mf-tip{background:rgba(246,247,249,.96);color:#14171c;box-shadow:0 10px 28px -8px rgba(0,0,0,.6),0 0 0 1px rgba(0,0,0,.06) inset}' +
      'html[data-theme="dark"] #mf-tip span{color:rgba(20,23,28,.72)}' +
      '@media (prefers-reduced-motion:reduce){#mf-tip{transition:none}}';
    document.head.appendChild(st); document.body.appendChild(tip);
  }
  function hide() { clearTimeout(timer); timer = 0; cur = null; if (tip) tip.classList.remove('on'); }
  function show(el) {
    if (!el.isConnected) return;
    var t = textFor(el); if (!t) return;
    if (!tip) make();
    tip.textContent = '';
    if (t[0]) { var b = document.createElement('b'); b.textContent = t[0]; tip.appendChild(b); }
    var s = document.createElement('span'); s.textContent = t[1]; tip.appendChild(s);
    var r = el.getBoundingClientRect(), W = innerWidth, H = innerHeight;
    /* inside the 3D office screen the box can be off; then sit right above the pointer */
    if (px < r.left - 4 || px > r.right + 4 || py < r.top - 4 || py > r.bottom + 4) r = {left: px, right: px, top: py - 12, bottom: py + 18, width: 0, height: 30};
    tip.style.left = '0px'; tip.style.top = '0px';
    var tw = tip.offsetWidth, th = tip.offsetHeight;
    var cx = r.width > 220 ? px : r.left + r.width / 2;
    var x = Math.max(8, Math.min(W - tw - 8, cx - tw / 2));
    var y = r.height > 90 ? py - th - 14 : r.top - th - 10;
    if (y < 8) y = (r.height > 90 ? py + 22 : r.bottom + 10);
    if (y + th > H - 8) y = H - th - 8;
    tip.style.left = Math.round(x) + 'px'; tip.style.top = Math.round(y) + 'px';
    tip.classList.add('on');
  }
  document.addEventListener('mouseover', function (e) {
    var el = e.target.closest && e.target.closest('a[href], button, [role="button"], [data-tip]');
    if (el === cur) return;
    hide(); if (!el || el.closest('[data-notip]')) return;
    if (el.hasAttribute('title')) { el.setAttribute('data-tip-title', el.getAttribute('title')); el.removeAttribute('title'); }
    cur = el; timer = setTimeout(function () { if (cur === el) show(el); }, DELAY);
  }, true);
  document.addEventListener('mousemove', function (e) { px = e.clientX; py = e.clientY; }, {passive: true, capture: true});
  document.addEventListener('mouseout', function (e) { if (cur && (!e.relatedTarget || !cur.contains(e.relatedTarget))) hide(); }, true);
  ['mousedown', 'keydown', 'wheel', 'blur'].forEach(function (k) { window.addEventListener(k, hide, true); });
  window.addEventListener('scroll', hide, {passive: true, capture: true});
  window.__mfTips = {textFor: textFor};
})();
