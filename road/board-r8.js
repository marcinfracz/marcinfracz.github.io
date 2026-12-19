// Raceway leaderboard and guest book (wave 2). Talks to the mf-board Worker.
// Stays silent until API and SITEKEY are set. Owner browser (?me=1) is never logged.
const API = 'https://mf-board.marcin-fracz.workers.dev';
const SITEKEY = '0x4AAAAAAG23UZWqiMTk2XFL';
const MAP = {"step":2.5,"top":80,"cols":144,"rows":["000000007ff7ffff8003e000000700000000","000000c0078fffff00020000000040000000","00000018ff007fff00000003001ff801d000","00000375af003ffe0000000408fffff0c000","01fe007f23783ffe0000f0001bffffffff08","c3fffff7fe5c1fe00003ff1ffbffffffffff","27fffffffa781f01c00f3cffffffffffffff","03ffffffe2080e00003effffffffffffffbf","07f9ffffc0700000003e4ffffffffffffc60","00601fffe07e000002063fffffffffff0180","02000ffffe7f80000210fffffffffffc0380","000007fffe7fc0000bbfffffffffffff8200","000007fffff8400000ffffffffffffff4000","000003fffffc200001ffffffffffffff0000","000003fffffa000001fbf5fffffffffe0000","000003fffff000000f9de07ffffffff08000","000003ffffc000000f12dfffffffff608000","000001ffff8000000f041fffffffff910000","000000ffffc0000007f007ffffffff070000","0000007fff0000000ffc83ffffffff080000","0000001ff20000000fffffefffffff800000","0000002f810000001ffffbf7ffffff000000","00000017800000003ffffdfa1fffff800000","00000003830000007ffffeff0ff7fc000000","00000003884000007ffffefe07c7c0000000","00000001f80000003ffffe7c0783e0800000","000000001e0000007fffff700301f0800000","00000000060000007fffff80030170800000","00000000022e00003ffffff0030121000000","00000000007f80001ffffff0008000200000","00000000007fe0000d3fffe0000283000000","00000000007ff000000fffc0000146000000","0000000000fff000000fff800000ce000000","0000000000fffe00000fff000000ce870000","0000000001ffff800007ff0000000001c000","0000000000ffffc00007ff0000001801e000","00000000007fffc00007ff00000000401000","00000000007fff800007ff000000000e0000","00000000003fff000007ff100000003c4000","00000000001fff000007fe300000007fc000","00000000000fff000007fc20000000ffe000","00000000000ffe000003fc60000007fff000","00000000000ff8000003fc20000007fff800","00000000000ff8000003f800000003fff800","00000000001ff0000001f000000003fff800","00000000001fe0000001e000000003c3f800","00000000001f80000000000000000001f000","00000000001f80000000000000000000f000","00000000001e000000000000000000000002","00000000003e000000000000000000002008","00000000003c000000000000000000000010","00000000003c000000000000000000000000","000000000038000000000000000000000000","000000000030000000000000000000000000","00000000000c000000000000000000000000"],"c":{"FJ":[178.0,-17.8,"Fiji"],"TZ":[35.0,-6.1,"Tanzania"],"EH":[-12.6,24.0,"Western Sahara"],"CA":[-101.9,60.3,"Canada"],"US":[-97.5,39.5,"United States of America"],"KZ":[68.7,49.1,"Kazakhstan"],"UZ":[64.0,41.7,"Uzbekistan"],"PG":[143.9,-5.7,"Papua New Guinea"],"ID":[101.9,-1.0,"Indonesia"],"AR":[-64.2,-33.5,"Argentina"],"CL":[-72.3,-38.2,"Chile"],"CD":[23.5,-1.9,"Democratic Republic of the Congo"],"SO":[45.2,3.6,"Somalia"],"KE":[37.9,0.5,"Kenya"],"SD":[29.3,16.3,"Sudan"],"TD":[18.6,15.1,"Chad"],"HT":[-72.2,19.3,"Haiti"],"DO":[-70.7,19.1,"Dominican Republic"],"RU":[44.7,58.2,"Russia"],"BS":[-77.1,26.4,"The Bahamas"],"FK":[-58.7,-51.6,"Falkland Islands"],"NO":[9.7,61.4,"Norway"],"GL":[-39.3,74.3,"Greenland"],"TF":[69.1,-49.3,"French Southern and Antarctic Lands"],"TL":[125.9,-8.8,"East Timor"],"ZA":[23.7,-29.7,"South Africa"],"LS":[28.2,-29.5,"Lesotho"],"MX":[-102.3,23.9,"Mexico"],"UY":[-56.0,-33.0,"Uruguay"],"BR":[-49.6,-12.1,"Brazil"],"BO":[-64.6,-16.7,"Bolivia"],"PE":[-72.9,-13.0,"Peru"],"CO":[-73.2,3.4,"Colombia"],"PA":[-80.4,8.7,"Panama"],"CR":[-84.1,10.1,"Costa Rica"],"NI":[-85.1,12.7,"Nicaragua"],"HN":[-86.9,14.8,"Honduras"],"SV":[-88.9,13.7,"El Salvador"],"GT":[-90.5,15.0,"Guatemala"],"BZ":[-88.7,17.2,"Belize"],"VE":[-64.6,7.2,"Venezuela"],"GY":[-58.9,5.1,"Guyana"],"SR":[-55.9,4.1,"Suriname"],"FR":[2.6,46.7,"France"],"EC":[-78.2,-1.3,"Ecuador"],"PR":[-66.5,18.2,"Puerto Rico"],"JM":[-77.3,18.1,"Jamaica"],"CU":[-78.0,21.3,"Cuba"],"ZW":[29.9,-18.9,"Zimbabwe"],"BW":[24.2,-22.1,"Botswana"],"NA":[17.1,-20.6,"Namibia"],"SN":[-14.8,15.1,"Senegal"],"ML":[-2.0,18.7,"Mali"],"MR":[-9.7,19.6,"Mauritania"],"BJ":[2.4,10.3,"Benin"],"NE":[9.5,17.4,"Niger"],"NG":[7.5,9.4,"Nigeria"],"CM":[12.5,4.6,"Cameroon"],"TG":[1.1,8.8,"Togo"],"GH":[-1.0,7.7,"Ghana"],"CI":[-5.6,7.5,"Ivory Coast"],"GN":[-10.0,10.6,"Guinea"],"GW":[-14.5,12.2,"Guinea-Bissau"],"LR":[-9.5,6.4,"Liberia"],"SL":[-11.8,8.6,"Sierra Leone"],"BF":[-1.4,12.7,"Burkina Faso"],"CF":[20.9,7.0,"Central African Republic"],"CG":[15.9,0.1,"Republic of the Congo"],"GA":[11.8,-0.4,"Gabon"],"GQ":[9.0,2.3,"Equatorial Guinea"],"ZM":[26.4,-14.7,"Zambia"],"MW":[33.6,-13.4,"Malawi"],"MZ":[37.8,-13.9,"Mozambique"],"SZ":[31.5,-26.5,"Eswatini"],"AO":[18.0,-12.2,"Angola"],"BI":[29.9,-3.3,"Burundi"],"IL":[34.8,30.9,"Israel"],"LB":[36.0,34.1,"Lebanon"],"MG":[46.7,-18.6,"Madagascar"],"PS":[35.3,32.0,"Palestine"],"GM":[-15.0,13.6,"The Gambia"],"TN":[9.0,33.7,"Tunisia"],"DZ":[2.8,27.4,"Algeria"],"JO":[36.4,30.8,"Jordan"],"AE":[54.5,23.5,"United Arab Emirates"],"QA":[51.1,25.2,"Qatar"],"KW":[47.3,29.4,"Kuwait"],"IQ":[43.3,33.1,"Iraq"],"OM":[57.3,22.1,"Oman"],"VU":[166.9,-15.4,"Vanuatu"],"KH":[104.5,12.6,"Cambodia"],"TH":[101.1,15.5,"Thailand"],"LA":[102.5,19.4,"Laos"],"MM":[95.8,21.6,"Myanmar"],"VN":[105.4,21.7,"Vietnam"],"KP":[126.4,39.9,"North Korea"],"KR":[128.1,36.4,"South Korea"],"MN":[104.2,46.0,"Mongolia"],"IN":[79.4,22.7,"India"],"BD":[89.7,24.2,"Bangladesh"],"BT":[90.0,27.5,"Bhutan"],"NP":[83.6,28.3,"Nepal"],"PK":[68.5,29.3,"Pakistan"],"AF":[66.5,34.2,"Afghanistan"],"TJ":[72.6,38.2,"Tajikistan"],"KG":[74.5,41.7,"Kyrgyzstan"],"TM":[58.7,39.9,"Turkmenistan"],"IR":[54.9,32.2,"Iran"],"SY":[38.3,35.0,"Syria"],"AM":[44.8,40.5,"Armenia"],"SE":[19.0,65.9,"Sweden"],"BY":[28.4,53.8,"Belarus"],"UA":[32.1,49.7,"Ukraine"],"PL":[19.5,52.0,"Poland"],"AT":[14.1,47.5,"Austria"],"HU":[19.4,47.1,"Hungary"],"MD":[28.5,47.4,"Moldova"],"RO":[25.0,45.7,"Romania"],"LT":[24.1,55.1,"Lithuania"],"LV":[25.5,57.1,"Latvia"],"EE":[25.9,58.7,"Estonia"],"DE":[9.7,51.0,"Germany"],"BG":[25.2,42.5,"Bulgaria"],"GR":[21.7,39.5,"Greece"],"TR":[34.5,39.3,"Turkey"],"AL":[20.1,40.7,"Albania"],"HR":[16.4,45.8,"Croatia"],"CH":[7.5,46.7,"Switzerland"],"LU":[6.1,49.7,"Luxembourg"],"BE":[4.8,50.8,"Belgium"],"NL":[5.6,52.4,"Netherlands"],"PT":[-8.3,39.6,"Portugal"],"ES":[-3.5,40.1,"Spain"],"IE":[-7.8,53.1,"Ireland"],"NC":[165.1,-21.1,"New Caledonia"],"SB":[159.2,-8.0,"Solomon Islands"],"NZ":[172.8,-39.8,"New Zealand"],"AU":[134.0,-24.1,"Australia"],"LK":[80.7,7.6,"Sri Lanka"],"CN":[106.3,32.5,"People's Republic of China"],"TW":[120.9,23.7,"Taiwan"],"IT":[11.1,44.7,"Italy"],"DK":[9.0,56.0,"Denmark"],"GB":[-2.1,54.4,"United Kingdom"],"IS":[-18.7,64.8,"Iceland"],"AZ":[47.2,40.4,"Azerbaijan"],"GE":[43.7,41.9,"Georgia"],"PH":[122.5,11.2,"Philippines"],"MY":[113.8,2.5,"Malaysia"],"BN":[114.6,4.4,"Brunei"],"SI":[14.9,46.1,"Slovenia"],"FI":[27.3,63.3,"Finland"],"SK":[19.0,48.7,"Slovakia"],"CZ":[15.4,49.9,"Czech Republic"],"ER":[38.3,15.8,"Eritrea"],"JP":[138.4,36.1,"Japan"],"PY":[-60.1,-21.7,"Paraguay"],"YE":[45.9,15.3,"Yemen"],"SA":[44.7,23.8,"Saudi Arabia"],"AQ":[35.9,-79.8,"Antarctica"],"CY":[33.1,34.9,"Cyprus"],"MA":[-7.2,31.7,"Morocco"],"EG":[29.4,26.2,"Egypt"],"LY":[18.0,26.6,"Libya"],"ET":[39.1,8.0,"Ethiopia"],"DJ":[42.5,12.0,"Djibouti"],"UG":[32.9,2.0,"Uganda"],"RW":[30.1,-1.9,"Rwanda"],"BA":[18.1,44.1,"Bosnia and Herzegovina"],"MK":[21.6,41.6,"North Macedonia"],"RS":[20.8,44.2,"Serbia"],"ME":[19.1,42.8,"Montenegro"],"XK":[20.9,42.6,"Kosovo"],"TT":[-60.9,11.0,"Trinidad and Tobago"],"SS":[30.4,7.2,"South Sudan"],"SG":[103.8,1.35,"Singapore"],"HK":[114.2,22.3,"Hong Kong"]}};
const RIDES = [['kart', 'Kart'], ['euc', 'EUC'], ['bike', 'Bike'], ['car', 'Car']];
const DIFFS = [['rookie', 'Rookie'], ['pro', 'Pro'], ['legend', 'Legend']];
const INDUSTRIES = ['Automotive', 'Tech', 'Consulting', 'Recruiting', 'Finance', 'Student', 'Other'];
const $ = s => document.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = ms => { const s = ms / 1000, m = Math.floor(s / 60); return m + ':' + (s - m * 60).toFixed(2).padStart(5, '0'); };
const cname = c => (c && MAP.c[c] && MAP.c[c][2]) || c || '';
const where = r => r.region ? r.region + ', ' + (r.country || '') : cname(r.country);
const owner = !!window.__mfMe;
const live = /^https:\/\//.test(API) && SITEKEY.length > 10;

