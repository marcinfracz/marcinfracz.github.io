
{
const IMG = {"river-day": "/assets/office/river-day.webp?v=4", "river-dusk": "/assets/office/river-dusk.webp?v=4", "river-night": "/assets/office/river-night.webp?v=4", "sky-day": "/assets/office/sky-day.webp?v=4", "sky-dusk": "/assets/office/sky-dusk.webp?v=4", "sky-night": "/assets/office/sky-night.webp?v=4"};
const LOGO = {"sgm": "data:image/webp;base64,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", "gm": "data:image/webp;base64,UklGRiYCAABXRUJQVlA4WAoAAAAQAAAALwAALwAAQUxQSNUBAAABkHNt2yFJz9q20VVjZGs7tK10zmRr27btcH+Cldv2Vk/1jqruZdc33yqNiAmQ1Pv00wALSx4e6SJJFRfGsfbTzIrSAoCEFy9zzweYqa4JuDTEjVnoDr0KXu4puFpflta/CFufwWBZOzjgboDf3h63gCKIx+xp78H/RP2p67dt3bp165ZUNV27Nel1k2obaXeVX/ZXRgkRr7Q2UOE8vwz7Kt2LwvHy0Zp/hLcr83YkcSY/fzuEu/NWvIa3LaJl+DBX6pLEJKkzhL2lWVCcZmaK1CuJ6VJPCAdKk6Eo1cw0U1P/X6ZalenDNKm7PY4PF9zGw+ypcRv48OKDPZoc8vOwrzJ8mCH1AgZJ06DUhMbdfPv+3eefuPdevR4ndXn96mUvadyH9y8dE6rSzomN/Umllq3b1JCqtmnduqpUy3VilYz8OBaKOsm4idh1eN7IloaLNhx/DmyRGi9evSr51YsbmEgt4cdbLaSMEqKWOibSAuD9nmaSMoNIoWui0Yo1c0a2049NVqyPuqKBCRv//dp5EPDFscctoPQZDLFneMCTM3CjsS1NbsKBnj5cG5uTnlHm6TnjbkKigxYAJHwLEwALpYoLfaxNLKwkSZ32PwxsCB4d7CIJAFZQOCAqAAAAEAMAnQEqMAAwAD4xGItEIiGhEcQAIAMEtIAADcDenwcAAP7+fJQAAAAA", "onstar": "data:image/webp;base64,UklGRmYFAABXRUJQVlA4WAoAAAAQAAAALwAALwAAQUxQSD8BAAABgFtr29rmC1ZRVmCzXdEyXIaT366lHYyljxdhXiJcicxMf1D6/2+CiJgAMH3gvs7X3yar1fS9nr9yHwDnE1IdUsPDKjnhYUkqlKGctLASJI0y1kSBia9FObZ8DEIa5aqFTJEl5bwkJp42lPuGGAquKMJl0ICvS1F2ff8IHYq0c/yXRNFKf1h0PLrlV4YiTgPAqYZJPQWIU9QJOKzhau67R7hGzluKPFbAlmtiK39ge51hm22w0S26GbbZJ7bXFrZyAVvuBlvUM8Y1ch3WcDX3IYErAXCiYdJOASCNKQ0AYNHx6NZfIOKR4E+hg6Uj/AW+Lo6uF/4PLTEsgmCUbPltCBh/WvFaETAb7PLpBsF8oMmj5QeWgqiwUsQjYGxLKSyUlB04nscbQ2PDBjkHzrvOSLb4PNluJ8/FbNi5C6YBAFZQOCAABAAAUBgAnQEqMAAwAD4tEodCoaELi5gMAWJbACdMvaBD5L+Ff7AfBFVP6L9+8l78A/OP8r/MfxJ7QHmAfof/gOpF5gP0c/13+07AHoAf03+k+qr/mfYQ9AD9oPVC/z3/J/0fwP/s1+4/wE/yP+lUsr6r+QGTNe35x/+1awB5F/zDuYo5fU0f4D7gPim/yPtA9pvzj/sfcE/j39L/1nTAezh+xyi6rzBi2UGO3Fgvvfh1jYpkoiecfJ7dxxKplGNd3hnXrKURljcKVQuyJAAA/v+H5eKxqUCZ95b/HmsBFirbuEH+YHa5EYlxHP9zRtdIW3IpZ9R+zb2gfy/qcnjehIZE0vHf0a3g7D3t8fX+Xlh+HtLaZd/7WPK/Sneg/7Qaxc/Kv80A9sX3mUwz+0R2qqsNfYa0cHPp9BtSb9bhB2SuhtmKvrep2rv//2W1qpYiyatGsnf+y0paK0ZMvZhk/Tke8IyUnwHYFaPfj3lsg4uPfJnfBku+upk0nS3qyxaBat/eYIf/8ThOL4ez/uI/umf3sP/nHkVT1BzTUpd94FhX/+tP6+iMcLRjba3kBfLI0Ybis//4IluuwJEJizHvHbkASovlJ34VyGKisfMQzKKHtuJGnQfSmkBRk0ESOX4PeACPpFNYnNylS39mQzvbjzUEAFQZ7aqOPD54O3LpAxGRf9jyq7js4LpSgRTpn6QMfPe8aj77f0Zyfnwl9TjumAYwsyol24kbadTHGnXCV+gW8Z6HJUQIogpqzOc50nH7xF9Xl7/dM8pLGoUKK/JHefo2bwMCFA7sjXW8efWH1M/8M7Z7ikmJBnDX/rwG4TiUDFpEAVn2UfNzhO1tbh5MFboOg3bId/KXPzYdwKyqVQm/2sPaMliAccUgPGW0x7gXhKG8lSAh3f9HDTrZJ4PWl43ZgKNlbuaUlzUt6F71BlgDoc2EB7+T+w17gDJDj13f+zg7kbtbJVUnonYOLjhbaOb3UhWRL/c6U3GL85fMv8gxkdMJML/zuv+j5sS+Uh3iMFnzbMz/a9K3dxiZ6u5r8GZsS6o1pr/SRc3MUDWAts/e4539PFoJrKGt4th2GjfGse0b+3DvNuI4HQZpOs3BeFpkfyH44O5VCqdQOrEKpmENhuWhGh5FJ2DaGm5jl2zpWwrmV4+6ghVwG2muZDj6p/NnKWOcnXRXpt9Jdf5j6jifhr+d3TPVLFSjqnttrl3ADVprNR8w30kmVkNOJgjvDAyLnyiL+rFdfuu0YSWlQga1vVNYBPGKLZLAhriSRdc/9sGybJkcfT7VDMrLuwZbXE5RLI1ekQleO05gFkeBncrA7svpSMsuMIXuRdjVUH0NlEg7OoQ7y3LpovkiwZgUwAAAAA==", "cn": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%2244%22%20height%3D%2228%22%20viewBox%3D%220%200%2044%2028%22%3E%3Crect%20width%3D%2244%22%20height%3D%2228%22%20rx%3D%226%22%20fill%3D%22%231d1d1f%22/%3E%3Ctext%20x%3D%2222%22%20y%3D%2219%22%20font-family%3D%22Inter%2CArial%2Csans-serif%22%20font-size%3D%2213%22%20font-weight%3D%22700%22%20fill%3D%22%23fff%22%20text-anchor%3D%22middle%22%3ECN%3C/text%3E%3C/svg%3E", "ev": "data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%2244%22%20height%3D%2228%22%20viewBox%3D%220%200%2044%2028%22%3E%3Crect%20width%3D%2244%22%20height%3D%2228%22%20rx%3D%226%22%20fill%3D%22%231d1d1f%22/%3E%3Ctext%20x%3D%2222%22%20y%3D%2219%22%20font-family%3D%22Inter%2CArial%2Csans-serif%22%20font-size%3D%2213%22%20font-weight%3D%22700%22%20fill%3D%22%23fff%22%20text-anchor%3D%22middle%22%3EEV%3C/text%3E%3C/svg%3E"};
const SITE = "/";
const SETS = {
 strategy:{line:"I turn hard automotive questions into decisions leaders can fund.",cards:[
  {logo:"sgm",where:"SAIC-GM · Shanghai",title:"Premium in China",p:"Chinese buyers redefined luxury around technology and autonomy.",d:"Ran multi-city ADAS customer research and wrote the board pre-read.",r:"Supported <b>nine-figure</b> L2++ funding",href:"work/timeline.html#shanghai/s2"},
  {logo:"gm",where:"GM International",title:"One ADAS playbook",p:"Regions used different L2 to L2++ definitions and paths.",d:"Designed and led the ADAS strategy workshop for product, planning and policy leaders.",r:"<b>One shared playbook</b>, delivered as a live app",href:"work/timeline.html#onstar/s3"},
  {logo:"sgm",where:"SAIC-GM · Shanghai",title:"Software that pays",p:"Over-the-air products had no clear path to revenue.",d:"Built the digital OTA product and software monetization strategy.",r:"<b>JV board</b> and senior executive approval",href:"work/timeline.html#shanghai/s5"}]},
 product:{line:"I decide what goes on the car, at what price, and get it launched.",cards:[
  {logo:"gm",where:"GM · Detroit",title:"Two COVID launches",p:"Shutdowns sent supplier crews home before two launches.",d:"Set up small supplier crews and cut harness parts with a tool I built.",r:"Encore GX and Trailblazer <b>on time, under budget</b>",href:"work/timeline.html#trailblazer-encore/s1"},
  {logo:"gm",where:"GM · Warren",title:"Paid Super Cruise",p:"L2+ driver assist needed a way to earn after the sale.",d:"Built the subscription strategy across GM's North American brands.",r:"Approved trial, a <b>high-margin ~$30M</b> revenue opportunity",href:"work/timeline.html#connected/s2"},
  {logo:"gm",where:"GM · Global",title:"Holding the price",p:"U.S., Canada and Korea disagreed on a crossover refresh.",d:"Led the mid-cycle content strategy and won the trade-offs.",r:"<b>5% less</b> price decay after the refresh",href:"work/timeline.html#equinox/s1"}]},
 transformation:{line:"I help automakers move at China speed across JVs.",cards:[
  {logo:"sgm",where:"SAIC-GM · Shanghai",title:"A new software org",p:"The JV needed China's speed, capability and cost.",d:"Co-led the stand-up. GM, SAIC and SAIC-GM boards approved it.",r:"<b>~2,500</b> software and digital business team",href:"work/timeline.html#shanghai/s1"},
  {logo:"onstar",where:"GM OnStar",title:"Two JVs, one offer",p:"Two Chinese JVs and SAIC each had their own plan for exports.",d:"Brought them, OnStar teams and the brands to one offer.",r:"Prices set on <b>3 vehicles in 4 markets</b>",href:"work/timeline.html#onstar/s5"},
  {logo:"gm",where:"GM · Self-initiated",title:"AI planning tools",p:"A costly legacy planning tool was retired.",d:"Rebuilt it solo with AI coding agents.",r:"<b>Fraction of the cost</b>, 40+ monthly users",href:"work/timeline.html#onstar/s4"}]},
 ai:{line:"I use AI to turn ideas into apps and talks people actually use.",cards:[
  {logo:"cn",pv:"cn",ps:"Kids here have never seen China's new cars.",ds:"Turned 3 years of research into a talk, with AI.",rs:"A <b>live talk</b> kids tap and vote on",where:"A talk for kids · built with AI",title:"China talk",p:"Most people here have never seen China's new cars, and a deck of specs loses a young audience fast.",d:"Turned three years of China car research into an interactive talk, directed with AI.",r:"A <b>live talk</b> kids follow, tap and vote on",href:"work/tools/china.html"},
  {logo:"ev",pv:"ev",ps:"EV owners guess a charge's cost and end time.",ds:"Directed the build with AI on 1,171 EV versions.",rs:"<b>1 night</b> from idea to live app",where:"marcinfracz.ai · built solo",title:"EV charging app",p:"EV owners guess what a charge will cost and when it will finish.",d:"Wrote the spec and directed the build with AI, on EPA data for 1,171 EV versions.",r:"<b>1 night</b> from idea to live app",href:"work/tools/ev.html"},
  {logo:"onstar",pv:"pmv",ps:"\u201cWhat launches where?\u201d took days of pulls.",ds:"Built solo with AI agents: the plan as code.",rs:"<b>200+ programs</b>, 40+ monthly users",where:"OnStar International · built solo",title:"Portfolio Made Visible",p:"\u201cWhat launches where, and when?\u201d took days of deck and spreadsheet pulls.",d:"Built it solo with AI agents, turning the export plan into rules as code.",r:"<b>200+ programs</b>, 40+ monthly users",href:"work/tools/pmv.html"}]}
};

const $ = s => document.querySelector(s);
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const screenEl = $("#screen"), ui = $("#ui"), below = $("#below"), openEl = $("#open"), openBody = $("#openBody");
{ const dk = document.getElementById("dockFixed"); const dockSet = () => { const end = innerHeight + scrollY >= document.documentElement.scrollHeight - 3; dk.classList.toggle("docked", end); }; addEventListener("scroll", dockSet, {passive:true}); addEventListener("resize", dockSet); }
const HEAD = "/assets/office/head.webp";
const PUBIMG = {"cio-light": "/assets/office/pubs/cio-light.webp?v=1", "hbr-light": "/assets/office/pubs/hbr-light.webp?v=1", "hn-light": "/assets/office/pubs/hn-light.webp?v=1", "mittr-dark": "/assets/office/pubs/mittr-dark.webp?v=1", "pe-light": "/assets/office/pubs/pe-light.webp?v=1", "sb-dark": "/assets/office/pubs/sb-dark.webp?v=1", "sb-light": "/assets/office/pubs/sb-light.webp?v=1", "sloan-light": "/assets/office/pubs/sloan-light.webp?v=1"};
const QS = new URLSearchParams(location.search);
let entry = QS.get("entry") || (() => { try { return localStorage.getItem("mfEntry"); } catch(_){ return null; } })() || "scroll";
if (!["tap","scroll"].includes(entry)) entry = "scroll";
let forceTex = QS.get("css") === "0";
const isTex = () => document.body.classList.contains("tex");
const isTap = () => document.body.classList.contains("tap");
/* a visitor who was here in the last 2 hours skips the zoom-in, and on a laptop lands on the screen ready to click */
/* ?about=1 (every About link on the site) lands on Home with About open */
const ABOUTQ = QS.has("about");
if (ABOUTQ) try { QS.delete("about"); history.replaceState(history.state, "", location.pathname + (QS.toString() ? "?" + QS : "") + location.hash); } catch(_){}
const RETURN = (() => { try { const t = +localStorage.getItem("mfSeen") || 0, now = Date.now(); localStorage.setItem("mfSeen", String(now)); return now - t < 2*3600e3; } catch(_){ return false; } })();
const CHEV = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>';
const HAND = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="animation:none"><path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V10m0-1.5a1.5 1.5 0 0 1 3 0V11m0-1a1.5 1.5 0 0 1 3 0v4.5a6 6 0 0 1-6 6h-1a6 6 0 0 1-4.6-2.2L4 16a1.6 1.6 0 0 1 2.4-2.1L9 16"/></svg>';

/* ---------- mode: desk (everything on the display) or scroll (phone and tablet) ---------- */
const deskMode = () => innerWidth >= 900 && innerWidth / innerHeight >= 1.2;
let mode = deskMode() ? "desk" : "scroll";
let lever = new URLSearchParams(location.search).get("for");
const leverAsked = !!lever;   /* a visitor who came with ?for= gets no rotation */
lever = {consulting:"strategy",strategy:"strategy",product:"product",transformation:"transformation",ai:"ai",built:"ai"}[lever] || "strategy";

/* round 28: every tab's headline gets the same height (the tallest line at this width), so the tabs and cards never move when the headline changes */
let headRO = null, headRAF = 0;   /* re-measure on the next frame, never inside the observer (Safari logged "ResizeObserver loop" errors) */
function lockHeads(){
  document.querySelectorAll("[data-headline]").forEach(e => {
    if (!headRO && "ResizeObserver" in window) headRO = new ResizeObserver(es => { if (es.some(x => x.target.offsetWidth && Math.round(x.contentRect.width) !== +(x.target.dataset.hw || 0))) { cancelAnimationFrame(headRAF); headRAF = requestAnimationFrame(() => lockHeads()); } });
    if (headRO && !e.dataset.hro) { e.dataset.hro = "1"; headRO.observe(e); }
    const w = e.offsetWidth; if (!w) return;
    const keep = e.textContent; e.style.minHeight = "";
    let h = 0; for (const k in SETS) { e.textContent = SETS[k].line; h = Math.max(h, e.offsetHeight); }
    e.textContent = keep;
    e.dataset.hw = Math.round(w); e.style.minHeight = h + "px";
  });
}
/* round 29: moving previews on the Built with AI cards. Each starts when its card is on screen and stops when it leaves;
   pictures load one at a time, so the page itself loads no faster or slower than before */
const PVA = (/^(localhost|127\.0\.0\.1|(www\.)?marcinfracz\.ai)$/.test(location.hostname) ? "/" : SITE) + "assets/portfolio/";
const PV = {
  cn: {tag:"Live talk", dark:true, video:true, lp:["trip","fancy","cars","shows","vote"].map(n => "china/lp-" + n)},
  ev: {tag:"Live app", dark:false, lp:["charge","curves","compare","when","home"].map(n => "ev/lp-" + n), ph:["charge","curves","compare","when","home"].map(n => "ev/" + n)},
  pmv:{tag:"Live app", dark:true, lp:["world","zoom","timeline"].map(n => "pmv/app-" + n)}
};
const pvDark = () => { try { return state.t === "night"; } catch (e){ return false; } };
const pvLive = new Set(); let pvIO = null;
const pvHTML = (c, go) => `<span class="pv pv-${c.pv}" data-pv="${c.pv}"><span class="pv-tag" aria-hidden="true"><i></i>${PV[c.pv].tag}</span>${go ? `<span class="pv-go">${c.go || "See the story"} →</span>` : ""}<span class="pv-lp"><span class="pv-s"></span></span>${PV[c.pv].ph ? '<span class="pv-ph"><span class="pv-s"></span></span>' : ""}</span>`;
function pvStop(){ pvLive.forEach(r => { clearTimeout(r.t); r.on = false; r.el.querySelectorAll("video").forEach(v => { v.pause(); v.removeAttribute("src"); v.load(); }); if (pvIO) pvIO.unobserve(r.el); }); pvLive.clear(); }
function pvStart(root){
  root.querySelectorAll(".pv").forEach(el => {
    const cfg = PV[el.dataset.pv], scr = [...el.querySelectorAll(".pv-s")];
    const r = {el, cfg, i: -1, t: 0, on: false, gen: 0, dk: null};
    const url = (b, ext) => PVA + b + (cfg.dark && pvDark() ? "-dark" : "") + ext;
    const layer = (box, j, tag) => { let m = box.children[j]; if (!m){ for (let q = box.children.length; q <= j; q++){ m = document.createElement(tag); m.alt = ""; if (tag === "video"){ m.muted = true; m.playsInline = true; m.setAttribute("playsinline", ""); m.preload = "none"; } box.appendChild(m); } m = box.children[j]; } return m; };
    const next = () => { if (r.on) show((r.i + 1) % cfg.lp.length); };
    function show(i){
      const g = ++r.gen; r.i = i; clearTimeout(r.t); r.dk = pvDark();
      scr.forEach((box, b) => {
        const list = b ? cfg.ph : cfg.lp;
        if (cfg.video && !reduce){
          const v = layer(box, i, "video"); v.poster = url(list[i], ".webp"); const src = url(list[i], ".mp4") + "?v=2";
          if (v.dataset.s !== src){ v.dataset.s = src; v.src = src; }
          try { v.currentTime = 0; } catch (e){}
          const on = () => { if (g !== r.gen) return; [...box.children].forEach(x => { if (x !== v){ x.classList.remove("on"); if (x.pause) x.pause(); } }); v.classList.add("on"); };
          v.onended = () => { if (g === r.gen) next(); };
          v.onloadeddata = on; if (v.readyState >= 2) on();
          const p = v.play(); if (p && p.catch) p.catch(() => { on(); r.t = setTimeout(next, 8600); });
          r.t = setTimeout(next, 14000); /* a clip that never ends still moves on */
        } else {
          const im = layer(box, i, "img"), src = url(list[i], ".webp");
          const on = () => { if (g !== r.gen) return; [...box.children].forEach(x => x.classList.toggle("on", x === im)); };
          if (im.dataset.s !== src){ im.dataset.s = src; im.onload = on; im.src = src; } else on();
          if (im.complete && im.naturalWidth) on();
          if (b === 0 && !reduce) r.t = setTimeout(() => { if (g === r.gen) next(); }, 3600);
          const nb = list[(i + 1) % list.length]; if (!reduce) setTimeout(() => { if (g === r.gen && r.on){ const pre = new Image(); pre.src = url(nb, ".webp"); } }, 900);
        }
      });
    }
    r.go = () => { if (r.on) return; r.on = true; show(r.i < 0 ? 0 : r.i); };
    r.halt = () => { r.on = false; r.gen++; clearTimeout(r.t); el.querySelectorAll("video").forEach(v => v.pause()); };
    r.retheme = () => { if (r.on && r.dk !== pvDark()) show(r.i); };
    pvLive.add(r);
    if (!pvIO && "IntersectionObserver" in window) pvIO = new IntersectionObserver(es => es.forEach(e => { const rr = [...pvLive].find(x => x.el === e.target); if (rr) (e.isIntersecting ? rr.go() : rr.halt()); }), {threshold: .2});
    if (pvIO) pvIO.observe(el); else r.go();
  });
}
function pvTheme(){ pvLive.forEach(r => r.retheme()); }
function renderSet(k){
  lever = k;
  document.querySelectorAll(".lever button").forEach(b => b.setAttribute("aria-pressed", b.dataset.k === k));
  const s = SETS[k];
  document.querySelectorAll("[data-headline]").forEach(e => e.textContent = s.line);
  lockHeads();
  const STEP = {p:'<svg viewBox="0 0 24 24"><path d="M12 6v7.5M12 18h.01"/></svg>', d:'<svg viewBox="0 0 24 24"><path d="M5 12h13M13 6.5l5.5 5.5-5.5 5.5"/></svg>', r:'<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>'};
  const OK = '<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>', GO = '<svg class="go" viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg>';
  pvStop();
  document.querySelectorAll("[data-cards]").forEach(e => e.innerHTML = e.closest(".pg") ? s.cards.map(c => `<a class="card${c.pv ? " ai" : ""}" href="${SITE + c.href}">${c.pv ? pvHTML(c) : ""}<div class="cb"><div class="where"><img src="${LOGO[c.logo]}" alt="">${c.where}</div><h3>${c.title}</h3><p class="pr">${c.p}</p><p class="rs">${OK}<span>${c.r}</span></p></div>${GO}</a>`).join("") : s.cards.map(c => c.pv ? `<a class="card story ai" href="${SITE + c.href}">${pvHTML(c, 1)}<h3><img src="${LOGO[c.logo]}" alt="">${c.title}</h3><ol class="steps"><li class="sp"><i>${STEP.p}</i><b class="k">Problem</b><span>${c.ps}</span></li><li class="sd"><i>${STEP.d}</i><b class="k">What I did</b><span>${c.ds}</span></li><li class="sr"><i>${STEP.r}</i><b class="k">Result</b><span>${c.rs}</span></li></ol></a>` : `<a class="card story" href="${SITE + c.href}"><div class="where"><img src="${LOGO[c.logo]}" alt="">${c.where}</div><h3>${c.title}</h3><ol class="steps"><li class="sp"><i>${STEP.p}</i><b class="k">Problem</b><span>${c.p}</span></li><li class="sd"><i>${STEP.d}</i><b class="k">What I did</b><span>${c.d}</span></li><li class="sr"><i>${STEP.r}</i><b class="k">Result</b><span>${c.r}</span></li></ol><span class="go">${c.go || "See the story"} →</span></a>`).join(""));
  document.querySelectorAll("[data-cards]").forEach(pvStart);
}
/* round 21: the headshot easter egg, brought back from the Dec 18 home page */
const EGG = (/^(localhost|127\.0\.0\.1|(www\.)?marcinfracz\.ai)$/.test(location.hostname) ? "/" : SITE) + "assets/headshots/egg/e";
function eggWire(root){
  root.querySelectorAll(".hero .ph").forEach(box => {
    if (box.dataset.egg) return; box.dataset.egg = "1";
    const egg = box.querySelector(".ph-egg"), N = 20, cache = {};
    let last = 0, timer = 0, busy = false, hovering = false, taps = 0, tapT = 0;
    const url = n => EGG + (n < 10 ? "0" : "") + n + ".webp";
    const pick = () => { let n; do { n = 1 + Math.floor(Math.random()*N); } while (n === last); return n; };
    const load = n => cache[n] || (cache[n] = new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i.src); i.onerror = rej; i.src = url(n); }));
    const jolt = () => { if (reduce) return; egg.classList.remove("glitch"); void egg.offsetWidth; egg.classList.add("glitch"); };
    const glitch = () => { if (busy) return; busy = true; const n = pick(); last = n;
      load(n).then(src => { egg.src = src; box.classList.add("on"); jolt();
        setTimeout(jolt, reduce ? 700 : 560);
        setTimeout(() => { box.classList.remove("on"); busy = false; load(pick()); }, reduce ? 820 : 800); }).catch(() => { busy = false; }); };
    const loop = () => { if (!hovering) return; glitch(); timer = setTimeout(loop, 1200 + Math.random()*900); };
    box.addEventListener("pointerenter", e => { if (e.pointerType !== "mouse" || reduce) return; hovering = true; clearTimeout(timer); load(pick()); timer = setTimeout(loop, 250); });
    box.addEventListener("pointerleave", e => { if (e.pointerType !== "mouse") return; hovering = false; clearTimeout(timer); });
    /* 5 quick clicks open the kids page (Game Lab, with Scouts and Apps one tap away); the first click on a laptop still just sits you down at the screen */
    box.addEventListener("click", () => { if (!isOpen) return; clearTimeout(tapT); taps++; if (!hovering) glitch();
      if (taps >= 5){ taps = 0; window.open(SITE + "kids/", "_blank", "noopener"); return; }
      tapT = setTimeout(() => { taps = 0; }, 700); });
  });
}
/* Dec 20: the tabs step on by themselves so visitors see there are four: 8 s each, through all four twice, then rest on the first.
   A tap or click on a tab or a card, hovering the cards, scrolling, a key or a hash stops it for good; reduced motion never starts it. */
