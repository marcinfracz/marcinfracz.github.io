var GEO={"cols":225,"rows":83,"lon0":-180,"lat0":76,"step":1.6,"b64":"AAAAAAH8bf4AD///8AAAAAAADgAA//4AA+wAAAAAAAAPgTuVgAP///gAAAAAABgAD///cQBgAAAAAAAADv+cP/AA///wAAAAAAAYB3/////gPwAAAAH8ABAH4c//gH//4AAAAD4AAAe////////+AAAH/////wg5x8AP//AAAAH/8AIc3/////////3/Af///////+T8D/+AAAAD//5P/+///////////fP///////8A8gf8AfwAA/Px//////////////4AH//////+aD4B/AB4AAfz/f/////////////+AH///////giGAHwAAAAP8////////////////oA/+/////4AfAAGAAAAB/n/////////////5fgAB8AP///+AD5gAAAAAAP8f///////////8GOAAABQAP///8Af+AAAAADAHF///////////+AHgAAAgAA////8D/wAAAAAYCw////////////AA8AAAAAAD////8//wAAAANgR////////////4AHAAAAAAAP////n//AAAABuf/////////////8AwAAAAAAA///////oAAAAB3/////////////+gEAAAAAAAF/////+DAAAAAH//////////////2AAAAAAAAAP/////48AAAAB//////////////+gAAAAAAAAB//////4AAAAAD///7+P////////kAAAAAAAAAP/////0AAAAAAf5/yfj////////4gAAAAAAAAB/////wAAAAAB/pn8A8f///////+OAAAAAAAAAP/////AAAAAAP4GPjHz///////+BAAAAAAAAAB/////AAAAAAB+CJ3/+P//////nAIAAAAAAAAAP////4AAAAAAPgBE//x//////4MBAAAAAAAAAA////+AAAAAAA4eAj//v//////4g4AAAAAAAAAD////wAAAAAAD/wBC////////8E+AAAAAAAAAAH///4AAAAAAA/+AAH////////wOAAAAAAAAAAA///+AAAAAAAP/+OB/////////BAAAAAAAAAAAC//9wAAAAAAD//9//////////wAAAAAAAAAAAAP/wCAAAAAAAf/////3///////AAAAAAAAAAAABf8AQAAAAAAP////n+P//////wAAAAAAAAAAAAF/gAAAAAAAD////+f8v/////8AAAAAAAAAAAAAX4AAAAAAAAf////7/8B/////IAAAAAAAAAAAAAfAHgAAAAAH/////P/4H/9//gAAAAAAAAAAAAAB8MCAAAAAA/////9/+AP+P+QAAAAAAAAAAAAAAPhgDAAAAAH/////n/wB/A/2AAAAAAAAAAAAAAAf4AAAAAAA/////+f4APwD+AIAAAAAAAAAAAAAAXAAAAAAAH/////z8AB8An4DAAAAAAAAAAAAAAAfAAAAAAA//////eAAHgA/gIAAAAAAAAAAAAAAAYAAAAAAH/////9AAA8AF8AAAAAAAAAAAAAAAABA8AAAAAf/////xAADAAnACAAAAAAAAAAAAAAAEP+AAAAB//////4AAYAAQEgAAAAAAAAAAAAAAAX/8AAAAP//////AAAgAgAHAAAAAAAAAAAAAAAAf/gAAAAf/////wAAAACAIQAAAAAAAAAAAAAAAD//wAAABgP///+AAAADYDgAAAAAAAAAAAAAAAAf//AAAAAAP///gAAAANA4AAAAAAAAAAAAAAAAH//4AAAAAD///4AAAAA0fAgAAAAAAAAAAAAAAB///AAAAAAf//8AAAAADD6EAAAAAAAAAAAAAAAP///AAAAAD///gAAAAAceYEAAAAAAAAAAAAAAB////gAAAAP//4AAAAABxzO/ggAAAAAAAAAAAAP///+AAAAA//+AAAAAAGAQA/EAAAAAAAAAAAAB////8AAAAH//wAAAAAAIAAT8IAAAAAAAAAAAAH////gAAAAf/+AAAAAAAcAAcgAAAAAAAAAAAAA////4AAAAD//wAAAAAAACQACBgAAAAAAAAAAAD///+AAAAAf//AAAAAAAAAAEAAAAAAAAAAAAAAP///wAAAAD//4IAAAAAAAB4gAAAAAAAAAAAAAB///8AAAAA///DAAAAAAABeEAAAAAAAAAAAAAAH///gAAAAH//44AAAAAAAf4wAAAAAAAAAAAAAAP//8AAAAA//8OAAAAAAAH//AAAQAAAAAAAAAAA///gAAAAH//BwAAAAAAB//4AAAAAAAAAAAAAAH//4AAAAAf/wOAAAAAAB///wBAAAAAAAAAAAAA//+AAAAAD//BgAAAAAAf//+AAAAAAAAAAAAAAP//AAAAAAP/4MAAAAAAH///4AAAAAAAAAAAAAB//gAAAAAB/8AAAAAAAAf///gAAAAAAAAAAAAAP/8AAAAAAP/gAAAAAAAD///8AAAAAAAAAAAAAB//gAAAAAA/8AAAAAAAAf///gAAAAAAAAAAAAAP/4AAAAAAH/AAAAAAAAD///8AAAAAAAAAAAAAB/+AAAAAAAfwAAAAAAAAP8//gAAAAAAAAAAAAAP/gAAAAAAD4AAAAAAAAD8Bf4AAAAAAAAAAAAAD/wAAAAAAAAAAAAAAAAAAAD/AAAAAAAAAAAAAAf+AAAAAAAAAAAAAAAAAAAAPwABAAAAAAAAAAAD/gAAAAAAAAAAAAAAAAAAAA4AAGAAAAAAAAAAA/wAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAH4AAAAAAAAAAAAAAAAAAAAAMAAQAAAAAAAAAAAfAAAAAAAAAAAAAAAAAAAAAAgAGAAAAAAAAAAAH4AAAAAAAAAAAAAAAAAAAAAAADgAAAAAAAAAAB8AAAAAAAAAAAAAAAAAAAAAAAAYAAAAAAAAAAAPwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB8AAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA0AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA==","on":5868};
(function(){
'use strict';
var ME=document.currentScript;var ROOT=new URL('../../',ME&&ME.src||location.href).href,WORK=ROOT+'work/';
var $=function(s,r){return (r||document).querySelector(s)};
var NS='http://www.w3.org/2000/svg';
function S(tag,a,p,txt){var n=document.createElementNS(NS,tag);if(a)for(var k in a)n.setAttribute(k,a[k]);if(txt!=null)n.textContent=txt;if(p)p.appendChild(n);return n}
function H(tag,a,p,html){var n=document.createElement(tag);if(a)for(var k in a){if(k==='class')n.className=a[k];else n.setAttribute(k,a[k])}if(html!=null)n.innerHTML=html;if(p)p.appendChild(n);return n}
function rng(seed){var s=seed%2147483647;if(s<=0)s+=2147483646;return function(){return (s=s*16807%2147483647)/2147483647}}
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
var phone=function(){return innerWidth<768};
var root=document.documentElement;
/* Dec 19: China talk pictures and clips come in a light and a dark take; img[data-dk] holds the path without -dark/.webp
   and swaps when the shared light/dark choice changes. */
function isDark(){return root.getAttribute('data-theme')==='dark'}
function dkSrc(b){return b+(isDark()?'-dark':'')+'.webp'}
var dkHooks=[];
try{new MutationObserver(function(){[].forEach.call(document.querySelectorAll('img[data-dk]'),function(i){var n=dkSrc(i.getAttribute('data-dk'));if(i.getAttribute('src')!==n)i.src=n});dkHooks.forEach(function(f){try{f()}catch(e){}})}).observe(root,{attributes:true,attributeFilter:['data-theme']})}catch(e){}
function grow(el,attr,to,delay){if(reduce){el.setAttribute(attr,to);return}el.style.transition=attr+' .55s '+(delay||0)+'ms cubic-bezier(.2,.7,.2,1)';requestAnimationFrame(function(){requestAnimationFrame(function(){el.setAttribute(attr,to)})})}
function seg(labels,cur,on){var w=H('div',{class:'seg',role:'group'});labels.forEach(function(l,i){var b=H('button',{type:'button','aria-pressed':String(i===cur)},w,l);b.onclick=function(){[].forEach.call(w.children,function(x){x.setAttribute('aria-pressed',String(x===b))});on(i)}});return w}
function chips(labels,cur,on){var w=H('div',{class:'chips',role:'group'});labels.forEach(function(l,i){var b=H('button',{type:'button','aria-pressed':String(i===cur)},w,l);b.onclick=function(){[].forEach.call(w.children,function(x){x.setAttribute('aria-pressed',String(x===b))});on(i)}});return w}
function range(label,min,max,step,val,fmt,on){var w=H('label',{class:'rng'});H('span',null,w,label);var i=H('input',{type:'range',min:min,max:max,step:step,value:val},w);var o=H('output',null,w,fmt(val));i.oninput=function(){o.textContent=fmt(+i.value);on(+i.value)};return w}
function sw(label,checked,on){var w=H('label',{class:'sw'});var i=H('input',{type:'checkbox'},w);i.checked=checked;H('span',null,w,label);i.onchange=function(){on(i.checked)};return w}
var timers=[];function later(fn,ms){var t=setTimeout(fn,ms);timers.push(t);return t}
function every(fn,ms){var t=setInterval(fn,ms);timers.push(t);return t}
function clearTimers(){timers.forEach(function(t){clearTimeout(t);clearInterval(t)});timers=[]}
/* viewBox width: narrower on phones so labels stay readable */
function VW(){return phone()?520:820}

/* ======================= EXHIBITS ======================= */

/* Portfolio Made Visible: plan explorer + how it spread */
function exPMV(body,setNote){
  var view=0,mk=0,yr=0,gaps=true;
  var MK=['Mexico','South America','Middle East','South Korea','Australia & NZ'];
  var VEH=['Vehicle A · Compact sedan','Vehicle B · Small EV crossover','Vehicle C · Compact SUV','Vehicle D · Mid SUV','Vehicle E · Luxury SUV','Vehicle F · Mid sedan'];
  var PK=[['Basics','var(--data-3)'],['Connected','var(--data-2)'],['Connected + ADAS','var(--data)']];
  var top=H('div',{class:'ctrl-row'},body);
  top.appendChild(seg(['Plan explorer','Ship log','How it spread'],0,function(i){view=i;draw()}));
  var ctl=H('div',{class:'ctrl-row',style:'margin-top:10px'},body);
  var area=H('div',{style:'margin-top:10px'},body);
  function plan(){var r=rng(97+mk*31+yr*7),rows=[];VEH.forEach(function(v){if(r()<.22&&rows.length>2)return;var q=Math.floor(r()*3.2),p=Math.min(2,Math.floor(r()*3)),g=r()<.22;rows.push({v:v,q:q,p:p,g:g,st:g?'Gap':(r()<.25?'At risk':'Ready')})});if(!rows.some(function(o){return o.g}))rows[rows.length-1].g=true,rows[rows.length-1].st='Gap';return rows}
  function drawPlan(){
    ctl.innerHTML='';ctl.appendChild(chips(MK,mk,function(i){mk=i;drawPlan()}));
    ctl.appendChild(seg(['MY2026','MY2027','MY2028'],yr,function(i){yr=i;drawPlan()}));
    ctl.appendChild(sw('Flag gaps',gaps,function(v){gaps=v;drawPlan()}));
    area.innerHTML='';var rows=plan(),W=VW(),ph=phone();
    var L=ph?0:250,R=ph?120:130,rowH=ph?62:38,Hh=34+rows.length*rowH+30,qW=(W-L-R)/4;
    var svg=S('svg',{class:'viz',viewBox:'0 0 '+W+' '+Hh,role:'img','aria-label':'Launch plan for '+MK[mk]},area);
    ['Q1','Q2','Q3','Q4'].forEach(function(q,i){S('text',{x:L+qW*i+8,y:20,class:'ts'},svg,q);S('line',{x1:L+qW*i,x2:L+qW*i,y1:28,y2:Hh-28,class:'grid'},svg)});
    S('text',{x:W-R+10,y:20,class:'ts'},svg,'Readiness');
    rows.forEach(function(o,i){var y=32+i*rowH,by=ph?y+26:y+8,bh=ph?28:rowH-16;
      S('text',{x:0,y:ph?y+16:y+rowH/2+4,class:'t'},svg,o.v);
      var x=L+qW*o.q+3,w=W-R-x-8;
      if(o.g&&gaps){S('rect',{x:x,y:by,width:w,height:bh,rx:6,class:'gap-bar'},svg);S('text',{x:x+10,y:by+bh/2+4,class:'ts',style:'fill:var(--gap)'},svg,ph?'No plan':'No connected plan')}
      else{var b=S('rect',{x:x,y:by,width:0,height:bh,rx:6,fill:PK[o.p][1]},svg);S('text',{x:x+10,y:by+bh/2+4,class:'ts',style:'fill:'+(o.p===0?'var(--ink)':'#fff')},svg,PK[o.p][0]);grow(b,'width',w,i*60)}
      var st=o.g&&!gaps?'Ready':o.st,col=st==='Gap'?'var(--gap)':st==='At risk'?'var(--accent-ink)':'var(--ok)';
      S('circle',{cx:W-R+14,cy:by+bh/2,r:5,fill:col},svg);S('text',{x:W-R+26,y:by+bh/2+5,class:'t',style:'fill:'+col},svg,st);
    });
    var lx=0;PK.forEach(function(p){S('rect',{x:lx,y:Hh-14,width:12,height:12,rx:3,fill:p[1]},svg);S('text',{x:lx+18,y:Hh-4,class:'ts'},svg,p[0]);lx+=p[0].length*(ph?8:7)+40});
    var n=rows.length,g=rows.filter(function(r){return r.g}).length,ready=rows.filter(function(r){return !r.g&&r.st==='Ready'}).length;
    H('div',{class:'read'},area,'<span><b>'+n+'</b>launches</span><span><b class="good">'+ready+'</b>ready</span><span><b class="'+(gaps&&g?'bad':'')+'">'+(gaps?g:'–')+'</b>gaps flagged</span><span><b>&lt;1s</b>to answer</span>');
    setNote('Vehicles, packages and readiness are invented. The real tool ran on the export plan of record, behind GM sign-in.');
  }
  function drawSpread(){
    ctl.innerHTML='';var rp=H('button',{type:'button',class:'btn ghost sm'},ctl,'Replay');
    area.innerHTML='';var W=VW(),ph=phone(),Hh=ph?470:390,cx=ph?W/2:W/2+90,cy=ph?Hh-200:Hh/2+6,sx=ph?1.0:1.45,sy=ph?.82:.78;
    var svg=S('svg',{class:'viz',viewBox:'0 0 '+W+' '+Hh,role:'img','aria-label':'Adoption spread by word of mouth from analysts to directors and VPs'},area);
    var rings=[['Analysts',72,16,'var(--data-2)'],['Managers',122,12,'var(--data)'],['Directors',168,8,'var(--accent)'],['VPs',208,4,'var(--accent-ink)']];
    rings.forEach(function(r){S('ellipse',{cx:cx,cy:cy,rx:r[1]*sx,ry:r[1]*sy,fill:'none',class:'grid','stroke-dasharray':'2 5'},svg)});
    var gE=S('g',null,svg),gN=S('g',null,svg),r0=rng(5),prev=[[cx,cy]],all=[];
    rings.forEach(function(r,ri){var cur=[];for(var k=0;k<r[2];k++){var a=(k/r[2])*Math.PI*2+r0()*.5+ri*.4,x=cx+Math.cos(a)*r[1]*sx,y=cy+Math.sin(a)*r[1]*sy;var from=prev[Math.floor(r0()*prev.length)];all.push({x:x,y:y,f:from,c:r[3],ri:ri,k:k});cur.push([x,y])}prev=cur});
    S('circle',{cx:cx,cy:cy,r:28,fill:'var(--ink)'},svg);S('text',{x:cx,y:cy+5,'text-anchor':'middle',class:'tb',style:'fill:var(--surface)'},svg,'PMV');
    var lab=[['Analysts','shared charts and links'],['Managers','opened the links'],['Directors','came back on their own'],['VPs','asked for views by market']];
    lab.forEach(function(l,i){var y=22+i*24;S('circle',{cx:7,cy:y-4,r:6,fill:rings[i][3]},svg);S('text',{x:20,y:y,class:'tb'},svg,l[0]);S('text',{x:ph?104:100,y:y,class:'ts'},svg,l[1])});
    function play(){clearTimers();gE.innerHTML='';gN.innerHTML='';all.forEach(function(p){later(function(){var ln=S('line',{x1:p.f[0],y1:p.f[1],x2:p.x,y2:p.y,stroke:p.c,'stroke-width':1.3,opacity:.5},gE);var c=S('circle',{cx:p.x,cy:p.y,r:0,fill:p.c},gN);grow(c,'r',p.ri===3?7.5:p.ri===2?6:4.5,0)},reduce?0:p.ri*650+p.k*45)})}
    rp.onclick=play;play();
    H('div',{class:'read'},area,'<span><b>11</b>AI-built apps</span><span><b>40+</b>monthly users</span><span><b>0</b>launch emails</span>');
    setNote('The shape of the spread, not a user map: analysts sent charts and links upward, and leaders up to VP level started visiting on their own.');
  }
  function drawShip(){
    ctl.innerHTML='';var add=H('button',{type:'button',class:'btn ghost sm'},ctl,'Ship a change');
    area.innerHTML='';var G=['Test','Commit','Deploy','Verify live'];
    var LOG=['Flag gaps by default','Add MY2028 packages for Korea','Faster market switching','One-click export deck','Readiness legend on every view','Fix quarter labels on phones'],n=0;
    var list=H('ol',{class:'tlist',style:'grid-template-columns:1fr'},area);
    function row(txt,anim){var li=H('li',{style:'grid-template-columns:28px 1fr auto;align-items:center;padding:10px 0'},null,'<span class="no">'+String(++n).padStart(2,'0')+'</span><b style="font-size:14px">'+txt+'</b><span class="gates" style="display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end"></span>');list.insertBefore(li,list.firstChild);
      var g=li.querySelector('.gates');G.forEach(function(x,k){var c=H('span',{style:'display:inline-flex;align-items:center;gap:5px;padding:4px 9px;border-radius:999px;font:700 11.5px/1 var(--font);background:var(--surface-2);color:var(--ink-3);box-shadow:inset 0 0 0 1px var(--line);transition:all .25s'},g,(phone()?'':'')+x);
        function on(){c.style.background='color-mix(in srgb,var(--ok) 14%,transparent)';c.style.color='var(--ok)';c.style.boxShadow='inset 0 0 0 1px color-mix(in srgb,var(--ok) 40%,transparent)';c.textContent='✓ '+x}
        if(anim&&!reduce)later(on,300+k*450);else on()})}
    LOG.slice(1).reverse().forEach(function(t){row(t,false)});row(LOG[0],true);
    var pool=['Market-year deep links','Gap report for directors','Dark mode','Model-year compare'],pi=0;
    add.onclick=function(){row(pool[pi%pool.length],true);pi++};
    H('div',{class:'read'},area,'<span><b>4</b>gates on every release</span><span><b class="good">0</b>skipped</span>');
    setNote('Change names are invented. The gate is real: nothing reached users without passing test, commit, deploy and a live check.');
  }
  function draw(){clearTimers();[drawPlan,drawShip,drawSpread][view]()}
  draw();
}

/* OnStar export: map + launch track + service tiers */
function exExport(body,setNote){
  var view=0,sel=0;
  var REG=[['Mexico',-99.1,19.4],['South America',-46.6,-23.5],['Middle East & Africa',55.3,25.2],['Israel',34.8,32.1],['Central Asia',76.9,43.2],['Asia Pacific',100.5,13.7],['Korea',127,37.5],['Australia & NZ',151.2,-33.9]];
  var STG=['Capability','Service catalog','Price & package','Carrier & data','Launch'];
  var DONE=[5,3,4,4,2,3,5,3];
  var top=H('div',{class:'ctrl-row'},body);top.appendChild(seg(['Launch map','Launch funnel','Who pays?','Service tiers'],0,function(i){view=i;draw()}));
  var area=H('div',{style:'margin-top:12px'},body);
  var bitf=null;function bits(){if(bitf)return bitf;var s=atob(GEO.b64),a=new Uint8Array(s.length);for(var i=0;i<s.length;i++)a[i]=s.charCodeAt(i);bitf=function(r,c){var j=r*GEO.cols+c;return (a[j>>3]>>(7-(j&7)))&1};return bitf}
  function drawMap(){
    area.innerHTML='';var ph=phone();
    var lon0=-125,lon1=165,lat0=62,lat1=-46,W=820,Hh=Math.round(W*(lat0-lat1)/(lon1-lon0)*1.05);
    function P(lo,la){return [(lo-lon0)/(lon1-lon0)*W,(lat0-la)/(lat0-lat1)*Hh]}
    var svg=S('svg',{class:'viz',viewBox:'0 0 '+W+' '+Hh,role:'img','aria-label':'Export map: built in China, launched in eight regions, planned in Detroit'},area);
    var b=bits(),d='',rr=1.35;
    for(var r=0;r<GEO.rows;r++)for(var c=0;c<GEO.cols;c++){var lo=GEO.lon0+c*GEO.step+.8,la=GEO.lat0-r*GEO.step-.8;if(lo<lon0||lo>lon1||la>lat0||la<lat1)continue;if(!b(r,c))continue;var p=P(lo,la);d+='M'+(p[0]-rr).toFixed(1)+' '+p[1].toFixed(1)+'a'+rr+' '+rr+' 0 1 0 '+(2*rr)+' 0a'+rr+' '+rr+' 0 1 0 '+(-2*rr)+' 0'}
    S('path',{d:d,fill:'var(--ink-3)',opacity:.3},svg);
    var sh=P(121.5,31.2),dt=P(-83,42.3);
    S('path',{d:'M'+dt[0]+' '+dt[1]+' Q '+((dt[0]+sh[0])/2)+' '+(Math.min(dt[1],sh[1])-110)+' '+sh[0]+' '+sh[1],fill:'none',stroke:'var(--ink-3)','stroke-width':1.4,'stroke-dasharray':'3 5',opacity:.8},svg);
    var arcs=REG.map(function(g){var p=P(g[1],g[2]),mx=(sh[0]+p[0])/2,my=(sh[1]+p[1])/2-Math.max(30,Math.abs(sh[0]-p[0])*.22);var a=S('path',{d:'M'+sh[0]+' '+sh[1]+' Q '+mx+' '+my+' '+p[0]+' '+p[1],fill:'none',stroke:'var(--data)','stroke-width':1.6,opacity:.5},svg);return {a:a,p:p}});
    var mk=REG.map(function(g,i){var p=arcs[i].p,gg=S('g',{style:'cursor:pointer'},svg);var c=S('circle',{cx:p[0],cy:p[1],r:6,fill:'var(--data)',stroke:'var(--surface)','stroke-width':2},gg);gg.onclick=function(){pick(i)};return c});
    var fs=ph?'font-size:30px':'';
    function pin(p,txt,anchor,dy){S('circle',{cx:p[0],cy:p[1],r:8,fill:'var(--accent)',stroke:'var(--surface)','stroke-width':2.5},svg);S('text',{x:p[0]+(anchor==='end'?-12:12),y:p[1]+(dy||4),'text-anchor':anchor||'start',class:'tb',style:fs},svg,txt)}
    pin(sh,'Built in China',ph?'end':'start',ph?-16:-12);pin(dt,'Planned in Detroit','start',-14);
    var lbl=S('text',{class:'tb','text-anchor':'middle',style:fs},svg);
    var ch=chips(REG.map(function(r){return r[0]}),sel,function(i){pick(i)});ch.style.marginTop='12px';area.appendChild(ch);
    var tr=H('div',{style:'margin-top:16px'},area);
    function pick(i){sel=i;[].forEach.call(ch.children,function(x,k){x.setAttribute('aria-pressed',String(k===i))});
      arcs.forEach(function(o,k){o.a.setAttribute('opacity',k===i?1:.22);o.a.setAttribute('stroke-width',k===i?2.8:1.4);o.a.setAttribute('stroke',k===i?'var(--accent)':'var(--data)')});
      mk.forEach(function(m,k){m.setAttribute('r',k===i?8:5.5);m.setAttribute('fill',k===i?'var(--accent)':'var(--data)')});
      var p=arcs[i].p,lx=Math.min(Math.max(p[0],90),W-90);lbl.setAttribute('x',lx);lbl.setAttribute('y',p[1]+(p[1]>Hh-40?-16:26));lbl.textContent=REG[i][0];
      tr.innerHTML='';var W2=VW(),s2=S('svg',{class:'viz',viewBox:'0 0 '+W2+' '+(phone()?84:70),role:'img','aria-label':'Launch track for '+REG[i][0]},tr),st=(W2-40)/(STG.length-1),dn=DONE[i];
      S('line',{x1:20,x2:W2-20,y1:16,y2:16,class:'grid','stroke-width':2},s2);S('line',{x1:20,x2:20+st*(dn-1),y1:16,y2:16,stroke:'var(--accent)','stroke-width':3},s2);
      STG.forEach(function(s,k){var x=20+st*k,a=k===0?'start':k===STG.length-1?'end':'middle',dx=k===0?-12:k===STG.length-1?12:0;S('circle',{cx:x,cy:16,r:8,fill:k<dn?'var(--accent)':'var(--surface)',stroke:k<dn?'var(--accent)':'var(--ink-3)','stroke-width':2},s2);
        var words=phone()?(s.indexOf(' ')>0?[s.slice(0,s.lastIndexOf(' ')),s.slice(s.lastIndexOf(' ')+1)]:[s]):[s];words.forEach(function(wd,j){S('text',{x:x+dx,y:46+j*16,'text-anchor':a,class:k<dn?'t':'ts'},s2,wd)})});
    }
    pick(sel);
    setNote('The eight regions are the ones I owned. Stage progress and routes are illustrative.');
  }
  function drawTiers(){
    area.innerHTML='';var ph=phone();var SV=['Emergency and crash response','Remote commands in the app','In-vehicle Wi-Fi hotspot','Connected navigation','Over-the-air updates','Driver assist (L2 to L2++)'];
    var TI=ph?['Basics','Connected','+ ADAS']:['Basics','Connected','Connected + ADAS'],IN=[[1,1,1],[0,1,1],[0,1,1],[0,1,1],[0,1,1],[0,0,1]];
    var W=VW(),L=ph?250:300,rowH=ph?48:40,Hh=50+SV.length*rowH,cw=(W-L)/3;var svg=S('svg',{class:'viz',viewBox:'0 0 '+W+' '+Hh,role:'img','aria-label':'Service tiers by package'},area);
    TI.forEach(function(t,j){S('text',{x:L+cw*j+cw/2,y:22,'text-anchor':'middle',class:'tb'},svg,t)});
    SV.forEach(function(s,i){var y=40+i*rowH;S('line',{x1:0,x2:W,y1:y+rowH,y2:y+rowH,class:'grid'},svg);
      var parts=ph&&s.length>24?[s.slice(0,s.lastIndexOf(' ',24)),s.slice(s.lastIndexOf(' ',24)+1)]:[s];parts.forEach(function(p,k){S('text',{x:0,y:y+rowH/2+5+(parts.length>1?(k?9:-9):0),class:'t'},svg,p)});
      TI.forEach(function(t,j){var x=L+cw*j+cw/2,c;if(IN[i][j]){c=S('circle',{cx:x,cy:y+rowH/2,r:0,fill:j===2?'var(--data)':j===1?'var(--data-2)':'var(--ink-3)'},svg);grow(c,'r',8,(i*3+j)*35)}else S('circle',{cx:x,cy:y+rowH/2,r:6,fill:'none',stroke:'var(--line)','stroke-width':2},svg)})});
    setNote('How a tiered catalog lets each region pick a package. Service names are generic; the real catalog and its prices stay with GM.');
  }
  function drawFunnel(){
    area.innerHTML='';var reg=sel;
    var ch=chips(REG.map(function(r){return r[0]}),reg,function(i){reg=i;sel=i;paint()});area.appendChild(ch);
    var box=H('div',{style:'margin-top:14px'},area);
    function paint(){box.innerHTML='';var ph=phone(),W=VW(),r=rng(11+reg*17),v=[100],k;for(k=1;k<STG.length;k++)v.push(Math.max(8,Math.round(v[k-1]*(.62+r()*.3))));
      var Hh=ph?300:280,B=ph?58:46,tp=26,n=STG.length,cw=W/n,bw=cw*(ph?.62:.56);
      var svg=S('svg',{class:'viz',viewBox:'0 0 '+W+' '+Hh,role:'img','aria-label':'Share of planned vehicle and market pairs that clear each launch stage in '+REG[reg][0]},box);
      function Y(x){return tp+(Hh-tp-B)*(1-x/100)}
      var d='';v.forEach(function(x,i){var cx=i*cw+cw/2;d+=(i?'L':'M')+(cx-bw/2)+' '+Y(x)+'L'+(cx+bw/2)+' '+Y(x)});for(k=n-1;k>=0;k--){var cx2=k*cw+cw/2;d+='L'+(cx2+bw/2)*(k===n-1?1:1)+' '+Y(0)+'L'+(cx2-bw/2)+' '+Y(0)}
      S('path',{d:d+'z',fill:'var(--data)',opacity:.12},svg);
      var worst=0,wd=0;v.forEach(function(x,i){var cx=i*cw+cw/2,b=S('rect',{x:cx-bw/2,y:Y(0),width:bw,height:0,rx:5,fill:i===n-1?'var(--accent)':'var(--data)',opacity:i===n-1?1:.55+.45*(1-i/n)},svg);
        if(reduce){b.setAttribute('y',Y(x));b.setAttribute('height',Y(0)-Y(x))}else{b.style.transition='y .5s '+(i*80)+'ms,height .5s '+(i*80)+'ms';requestAnimationFrame(function(){requestAnimationFrame(function(){b.setAttribute('y',Y(x));b.setAttribute('height',Y(0)-Y(x))})})}
        S('text',{x:cx,y:Y(x)-8,'text-anchor':'middle',class:'tb'},svg,x+'%');
        var lab=STG[i].split(' ');if(ph&&lab.length>1){S('text',{x:cx,y:Hh-B+22,'text-anchor':'middle',class:'ts'},svg,lab.slice(0,-1).join(' '));S('text',{x:cx,y:Hh-B+40,'text-anchor':'middle',class:'ts'},svg,lab[lab.length-1])}else S('text',{x:cx,y:Hh-B+22,'text-anchor':'middle',class:'ts'},svg,STG[i]);
        if(i){var dr=v[i-1]-x;if(dr>wd){wd=dr;worst=i}S('text',{x:cx-cw/2,y:Y((v[i-1]+x)/2),'text-anchor':'middle',class:'ts',style:'fill:var(--gap)'},svg,'−'+dr)}});
      H('div',{class:'read'},box,'<span><b>'+v[n-1]+'%</b>end to end</span><span><b class="bad">'+STG[worst]+'</b>biggest drop</span><span><b>'+wd+' pts</b>lost there</span>');
    }
    paint();
    setNote('Invented shares: of every vehicle and market pair in the plan, how many clear each stage. The funnel shows where to push first.');
  }
  function drawPays(){
    area.innerHTML='';var tiered=false,take=30,price=15,trial=12,cost=60,count=true;
    var c1=H('div',{class:'ctrl-row'},area);c1.appendChild(seg(['Bundled, one plan','Tiered catalog'],0,function(i){tiered=!!i;paint()}));c1.appendChild(sw('Count the trial cost',true,function(v){count=v;paint()}));
    var c2=H('div',{style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px 22px;margin-top:12px'},area);
    c2.appendChild(range('Paid take rate after trial',5,60,5,take,function(v){return v+'%'},function(v){take=v;paint()}));
    c2.appendChild(range('Monthly price',5,25,1,price,function(v){return '$'+v},function(v){price=v;paint()}));
    c2.appendChild(range('Free trial',0,36,3,trial,function(v){return v+' mo'},function(v){trial=v;paint()}));
    c2.appendChild(range('Service cost per car per year',20,120,10,cost,function(v){return '$'+v},function(v){cost=v;paint()}));
    var box=H('div',{style:'margin-top:14px'},area);
    function paint(){box.innerHTML='';var ph=phone(),W=VW(),Hh=ph?300:240,L=ph?56:48,B=28,tp=12,R=ph?10:14,M=96,cm=cost/12,tk=take/100,rev=[0],cs=[0];
      for(var m=1;m<=M;m++){var r=0,c=0;if(m<=trial){c=count?cm:0}else{r=tk*price;c=tiered?(tk*cm+(1-tk)*.4*cm):tk*cm}rev.push(rev[m-1]+r);cs.push(cs[m-1]+c)}
      var mx=Math.max(rev[M],cs[M],1)*1.08;H('div',{class:'read',style:'margin:0 0 6px;font-size:12.5px'},box,'<span><i style="display:inline-block;width:16px;height:3px;background:var(--data);vertical-align:middle;margin-right:6px"></i>Cumulative revenue</span><span><i style="display:inline-block;width:16px;border-top:3px dashed var(--gap);vertical-align:middle;margin-right:6px"></i>Cumulative service cost</span>');var svg=S('svg',{class:'viz',viewBox:'0 0 '+W+' '+Hh,role:'img','aria-label':'Eight-year services case per vehicle'},box);
      function X(m){return L+(W-L-R)*m/M}function Y(v){return tp+(Hh-tp-B)*(1-v/mx)}
      [0,.5,1].forEach(function(f){S('line',{x1:L,x2:W-R,y1:Y(mx*f/1.08),y2:Y(mx*f/1.08),class:'grid'},svg);S('text',{x:L-8,y:Y(mx*f/1.08)+4,'text-anchor':'end',class:'ts'},svg,'$'+Math.round(mx*f/1.08))});
      [0,2,4,6,8].forEach(function(y){S('text',{x:X(y*12),y:Hh-8,'text-anchor':'middle',class:'ts'},svg,'Yr '+y)});
      if(trial)S('rect',{x:X(0),y:tp,width:X(trial)-X(0),height:Hh-tp-B,fill:'var(--accent-soft)'},svg);
      function line(a,col,dash){var d='';a.forEach(function(v,m){d+=(m?'L':'M')+X(m).toFixed(1)+' '+Y(v).toFixed(1)});S('path',{d:d,fill:'none',stroke:col,'stroke-width':3,'stroke-dasharray':dash||'none'},svg)}
      line(rev,'var(--data)');line(cs,'var(--gap)','6 4');
      var net=rev[M]-cs[M];
      H('div',{class:'read'},box,'<span><b>$'+Math.round(rev[M])+'</b>revenue per car</span><span><b>$'+Math.round(cs[M])+'</b>service cost</span><span><b class="'+(net<0?'bad':'good')+'">'+(net<0?'−$':'$')+Math.abs(Math.round(net))+'</b>net over 8 years</span>');
    }
    paint();
    setNote('Invented inputs. Untick the trial cost and the case “improves” only because the cost moved to someone else’s budget. Tiered: a basics tier on every car costs 40% of full service.');
  }
  function draw(){[drawMap,drawFunnel,drawPays,drawTiers][view]()}
  draw();
}

/* SAIC-GM org build: path to approval + headcount to scale */
function exOrg(body,setNote){
  var top=H('div',{class:'ctrl-row'},body);var rp=H('button',{type:'button',class:'btn ghost sm'},top,'Replay');
  var area=H('div',{style:'margin-top:10px'},body);
  function play(){clearTimers();area.innerHTML='';var ph=phone(),W=VW();
    var steps=[['Benchmark','peers and parents'],['Negotiate','structure and scope'],['GM board','approved'],['SAIC board','approved'],['SAIC-GM board','approved'],['Team formed','~2,500 people']];
    var cols=ph?25:50,rows=250/cols,cell=W/cols,pathH=ph?steps.length*44+10:110,gy=pathH+30,Hh=gy+rows*cell+90;
    var svg=S('svg',{class:'viz',viewBox:'0 0 '+W+' '+Hh,role:'img','aria-label':'Path from benchmark to three board approvals to a 2,500-person team, with the 49-person strategy team highlighted'},area);
    var prog;
    if(ph){S('line',{x1:12,x2:12,y1:14,y2:14+44*(steps.length-1),class:'grid','stroke-width':2},svg);prog=S('line',{x1:12,x2:12,y1:14,y2:14,stroke:'var(--accent)','stroke-width':3},svg)}
    else{S('line',{x1:24,x2:W-24,y1:24,y2:24,class:'grid','stroke-width':2},svg);prog=S('line',{x1:24,x2:24,y1:24,y2:24,stroke:'var(--accent)','stroke-width':3},svg)}
    var st=(W-48)/(steps.length-1);
    steps.forEach(function(s,i){var x=ph?12:24+st*i,y=ph?14+44*i:24,g=S('g',{opacity:reduce?1:.2},svg),isB=i>=2&&i<=4;
      S('circle',{cx:x,cy:y,r:isB?11:8,fill:i===5?'var(--accent)':isB?'var(--data)':'var(--surface)',stroke:isB?'var(--data)':i===5?'var(--accent)':'var(--ink-3)','stroke-width':2},g);
      if(isB)S('path',{d:'M'+(x-4.5)+' '+y+' l3 3 l6 -6',fill:'none',stroke:'#fff','stroke-width':2,'stroke-linecap':'round'},g);
      if(ph){S('text',{x:x+24,y:y+1,class:'tb'},g,s[0]);S('text',{x:x+24,y:y+18,class:'ts'},g,s[1])}
      else{var a=i===0?'start':i===5?'end':'middle',dx=i===0?-8:i===5?8:0;S('text',{x:x+dx,y:y+32,'text-anchor':a,class:'tb'},g,s[0]);S('text',{x:x+dx,y:y+48,'text-anchor':a,class:'ts'},g,s[1])}
      later(function(){g.style.transition='opacity .35s';g.setAttribute('opacity',1);prog.style.transition='all .4s';if(ph)prog.setAttribute('y2',y);else prog.setAttribute('x2',x)},reduce?0:300+i*420)});
    S('text',{x:0,y:gy-12,class:'ts'},svg,'Each dot is about 10 people');
    var dots=[];for(var r=0;r<rows;r++)for(var c=0;c<cols;c++){dots.push(S('circle',{cx:c*cell+cell/2,cy:gy+r*cell+cell/2,r:cell*.36,fill:'var(--data-3)',opacity:reduce?1:0},svg))}
    [0,1,2,3,4].forEach(function(k){dots[k].setAttribute('fill','var(--accent)')});
    var lgY=gy+rows*cell+30;
    S('circle',{cx:7,cy:lgY-4,r:6,fill:'var(--accent)'},svg);S('text',{x:20,y:lgY,class:'t'},svg,ph?'49-person strategy team, co-led':'49-person strategy, data insights and software research team, co-led');
    S('circle',{cx:7,cy:lgY+24,r:6,fill:'var(--data-3)'},svg);S('text',{x:20,y:lgY+28,class:'t'},svg,ph?'Software and digital team, ~2,500':'Software and digital business team, ~2,500 people');
    dots.forEach(function(d,i){if(reduce)return;later(function(){d.style.transition='opacity .3s';d.setAttribute('opacity',1)},2900+(i%cols)*22+Math.floor(i/cols)*40)});
  }
  rp.onclick=play;play();
  setNote('Headcount drawn to scale in round numbers. The approval path is simplified to its three board gates.');
}

/* Driver-assist research: willingness to pay */
function exResearch(body,setNote){
  var tier=0;var F=['Highway assist (L2)','Navigate on highway (L2+)','City navigation (L2++)','Automated parking','Driver monitoring'];
  var D=[[38,34,29],[52,43,31],[61,41,24],[44,40,36],[21,19,15]];var T=['Tier 1 cities','Tier 2 cities','Tier 3 cities'];
  var top=H('div',{class:'ctrl-row'},body);top.appendChild(seg(T,0,function(i){tier=i;draw()}));
  var area=H('div',{style:'margin-top:12px'},body);
  function draw(){area.innerHTML='';var ph=phone(),W=VW();
    if(ph){var rowH=62,Hh=10+F.length*rowH;var svg=S('svg',{class:'viz',viewBox:'0 0 '+W+' '+Hh,role:'img','aria-label':'Share willing to pay by feature in '+T[tier]},area);
      F.forEach(function(f,i){var y=8+i*rowH,v=D[i][tier],bw=W-70;S('text',{x:0,y:y+16,class:'t'},svg,f);S('rect',{x:0,y:y+26,width:bw,height:22,rx:6,fill:'var(--surface-2)'},svg);var b=S('rect',{x:0,y:y+26,width:0,height:22,rx:6,fill:i===2?'var(--accent)':'var(--data)'},svg);grow(b,'width',bw*v/70,i*50);S('text',{x:bw+10,y:y+43,class:'tb'},svg,v+'%')})}
    else{var L=230,rowH=44,heatW=270,Hh=40+F.length*rowH,cw=heatW/3;
      var svg=S('svg',{class:'viz',viewBox:'0 0 '+W+' '+Hh,role:'img','aria-label':'Share willing to pay by feature and city tier'},area);
      T.forEach(function(t,j){S('text',{x:L+cw*j+cw/2,y:20,'text-anchor':'middle',class:j===tier?'tb':'ts'},svg,'Tier '+(j+1))});
      S('text',{x:L+heatW+40,y:20,class:'ts'},svg,T[tier]+': share willing to pay');
      F.forEach(function(f,i){var y=32+i*rowH;S('text',{x:0,y:y+rowH/2+4,class:'t'},svg,f);
        D[i].forEach(function(v,j){var op=.14+(v/65)*.86;S('rect',{x:L+cw*j+2,y:y+4,width:cw-4,height:rowH-8,rx:6,fill:'var(--data)',opacity:op},svg);if(j===tier)S('rect',{x:L+cw*j+2,y:y+4,width:cw-4,height:rowH-8,rx:6,fill:'none',stroke:'var(--accent)','stroke-width':2.5},svg);S('text',{x:L+cw*j+cw/2,y:y+rowH/2+5,'text-anchor':'middle',class:'tb',style:'fill:'+(op>.55?'#fff':'var(--ink)')},svg,v+'%')});
        var bx=L+heatW+40,bw=W-bx-50,v=D[i][tier];S('rect',{x:bx,y:y+12,width:bw,height:rowH-24,rx:5,fill:'var(--surface-2)'},svg);
        var bar=S('rect',{x:bx,y:y+12,width:0,height:rowH-24,rx:5,fill:i===2?'var(--accent)':'var(--data-2)'},svg);grow(bar,'width',bw*v/70,i*50);S('text',{x:bx+bw*v/70+8,y:y+rowH/2+5,class:'tb'},svg,v+'%')})}
    var best=D.map(function(r,i){return [r[tier],i]}).sort(function(a,b){return b[0]-a[0]})[0];
    H('div',{class:'read'},area,'<span><b>'+F[best[1]].replace(/ \(.*/,'')+'</b>top upgrade in '+T[tier].toLowerCase()+'</span><span><b>9-figure</b>investment the case supported</span>');
  }
  draw();
  setNote('An invented sample that shows the method: willingness to pay, feature by feature, split by city tier. The real study and its numbers stay with SAIC-GM.');
}

/* ADAS digital enhancements: trial length model */
function exTrial(body,setNote){
  var T=[3,6,12],ti=2,churn=2.5,CONV={3:.18,6:.22,12:.26};
  var top=H('div',{class:'ctrl-row'},body);top.appendChild(seg(['3-month trial','6-month trial','12-month trial'],2,function(i){ti=i;draw()}));
  top.appendChild(range('Monthly churn',0.5,6,0.5,churn,function(v){return v.toFixed(1)+'%'},function(v){churn=v;draw()}));
  var area=H('div',{style:'margin-top:12px'},body);
  function curve(t){var a=[];for(var m=0;m<=36;m++)a.push(m<t?null:100*CONV[t]*Math.pow(1-churn/100,m-t));return a}
  function draw(){area.innerHTML='';var ph=phone(),W=VW(),Hh=ph?300:330,L=34,B=34,tp=14,maxY=30,R=ph?50:56;
    var svg=S('svg',{class:'viz',viewBox:'0 0 '+W+' '+Hh,role:'img','aria-label':'Paying subscribers per 100 trial cars over 36 months'},area);
    function X(m){return L+(W-L-R)*m/36}function Y(v){return tp+(Hh-tp-B)*(1-v/maxY)}
    [0,10,20,30].forEach(function(v){S('line',{x1:L,x2:W-R,y1:Y(v),y2:Y(v),class:'grid'},svg);S('text',{x:L-8,y:Y(v)+4,'text-anchor':'end',class:'ts'},svg,v)});
    (ph?[0,12,24,36]:[0,6,12,18,24,30,36]).forEach(function(m){S('text',{x:X(m),y:Hh-10,'text-anchor':'middle',class:'ts'},svg,m+' mo')});
    S('rect',{x:X(0),y:tp,width:X(T[ti])-X(0),height:Hh-tp-B,fill:'var(--accent-soft)'},svg);S('text',{x:X(0)+8,y:tp+16,class:'ts',style:'fill:var(--accent-ink)'},svg,'Free trial');
    S('text',{x:X(36),y:tp+16,'text-anchor':'end',class:'ts'},svg,'Paying, per 100 cars');
    T.forEach(function(t,k){var c=curve(t),d='';c.forEach(function(v,m){if(v==null)return;d+=(d?'L':'M')+X(m).toFixed(1)+' '+Y(v).toFixed(1)});
      S('path',{d:d,fill:'none',stroke:k===ti?'var(--accent)':'var(--data-2)','stroke-width':k===ti?3.2:1.6,opacity:k===ti?1:.75},svg);
      S('text',{x:X(36)+6,y:Y(c[36])+4+(k===0?6:k===2?-4:0),class:k===ti?'tb':'ts'},svg,t+' mo')});
    var c=curve(T[ti]),paid=0;c.forEach(function(v){if(v!=null)paid+=v});
    H('div',{class:'read'},area,'<span><b>'+Math.round(CONV[T[ti]]*100)+'%</b>convert when the trial ends</span><span><b>'+Math.round(c[36])+'</b>still paying at month 36</span><span><b>'+Math.round(paid)+'</b>paid months per 100 cars</span>');
  }
  draw();
  setNote('A teaching model on invented rates: longer trials convert better but start earning later. The real trial economics stay with GM.');
}

/* Harness supply matching */
function exHarness(body,setNote){
  var matched=false,SUP=[95,55,40,50,75,90,100,100],DEM=85,SHOW=[12,10,0,0,0,0,0,0];
  var top=H('div',{class:'ctrl-row'},body);top.appendChild(seg(['Build as ordered','Matched to harness supply'],0,function(i){matched=!!i;draw()}));
  var area=H('div',{style:'margin-top:12px'},body);
  function sim(){var w=[],back=0,stranded=0;for(var i=0;i<8;i++){var sh=SHOW[i],launch=DEM-sh;if(!matched){var over=Math.max(0,sh+launch-SUP[i]);stranded+=over;w.push({show:sh,launch:launch-over,over:over})}else{var need=sh+launch+back,can=Math.min(SUP[i],need),s=Math.min(sh,can);back=need-can;w.push({show:s,launch:can-s,over:0})}}return {w:w,stranded:stranded,back:back}}
  function draw(){area.innerHTML='';var r=sim(),ph=phone(),W=VW(),Hh=ph?300:320,L=34,B=34,tp=34,maxY=110,bw=(W-L-10)/8;
    var svg=S('svg',{class:'viz',viewBox:'0 0 '+W+' '+Hh,role:'img','aria-label':'Weekly builds against harness supply'},area);
    function Y(v){return tp+(Hh-tp-B)*(1-v/maxY)}
    [0,50,100].forEach(function(v){S('line',{x1:L,x2:W-10,y1:Y(v),y2:Y(v),class:'grid'},svg);S('text',{x:L-8,y:Y(v)+4,'text-anchor':'end',class:'ts'},svg,v)});
    r.w.forEach(function(o,i){var x=L+i*bw+bw*.16,w=bw*.68,y=Y(0);
      function sg(v,fill,extra,d){if(v<=0)return;var h=Y(0)-Y(v);y-=h;var e=S('rect',Object.assign({x:x,y:y,width:w,height:h,fill:fill},extra||{}),svg);if(!extra){e.setAttribute('opacity',reduce?1:0);later(function(){e.style.transition='opacity .3s';e.setAttribute('opacity',1)},d)}}
      sg(o.show,'var(--accent)',null,i*60);sg(o.launch,'var(--data)',null,i*60+30);sg(o.over,'none',{stroke:'var(--gap)','stroke-width':1.6,'stroke-dasharray':'4 3'});
      S('text',{x:x+w/2,y:Hh-10,'text-anchor':'middle',class:'ts'},svg,(ph?'W':'Wk ')+(i+1))});
    var d='';SUP.forEach(function(v,i){var x1=L+i*bw,x2=x1+bw;d+=(i?'L':'M')+x1+' '+Y(v)+'L'+x2+' '+Y(v)});S('path',{d:d,fill:'none',stroke:'var(--ink)','stroke-width':2,'stroke-dasharray':'6 4'},svg);
    var lx=L;[['Show and test cars','var(--accent)'],['Launch builds','var(--data)'],['Harness supply','line']].forEach(function(p){if(p[1]==='line')S('line',{x1:lx,x2:lx+14,y1:6,y2:6,stroke:'var(--ink)','stroke-width':2,'stroke-dasharray':'4 3'},svg);else S('rect',{x:lx,y:0,width:12,height:12,rx:3,fill:p[1]},svg);S('text',{x:lx+20,y:10,class:'ts'},svg,p[0]);lx+=p[0].length*(ph?8.2:7)+40});
    H('div',{class:'read'},area,matched?'<span><b class="good">0</b>cars stranded without a harness</span><span><b class="good">On time</b>show cars</span><span><b>'+r.back+'</b>builds roll to week 9</span>':'<span><b class="bad">'+r.stranded+'</b>cars stranded without a harness</span><span><b class="bad">Late</b>show cars</span>');
  }
  draw();
  setNote('Invented weekly volumes. The point: when a part is short, build the right vehicles first so test, launch and show cars stay on plan.');
}

/* Traverse build complexity */
function exTraverse(body,setNote){
  var N=60,cut=10,r=rng(42),take=[];for(var i=0;i<N;i++)take.push(Math.pow(i+1,-1.35)*(.9+r()*.2));var tot=take.reduce(function(a,b){return a+b},0);take=take.map(function(v){return v/tot*100}).sort(function(a,b){return b-a});
  var top=H('div',{class:'ctrl-row'},body);top.appendChild(range('Trim the tail',0,40,1,cut,function(v){return v+'%'},function(v){cut=v;draw()}));
  var area=H('div',{style:'margin-top:12px'},body);
  function draw(){area.innerHTML='';var ph=phone(),W=VW(),Hh=ph?280:320,L=40,B=30,tp=30,bw=(W-L-10)/N,maxY=Math.ceil(take[0]/5)*5;
    var svg=S('svg',{class:'viz',viewBox:'0 0 '+W+' '+Hh,role:'img','aria-label':'Build combinations ranked by take rate'},area);
    function Y(v){return tp+(Hh-tp-B)*(1-v/maxY)}
    [0,maxY/2,maxY].forEach(function(v){S('line',{x1:L,x2:W-10,y1:Y(v),y2:Y(v),class:'grid'},svg);S('text',{x:L-8,y:Y(v)+4,'text-anchor':'end',class:'ts'},svg,Math.round(v)+'%')});
    var nc=Math.round(N*cut/100),lost=0;take.forEach(function(v,i){var off=i>=N-nc;if(off)lost+=v;S('rect',{x:L+i*bw+.5,y:Y(v),width:Math.max(1,bw-1.5),height:Y(0)-Y(v),rx:1.5,fill:off?'var(--gap)':'var(--data)',opacity:off?.6:.9},svg)});
    var cum=0,d='';take.forEach(function(v,i){cum+=v;d+=(i?'L':'M')+(L+(i+.5)*bw).toFixed(1)+' '+(tp+(Hh-tp-B)*(1-cum/100)).toFixed(1)});S('path',{d:d,fill:'none',stroke:'var(--accent)','stroke-width':2.4},svg);
    S('line',{x1:L,x2:L+16,y1:8,y2:8,stroke:'var(--accent)','stroke-width':2.4},svg);S('text',{x:L+22,y:12,class:'ts'},svg,'Cumulative share of orders');
    S('text',{x:L,y:Hh-8,class:'ts'},svg,'Most ordered');S('text',{x:W-10,y:Hh-8,'text-anchor':'end',class:'ts'},svg,'Least ordered');
    H('div',{class:'read'},area,'<span><b>'+cut+'%</b>of combinations cut</span><span><b>'+lost.toFixed(1)+'%</b>of orders touched</span><span><b>'+(N-nc)+'</b>combinations left</span>');
  }
  draw();
  setNote('Invented take rates on a 60-combination lineup. The real tool ran on Traverse build data, and the result was a 10% cut.');
}

/* Ross MAP: weighted decision matrix */
function exMAP(body,setNote){
  var CR=['Market attractiveness','Fit with core strengths','Time to revenue','Execution risk (lower is better)'],COL=['var(--data)','var(--data-2)','var(--accent)','var(--ink-3)'];
  var OP=['Option A','Option B','Option C'],SC=[[4,3,2,3],[3,5,4,4],[5,2,3,2]],w=[30,30,20,20];
  var top=H('div',{class:'ctrl-row'},body);H('span',{style:'font:700 12px/1.3 var(--font);color:var(--ink-3)'},top,'Feeds: Five Forces · SWOT · VRIO · Risk analysis');
  var ctl=H('div',{style:'display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px 22px;margin-top:12px'},body);
  CR.forEach(function(c,i){ctl.appendChild(range(c,0,50,5,w[i],function(v){return v+'%'},function(v){w[i]=v;draw()}))});
  var area=H('div',{style:'margin-top:16px'},body);
  function draw(){area.innerHTML='';var tw=w.reduce(function(a,b){return a+b},0)||1,tot=SC.map(function(s){return s.reduce(function(a,v,i){return a+v*w[i]},0)/tw}),best=tot.indexOf(Math.max.apply(null,tot));
    var ph=phone(),W=VW(),rowH=56,Hh=OP.length*rowH+6,L=ph?90:110;var svg=S('svg',{class:'viz',viewBox:'0 0 '+W+' '+Hh,role:'img','aria-label':'Weighted score per option'},area);
    OP.forEach(function(o,k){var y=k*rowH+4,x=L;S('text',{x:0,y:y+rowH/2,class:k===best?'tb':'t'},svg,o+(k===best?' ✓':''));
      SC[k].forEach(function(s,i){var ww=(W-L-60)*(s*w[i]/tw)/5;S('rect',{x:x,y:y+8,width:Math.max(0,ww-2),height:rowH-24,rx:4,fill:COL[i],opacity:k===best?1:.42},svg);x+=ww});
      S('text',{x:x+10,y:y+rowH/2,class:'tb'},svg,tot[k].toFixed(2))});
    H('div',{class:'read',style:'margin-top:6px;font-size:12px'},area,CR.map(function(c,i){return '<span><i style="display:inline-block;width:10px;height:10px;border-radius:3px;margin-right:6px;background:'+COL[i]+'"></i>'+c.replace(/ \(.*/,'')+'</span>'}).join(''));
  }
  draw();
  setNote('Options, scores and weights are illustrative. Move a weight to see how the recommendation can flip. The real options and recommendation stay with the client.');
}

/* Pentastar head gasket */
function exPentastar(body,setNote){
  var view=0;var top=H('div',{class:'ctrl-row'},body);top.appendChild(seg(['Cross-section','Top view','Volume'],0,function(i){view=i;draw()}));
  var area=H('div',{style:'margin-top:12px'},body);
  function cross(){var ph=phone(),W=VW(),Hh=ph?320:300,R=W-20;var svg=S('svg',{class:'viz',viewBox:'0 0 '+W+' '+Hh,role:'img','aria-label':'Multi-layer steel head gasket cross-section'},area);
    var hy=20,by=ph?230:210,bore=ph?80:120;
    S('rect',{x:20,y:hy,width:R-20,height:70,rx:4,fill:'var(--surface-2)',stroke:'var(--line)'},svg);S('text',{x:W/2+bore/2,y:hy+40,'text-anchor':'middle',class:'ts'},svg,'Cylinder head');
    S('rect',{x:20,y:by,width:R-20,height:70,rx:4,fill:'var(--surface-2)',stroke:'var(--line)'},svg);S('text',{x:W/2+bore/2,y:by+40,'text-anchor':'middle',class:'ts'},svg,'Engine block');
    S('rect',{x:20,y:hy+70,width:bore,height:by-hy-70,fill:'var(--accent-soft)'},svg);S('text',{x:20+bore/2,y:(hy+70+by)/2+4,'text-anchor':'middle',class:'ts',style:'fill:var(--accent-ink)'},svg,'Bore');
    var x0=20+bore,mid=(hy+70+by)/2,gap=ph?30:34,ys=[mid-gap,mid,mid+gap],bx=x0+(ph?60:110);
    function layer(y,bead,col,d){var p=S('path',{d:'M'+x0+' '+y+' L'+bx+' '+y+' q 20 '+(bead*-14)+' 40 0 L'+R+' '+y,fill:'none',stroke:col,'stroke-width':6,'stroke-linecap':'round','stroke-dasharray':'1200','stroke-dashoffset':reduce?0:1200},svg);grow(p,'stroke-dashoffset',0,d)}
    layer(ys[0],1,'var(--data)',0);layer(ys[1],0,'var(--ink-3)',150);layer(ys[2],-1,'var(--data)',300);
    S('rect',{x:x0,y:mid-13,width:44,height:26,rx:3,fill:'var(--accent)'},svg);
    var PTS=[[bx+20,ys[0]-14,'Active layer with full bead','Spring steel that seals combustion'],[x0+22,mid,'Stopper at the bore','Limits bead crush, the fix for fatigue'],[ph?R-90:x0+330,ys[1],'Spacer layer','Sets the compressed thickness'],[bx+20,ys[2]+14,'Second active layer','Mirrored bead']];
    PTS.forEach(function(p,i){var g=S('g',null,svg);S('circle',{cx:p[0],cy:p[1],r:ph?15:12,fill:'var(--ink)',stroke:'var(--surface)','stroke-width':2.5},g);S('text',{x:p[0],y:p[1]+(ph?6:4.5),'text-anchor':'middle',class:'tb',style:'fill:var(--surface)'},g,i+1)});
    var ul=H('ol',{class:'tlist',style:'margin-top:10px;grid-template-columns:repeat(auto-fit,minmax(220px,1fr))'},area);
    PTS.forEach(function(p,i){H('li',{style:'padding:8px 0'},ul,'<span class="no">'+(i+1)+'</span><div><b>'+p[2]+'</b><div class="d" style="font-size:13px">'+p[3]+'</div></div>')});
  }
  function bank(){var ph=phone(),W=VW(),n=ph?2:3,Hh=ph?300:330,cw=(W-60)/n,rad=Math.min(86,cw/2-18);var svg=S('svg',{class:'viz',viewBox:'0 0 '+W+' '+Hh,role:'img','aria-label':'Head gasket for one bank of a V6, top view'},area);
    S('rect',{x:20,y:30,width:W-40,height:rad*2+80,rx:20,fill:'var(--surface-2)',stroke:'var(--ink-3)','stroke-width':1.5},svg);
    var cy=30+rad+40;for(var i=0;i<n;i++){var x=30+cw*i+cw/2;var ring=S('circle',{cx:x,cy:cy,r:rad,fill:'var(--sky)',stroke:'var(--data)','stroke-width':6},svg);S('circle',{cx:x,cy:cy,r:rad+10,fill:'none',stroke:'var(--accent)','stroke-width':3,'stroke-dasharray':'2 4'},svg);S('text',{x:x,y:cy+5,'text-anchor':'middle',class:'tb'},svg,'Cylinder '+(2*i+1));
      [[-1,-1],[1,-1],[-1,1],[1,1]].forEach(function(q){S('circle',{cx:x+q[0]*(cw/2-4)*(i===0&&q[0]<0||i===n-1&&q[0]>0?.92:1),cy:cy+q[1]*(rad+22),r:8,fill:'var(--surface)',stroke:'var(--ink-3)','stroke-width':2},svg)})}
    S('text',{x:20,y:Hh-6,class:'ts'},svg,'Blue: combustion seal bead · Amber: stopper · Rings: bolt holes');
  }
  function vol(){var ph=phone(),W=VW(),Hh=250,L=0;var svg=S('svg',{class:'viz',viewBox:'0 0 '+W+' '+Hh,role:'img','aria-label':'Pentastar engines built: 1 million 18 months after launch, 10 million by 2019'},area);
    [['1M','18 months after launch',1],['10M','by 2019, across 16 models',10]].forEach(function(b,i){var y=20+i*110,w=(W-(ph?190:240))*b[2]/10;var r=S('rect',{x:L,y:y,width:0,height:56,rx:8,fill:i?'var(--accent)':'var(--data)'},svg);grow(r,'width',w,i*250);S('text',{x:L+w+14,y:y+26,class:'tb',style:'font-size:24px'},svg,b[0]);S('text',{x:L+w+14,y:y+48,class:'ts'},svg,b[1])});
  }
  function draw(){area.innerHTML='';[cross,bank,vol][view]()}
  draw();
  setNote('Simplified drawings, not production geometry. Engine volumes are public figures.');
}

/* Builder's kit: agent loop + live meeting planner + toolbox */
function exKit(body,setNote){
  var view=0;var top=H('div',{class:'ctrl-row'},body);top.appendChild(seg(['Agent loop','Meeting planner','Rollout Gantt','ADAS workshop','Toolbox'],0,function(i){view=i;draw()}));
  var area=H('div',{style:'margin-top:12px'},body);
  function loop(){var ph=phone(),W=VW(),Hh=ph?420:360,cx=W/2,cy=Hh/2,rx=ph?120:245,ry=ph?150:128;var ST=[['Brief','what and why'],['Plan','steps and files'],['Approve','I sign off'],['Build','agents write it'],['Score','against the brief'],['Fix','close the gaps'],['Checkpoint','ship and save']];
    var svg=S('svg',{class:'viz',viewBox:'0 0 '+W+' '+Hh,role:'img','aria-label':'Agent loop: brief, plan, approve, build, score, fix, checkpoint'},area);
    S('ellipse',{cx:cx,cy:cy,rx:rx,ry:ry,fill:'none',class:'grid','stroke-width':2},svg);
    var dots=ST.map(function(s,i){var a=-Math.PI/2+i*2*Math.PI/ST.length,x=cx+Math.cos(a)*rx,y=cy+Math.sin(a)*ry,g=S('g',null,svg);var c=S('circle',{cx:x,cy:y,r:13,fill:'var(--surface)',stroke:'var(--ink-3)','stroke-width':2.5},g);S('text',{x:x,y:y+4,'text-anchor':'middle',class:'ts',style:'font-weight:800'},g,i+1);
      var right=x>=cx-1,top0=i===0;S('text',{x:top0?x+22:x+(right?22:-22),y:y-1,'text-anchor':top0||right?'start':'end',class:'tb'},g,s[0]);S('text',{x:top0?x+22:x+(right?22:-22),y:y+15,'text-anchor':top0||right?'start':'end',class:'ts'},g,s[1]);return c});
    S('text',{x:cx,y:cy-4,'text-anchor':'middle',class:'tb',style:'font-size:17px'},svg,'Every change');S('text',{x:cx,y:cy+16,'text-anchor':'middle',class:'ts'},svg,'same seven steps');
    var k=0;function step(){dots.forEach(function(d,i){d.setAttribute('fill',i===k?'var(--accent)':'var(--surface)');d.setAttribute('stroke',i===k?'var(--accent)':'var(--ink-3)')});k=(k+1)%dots.length}
    step();if(!reduce)every(step,900);
  }
  function planner(){var C=[['Detroit','America/Detroit'],['Mexico City','America/Mexico_City'],['São Paulo','America/Sao_Paulo'],['Dubai','Asia/Dubai'],['Shanghai','Asia/Shanghai'],['Seoul','Asia/Seoul'],['Sydney','Australia/Sydney']];
    var hr=8,ctl=H('div',{class:'ctrl-row'},area);var rg=range('Meeting time in Detroit',0,23,1,hr,function(v){return (v<10?'0':'')+v+':00'},function(v){hr=v;paint()});ctl.appendChild(rg);
    var bb=H('button',{type:'button',class:'btn ghost sm'},ctl,'Find best overlap');
    var box=H('div',{style:'margin-top:12px'},area);
    function hourIn(tz,base,h){return +new Intl.DateTimeFormat('en-US',{timeZone:tz,hour:'numeric',hourCycle:'h23'}).format(new Date(base.getTime()+h*3600e3))%24}
    var now=new Date(),base=new Date(now.getTime()-(hourIn('America/Detroit',now,0)*60+now.getMinutes())*60e3);
    function score(h){return C.filter(function(c){var x=hourIn(c[1],base,h);return x>=8&&x<18}).length}
    bb.onclick=function(){var b=0,bs=-1;for(var h=6;h<22;h++){var s=score(h);if(s>bs){bs=s;b=h}}hr=b;rg.querySelector('input').value=b;rg.querySelector('output').textContent=(b<10?'0':'')+b+':00';paint()};
    function paint(){box.innerHTML='';var ph=phone(),W=VW(),L=ph?98:110,rowH=ph?40:34,Hh=C.length*rowH+26,cw=(W-L)/24;var svg=S('svg',{class:'viz',viewBox:'0 0 '+W+' '+Hh,role:'img','aria-label':'Working hours across seven cities'},box);
      C.forEach(function(c,i){var y=i*rowH;S('text',{x:0,y:y+rowH/2+4,class:i===0?'tb':'t'},svg,c[0]);for(var h=0;h<24;h++){var x=hourIn(c[1],base,h),wk=x>=8&&x<18;S('rect',{x:L+h*cw+.5,y:y+5,width:cw-1,height:rowH-10,rx:2.5,fill:wk?'var(--data)':'var(--surface-2)',opacity:wk?.85:1},svg)}
        var xh=hourIn(c[1],base,hr);S('text',{x:L+hr*cw+cw/2,y:y+rowH/2+4,'text-anchor':'middle',class:'ts',style:'font-weight:800;fill:'+(xh>=8&&xh<18?'#fff':'var(--ink)')},svg,xh)});
      S('rect',{x:L+hr*cw-1,y:1,width:cw+2,height:C.length*rowH-2,rx:4,fill:'none',stroke:'var(--accent)','stroke-width':2.5},svg);
      S('text',{x:L,y:Hh-4,class:'ts'},svg,'Detroit 0:00');S('text',{x:W,y:Hh-4,'text-anchor':'end',class:'ts'},svg,'23:00');
      H('div',{class:'read'},box,'<span><b>'+score(hr)+' of 7</b>cities in working hours</span><span><b>Live</b>today’s daylight-saving rules</span>');
    }
    paint();
  }
  function gantt(){var MK=['Mexico','South America','Middle East','Korea','Australia & NZ','Central Asia'],PR=[['Program A','var(--data)'],['Program B','var(--data-2)'],['Program C','var(--accent)'],['Program D','var(--ink-3)']],on=[1,1,1,1];
    var ch=H('div',{class:'chips',role:'group'},area);PR.forEach(function(p,i){var b=H('button',{type:'button','aria-pressed':'true'},ch,p[0]);b.onclick=function(){on[i]=on[i]?0:1;b.setAttribute('aria-pressed',String(!!on[i]));paint()}});
    var box=H('div',{style:'margin-top:12px'},area),r=rng(77),bars=[];MK.forEach(function(m,i){PR.forEach(function(p,j){if(r()<.25)return;var st=Math.floor(r()*16),len=3+Math.floor(r()*6);bars.push({m:i,p:j,s:st,l:Math.min(len,24-st)})})});
    function paint(){box.innerHTML='';var ph=phone(),W=VW(),L=ph?140:150,rowH=ph?54:44,Hh=26+MK.length*rowH,cw=(W-L)/24;var svg=S('svg',{class:'viz',viewBox:'0 0 '+W+' '+Hh,role:'img','aria-label':'Program launches by market over two years'},box);
      ['Year 1','Year 2'].forEach(function(y,i){S('text',{x:L+i*12*cw+6,y:16,class:'ts'},svg,y);S('line',{x1:L+i*12*cw,x2:L+i*12*cw,y1:22,y2:Hh,class:'grid'},svg)});
      MK.forEach(function(m,i){var y=26+i*rowH;S('text',{x:0,y:y+rowH/2+4,class:'t'},svg,m);S('line',{x1:0,x2:W,y1:y+rowH,y2:y+rowH,class:'grid'},svg)});
      bars.forEach(function(b,k){if(!on[b.p])return;var y=26+b.m*rowH+4+b.p*((rowH-8)/4),h=(rowH-8)/4-2;var e=S('rect',{x:L+b.s*cw,y:y,width:0,height:h,rx:2,fill:PR[b.p][1]},svg);grow(e,'width',b.l*cw-2,k*25)});
      H('div',{class:'read'},box,'<span><b>'+bars.filter(function(b){return on[b.p]}).length+'</b>market launches shown</span><span><b>1</b>view instead of six trackers</span>');}
    paint();
  }
  function workshop(){var LV=['L2','L2+','L2++'],F=[['Adaptive cruise',0],['Lane centering',0],['Driver monitoring',0],['Hands-free highway',1],['Automatic lane change',1],['Navigate on highway',1],['Automated parking',1],['City navigation',2]],RG=['Mexico','South America','Middle East','Korea','Australia & NZ'],TG=[0,0,1,2,1],rg=0;
    var ch=chips(RG,0,function(i){rg=i;paint()});area.appendChild(ch);var box=H('div',{style:'margin-top:12px'},area);
    function paint(){box.innerHTML='';var ph=phone(),W=VW(),L=ph?250:300,rowH=ph?44:36,Hh=34+F.length*rowH,cw=(W-L)/3,t=TG[rg];var svg=S('svg',{class:'viz',viewBox:'0 0 '+W+' '+Hh,role:'img','aria-label':'Driver-assist features by level, with the target for '+RG[rg]},box);
      LV.forEach(function(l,j){S('rect',{x:L+cw*j+3,y:0,width:cw-6,height:Hh,rx:8,fill:j===t?'var(--accent-soft)':'none'},svg);S('text',{x:L+cw*j+cw/2,y:20,'text-anchor':'middle',class:j===t?'tb':'ts'},svg,l)});
      F.forEach(function(f,i){var y=30+i*rowH;S('text',{x:0,y:y+rowH/2+4,class:'t'},svg,f[0]);LV.forEach(function(l,j){var x=L+cw*j+cw/2,inc=f[1]<=j,tg=inc&&j===t;if(inc){var c=S('circle',{cx:x,cy:y+rowH/2,r:0,fill:tg?'var(--accent)':'var(--data-2)',opacity:j<=t?1:.35},svg);grow(c,'r',tg?8:6,(i+j)*30)}else S('circle',{cx:x,cy:y+rowH/2,r:5,fill:'none',stroke:'var(--line)','stroke-width':2},svg)})});
      H('div',{class:'read'},box,'<span><b>'+LV[t]+'</b>target for '+RG[rg]+'</span><span><b>'+F.filter(function(f){return f[1]<=t}).length+'</b>features in scope</span>');}
    paint();
  }
  function toolbox(){var T=[['Career timeline explorer','Every role since 2003 on one zoomable line. <a href=\"'+WORK+'timeline.html\" target=\"_top\" style=\"font-weight:700\">Open it</a>'],['Portfolio Made Visible','Any market and model year of the export portfolio, with gaps flagged.'],['Production rollout timeline','A Gantt of program launches by market, embedded in the team’s site.'],['Export ADAS strategy workshop','Aligned product, planning, regional and policy leaders on L2 to L2++, run as a live app.'],['Global meeting planner','Seven cities on one slider, with daylight-saving rules.'],['Narrated demo films','One script file becomes a narrated, captioned walkthrough.'],['Meeting close-out workflows','Scattered discussion into decisions, owners and hand-off notes.'],['This website','The Road, the Timeline and this page, built and shipped through the same loop.']];
    var ul=H('ol',{class:'tlist'},area);T.forEach(function(t,i){H('li',null,ul,'<span class="no">'+String(i+1).padStart(2,'0')+'</span><div><b>'+t[0]+'</b><div class="d">'+t[1]+'</div></div>')});
  }
  function draw(){clearTimers();area.innerHTML='';[loop,planner,gantt,workshop,toolbox][view]();setNote(['Every change, from this page to a production app, goes through the same seven steps.','Real clocks and real daylight-saving rules: this one is the actual tool, not a mock-up.','Programs, markets and dates are invented. The real Gantt ran on the team\u2019s site behind GM sign-in.','Region targets are illustrative. The real workshop aligned product, planning, regional and policy leaders on L2 to L2++.','Single-file apps opened from a link. Work versions ran on GM data behind GM sign-in and are not shown.'][view])}
  draw();
}

/* ======================= CASES ======================= */
/* Head gasket (Dec 17): one bank of the multi-layer steel gasket, drawn as an illustration, over the engine volumes */
function exPentastarVol(body,setNote){
  var area=H('div',{style:'margin-top:4px'},body);
  var ph=phone(),W=VW(),cx=W/2,R=ph?54:58,sp=R*2.62,pw=R*8.8,phh=R*3.7,gy=phh/2+34,Hh=Math.round(gy+phh/2+(ph?34:40)+(ph?54:58)+44);
  var svg=S('svg',{class:'viz hg',viewBox:'0 0 '+W+' '+Hh,role:'img','aria-label':'Illustration of one bank of the multi-layer steel head gasket, three cylinder bores, over the engine volumes: 1 million 18 months after launch, 10 million by 2019'},area);
  var x0=cx-pw/2,y0=gy-phh/2;
  hgDraw(svg,cx,gy,R,sp,pw,phh);
  S('text',{x:x0,y:y0-12,class:'ts'},svg,'One bank of the 3.6L V6 · multi-layer steel · illustration');
  var L=0,by=gy+phh/2+(ph?34:40),bw=W-(ph?225:200);
  [['1M','18 months after launch',1],['10M','by 2019, across 16 models',10]].forEach(function(b,i){var y=by+i*(ph?54:58),w=bw*b[2]/10;var r=S('rect',{x:L,y:y,width:0,height:ph?30:34,rx:7,fill:i?'var(--accent)':'var(--data)'},svg);grow(r,'width',w,i*250);S('text',{x:L+w+12,y:y+(ph?17:19),class:'tb',style:'font-size:20px'},svg,b[0]);S('text',{x:L+w+12,y:y+(ph?33:36),class:'ts'},svg,b[1])});
  setNote('The gasket drawing is an illustration, not the production part. Engine volumes are public figures.');
}

/* the gasket plate: three bores with their stopper and bead rings, bolt holes, coolant slots */
function hgDraw(svg,cx,gy,R,sp,pw,phh){
  var x0=cx-pw/2,y0=gy-phh/2,c=Math.min(18,phh*.12);
  S('path',{d:'M'+(x0+c)+' '+y0+'H'+(x0+pw-c)+'q'+c+' 0 '+c+' '+c+'V'+(y0+phh-c)+'q0 '+c+' -'+c+' '+c+'H'+(x0+pw*.62)+'l-'+c*.55+' -'+c*.55+'H'+(x0+pw*.38)+'l-'+c*.55+' '+c*.55+'H'+(x0+c)+'q-'+c+' 0 -'+c+' -'+c+'V'+(y0+c)+'q0 -'+c+' '+c+' -'+c+'z',class:'hg-p'},svg);
  var bo=R*.12;
  for(var k=0;k<3;k++){var bx=cx+(k-1)*sp;
    S('circle',{cx:bx,cy:gy,r:R*1.26,class:'hg-b'},svg);S('circle',{cx:bx,cy:gy,r:R*1.12,class:'hg-s'},svg);S('circle',{cx:bx,cy:gy,r:R,class:'hg-o'},svg);
    [-1,1].forEach(function(s){[-1,1].forEach(function(t){var hx=bx+sp/2*s,hy=gy+t*(R*1.44);
      S('circle',{cx:hx,cy:hy,r:bo*2.1,class:'hg-s'},svg);S('circle',{cx:hx,cy:hy,r:bo,class:'hg-o'},svg)})});
    S('rect',{x:bx-R*.24,y:gy-R*1.62,width:R*.48,height:R*.15,rx:R*.075,class:'hg-w'},svg);S('rect',{x:bx-R*.24,y:gy+R*1.47,width:R*.48,height:R*.15,rx:R*.075,class:'hg-w'},svg)}
}
/* card preview: the gasket alone, large */
function thPentastar(body,w,h){
  var svg=S('svg',{class:'viz hg hg-th',viewBox:'0 0 '+w+' '+h,width:w,height:h},body);
  var pw=Math.min(w*.9,h*2),R=pw/8.8,sp=R*2.62,phh=R*3.7;
  hgDraw(svg,w/2,h/2,R,sp,pw,phh);
}
/* Build complexity, second screen (Dec 6, round 3): real 2026 order guide data drawn as a top-to-bottom tree, every build visible.
   Lineup -> brand -> segment -> vehicle -> trim -> (cab and bed) -> engine and transmission -> drive -> each factory package, one decision per level.
   Every box counts the builds under it; one path is open at a time and any branch can be dropped. */
var BTD=null,BTP=null,BT_SEP='\u0001';
function btLoad(cb){if(BTD){cb(BTD);return}if(!BTP)BTP=fetch(ROOT+'work/tools/buildtree.json?v=9').then(function(r){if(!r.ok)throw 0;return r.json()});BTP.then(function(d){BTD=d;cb(d)},function(){cb(null)})}
function btFmt(n){return Math.round(n).toLocaleString('en-US')}
/* valid package combinations for one powertrain, as bitmasks over the packages that apply to it */
function btMasks(pk,pt){
  var all={};pk.forEach(function(p){all[p.c]=1});
  var L=pk.filter(function(p){return (!p.e||pt.e.indexOf(p.e)>=0)&&(!p.d||pt.d===p.d)}).slice(0,14),ix={};
  L.forEach(function(p,i){ix[p.c]=i});
  function has(m,c){var k=ix[c];return k!=null&&(m>>k&1)}
  var out=[],n=L.length;
  for(var m=0;m<(1<<n);m++){var ok=true;
    for(var i=0;i<n&&ok;i++){if(!(m>>i&1))continue;var p=L[i];
      if(p.req)p.req.forEach(function(c){if(all[c]&&!has(m,c))ok=false});
      if(ok&&p.any){var hit=false,known=false;p.any.forEach(function(c){if(all[c])known=true;if(has(m,c))hit=true});if(known&&!hit)ok=false}
      if(ok&&p.not)p.not.forEach(function(c){if(has(m,c))ok=false})}
    if(ok)out.push(m)}
  return {L:L,m:out}}
/* every leaf of one vehicle: trim, body, powertrain, drive, plus its package masks */
function btEnum(M,manual){
  var out=[],hasB=M.trims.some(function(t){return t.body&&t.body.length});
  M.trims.forEach(function(T){
    var pts=T.pt.slice();
    if(manual){var seen={};pts.forEach(function(p){if(/manual/i.test(p.x))seen[p.e+'|'+p.d+'|'+(p.b||[]).join(',')]=1});
      T.pt.forEach(function(p){var k=p.e+'|'+p.d+'|'+(p.b||[]).join(',');if(!seen[k]&&!/electric|battery|range|motor/i.test(p.e)){seen[k]=1;pts.push({e:p.e,x:'Manual',d:p.d,b:p.b,man:1})}})}
    var bodies=T.body&&T.body.length?T.body:[''];
    var ord={};pts.forEach(function(p){var k=p.e+(p.x?' · '+p.x:'');if(!(k in ord))ord[k]=Object.keys(ord).length});
    pts=pts.map(function(p,i){return [p,i]}).sort(function(a,b){var ka=a[0].e+(a[0].x?' · '+a[0].x:''),kb=b[0].e+(b[0].x?' · '+b[0].x:'');return ord[ka]-ord[kb]||a[1]-b[1]}).map(function(a){return a[0]});
    bodies.forEach(function(B){pts.forEach(function(p){if(B&&p.b&&p.b.indexOf(B)<0)return;
      var r=btMasks(T.pk||[],p),lab=p.e+(p.x?' · '+p.x:'');
      out.push({lp:[M.brand,M.seg,M.model,T.t].concat(hasB?[B||'Standard']:[],[lab,p.d]),man:p.man,L:r.L,m:r.m})})})});
  return out}
function exBuildTree(body,setNote,noteEl){
  /* round 3: pick brand, segment and vehicle at the top; the vehicle's whole tree is then spread open at once,
     trims, then cab and bed, engine and transmission and drive, with every build as one square at the bottom.
     Under the tree, explore the options: tap one to light up its builds, then keep it optional, make it standard or drop it,
     and watch the squares and the count change (round 12: no manual switch, far less text). */
  var D=null,showAll=false,HS=null,path=[],boxDrops={},optDrops={},sel=null,mode=1,focus=null,pick=null,zoom=null,last='',cache=[{},{}],base={};
  var SEGS=['SUVs','Trucks','Cars','Electric'];
  var stage=H('div',{class:'bt-stage'},body,'<p class="bt-wait">Loading the order guides…</p>');
  btLoad(function(d){if(!d){stage.innerHTML='<p class="bt-wait">The order guide data did not load. Try again in a moment.</p>';return}D=d;
    D.models.forEach(function(M){base[mk(M)]=leaves(M,false).reduce(function(a,l){return a+l.m.length},0)});
    go(['Chevrolet','SUVs','Trailblazer'])});
  var rt=0,lw=0;window.addEventListener('resize',function rz(){if(!stage.isConnected){window.removeEventListener('resize',rz);return}clearTimeout(rt);rt=setTimeout(function(){if(stage.clientWidth!==lw)draw()},150)});
  function key(a){return a.join(BT_SEP)}
  function mk(M){return M.brand+BT_SEP+M.model}
  function leaves(M,man){var c=cache[man?1:0],k=mk(M);return c[k]||(c[k]=btEnum(M,man))}
  function mdl(a){return D.models.filter(function(M){return M.brand===a[0]&&M.seg===a[1]&&M.model===a[2]})[0]}
  function boxOff(lp){for(var i=1;i<=lp.length;i++)if(boxDrops[key(lp.slice(0,i))])return true;return false}
  function has(l,m,nm){for(var i=0;i<l.L.length;i++)if(l.L[i].n===nm&&(m>>i&1))return true;return false}
  function offered(l,nm){for(var i=0;i<l.L.length;i++)if(l.L[i].n===nm)return true;return false}
  function bOff(M,l,m){if(boxOff(l.lp))return true;var od=optDrops[mk(M)];if(od)for(var nm in od){if(od[nm]===2?offered(l,nm)&&!has(l,m,nm):has(l,m,nm))return true}return false}
  function liveAs(M,nm,v){var o=optDrops[mk(M)]=optDrops[mk(M)]||{},was=o[nm];if(v)o[nm]=v;else delete o[nm];var n=live(M);if(was)o[nm]=was;else delete o[nm];return n}
  function live(M){if(!M||boxOff([M.brand,M.seg,M.model]))return 0;var n=0;leaves(M,false).forEach(function(l){l.m.forEach(function(m){if(!bOff(M,l,m))n++})});return n}
  function count(a){return D.models.reduce(function(s,M){return s+((a.length<1||M.brand===a[0])&&(a.length<2||M.seg===a[1])&&(a.length<3||M.model===a[2])?live(M):0)},0)}
  function uniq(xs){var o=[];xs.forEach(function(x){if(o.indexOf(x)<0)o.push(x)});return o}
  function kids(a){
    if(a.length===0)return {cap:'Brand',v:uniq(D.models.map(function(M){return M.brand}))};
    if(a.length===1)return {cap:'Segment',v:SEGS.filter(function(s){return D.models.some(function(M){return M.brand===a[0]&&M.seg===s})})};
    return {cap:'Vehicle',v:D.models.filter(function(M){return M.brand===a[0]&&M.seg===a[1]}).map(function(M){return M.model})}}
  function go(a){for(var g=a.length;g<3;g++){var k=kids(a),best=null,bn=-1;k.v.forEach(function(v){var n=count(a.concat([v]));if(n>bn){bn=n;best=v}});a=a.concat([best])}
    path=a;sel=null;focus=null;pick=null;zoom=null;draw()}
  /* the vehicle's tree: every level down to the builds, which sit in the last level's boxes */
  function tree(M){
    var ls=leaves(M,false),hasB=ls.length&&ls[0].lp.length===7,caps=['Trim'].concat(hasB?['Cab and bed']:[],['Engine','Drive']);
    var root={lp:[M.brand,M.seg,M.model],k:[],n:0,d:0};
    ls.forEach(function(l){var nd=root;
      for(var i=3;i<l.lp.length;i++){var v=l.lp[i],c=null;nd.k.forEach(function(x){if(x.v===v)c=x});
        if(!c){c={v:v,lp:l.lp.slice(0,i+1),k:[],n:0,d:i-2,man:false};nd.k.push(c)}nd=c}
      if(l.man)nd.man=true;
      nd.b=(nd.b||[]).concat(l.m.map(function(m){return {l:l,m:m}}))});
    (function cnt(nd){if(nd.b){nd.b.sort(function(x,y){return pc(x.m)-pc(y.m)||x.m-y.m});nd.n=nd.b.length}else{nd.k.forEach(cnt);nd.n=nd.k.reduce(function(s,c){return s+c.n},0)}})(root);
    return {root:root,caps:caps}}
  function pc(m){var c=0;while(m){c+=m&1;m>>=1}return c}
  function find(nd,lp){if(key(nd.lp)===key(lp))return nd;for(var i=0;i<nd.k.length;i++){var r=find(nd.k[i],lp);if(r)return r}return null}
  function groups(nd,o){if(nd.b)o.push(nd);else nd.k.forEach(function(c){groups(c,o)});return o}
  function stat(M,nd){var t=0,on=0,h=0;groups(nd,[]).forEach(function(g){g.b.forEach(function(x){t++;if(bOff(M,x.l,x.m))return;on++;if(HS&&has(x.l,x.m,HS)===(mode===1))h++})});return {t:t,on:on,h:h}}
  function opts(M,T){var o=[];groups(T.root,[]).forEach(function(g){g.b[0]&&g.b[0].l.L.forEach(function(p){if(o.indexOf(p.n)<0)o.push(p.n)})});return o}
  function nodeBtn(par,a,lab,n,pn,isOn,isOff,cls){
    var b=H('button',{type:'button',class:'bt-node'+(isOn?' on':'')+(isOff?' off':'')+(cls||''),'aria-pressed':String(isOn),'aria-label':lab+': '+(isOff?'dropped':btFmt(n)+' builds')},par,
      '<b>'+esc(lab)+'</b><span>'+(isOff?'dropped':btFmt(n)+(n===1?' build':' builds'))+'</span><i style="width:'+(pn&&!isOff?Math.max(2,n/pn*100):0).toFixed(1)+'%"></i>');
    return b}
  function draw(){
    if(!D)return;lw=stage.clientWidth;
    var sx=stage.querySelector('.bt-ice-sc'),keepX=sx?sx.scrollLeft:0;
    stage.innerHTML='';
    var M=mdl(path);HS=sel&&(optDrops[mk(M)]||{})[sel]!==1?sel:null;var tot=count([]),mn=live(M),bn=M?base[mk(M)]:0,dl=mn-bn,pct=bn?dl/bn*100:0;
    /* pickers: brand, segment, vehicle */
    var pk=H('div',{class:'bt-pk3'},stage);
    for(var r=0;r<3;r++){var pa=path.slice(0,r),k=kids(pa),pn=count(pa);
      var lv=H('div',{class:'bt-lv'},pk);H('div',{class:'bt-cap'},lv,k.cap);
      var row=H('div',{class:'bt-row'},lv),inn=H('div',{class:'bt-in'},row);
      k.v.forEach(function(v){var a=pa.concat([v]),isOn=path[r]===v,n=count(a);
        var b=nodeBtn(inn,a,v,n,pn,isOn,false,'');b.onclick=function(){if(!isOn){last='';go(a)}}});
      if(row.scrollWidth>row.clientWidth){var on=row.querySelector('.bt-node.on');if(on)row.scrollLeft=on.offsetLeft-(row.clientWidth-on.offsetWidth)/2}}
    /* the vehicle's whole tree */
    var T=tree(M),root=zoom?find(T.root,zoom)||T.root:T.root;if(root===T.root)zoom=null;
    var sec=H('div',{class:'bt-vt'},stage);
    if(zoom){var hd=H('div',{class:'bt-vh'},sec);var bk=H('button',{type:'button',class:'bt-back'},hd,'← All '+esc(M.model)+' trims');bk.onclick=function(){zoom=null;draw()};
      H('span',{class:'bt-zp'},hd,esc(zoom.slice(3).join(' · ')))}
    var sc=H('div',{class:'bt-ice-sc'},sec),ice=H('div',{class:'bt-ice'},sc);
    var gs=groups(root,[]),W0=sc.clientWidth||600,minW=W0<500?34:44,fit=gs.length*minW>W0*1.25;if(fit)minW=Math.max(3,Math.min(minW,W0/gs.length*.7));
    /* widths: proportional to builds, never narrower than minW */
    var wt=function(g){return Math.pow(g.n,.55)},tw=gs.reduce(function(s,g){return s+wt(g)},0),w=gs.map(function(g){return wt(g)/tw*W0}),fix=gs.map(function(){return false});
    for(var it=0;it<8;it++){var fw=0,fr=0;w.forEach(function(x,i){if(fix[i]||x<minW){fix[i]=true;fw+=minW}else fr+=wt(gs[i])});
      var rem=W0-fw;if(rem<=0)break;var ch=false;w=w.map(function(x,i){if(fix[i])return minW;var y=wt(gs[i])/fr*rem;if(y<minW)ch=true;return y});if(!ch)break}
    w=w.map(function(x){return Math.max(minW,x)});
    var Wt=Math.max(W0,w.reduce(function(s,x){return s+x},0)),sc2=Wt/w.reduce(function(s,x){return s+x},0);
    var xx=0;gs.forEach(function(g,i){g.x=xx;g.w=w[i]*sc2;xx+=g.w});
    (function pos(nd){if(nd.b)return;nd.k.forEach(pos);nd.x=nd.k[0].x;var e=nd.k[nd.k.length-1];nd.w=e.x+e.w-nd.x})(root);
    /* tile size: the largest square that fits each box's builds in the band */
    var dep=T.caps.length-(root.lp.length-3),CAP=17,BOX=42,GAP=10;
    function tileFor(g,Hb){var pw=Math.max(1,g.w-(fit?2:4)),s=Math.min(16,Math.max(1,Math.floor(Math.sqrt(pw*Hb/g.n))));for(;s>1;s--){var c=Math.max(1,Math.floor(pw/s));if(Math.ceil(g.n/c)*s<=Hb)return s}return 1}
    var Hb=70;for(;Hb<300;Hb+=10){if(gs.every(function(g){return tileFor(g,Hb)>=(fit?2:7)}))break}
    var y0=0,lvY=[];for(var d=0;d<dep;d++){lvY.push(y0);y0+=CAP+BOX+GAP}
    var bandY=y0+CAP;gs.forEach(function(g){g.s=tileFor(g,Hb)});Hb=Math.max.apply(null,gs.map(function(g){return Math.ceil(g.n/Math.max(1,Math.floor((g.w-(fit?2:4))/g.s)))*g.s}));ice.style.width=Wt+'px';ice.style.height=(bandY+Hb+4)+'px';
    var MS=stat(M,T.root);
    for(var d2=0;d2<dep;d2++){var capn=T.caps[d2+(root.lp.length-3)];
      H('div',{class:'bt-icap',style:'top:'+lvY[d2]+'px'},ice,esc(capn));
      (function each(nd){if(nd.lp.length-root.lp.length===d2+1){
          var st=stat(M,nd),isOff=boxOff(nd.lp),a=nd.lp,isF=focus&&key(focus)===key(a);
          var el=H('button',{type:'button',class:'bt-box'+(isOff?' off':'')+(nd.man?' man':'')+(isF?' focus':'')+(nd.w<64?' tight':'')+(nd.w<25?' tiny':''),
            style:'left:'+(nd.x+1.5).toFixed(1)+'px;top:'+(lvY[d2]+CAP)+'px;width:'+Math.max(4,nd.w-3).toFixed(1)+'px;height:'+BOX+'px',
            title:nd.v+': '+btFmt(st.on)+(st.on===1?' build':' builds'),'aria-label':nd.v+': '+(isOff?'dropped':btFmt(st.on)+' builds')},ice,
            '<b>'+esc(nd.v)+'</b><span>'+(isOff?'dropped':HS?btFmt(st.h)+' of '+btFmt(st.on):btFmt(st.on))+'</span>'+(HS&&st.on?'<i style="width:'+(st.h/st.on*100).toFixed(1)+'%"></i>':''));
          el.onclick=function(){focus=a;pick=null;last='';draw()};return}
        nd.k&&nd.k.forEach(each)})(root)}
    H('div',{class:'bt-icap',style:'top:'+y0+'px'},ice,'Builds');
    /* links from each box down to its children */
    var svg=S('svg',{class:'bt-ilinks',width:Wt,height:bandY,'aria-hidden':'true'},ice);
    (function ln(nd){if(nd.b||!nd.k)return;var dd=nd.lp.length-root.lp.length;if(dd>=1){var py=lvY[dd-1]+CAP+BOX,px=nd.x+nd.w/2;
        nd.k.forEach(function(c){var cy=lvY[dd]+CAP,cx=c.x+c.w/2,my=(py+cy)/2;S('path',{d:'M'+px+' '+py+'C'+px+' '+my+' '+cx+' '+my+' '+cx+' '+cy,class:'bt-link'},svg)})}
      nd.k.forEach(ln)})(root);
    gs.forEach(function(g){var py=lvY[dep-1]+CAP+BOX,cx=g.x+g.w/2;S('path',{d:'M'+cx+' '+py+'L'+cx+' '+bandY,class:'bt-link'},svg)});
    /* the builds */
    var cv=H('canvas',{class:'bt-cv',style:'top:'+bandY+'px;width:'+Wt+'px;height:'+Hb+'px'},ice),dpr=window.devicePixelRatio||1;
    cv.width=Math.round(Wt*dpr);cv.height=Math.round(Hb*dpr);var cx=cv.getContext('2d');cx.scale(dpr,dpr);
    var cs=getComputedStyle(stage),C={d:cs.getPropertyValue('--data').trim()||'#2f4fb5',a:cs.getPropertyValue('--accent').trim()||'#e9a23b',ln:cs.getPropertyValue('--line').trim()||'#ccc',k:cs.getPropertyValue('--ink').trim()||'#111'};
    var hit=[];
    gs.forEach(function(g){var s=g.s,c=Math.max(1,Math.floor((g.w-(fit?2:4))/s)),rows=Math.ceil(g.n/c),gw=Math.min(g.n,c)*s,ox=g.x+(g.w-gw)/2,gp=s>=6?1:s>=4?.5:0;
      g.b.forEach(function(x,i){var px=ox+(i%c)*s,py=Math.floor(i/c)*s,off=bOff(M,x.l,x.m),hl=HS&&!off&&has(x.l,x.m,HS)===(mode===1);
        hit.push([px,py,s,x,g]);
        if(off){cx.globalAlpha=.55;cx.strokeStyle=C.ln;cx.lineWidth=1;cx.strokeRect(px+gp+.5,py+gp+.5,Math.max(1,s-2*gp-1),Math.max(1,s-2*gp-1));cx.globalAlpha=1;return}
        cx.globalAlpha=HS?(hl?1:.3):.82;cx.fillStyle=x.l.man?C.a:C.d;
        cx.fillRect(px+gp,py+gp,s-2*gp,s-2*gp);cx.globalAlpha=1;
        if(pick&&pick.l===x.l&&pick.m===x.m){cx.strokeStyle=C.k;cx.lineWidth=2;cx.strokeRect(px+gp-1,py+gp-1,s-2*gp+2,s-2*gp+2)}})});
    cv.onclick=function(e){var r=cv.getBoundingClientRect(),X=e.clientX-r.left,Y=e.clientY-r.top;
      for(var i=0;i<hit.length;i++){var h=hit[i];if(X>=h[0]&&X<h[0]+h[2]&&Y>=h[1]&&Y<h[1]+h[2]){pick=h[3];focus=null;last='';draw();return}}};
    sc.scrollLeft=keepX;
    /* explore: the count, the options, and what you can do with the one you tapped */
    var ex=H('div',{class:'bt-ex'},stage),od=optDrops[mk(M)]||{};
    var cn=H('div',{class:'bt-cnt'},ex,(dl?'<s>'+btFmt(bn)+'</s>':'')+'<b>'+btFmt(mn)+'</b><span>'+esc(M.model)+' builds</span>'+(dl?'<em class="'+(dl<0?'good':'bad')+'">'+(dl>0?'+':'−')+btFmt(Math.abs(dl))+' ('+(dl>0?'+':'−')+Math.abs(pct).toFixed(Math.abs(pct)<1?1:0)+'%)</em>':''));
    var anyD=Object.keys(boxDrops).length||Object.keys(optDrops).some(function(k){return Object.keys(optDrops[k]).length});
    if(anyD){var rb=H('button',{type:'button',class:'bt-reset'},cn,'Reset');rb.onclick=function(){boxDrops={};optDrops={};sel=null;focus=null;draw()}}
    var os=opts(M,{root:root});
    if(os.length){var ow=H('div',{class:'bt-ochips'},ex);
      var LIM=12,more=os.length>LIM+2&&!showAll;os.forEach(function(nm,oi){if(more&&oi>=LIM&&nm!==sel&&!od[nm])return;var n=0;groups(root,[]).forEach(function(g){g.b.forEach(function(x){if(!bOff(M,x.l,x.m)&&has(x.l,x.m,nm))n++})});
        var c=H('button',{type:'button',class:'bt-och'+(sel===nm?' on':'')+(od[nm]===1?' off':'')+(od[nm]===2?' std':''),'aria-pressed':String(sel===nm)},ow,'<b>'+esc(nm)+'</b><span>'+(od[nm]===1?'dropped':od[nm]===2?'standard':btFmt(n))+'</span>');
        c.onclick=function(){sel=sel===nm?null:nm;focus=null;pick=null;draw()}});
      if(os.length>LIM+2){var mb=H('button',{type:'button',class:'bt-och bt-more'},ow,showAll?'<b>Fewer</b>':'<b>+'+(os.length-LIM)+' more</b>');mb.onclick=function(){showAll=!showAll;draw()}}}
    var act=H('div',{class:'bt-act'},ex);
    if(sel){var st=stat(M,T.root),cur=od[sel]||0;
      H('span',{class:'bt-k'},act,'<b>'+esc(sel)+'</b>'+(cur===1?'':' · '+btFmt(st.h)+' of '+btFmt(st.on)+' have it'));
      var sg=H('div',{class:'bt-st',role:'group','aria-label':sel},act);
      [[0,'Optional'],[2,'Standard'],[1,'Drop']].forEach(function(o){var v=o[0],d=v===cur?null:liveAs(M,sel,v)-mn;
        var b=H('button',{type:'button','aria-pressed':String(v===cur)},sg,esc(o[1])+(d!==null?'<i>'+(d>0?'+':d<0?'−':'±')+btFmt(Math.abs(d))+'</i>':''));
        b.onclick=function(){var o2=optDrops[mk(M)]=optDrops[mk(M)]||{};if(v)o2[sel]=v;else delete o2[sel];draw()}})}
    else if(focus){var fn=find(T.root,focus);if(fn){var fs=stat(M,fn),fo=!!boxDrops[key(focus)],fl=focus.slice(3).join(' · ');
      H('span',{class:'bt-k'},act,'<b>'+esc(fl)+'</b>'+(fo?'':' · '+btFmt(fs.on)));
      if(fn.k&&fn.k.length&&!(zoom&&key(zoom)===key(focus))){var zb=H('button',{type:'button',class:'bt-zoom'},act,'Zoom in');zb.onclick=function(){zoom=focus;focus=null;draw()}}
      var db=H('button',{type:'button',class:'bt-drop'+(fo?' back':'')},act,fo?'Bring it back':'Drop branch');
      db.onclick=function(){if(fo)delete boxDrops[key(focus)];else boxDrops[key(focus)]=1;draw()}}}
    else if(pick){var on=pick.l.L.filter(function(p,i){return pick.m>>i&1}).map(function(p){return p.n});
      H('span',{class:'bt-k'},act,'<b>'+esc(pick.l.lp.slice(3).join(' · '))+'</b> · '+(on.length?esc(on.join(', ')):'no packages'))}
    else H('span',{class:'bt-tip'},act,'Tap an option, a box or a square.');
    var gm=M.brand==='Chevrolet';
    noteEl.innerHTML='Source: <a href="'+esc(M.src)+'" target="_blank" rel="noopener">'+(gm?'GM fleet order guide':'Ford order guide')+'</a>, Dec 6, 2026. Main factory packages only'+(M.partial?', partial':'')+'.';
  }
}
function exTraverseX(body,setNote){
  var exh=body.closest&&body.closest('.exhibit');
  if(!exh){exTraverse(body,setNote);return}
  var h3=exh.querySelector('.ex-head h3'),tag=exh.querySelector('.ex-head .tag'),note=exh.querySelector('.ex-note');
  var H0=h3.textContent,T0=tag.textContent;
  var sw0=H('div',{class:'ctrl-row bt-switch'},body),inner=H('div',null,body);
  sw0.appendChild(seg(['Trim the tail','Build tree'],0,function(i){go(i)}));
  function go(i){clearTimers&&clearTimers();inner.innerHTML='';note.textContent='';
    if(i){h3.textContent='Build tree';tag.textContent='Real 2026 data';exBuildTree(inner,setNote,note)}
    else{h3.textContent=H0;tag.textContent=T0;exTraverse(inner,setNote)}}
  go(0);
}
/* ================= Patents (Dec 17): five granted U.S. patents, drawings shown as filed ================= */
var PATS=[
 {no:'9,027,935',g:'US9027935B2',yr:2015,nick:'Gear stop',t:'Gasket with a compression limiter',img:'fig6',ar:1100/776,
  d:'The gear stop. Teeth formed into the layer around each bore keep the seal beads from crushing flat, with no separate ring or weld.',inv:'Marcin Fracz, Jim Zwick, Edward Lesnau IV'},
 {no:'10,119,614',g:'US10119614B2',yr:2018,nick:'Gear stop, layers',t:'Gasket with a compression limiter',img:'p614',ar:734/619,
  d:'The same gear stop, claimed for the stacked sealing layers: the teeth sit just below the two beads, so the beads never bottom out.',inv:'Edward Lesnau IV, Jim Zwick, Marcin Fracz'},
 {no:'8,375,800',g:'US8375800B2',yr:2013,nick:'Sensor gasket',t:'Compression sensor gasket and method of construction',img:'p800',ar:727/1186,
  d:'A pressure sensor threads into the gasket body and seals on a tapered seat, reading pressure right at the joint.',inv:'Edward Lesnau IV, James R. Zwick, Marcin Fracz'},
 {no:'8,371,156',g:'US8371156B2',yr:2013,nick:'Sensor passage',t:'Compression sensor gasket assembly and method of construction',img:'p156',ar:734/535,
  d:'A passage through the gasket carries a removable pressure sensor, so it can be swapped without taking the engine apart.',inv:'David Toth, Bhawani Tripathy, Marcin Fracz, Daniele DeFranceshi'},
 {no:'8,505,922',g:'US8505922B2',yr:2013,nick:'Spiral wound',t:'Bi-metal spiral wound gasket',img:'p922',ar:796/557,
  d:'Two metals wound in a spiral with mica and graphite, to seal hot exhaust joints.',inv:'Joseph Henne, Marcin Fracz, Thomas O. Zurfluh'}];
var PIMG=WORK+'tools/patent/';
var EXT='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9"/></svg>';
function pmask(p,cls,par){return H('div',{class:cls||'pfig-i',role:'img','aria-label':'Patent drawing from US '+p.no+': '+p.t,style:'--src:url("'+PIMG+p.img+'.png");aspect-ratio:'+p.ar},par)}
function exPatents(body,setNote){
  var cur=0,auto=!reduce,top=H('div',{class:'ctrl-row'},body);
  top.appendChild(seg(PATS.map(function(p){return p.nick}),0,function(i){auto=false;show(i)}));
  var area=H('div',{class:'pt-a'},body);
  function show(i){cur=i;var p=PATS[i];area.innerHTML='';
    var f=H('figure',{class:'pfig pt-f'},area);pmask(p,'pfig-i',f);
    H('figcaption',null,f,'<b>'+p.nick+'</b> '+esc(p.d));
    H('p',{class:'plink'},area,'<a href="https://patents.google.com/patent/'+p.g+'/en" target="_blank" rel="noopener">US '+p.no+' · '+esc(p.t)+' '+EXT+'</a><span>Granted '+p.yr+'. Inventors: '+esc(p.inv)+'.</span>');
    var b=body.querySelectorAll('.seg button');b.forEach(function(x,j){x.classList.toggle('on',j===i);x.setAttribute('aria-pressed',j===i?'true':'false')});
    setNote('Drawings from the granted U.S. patents, shown as filed. All five are assigned to Federal-Mogul.')}
  show(0);
  if(auto)every(function(){if(auto)show((cur+1)%PATS.length)},3600);
}
/* card previews (Dec 17): drawn to the card's own size, w x h, wider when the card is wide */
function thPatents(body,w,h){
  var g=H('div',{class:'pt-th'+(w/h>2?' wide':''),style:'height:'+h+'px'},body);
  pmask(PATS[0],'pt-m a',g);pmask(PATS[2],'pt-m b',g);pmask(PATS[4],'pt-m c',g);
  if(w/h>2){pmask(PATS[1],'pt-m d',g);pmask(PATS[3],'pt-m e',g)}
}
/* This website: The Road, with the voiceover reel inset */
function thSite(body,w,h){
  var P=ROOT+'assets/portfolio/feat/';
  var g=H('div',{class:'st-th',style:'height:'+h+'px'},body);
  H('span',{class:'st-s a'},g,'<img src="'+P+'road.webp" alt=""><i>'+MI.road+'The Road</i>');
  H('span',{class:'st-s b'},g,'<img src="'+P+'reel.webp" alt=""><em>'+MI.play+'</em>');
}
/* China talk: the globe slide; a second slide beside it on a wide card */
function thChina(body,w,h){
  var P=ROOT+'assets/portfolio/china/';
  var g=H('div',{class:'cn-th'+(w/h>2?' wide':''),style:'height:'+h+'px'},body);
  H('img',{src:dkSrc(P+'trip'),'data-dk':P+'trip',alt:''},g);if(w/h>2)H('img',{src:dkSrc(P+'cars'),'data-dk':P+'cars',alt:''},g);
}
/* EV app: the laptop view with the phone app beside it */
function thEv(body,w,h){
  var P=ROOT+'assets/portfolio/ev/';
  var g=H('div',{class:'ev-th'+(w/h>2?' wide':''),style:'height:'+h+'px'},body);
  H('img',{class:'lp',src:P+'lp-charge.webp',alt:''},g);H('img',{class:'ph',src:P+'charge.webp',alt:''},g);var fr=H('iframe',{class:'ev-live',src:ROOT+'ev-charging/',title:'',tabindex:'-1','aria-hidden':'true',loading:'lazy'},g);fr.addEventListener('load',function(){evSnapshot();evReconcile([fr],'when','thumb');setTimeout(function(){evReconcile([fr],'when','thumb')},600)});
  if(w/h>2)H('img',{class:'ph p2',src:P+'curves.webp',alt:''},g);
}
var CASES=[
 {id:'pentastar',alias:['engineering','gasket','federal-mogul'],yr:2008.4,yrs:'2007–2011',ch:'eng',short:'Pentastar head gasket',
  logos:[{src:'fm.png'},{src:'chrysler-group.png'}],org:'Federal-Mogul · Chrysler Group',
  title:'3.6L Pentastar V6 head gasket',tag:'Public figures',
  thesis:'Designed the head gasket at the supplier, then owned Pentastar sealing parts from inside Chrysler.',
  gap:'An earlier Pentastar head gasket design was cracking from fatigue during development.',
  role:'Product engineer at Federal-Mogul, then design release engineer for powertrain sealing at Chrysler Group.',
  mech:'Designed a new multi-layer steel gasket, proved it on the thermal pulsator and took it to production. At Chrysler, stopped a plant over a rear main seal quality spill.',
  win:'The engine passed 10 million built by 2019, across 16 models. One global head gasket strategy for Chrysler and Fiat saved $700k a year.',
  figs:[['10M+','engines built by 2019'],['16','models'],['$700k','a year saved']],
  ex:'Engines built',fn:exPentastarVol,th:thPentastar,road:'federal-mogul',
  flow:['Fatigue cracks','New multi-layer steel design','Thermal pulsator proof','Production','Global sourcing']},
 {id:'patents',alias:['patent','gear-stop','gearstop','inventor'],yr:2010.4,yrs:'2008–2012',ch:'eng',short:'Five patents',
  logos:[{src:'fm.png'}],org:'Federal-Mogul · named inventor',
  title:'Five U.S. gasket patents',tag:'Granted',
  thesis:'Five U.S. patents from my engineering years, led by the gear stop: a head gasket idea that took out a part and a weld.',
  gap:'Multi-layer head gaskets used a separate stopper ring, laser welded in place, to keep the seal beads from crushing flat. One more part, one more operation and a fixed height.',
  role:'Named inventor on all five. I brought the ideas and took each one through design, test and filing with Federal-Mogul colleagues.',
  mech:'The gear stop forms a ring of teeth into the gasket layer itself, right around each cylinder bore. Two more patents put a pressure sensor inside the gasket, and one winds two metals into a spiral gasket for hot exhaust joints.',
  win:'Granted 2013 to 2018. The gear stop removed a part and a laser weld, and let the crush height be tuned around each bore.',
  figs:[['5','U.S. patents'],['−1','part and weld'],['2013–18','granted']],
  ex:'The drawings',fn:exPatents,th:thPatents,road:'federal-mogul',
  flow:['The idea','Sketch','Prototype','Test','File','Granted']},
 {id:'map',alias:['ross','ideaconnection','mba'],yr:2012.8,yrs:'Fall 2012',ch:'edu',short:'Ross MAP',
  logos:[{src:'ross.png',keep:1},{src:'ideaconnection.png',color:1}],org:'Michigan Ross · IdeaConnection',
  title:'Market entry for an open innovation firm',tag:'Illustrative',
  thesis:'A consulting engagement for a firm with 40,000+ experts: which market to enter next, when, and how.',
  gap:'IdeaConnection, an open innovation firm in Victoria, British Columbia, needed to choose its next target market and how to enter it.',
  role:'MBA consultant on a three-person team. Owned client communications and the final report.',
  mech:'Primary interviews and a survey, a week on site with the client, then Five Forces, SWOT, VRIO and risk analysis feeding a weighted decision matrix.',
  win:'A board-style recommendation to the CEO, VP and faculty: target vertical, timing, path and positioning. The client: “It was definitely a great experience working with your team.”',
  figs:[['1 week','on site with the client'],['5','strategy analyses'],['1','board-style readout']],
  ex:'Weighted decision matrix',fn:exMAP,road:'ross',
  flow:['Scope','Primary research','Strategic analysis','Decision matrix','Board readout']},
 {id:'traverse',alias:['complexity','build-complexity'],yr:2015,yrs:'2014–2015',ch:'prod',short:'Build complexity tool',
  logos:[{src:'chevrolet.png'}],org:'Chevrolet Traverse · GM',
  title:'Build complexity tool',tag:'Synthetic data',
  thesis:'Showed which build combinations buyers actually picked, and which ones they skipped.',
  gap:'The Chevrolet Traverse carried more build combinations than buyers used, adding cost without adding sales.',
  role:'Product marketing for the Traverse.',
  mech:'Built a tool that ranked every combination by take rate, exposed the long tail and modeled what trimming it would touch.',
  win:'Cut 2016 Traverse build combinations by 10%. A “starting at” trim lifted consideration 6% at launch, and the Graphite Edition was added.',
  figs:[['10%','fewer build combinations'],['+6%','consideration at launch'],['1','new edition']],
  ex:'Trim the tail',fn:exTraverseX,road:'traverse',
  flow:['Every combination','Take rate per combination','Long tail exposed','Trim plan','Leaner 2016 lineup']},
 {id:'harness',alias:['trailblazer','encore','trailblazer-encore'],yr:2019.7,yrs:'2019–2020',ch:'prod',short:'Harness supply tool',
  logos:[{src:'buick.png'},{src:'chevrolet.png'}],org:'Buick Encore GX · Chevrolet Trailblazer',
  title:'Two launches through a harness squeeze',tag:'Synthetic data',
  thesis:'A complexity tool matched builds to demand and to the wire harnesses that were actually available.',
  gap:'Two new crossovers needed test, launch and show vehicles on schedule, while wire harness supply could not cover every build.',
  role:'Product manager for both vehicles, from plan to launch.',
  mech:'Built a complexity tool that matched builds to demand and to harness supply, so the right vehicles were built first. Used off-line paint so the show cars made their dates.',
  win:'Show cars arrived on time and under budget. Added the Encore GX ST Black Roof Package within 6 months.',
  figs:[['2','vehicle launches'],['On time','show cars, under budget'],['6 mo','to a new package']],
  ex:'Builds against harness supply',fn:exHarness,road:'trailblazer-encore',
  flow:['Demand by build','Harness supply by week','Match','Build sequence','Launch and show cars']},
 {id:'ota',alias:['case-ota','trial','connected','adas-trial','super-cruise'],yr:2021.1,yrs:'2020–2022',ch:'dig',short:'ADAS upgrade trial',
  logos:[{src:'generalmotors.png',sq:1}],org:'Connected & OTA services · GM',
  title:'Selling driver assist after the sale',tag:'Synthetic data',
  thesis:'Over-the-air updates let GM sell features after the sale. I built the case for which ones, and won approval to test it in market.',
  gap:'OTA made feature revenue after the sale possible, but no one had proven which features customers would pay for, at what price, after what trial.',
  role:'Business strategy for connected services. Grew the team from 2 to 7 across five value streams.',
  mech:'Trial and pricing models for paid ADAS digital enhancements, plus the Super Cruise monetization strategy across every GM brand in North America, then for Ultra Cruise.',
  win:'Executive approval for an in-market trial of paid ADAS digital enhancements, a high-margin ~$30M revenue opportunity.',
  figs:[['~$30M','high-margin opportunity'],['2 → 7','strategy team'],['5','value streams']],
  ex:'Trial length model',fn:exTrial,road:'connected',
  flow:['Feature roadmap','Trial design','Pricing','Executive approval','In-market trial']},
 {id:'org',alias:['saic-gm','shanghai','software-org'],yr:2022.6,yrs:'2022–2025',ch:'dig',short:'SAIC-GM software org',
  logos:[{src:'sgm.png',color:1}],org:'SAIC-GM · Shanghai',
  title:'Standing up a JV software org',tag:'Illustrative',
  thesis:'Helped form SAIC-GM’s ~2,500-person software and digital business team, built for China’s speed and cost.',
  gap:'To compete with Chinese automakers, the joint venture needed its own software and digital business, with buy-in from both parent companies.',
  role:'Deputy Director, Software Strategy. Co-led a 49-person strategy, data insights and software research team.',
  mech:'Benchmarked peers, shaped the structure through negotiations, and carried it through approval by the GM, SAIC and SAIC-GM boards.',
  win:'The ~2,500-person software and digital business team was formed.',
  figs:[['~2,500','software and digital team'],['49','person team, co-led'],['3','board approvals']],
  ex:'From benchmark to team',fn:exOrg,road:'shanghai',
  flow:['Benchmark','Negotiate','Three board approvals','Team formed','Strategy team co-led']},
 {id:'research',alias:['case-jv','jv','driver-assist','l2'],yr:2023.9,yrs:'2022–2025',ch:'dig',short:'Driver-assist research',
  logos:[{src:'sgm.png',color:1}],org:'SAIC-GM · Shanghai',
  title:'What Chinese drivers will pay for',tag:'Synthetic data',
  thesis:'Multi-city consumer research became the pitch behind a nine-figure driver-assist investment.',
  gap:'In China, technology had become the new luxury. The JV needed proof of which driver-assist features buyers would pay for before it committed.',
  role:'Co-designed the study with the SAIC-GM and GM China market research teams, then managed the specialist China research firm that ran it, from scope to invoices. Built the pitch, and shaped an AI “Model Integrator” strategy for voice and vision in the cockpit.',
  mech:'The research firm ran multi-city consumer research to our design: willingness to pay feature by feature, from highway assist to city navigation, split by city tier. I turned the results into the investment case.',
  win:'The research and pitch supported a nine-figure L2++ driver-assist investment.',
  figs:[['9-figure','investment supported'],['L2++','driver-assist scope'],['Multi-city','consumer research']],
  ex:'Willingness to pay',fn:exResearch,road:'shanghai',
  flow:['Study designed with market research teams','Specialist firm runs the fieldwork','Willingness to pay by city tier','Investment case and pitch','Funding supported']},
 {id:'export',alias:['case-export','onstar','onstar-international','overview','work','top'],yr:2025.1,yrs:'2025–2026',ch:'dig',short:'OnStar export services',
  logos:[{src:'generalmotors.png',sq:1},{src:'onstar.png',sq:1}],org:'OnStar International · GM',
  title:'Connected services for China\u2011built exports',tag:'Illustrative',
  thesis:'Built in China, launched worldwide, planned in Detroit.',
  gap:'China-built Chevrolet and Cadillac exports were heading to eight regions, each with its own carriers, rules and timing, and no single plan for which services shipped where.',
  role:'Owned OnStar connected services commercialization for exports from SAIC-GM and SAIC-GM-Wuling, aligning OnStar, GM’s regions, two Chinese JVs and SAIC (Maxus).',
  mech:'One rollout path per region: capability, service catalog, price and package, carrier and data, launch. A global L2 to L2++ workshop in August 2026 kept driver assist in scope.',
  win:'Supported transfer prices for connected services on 3 launch vehicles, from an export plan spanning the Chevrolet Aveo, Spark EUV and Captiva and the Cadillac XT5.',
  figs:[['8','export regions'],['3','launch vehicles priced'],['2 JVs','plus SAIC aligned']],
  ex:'The export network',fn:exExport,road:'onstar',
  flow:['Capability','Service catalog','Price and package','Carrier and data','Launch']},
 {id:'pmv',alias:['case-pmv','portfolio-made-visible','marcin-hub'],yr:2026.1,yrs:'2026',ch:'dig',short:'Portfolio Made Visible',
  logos:[{src:'generalmotors.png',sq:1},{src:'onstar.png',sq:1}],org:'OnStar International · GM',
  title:'Portfolio Made Visible',tag:'Synthetic data',
  thesis:'Any market, any model year, any gap in the export portfolio, in seconds instead of days.',
  gap:'“What launches where, with which features, and when?” took days of deck requests and spreadsheet pulls.',
  role:'Built it solo and unprompted, first for my own work, then as a production app for peers. To stand it up I learned to brief and steer AI agents, turn a plan into rules as code, and ship every release through one gate.',
  mech:'The export plan of record becomes rules as code. Pick a market and year to see every launch, its package and its readiness, with gaps flagged. Every release passes one gate: test, commit, deploy, verify live.',
  win:'Later learned GM had retired a costly predecessor. This one outperformed it at a fraction of the legacy cost, and spread by word of mouth up to VPs.',
  figs:[['200+','programs'],['50+','markets'],['40+','monthly users']],
  more:[{t:'Open the app',d:'Live now. Drag a launch, ask a question, watch the gaps light up.',h:'pmv/?ref=portfolio',hot:1,em:'Live',i:'play'}],
  ex:'The planner',fn:exPMV,road:'onstar',
  flow:['Plan of record','Rules as code','Market and year view','Gaps flagged','Shared up the chain']},
 {id:'site',alias:['website','this-website','marcinfracz','games','game'],yr:2026.6,yrs:'2026',ch:'dig',short:'This website',
  logos:[{mono:'.ai'}],org:'marcinfracz.ai · built solo',
  title:'This website',tag:'Live',
  thesis:'Business sense plus AI tools: from an idea to a live site that tells my story, in my own name.',
  gap:'A CV says what I did. It can’t show that I can take an idea from zero to something live that people use.',
  role:'Owned it end to end: the story, the brief and every approval, plus the tools I had to learn to build it.',
  mech:'My own domain, hosting on GitHub Pages and every change saved in GitHub. Claude, Copilot and Grok write the code, ElevenLabs voices the tour, Three.js runs the 3D drive, and analytics show what visitors read.',
  win:'Send a link, not a deck: one site that tells the career story and shows the work, on a laptop, tablet or phone.',
  figs:[['Solo','idea to live site'],['4','game modes'],['3','screens: laptop, tablet, phone']],
  more:[{t:'Games',d:'A driving game I built. Raceway, Free play, City Chase, Field notes.',h:'drive.html?play',hot:1,i:'game'},
        {t:'The Road',d:'The career as a drive, with a narrated tour.',h:'road.html',i:'road'},
        {t:'Meet Marcin',d:'The animated reel.',h:'reel.html',i:'play'},
        {t:'Career timeline',d:'Every role on one line.',h:'work/timeline.html',i:'line'}],
  ex:'The building blocks',fn:exSite,th:thSite,road:'onstar',
  flow:['The story','Domain','Build with AI','Voice and 3D','Publish','Measure']},
 {id:'ev',alias:['ev-charging','charging','ev-app'],yr:2026.95,yrs:'Dec 2026',ch:'dig',short:'EV charging app',
  logos:[{mono:'EV'}],org:'marcinfracz.ai · built solo',
  title:'EV charging app',tag:'Live',
  thesis:'A real home-charging question, turned into a product I specified, directed and shipped in one evening.',
  gap:'EV owners guess what a charge will cost and when it will finish. The rate plan, the charger and the car all change the answer.',
  role:'Product owner: found the problem, wrote the spec, directed the design through each round and checked the hardware facts myself.',
  mech:'A phone and web app built on EPA FuelEconomy.gov data for 1,171 US EV versions, 2022 to 2026. It works out cost, time and miles on DTE rates, picks the cheapest hour, compares EVs with each other and with gas cars, and maps my GM Energy vehicle-to-home setup.',
  win:'Live the same evening at marcinfracz.ai/ev-charging. It installs on a phone like an app and answers “charge now or wait?” on one screen.',
  figs:[['1 night','idea to live app'],['1,171','EV versions'],['35','brands']],
  more:[{t:'Open the app',d:'Live now. On a phone, add it to your Home Screen.',h:'ev-charging/',hot:1,em:'Live',i:'bolt'}],
  ex:'The app',fn:exEv,th:thEv,road:'onstar',
  flow:['The question','Spec','EPA data','Design rounds','Check the hardware','Ship']},
 {id:'china',alias:['china-talk','shanghai-talk','talk'],yr:2026.96,yrs:'Dec 2026',ch:'dig',short:'China talk',
  logos:[{mono:'CN'}],org:'marcinfracz.ai · a talk for kids',
  title:'Shanghai and the cars of the future',tag:'Talk',
  thesis:'Three years of China car research, turned into a talk kids can follow, tap and vote on.',
  gap:'In China, technology is the new luxury. Most people here have never seen those cars, and a deck of specs loses a young audience in a minute.',
  role:'Wrote the story, chose the cars and the facts, and directed the design and motion with AI, round by round, to present it in person.',
  mech:'An interactive slide show in the browser: the flight from Detroit to Shanghai on a globe, old luxury versus new, a tap-to-explore car lineup, the auto show halls drawn to scale, my own show videos, and a live vote on which features to bring to the US.',
  win:'Runs full screen on any projector or laptop, with presenter notes. The audience does the work: they guess, tap and vote.',
  figs:[['3 years','in Shanghai'],['5x','a Detroit show'],['129','China EV brands']],
  more:[{t:'Open the talk',d:'The slides, live. Tap Next or use the arrow keys.',h:'talks/china/?ref=portfolio',hot:1,em:'Live',i:'play'}],
  ex:'The talk',fn:exChina,th:thChina,road:'shanghai',
  flow:['The question','Story','Facts','Design rounds','Motion','Present']},
 {id:'kit',alias:['tools','more','habits','contact','talk','ai','builder'],yr:2027.1,yrs:'2025–now',ch:'dig',short:'The builder’s kit',
  logos:[{mono:'AI'}],org:'Built with AI agents',
  title:'The builder’s kit',tag:'Live and illustrative',
  thesis:'When a team keeps asking the same question, build the tool that answers it.',
  gap:'A global team across time zones kept re-asking the same planning questions, and every answer became a new deck.',
  role:'Self-taught builder. Every tool goes through one loop with AI agents, and I own the brief, the approval and the score.',
  mech:'Single-file apps that open from a link: a portfolio planner, a rollout Gantt, an ADAS workshop app, a meeting planner, narrated demo films, close-out workflows, and this website.',
  win:'11 AI-built apps grew by word of mouth to 40+ monthly users, up to VP level.',
  figs:[['11','AI-built apps'],['40+','monthly users'],['7','step loop']],
  ex:'How I build',fn:exKit,road:'onstar',
  flow:['Brief','Plan','Approve','Build','Score','Fix','Checkpoint']}
];


/* ================= v2 (Dec 3): shared bits ================= */
var CH={eng:'var(--c-eng)',edu:'var(--c-edu)',prod:'var(--c-prod)',dig:'var(--c-dig)'};
var Y0=2006,Y1=2028.2;
function pct(y){return (y-Y0)/(Y1-Y0)*100}
var ERAS=[['eng',2006.2,2011.6],['edu',2011.75,2014.45],['prod',2014.6,2020.0],['dig',2020.15,2027.9]];
function toolHref(c){return WORK+'tools/'+c.id+'.html'}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function logosHTML(c){return c.logos.map(function(l){if(l.mono)return '<span class="mono">'+l.mono+'</span>';var img='<img src="'+ROOT+'assets/road/logos/'+l.src+'" alt=""'+(l.sq?' class="sq"':l.keep?' class="keep"':'')+'>';return l.color?'<span class="chip">'+img+'</span>':img}).join('')}
var MI={game:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 8h10a4 4 0 0 1 4 4v1.5a3 3 0 0 1-5.4 1.8L14.5 14h-5l-1.1 1.3A3 3 0 0 1 3 13.5V12a4 4 0 0 1 4-4z"/><path d="M7.5 10.5v3M6 12h3"/></svg>',
  road:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 3L5 21M15 3l4 18M12 5v2M12 11v2M12 17v2"/></svg>',
  play:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>',
  bolt:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M13 2L4 14h7l-1 8 9-12h-7z"/></svg>',
  line:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3 12h18"/><circle cx="7" cy="12" r="2"/><circle cx="13" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg>'};
function moreHTML(c){if(!c.more)return '';var AR='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';return '<div class="more"><span class="k">Inside this site</span><div class="more-g">'+c.more.map(function(m){return '<a class="more-a'+(m.hot?' hot':'')+'" href="'+ROOT+m.h+'"><span class="more-i">'+(MI[m.i]||'')+'</span><span class="more-t"><b>'+esc(m.t)+(m.hot?'<em>'+(m.em||'Play')+'</em>':'')+'</b><small>'+esc(m.d)+'</small></span><span class="more-go">'+AR+'</span></a>'}).join('')+'</div></div>'}
function figsHTML(c){return '<div class="figs">'+c.figs.map(function(f){return '<div class="fig"><b'+(f[0].length>6?' class="lg"':'')+'>'+esc(f[0])+'</b><span>'+esc(f[1])+'</span></div>'}).join('')+'</div>'}
var ICO={next:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"/></svg>',
  l:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>',
  r:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>',
  play:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>',
  pause:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg>',
  zin:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5M8 11h6M11 8v6"/></svg>',
  zout:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5M8 11h6"/></svg>'};
/* the arrow, era bands, ticks and years (HTML, positioned in %, so it can zoom without redrawing) */
function axisHTML(full){var h='';ERAS.forEach(function(e,k){h+='<i class="seg" style="--c:'+CH[e[0]]+';left:'+pct(e[1])+'%;width:'+(pct(e[2])-pct(e[1]))+'%"></i>'});
  h+='<i class="head" style="--c:'+CH.dig+'"></i>';
  (full?[2007,2010,2013,2016,2019,2022,2025]:[2007,2013,2019,2025]).forEach(function(y){h+='<span class="yr" style="left:'+pct(y)+'%">'+y+'</span>'});
  h+='<span class="yr end" style="left:100%">Now</span>';return h}
function edge(p){return p<9?' l':p>91?' r':''}
  function medge(p){return p<30?' l':p>70?' r':''}
function themeBtn(){var b=$('#themeBtn');if(b)b.addEventListener('click',function(){var d=root.getAttribute('data-theme')!=='dark';root.setAttribute('data-theme',d?'dark':'light');try{var k='mf-site-prefs-v7',q=JSON.parse(localStorage.getItem(k)||'{}');q.dark=d;localStorage.setItem(k,JSON.stringify(q));localStorage.removeItem('bb-theme')}catch(e){}})}

/* ================= launch page (v3): the tools, with a slim career line above them ================= */
/* Dec 17: phone showcase strip. Swipes on its own, stops for good once touched. */
function featStrip(motion){
  var F=ROOT+'assets/portfolio/',S=[
    {h:WORK+'tools/china.html',k:'Live talk · Dec 2026',t:'Shanghai and the cars of the future',m:'<img src="'+dkSrc(F+'china/trip')+'" data-dk="'+F+'china/trip" alt="" loading="lazy">'},
    {h:ROOT+'reel.html',k:'Video · voiceover',t:'Meet Marcin: my story in one minute',m:'<video src="'+F+'feat/reel-clip.mp4" poster="'+F+'feat/reel.webp" muted loop playsinline preload="metadata"></video><em>'+MI.play+'</em>'},
    {h:ROOT+'road.html',k:'3D · interactive',t:'The Road: drive or fly through my career',m:'<img src="'+F+'feat/road.webp" alt="" loading="lazy">'},
    {h:WORK+'tools/ev.html',k:'Live app · installable',t:'EV charging: charge now or wait?',m:'<span class="fs-ev"><img class="lp" src="'+F+'ev/lp-charge.webp" alt="" loading="lazy"><img class="ph" src="'+F+'ev/charge.webp" alt="" loading="lazy"></span>'},
    {h:WORK+'tools/patents.html',k:'Five U.S. patents',t:'The gear stop and the drawings behind it',m:'<span class="fs-pt"></span>'}];
  var lead=$('.lead');if(!lead)return;
  var sec=H('section',{class:'fstrip','aria-label':'Featured work'},null);lead.parentNode.insertBefore(sec,lead.nextSibling);
  var sc=H('div',{class:'fs-sc'},sec),dots=H('div',{class:'fs-dots','aria-hidden':'true'},sec);
  var slides=S.map(function(x,i){var a=H('a',{class:'fs-a',href:x.h},sc,'<span class="fs-m">'+x.m+'</span><span class="fs-t"><small>'+esc(x.k)+'</small><b>'+esc(x.t)+'</b></span>');H('i',null,dots);return a});
  var pt=$('.fs-pt',sec);if(pt&&typeof PATS!=='undefined'){pmask(PATS[0],'pt-m a',pt);pmask(PATS[2],'pt-m b',pt);pmask(PATS[4],'pt-m c',pt)}
  var vid=$('video',sec),cur=0,user=false;if(vid)vid.muted=true;
  function mark(){var w=slides[0].offsetWidth+12,k=Math.round(sc.scrollLeft/(w||1));k=Math.max(0,Math.min(S.length-1,k));cur=k;
    [].forEach.call(dots.children,function(d,j){d.classList.toggle('on',j===k)});
    if(vid){if(k===1&&motion){var p=vid.play();if(p&&p.catch)p.catch(function(){})}else vid.pause()}}
  sc.addEventListener('scroll',function(){clearTimeout(sc._t);sc._t=setTimeout(mark,80)},{passive:true});
  ['pointerdown','touchstart','wheel','keydown'].forEach(function(e){sec.addEventListener(e,function(){user=true},{passive:true})});
  mark();
  if(motion)setInterval(function(){if(user||document.hidden)return;var r=sec.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;
    var n=(cur+1)%S.length;sc.scrollTo({left:slides[n].offsetLeft-slides[0].offsetLeft,behavior:'smooth'})},3200);
}
function launch(){
  var ct=$('#ct'),grid=$('#tgrid'),N=CASES.length,motion=!reduce;
  var from=-1;try{var f=new URLSearchParams(location.search).get('from');from=CASES.findIndex(function(c){return c.id===f})}catch(e){}
  ct.innerHTML='<div class="reveal">'+axisHTML(true)+'</div>';
  function del(c){return Math.round(180+pct(c.yr)*13)+'ms'}
  var dots=CASES.map(function(c,i){
    var a=H('a',{class:'tdot'+edge(pct(c.yr)),href:toolHref(c),style:'left:'+pct(c.yr)+'%;--c:'+CH[c.ch]+';--d:'+del(c),'aria-label':(i+1)+'. '+c.short+', '+c.yrs},ct,
      '<b>'+(i+1)+'</b><span class="tip">'+esc(c.short)+' <small>'+esc(c.yrs)+'</small></span>');
    a.addEventListener('mouseenter',function(){hl(i)});a.addEventListener('mouseleave',function(){hl(-1)});
    a.addEventListener('focus',function(){hl(i)});a.addEventListener('blur',function(){hl(-1)});
    return a});
  /* Dec 17: the showcase pieces get a wide card on laptops (wide set changes with the column count) */
  var FEAT={china:'f6 f4',site:'f6 f4 f3',ev:'f6',patents:'f6'};
  var lis=[];
  var cards=CASES.map(function(c,i){
    var li=H('li',{class:FEAT[c.id]||'',style:'--c:'+CH[c.ch]+';--d:'+del(c)},grid);lis.push(li);
    var a=H('a',{class:'tcard',href:toolHref(c)},li,
      '<span class="tc-th" aria-hidden="true"><span class="tc-s" inert></span></span>'+
      '<span class="tc-b"><span class="tc-m"><i>'+String(i+1).padStart(2,'0')+'</i>'+esc(c.yrs)+'</span><b class="tc-t">'+esc(c.short)+'</b></span>'+
      '<span class="tc-f"><b>'+esc(c.figs[0][0])+'</b> '+esc(c.figs[0][1])+'</span>');
    a.addEventListener('mouseenter',function(){hl(i)});a.addEventListener('mouseleave',function(){hl(-1)});
    a.addEventListener('focus',function(){hl(i)});a.addEventListener('blur',function(){hl(-1)});
    return a});
  function hl(i){var k=i<0?from:i;dots.forEach(function(d,j){d.classList.toggle('on',j===k)});cards.forEach(function(c,j){c.classList.toggle('on',j===k&&i<0)})}
  hl(-1);
  /* Dec 17: newest first by default, with a switch like the career timeline's (saved per device) */
  var OK='mf-tools-order',REV=true;try{REV=localStorage.getItem(OK)!=='old'}catch(e){}
  var orow=H('div',{class:'ord-row'},null);grid.parentNode.insertBefore(orow,grid);
  var ob=H('button',{type:'button',class:'order-btn'},orow);
  function order(){(REV?lis.slice().reverse():lis).forEach(function(li,k){grid.appendChild(li)});
    lis.forEach(function(li,i){li.style.setProperty('--d',REV?Math.round(160+(lis.length-1-i)*70)+'ms':del(CASES[i]))});
    ob.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4v16M3 16l4 4 4-4M17 20V4M13 8l4-4 4 4"/></svg>'+(REV?'Newest first':'Oldest first');
    ob.setAttribute('aria-label',REV?'Showing newest first. Switch to oldest first':'Showing oldest first. Switch to newest first')}
  order();
  ob.addEventListener('click',function(){REV=!REV;try{localStorage.setItem(OK,REV?'new':'old')}catch(e){}order();setTimeout(fit,0)});
  /* Dec 17: on phones, a strip of the strongest previews rotates above the timeline */
  if(phone())featStrip(motion);
  /* the intro: the arrow draws itself left to right, and each tool pops up as the line reaches it */
  if(motion){ct.classList.add('intro');grid.classList.add('intro');setTimeout(function(){ct.classList.remove('intro');grid.classList.remove('intro')},2600)}
  /* each card shows its own exhibit, drawn once and held still (no motion inside the cards) */
  reduce=true;
  var W=VW(),RW=[];
  function thumb(i,r){var c=CASES[i],s=$('.tc-s',cards[i]);s.innerHTML='';RW[i]=r;
    if(c.th){var w=Math.round((W+32)*r),h=Math.round((W+32)*.625);var inner=H('div',{class:'tc-x',style:'width:'+w+'px;height:'+h+'px;padding:0'},s);try{c.th(inner,w,h)}catch(e){}}
    else{var inner2=H('div',{style:'width:'+W+'px'},s);try{c.fn(inner2,function(){})}catch(e){}}}
  cards.forEach(function(a,i){thumb(i,1)});
  setTimeout(function(){clearTimers()},1200);
  function isWide(li){var cs=getComputedStyle(li);return (cs.gridColumnStart+cs.gridColumnEnd).indexOf('span')>=0}
  function fit(){var base=null;cards.forEach(function(a){var li=a.parentNode;if(!base&&!isWide(li))base=$('.tc-th',a)});
    var bw=base?base.clientWidth:200,sc=bw/(W+32),hh=base?base.clientHeight:0;
    cards.forEach(function(a,i){var th=$('.tc-th',a);var wide=isWide(a.parentNode);
      th.style.height=wide&&hh?hh+'px':'';th.style.aspectRatio=wide&&hh?'auto':'';
      if(CASES[i].th){var r=wide?th.clientWidth/bw:1;if(Math.abs(r-(RW[i]||1))>.04)thumb(i,r)}
      var s=$('.tc-s',a);
      var k=sc;if(wide&&hh&&!CASES[i].th)k=Math.min(th.clientWidth/(s.offsetWidth||1),hh/(s.offsetHeight||1));
      var off=wide&&!CASES[i].th?Math.max(0,(th.clientWidth-s.offsetWidth*k)/2):0;
      s.style.setProperty('--sc',k);s.style.left=off+'px';s.style.transform='scale('+k+')'})}
  fit();var rt;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(fit,120)});
  if(from>=0)setTimeout(function(){cards[from].scrollIntoView({block:'center',behavior:motion?'smooth':'auto'})},motion?700:0);
}

/* ================= one tool page ================= */
function toolPage(id){
  var i=CASES.findIndex(function(c){return c.id===id});if(i<0)i=0;var c=CASES[i],N=CASES.length;
  var nx=CASES[(i+1)%N],pv=CASES[(i-1+N)%N];
  /* the mini timeline, upper right */
  var mini=$('#mini');
  var dots=CASES.map(function(d,k){return '<a class="mdot'+(k===i?' on':'')+medge(pct(d.yr))+'" href="'+toolHref(d)+'" style="left:'+pct(d.yr)+'%;--c:'+CH[d.ch]+'" aria-label="'+esc(d.short)+', '+esc(d.yrs)+'"'+(k===i?' aria-current="page"':'')+'><span class="tip'+(k===i?' keep':'')+'">'+esc(d.short)+'<small>'+esc(d.yrs)+'</small></span></a>'}).join('');
  mini.innerHTML='<a class="icon-btn" href="'+toolHref(pv)+'" aria-label="Previous tool: '+esc(pv.short)+'">'+ICO.l+'</a><div class="mini-t">'+axisHTML(false)+dots+'</div><a class="icon-btn" href="'+toolHref(nx)+'" aria-label="Next tool: '+esc(nx.short)+'">'+ICO.r+'</a>';
  $('#backN').textContent=(i+1)+' of '+N;
  var caseEl=$('#case');
  caseEl.innerHTML=
   '<div class="c-left">'+
     '<div class="org"><span class="logos">'+logosHTML(c)+'</span><span class="meta">'+esc(c.org)+'<br>'+esc(c.yrs)+'</span></div>'+
     '<h1>'+esc(c.title)+'</h1><p class="thesis">'+esc(c.thesis)+'</p>'+
     '<ol class="steps">'+
       '<li><span class="n">1</span><span class="k">The gap</span><p>'+esc(c.gap)+'</p></li>'+
       '<li><span class="n">2</span><span class="k">My role</span><p>'+esc(c.role)+'</p></li>'+
       '<li><span class="n">3</span><span class="k">The mechanism</span><p>'+esc(c.mech)+'</p></li>'+
       '<li class="win"><span class="n">4</span><span class="k">The decision</span><p>'+esc(c.win)+'</p></li>'+
     '</ol>'+figsHTML(c)+moreHTML(c)+
   '</div>'+
   '<div class="c-right"><section class="exhibit" aria-label="'+esc(c.ex)+'"><div class="ex-head"><h3>'+esc(c.ex)+'</h3><span class="tag">'+esc(c.tag)+'</span></div><div class="ex-body" id="exBody"></div><p class="ex-note" id="exNote"></p></section>'+
   '<div class="flow"><span class="k">How it works</span><ol>'+c.flow.map(function(f){return '<li>'+esc(f)+'</li>'}).join('')+'</ol></div></div>';
  function ex(){clearTimers();var b=$('#exBody');b.innerHTML='';var note=$('#exNote');c.fn(b,function(t){note.textContent=t})}
  ex();
  $('#pager').innerHTML='<a class="pr" href="'+toolHref(pv)+'">Previous<b>← '+esc(pv.short)+'</b></a><a class="all" href="'+WORK+'tools.html?from='+c.id+'">Portfolio</a><a class="nx" href="'+toolHref(nx)+'">Next<b>'+esc(nx.short)+' →</b></a>';
  $('#backA').href=WORK+'tools.html?from='+c.id;
  addEventListener('keydown',function(e){if(e.altKey||e.ctrlKey||e.metaKey)return;if(e.target.closest&&e.target.closest('input,textarea,select,button,[role=group]'))return;if(e.key==='ArrowRight')location.href=toolHref(nx);else if(e.key==='ArrowLeft')location.href=toolHref(pv)});
  var lastPhone=phone(),rt;addEventListener('resize',function(){clearTimeout(rt);rt=setTimeout(function(){if(phone()!==lastPhone){lastPhone=phone();ex()}},150)});
}

/* inside the Desktop or Road window, moving between Tools I Built pages stays in that window
   (this runs before top-nav.js, which would otherwise open each one as a new tab) */
if(window.parent!==window)addEventListener('click',function(e){
  if(e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  var a=e.target.closest&&e.target.closest('a[href]');if(!a||a.target==='_top'||a.target==='_blank')return;
  var u;try{u=new URL(a.getAttribute('href'),location.href)}catch(err){return}
  if(u.origin!==location.origin)return;
  var w=new URL(WORK,location.href).pathname;
  if(u.pathname===w+'tools.html'||u.pathname===w+'brag-book.html'||u.pathname.indexOf(w+'tools/')===0)e.stopImmediatePropagation();
},true);
themeBtn();
var pg=document.body.getAttribute('data-page');
if(pg==='launch')launch();else if(pg==='tool')toolPage(document.body.getAttribute('data-tool'));

/* ================= This website: the building blocks, stacked from the ground up ================= */
function exSite(body,setNote){
  var L=[['Live','What makes it real',[['marcinfracz.ai','my own domain'],['GitHub Pages','hosting'],['Analytics','Cloudflare and Clarity']]],
         ['Code','Saved and shipped',[['GitHub','every change saved'],['HTML, CSS, JS','no framework'],['Three.js','the 3D drive']]],
         ['AI tools','What I learned to use',[['Claude','builds and reviews'],['Copilot','code help'],['Grok','first drafts'],['ElevenLabs','the voiceovers']]],
         ['What you see','The pages',[['Home'],['The Road'],['Meet Marcin','animated reel'],['Career timeline'],['Portfolio'],['Games','4 game modes',1]]]];
  var NOTE=['The foundation: a domain in my name, hosting and analytics, all set up myself.','Every change is saved in GitHub, so any version can come back in seconds.','The AI tools do the typing. The brief, the judgment and the approval are mine.','What a visitor sees: the career story, the tools, and a game I built for fun.'];
  var st=H('div',{class:'stk'},body),rows=[];
  for(var i=L.length-1;i>=0;i--){var l=L[i];
    var r=H('button',{type:'button',class:'stk-r','data-k':i,style:'--d:'+(i*220)+'ms'},st,
      '<span class="stk-h"><b>'+esc(l[0])+'</b><small>'+esc(l[1])+'</small></span><span class="stk-c">'+
      l[2].map(function(c){return '<span class="stk-b'+(c[2]?' hot':'')+'"><b>'+esc(c[0])+'</b>'+(c[1]?'<small>'+esc(c[1])+'</small>':'')+'</span>'}).join('')+'</span>');
    rows[i]=r;(function(k){r.addEventListener('click',function(){pick(k)});r.addEventListener('mouseenter',function(){pick(k)})})(i)}
  H('div',{class:'stk-top'},st,'<b>The story first:</b> business sense decides what to build');
  st.insertBefore(st.lastChild,st.firstChild);
  function pick(k){rows.forEach(function(r,j){r.classList.toggle('on',j===k)});setNote(NOTE[k])}
  if(!reduce){st.classList.add('grow');var k=0;later(function(){every(function(){pick(k);k=(k+1)%L.length},2200);pick(0)},1100)}
  else pick(3);
}

/* ev-preview-driver:start -- shared by the portfolio showcase and the apps tile.
   One authoritative step drives both frames. A single fire-and-forget click is not
   enough: leaving Easy re-renders the app asynchronously, so the tab click can land
   on a stale or not-yet-mounted element and the frame stays on Easy while the
   caption moves on. So each step is reconciled (mode first, then the tab, re-queried
   fresh) on retries and a watchdog until both frames agree with the step.
   Safeguard: storage is snapshotted before the preview clicks anything and rolled
   back after every reconcile, so previewing never changes the visitor's saved
   Easy/Full preference (or anything else the app saves), whatever key or write
   style the app uses. Site/analytics keys are left alone. */
var evSnap=null;
function evSkip(k){return /^(mf[-_]|clarity|cloudflare|cf[-_]|_ga|analytics)/i.test(k)}
function evSnapshot(){if(evSnap)return;evSnap={};try{for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(k&&!evSkip(k))evSnap[k]=localStorage.getItem(k)}}catch(e){}}
function evRestore(){if(!evSnap)return;try{var ks=[],i,k;for(i=0;i<localStorage.length;i++){k=localStorage.key(i);if(k)ks.push(k)}
  ks.forEach(function(k){if(evSkip(k))return;if(!(k in evSnap))localStorage.removeItem(k);else if(localStorage.getItem(k)!==evSnap[k])localStorage.setItem(k,evSnap[k])});
  Object.keys(evSnap).forEach(function(k){if(localStorage.getItem(k)!==evSnap[k])localStorage.setItem(k,evSnap[k])})}catch(e){}}
function evBtn(d){
  var all=[].slice.call(d.querySelectorAll('button')),exact=[],near=[];
  all.forEach(function(b){var t=(b.textContent||'').replace(/\s+/g,' ').trim();
    if(/^(easy|full app)$/i.test(t))exact.push(b);
    else if(/^(easy|full app)\b/i.test(t)&&t.length<=24)near.push(b)});
  function vis(b){try{var r=b.getBoundingClientRect();return r.width>0&&r.height>0}catch(e){return false}}
  var pool=exact.length?exact:near;
  return pool.filter(vis)[0]||pool[0]||null;
}
function evSel(el){
  var a=el.getAttribute&&el.getAttribute('aria-selected');
  if(a!==null&&a!==undefined)return a==='true';
  if(el.getAttribute&&el.getAttribute('aria-current'))return true;
  if(/(^|\s)(on|active|sel|selected|cur|current)(\s|$)/.test(el.className||''))return true;
  return null;
}
function evDrive(fr,id,key){
  try{
    var d=fr.contentDocument;if(!d||!d.body)return;
    var b=evBtn(d);if(!b)return;
    var inEasy=/full app/i.test(b.textContent||'');
    if(id==='easy'){if(!inEasy)b.click();return}
    var settled=!inEasy;
    if(inEasy)b.click();
    var tab=d.querySelector('[data-s="'+id+'"]');
    if(tab){tab.click();
      if(settled){fr.__pvTab=key;
        if(id==='charge'){var ranges=d.querySelectorAll('input[type=range]');
          if(ranges.length){var r0=ranges[0];r0.value=30;
            r0.dispatchEvent(new fr.contentWindow.Event('input',{bubbles:true}));
            r0.dispatchEvent(new fr.contentWindow.Event('change',{bubbles:true}))}}}}
  }catch(e){}
}
function evNeeds(fr,id,key){
  try{
    var d=fr.contentDocument;if(!d||!d.body)return false;
    var b=evBtn(d);if(!b)return true;
    var inEasy=/full app/i.test(b.textContent||'');
    if(id==='easy')return !inEasy;
    if(inEasy)return true;
    if(fr.__pvTab!==key)return true;
    var tab=d.querySelector('[data-s="'+id+'"]');if(!tab)return true;
    if(evSel(tab)===false)return true;
    if(evSel(tab)===null){var tabs=d.querySelectorAll('[data-s]');
      for(var i=0;i<tabs.length;i++){if(tabs[i]!==tab&&evSel(tabs[i])===true)return true}}
    return false;
  }catch(e){return false}
}
function evReconcile(frames,id,key){
  frames.forEach(function(fr){if(evNeeds(fr,id,key))evDrive(fr,id,key)});
  evRestore();
}
/* ev-preview-driver:end */

/* ================= EV charging app: the live app itself in laptop + phone frames, cycling screens ================= */
/* Dec 18: modern frames (see .evx-* in tools.css) and a calm cadence: one screen every 6.5 s; on each change
   both screens dip out, the app switches out of sight, and the new screen rises back in. */
/* Dec 19: the glass behind the app (the phone's status-bar strip, and the gap while screens switch) takes the app's own
   page colour, so it is dark when the app is dark and light when it is light. Same-origin frames only. */
function evTint(g,fr){try{var d=fr.contentDocument;if(!d||!d.body)return;var c=getComputedStyle(d.body).backgroundColor;
  if(!c||/rgba\(0, 0, 0, 0\)|transparent/.test(c))c=getComputedStyle(d.documentElement).backgroundColor;
  if(c&&!/rgba\(0, 0, 0, 0\)|transparent/.test(c)){g.style.backgroundColor=c;fr.style.backgroundColor=c}}catch(e){}}
function exEv(body,setNote){
  var T=[['charge','Charge','Cost, time and miles for tonight\u2019s charge, at the DTE off-peak rate.'],
         ['curves','Curves','Fast charging versus home charging, on the same scale.'],
         ['when','When','Each hour of the day, so the cheapest start is easy to see.'],
         ['compare','Compare','Any two of 1,171 EV versions side by side, or an EV against a gas car.'],
         ['learn','Learn','Eight one-screen lessons, from plugs to cold-weather range.'],
         ['home','Home','Any vehicle-to-home setup: the car charges, and in a blackout it powers the house.'],
         ['easy','Easy','Easy mode for everyone else: three tabs, plain words, the answer in sentences.']];
  var w=H('div',{class:'evx'},body),dv=H('div',{class:'evx-dev'},w),lp=H('div',{class:'evx-lp'},dv),sc=H('div',{class:'evx-scr'},lp);
  var gl=H('div',{class:'evx-gl'},sc),mvL=H('div',{class:'evx-mv'},gl);
  var il=H('iframe',{class:'evx-live',src:ROOT+'ev-charging/',title:'EV Charging app, laptop view',tabindex:'-1','aria-hidden':'true',loading:'lazy'},mvL);H('div',{class:'evx-base'},lp);
  var ph=H('div',{class:'evx-ph'},dv),gp=H('div',{class:'evx-gl'},ph),mvP=H('div',{class:'evx-mv'},gp);
  var im=H('iframe',{class:'evx-live',src:ROOT+'ev-charging/',title:'EV Charging app, phone view',tabindex:'-1','aria-hidden':'true',loading:'lazy'},mvP);
  var side=H('div',{class:'evx-s'},w),tb=H('div',{class:'evx-t',role:'group','aria-label':'Screens'},side),bs=[];
  T.forEach(function(t,i){var b=H('button',{type:'button','aria-pressed':String(i===0)},tb,esc(t[1]));bs.push(b);b.onclick=function(){stop();show(i)}});
  var cap=H('p',{class:'evx-c'},side,'');
  H('a',{class:'evx-go',href:ROOT+'ev-charging/',target:'_blank',rel:'noopener'},side,'Open the live app');
  /* the app is drawn at its own size (1280x800 laptop, 390 wide phone, below the phone's status bar) and scaled to fill the glass */
  function fit(){
    [[gl,il,1280,800],[mvP,im,390,0]].forEach(function(a){
      var box=a[0],fr=a[1],W=a[2],Hh=a[3],w=box.clientWidth,h=box.clientHeight;
      if(!w||!h)return;if(!Hh)Hh=Math.round(W*h/w);var k=Math.max(w/W,h/Hh);
      fr.style.width=W+'px';fr.style.height=Hh+'px';
      fr.style.left=Math.round((w-W*k)/2)+'px';fr.style.top=Math.round((h-Hh*k)/2)+'px';
      fr.style.transform='scale('+k+')';
    });
  }
  /* one authoritative step: bubble, caption and both frames are set together in show(),
     then reconciled until the frames agree (see ev-preview-driver above).
     Tapping a bubble jumps both frames there and stops the auto-cycle; the watchdog
     keeps that chosen screen in both frames. */
  var k=0,tm=null,gen=0,started=false,busy=false,MV=[mvL,mvP];
  function show(i,now){
    k=i;gen++;var g=gen,id=T[i][0],key=g+':'+id;
    bs.forEach(function(b,j){b.setAttribute('aria-pressed',String(j===i))});
    cap.textContent=T[i][2];
    function go(){evReconcile([il,im],id,key);[180,500,1100].forEach(function(ms){later(function(){if(g===gen)evReconcile([il,im],id,key)},ms)})}
    if(now||reduce){busy=false;go();return}
    busy=true;
    MV.forEach(function(m){m.classList.remove('in');m.classList.add('out')});
    later(function(){if(g===gen)go()},300);
    later(function(){if(g!==gen)return;MV.forEach(function(m){m.classList.remove('out');void m.offsetWidth;m.classList.add('in')})},470);
    later(function(){if(g===gen)busy=false},1200);
  }
  function stop(){if(tm){clearInterval(tm);tm=null}}
  function startCycle(){if(started||reduce)return;started=true;tm=every(function(){show((k+1)%T.length)},6500)}
  il.addEventListener('load',function(){fit();evTint(gl,il);show(k,true);startCycle()});
  im.addEventListener('load',function(){fit();evTint(gp,im);show(k,true);startCycle()});
  if(window.ResizeObserver)new ResizeObserver(fit).observe(dv);
  window.addEventListener('resize',fit);
  window.addEventListener('pagehide',evRestore);
  evSnapshot();
  show(0,true);fit();
  every(function(){evTint(gl,il);evTint(gp,im);if(!busy)evReconcile([il,im],T[k][0],gen+':'+T[k][0])},900);
  later(startCycle,4000);
  setNote('That is the live app itself, running in both frames and cycling its screens. It does not connect to the car yet: that is on the roadmap. Some battery sizes are estimated.');
}

/* ================= China talk: five screens from the live talk on a laptop ================= */
/* Dec 18: 16:10 screen recordings of the talk fill the glass, with a soft crossfade between slides. */
function exChina(body,setNote){
  var T=[['trip','The trip','Detroit to Shanghai: about 7,000 miles. The audience guesses the flight time first.'],
         ['fancy','New luxury','Then: chrome, leather and a big engine. Now, in China: screens, voice and updates overnight.'],
         ['cars','The cars','Eight Chinese cars, from a tiny city EV to a supercar. Tap one to see what it does.'],
         ['shows','Auto shows','Shanghai\u2019s show floor is about five Detroit shows, drawn to scale.'],
         ['vote','The vote','Twelve features, and the room votes on which ones to bring to the US.']];
  /* Dec 18: each slide is a short screen recording of the real talk running at its normal speed
     (plane flying, cars turning, Detroits filling the hall, feature videos playing). Plays in turn, then moves on. */
  var P=ROOT+'assets/portfolio/china/lp-',V='?v=2';
  var w=H('div',{class:'evx cnx'},body),dv=H('div',{class:'evx-dev'},w),lp=H('div',{class:'evx-lp'},dv),sc=H('div',{class:'evx-scr'},lp),gl=H('div',{class:'evx-gl'},sc);
  var L=[0,1].map(function(){var v=H('video',{muted:'',playsinline:'','webkit-playsinline':'',preload:'none','aria-hidden':'true',width:'1280',height:'800'},gl);v.muted=true;v.playsInline=true;return v});
  H('div',{class:'evx-base'},lp);
  var side=H('div',{class:'evx-s'},w),tb=H('div',{class:'evx-t',role:'group','aria-label':'Slides'},side),bs=[];
  T.forEach(function(t,i){var b=H('button',{type:'button','aria-pressed':String(i===0)},tb,esc(t[1]));bs.push(b);b.onclick=function(){auto=false;show(i)}});
  var cap=H('p',{class:'evx-c'},side,'');
  H('a',{class:'evx-go',href:ROOT+'talks/china/?ref=portfolio',target:'_blank',rel:'noopener'},side,'Open the talk');
  var k=0,cur=0,gen=0,auto=!reduce,vis=true,fb=null;
  function next(){if(auto)show((k+1)%T.length)}
  function show(i){
    k=i;var g=++gen,old=L[cur],nx=L[1-cur];cur=1-cur;
    bs.forEach(function(b,j){b.setAttribute('aria-pressed',String(j===i))});cap.textContent=T[i][2];
    if(fb){clearTimeout(fb);fb=null}
    nx.onended=null;nx.onloadeddata=null;nx.loop=!auto;
    var D=isDark()?'-dark':'';nx.dataset.dk=D;
    nx.poster=P+T[i][0]+D+'.webp'+V;
    function on(){if(g!==gen)return;nx.classList.add('on');if(old!==nx){old.classList.remove('on');later(function(){if(!old.classList.contains('on'))old.pause()},1000)}}
    if(reduce){nx.removeAttribute('src');nx.load();on();return}
    nx.onended=function(){if(g===gen)next()};
    nx.src=P+T[i][0]+D+'.mp4'+V;
    nx.onloadeddata=on;
    try{nx.currentTime=0}catch(e){}
    play(nx,g);
    if(nx.readyState>=2)on();
  }
  function play(v,g){
    if(!vis)return;
    var pr=v.play();
    if(pr&&pr.catch)pr.catch(function(){ /* autoplay blocked: keep the still frame, move on at the clip's length */
      if(g!==gen)return;v.classList.add('on');L[1-cur].classList.remove('on');fb=setTimeout(function(){if(g===gen)next()},8600)});
  }
  if('IntersectionObserver' in window&&!reduce){
    new IntersectionObserver(function(es){vis=es[0].isIntersecting;var v=L[cur];if(vis){if(v.src&&v.paused)play(v,gen)}else v.pause()},{threshold:.15}).observe(gl);
  }
  dkHooks.push(function(){if(L[cur].dataset.dk!==(isDark()?'-dark':''))show(k)}); /* light/dark switch: same slide, other take */
  show(0);setNote('Slides from the live talk. Brand count: AlixPartners via Reuters, July 2025.');
}

})();