function boot() {
  const end = $('#rw-end'), start = $('#rw-start');
  if (!live || !end || !start) return;
  if (!owner) {
    const s = document.createElement('script');
    s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'; s.async = true; s.defer = true;
    document.head.appendChild(s);
  }
  // panel on the finish screen, under the stats
  const panel = document.createElement('div'); panel.className = 'bd-sign'; panel.id = 'bd-sign'; panel.hidden = true;
  $('#rw-stats').after(panel);
  // Leaderboard buttons
  const endGo = end.querySelector('.dv-go');
  const b1 = document.createElement('button'); b1.type = 'button'; b1.className = 'bd-open'; b1.textContent = 'Leaderboard';
  endGo.insertBefore(b1, endGo.querySelector('a'));
  const links = start.querySelector('.rw-headlinks');
  const b2 = document.createElement('button'); b2.type = 'button'; b2.className = 'rw-chip bd-open';
  b2.innerHTML = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 4h10v4a5 5 0 0 1-10 0z"/><path d="M7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4M12 13v4M8.5 20h7"/></svg>Leaderboard';
  links && links.prepend(b2);
  // the board overlay
  const ov = document.createElement('section');
  ov.className = 'dv-intro rw-screen bd-board'; ov.id = 'bd-board'; ov.hidden = true;
  ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-labelledby', 'bd-h');
  ov.innerHTML = `<div class="dv-intro-in rw-in bd-in">
    <div class="bd-head"><div><p class="dv-kick">Raceway</p><h1 id="bd-h">Leaderboard</h1></div>
      <button type="button" class="bd-x" aria-label="Close">Close</button></div>
    <div class="bd-filters"><div class="rw-seg bd-rides" role="radiogroup" aria-label="Ride">${RIDES.map(r => `<button type="button" role="radio" data-r="${r[0]}">${r[1]}</button>`).join('')}</div>
      <div class="rw-seg bd-diffs" role="radiogroup" aria-label="Difficulty">${DIFFS.map(d => `<button type="button" role="radio" data-d="${d[0]}">${d[1]}</button>`).join('')}</div></div>
    <div class="bd-grid">
      <div><ol class="bd-top" id="bd-top"></ol></div>
      <div class="bd-side">
        <div class="bd-map" id="bd-map"></div>
        <p class="bd-tot" id="bd-tot"></p>
        <div class="bd-inds" id="bd-inds"></div>
      </div>
    </div>
    <h2 class="bd-h2">Guest book</h2>
    <div class="bd-book" id="bd-book"></div>
  </div>`;
  document.body.appendChild(ov);

  let sel = { ride: 'kart', diff: 'pro' }, back = null, mine = null;
  const setSeg = () => {
    ov.querySelectorAll('.bd-rides button').forEach(b => { const on = b.dataset.r === sel.ride; b.classList.toggle('on', on); b.setAttribute('aria-checked', on); });
    ov.querySelectorAll('.bd-diffs button').forEach(b => { const on = b.dataset.d === sel.diff; b.classList.toggle('on', on); b.setAttribute('aria-checked', on); });
  };
  ov.querySelectorAll('.bd-rides button').forEach(b => b.onclick = () => { sel.ride = b.dataset.r; load(); });
  ov.querySelectorAll('.bd-diffs button').forEach(b => b.onclick = () => { sel.diff = b.dataset.d; load(); });

  function drawMap(countries) {
    const W = MAP.cols, H = MAP.rows.length;
    let dots = '';
    MAP.rows.forEach((hx, j) => {
      const bits = BigInt('0x' + hx).toString(2).padStart(W, '0');
      for (let i = 0; i < W; i++) if (bits[i] === '1') dots += `M${i + .5} ${j + .5}h0`;
    });
    const max = Math.max(1, ...countries.map(c => c.n));
    const pins = countries.filter(c => MAP.c[c.country]).map(c => {
      const [lon, lat] = MAP.c[c.country];
      const x = (lon + 180) / MAP.step, y = (MAP.top - lat) / MAP.step, r = 0.9 + 2.4 * Math.sqrt(c.n / max);
      return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(2)}"><title>${esc(cname(c.country))}: ${c.n}</title></circle>`;
    }).join('');
    $('#bd-map').innerHTML = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Where players are from"><path class="bd-land" d="${dots}"/><g class="bd-pins">${pins}</g></svg>`;
  }
  async function load() {
    setSeg();
    const top = $('#bd-top'); top.innerHTML = '<li class="bd-empty">Loading</li>';
    try {
      const r = await fetch(`${API}/board?ride=${sel.ride}&diff=${sel.diff}`); const d = await r.json();
      top.innerHTML = d.top.length ? d.top.map((t, i) => `<li class="${mine && mine.id === t.id ? 'me' : ''}"><b>${i + 1}</b><span class="bd-nm">${esc(t.name)}</span><span class="bd-wh">${esc(where(t))}${t.industry ? ' · ' + esc(t.industry) : ''}</span><span class="bd-tm">${fmt(t.total_ms)}</span></li>`).join('')
        : '<li class="bd-empty">No times yet on this board. Be the first.</li>';
      drawMap(d.countries || []);
      const t = d.totals || {};
      $('#bd-tot').textContent = t.plays ? `${t.plays} ${t.plays === 1 ? 'race' : 'races'} from ${t.countries} ${t.countries === 1 ? 'country' : 'countries'}` : '';
      const isum = (d.industries || []).reduce((a, b) => a + b.n, 0);
      $('#bd-inds').innerHTML = isum ? d.industries.map(x => `<div><span>${esc(x.industry)}</span><i><i style="width:${Math.round(100 * x.n / isum)}%"></i></i><em>${Math.round(100 * x.n / isum)}%</em></div>`).join('') : '';
      $('#bd-book').innerHTML = (d.book || []).length ? d.book.map(m => `<figure><blockquote>${esc(m.message)}</blockquote><figcaption>${esc(m.name)}${where(m) ? ' · ' + esc(where(m)) : ''}${m.industry ? ' · ' + esc(m.industry) : ''}</figcaption></figure>`).join('')
        : '<p class="bd-empty">No notes yet. Finish a race to sign it.</p>';
    } catch (e) { top.innerHTML = '<li class="bd-empty">The leaderboard is not loading right now. Try again in a minute.</li>'; }
  }
  function open(from, ride, diff) {
    back = from; if (ride) sel.ride = ride; if (diff) sel.diff = diff;
    from.hidden = true; ov.hidden = false; load();
    setTimeout(() => ov.querySelector('.bd-x').focus(), 0);
    document.addEventListener('keydown', onKey, true);
  }
  function close() {
    ov.hidden = true; if (back) back.hidden = false; document.removeEventListener('keydown', onKey, true);
    setTimeout(() => (back === end ? $('#rw-again') : $('#rw-go'))?.focus(), 0);
  }
  function onKey(e) { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); close(); } else e.stopPropagation(); }
  ov.querySelector('.bd-x').onclick = close;
  b1.onclick = () => open(end, last && last.ride, last && last.difficulty);
  b2.onclick = () => open(start);

  // stop game keys while typing in the panel
  panel.addEventListener('keydown', e => e.stopPropagation());

  let last = null;
  function show(html) { panel.innerHTML = html; panel.hidden = false; }
  function signForm(res) {
    const where0 = res.region ? res.region : cname(res.country);
    show(`<p class="bd-line">Your time is <b>#${res.rank}</b> on the ${esc(RIDES.find(r => r[0] === last.ride)[1])} · ${esc(DIFFS.find(d => d[0] === last.difficulty)[1])} leaderboard, saved as <b>${esc(res.name)}</b>${where0 ? ' from ' + esc(where0) : ''}.</p>
      <div class="bd-form">
        <label>Name on the leaderboard<input id="bd-name" maxlength="24" placeholder="${esc(res.name)}" autocomplete="nickname"></label>
        <label>Industry, optional<select id="bd-ind"><option value="">Pick one</option>${INDUSTRIES.map(i => `<option>${i}</option>`).join('')}</select></label>
        <label class="bd-wide">Guest book, optional<textarea id="bd-msg" maxlength="140" rows="2" placeholder="Say hi in 140 characters"></textarea><span class="bd-count" id="bd-count">140</span></label>
      </div>
      <p class="bd-err" id="bd-err" hidden></p>
      <div class="bd-btns"><button type="button" class="primary" id="bd-signb">Sign the leaderboard</button><button type="button" id="bd-anon">Stay anonymous</button></div>`);
    const msg = $('#bd-msg'); msg.oninput = () => { $('#bd-count').textContent = 140 - msg.value.length; };
    $('#bd-anon').onclick = () => show(`<p class="bd-line">Saved as <b>${esc(res.name)}</b>, <b>#${res.rank}</b> on this leaderboard.</p>`);
    $('#bd-signb').onclick = async () => {
      const btn = $('#bd-signb'); btn.disabled = true; $('#bd-err').hidden = true;
      try {
        const r = await fetch(API + '/sign', { method: 'POST', headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ id: res.id, claim: res.claim, name: $('#bd-name').value, industry: $('#bd-ind').value, message: msg.value }) });
        const d = await r.json();
        if (!r.ok) {
          const t = d.error === 'name' ? 'Please pick another name.' : d.error === 'message' ? 'Please reword the note. Links are not allowed.' : 'That took too long. Race again to sign.';
          $('#bd-err').textContent = t; $('#bd-err').hidden = false; btn.disabled = false; return;
        }
        show(`<p class="bd-line">Signed as <b>${esc(d.name)}</b>. Thank you for racing.</p>`);
      } catch (e) { $('#bd-err').textContent = 'Could not reach the leaderboard. Try again.'; $('#bd-err').hidden = false; btn.disabled = false; }
    };
  }

  window.mfBoard = {
    submit(entry) {
      last = entry; mine = null;
      if (owner) { show('<p class="bd-line bd-quiet">Your own races stay off the leaderboard in this browser.</p>'); return; }
      show('<p class="bd-line bd-quiet">Saving your time to the leaderboard.</p><div class="bd-ts" id="bd-ts"></div>');
      let tries = 0;
      const go = () => {
        if (!window.turnstile) { if (++tries < 40) return setTimeout(go, 250); return show('<p class="bd-line bd-quiet">The leaderboard is not available right now.</p>'); }
        window.turnstile.render('#bd-ts', { sitekey: SITEKEY, appearance: 'interaction-only', action: 'raceway',
          callback: async token => {
            try {
              const r = await fetch(API + '/play', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ...entry, token }) });
              const d = await r.json(); if (!r.ok) throw 0;
              mine = d; signForm(d);
            } catch (e) { show('<p class="bd-line bd-quiet">Could not save this time to the leaderboard.</p>'); }
          },
          'error-callback': () => show('<p class="bd-line bd-quiet">Could not save this time to the leaderboard.</p>') });
      };
      go();
    }
  };
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