const ROT_MS = 8000, ROT_KEYS = ["strategy", "product", "transformation", "ai"];
let rotOn = !leverAsked && !matchMedia("(prefers-reduced-motion: reduce)").matches && !location.hash, rotLeft = 8, rotTimer = null, rotSeen = false, rotIO = null;
function rotStop(){ if (!rotOn) return; rotOn = false; clearTimeout(rotTimer); rotTimer = null; document.querySelectorAll(".lever").forEach(l => l.classList.remove("rot")); }
function rotPaint(){ document.querySelectorAll(".lever").forEach(l => { l.classList.remove("rot"); if (rotOn && rotSeen && rotLeft > 0){ void l.offsetWidth; l.classList.add("rot"); } }); }
function rotArm(){ clearTimeout(rotTimer); rotTimer = null; if (!rotOn || !rotSeen || document.hidden || rotLeft <= 0){ rotPaint(); return; }
  rotPaint();
  rotTimer = setTimeout(() => { if (!rotOn) return; rotLeft--; renderSet(ROT_KEYS[(ROT_KEYS.indexOf(lever) + 1) % 4]); if (rotLeft <= 0){ rotOn = false; } rotArm(); }, ROT_MS); }
function rotWire(){
  if (!rotOn) return;
  document.documentElement.style.setProperty("--rotT", ROT_MS + "ms");
  if (rotIO) rotIO.disconnect();
  const levers = [...document.querySelectorAll(".lever")];
  if ("IntersectionObserver" in window){ const vis = new Set(); rotIO = new IntersectionObserver(es => { es.forEach(e => e.isIntersecting && e.intersectionRatio > .4 ? vis.add(e.target) : vis.delete(e.target)); const was = rotSeen; rotSeen = vis.size > 0; if (rotSeen !== was) rotArm(); }, {threshold:[0, .4, .8]}); levers.forEach(l => rotIO.observe(l)); }
  else { rotSeen = true; rotArm(); }
  document.querySelectorAll("[data-cards]").forEach(c => { c.addEventListener("pointerdown", rotStop, {passive:true}); c.addEventListener("pointerenter", e => { if (e.pointerType === "mouse") rotStop(); }); c.addEventListener("focusin", rotStop); });
}
["wheel", "touchmove", "keydown"].forEach(t => addEventListener(t, rotStop, {passive:true, capture:true}));
document.addEventListener("visibilitychange", () => rotArm());
function wire(root){
  eggWire(root);
  root.querySelectorAll(".lever button").forEach(b => b.onclick = () => { rotStop(); renderSet(b.dataset.k); });
  rotWire();
  root.querySelectorAll("[data-contact]").forEach(a => { a.onclick = openSheet; a.onkeydown = e => { if (e.key === "Enter" || e.key === " "){ e.preventDefault(); openSheet(); } }; });
}
let DW = 1280, DH = 720;
function buildUI(){
  mode = deskMode() ? "desk" : "scroll";
  document.body.classList.toggle("desk", mode === "desk");
  const tex = mode !== "desk" || forceTex, tap = mode === "desk" || entry === "tap";
  document.body.classList.toggle("tex", tex); document.body.classList.toggle("tap", tap);
  if (!tex){ DW = 1280; ui.innerHTML = $("#tDesk").innerHTML; below.innerHTML = ""; openBody.innerHTML = ""; }
  else { DW = 600; ui.innerHTML = $("#tHero").innerHTML; (tap ? openBody : below).innerHTML = $("#tBelow").innerHTML; (tap ? below : openBody).innerHTML = ""; }
  const cue = $("#cue");
  if (tap){ cue.innerHTML = HAND + (mode === "desk" ? "Click the screen" : "Tap the screen"); cue.removeAttribute("href"); cue.setAttribute("role", "button"); cue.onclick = e => { e.preventDefault(); openEntry(); }; }
  else { cue.innerHTML = CHEV + "See my work"; cue.setAttribute("href", "#below"); cue.removeAttribute("role"); cue.onclick = null; }
  document.querySelectorAll("#cmp button").forEach(b => b.setAttribute("aria-pressed", b.dataset.e === entry));
  DH = Math.round(DW * PANEL_H / PANEL_W);
  ui.style.width = DW + "px"; ui.style.height = DH + "px";
  screenEl.style.width = DW + "px"; screenEl.style.height = DH + "px";
  wire(document); renderSet(lever);
}
const sheet = $("#sheet");
let sheetFrom = null;
function openSheet(){ sheetFrom = document.activeElement; sheet.classList.add("open"); setTimeout(() => sheet.querySelector("input").focus({preventScroll:true}), 30); }
function closeSheet(){ if (!sheet.classList.contains("open")) return; sheet.classList.remove("open"); if (location.hash === "#contact") try { history.replaceState(null, "", location.pathname + location.search); } catch(e){} if (sheetFrom && sheetFrom.focus) try { sheetFrom.focus({preventScroll:true}); } catch(e){} }
$("#sheetClose").onclick = closeSheet;
sheet.onclick = e => { if (e.target === sheet) closeSheet(); };
addEventListener("keydown", e => { if (e.key === "Escape") closeSheet(); });
/* Dec 18: the form sends through Web3Forms, so messages land in Marcin's inbox without the visitor's mail app */
const W3F_KEY = "5430dadb-e2be-4640-b4b2-d33556548fb7";
async function w3fSend(fields){
  const r = await fetch("https://api.web3forms.com/submit", { method: "POST", headers: { "Content-Type": "application/json", "Accept": "application/json" }, body: JSON.stringify(Object.assign({ access_key: W3F_KEY, from_name: "marcinfracz.ai", botcheck: false }, fields)) });
  const d = await r.json().catch(() => ({}));
  if (!r.ok || !d.success) throw new Error(d.message || "send failed");
}
$("#cform").onsubmit = async e => {
  e.preventDefault(); const f = e.target, btn = f.querySelector('button[type="submit"]'), st = $("#cstat");
  const say = (t, k) => { st.textContent = t; st.className = "cstat " + (k || ""); st.hidden = !t; };
  const subject = "Website contact: " + f.topic.value;
  if (f.botcheck && f.botcheck.checked) { f.reset(); say("Thanks, your message is on its way.", "ok"); return; }
  btn.disabled = true; btn.textContent = "Sending\u2026"; say("");
  try {
    await w3fSend({ subject, name: f.name.value, email: f.email.value, topic: f.topic.value, message: f.message.value, page: "home" });
    f.reset(); btn.textContent = "Sent"; say("Thanks, your message is on its way. I'll reply by email.", "ok");
    setTimeout(() => { btn.disabled = false; btn.textContent = "Send"; }, 4000);
  } catch (err) { btn.disabled = false; btn.textContent = "Send"; say("That didn't send. Please try again, or use Email me below.", "err"); }
};
/* old links: #contact opens the form, #product / #strategy / #transformation pick the cards */
function fromHash(){
  const h = (location.hash || "").slice(1).toLowerCase();
  if (h === "contact"){ openSheet(); return; }
  const k = {consulting:"strategy", strategy:"strategy", product:"product", transformation:"transformation", jv:"transformation", jvs:"transformation", ai:"ai", built:"ai"}[h];
  if (k){ rotStop(); renderSet(k); try { history.replaceState(null, "", location.pathname + location.search); } catch(e){} }
}
addEventListener("hashchange", fromHash);

/* ---------- tap the screen: the screen opens to the whole page ---------- */
let isOpen = false, afterOpen = null, afterClose = null;
/* move focus to Back to the desk only for keyboard visitors, so a mouse click leaves no ring on it */
let kbd = false; addEventListener("keydown", () => { kbd = true; }, true); addEventListener("pointerdown", () => { kbd = false; }, true);
const runAfter = k => { const f = k === "o" ? afterOpen : afterClose; if (k === "o") afterOpen = null; else afterClose = null; if (f) f(); };
function clipTo(r){ openEl.style.clipPath = r ? `inset(${r.t.toFixed(1)}px ${(innerWidth - r.r).toFixed(1)}px ${(innerHeight - r.b).toFixed(1)}px ${r.l.toFixed(1)}px round 3px)` : "inset(0px 0px 0px 0px round 0px)"; }
const flatRect = () => { const b = screenEl.getBoundingClientRect(); return {l:b.left, t:b.top, r:b.right, b:b.bottom}; };
/* in a wide window the page is used right on the screen, close up; in a tall one the camera goes into the screen */
const inScreen = () => !document.body.classList.contains("tex") || (innerWidth/innerHeight >= 1.2 && innerWidth >= 700);
function placeIn(r){ openEl.style.inset = `${Math.max(0, r.t).toFixed(1)}px ${Math.max(0, innerWidth - r.r).toFixed(1)}px ${Math.max(0, innerHeight - r.b).toFixed(1)}px ${Math.max(0, r.l).toFixed(1)}px`; }
function openEntry(){
  if (isOpen || !isTap()) return; isOpen = true; document.body.classList.remove("leaving"); document.body.classList.add("opened");
  if (!isTex()){ if (api) api.setOpen(1, () => { if (kbd) try { $("#deskBack").focus({preventScroll:true}); } catch(_){} runAfter("o"); }); else runAfter("o"); return; }
  if (inScreen() && api){
    api.setOpen(1, () => {
      openEl.scrollTop = 0; openEl.style.transition = "none"; openEl.classList.add("inscreen"); openEl.style.clipPath = "none"; placeIn(api.screenRect()); void openEl.offsetWidth; openEl.style.transition = "";
      openEl.classList.add("show", "full");
      setTimeout(() => { try { $("#openBack").focus({preventScroll:true}); } catch(_){} }, 500);
    });
    return;
  }
  const reveal = () => {
    openEl.scrollTop = 0; openEl.style.transition = "none"; clipTo(api ? api.screenRect() : flatRect()); void openEl.offsetWidth; openEl.style.transition = "";
    openEl.classList.add("show");
    setTimeout(() => { clipTo(null); openEl.classList.add("full"); }, reduce ? 0 : 260);
    setTimeout(() => { try { $("#openBack").focus({preventScroll:true}); } catch(_){} }, 900);
  };
  if (api) api.setOpen(1, reveal); else reveal();
}
function closeEntry(instant){
  if (!isOpen) return;
  if (!isTex()){ isOpen = false; const b = document.body.classList; b.add("leaving"); const back = () => { b.remove("opened", "leaving"); runAfter("c"); }; if (api) api.setOpen(0, back, instant); else back(); return; }
  if (openEl.classList.contains("inscreen")){
    const fin = () => { openEl.classList.remove("show", "inscreen"); openEl.style.inset = ""; openEl.style.clipPath = ""; isOpen = false; const b = document.body.classList; b.add("leaving"); const back = () => b.remove("opened", "leaving"); if (api) api.setOpen(0, back, instant); else back(); };
    openEl.classList.remove("full"); openEl.style.opacity = "0";
    if (instant) fin(); else setTimeout(() => { fin(); openEl.style.opacity = ""; }, reduce ? 0 : 340);
    if (instant) openEl.style.opacity = "";
    return;
  }
  const done = () => { openEl.classList.remove("show"); document.body.classList.remove("opened"); isOpen = false; api && api.setOpen(0, null, instant); };
  openEl.classList.remove("full");
  if (instant){ openEl.style.transition = "none"; done(); void openEl.offsetWidth; openEl.style.transition = ""; return; }
  clipTo(api ? api.screenRect() : flatRect());
  setTimeout(done, reduce ? 0 : 600);
}
$("#openBack").onclick = () => closeEntry();
$("#deskBack").onclick = () => { hideAbout(); closeEntry(); };
$("#deskGuide").onclick = () => { hideAbout(); window.mfGuide && window.mfGuide.open(); };
/* the guide clicks the screen for the visitor, then walks them back out (laptop only) */
window.mfOffice = { open(cb){ if (isOpen || !isTap()){ cb && cb(); return; } afterOpen = cb || null; openEntry(); }, close(cb){ if (!isOpen){ cb && cb(); return; } afterClose = cb || null; closeEntry(); } };
/* round 12: About opens inside the same screen on the laptop; on phone and tablet it slides up over the room.
   about.html knows it is inside this page, hides its own top bar and sends its links here. */
const ABOUT = /^(localhost|127\.0\.0\.1|(www\.)?marcinfracz\.ai)$/.test(location.hostname) ? "/about.html" : "https://marcinfracz.ai/about.html";
const aboutSheet = $("#aboutSheet"), useSheet = () => isTex() || !isTap();
/* round 31: the About page inside the screen follows light and dark as the visitor switches, not only when it first loads */
function aboutTheme(){ const dark = state.t === "night"; document.querySelectorAll(".aboutView iframe, #aboutSheet iframe").forEach(f => { try { f.contentDocument.documentElement.setAttribute("data-theme", dark ? "dark" : "light"); } catch (e){} }); }
const aboutFrame = () => { const f = document.createElement("iframe"); f.title = "About Marcin"; f.src = ABOUT; f.addEventListener("load", aboutTheme); return f; };
function showAbout(){
  if (useSheet()){
    if (!aboutSheet.querySelector("iframe")) aboutSheet.appendChild(aboutFrame());
    aboutSheet.classList.add("on"); document.body.classList.add("abOn"); if (kbd) setTimeout(() => { try { aboutSheet.querySelector(".aboutHome").focus({preventScroll:true}); } catch(_){} }, 450);
    return;
  }
  if (!isOpen){ window.mfOffice.open(showAbout); return; }
  const dm = ui.querySelector(".deskmain"); if (!dm) return;
  let v = dm.querySelector(".aboutView");
  if (!v){ v = document.createElement("div"); v.className = "aboutView"; v.innerHTML = '<button class="aboutHome" type="button" aria-label="Back to Home"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l-6 6 6 6"/></svg>Home</button>'; v.appendChild(aboutFrame()); v.querySelector(".aboutHome").onclick = hideAbout; dm.prepend(v); }
  ui.classList.add("ab"); ui.querySelectorAll('.top nav a[href$="/about.html"]').forEach(a => a.classList.add("on"));
}
function hideAbout(){
  aboutSheet.classList.remove("on"); document.body.classList.remove("abOn"); ui.classList.remove("ab"); ui.querySelectorAll(".top nav a.on").forEach(a => a.classList.remove("on"));
}
aboutSheet.querySelector(".aboutHome").onclick = hideAbout;
document.addEventListener("click", e => {
  if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const a = e.target.closest && e.target.closest('a[href$="/about.html"]'); if (!a) return;
  e.preventDefault(); if (typeof menuOpen === "function") menuOpen(false); showAbout();
});
addEventListener("keydown", e => { if (e.key === "Escape" && aboutSheet.classList.contains("on")) hideAbout(); });
/* links clicked inside About: other pages open in a new tab as they do from Home, Contact opens the note here */
addEventListener("message", e => {
  if (e.origin !== location.origin || !e.data || !e.data.mfStart) return;
  const m = e.data.mfStart;
  if (m.act === "contact") openSheet(); else if (m.act === "desktop") hideAbout(); else if (m.href) window.open(m.href, "_blank", "noopener");
});
/* on the laptop the first click on the screen sits you down at it */
ui.addEventListener("click", e => { if (!isOpen && !isTex() && isTap()){ e.preventDefault(); e.stopPropagation(); afterOpen = (e.target.closest && e.target.closest('a[href$="/about.html"]')) ? showAbout : null; openEntry(); } }, true);
addEventListener("keydown", e => { if (e.key === "Escape" && isOpen && !sheet.classList.contains("open") && $("#menu").hidden) closeEntry(); });
document.querySelectorAll("#cmp button").forEach(b => b.onclick = () => {
  if (entry === b.dataset.e) return;
  closeEntry(true); entry = b.dataset.e; try { localStorage.setItem("mfEntry", entry); } catch(_){}
  scrollTo(0, 0); buildUI(); applyTheme(); api ? api.relayout() : flatLayout();
});

/* the display panel in meters: a 27 inch 16:9 screen */
const PANEL_W = .598, PANEL_H = .3364;

/* ---------- time, rooms, controls ---------- */
function shanghaiHour(){
  const p = new Intl.DateTimeFormat("en-US",{timeZone:"Asia/Shanghai",hour:"numeric",minute:"2-digit",hour12:false}).formatToParts(new Date());
  return (+p.find(x=>x.type==="hour").value % 24) + (+p.find(x=>x.type==="minute").value)/60;
}
const timeFor = h => (h >= 7 && h < 17) ? "day" : ((h >= 5 && h < 7) || (h >= 17 && h < 19)) ? "dusk" : "night";
/* the clock shows Shanghai time; if the hour picked in the room doesn't match it, the clock moves to that hour (minutes stay real) */
function tickClock(){
  const p = new Intl.DateTimeFormat("en-US",{timeZone:"Asia/Shanghai",hour:"numeric",hour12:false,minute:"2-digit"}).formatToParts(new Date());
  let h = +p.find(x => x.type === "hour").value % 24; const m = p.find(x => x.type === "minute").value;
  const band = {day:[7,16,10], dusk:[17,19,18], night:[20,30,21]}[state.t], hh = h < 7 ? h + 24 : h;
  if (hh < band[0] || hh > band[1]) h = band[2];
  $("#clock").textContent = (innerWidth < 700 ? "" : "Shanghai ") + ((h % 12) || 12) + ":" + m + (h % 24 < 12 ? " AM" : " PM");
}
const ROOMS = [{key:"river", name:"Riverside office · Huangpu River"}, {key:"sky", name:"Apartment · above the clouds"}];
const state = {t: "day", lights: true, room: 1};   /* round 23: the apartment (his EUC and Luckin mug) opens first; ?room=river opens the office */
setInterval(tickClock, 30000);
/* light or dark is one choice for the whole site (mf-site-prefs-v7.dark, shared with the Timeline, Portfolio and the Road):
   the office opens as the visitor last chose, here or on any other page, and saves what they pick here */
const PREF_KEY = "mf-site-prefs-v7";
function prefT(){ try { const p = JSON.parse(localStorage.getItem(PREF_KEY) || "{}"); if (typeof p.dark !== "boolean") return null;
  return p.dark ? "night" : (["day","dusk"].includes(p.officeT) ? p.officeT : "day"); } catch (e){ return null; } }
function savePrefT(t){ try { const p = JSON.parse(localStorage.getItem(PREF_KEY) || "{}"); p.dark = t === "night"; p.officeT = t; localStorage.setItem(PREF_KEY, JSON.stringify(p)); } catch (e){} }
const qt = new URLSearchParams(location.search).get("t"); if (["day","dusk","night"].includes(qt)) state.t = qt; else { const pt = prefT(); if (pt) state.t = pt; }
const qr = new URLSearchParams(location.search).get("room"); if (qr === "sky") state.room = 1; else if (qr === "river") state.room = 0;
state.lights = state.t !== "day"; /* room lights are for dusk and night; daylight opens with them off */
let api = null;
function applyTheme(){
  const dark = state.t === "night"; tickClock();
  document.documentElement.style.background = dark ? "#0b0e14" : "#e6ebf1";
  { const m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = dark ? "#0b0e14" : "#e6ebf1"; }
  for (const el of [screenEl, below, sheet, $("#dockWrap"), openEl, $("#menu"), $("#aboutSheet")]){ el.classList.toggle("L", !dark); el.classList.toggle("D", dark); }
  document.querySelectorAll("#ctl [data-t]").forEach(b => b.setAttribute("aria-pressed", b.dataset.t === state.t));
  { const dt = $("#deskTheme"); dt.classList.toggle("dk", dark); dt.setAttribute("aria-label", dark ? "Switch to light" : "Switch to dark"); dt.querySelector("span").textContent = dark ? "Light" : "Dark"; }
  $("#lightBtn").setAttribute("aria-pressed", state.lights);
  $("#roomName").textContent = ROOMS[state.room].name;
  syncMenu(); pvTheme(); if (typeof aboutTheme === "function") aboutTheme();
  if (api) api.hero();
  if (!api) $("#bg").style.backgroundImage = `url(${IMG[ROOMS[state.room].key + "-" + state.t]})`;
}
document.querySelectorAll("#ctl [data-t]").forEach(b => b.onclick = () => { if (state.t !== b.dataset.t){ state.t = b.dataset.t; state.lights = state.t !== "day"; } savePrefT(state.t); applyTheme(); api && api.look(); });
/* coming back with Back, or after a change in another tab: follow the saved choice */
function followPref(){ const pt = prefT(); if (pt && pt !== state.t && !(pt === "day" && state.t === "dusk")){ state.t = pt; state.lights = state.t !== "day"; applyTheme(); api && api.look(); } }
addEventListener("pageshow", e => { if (e.persisted) followPref(); });
addEventListener("storage", e => { if (e.key === PREF_KEY) followPref(); });
$("#lightBtn").onclick = () => { state.lights = !state.lights; applyTheme(); api && api.look(); };
$("#roomBtn").onclick = () => { if (api) api.switchRoom(); else { state.room = (state.room + 1) % 2; applyTheme(); } };

/* ---------- site menu ---------- */
const menu = $("#menu"), menuShade = $("#menuShade"), menuBtn = $("#menuBtn");
function syncMenu(){
  const menu = $("#menu");
  menu.querySelectorAll("[data-mt]").forEach(b => b.setAttribute("aria-pressed", b.dataset.mt === state.t));
  menu.querySelectorAll("[data-mr]").forEach(b => b.setAttribute("aria-pressed", +b.dataset.mr === state.room));
  $("#mLights").setAttribute("aria-checked", state.lights);
}
function menuOpen(on){
  menu.hidden = menuShade.hidden = !on; menuBtn.setAttribute("aria-expanded", on); $("#deskMenu").setAttribute("aria-expanded", on);
  if (on){ syncMenu(); if (kbOpen) setTimeout(() => menu.querySelector("a").focus({preventScroll:true}), 30); } else if (menu.contains(document.activeElement)) (isOpen ? $("#deskMenu") : menuBtn).focus({preventScroll:true});
}
let kbOpen = false;
menuBtn.onclick = e => { e.stopPropagation(); kbOpen = e.detail === 0; menuOpen(menu.hidden); };
/* round 20: in the close-up screen view, Menu and a one-tap light/dark switch sit next to Guide */
$("#deskMenu").onclick = e => { e.stopPropagation(); kbOpen = e.detail === 0; hideAbout(); menuOpen(menu.hidden); };
$("#deskTheme").onclick = () => $(`#ctl [data-t="${state.t === "night" ? "day" : "night"}"]`).click();
menuShade.onclick = () => menuOpen(false);
addEventListener("keydown", e => { if (e.key === "Escape" && !menu.hidden) menuOpen(false); });
menu.querySelectorAll("a[href]").forEach(a => a.addEventListener("click", () => setTimeout(() => menuOpen(false), 0)));
const mC = $("#mContact"); mC.onclick = () => { menuOpen(false); openSheet(); }; mC.onkeydown = e => { if (e.key === "Enter" || e.key === " "){ e.preventDefault(); mC.onclick(); } };
menu.querySelectorAll("[data-mt]").forEach(b => b.onclick = () => $(`#ctl [data-t="${b.dataset.mt}"]`).click());
$("#mLights").onclick = () => $("#lightBtn").click();
menu.querySelectorAll("[data-mr]").forEach(b => b.onclick = () => { if (+b.dataset.mr !== state.room) $("#roomBtn").click(); setTimeout(syncMenu, 900); });
$("#mGuide").onclick = () => { menuOpen(false); window.mfGuide && window.mfGuide.open(); };

/* ---------- still fallback ---------- */
function flatLayout(){
  const W = innerWidth, H = mode === "desk" ? innerHeight : innerHeight;
  const w = mode === "desk" ? Math.min(W * .66, H * .66 * 16/9) : W * .92, h = w * PANEL_H / PANEL_W;
  const s = w / DW;
  screenEl.style.transform = `translate(${(W - w)/2}px,${mode === "desk" ? (H - h)/2 : H * .36 - h/2}px) scale(${s})`;
  screenEl.style.transformOrigin = "0 0";
}

/* ---------- 3D ---------- */
function build3D(){
  const T = window.THREE; if (!T) throw new Error("no three");
  const canvas = $("#gl");
  const renderer = new T.WebGLRenderer({canvas, antialias:true, powerPreference:"high-performance"});
  if (!renderer.getContext()) throw new Error("no gl");
  renderer.debug.checkShaderErrors = false;   /* speed: no stall per shader build */
  renderer.outputEncoding = T.sRGBEncoding;
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.physicallyCorrectLights = true;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  const small = innerWidth < 900 || (navigator.hardwareConcurrency || 8) <= 4;
  let dpr = Math.min(devicePixelRatio || 1, small ? 1.6 : 1.75);
  renderer.setPixelRatio(dpr);
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(32, 1, .03, 120);
  const C = h => new T.Color(h);

  /* ---- textures ---- */
  const canvasTex = (w, h, draw, srgb = true) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d"), w, h); const t = new T.CanvasTexture(c); if (srgb) t.encoding = T.sRGBEncoding; t.anisotropy = 8; return t; };
  const rnd = seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const loader = new T.TextureLoader(), photos = {};
  const photoCb = {}, photoWait = (k, f) => (photoCb[k] = photoCb[k] || []).push(f);
  const photo = k => photos[k] || (photos[k] = (() => { const t = loader.load(IMG[k], () => (photoCb[k] || []).splice(0).forEach(f => f())); t.encoding = T.sRGBEncoding; t.anisotropy = 4; return t; })());
  const oak = canvasTex(1024, 1024, (g, w, h) => {
    const r = rnd(7); const PW = 128;
    for (let x = 0; x < w; x += PW) for (let y = -r()*400; y < h; y += 560 + r()*300){
      const base = 150 + r()*30; g.fillStyle = `rgb(${base+40},${base+8},${base-35})`; g.fillRect(x, y, PW, 900);
      for (let i = 0; i < 26; i++){ const yy = y + r()*900, a = .04 + r()*.08; g.strokeStyle = r() > .5 ? `rgba(90,60,30,${a})` : `rgba(240,210,170,${a})`; g.lineWidth = .6 + r()*1.8; g.beginPath(); g.moveTo(x, yy); g.bezierCurveTo(x + PW*.3, yy + (r()-.5)*30, x + PW*.7, yy + (r()-.5)*30, x + PW, yy + (r()-.5)*10); g.stroke(); }
      for (let i = 0; i < 60; i++){ g.strokeStyle = `rgba(80,50,25,${.03 + r()*.05})`; g.lineWidth = .5 + r(); const xx = x + r()*PW; g.beginPath(); g.moveTo(xx, y); g.lineTo(xx + (r()-.5)*6, y + 900); g.stroke(); }
      g.fillStyle = "rgba(40,26,14,.5)"; g.fillRect(x, y, 2, 900); g.fillRect(x, y, PW, 2);
    }
  });
  oak.wrapS = oak.wrapT = T.RepeatWrapping; oak.repeat.set(3, 3); oak.rotation = Math.PI/2;
  const walnut = canvasTex(1024, 256, (g, w, h) => {
    const r = rnd(11); g.fillStyle = "#5a3a26"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 320; i++){ const y = r()*h, a = .03 + r()*.1; g.strokeStyle = r() > .45 ? `rgba(30,16,8,${a})` : `rgba(170,120,80,${a})`; g.lineWidth = .5 + r()*2.4; g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= w; x += 32) g.lineTo(x, y + Math.sin(x/110 + i*.7)*4 + (r()-.5)*1.4); g.stroke(); }
  });
  const rugTex = canvasTex(512, 512, (g, w, h) => {
    const r = rnd(4); g.fillStyle = "#7d786f"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 26000; i++){ const v = 95 + r()*70|0; g.fillStyle = `rgba(${v},${v-4},${v-10},.18)`; g.fillRect(r()*w, r()*h, 1.5, 1.5); }
    g.strokeStyle = "rgba(40,38,34,.35)"; g.lineWidth = 10; g.strokeRect(22, 22, w - 44, h - 44);
  });
  const lightOak = canvasTex(1024, 256, (g, w, h) => {
    const r = rnd(12); g.fillStyle = "#d8c3a2"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 300; i++){ const y = r()*h, a = .03 + r()*.08; g.strokeStyle = r() > .5 ? `rgba(150,110,70,${a})` : `rgba(250,235,210,${a})`; g.lineWidth = .5 + r()*2.2; g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= w; x += 32) g.lineTo(x, y + Math.sin(x/130 + i*.6)*4 + (r()-.5)*1.4); g.stroke(); }
  });
  const rugTex2 = canvasTex(512, 512, (g, w, h) => {
    const r = rnd(5); g.fillStyle = "#e6ddcf"; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 22000; i++){ const v = 200 + r()*50|0; g.fillStyle = `rgba(${v},${v-10},${v-26},.2)`; g.fillRect(r()*w, r()*h, 1.5, 1.5); }
    g.strokeStyle = "rgba(190,92,58,.55)"; g.lineWidth = 14; g.strokeRect(30, 30, w - 60, h - 60); g.lineWidth = 4; g.strokeRect(58, 58, w - 116, h - 116);
  });
  const keysTex2 = canvasTex(512, 160, (g, w, h) => {
    g.fillStyle = "#2a2c31"; g.fillRect(0, 0, w, h);
    const rows = [14, 14, 13, 12, 9], kh = h / 5.4, acc = ["#e8834a", "#f0c35a", "#6fb3a6"];
    rows.forEach((n, ri) => { const kw = w / 14.6; let x = 6 + (ri === 4 ? kw*2.2 : ri*kw*.18); for (let i = 0; i < n; i++){ const ww = (ri === 4 && i === 4) ? kw*4.6 : kw - 4; g.fillStyle = (i === 0 || i === n - 1) ? acc[ri % 3] : (ri === 4 && i === 4 ? "#e8834a" : "#e9e4da"); g.beginPath(); g.roundRect ? g.roundRect(x, 6 + ri*kh*1.05, ww, kh - 4, 5) : g.rect(x, 6 + ri*kh*1.05, ww, kh - 4); g.fill(); x += ww + 4; } });
  });
  const metroArt = canvasTex(512, 640, (g, w, h) => { g.fillStyle = "#f3efe7"; g.fillRect(0, 0, w, h);
    g.lineWidth = 12; g.lineCap = "round"; g.lineJoin = "round";
    [["#e3002b", [[40,140],[220,140],[300,220],[470,220]]], ["#8cc220", [[90,40],[90,300],[200,410],[200,600]]], ["#fcd600", [[40,520],[260,520],[360,420],[470,420]]], ["#00a0e9", [[420,40],[420,330],[300,450],[300,600]]], ["#b5a8d5", [[40,330],[470,330]]]].forEach(([c, pts]) => { g.strokeStyle = c; g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke(); });
    g.fillStyle = "#fff"; g.strokeStyle = "#222"; g.lineWidth = 4; [[90,140],[300,220],[90,300],[200,410],[360,420],[420,330],[300,450],[200,520],[260,520]].forEach(([x, y]) => { g.beginPath(); g.arc(x, y, 11, 0, Math.PI*2); g.fill(); g.stroke(); }); });
  const codeTex = canvasTex(512, 320, (g, w, h) => { g.fillStyle = "#16181d"; g.fillRect(0, 0, w, h); const r = rnd(31), cols = ["#7aa2f7", "#9ece6a", "#e0af68", "#bb9af7", "#c0caf5"];
    for (let y = 22; y < h - 10; y += 18){ let x = 18 + ((r()*4)|0)*18; while (x < w - 60 && r() > .18){ const ww = 20 + r()*70; g.fillStyle = cols[(r()*5)|0]; g.globalAlpha = .85; g.fillRect(x, y, ww, 7); x += ww + 8; } } g.globalAlpha = 1; });
  const keysTex = canvasTex(512, 160, (g, w, h) => {
    g.fillStyle = "#d9dadd"; g.fillRect(0, 0, w, h);
    const rows = [14, 14, 13, 12, 9], kh = h / 5.4;
    rows.forEach((n, ri) => { const kw = w / 14.6; let x = 6 + (ri === 4 ? kw*2.2 : ri*kw*.18); for (let i = 0; i < n; i++){ const ww = (ri === 4 && i === 4) ? kw*4.6 : kw - 4; g.fillStyle = "#f6f6f7"; g.beginPath(); g.roundRect ? g.roundRect(x, 6 + ri*kh*1.05, ww, kh - 4, 5) : g.rect(x, 6 + ri*kh*1.05, ww, kh - 4); g.fill(); x += ww + 4; } });
  });
  const glowTex = canvasTex(64, 64, (g) => { const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, "rgba(255,255,255,1)"); gr.addColorStop(.22, "rgba(255,255,255,.55)"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); });
  const puffTex = canvasTex(128, 128, (g) => { const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, "rgba(255,255,255,.5)"); gr.addColorStop(.5, "rgba(255,255,255,.18)"); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); });
  function cloudTex(seed, n, yMin, yMax, a){
    const t = canvasTex(1024, 256, (g, w, h) => { const r = rnd(seed);
      for (let i = 0; i < n; i++){ const x = r()*w, y = h*(yMin + r()*(yMax - yMin)), rad = 20 + r()*80;
        for (const dx of [-w, 0, w]){ const gr = g.createRadialGradient(x + dx, y, 0, x + dx, y, rad); gr.addColorStop(0, `rgba(255,255,255,${a})`); gr.addColorStop(1, "rgba(255,255,255,0)"); g.fillStyle = gr; g.fillRect(x + dx - rad, y - rad, rad*2, rad*2); } } });
    t.wrapS = T.RepeatWrapping; return t;
  }
  const wallpaper = canvasTex(512, 288, (g, w, h) => { const gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, "#1b2a4a"); gr.addColorStop(.55, "#3a5f9c"); gr.addColorStop(1, "#d79a6a"); g.fillStyle = gr; g.fillRect(0, 0, w, h); });

  /* ---- materials ---- */
  const M = {
    floor: new T.MeshStandardMaterial({map:oak, color:0xcfc6bb, roughness:.42, metalness:0}),
    rug: new T.MeshStandardMaterial({map:rugTex, roughness:1}),
    desk: new T.MeshPhysicalMaterial({map:walnut, roughness:.45, clearcoat:.22, clearcoatRoughness:.4}),
    black: new T.MeshStandardMaterial({color:0x18191b, roughness:.38, metalness:.75}),
    alu: new T.MeshStandardMaterial({color:0xc9ccd1, roughness:.26, metalness:1}),
    stand: new T.MeshStandardMaterial({color:0x8b8e94, roughness:.45, metalness:.75}),
    bezel: new T.MeshPhysicalMaterial({color:0x050506, roughness:.06, metalness:0, clearcoat:1, clearcoatRoughness:.03}),
    disp: new T.MeshBasicMaterial({map:wallpaper}),
    keys: new T.MeshStandardMaterial({map:keysTex, roughness:.55, metalness:.1}),
    white: new T.MeshStandardMaterial({color:0xf0efec, roughness:.5}),
    ceramic: new T.MeshPhysicalMaterial({color:0xece6dc, roughness:.2, clearcoat:.8}),
    coffee: new T.MeshStandardMaterial({color:0x5a5a5a, roughness:.1, map:canvasTex(256, 256, (g, w, h) => { const r = g.createRadialGradient(128, 128, 0, 128, 128, 128);   // black coffee, a lighter ring where it meets the cup
      r.addColorStop(0, "#1c0f06"); r.addColorStop(.84, "#22130a"); r.addColorStop(.93, "#432a16"); r.addColorStop(.98, "#5e4128"); r.addColorStop(1, "#24150b"); g.fillStyle = r; g.fillRect(0, 0, w, h); })}),
    wall: new T.MeshStandardMaterial({color:0xe7e3dc, roughness:.92}),
    ceil: new T.MeshStandardMaterial({color:0xe9e6e1, roughness:.95}),
    frame: new T.MeshStandardMaterial({color:0x2a2b2e, roughness:.45, metalness:.7}),
    leaf: new T.MeshStandardMaterial({color:0x2e5a30, roughness:.5, side:T.DoubleSide}),
    pot: new T.MeshStandardMaterial({color:0x3a3a3c, roughness:.7}),
    fabric: new T.MeshStandardMaterial({color:0x2b2d31, roughness:.95}),
    shade: new T.MeshStandardMaterial({color:0x1e1f22, roughness:.4, metalness:.7, side:T.DoubleSide}),
    bulb: new T.MeshStandardMaterial({color:0x111111, emissive:0xffd6a0, emissiveIntensity:0}),
    downlight: new T.MeshBasicMaterial({color:0xfff4e2}),
    book: [0x6f2f2a, 0x2c3e57, 0xc9b99a, 0x3d4a3a, 0x8a6a3a, 0x24262b].map(c => new T.MeshStandardMaterial({color:c, roughness:.8}))
  };
  const add = (geo, mat, x, y, z, o = {}) => { const m = new T.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = o.cast !== false; m.receiveShadow = o.recv !== false; (o.to || scene).add(m); return m; };
  const rrect = (w, h, r) => { const s = new T.Shape(), x = -w/2, y = -h/2; s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r); s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h); s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r); s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y); return s; };
  const slab = (w, d, t, r, bev = .0012) => { const g = new T.ExtrudeGeometry(rrect(w - bev*2, d - bev*2, Math.max(.0004, r - bev)), {depth:Math.max(.0001, t - bev*2), bevelEnabled:true, bevelThickness:bev, bevelSize:bev, bevelSegments:3, curveSegments:6}); g.rotateX(-Math.PI/2); g.translate(0, bev, 0); return g; };
  const box = (w, h, d, mat, x, y, z, o) => add(new T.BoxGeometry(w, h, d), mat, x, y, z, o);

  /* ---- room shell ---- */
  const WINZ = -2.1, CEIL = 3.0, XL = -3.4, XR = 3.6;
  const floor = add(new T.PlaneGeometry(9, 9), M.floor, .1, 0, .4, {cast:false}); floor.rotation.x = -Math.PI/2;
  const ceil = add(new T.PlaneGeometry(9, 9), M.ceil, .1, CEIL, .4, {cast:false, recv:false}); ceil.rotation.x = Math.PI/2;
  box(.15, CEIL, 9, M.wall, XL - .075, CEIL/2, .4, {cast:false});
  box(.15, CEIL, 9, M.wall, XR + .075, CEIL/2, .4, {cast:false});
  box(9, CEIL, .15, M.wall, .1, CEIL/2, 4.9, {cast:false});
  // column in the left corner, deep window reveal
  box(.5, CEIL, .5, M.wall, XL + .25, CEIL/2, WINZ + .25);
  const downs = [];
  for (const [x, z] of [[-1.3, -.9], [1.3, -.9], [-1.3, 1.2], [1.3, 1.2]]){ const d = add(new T.CircleGeometry(.06, 24), M.downlight, x, CEIL - .005, z, {cast:false, recv:false}); d.rotation.x = Math.PI/2; downs.push(d); }
  /* ---- tray ceiling: lowered soffit ring + warm cove light on the raised centre ---- */
  const TR = {y: CEIL - .26, x0: XL + .72, x1: XR - .72, z0: WINZ + .5, z1: 4.9 - .72};
  M.soffit = new T.MeshStandardMaterial({color:0xece9e4, roughness:.92});
  const sofH = CEIL - TR.y, sofY = (CEIL + TR.y)/2, so = {cast:false};
  box(TR.x0 - XL, sofH, 4.9 - WINZ, M.soffit, (XL + TR.x0)/2, sofY, (WINZ + 4.9)/2, so);
  box(XR - TR.x1, sofH, 4.9 - WINZ, M.soffit, (XR + TR.x1)/2, sofY, (WINZ + 4.9)/2, so);
  box(TR.x1 - TR.x0, sofH, TR.z0 - WINZ, M.soffit, (TR.x0 + TR.x1)/2, sofY, (WINZ + TR.z0)/2, so);
  box(TR.x1 - TR.x0, sofH, 4.9 - TR.z1, M.soffit, (TR.x0 + TR.x1)/2, sofY, (TR.z1 + 4.9)/2, so);
  const coveTex = (() => {
    const W = TR.x1 - TR.x0, D = TR.z1 - TR.z0, cw = 256, chh = Math.round(256*D/W);
    const c = document.createElement("canvas"); c.width = cw; c.height = chh;
    const g = c.getContext("2d"), im = g.createImageData(cw, chh);
    for (let j = 0; j < chh; j++) for (let i = 0; i < cw; i++){
      const dx = Math.min(i, cw - 1 - i)/cw*W, dz = Math.min(j, chh - 1 - j)/chh*D, d = Math.min(dx, dz);
      const v = Math.min(1, Math.exp(-d/.28)*.9 + .08*Math.exp(-d/1.2)), o = (j*cw + i)*4;
      im.data[o] = im.data[o+1] = im.data[o+2] = v*255; im.data[o+3] = 255;
    }
    g.putImageData(im, 0, 0); const t = new T.CanvasTexture(c); return t;
  })();
  const vTex = (() => {
    const c = document.createElement("canvas"); c.width = 4; c.height = 64; const g = c.getContext("2d");
    const gr = g.createLinearGradient(0, 0, 0, 64); gr.addColorStop(0, "#fff"); gr.addColorStop(.6, "#555"); gr.addColorStop(1, "#111");
    g.fillStyle = gr; g.fillRect(0, 0, 4, 64); return new T.CanvasTexture(c);
  })();
  const coveMat = new T.MeshBasicMaterial({color:0xffc98e, map:coveTex, transparent:true, opacity:0, blending:T.AdditiveBlending, depthWrite:false, toneMapped:false});
  const coveVMat = new T.MeshBasicMaterial({color:0xffc98e, map:vTex, transparent:true, opacity:0, blending:T.AdditiveBlending, depthWrite:false, toneMapped:false});
  const cove = add(new T.PlaneGeometry(TR.x1 - TR.x0, TR.z1 - TR.z0), coveMat, (TR.x0 + TR.x1)/2, CEIL - .004, (TR.z0 + TR.z1)/2, {cast:false, recv:false}); cove.rotation.x = Math.PI/2;
  const zc = (TR.z0 + TR.z1)/2, xc = (TR.x0 + TR.x1)/2, vy = TR.y + sofH/2;
  [[TR.x0 + .003, zc, Math.PI/2, TR.z1 - TR.z0], [TR.x1 - .003, zc, -Math.PI/2, TR.z1 - TR.z0], [xc, TR.z0 + .003, 0, TR.x1 - TR.x0], [xc, TR.z1 - .003, Math.PI, TR.x1 - TR.x0]].forEach(([x, z, ry, w]) => {
    const p = add(new T.PlaneGeometry(w, sofH), coveVMat, x, vy, z, {cast:false, recv:false}); p.rotation.y = ry;
  });
  // small pin lights in the soffit ring
  const pins = [];
  [[XL + .36, 0], [XL + .36, 1.5], [XL + .36, 3], [XR - .36, 0], [XR - .36, 1.5], [XR - .36, 3], [-2, WINZ + .25], [0, WINZ + .25], [2, WINZ + .25]].forEach(([x, z]) => {
    const d = add(new T.CircleGeometry(.04, 20), M.downlight, x, TR.y - .004, z, {cast:false, recv:false}); d.rotation.x = Math.PI/2; pins.push(d);
  });
  // floor-to-ceiling glass: mullions, sill, head
  const mullX = [-2.3, -1.2, 1.2, 2.4]; // posts kept clear of the display's edges as seen from the chair, so they never shimmer along them
  mullX.forEach(x => box(.05, CEIL, .14, M.frame, x, CEIL/2, WINZ, {recv:false}));
  box(XR - XL, .06, .3, M.frame, (XL + XR)/2, .03, WINZ, {cast:false});
  box(XR - XL, .12, .3, M.frame, (XL + XR)/2, CEIL - .06, WINZ, {cast:false});
  const glass = add(new T.PlaneGeometry(XR - XL, CEIL), new T.MeshBasicMaterial({color:0xaec3dc, transparent:true, opacity:.04, depthWrite:false}), (XL + XR)/2, CEIL/2, WINZ - .02, {cast:false, recv:false});
  // rug
  const rug = add(new T.PlaneGeometry(2.6, 1.9), M.rug, 0, .004, .15, {cast:false}); rug.rotation.x = -Math.PI/2;

  /* ---- outside: photo, haze and clouds, boats, traffic, aviation lights ---- */
  const VZ = -34;
  const viewA = add(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({transparent:true, opacity:1, depthWrite:false, toneMapped:false}), 0, 0, VZ, {cast:false, recv:false});
  const viewB = add(new T.PlaneGeometry(1, 1), new T.MeshBasicMaterial({transparent:true, opacity:0, depthWrite:false, toneMapped:false}), 0, 0, VZ + .01, {cast:false, recv:false});
  viewA.renderOrder = -3; viewB.renderOrder = -2;
  const backdrop = add(new T.PlaneGeometry(260, 120), new T.MeshBasicMaterial({color:0xffffff, depthWrite:false, toneMapped:false}), 0, 0, VZ - 1, {cast:false, recv:false}); backdrop.renderOrder = -4;
  const backCache = {};
  function backFor(key){
    if (backCache[key]) return backCache[key];
    const img = photo(key).image; if (!img || !img.width) return null;
    const c = document.createElement('canvas'); c.width = 2; c.height = 64; const g = c.getContext('2d');
    g.drawImage(img, 0, 0, 6, img.height, 0, 0, 1, 64); g.drawImage(img, img.width - 6, 0, 6, img.height, 1, 0, 1, 64);
    const d = g.getImageData(0, 0, 2, 64).data, out = document.createElement('canvas'); out.width = 1; out.height = 64; const o = out.getContext('2d');
    for (let y = 0; y < 64; y++){ const i = y*8; o.fillStyle = `rgb(${(d[i]+d[i+4])>>1},${(d[i+1]+d[i+5])>>1},${(d[i+2]+d[i+6])>>1})`; o.fillRect(0, y, 1, 1); }
    const t = new T.CanvasTexture(out); t.encoding = T.sRGBEncoding; return backCache[key] = t;
  }
  let view = {w:62, h:35, cy:3.2};
  const uv2w = (u, v, z = VZ + .05) => new T.Vector3((u - .5)*view.w, view.cy + (.5 - v)*view.h, z);
  const layerMat = tex => new T.MeshBasicMaterial({map:tex, transparent:true, opacity:0, depthWrite:false, toneMapped:false});
  const layers = [
    {mesh:add(new T.PlaneGeometry(70, 14), layerMat(cloudTex(3, 90, .3, .95, .26)), 0, -5, -24, {cast:false, recv:false}), speed:.004, room:"river", base:.85},
    {mesh:add(new T.PlaneGeometry(60, 10), layerMat(cloudTex(8, 70, .35, .9, .22)), 0, -6.5, -15, {cast:false, recv:false}), speed:-.0025, room:"river", base:.6},
    {mesh:add(new T.PlaneGeometry(80, 16), layerMat(cloudTex(21, 140, .25, .95, .5)), 0, -7, -28, {cast:false, recv:false}), speed:.0022, room:"sky", base:1},
    {mesh:add(new T.PlaneGeometry(64, 12), layerMat(cloudTex(5, 110, .3, .95, .5)), 0, -6.5, -19, {cast:false, recv:false}), speed:.0042, room:"sky", base:.9},
    {mesh:add(new T.PlaneGeometry(50, 9), layerMat(cloudTex(14, 80, .35, .95, .45)), 0, -6, -11, {cast:false, recv:false}), speed:.007, room:"sky", base:.75}
  ];
  layers.forEach((l, i) => l.mesh.renderOrder = -1 + i*.01);
  const addSprite = (color, size, o = {}) => { const s = new T.Sprite(new T.SpriteMaterial({map:glowTex, color, transparent:true, opacity:0, depthWrite:false, blending:T.AdditiveBlending, toneMapped:false})); s.scale.set(size, size, 1); s.renderOrder = 1; scene.add(s); return s; };
  // aviation lights in image coordinates
  const BLINK = {river:[[.157, .085], [.762, .012], [.66, .192], [.617, .25]], sky:[[.65, .028], [.345, .262], [.494, .352]]};
  const blinkers = [0,1,2,3].map(i => Object.assign(addSprite(0xff2a1a, .9), {ph:i*1.7}));
  // boats on the river: hull with a wake (day) or running lights (night)
  const boatTex = canvasTex(128, 32, (g) => { g.fillStyle = "rgba(255,255,255,.35)"; g.beginPath(); g.ellipse(80, 22, 46, 4, 0, 0, Math.PI*2); g.fill(); g.fillStyle = "#2a2e33"; g.fillRect(14, 12, 48, 9); g.fillStyle = "#e9e6df"; g.fillRect(22, 6, 24, 7); });
  const boats = [0,1,2,3].map(i => {
    const hull = new T.Sprite(new T.SpriteMaterial({map:boatTex, transparent:true, opacity:0, depthWrite:false, toneMapped:false})); hull.renderOrder = 1; scene.add(hull);
    const light = addSprite(i % 2 ? 0xfff0c8 : 0xffd38a, .8);
    const refl = addSprite(0xffd8a0, .8);
    return {hull, light, refl, u:Math.random(), v:.86 + i*.028, dir:i % 2 ? -1 : 1, sp:.004 + Math.random()*.004, len:2.2 + i*.4};
  });
  // traffic along the riverside road at night
  const NCARS = 46, carGeo = new T.BufferGeometry(), carPos = new Float32Array(NCARS*3), carCol = new Float32Array(NCARS*3), cars = [];
  for (let i = 0; i < NCARS; i++){ const w = i % 2; cars.push({u:Math.random(), dir:w ? 1 : -1, sp:.006 + Math.random()*.006, lane:w}); const c = w ? C(0xffeccc) : C(0xff4a3a); carCol.set([c.r, c.g, c.b], i*3); }
  carGeo.setAttribute("position", new T.BufferAttribute(carPos, 3)); carGeo.setAttribute("color", new T.BufferAttribute(carCol, 3));
  const carPts = new T.Points(carGeo, new T.PointsMaterial({size:.22, map:glowTex, vertexColors:true, transparent:true, opacity:0, depthWrite:false, blending:T.AdditiveBlending, toneMapped:false}));
  carPts.renderOrder = 1; scene.add(carPts);
  // a plane crossing the sky at night (sky room)
  const plane = addSprite(0xffffff, .5), planeRed = addSprite(0xff3a2a, .45);
  let planeT = 0, lmugLvl = state.t === "day" ? .074 : state.t === "dusk" ? .047 : .014;   /* his coffee level, full by day */

  /* ---- desk ---- */
  const DY = .74, DZ = -.42;
  box(1.7, .035, .8, M.desk, 0, DY - .0175, DZ);
  M.legs = M.black.clone(); M.monBody = M.alu.clone(); M.kbBase = M.alu.clone(); M.lampM = M.black.clone();
  const officeLegs = [];
  for (const x of [-.78, .78]){ officeLegs.push(box(.035, DY - .035, .03, M.legs, x, (DY - .035)/2, DZ - .32), box(.035, DY - .035, .03, M.legs, x, (DY - .035)/2, DZ + .32), box(.035, .03, .7, M.legs, x, .015, DZ), box(.035, .03, .7, M.legs, x, DY - .05, DZ)); }
  officeLegs.push(box(1.5, .05, .02, M.legs, 0, DY - .06, DZ - .34));

  // the display
  const MZ = DZ - .17, MCY = DY + .085 + .22;
  const mon = new T.Group(); mon.position.set(0, MCY, MZ); scene.add(mon);
  const BZ = .007;
  const bodyM = [M.monBody, M.monBody, M.monBody, M.monBody, M.bezel, M.monBody];
  add(new T.BoxGeometry(PANEL_W + BZ*2, PANEL_H + BZ*2, .012), bodyM, 0, 0, 0, {to:mon});
  add(new T.BoxGeometry(PANEL_W - .02, PANEL_H - .02, .02), M.monBody, 0, 0, -.014, {to:mon});
  const disp = add(new T.PlaneGeometry(PANEL_W, PANEL_H), M.disp, 0, 0, .0062, {to:mon, cast:false});
  const monStand = [add(slab(.11, .24, .01, .012, .002).rotateX(Math.PI/2).translate(0, 0, -.005), M.stand, 0, DY + .125, MZ - .06), add(slab(.2, .17, .006, .022, .002), M.stand, 0, DY, MZ - .05)]; monStand[0].rotation.x = -.16;   // rounded aluminum neck and foot
  const DISP_Z = MZ + .0062;
  // the hero, drawn straight onto the display so it always sits on the screen (phone, tablet)
  M.disp.toneMapped = false;
  const heroImg = new Image(); heroImg.src = HEAD;
  const heroCv = document.createElement("canvas"); heroCv.width = 1600; heroCv.height = 900;
  const heroTex = new T.CanvasTexture(heroCv); heroTex.encoding = T.sRGBEncoding; heroTex.anisotropy = renderer.capabilities.getMaxAnisotropy();
  const FONT = 'Inter,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,system-ui,sans-serif';
  function wrap(g, text, maxW){ const out = []; let line = ""; for (const w of text.split(" ")){ const tryL = line ? line + " " + w : w; if (g.measureText(tryL).width > maxW && line){ out.push(line); line = w; } else line = tryL; } if (line) out.push(line); return out; }
  function drawHero(){
    if (!isTex()){ if (M.disp.map !== wallpaper){ M.disp.map = wallpaper; M.disp.needsUpdate = true; } return; }
    const dark = state.t === "night", g = heroCv.getContext("2d"), w = 1600, h = 900;
    const bg = dark ? "#15171c" : "#f5f5f7", ink = dark ? "#f2f3f5" : "#1d1d1f", mute = dark ? "#a4a8b1" : "#5f6168", acc = dark ? "#4c9bff" : "#0a66d8";
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    const P = 430, px = 120, tx = px + P + 80, maxW = w - tx - 100;
    g.font = `760 130px ${FONT}`; let nameSize = 130; while (g.measureText("Marcin Fracz").width > maxW && nameSize > 80){ nameSize -= 4; g.font = `760 ${nameSize}px ${FONT}`; }
    const FACTS = [["20+ years", " in automotive"], ["Product, strategy", " and transformation"], ["U.S., Mexico", " and ", "China"]];   /* bold, regular, bold... */
    const tap = isTap(), hint = tap ? (mode === "desk" ? "Click to see my work" : "Tap to see my work") : "Scroll down to see my work";
    const blockH = nameSize*1.02 + 34 + 64 + 12 + 62 + FACTS.length*66 + 30 + 96;
    let y = (h - blockH)/2;
    // photo
    const py = (h - P)/2;
    g.save(); g.shadowColor = "rgba(0,0,0,.22)"; g.shadowBlur = 50; g.shadowOffsetY = 18; g.fillStyle = bg;
    g.beginPath(); g.roundRect ? g.roundRect(px, py, P, P, 70) : g.rect(px, py, P, P); g.fill(); g.restore();
    if (heroImg.complete && heroImg.naturalWidth){ g.save(); g.beginPath(); g.roundRect ? g.roundRect(px, py, P, P, 70) : g.rect(px, py, P, P); g.clip(); const iw = heroImg.naturalWidth, ih = heroImg.naturalHeight, sc = Math.max(P/iw, P/ih); g.drawImage(heroImg, px + (P - iw*sc)/2, py + (P - ih*sc)/2, iw*sc, ih*sc); g.restore(); }
    // name and lines
    g.textBaseline = "alphabetic"; g.fillStyle = ink; g.font = `760 ${nameSize}px ${FONT}`;
    y += nameSize*.86; g.fillText("Marcin Fracz", tx - 4, y); y += nameSize*.16 + 34;
    g.fillStyle = ink; g.font = `620 56px ${FONT}`; y += 54; g.fillText("Automotive executive", tx, y); y += 22;
    { const ok = dark ? "#4ade80" : "#15803d"; y += 58; g.fillStyle = ok; g.beginPath(); g.arc(tx + 10, y - 15, 10, 0, Math.PI*2); g.fill();
      g.font = `680 44px ${FONT}`; g.fillText("Exploring new opportunities", tx + 40, y); y += 4; }
    let fs = 46; const fw = () => Math.max(...FACTS.map(parts => parts.reduce((a, t, i) => { g.font = `${i % 2 ? 500 : 720} ${fs}px ${FONT}`; return a + g.measureText(t).width; }, 0)));
    while (fw() > maxW - 44 && fs > 34) fs -= 2;
    for (const [b, r, ...rest] of FACTS){
      y += 66; g.fillStyle = acc; g.beginPath(); g.arc(tx + 9, y - 16, 9, 0, Math.PI*2); g.fill();
      let x = tx + 40; [b, r, ...rest].forEach((t, i) => { g.fillStyle = i % 2 ? mute : ink; g.font = `${i % 2 ? 500 : 720} ${fs}px ${FONT}`; g.fillText(t, x, y); x += g.measureText(t).width; });
    }
    y += 8;
    // the way in
    y += 22; g.font = `650 42px ${FONT}`; const hw = g.measureText(hint).width + 120;
    g.fillStyle = tap ? acc : (dark ? "#2a2e36" : "#e8e9ed"); g.beginPath(); g.roundRect ? g.roundRect(tx, y, hw, 84, 42) : g.rect(tx, y, hw, 84); g.fill();
    g.fillStyle = tap ? (dark ? "#06101f" : "#fff") : ink; g.fillText(hint, tx + 40, y + 57);
    g.strokeStyle = g.fillStyle; g.lineWidth = 6; g.lineCap = "round"; g.lineJoin = "round"; g.beginPath();
    const ax = tx + hw - 58, ay = y + 42;
    if (tap){ g.moveTo(ax - 8, ay - 14); g.lineTo(ax + 6, ay); g.lineTo(ax - 8, ay + 14); } else { g.moveTo(ax - 14, ay - 7); g.lineTo(ax, ay + 7); g.lineTo(ax + 14, ay - 7); }
    g.stroke();
    heroTex.needsUpdate = true;
    if (M.disp.map !== heroTex){ M.disp.map = heroTex; M.disp.needsUpdate = true; }
    wake && wake();
  }
  heroImg.onload = drawHero;
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(drawHero);
  const screenLight = new T.PointLight(0xcfdcff, 0, 1.2, 2); screenLight.position.set(0, MCY - .02, MZ + .16); scene.add(screenLight);

  // keyboard, mouse, mug, notebook, pen
  // keyboards with real keycaps: one instanced mesh of rounded caps per keyboard, legends printed on top
  // soft contact shadows: a blurred dark patch where each object meets the desk or floor, so nothing looks pasted on
  const csTex = canvasTex(128, 128, (g, w, h) => { const r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, "rgba(0,0,0,1)"); r.addColorStop(.45, "rgba(0,0,0,.85)"); r.addColorStop(.72, "rgba(0,0,0,.38)"); r.addColorStop(1, "rgba(0,0,0,0)"); g.fillStyle = r; g.fillRect(0, 0, w, h); }, false);
  const csMat = {};
  const cshadow = (w, d, x, y, z, op = .5, o = {}) => { const k = op.toFixed(2); const mat = csMat[k] || (csMat[k] = new T.MeshBasicMaterial({map:csTex, color:0x000000, transparent:true, opacity:op, depthWrite:false, toneMapped:false, polygonOffset:true, polygonOffsetFactor:-2, polygonOffsetUnits:-4}));
    const m = add(new T.PlaneGeometry(w, d), mat, x, y + .0005, z, {to:o.to, cast:false, recv:false}); m.rotation.order = "YXZ"; m.rotation.set(-Math.PI/2, o.ry || 0, 0); m.renderOrder = 1; return m; };
  const KB_ROWS = [
    [["esc",1.5],["F1"],["F2"],["F3"],["F4"],["F5"],["F6"],["F7"],["F8"],["F9"],["F10"],["F11"],["F12"],["",1]],
    [["`"],["1"],["2"],["3"],["4"],["5"],["6"],["7"],["8"],["9"],["0"],["-"],["="],["delete",1.5]],
    [["tab",1.5],["Q"],["W"],["E"],["R"],["T"],["Y"],["U"],["I"],["O"],["P"],["["],["]"],["\\"]],
    [["caps",1.75],["A"],["S"],["D"],["F"],["G"],["H"],["J"],["K"],["L"],[";"],["'"],["return",1.75]],
    [["shift",2.25],["Z"],["X"],["C"],["V"],["B"],["N"],["M"],[","],["."],["/"],["shift",2.25]],
    [["fn"],["ctrl"],["opt"],["cmd",1.25],["",5],["cmd",1.25],["opt"],["◀"],["▲▼"],["▶"]]
  ];
  function keyboard(u, gap, capH, capMat, legendHex){
    const grp = new T.Group(), keys = []; let z = -2.775*u;
    KB_ROWS.forEach((row, ri) => { const rh = ri === 0 ? .55 : 1; let x = -7.25*u;
      row.forEach(([lab, w = 1]) => {
        if (lab === "▲▼"){ keys.push([x + w*u/2, z + rh*u*.25, w, rh*.5, "▲"]); keys.push([x + w*u/2, z + rh*u*.75, w, rh*.5, "▼"]); }
        else if (lab === "◀" || lab === "▶") keys.push([x + w*u/2, z + rh*u*.75, w, rh*.5, lab]);
        else keys.push([x + w*u/2, z + rh*u/2, w, rh, lab]);
        x += w*u; });
      z += rh*u; });
    const kg = slab(u - gap, u - gap, capH, .0026*u/.0185, Math.min(.0008, capH*.38));
    const im = new T.InstancedMesh(kg, capMat, keys.length), m4 = new T.Matrix4();
    keys.forEach(([x, kz, w, h], i) => im.setMatrixAt(i, m4.makeScale((w*u - gap)/(u - gap), 1, (h*u - gap)/(u - gap)).setPosition(x, 0, kz)));
    im.castShadow = false; im.receiveShadow = true; grp.add(im);
    const PX = 64, cw = Math.round(14.5*PX), ch = Math.round(5.55*PX);
    const tex = canvasTex(cw*2, ch*2, g => { g.scale(2, 2); g.fillStyle = "#fff"; g.textBaseline = "middle"; g.textAlign = "center";
      keys.forEach(([x, kz, w, h, lab]) => { if (!lab) return; const cx = (x/u + 7.25)*PX, cy = (kz/u + 2.775)*PX, one = [...lab].length === 1;
        g.font = `500 ${one ? (h < 1 ? 11 : 17) : 9.5}px ${FONT}`; g.fillText(lab, cx, cy + (one ? 0 : h*PX*.22)); }); });
    const legend = new T.MeshStandardMaterial({map:tex, color:legendHex, roughness:.5, transparent:true, depthWrite:false});
    const lp = add(new T.PlaneGeometry(14.5*u, 5.55*u), legend, 0, capH + .00012, 0, {to:grp, cast:false, recv:false}); lp.rotation.x = -Math.PI/2;
    return {grp, legend};
  }
  M.keycap = new T.MeshStandardMaterial({color:0xf5f5f6, roughness:.42});
  const deskKb = new T.Group(); deskKb.position.set(-.02, DY + .0016, DZ + .2); deskKb.rotation.x = .028; scene.add(deskKb);
  add(slab(.287, .114, .0055, .007, .0014), M.kbBase, 0, 0, 0, {to:deskKb});
  const KB = keyboard(.0185, .0029, .0036, M.keycap, 0x3b3d42); KB.grp.position.set(0, .0052, .0015); deskKb.add(KB.grp);
  const mouseG = new T.Group(); mouseG.position.set(.25, DY, DZ + .21); mouseG.rotation.y = -.08; scene.add(mouseG);
  add(slab(.05, .102, .003, .024, .001), new T.MeshStandardMaterial({color:0xb4b8be, roughness:.38, metalness:1}), 0, 0, 0, {to:mouseG});
  const mouse = add(new T.SphereGeometry(1, 48, 24, 0, Math.PI*2, 0, Math.PI/2), new T.MeshPhysicalMaterial({color:0xf2f2f3, roughness:.32, clearcoat:.6, clearcoatRoughness:.22}), 0, .0026, 0, {to:mouseG}); mouse.scale.set(.0288, .0158, .0572);
  const mouseDark = new T.MeshPhysicalMaterial({color:0x26282c, roughness:.4, clearcoat:.6, clearcoatRoughness:.25}); const mouseWhite = mouse.material;
  cshadow(.072, .13, .25, DY, DZ + .21, .5);
  cshadow(.31, .14, -.02, DY, DZ + .2, .42);
  const mug = new T.Group(); mug.position.set(.52, DY, DZ + .05); scene.add(mug);
  cshadow(.13, .13, 0, 0, 0, .55, {to:mug});
  add(new T.LatheGeometry([[0,0],[.036,0],[.04,.005],[.042,.09],[.039,.092],[.036,.012],[0,.012]].map(p => new T.Vector2(p[0], p[1])), 40), M.ceramic, 0, 0, 0, {to:mug});
  add(new T.CircleGeometry(.036, 32), M.coffee, 0, .078, 0, {to:mug, cast:false}).rotation.x = -Math.PI/2;
  add(new T.TorusGeometry(.024, .006, 10, 24, Math.PI*1.3), M.ceramic, .04, .048, 0, {to:mug}).rotation.z = -Math.PI*.65;
  const book = box(.17, .014, .23, M.book[1], -.52, DY + .007, DZ + .12); book.rotation.y = .2;
  const page = box(.17, .002, .225, M.white, -.52, DY + .0145, DZ + .12); page.rotation.y = .2;
  const pen = add(new T.CylinderGeometry(.004, .004, .14, 8), M.black, -.44, DY + .02, DZ + .1); pen.rotation.set(Math.PI/2, 0, .9);

  // desk lamp, left: weighted base, angled arm, shade with a warm bulb
  const lamp = new T.Group(); lamp.position.set(-.76, DY, DZ - .22); lamp.scale.setScalar(.82); scene.add(lamp);
  add(new T.CylinderGeometry(.07, .08, .02, 36), M.black, 0, .01, 0, {to:lamp}); cshadow(.2, .2, 0, 0, 0, .45, {to:lamp});
  const arm1 = add(new T.CylinderGeometry(.007, .007, .38, 10), M.black, .05, .19, 0, {to:lamp}); arm1.rotation.z = -.28;
  const arm2 = add(new T.CylinderGeometry(.007, .007, .3, 10), M.black, .19, .4, 0, {to:lamp}); arm2.rotation.z = -1.15;
  const shade = add(new T.CylinderGeometry(.035, .075, .11, 36, 1, true), M.shade, .33, .43, 0, {to:lamp}); shade.rotation.z = .35;
  const bulb = add(new T.CircleGeometry(.068, 32), M.bulb, .345, .38, 0, {to:lamp, cast:false}); bulb.rotation.set(Math.PI/2, 0, -.35);
  const lampLight = new T.SpotLight(0xffc98c, 0, 3.2, .9, .7, 2); lampLight.position.set(-.49, DY + .31, DZ - .22); lampLight.target.position.set(-.4, DY, DZ + .1);
  lampLight.castShadow = true; lampLight.shadow.mapSize.set(512, 512); lampLight.shadow.bias = -.0015; scene.add(lampLight, lampLight.target);

  /* Dec 20: plants look real: each leaf is painted (midrib, side veins, mottling, darker edges, a soft sheen), cut out by its outline and bent in 3D (folded at the midrib, drooping to the tip), in a few shades */
  const leafTex = (W, seed) => canvasTex(256, 512, (g, w, h) => {
    const r = rnd(seed), out = new Path2D();
    out.moveTo(w/2, h*.995); out.bezierCurveTo(w*(.5 + W*1.15), h*.8, w*(.5 + W), h*.2, w/2, h*.008); out.bezierCurveTo(w*(.5 - W), h*.2, w*(.5 - W*1.15), h*.8, w/2, h*.995);
    g.save(); g.clip(out);
    const base = g.createLinearGradient(0, h, 0, 0); base.addColorStop(0, "#2b5226"); base.addColorStop(.5, "#3c6f31"); base.addColorStop(1, "#4b8439"); g.fillStyle = base; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 320; i++){ g.fillStyle = r() < .55 ? `rgba(18,40,14,${.04 + r()*.06})` : `rgba(130,170,90,${.03 + r()*.05})`; g.beginPath(); g.arc(r()*w, r()*h, 2 + r()*10, 0, Math.PI*2); g.fill(); }
    const edge = g.createLinearGradient(0, 0, w, 0); edge.addColorStop(0, "rgba(8,26,8,.55)"); edge.addColorStop(.28, "rgba(8,26,8,0)"); edge.addColorStop(.72, "rgba(8,26,8,0)"); edge.addColorStop(1, "rgba(8,26,8,.55)"); g.fillStyle = edge; g.fillRect(0, 0, w, h);
    g.lineCap = "round";
    for (let i = 1; i < 12; i++){ const y = h*(.93 - i*.075); g.strokeStyle = `rgba(175,210,135,${.22 + r()*.12})`; g.lineWidth = 2.2;
      for (const sd of [-1, 1]){ g.beginPath(); g.moveTo(w/2, y); g.quadraticCurveTo(w/2 + sd*w*W*.45, y - h*.025, w/2 + sd*w*W*.95, y - h*.085 - r()*h*.015); g.stroke(); } }
    g.strokeStyle = "rgba(196,224,156,.8)"; g.lineWidth = 5; g.beginPath(); g.moveTo(w/2, h); g.quadraticCurveTo(w/2 + 4, h*.5, w/2, h*.03); g.stroke();
    const sheen = g.createLinearGradient(0, 0, w, 0); sheen.addColorStop(.32, "rgba(255,255,255,0)"); sheen.addColorStop(.43, "rgba(255,255,255,.08)"); sheen.addColorStop(.5, "rgba(255,255,255,0)"); g.fillStyle = sheen; g.fillRect(0, 0, w, h);
    g.restore(); });
  const bentLeaf = (w, fold, droop, twist) => { const g = new T.PlaneGeometry(w, 1, 6, 12); g.translate(0, .5, 0); const p = g.attributes.position;
    for (let i = 0; i < p.count; i++){ const x = p.getX(i), y = p.getY(i), a = twist*y; p.setXYZ(i, x*Math.cos(a), y, Math.abs(x)*fold - y*y*droop + x*Math.sin(a)); } g.computeVertexNormals(); return g; };
  const leafMats = (tex, tints, rough) => tints.map(c => { const m = new T.MeshStandardMaterial({map:tex, color:c, alphaTest:.5, side:T.DoubleSide, roughness:rough, metalness:0}); m.userData.depth = new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking, map:tex, alphaTest:.5}); return m; });
  const leaf = (geo, mat, to) => { const l = add(geo, mat, 0, 0, 0, {to}); l.customDepthMaterial = mat.userData.depth; return l; };
  M.soil = new T.MeshStandardMaterial({color:0x2e2219, roughness:1});
  const smallLeafMats = leafMats(leafTex(.3, 61), [0xffffff, 0xd9ead2, 0xeef5dc], .5), smallLeafG = [bentLeaf(.6, .22, .22, .25), bentLeaf(.6, .3, .35, -.3)];
  // small plant on the desk, right
  const pot = add(new T.CylinderGeometry(.06, .05, .11, 32), M.pot, .7, DY + .055, DZ - .22);
  add(new T.CircleGeometry(.054, 24), M.soil, 0, .0565, 0, {to:pot, cast:false}).rotation.x = -Math.PI/2;
  const sprig = new T.Group(); sprig.position.set(.7, DY + .1, DZ - .22); scene.add(sprig);
  { const r = rnd(9); for (let i = 0; i < 16; i++){ const g = new T.Group(); g.rotation.set(0, i*2.4, .25 + r()*.6); sprig.add(g); const l = leaf(smallLeafG[i % 2], smallLeafMats[i % 3], g); const s = .06 + r()*.05; l.scale.set(s, s, s); l.rotation.x = -.3 + r()*.3; } }

  // tall floor plant by the window, right
  const tall = new T.Group(); tall.position.set(2.05, 0, -1.55); scene.add(tall);
  add(new T.CylinderGeometry(.2, .16, .5, 36), M.white, 0, .25, 0, {to:tall});
  add(new T.CircleGeometry(.185, 32), M.soil, 0, .502, 0, {to:tall, cast:false}).rotation.x = -Math.PI/2;
  const fronds = [];
  { const r = rnd(17), mats = leafMats(leafTex(.44, 23), [0xffffff, 0xdcebd4, 0xc6dcbc, 0xf1f6dc], .45), geos = [bentLeaf(.62, .2, .28, .2), bentLeaf(.62, .28, .45, -.25), bentLeaf(.62, .14, .18, .1)];
    for (let i = 0; i < 64; i++){ const g = new T.Group(); g.position.y = .5 + Math.pow(r(), .7)*1.15; g.rotation.set(0, i*2.39, .35 + r()*.9); tall.add(g); const l = leaf(geos[i % 3], mats[i % 4], g); const s = .17 + r()*.16; l.scale.set(s*1.25, s, s); l.rotation.x = (r() - .5)*.9; l.position.y = .02; fronds.push(g); }
    const bark = new T.MeshStandardMaterial({color:0x5b4633, roughness:.95});
    add(new T.CylinderGeometry(.011, .018, 1.3, 10), bark, 0, 1.0, 0, {to:tall}); }

  // credenza with books against the left wall
  const cr = new T.Group(); cr.position.set(XL + .3, 0, -.2); scene.add(cr);
  add(new T.BoxGeometry(.45, .62, 1.6), M.desk, 0, .31, 0, {to:cr});
  add(new T.BoxGeometry(.45, .06, 1.6), M.black, 0, .03, 0, {to:cr});
  { const r = rnd(23); let z = -.6; while (z < .2){ const h = .2 + r()*.08, t = .025 + r()*.02; add(new T.BoxGeometry(.16, h, t), M.book[(r()*6)|0], 0, .62 + h/2, z, {to:cr}); z += t + .003; } }
  add(new T.SphereGeometry(.07, 24, 16), M.ceramic, 0, .69, .5, {to:cr});

  const art = canvasTex(512, 640, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#e9e1d4'); gr.addColorStop(1, '#d8cdbd'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.fillStyle = '#b5543c'; g.beginPath(); g.arc(w*.38, h*.4, w*.22, 0, Math.PI*2); g.fill();
    g.fillStyle = '#23324a'; g.fillRect(w*.2, h*.6, w*.62, h*.05); g.fillStyle = '#8a9a8c'; g.beginPath(); g.moveTo(w*.15, h*.86); g.quadraticCurveTo(w*.5, h*.55, w*.86, h*.86); g.fill(); });
  const pf = new T.Group(); pf.position.set(XL + .02, 1.55, -.25); pf.rotation.y = Math.PI/2; scene.add(pf);
  add(new T.BoxGeometry(.84, 1.04, .03), M.frame, 0, 0, 0, {to:pf});
  M.art = new T.MeshStandardMaterial({map:art, roughness:.9});
  add(new T.PlaneGeometry(.76, .96), M.art, 0, 0, .016, {to:pf, cast:false});
  // office chair, pushed back to the right
  const chair = new T.Group(); chair.position.set(1.3, 0, .3); chair.rotation.y = -1.1; scene.add(chair);
  add(new T.CylinderGeometry(.025, .025, .3, 12), M.alu, 0, .3, 0, {to:chair});
  for (let i = 0; i < 5; i++){ const a = i/5*Math.PI*2; const leg = add(new T.BoxGeometry(.03, .025, .3), M.alu, Math.sin(a)*.15, .07, Math.cos(a)*.15, {to:chair}); leg.rotation.y = a; add(new T.SphereGeometry(.025, 10, 8), M.black, Math.sin(a)*.3, .025, Math.cos(a)*.3, {to:chair}); }
  const seat = add(new T.BoxGeometry(.48, .08, .46), M.fabric, 0, .47, 0, {to:chair});
  const back = add(new T.BoxGeometry(.46, .55, .06), M.fabric, 0, .83, .25, {to:chair}); back.rotation.x = -.12;
  add(new T.BoxGeometry(.06, .3, .03), M.black, 0, .6, .25, {to:chair});

  /* ---- the second room: Marcin's apartment above the clouds ---- */
  lamp.traverse(o => { if (o.material === M.black) o.material = M.lampM; });
  M.keysA = M.keys.map; M.rugA = M.rug.map;
  /* Dec 20: the apartment uses the office's silver monitor on its stand and the dark walnut desk on black legs (his ask); oak legs, monitor arm and light bar retired */
  cshadow(.24, .2, 0, DY, MZ - .05, .4);
  const officeOnly = [cr, chair, book, page, pen, mug, pot, sprig, cshadow(.2, .26, -.52, DY, DZ + .12, .35, {ry:.2})], homeOnly = [], retired = [];
  // home desk: splayed oak legs instead of the office's black sled legs
  { const wood = new T.MeshStandardMaterial({map:lightOak, roughness:.5}), hl = DY - .035;
    for (const [x, z] of [[-.74, -.3], [.74, -.3], [-.74, .3], [.74, .3]]){ const l = add(new T.CylinderGeometry(.024, .014, hl + .02, 14), wood, x, hl/2, DZ + z); l.rotation.set(z*.16, 0, -Math.sign(x)*.07); retired.push(l); }
    retired.push(box(1.52, .06, .025, wood, 0, DY - .065, DZ - .33), box(1.52, .06, .025, wood, 0, DY - .065, DZ + .33)); }
  // home display hangs on a monitor arm clamped to the back edge, with a light bar on top
  { const arm = new T.MeshStandardMaterial({color:0x2b2d31, roughness:.4, metalness:.6}), zp = DZ - .36;
    retired.push(add(slab(.07, .06, .05, .01, .003), arm, 0, DY, zp), cshadow(.11, .1, 0, DY, zp, .45));
    retired.push(add(new T.CylinderGeometry(.012, .012, MCY - DY + .02, 12), arm, 0, (MCY + DY)/2 + .01, zp));
    retired.push(box(.03, .022, Math.abs(zp - (MZ - .02)), arm, 0, MCY, (zp + MZ - .02)/2));
    retired.push(box(.08, .08, .015, arm, 0, MCY, MZ - .022));
    const bar = add(new T.CylinderGeometry(.007, .007, .36, 16), arm, 0, MCY + PANEL_H/2 + .014, MZ + .004); bar.rotation.z = Math.PI/2; retired.push(bar);
    retired.push(box(.03, .02, .024, arm, 0, MCY + PANEL_H/2 + .008, MZ - .014)); }
  retired.forEach(o => o.parent && o.parent.remove(o));
  // his navy enamel Luckin camp mug from Shanghai, from his own photos: rolled rim, flat strap handle, the two wordmarks printed on it (no stickers)
  const lmug = new T.Group(); lmug.position.set(.2, DY, DZ - .02); lmug.rotation.y = -.27; scene.add(lmug); homeOnly.push(lmug);
  { const blue = new T.MeshPhysicalMaterial({color:0x0b1536, roughness:.24, metalness:.06, clearcoat:1, clearcoatRoughness:.04}),
      ink = new T.MeshPhysicalMaterial({color:0x0b0d12, roughness:.32, metalness:.2, clearcoat:1, clearcoatRoughness:.12});
    const MH = .088, r0 = .0448, r1 = .0506, th = .0011, rAt = y => r0 + (r1 - r0)*y/MH;
    const prof = [[0, .0028], [r0 - .006, .0028], [r0 - .0022, .0012], [r0 - .0004, .0012], [r0, .0032], [r1, MH - .0016], [r1 - th, MH - .0016], [rAt(.006) - th, .0062], [0, .0062]];
    add(new T.LatheGeometry(prof.map(p => new T.Vector2(p[0], p[1])), 72), blue, 0, 0, 0, {to:lmug});
    add(new T.TorusGeometry(r1 - th/2, .0021, 12, 72), blue, 0, MH - .0012, 0, {to:lmug}).rotation.x = Math.PI/2;              // rolled rim
    add(new T.TorusGeometry(r0 - .0008, .0011, 8, 72), ink, 0, .0016, 0, {to:lmug, cast:false}).rotation.x = Math.PI/2;          // dark steel showing at the base edge
    const lcof = add(new T.CircleGeometry(rAt(.074) - th - .0004, 48), M.coffee, 0, .074, 0, {to:lmug, cast:false}); lcof.rotation.x = -Math.PI/2;
    /* Dec 20: his coffee goes down through the day: full by day, lower at dusk, a last sip at night */
    lmug.userData.level = y => { lcof.position.y = y; const k = (rAt(y) - th - .0004)/(rAt(.074) - th - .0004); lcof.scale.set(k, k, 1); };
    // flat enamel strap handle: thin in the loop, wide across it, rounded edges, welded under the rim and low on the wall
    { const pts = new T.CatmullRomCurve3([[rAt(.074) - .003, .074], [.062, .0745], [.0745, .069], [.0795, .055], [.0785, .039], [.07, .028], [rAt(.023) - .003, .023]].map(q => new T.Vector3(q[0], q[1], 0)), false, "centripetal").getSpacedPoints(80);
      const N = 20, pos = [], idx = [], T2 = .0015, W2 = .0056;
      pts.forEach((q, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], tx = b.x - a.x, ty = b.y - a.y, l = Math.hypot(tx, ty), nx = -ty/l, ny = tx/l;
        for (let j = 0; j < N; j++){ const f = j/N*Math.PI*2, c = Math.cos(f), sn = Math.sin(f), u = Math.sign(c)*Math.pow(Math.abs(c), .45)*T2, v = Math.sign(sn)*Math.pow(Math.abs(sn), .45)*W2;
          pos.push(q.x + nx*u, q.y + ny*u, v); } });
      for (let i = 0; i < pts.length - 1; i++) for (let j = 0; j < N; j++){ const a = i*N + j, b = i*N + (j + 1) % N, c = a + N, d = b + N; idx.push(a, c, b, b, c, d); }
      const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
      add(g, blue, 0, 0, 0, {to:lmug});
      for (const q of [pts[0], pts[pts.length - 1]]) add(new T.SphereGeometry(.0062, 18, 12), blue, q.x + .0006, q.y, 0, {to:lmug}).scale.set(.32, .5, 1); }
    // the wordmarks, cut from his photos: "luckin" running up the front, "luckin coffee" low on the back
    { const print = uri => { const t = new T.TextureLoader().load(uri); t.anisotropy = 8; return new T.MeshPhysicalMaterial({color:0xe4e8ec, alphaMap:t, transparent:true, roughness:.25, clearcoat:1, clearcoatRoughness:.05, depthWrite:false, polygonOffset:true, polygonOffsetFactor:-1, polygonOffsetUnits:-2}); };
      const decal = (uri, y0, y1, mid, span) => { const m = add(new T.CylinderGeometry(rAt(y1) + .00022, rAt(y0) + .00022, y1 - y0, 40, 1, true, mid - span/2, span), print(uri), 0, (y0 + y1)/2, 0, {to:lmug, cast:false, recv:false}); m.renderOrder = 2; return m; };
      decal("data:image/webp;base64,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", .0106, .075, -.02, .54);
      decal("data:image/webp;base64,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", .0068, .0142, 2.88, 1.08); }
    lmug.traverse(o => { if (o.isMesh) o.receiveShadow = false; });   // no self-shadow on the round mug: a shadow map draws it as a hard straight line through the print
    cshadow(.14, .14, 0, 0, 0, .6, {to:lmug}); cshadow(.05, .035, .07, 0, 0, .25, {to:lmug}); }
  // a small model crossover with a black roof next to the office monitor
  const toy = new T.Group(); toy.position.set(.44, DY, DZ - .27); toy.rotation.y = -.5; toy.scale.setScalar(.8); scene.add(toy); officeOnly.push(toy);
  { const red = new T.MeshPhysicalMaterial({color:0x9a1c22, roughness:.25, clearcoat:1, clearcoatRoughness:.1}), gl = new T.MeshStandardMaterial({color:0x1b2430, roughness:.1, metalness:.4});
    add(slab(.15, .062, .032, .013, .007), red, 0, .013, 0, {to:toy});                                  // rounded body
    add(slab(.094, .054, .03, .011, .007), gl, -.008, .04, 0, {to:toy});                                // glasshouse
    add(slab(.098, .057, .006, .012, .0025), new T.MeshPhysicalMaterial({color:0x0c0d0f, roughness:.35, metalness:0, clearcoat:1, clearcoatRoughness:.2}), -.008, .068, 0, {to:toy});                       // black roof
    const rim = new T.MeshStandardMaterial({color:0xb9bcc1, roughness:.3, metalness:.9});
    cshadow(.19, .1, 0, 0, 0, .55, {to:toy});
    for (const [x, z] of [[-.048, .031], [.048, .031], [-.048, -.031], [.048, -.031]]){ const w = add(new T.CylinderGeometry(.0165, .0165, .013, 24), M.black, x, .0165, z, {to:toy}); w.rotation.x = Math.PI/2;
      const r = add(new T.CylinderGeometry(.0095, .0095, .0012, 20), rim, x, .0165, z + Math.sign(z)*.0067, {to:toy, cast:false}); r.rotation.x = Math.PI/2; } }
  // laptop on an aluminum stand beside the display (two screens at home): thin unibody, real keys,
  // and on its screen the home page of one strategy or tech publication, picked at random; click it to open that site
  const lap = new T.Group(); lap.position.set(-.5, DY, DZ - .04); lap.rotation.y = .42; scene.add(lap); homeOnly.push(lap);
  let lapScreen;
  const lapCv = document.createElement("canvas"); lapCv.width = 1024; lapCv.height = 665;
  const lapTex = new T.CanvasTexture(lapCv); lapTex.encoding = T.sRGBEncoding; lapTex.anisotropy = renderer.capabilities.getMaxAnisotropy();
  { const silver = new T.MeshStandardMaterial({color:0xc6c9ce, roughness:.3, metalness:1}), standM = new T.MeshStandardMaterial({color:0xaeb1b6, roughness:.36, metalness:1});
    const wedge = new T.Shape(); wedge.moveTo(.1, 0); wedge.lineTo(-.12, 0); wedge.lineTo(-.12, .087); wedge.quadraticCurveTo(-.12, .094, -.113, .093); wedge.lineTo(.094, .046); wedge.quadraticCurveTo(.1, .044, .1, .038); wedge.lineTo(.1, 0);
    const wg = new T.ExtrudeGeometry(wedge, {depth:.006, bevelEnabled:true, bevelThickness:.0012, bevelSize:.0012, bevelSegments:2, curveSegments:8});
    for (const x of [-.11, .11]) add(wg, standM, x + .003, 0, 0, {to:lap}).rotation.y = -Math.PI/2;
    box(.226, .006, .012, standM, 0, .004, .094, {to:lap}); box(.226, .006, .012, standM, 0, .004, -.115, {to:lap});
    cshadow(.25, .035, 0, 0, .094, .45, {to:lap}); cshadow(.25, .035, 0, 0, -.115, .45, {to:lap}); cshadow(.3, .28, 0, 0, -.01, .22, {to:lap});
    const lb = new T.Group(); lb.position.set(0, .0712, -.008); lb.rotation.x = .2236; lap.add(lb);
    add(slab(.304, .214, .0105, .011, .0016), silver, 0, 0, 0, {to:lb});
    const well = add(new T.PlaneGeometry(.2475, .0955), new T.MeshStandardMaterial({color:0x0b0c0e, roughness:.7}), 0, .01062, -.036, {to:lb, cast:false}); well.rotation.x = -Math.PI/2;
    const LK = keyboard(.0168, .0027, .0011, new T.MeshStandardMaterial({color:0x121316, roughness:.55}), 0xb9bec6); LK.grp.position.set(0, .0099, -.036); lb.add(LK.grp);
    add(slab(.126, .078, .0005, .0065, .0002), new T.MeshStandardMaterial({color:0xb8bbc0, roughness:.22, metalness:1}), 0, .0104, .056, {to:lb, cast:false});
    add(new T.CylinderGeometry(.0056, .0056, .262, 20), new T.MeshStandardMaterial({color:0x2a2b2e, roughness:.4, metalness:.7}), 0, .0062, -.1035, {to:lb}).rotation.z = Math.PI/2;
    const lid = new T.Group(); lid.position.set(0, .0075, -.1065); lid.rotation.x = -.345; lb.add(lid);
    const LW = .304, LH = .212, LT = .005;
    const lg = new T.ExtrudeGeometry(rrect(LW - .002, LH - .002, .0105), {depth:LT - .002, bevelEnabled:true, bevelThickness:.001, bevelSize:.001, bevelSegments:2, curveSegments:8});
    lg.translate(0, LH/2, -(LT - .001)); add(lg, silver, 0, 0, 0, {to:lid});
    add(new T.ShapeGeometry(rrect(LW - .0034, LH - .0034, .0092), 8), M.bezel, 0, LH/2, .0003, {to:lid, cast:false});
    const SW = .288, SH = .187, SY = .016 + SH/2;
    lapScreen = add(new T.PlaneGeometry(SW, SH), new T.MeshBasicMaterial({map:lapTex, toneMapped:false}), 0, SY, .0006, {to:lid, cast:false, recv:false});
    add(new T.PlaneGeometry(SW, SH), new T.MeshStandardMaterial({color:0x000000, roughness:.06, metalness:1, transparent:true, opacity:.09, depthWrite:false}), 0, SY, .0009, {to:lid, cast:false, recv:false});
    add(new T.CircleGeometry(.0011, 12), new T.MeshBasicMaterial({color:0x1d2330}), 0, LH - .0046, .0007, {to:lid, cast:false, recv:false}); }
  const PUBS = [
    {n:"Harvard Business Review", u:"https://hbr.org/", d:"hbr.org", L:"hbr-light"},
    {n:"MIT Sloan Management Review", u:"https://sloanreview.mit.edu/", d:"sloanreview.mit.edu", L:"sloan-light"},
    {n:"strategy+business", u:"https://www.strategy-business.com/", d:"strategy-business.com", L:"sb-light", D:"sb-dark"},
    {n:"MIT Technology Review", u:"https://www.technologyreview.com/", d:"technologyreview.com", D:"mittr-dark"},
    {n:"The Pragmatic Engineer", u:"https://newsletter.pragmaticengineer.com/", d:"newsletter.pragmaticengineer.com", L:"pe-light"},
    {n:"CIO", u:"https://www.cio.com/", d:"cio.com", L:"cio-light"},
    {n:"Hacker News", u:"https://news.ycombinator.com/", d:"news.ycombinator.com", L:"hn-light"}
  ].filter(p => (p.L && PUBIMG[p.L]) || (p.D && PUBIMG[p.D]));
  let lapPub = null, lapKey = "";
  function lapDraw(img){
    const g = lapCv.getContext("2d"), w = 1024, h = 665, TB = 44, dark = lapKey.endsWith("-dark");
    g.fillStyle = dark ? "#1d1f23" : "#ebedf0"; g.fillRect(0, 0, w, h);
    ["#ff5f57", "#febc2e", "#28c840"].forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.arc(24 + i*20, TB/2, 6, 0, Math.PI*2); g.fill(); });
    g.fillStyle = dark ? "#2c2f35" : "#fff"; g.beginPath(); g.roundRect ? g.roundRect(262, 8, 500, 28, 14) : g.rect(262, 8, 500, 28); g.fill();
    g.fillStyle = dark ? "#c8ccd3" : "#40444b"; g.font = `500 15px ${FONT}`; g.textAlign = "center"; g.textBaseline = "middle"; g.fillText(lapPub ? lapPub.d : "", 512, TB/2 + 1); g.textAlign = "left"; g.textBaseline = "alphabetic";
    g.fillStyle = dark ? "#121316" : "#fff"; g.fillRect(0, TB, w, h - TB);
    if (img){ const s = Math.max(w/img.width, (h - TB)/img.height); g.drawImage(img, 0, TB, img.width*s, img.height*s); }
    lapTex.needsUpdate = true; wake && wake();
  }
  // a page is picked once per visit; at night it shows the site's dark version, or a site that has one;
  // by day and at dusk only a light page (round 32: MIT Technology Review exists only as a dark picture, so it shows at night only)
  function lapPick(){
    const dark = state.t === "night", pool = PUBS.filter(p => PUBIMG[dark ? p.D : p.L]);
    if (!pool.length) return;
    if (!lapPub || !PUBIMG[dark ? lapPub.D : lapPub.L]) lapPub = pool[(Math.random()*pool.length)|0];
    const key = dark ? lapPub.D : lapPub.L; if (key === lapKey) return; lapKey = key;
    lapDraw(null);
    const im = new Image(); im.decoding = "async"; im.onload = () => { if (lapKey === key) lapDraw(im); }; im.src = PUBIMG[key];
  }
  // headphones on the desk
  const cans = new T.Group(); cans.position.set(-.6, DY, DZ + .24); cans.rotation.set(0, .5, 0); scene.add(cans); homeOnly.push(cans);
  { const shellH = new T.MeshPhysicalMaterial({color:0x2b2d31, roughness:.45, clearcoat:.5, clearcoatRoughness:.3}), cush = new T.MeshStandardMaterial({color:0x1b1c1f, roughness:.95}), steel = new T.MeshStandardMaterial({color:0x9aa0a8, roughness:.3, metalness:.9});
    add(new T.TorusGeometry(.08, .0035, 10, 48, Math.PI), steel, 0, .046, 0, {to:cans});                                   // steel headband
    add(new T.TorusGeometry(.076, .008, 12, 40, Math.PI*.6), cush, 0, .046, 0, {to:cans}).rotation.z = Math.PI*.2;         // padding under it
    for (const x of [-.082, .082]) cshadow(.045, .1, x, 0, 0, .55, {to:cans});
    for (const x of [-.08, .08]){ const cup = new T.Group(); cup.position.set(x, .042, 0); cup.rotation.z = Math.PI/2; cans.add(cup);
      add(new T.SphereGeometry(.04, 28, 16), shellH, 0, 0, 0, {to:cup}).scale.set(1, .42, 1.2);                             // oval ear cup
      add(new T.TorusGeometry(.03, .011, 12, 32), cush, 0, Math.sign(x)*.015, 0, {to:cup}).rotation.x = Math.PI/2; } }       // cushion facing in
  // desk chair at home: oak legs, cream cushion
  const chair2 = new T.Group(); chair2.position.set(1.3, 0, .3); chair2.rotation.y = -1.1; scene.add(chair2); homeOnly.push(chair2);
  { const wood = new T.MeshStandardMaterial({map:lightOak, roughness:.5}), cream = new T.MeshStandardMaterial({color:0xe6dccb, roughness:.95});
    for (const [x, z] of [[-.19, -.18], [.19, -.18], [-.19, .18], [.19, .18]]){ const l = add(new T.CylinderGeometry(.018, .013, .46, 10), wood, x, .23, z, {to:chair2}); l.rotation.set(z*.4, 0, -x*.4); }
    add(new T.BoxGeometry(.5, .07, .46), cream, 0, .49, 0, {to:chair2});
    const bk = add(new T.CylinderGeometry(.3, .3, .26, 32, 1, true, -.9, 1.8), cream, 0, .76, .06, {to:chair2}); bk.material = cream.clone(); bk.material.side = T.DoubleSide; }
  // the electric unicycle (EUC): his own Sherman-S, modeled from his Aug 2025 photos: knobby 20 inch tire, grey fender, black skeletal side frames over the battery packs,
  // honeycomb pedals, knurled grey carry handle, LCD on the front. It rests leaning on its side on one deployed pedal, as in his photo.
  const euc = new T.Group(); euc.position.set(2.8, 0, -1.6); euc.rotation.y = -.5; scene.add(euc); homeOnly.push(euc);
  { const R = .262, LEAN = .4;
    const rubber = new T.MeshStandardMaterial({color:0x1b1c1e, roughness:.93});
    const frameM = new T.MeshPhysicalMaterial({color:0x141518, roughness:.42, metalness:.65, clearcoat:.25, clearcoatRoughness:.5});
    const packM = new T.MeshStandardMaterial({color:0x0e0f11, roughness:.7, metalness:.1});
    const fendM = new T.MeshPhysicalMaterial({color:0x3f444b, roughness:.42, metalness:.15, clearcoat:.5, clearcoatRoughness:.3, side:T.DoubleSide});
    const pedM = new T.MeshStandardMaterial({color:0x17181b, roughness:.5, metalness:.75});
    const hubM = new T.MeshStandardMaterial({color:0x26282c, roughness:.45, metalness:.7});
    const knurl = canvasTex(128, 128, (g, w, h) => { g.fillStyle = "#808080"; g.fillRect(0, 0, w, h); g.strokeStyle = "#3a3a3a"; g.lineWidth = 3;
      for (let i = -h; i < w + h; i += 10){ g.beginPath(); g.moveTo(i, 0); g.lineTo(i + h, h); g.moveTo(i + h, 0); g.lineTo(i, h); g.stroke(); } }, false);
    knurl.wrapS = knurl.wrapT = T.RepeatWrapping; knurl.repeat.set(5, 2);
    const gripM = new T.MeshStandardMaterial({color:0x7f8389, roughness:.85, bumpMap:knurl, bumpScale:.003});
    const body = new T.Group(); body.rotation.x = LEAN; euc.add(body);          // leans toward the room, resting on the deployed pedal
    // tire: slick carcass plus chunky off-road blocks in two staggered rows and a center row
    add(new T.TorusGeometry(R - .044, .042, 20, 120), rubber, 0, R, 0, {to:body}).scale.z = 1.05;
    { const kb = new T.BoxGeometry(.024, .011, .036), N = 52, rows = [[.019, 0], [-.019, .5]], im = new T.InstancedMesh(kb, rubber, N*rows.length), o = new T.Object3D(); let n = 0;
      for (const [z, off] of rows) for (let i = 0; i < N; i++){ const a = (i + off)/N*Math.PI*2, r = R - .009 - Math.abs(z)*.12;
        o.position.set(Math.cos(a)*r, R + Math.sin(a)*r, z); o.rotation.set(z*7, 0, a + Math.PI/2); o.updateMatrix(); im.setMatrixAt(n++, o.matrix); }
      im.castShadow = true; im.receiveShadow = true; body.add(im); }
    // big hub motor
    add(new T.CylinderGeometry(.165, .165, .082, 48), hubM, 0, R, 0, {to:body}).rotation.x = Math.PI/2;
    for (const s of [1, -1]) add(new T.CylinderGeometry(.05, .05, .01, 28), frameM, 0, R, .046*s, {to:body}).rotation.x = Math.PI/2;
    // grey fender over the top of the tire, with side cheeks
    { const L = 2.3, pts = []; for (let i = 0; i <= 40; i++){ const a = Math.PI/2 - L/2 + L*i/40; pts.push(new T.Vector3(Math.cos(a)*(R + .02), R + Math.sin(a)*(R + .02), 0)); }
      const u = new T.Shape(), hw = .062, d = .05, t = .005;            // cross-section: an arch over the tire, open toward the hub
      u.moveTo(-hw, -d); u.quadraticCurveTo(-hw, 0, 0, 0); u.quadraticCurveTo(hw, 0, hw, -d); u.lineTo(hw - t, -d); u.quadraticCurveTo(hw - t, -t, 0, -t); u.quadraticCurveTo(-hw + t, -t, -hw + t, -d); u.lineTo(-hw, -d);
      add(new T.ExtrudeGeometry(u, {steps:60, bevelEnabled:false, extrudePath:new T.CatmullRomCurve3(pts)}), fendM, 0, 0, 0, {to:body}); }
    // skeletal side frame on each side: plate with hex cutouts, battery pack visible through it
    const hexPath = (cx, cy, r) => { const p = new T.Path(); for (let i = 0; i <= 6; i++){ const a = i/6*Math.PI*2 + Math.PI/6; i ? p.lineTo(cx + Math.cos(a)*r, cy + Math.sin(a)*r) : p.moveTo(cx + Math.cos(a)*r, cy + Math.sin(a)*r); } return p; };
    const plate = (() => { const s = new T.Shape(), x0 = -.13, x1 = .13, y0 = .33, y1 = .655, c = .035;
      s.moveTo(x0 + c, y0); s.lineTo(x1 - c, y0); s.quadraticCurveTo(x1, y0, x1, y0 + c); s.lineTo(x1, y1 - c); s.quadraticCurveTo(x1, y1, x1 - c, y1); s.lineTo(x0 + c, y1); s.quadraticCurveTo(x0, y1, x0, y1 - c); s.lineTo(x0, y0 + c); s.quadraticCurveTo(x0, y0, x0 + c, y0);
      for (let j = 0; j < 4; j++) for (let i = 0; i < 4; i++){ const cy = .375 + j*.07, cx = -.087 + i*.058 + (j % 2 ? .029 : 0); if (cx > .09) continue; s.holes.push(hexPath(cx, cy, .03)); }
      return new T.ExtrudeGeometry(s, {depth:.008, bevelEnabled:true, bevelThickness:.002, bevelSize:.002, bevelSegments:2, curveSegments:8}); })();
    for (const s of [1, -1]){
      add(plate, frameM, 0, 0, s > 0 ? .088 : -.096, {to:body});
      add(slab(.22, .03, .27, .02, .004).translate(0, .355, 0), packM, 0, 0, .07*s, {to:body});     // battery pack
      // hanger leg running down past the hub to the pedal, with the axle cap showing
      { const g = new T.Shape(); g.moveTo(-.07, .34); g.lineTo(.07, .34); g.lineTo(.035, .08); g.lineTo(-.035, .08); g.lineTo(-.07, .34); g.holes.push(hexPath(0, R, .036));
        add(new T.ExtrudeGeometry(g, {depth:.008, bevelEnabled:true, bevelThickness:.002, bevelSize:.002, bevelSegments:2}), frameM, 0, 0, s > 0 ? .09 : -.098, {to:body});
        add(new T.CylinderGeometry(.03, .03, .03, 24), hubM, 0, R, .08*s, {to:body}).rotation.x = Math.PI/2; }
      // red and orange status lights on the front corners
      for (const [y, col] of [[.5, 0xd8301c], [.42, 0xe8611a]]){ add(new T.CylinderGeometry(.017, .017, .012, 24), frameM, .128, y, .07*s, {to:body}).rotation.z = Math.PI/2;
        add(new T.CircleGeometry(.012, 24), new T.MeshStandardMaterial({color:col, emissive:col, emissiveIntensity:.35, roughness:.3}), .1345, y, .07*s, {to:body, cast:false}).rotation.y = Math.PI/2; }
    }
    // honeycomb pedals: the near one folded down and resting on the floor, the far one folded up
    const pedalG = (() => { const s = new T.Shape(), L = .27, W = .115, c = .025;
      s.moveTo(-L/2 + c, 0); s.lineTo(L/2 - c, 0); s.quadraticCurveTo(L/2, 0, L/2, c); s.lineTo(L/2, W - c); s.quadraticCurveTo(L/2, W, L/2 - c, W); s.lineTo(-L/2 + c, W); s.quadraticCurveTo(-L/2, W, -L/2, W - c); s.lineTo(-L/2, c); s.quadraticCurveTo(-L/2, 0, -L/2 + c, 0);
      for (let i = 0; i < 6; i++) for (let j = 0; j < 2; j++){ const cx = -.1 + i*.04, cy = .033 + j*.05 + (i % 2 ? .0 : .0); if (j === 1 && i === 5) continue; s.holes.push(hexPath(cx, cy + (i % 2)*.008, .017)); }
      return new T.ExtrudeGeometry(s, {depth:.007, bevelEnabled:true, bevelThickness:.0015, bevelSize:.0015, bevelSegments:2, curveSegments:6}); })();
    add(pedalG.clone().rotateX(Math.PI/2).translate(0, .09, .107), pedM, 0, 0, 0, {to:body});
    add(pedalG, pedM, 0, .085, -.114, {to:body});
    // top bridge with the knurled grey carry handle
    add(slab(.25, .2, .03, .03, .006), frameM, 0, .655, 0, {to:body});
    for (const x of [-.075, .075]) box(.018, .03, .03, frameM, x, .695, 0, {to:body});
    add(new T.CapsuleGeometry(.024, .13, 8, 20), gripM, 0, .722, 0, {to:body}).rotation.z = Math.PI/2;
    // front: black nose with the LCD showing 0.0
    add(slab(.03, .16, .14, .012, .005).translate(.13, .40, 0), frameM, 0, 0, 0, {to:body});
    const lcd = canvasTex(256, 200, (g, w, h) => { g.fillStyle = "#0d1117"; g.fillRect(0, 0, w, h); g.fillStyle = "#a9cdf7"; g.fillRect(14, 14, w - 28, h - 28);
      g.fillStyle = "#1c3a78"; g.font = "bold 92px sans-serif"; g.textAlign = "center"; g.fillText("0.0", w/2, 112); for (let i = 0; i < 9; i++) g.fillRect(34 + i*21, 128, 15, 9); });
    add(new T.PlaneGeometry(.075, .058), new T.MeshStandardMaterial({map:lcd, emissive:0xffffff, emissiveMap:lcd, emissiveIntensity:.25, roughness:.15}), .1485, .5775, 0, {to:body, cast:false}).rotation.y = Math.PI/2;
    add(slab(.025, .1, .085, .01, .004).translate(.135, .535, 0), frameM, 0, 0, 0, {to:body});
    // back: tall rubber seat-mount pad and a grey knurled bumper at the bottom
    add(slab(.03, .11, .33, .012, .006).translate(-.128, .3, 0), packM, 0, 0, 0, {to:body});
    add(new T.CapsuleGeometry(.018, .07, 6, 16), gripM, -.14, .2, 0, {to:body}).rotation.x = Math.PI/2;
    // lift so the lowest point (tire shoulder and pedal edge) sits on the floor
    euc.updateMatrixWorld(true); const bb = new T.Box3().setFromObject(body); body.position.y = -bb.min.y + euc.position.y;
    cshadow(.62, .5, 0, 0, .12, .5, {to:euc}); cshadow(1.1, .85, 0, 0, .14, .2, {to:euc}); }
  // helmet on the floor next to it
  const helmet = new T.Group(); helmet.position.set(1.85, 0, -1.15); helmet.rotation.y = .8; scene.add(helmet); homeOnly.push(helmet);
  { const hm = new T.MeshPhysicalMaterial({color:0xf2f0ea, roughness:.3, clearcoat:.8}); add(new T.SphereGeometry(.15, 28, 16, 0, Math.PI*2, 0, Math.PI/2), hm, 0, 0, 0, {to:helmet}).scale.set(1, 1.05, 1.15);
    add(new T.BoxGeometry(.2, .05, .012), new T.MeshStandardMaterial({color:0x22262c, roughness:.1, metalness:.5}), 0, .06, .16, {to:helmet}); }
  // low oak console under the window with a 3D printer and a small plant
  const con = new T.Group(); con.position.set(-1.75, 0, -1.78); scene.add(con); homeOnly.push(con);
  { const wood = new T.MeshStandardMaterial({map:lightOak, roughness:.55}), wht = new T.MeshStandardMaterial({color:0xf1efea, roughness:.6});
    add(new T.BoxGeometry(1.2, .46, .34), wht, 0, .27, 0, {to:con}); add(new T.BoxGeometry(1.22, .03, .36), wood, 0, .515, 0, {to:con});
    for (const x of [-.55, .55]) add(new T.BoxGeometry(.03, .06, .3), wood, x, .03, 0, {to:con});
    const pr = new T.Group(); pr.position.set(-.2, .53, 0); con.add(pr);
    for (const [x, z] of [[-.12, -.12], [.12, -.12], [-.12, .12], [.12, .12]]) add(new T.BoxGeometry(.018, .3, .018), M.black, x, .15, z, {to:pr});
    add(new T.BoxGeometry(.26, .02, .26), M.black, 0, .3, 0, {to:pr}); add(new T.BoxGeometry(.2, .01, .2), new T.MeshStandardMaterial({color:0x3a3d44, roughness:.4, metalness:.6}), 0, .07, 0, {to:pr});
    add(new T.BoxGeometry(.05, .04, .04), M.black, .03, .2, 0, {to:pr}); add(new T.BoxGeometry(.24, .012, .012), M.alu, 0, .2, 0, {to:pr});
    add(new T.BoxGeometry(.04, .03, .04), new T.MeshStandardMaterial({color:0xe8834a, roughness:.5}), -.02, .085, .02, {to:pr});
    const spool = add(new T.CylinderGeometry(.07, .07, .05, 28), new T.MeshStandardMaterial({color:0x6fb3a6, roughness:.5}), .24, .1, 0, {to:pr}); spool.rotation.x = Math.PI/2;
    add(new T.CylinderGeometry(.05, .04, .1, 24), M.ceramic, .38, .58, .02, {to:con});
    add(new T.CircleGeometry(.046, 24), M.soil, .38, .632, .02, {to:con, cast:false}).rotation.x = -Math.PI/2;
    const sp2 = new T.Group(); sp2.position.set(.38, .62, .02); con.add(sp2); { const r = rnd(41); for (let i = 0; i < 12; i++){ const g = new T.Group(); g.rotation.set(0, i*2.4, .2 + r()*.5); sp2.add(g); const l = leaf(smallLeafG[i % 2], smallLeafMats[(i + 1) % 3], g); const s2 = .07 + r()*.05; l.scale.set(s2, s2, s2); } } }
  function setRoom(i){
    const home = i === 1;
    officeOnly.forEach(o => o.visible = !home); homeOnly.forEach(o => o.visible = home);
    M.desk.map = walnut; M.desk.needsUpdate = true;
    M.legs.color.setHex(0x18191b); M.legs.metalness = .75;
    M.monBody.color.setHex(0xc9ccd1); M.kbBase.color.setHex(home ? 0x3a3c41 : 0xc9ccd1); M.stand.color.setHex(0x8b8e94);
    M.keys.map = home ? keysTex2 : M.keysA; M.keys.needsUpdate = true;
    M.keycap.color.setHex(home ? 0x2a2c30 : 0xf5f5f6); KB.legend.color.setHex(home ? 0xc9ccd2 : 0x3b3d42);
    if (home) lapPick();
    M.rug.map = home ? rugTex2 : M.rugA; M.rug.needsUpdate = true;
    M.art.map = home ? metroArt : art; M.art.needsUpdate = true;
    mouse.material = home ? mouseDark : mouseWhite;
  lamp.position.x = home ? .76 : -.76; lamp.rotation.y = home ? Math.PI : 0; lampLight.position.x = home ? .49 : -.49; lampLight.target.position.x = home ? .4 : -.4;
    M.lampM.color.setHex(home ? 0xefece6 : 0x18191b); M.lampM.metalness = home ? .1 : .75; M.shade.color.setHex(home ? 0xefece6 : 0x1e1f22); M.shade.metalness = home ? .1 : .7;
  }

  /* ---- light ---- */
  const hemi = new T.HemisphereLight(0xdfe8f5, 0x5a4a3c, 1); scene.add(hemi);
  const sun = new T.DirectionalLight(0xffffff, 2); sun.castShadow = true;
  sun.shadow.mapSize.set(small ? 1024 : 2048, small ? 1024 : 2048);
  Object.assign(sun.shadow.camera, {left:-3, right:3, top:3, bottom:-3, near:.5, far:20}); sun.shadow.bias = -.0005; sun.shadow.normalBias = .02;
  scene.add(sun, sun.target); sun.target.position.set(0, .4, -.2);
  const spots = [[-1.3, -.9], [1.3, -.9], [-1.3, 1.2], [1.3, 1.2]].map(([x, z], i) => { const s = new T.SpotLight(0xffe4c4, 0, 6, .7, .85, 2); s.position.set(x, CEIL - .02, z); s.target.position.set(x*.8, 0, z - .2); scene.add(s, s.target); return s; });
  spots[1].castShadow = true; spots[1].shadow.mapSize.set(1024, 1024); spots[1].shadow.bias = -.001;
  const cityGlow = new T.PointLight(0x6f8cff, 0, 9, 2); cityGlow.position.set(0, 1.6, WINZ + .4); scene.add(cityGlow);
  // dust in the sunlight and steam over the mug
  const NDUST = small ? 160 : 320, dGeo = new T.BufferGeometry(), dPos = new Float32Array(NDUST*3), dSeed = [];
  for (let i = 0; i < NDUST; i++){ dSeed.push([(Math.random() - .5)*3.4, .3 + Math.random()*2.3, -1.9 + Math.random()*2.6, Math.random()*6.28]); }
  dGeo.setAttribute("position", new T.BufferAttribute(dPos, 3));
  const dust = new T.Points(dGeo, new T.PointsMaterial({size:.012, map:glowTex, color:0xfff0d8, transparent:true, opacity:0, depthWrite:false, blending:T.AdditiveBlending}));
  scene.add(dust);
  const steam = [0,1,2,3,4,5,6,7].map(i => { const s = new T.Sprite(new T.SpriteMaterial({map:puffTex, color:0xffffff, transparent:true, opacity:0, depthWrite:false})); s.userData.k = i/8; scene.add(s); return s; });

  /* ---- environment ---- */
  const pmrem = new T.PMREMGenerator(renderer);
  const envCache = {};
  function envFor(key){
    if (envCache[key]) return envCache[key];
    const img = photo(key).image; if (!img || !img.width) return null;
    const c = document.createElement("canvas"); c.width = 512; c.height = 256; const g = c.getContext("2d");
    const dark = key.endsWith("night"), dusk = key.endsWith("dusk");
    g.fillStyle = dark ? "#16130f" : dusk ? "#6d5a4e" : "#b9b2a8"; g.fillRect(0, 0, 512, 256);           // room behind
    g.drawImage(img, 128, 40, 256, 150);                                                                       // the windows
    g.fillStyle = dark ? "#2a2520" : "#f3efe8"; g.fillRect(0, 0, 512, 22);                                     // ceiling
    const t = new T.CanvasTexture(c); t.encoding = T.sRGBEncoding; t.mapping = T.EquirectangularReflectionMapping;
    return envCache[key] = pmrem.fromEquirectangular(t).texture;
  }

  /* ---- looks per time of day ---- */
  const LOOK = {
    day:  {hemi:.45, sky:0xdfe8f5, gnd:0x6a5a4a, sun:3.4, sunCol:0xfff1dc, sunPos:[-5, 5.2, -9], exp:.9, spot:3, lamp:.6, env:.75, haze:1, blink:0, cars:0, boatL:0, hull:1, dust:.55, glow:0, city:0, view:1, wall:0xe7e3dc},
    dusk: {hemi:.35, sky:0xc8a0a0, gnd:0x4a3a30, sun:5, sunCol:0xff9a55, sunPos:[-7, 2.2, -9], exp:1.0, spot:12, lamp:3, env:.55, haze:.8, blink:.7, cars:.55, boatL:.5, hull:.6, dust:.8, glow:.6, city:1.2, view:1, wall:0xe2d7cc},
    night:{hemi:.08, sky:0x34456e, gnd:0x1a1612, sun:0, sunCol:0x9fb4ff, sunPos:[-4, 6, -9], exp:1.12, spot:38, lamp:6, env:.35, haze:.35, blink:1, cars:1, boatL:1, hull:0, dust:0, glow:1, city:3.5, view:1, wall:0xe0dbd3}
  };
  const cur = {}, goal = {};
  const keys = ["hemi","sun","exp","spot","lamp","env","haze","blink","cars","boatL","hull","dust","glow","city"];
  keys.forEach(k => cur[k] = goal[k] = 0); cur.exp = goal.exp = 1;
  const colKeys = ["sky","gnd","sunCol","wall"];
  colKeys.forEach(k => { cur[k] = C(0xffffff); goal[k] = C(0xffffff); });
  const sunPosCur = new T.Vector3(-4, 6, -9), sunPosGoal = new T.Vector3();
  let lampOverride = null, lampT = state.t, viewKey = null, viewFade = 1;
  function look(instant){
    if (lampT !== state.t){ lampT = state.t; lampOverride = null; }
    setRoom(state.room);
    const L = LOOK[state.t], on = state.lights, lampOn = lampOverride === null ? (on && state.t !== "day") : lampOverride;
    keys.forEach(k => goal[k] = L[k]);
    goal.spot = on ? L.spot : 0; goal.lamp = lampOn ? L.lamp : 0;
    goal.glow = L.glow * (on ? .7 : 1.4) + .25; goal.exp = L.exp * (on || state.t === "day" ? 1 : .95);
    goal.hemi = L.hemi * (on || state.t === "day" ? 1 : .6);
    if (!on && state.t !== "day") goal.env = L.env * .35;
    goal.sky.setHex(L.sky); goal.gnd.setHex(L.gnd); goal.sunCol.setHex(L.sunCol); goal.wall.setHex(L.wall);
    sunPosGoal.fromArray(L.sunPos);
    const key = ROOMS[state.room].key + "-" + state.t;
    if (key !== viewKey){
      const tex = photo(key);
      if (viewKey && !instant && !reduce){ viewB.material.map = viewA.material.map; viewB.material.opacity = 1; viewB.material.needsUpdate = true; viewFade = 0; }
      viewA.material.map = tex; viewA.material.needsUpdate = true; viewKey = key; sizeView();
    }
    if (instant || reduce){ keys.forEach(k => cur[k] = goal[k]); colKeys.forEach(k => cur[k].copy(goal[k])); sunPosCur.copy(sunPosGoal); viewFade = 1; viewB.material.opacity = 0; }
    wake();
  }
  function sizeView(){
    const img = viewA.material.map && viewA.material.map.image;
    const ar = img && img.width ? img.width / img.height : 16/9;
    const sky = ROOMS[state.room].key === "sky";
    view.w = 64; view.h = view.w / ar; view.cy = sky ? 6.5 : 3.6;
    viewA.scale.set(view.w, view.h, 1); viewA.position.y = view.cy;
    viewB.scale.copy(viewA.scale); viewB.position.y = view.cy;
    backdrop.position.y = view.cy; const bt = backFor(viewKey); if (bt){ backdrop.material.map = bt; bt.repeat.set(1, 120/view.h); bt.offset.set(0, -(120/view.h - 1)/2); bt.wrapT = T.ClampToEdgeWrapping; bt.needsUpdate = true; backdrop.material.needsUpdate = true; }
  }

  /* ---- camera rig ---- */
  const TGT = new T.Vector3(0, MCY, DISP_Z);
  const rig = {d:1.2, el:.05, az:0, lookY:0};
  let W = 1, H = 1, aspect = 1;
  function frame(){
    W = innerWidth; H = innerHeight; aspect = W / H;
    renderer.setSize(W, H, false);
    camera.aspect = aspect;
    if (mode === "desk"){
      camera.fov = 30;
      const t = Math.tan(T.MathUtils.degToRad(camera.fov/2));
      const byW = PANEL_W / (.5 * 2 * t * aspect), byH = PANEL_H / (.56 * 2 * t);
      rig.d = Math.max(byW, byH); rig.el = .17; rig.lookY = .045;
    } else {
      camera.fov = aspect < .8 ? 50 : 40;
      const t = Math.tan(T.MathUtils.degToRad(camera.fov/2));
      rig.d = PANEL_W / ((aspect < .8 ? .92 : .7) * 2 * t * aspect); rig.el = .07;
      rig.lookY = aspect < .8 ? .05 * rig.d : .02 * rig.d; // monitor sits a little below the middle, skyline above
    }
    camera.updateProjectionMatrix();
    cssSize();
  }
  const ease = k => k < .5 ? 4*k*k*k : 1 - Math.pow(-2*k + 2, 3)/2;
  let t = 0, introT = (reduce || RETURN || ABOUTQ || /[?&]skip/.test(location.search)) ? 9 : 0, INTRO = 2.6;
  let px = 0, py = 0, tx = 0, ty = 0, hoverScreen = 0, steady = 0;
  let uaz = 0, uel = 0, vaz = 0, lastI = -99, pd = null, sc = 0;
  let trans = null; // room change
  let openK = 0, openGoal = 0, onArrive = null, lastTouch = false;
  const tmpV = new T.Vector3();
  function openDist(){ const t2 = Math.tan(T.MathUtils.degToRad(camera.fov/2)), wF = PANEL_W/(2*t2*aspect), hF = PANEL_H/(2*t2); return inScreen() ? Math.max(wF, hF)/.95 : Math.min(wF, hF)*.9; }
  const camPos = new T.Vector3(), lookAt = new T.Vector3();
  function pose(az, el, d, lx, ly, lz){
    camPos.set(TGT.x + d*Math.sin(az)*Math.cos(el), TGT.y + d*Math.sin(el), TGT.z + d*Math.cos(az)*Math.cos(el));
    lookAt.set(lx, ly, lz);
  }
  function updateCam(dt){
    const i = Math.min(1, introT / INTRO), e = ease(i);
    px += (tx - px)*Math.min(1, dt*2); py += (ty - py)*Math.min(1, dt*2);
    steady += ((hoverScreen ? 1 : 0) - steady)*Math.min(1, dt*1.5);
    if (!pd || !pd.on){ uaz += vaz*dt; vaz *= Math.exp(-dt*3); if (Math.abs(uaz) > .62){ uaz = Math.sign(uaz)*.62; vaz = 0; } if (t - lastI > (lastTouch ? 1.4 : 3.5)){ uaz *= Math.exp(-dt*(lastTouch ? 1.6 : .8)); uel *= Math.exp(-dt*.9); } }
    const amp = reduce ? 0 : 1 - steady*.85;
    const sway = (Math.sin(t*2*Math.PI/34)*.055 + Math.sin(t*2*Math.PI/13)*.012)*amp;
    const bob = Math.sin(t*2*Math.PI/23)*.012*amp;
    const breathe = 1 + Math.sin(t*2*Math.PI/29)*.012*amp;
    const scroll = mode === "scroll" ? sc : 0;
    let az = sway + px*.06*amp + uaz, el = rig.el + bob + py*.02*amp + uel - scroll*.05, d = rig.d*breathe*(1 - scroll*.3);
    let ly = TGT.y - rig.lookY*(1 - scroll*.6);
    // intro: from across the room, looking out of the window, glide down to the desk
    const az0 = .62, el0 = .34, d0 = rig.d*3.4;
    az = az0 + (az - az0)*e; el = el0 + (el - el0)*e; d = d0 + (d - d0)*e;
    const lx = (1 - e)*-.6, lyI = (1 - e)*1.7 + e*ly, lz = TGT.z + (1 - e)*-3.2;
    if (trans){ const k = trans.k, b = Math.sin(Math.PI*Math.min(1, k)); d *= 1 + b*1.1; el += b*.16; az += b*.35*trans.dir; }
    pose(az, el, d, lx, lyI, lz);
    if (openK > 0){ const eo = ease(openK); camPos.lerp(tmpV.set(TGT.x, TGT.y, TGT.z + openDist()), eo); lookAt.lerp(TGT, eo); }
    camera.position.copy(camPos); camera.lookAt(lookAt);
  }

  /* ---- input: drag to look around, pointer parallax ---- */
  canvas.addEventListener("pointermove", e => { if (e.pointerType !== "mouse" || (pd && pd.on)) return; tx = e.clientX/W*2 - 1; ty = e.clientY/H*2 - 1; wake(); }, {passive:true});
  screenEl.addEventListener("pointerenter", () => { hoverScreen = 1; });
  screenEl.addEventListener("pointerleave", () => { hoverScreen = 0; });
  screenEl.addEventListener("pointermove", e => { if (e.pointerType === "mouse"){ tx = e.clientX/W*2 - 1; ty = e.clientY/H*2 - 1; } }, {passive:true});
  const ray = new T.Raycaster(), ndc = new T.Vector2();
  canvas.addEventListener("pointerdown", e => { if (!e.isPrimary || e.button > 0) return; if (openK > 0){ if (openGoal === 1 && openK === 1 && inScreen()) closeEntry(); return; } pd = {id:e.pointerId, x:e.clientX, y:e.clientY, lx:e.clientX, ly:e.clientY, lt:performance.now(), on:false, m:e.pointerType === "mouse"}; vaz = 0; });
  canvas.addEventListener("pointermove", e => {
    if (!pd || e.pointerId !== pd.id) return;
    const dx = e.clientX - pd.x, dy = e.clientY - pd.y;
    if (!pd.on){
      if (pd.m ? Math.hypot(dx, dy) > 4 : (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy)*1.3)){ pd.on = true; pd.lx = e.clientX; pd.ly = e.clientY; canvas.classList.add("drag"); try{ canvas.setPointerCapture(e.pointerId); }catch(_){} $("#hint").classList.remove("on"); }
      else { if (!pd.m && Math.abs(dy) > 10) pd = null; return; }
    }
    const now = performance.now(), k = 3.2/Math.max(W, 360), mx = e.clientX - pd.lx, my = e.clientY - pd.ly, dts = Math.max(.008, (now - pd.lt)/1000);
    const lim = pd.m ? .75 : .3; uaz = Math.max(-lim, Math.min(lim, uaz - mx*k)); if (pd.m) uel = Math.max(-.12, Math.min(.3, uel + my*k*.5));
    vaz = vaz*.4 + (-mx*k/dts)*.6; pd.lx = e.clientX; pd.ly = e.clientY; pd.lt = now; lastI = t; wake();
  });
  const up = e => {
    if (!pd || e.pointerId !== pd.id) return;
    if (pd.on){ canvas.classList.remove("drag"); if (performance.now() - pd.lt > 90) vaz = 0; vaz = Math.max(-2, Math.min(2, vaz)); }
    else { // a tap: the screen opens, the lamp switches on and off
      ndc.set(e.clientX/W*2 - 1, -(e.clientY/H)*2 + 1); ray.setFromCamera(ndc, camera);
      if (isTex() && ray.intersectObject(disp).length){ if (isTap()) openEntry(); else below.scrollIntoView({behavior: reduce ? "auto" : "smooth"}); }
      else if (lap.visible && lapPub && ray.intersectObject(lapScreen).length) window.open(lapPub.u, "_blank", "noopener");
      else if (ray.intersectObject(lamp, true).length){ const curOn = lampOverride === null ? (state.lights && state.t !== "day") : lampOverride; lampOverride = !curOn; look(); }
    }
    lastTouch = !pd.m; pd = null; lastI = t;
  };
  canvas.addEventListener("pointermove", e => { if (e.pointerType !== "mouse" || (pd && pd.on)) return; ndc.set(e.clientX/W*2 - 1, -(e.clientY/H)*2 + 1); ray.setFromCamera(ndc, camera); const onLap = lap.visible && lapPub && ray.intersectObject(lapScreen).length > 0; canvas.style.cursor = ((isTex() && ray.intersectObject(disp).length) || onLap) ? "pointer" : ""; if (onLap !== lapHover){ lapHover = onLap; if (onLap){ canvas.dataset.tip = "Open " + lapPub.n + " in a new tab"; canvas.dispatchEvent(new MouseEvent("mouseover", {bubbles:true, clientX:e.clientX, clientY:e.clientY})); } else { delete canvas.dataset.tip; canvas.dispatchEvent(new MouseEvent("mouseout", {bubbles:true})); } } }, {passive:true});
  let lapHover = false;
  canvas.addEventListener("pointerup", up); canvas.addEventListener("pointercancel", up);
  addEventListener("scroll", () => { sc = Math.min(1, Math.max(0, scrollY/(H*.85))); wake(); }, {passive:true});

  /* ---- the HTML display, placed on the panel with CSS 3D ---- */
  const css3d = $("#css3d"), cam3d = $("#cam3d");
  const eps = v => Math.abs(v) < 1e-10 ? 0 : v;
  const objM = new T.Matrix4();
  function cssSize(){ cam3d.style.width = W + "px"; cam3d.style.height = H + "px"; }
  const K = 1000; // meters to CSS pixels
  function placeCSS(){
    const fov = camera.projectionMatrix.elements[5]*H/2;
    css3d.style.perspective = fov + "px";
    const e = camera.matrixWorldInverse.elements;
    cam3d.style.transform = `translateZ(${fov}px) matrix3d(${eps(e[0])},${eps(-e[1])},${eps(e[2])},${eps(e[3])},${eps(e[4])},${eps(-e[5])},${eps(e[6])},${eps(e[7])},${eps(e[8])},${eps(-e[9])},${eps(e[10])},${eps(e[11])},${eps(e[12]*K)},${eps(-e[13]*K)},${eps(e[14]*K)},${eps(e[15])}) translate(${W/2}px,${H/2}px)`;
    const s = PANEL_W / DW;
    objM.makeScale(s*K, s*K, s*K).setPosition(0, MCY*K, (DISP_Z + .0004)*K);
    const o = objM.elements;
    screenEl.style.transform = `translate(-50%,-50%) matrix3d(${eps(o[0])},${eps(o[1])},${eps(o[2])},${eps(o[3])},${eps(-o[4])},${eps(-o[5])},${eps(-o[6])},${eps(-o[7])},${eps(o[8])},${eps(o[9])},${eps(o[10])},${eps(o[11])},${eps(o[12])},${eps(o[13])},${eps(o[14])},${eps(o[15])})`;
    screenEl.style.setProperty("--sx", (30 + (camera.position.x - TGT.x)*-90) + "%");
  }

  const corner = new T.Vector3();
  function screenRect(){
    let l = 1e9, r = -1e9, tp = 1e9, b = -1e9;
    for (const [sx, sy] of [[-1,-1],[1,-1],[1,1],[-1,1]]){ corner.set(sx*PANEL_W/2, MCY + sy*PANEL_H/2, DISP_Z).project(camera); const x = (corner.x + 1)/2*W, y = (1 - corner.y)/2*H; l = Math.min(l, x); r = Math.max(r, x); tp = Math.min(tp, y); b = Math.max(b, y); }
    return {l, r, t:tp, b};
  }
  // if the browser ever draws the HTML display off the screen, fall back to the drawn screen
  let checkAt = 0, bad = 0;
  function checkCSS(){
    if (isTex() || !shown.screen || trans || introT < INTRO + .5 || t < checkAt) return; checkAt = t + .7;
    const a = screenEl.getBoundingClientRect(), r = screenRect(), tol = (r.r - r.l)*.06;
    const err = Math.max(Math.abs(a.left - r.l), Math.abs(a.right - r.r), Math.abs(a.top - r.t), Math.abs(a.bottom - r.b));
    if (err > tol){ if (++bad >= 3){ console.log("display overlay off by", Math.round(err), "px: using the drawn screen"); forceTex = true; buildUI(); applyTheme(); drawHero(); } } else bad = 0;
  }

  /* ---- motion in the world ---- */
  function animateWorld(dt){
    const k = Math.min(1, dt*1.6);
    keys.forEach(key => cur[key] += (goal[key] - cur[key])*k);
    colKeys.forEach(key => cur[key].lerp(goal[key], k));
    sunPosCur.lerp(sunPosGoal, k);
    if (viewFade < 1){ viewFade = Math.min(1, viewFade + dt/1.4); viewB.material.opacity = 1 - viewFade; }
    const room = ROOMS[state.room].key, still = reduce ? 0 : 1;
    // sun drifts a little, clouds pass over it
    const drift = Math.sin(t*2*Math.PI/40)*.5*still, pass = .86 + .14*Math.sin(t*.21)*Math.sin(t*.13 + 1)*still;
    sun.position.set(sunPosCur.x + drift, sunPosCur.y, sunPosCur.z); sun.intensity = cur.sun*pass; sun.color.copy(cur.sunCol);
    hemi.intensity = cur.hemi; hemi.color.copy(cur.sky); hemi.groundColor.copy(cur.gnd);
    spots.forEach(s => s.intensity = cur.spot);
    lampLight.intensity = cur.lamp*3; M.bulb.emissiveIntensity = cur.lamp*1.2;
    M.downlight.color.setScalar(.25 + Math.min(1, cur.spot/12)*.75);
    { const lit = Math.min(1, cur.spot/12), k = state.t === "day" ? .5 : 1; coveMat.opacity = lit*.62*k; coveVMat.opacity = lit*.4*k; }
    screenLight.intensity = cur.glow*.22;
    cityGlow.intensity = cur.city;
    M.wall.color.copy(cur.wall);
    renderer.toneMappingExposure = cur.exp;
    if (!backdrop.material.map && backFor(viewKey)) sizeView();
    const env = envFor(ROOMS[state.room].key + "-" + state.t); if (env && scene.environment !== env) scene.environment = env;
    scene.traverse(o => { if (o.material && o.material.envMapIntensity !== undefined && !Array.isArray(o.material)) o.material.envMapIntensity = cur.env; });
    // haze and cloud layers drift
    layers.forEach(l => { const on = l.room === room; l.mesh.visible = on; if (!on) return; l.mesh.material.map.offset.x += l.speed*dt*still; l.mesh.material.opacity = l.base*cur.haze; const c = state.t === "night" ? .32 : state.t === "dusk" ? 1 : .95; l.mesh.material.color.setRGB(c, state.t === "dusk" ? c*.82 : c, state.t === "dusk" ? c*.72 : c*(state.t === "night" ? 1.25 : 1)); });
    // aviation lights
    const bl = BLINK[room];
    blinkers.forEach((b, i) => { const p = bl[i]; b.visible = !!p; if (!p) return; b.position.copy(uv2w(p[0], p[1])); const on = still ? Math.pow(Math.max(0, Math.sin(t*2.1 + b.ph)), 6) : .8; b.material.opacity = cur.blink*on; });
    // boats and traffic (river room)
    const river = room === "river";
    boats.forEach(b => {
      b.hull.visible = b.light.visible = b.refl.visible = river; if (!river) return;
      b.u += b.dir*b.sp*dt*still; if (b.u > 1.08) b.u = -.08; if (b.u < -.08) b.u = 1.08;
      const p = uv2w(b.u, b.v); b.hull.position.copy(p); b.hull.scale.set(b.len*b.dir, b.len*.25, 1); b.hull.material.opacity = cur.hull*.85;
      b.light.position.set(p.x, p.y + .15, p.z + .02); b.light.material.opacity = cur.boatL*(.8 + .2*Math.sin(t*3 + b.u*40));
      b.refl.position.set(p.x, p.y - .45, p.z + .02); b.refl.scale.set(.5, 1.4, 1); b.refl.material.opacity = cur.boatL*.35;
    });
    carPts.visible = river;
    if (river){ for (let i = 0; i < NCARS; i++){ const c = cars[i]; c.u += c.dir*c.sp*dt*still; if (c.u > 1.02) c.u = -.02; if (c.u < -.02) c.u = 1.02; const p = uv2w(c.u, .805 + c.lane*.006); carPos[i*3] = p.x; carPos[i*3+1] = p.y; carPos[i*3+2] = p.z; } carGeo.attributes.position.needsUpdate = true; carPts.material.opacity = cur.cars; }
    // a plane over the clouds at night
    const sky = room === "sky" && state.t !== "day";
    plane.visible = planeRed.visible = sky;
    if (sky){ planeT = (planeT + dt*still/46) % 1; const p = uv2w(-.1 + planeT*1.2, .16 - planeT*.05, VZ + 2); plane.position.copy(p); planeRed.position.set(p.x - .4, p.y, p.z); const f = Math.sin(t*4) > .6 ? 1 : .15; plane.material.opacity = .9*f; planeRed.material.opacity = .8*(Math.sin(t*4 + 2) > .6 ? 1 : .1); }
    // dust floats in the sun
    for (let i = 0; i < NDUST; i++){ const s = dSeed[i]; dPos[i*3] = s[0] + Math.sin(t*.13 + s[3])*.12*still; dPos[i*3+1] = s[1] + Math.sin(t*.09 + s[3]*2)*.1*still; dPos[i*3+2] = s[2] + Math.cos(t*.11 + s[3])*.12*still; }
    dGeo.attributes.position.needsUpdate = true; dust.material.opacity = cur.dust;
    // his coffee level eases to the time of day
    { const want = state.t === "day" ? .074 : state.t === "dusk" ? .047 : .014; lmugLvl += (want - lmugLvl)*Math.min(1, dt*2.5); if (Math.abs(want - lmugLvl) < .0002) lmugLvl = want; lmug.userData.level(lmugLvl); }
    // steam over the coffee
    const cup = state.room === 1 ? lmug : mug;
    steam.forEach(s => { const k = (s.userData.k + t*.11*still) % 1; s.position.set(cup.position.x + Math.sin(k*6 + s.userData.k*9)*.02, DY + .09 + k*.26, cup.position.z + Math.cos(k*5)*.01); const sz = .035 + k*.09; s.scale.set(sz, sz, 1); s.material.opacity = Math.sin(k*Math.PI)*.16*(state.t === "night" ? .7 : 1); });
    // plants move a little
    fronds.forEach((f, i) => f.rotation.x = Math.sin(t*.7 + i)*.025*still);
    sprig.rotation.y = Math.sin(t*.4)*.04*still;
  }

  /* ---- render loop ---- */
  let running = false, last = 0, acc = 0, frames = 0, idleUntil = 0, ready = false;
  const shown = {screen:false, ctl:false};
  function wake(){ idleUntil = performance.now() + 1500; go(); }
  function step(dt){
    t += dt; if (introT < INTRO + 1) introT += dt;
    if (trans){ trans.k += dt/1.5; if (trans.k >= .5 && !trans.swapped){ trans.swapped = true; trans.swap(); } if (trans.k >= 1) trans = null; }
    animateWorld(dt); updateCam(dt);
    if (openK !== openGoal){ openK = reduce ? openGoal : Math.max(0, Math.min(1, openK + (openGoal ? dt/1.05 : -dt/1.0))); if (openK === openGoal && onArrive){ const f = onArrive; onArrive = null; f(); } }
    camera.updateMatrixWorld(); if (!isTex()) placeCSS(); checkCSS();
    if (!shown.screen && introT > INTRO*.72){ shown.screen = true; screenEl.classList.add("on"); }
    if (!shown.ctl && introT > INTRO*.8){ shown.ctl = true; $("#ctl").classList.add("on"); $("#cmp").classList.add("on"); $("#roomName").classList.add("on"); $("#cue").classList.add("on"); if (mode === "desk" && !reduce){ $("#hint").classList.add("on"); setTimeout(() => $("#hint").classList.remove("on"), 5000); } }
    $("#dim").style.opacity = mode === "scroll" ? (sc*.55).toFixed(3) : 0;
    renderer.render(scene, camera);
  }
  function loop(now){
    if (!running) return;
    const dt = Math.min(.1, (now - last)/1000 || 0); last = now;
    step(dt);
    acc += dt; frames++; if (frames === 90){ if (acc/frames > .028 && dpr > 1){ dpr = Math.max(1, dpr - .25); renderer.setPixelRatio(dpr); frame(); } acc = 0; frames = 0; }
    // keep going while anything moves; with reduced motion, rest once settled
    if (reduce && now > idleUntil && !trans){ running = false; return; }
    if (mode === "scroll" && sc >= 1 && now > idleUntil){ running = false; return; }
    if (openGoal === 1 && openK === 1 && !inScreen() && now > idleUntil){ running = false; return; }
    requestAnimationFrame(loop);
  }
  function go(){ if (running || document.hidden || !ready) return; running = true; last = performance.now(); requestAnimationFrame(loop); }
  document.addEventListener("visibilitychange", () => { if (document.hidden) running = false; else go(); });
  canvas.addEventListener("webglcontextlost", e => { e.preventDefault(); running = false; api = null; document.body.classList.add("flat"); $("#stage").appendChild(screenEl); screenEl.classList.add("on"); applyTheme(); flatLayout(); addEventListener("resize", flatLayout); });

  function switchRoom(){
    if (trans) return;
    const dir = Math.random() > .5 ? 1 : -1;
    if (reduce){ state.room = (state.room + 1) % 2; applyTheme(); look(true); wake(); return; }
    $("#fade").classList.remove("off"); $("#fade").style.transitionDuration = ".7s";
    trans = {k:0, dir, swapped:false, swap(){ state.room = (state.room + 1) % 2; applyTheme(); look(true); setTimeout(() => $("#fade").classList.add("off"), 60); }};
    wake();
  }

  frame(); look(true);
  addEventListener("resize", () => { const was = mode; if (deskMode() !== (was === "desk")){ closeEntry(true); buildUI(); applyTheme(); } frame(); drawHero(); wake(); });
  // first frame, then fade in. speed: wait for the window photo first (it is preloaded), so its reflections
  // are in the first frame and the 3D shaders are built once instead of twice; never wait more than 2.5 s
  { let done = false; const first = () => { if (done) return; done = true; ready = true; step(0); requestAnimationFrame(() => { $("#fade").classList.add("off"); go(); wake(); }); };
    const k0 = ROOMS[state.room].key + "-" + state.t, im0 = photo(k0).image;
    if (im0 && im0.width) first(); else { photoWait(k0, () => setTimeout(first, 0)); setTimeout(first, 2500); } }
  window.__ff = s => { t += s; introT += s; };
  window.__az = v => { uaz = v; lastI = t + 1e6; wake(); };
  window.__dbg = () => JSON.stringify({lamp:lampLight.intensity, spot:spots[0].intensity, scr:screenLight.intensity, hemi:hemi.intensity, env:cur.env, exp:renderer.toneMappingExposure, lights:state.lights, tm:M.disp.toneMapped, map:M.disp.map === heroTex, col:M.disp.color.getHexString(), op:M.disp.opacity, tr:M.disp.transparent});
  function setOpen(v, cb, instant){ openGoal = v; onArrive = cb || null; if (instant || reduce){ openK = v; if (onArrive){ const f = onArrive; onArrive = null; f(); } } wake(); }
  return {look: () => look(false), switchRoom, hero: drawHero, relayout(){ frame(); drawHero(); wake(); }, screenRect, setOpen};
}

addEventListener("scroll", () => { $("#cue").classList.toggle("gone", scrollY > 40); document.body.classList.toggle("inBelow", mode === "scroll" && below.getBoundingClientRect().top < 90); }, {passive:true});
/* ---------- start ---------- */
buildUI(); applyTheme(); fromHash();
try { api = build3D(); applyTheme(); if ((RETURN || ABOUTQ) && !isTex() && isTap()){ isOpen = true; document.body.classList.add("opened"); api.setOpen(1, null, true); } }
catch (e) {
  console.log("still view:", e.message);
  document.body.classList.add("flat"); $("#stage").appendChild(screenEl); applyTheme(); flatLayout();
  screenEl.classList.add("on"); $("#ctl").classList.add("on"); $("#cmp").classList.add("on"); $("#cue").classList.add("on"); $("#fade").classList.add("off");
  screenEl.style.cursor = "pointer"; screenEl.addEventListener("click", e => { if (isTap() && !e.target.closest("a,button")) openEntry(); });
  addEventListener("resize", () => { buildUI(); applyTheme(); flatLayout(); });
}
if (ABOUTQ) showAbout();
}
