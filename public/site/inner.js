/* Pages behind the home screen. The address after # picks the page; one glass object travels between them. */
const V=$('#inner'),T2=([zh,en])=>`<span data-zh>${zh}</span><span data-en>${en}</span>`,CASE=Object.fromEntries(CASES.map(c=>[c.id,c])),ART=Object.fromEntries(ARTICLES.map(a=>[a.id,a]));
const kind=c=>c.group==='intern'?['实习经历','Internship']:c.kind,vars=c=>c.cols.split(',').map((v,i)=>`--${'abc'[i]}:${v}`).join(';'),rgb=c=>c.cols.split(',').map(hex);
const accent=c=>c.dark?'--k1:#4b7bff;--k2:#a86bff':`--k1:${c.cols.split(',')[1]};--k2:${c.cols.split(',')[2]}`;
const title=t=>T2(t),lang=()=>document.body.classList.contains('en')?1:0;

const cardHTML=c=>`<a class="card${c.size?' wide':''}${c.dark?' dark':''}" href="#${c.id}" style="${vars(c)}"><span class="tag ${c.group}">${T2(kind(c))}</span><canvas class="paper"></canvas><div class="spot" data-case="${c.id}" data-form="${CAST[c.id].card}">${MOB?PH.img('card-'+c.id,CAST[c.id].card):'<canvas></canvas>'}</div><div class="txt"><div class="n">${c.num}</div><h3>${T2(c.title)}</h3><p class="l">${T2(c.line)}</p><p class="who">${T2(c.role)}<br>${T2(c.org)}${c.group==='intern'?(`<span data-zh>，</span><span data-en>, </span>`+T2(c.time)):''}</p></div></a>`;
function workHTML(){const g=k=>CASES.filter(c=>c.group===k);
  return`<div class="head"><h1 tabindex="-1">${T2(['作品','Work'])}</h1></div>
  <div class="grp"><h2>${T2(['实习经历','Internships'])}</h2><p>${T2([`${g('intern').length} 段，真实客户，公司名已隐去`,`${g('intern').length}, with real clients. Company names withheld.`])}</p></div><div class="cards">${g('intern').map(cardHTML).join('')}</div>
  <div class="grp"><h2>${T2(['项目','Projects'])}</h2><p>${T2(['个人项目与课程项目，非工作经历','Personal and course projects, not employment'])}</p></div><div class="cards">${g('project').map(cardHTML).join('')}</div>${foot}`}
const foot=`<div class="foot">Shaochen Jia<br>kevjia476@gmail.com</div>`;

const lead=t=>['zh','en'].map((l,i)=>`<p class="lead ${l}-l" data-${l}>${i?t[1].split(' ').map(w=>`<i>${w} </i>`).join(''):[...t[0]].map(ch=>`<i>${ch}</i>`).join('')}</p>`).join('');
const count=s=>`<b data-count>${s}</b>`;
const BLOCK={
 lead:b=>`<section class="blk">${lead(b.t)}</section>`,
 stats:b=>`<section class="blk"><div class="stats${b.items.length<3?' few':b.items.length>3?' many':''}">${b.items.map(([n,t])=>`<div>${count(n)}<span class="c">${T2(t)}</span></div>`).join('')}</div></section>`,
 points:b=>`<section class="blk">${b.h?`<h2 class="sub">${T2(b.h)}</h2>`:''}${b.items.map(([a,s])=>`<div class="pt"><h3>${T2(a)}</h3><p>${T2(s)}</p></div>`).join('')}</section>`,
 bars:b=>{const top=Math.max(...b.rows.map(r=>r[1]));return`<section class="blk see">${b.rows.map((r,i)=>`<div class="bar${i===b.rows.length-1?' key':''}"><div class="lb"><span>${T2(r[0])}</span><strong>${T2(r[2])}</strong></div><div class="tr"><div class="fl" style="--w:${(r[1]/top*100).toFixed(1)}%"></div></div></div>`).join('')}<p class="note">${T2(b.s)}</p></section>`},
 grid:b=>`<section class="blk see"><div class="viz"><div>${count(b.num)}<h3>${T2(b.t)}</h3><p>${T2(b.s)}</p></div><div class="cells" style="--n:${b.total>14?6:4}" aria-hidden="true">${[...Array(b.total)].map((_,i)=>`<i class="${i<b.fill?'f':''}" style="--i:${i}"></i>`).join('')}</div></div></section>`,
 steps:b=>`<section class="blk"><ol class="steps">${b.items.map(([n,t],i)=>`<li style="--i:${i}">${count(n)}<span class="c">${T2(t)}</span></li>`).join('')}</ol><p class="note">${T2(b.s)}</p></section>`,
 merge:b=>`<section class="merge"><div class="stick">${b.from.map(f=>`<div class="slab"><span>${T2(f)}</span></div>`).join('')}<div class="word a">${T2(b.a)}</div><div class="word b">${T2(b.b)}</div><p class="note">${T2(b.s)}</p></div></section>`,
 end:(b,c)=>{const n=CASES[(CASES.indexOf(c)+1)%CASES.length];return`<section class="end${c.dark?' dark':''}"><div class="spot" data-case="${c.id}" data-form="${CAST[c.id].end}">${MOB?PH.img('end-'+c.id,CAST[c.id].end):''}</div><h2>${T2(b.t)}</h2><div class="go"><a href="#work">${T2(['返回作品','Back to work'])}</a>${(b.links||[]).map(([t,u])=>Array.isArray(u)?['zh','en'].map((l,i)=>`<a data-${l} href="${u[i]}">${t[i]}</a>`).join(''):`<a href="${u}">${T2(t)}</a>`).join('')}<a href="#${n.id}">${T2(['下一个：'+n.title[0],'Next: '+n.title[1]])}</a></div></section>`}};
function caseHTML(c){const right=!!c.right,meta=k=>`<dl class="${k}">${[c.role,c.org,c.time,c.where].map(t=>`<dd>${T2(t)}</dd>`).join('')}</dl>`;
  return`<div style="${vars(c)};${accent(c)}"><section class="hero"><div class="panel"><canvas class="paper"></canvas></div><article class="p${c.dark?' dark':''}${right?' r':''}"><div class="big">${c.num}</div><div class="cap"><span class="tag ${c.group}">${T2(kind(c))}</span><h1 tabindex="-1">${T2(c.title)}</h1><p>${T2(c.line)}</p></div>${meta('meta')}</article><a class="back" href="#work">${T2(['返回作品','Back to work'])}</a></section>${meta('metab')}${c.body.map(b=>BLOCK[b.k](b,c)).join('')}</div>`}

/* essays */
const esc=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;'),inl=s=>esc(s).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>').replace(/~(.+?)~/g,'<code>$1</code>');
function prose(md){const out=[],L=md.split('\n');let i=0;while(i<L.length){const l=L[i];
  if(!l.trim()){i++;continue}
  if(l==='~~~'){const b=[];i++;while(L[i]!=='~~~')b.push(L[i++]);i++;out.push(`<pre tabindex="0"><code>${esc(b.join('\n'))}</code></pre>`);continue}
  if(l.startsWith('## '))out.push(`<h2>${inl(l.slice(3))}</h2>`);
  else if(l.startsWith('> '))out.push(`<blockquote>${inl(l.slice(2))}</blockquote>`);
  else if(l.startsWith('^ '))out.push(`<p class="fc">${inl(l.slice(2))}</p>`);
  else if(l.startsWith('1. ')){const b=[];while(L[i]&&L[i].startsWith('1. '))b.push(`<li>${inl(L[i++].slice(3))}</li>`);out.push(`<ol>${b.join('')}</ol>`);continue}
  else if(l.startsWith('| ')){let h='',n=0;while(L[i]&&L[i].startsWith('| ')){L[i].slice(1).split('|').forEach((c,k)=>h+=`<div class="${!n||!k?'h':''}">${inl(c.trim())}</div>`);n++;i++}out.push(`<div class="quad">${h}</div>`);continue}
  else out.push(`<p>${inl(l)}</p>`);i++}return out.join('\n')}
const mins=a=>T2([`${a.date}，约 ${a.min} 分钟，英文原文`,`${a.date}, ${a.min} minute read`]);
const writingHTML=()=>`<div class="head w"><div class="spot" data-form="pen">${MOB?PH.img('pen','pen'):''}</div><h1 tabindex="-1">${T2(['文章','Writing'])}</h1></div><div class="list">${ARTICLES.map(a=>`<a href="#${a.id}"><h2>${T2([a.zh,a.title])}</h2><p>${T2([a.zdek,a.dek])}<small>${mins(a)}</small></p></a>`).join('')}</div>${foot}`;
function artHTML(a){const n=ARTICLES[(ARTICLES.indexOf(a)+1)%ARTICLES.length];return`<article class="art"><a class="back" href="#writing">${T2(['返回文章','Back to writing'])}</a><header><h1 tabindex="-1" lang="en">${esc(a.title)}</h1><p class="dek">${T2([a.zdek,a.dek])}</p><p class="when">${mins(a)}</p></header><div class="prose" lang="en">${prose(a.md)}</div></article><div class="list" style="margin-top:90px"><a href="#${n.id}"><h2>${T2([n.zh,n.title])}</h2><p>${T2(['下一篇','Next'])}<small>${mins(n)}</small></p></a></div>${foot}`}

/* ---- glass on inner pages: it sits in whichever .spot matters most right now */
const PAPERS=20,FAINT=.17; /* texture slots for the drawings, and how strong they are */
function paper(el,s,i,name){const c=el.querySelector('.paper'),w=s.box[2]-s.box[0],h=s.box[3]-s.box[1],cx=s.at[0]-s.box[0],cy=s.at[1]-s.box[1],u=(s.hero?s.C[2]*H/2:s.sc*H/2)*1.05;paperOn(c,name,w,h,cx,cy,u,s.dark?'#f5f5f7':'#1d1d1f');
  if(!P)return;const m=document.createElement('canvas');paperOn(m,name,w,h,cx,cy,u,'#fff');const k=document.createElement('canvas');k.width=m.width;k.height=m.height;const x=k.getContext('2d');x.fillRect(0,0,k.width,k.height);x.drawImage(m,0,0);
  s.paper=PAPERS+i;tex[s.paper]=tex[s.paper]||gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex[s.paper]);gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,gl.RED,gl.UNSIGNED_BYTE,k);gl.generateMipmap(gl.TEXTURE_2D);for(const[a,b]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b)}
let spots=[],active=-1,hover=-1,leads=[],merge=null,HERO=8,born=1,snapQ=[];
function relayout(){if(view==='home')return;if(MOB)PH.jobs.length=0;const y=scrollY,rectOf=e=>{const r=e.getBoundingClientRect();return[r.left,r.top+y,r.right,r.bottom+y]};
  spots=[];const c=CASE[view],hero=V.querySelector('.hero');
  if(hero){const m=W<760,p=beside(c.right,c.near);if(gl&&P)letter(HERO,hero);spots.push({f:F[CAST[c.id].hero],C:p,cols:rgb(c),dark:c.dark,box:rectOf(hero.querySelector('.panel')),rad:[m?28:36,.8*W],hero:1,at:[(p[0]+W/H)*H/2,(1-p[1])*H/2]});paper(hero,spots[0],0,CAST[c.id].paper[1]);if(MOB)PH.hero(hero,spots[0],c.id)}
  V.querySelectorAll('.spot').forEach(e=>{const k=e.dataset.case&&CASE[e.dataset.case],r=rectOf(e),b=e.closest('.card,.end'),s=r[2]-r[0];
    spots.push({f:F[e.dataset.form],el:e,id:e.dataset.case,cols:k?rgb(k):[[1,1,1],[1,1,1],[1,1,1]],dark:k&&k.dark,box:b?rectOf(b):[0,0,1,1],rad:[36,b&&b.classList.contains('card')?640:.8*W],at:[(r[0]+r[2])/2,(r[1]+r[3])/2],sc:s/(REACH*H),card:b&&b.classList.contains('card')?b:null,end:b&&b.classList.contains('end')});const s1=spots[spots.length-1];if(s1.card){const n=spots.length,go=()=>paper(b,s1,n,CAST[k.id].paper[0]);MOB?PH.jobs.push([s1,go]):go()}});
  leads=[...V.querySelectorAll('.lead')].filter(e=>e.offsetParent).map(e=>({top:rectOf(e)[1],h:e.offsetHeight,i:[...e.querySelectorAll('i')]}));
  const g=V.querySelector('.merge');merge=g&&{top:rectOf(g)[1],h:g.offsetHeight,s:[...g.querySelectorAll('.slab')],a:g.querySelector('.a'),b:g.querySelector('.b'),n:g.querySelector('.note')};
  V.__w=W;snapQ=P&&view==='work'?spots.map((_,i)=>i):[]}
/* e = how far it has left. Each form leaves its own way: apart, spinning, toward you, falling or rising */
function stateOf(s,y,e,at){const f=s.f,t=at??T,out=f.out||'burst',pp=[],ss=[],aa=[],ex=extra(f,t),b=out==='burst'?e:0,fall=out==='fall'?e:0,rise=out==='rise'?e:0;
  pieces(f,t).forEach((q,i)=>{const k=1+b*(.75+.35*Math.sin(i*2.3));pp.push(q[0]*k,q[1]*k+b*.12*Math.sin(i*4.1)-fall*fall*(.5+((i*5)%7)*.17)+rise*(.25+((i*3)%5)*.22),q[2]*k);ss.push(q[3],q[4],q[5],q[6]);aa.push(q[7]+fall*(i%2?1:-1)*(.4+(i%3)*.35))});
  if(fall||rise)for(const i of[1,7,13,19])ex[i]+=rise*.5-fall*fall*.7;
  const far=reach(pp,ss,ex),turn=f.turn?f.turn(t):[0,0],size=(f.s||1)*(out==='zoom'?1+e*.55:1-.12*e),none={tex:HERO,rect:[0,-9,1,-8],a:0,ink:INK};
  const ringy=(f.w1||f.w2)?1-cl(e*2.4):0;
  return{pp,ss,aa,ex,far,w1:f.w1?ringy:0,w2:f.w2?ringy:0,K:f.k,rx:f.rx+turn[0],ry:f.ry+turn[1]+e*(out==='spin'?3.2:out==='burst'?.9:.35),C:[s.at[0]*2/H-W/H,1-(s.at[1]-y)*2/H],sc:(s.hero?s.C[2]:s.sc)*size,busy:e>.02&&e<.98?.05:0,arc:2.2,dk:s.dark?1:0,
    box:[s.box[0],s.box[1]-y,s.box[2],s.box[3]-y],rad:s.rad,cols:s.cols,text:[s.hero?{tex:HERO,rect:[0,-y,W,H-y],a:1,ink:s.dark?PALE:INK}:none,sheet(s,y)||none],top:y}}
const sheet=(s,y)=>s.paper&&{tex:s.paper,rect:[s.box[0],s.box[1]-y,s.box[2],s.box[3]-y],a:FAINT,ink:s.dark?PALE:INK};
/* bend the card that is really behind the glass, also mid-flight */
function under(S){const x=(S.C[0]+W/H)*H/2,y=(1-S.C[1])*H/2+S.top,s=spots.find(s=>x>s.box[0]&&x<s.box[2]&&y>s.box[1]&&y<s.box[3]);
  if(s){S.box=[s.box[0],s.box[1]-S.top,s.box[2],s.box[3]-S.top];S.rad=s.rad;S.cols=s.cols;if(!s.hero){const p=sheet(s,S.top);S.text=p?[{...p,a:0},p]:S.text.map(x=>({...x,a:0}))}}else S.box=[-99,-99,-98,-98]}
const onScreen=(s,y)=>{const r=(s.hero?s.C[2]:s.sc)*REACH*H/2;return s.at[1]+r>y&&s.at[1]-r<y+H};
function innerState(dt){const y=scrollY;tick(y);
  if(P)do{snap(spots[snapQ.shift()])}while(still&&snapQ.length);
  let best=-1,bd=1e9;spots.forEach((s,i)=>{if(!onScreen(s,y))return;const d=i===hover?-1:Math.abs(s.at[1]-y-H/2)+(s.card?0:0);if(d<bd){bd=d;best=i}});
  if(best!==active){const was=spots[active];active=best;spots.forEach((s,i)=>s.el&&s.el.classList.toggle('live',i===best&&!!P));
    if(best>=0){const near=lastS&&was&&onScreen(was,y);if(near||(lastS&&bt===1&&!was))fly();else{from=null;bt=1;born=0}}}
  if(active<0)return null;
  born=Math.min(1,born+dt/.9);const s=spots[active];
  /* it comes apart as it leaves the screen, and together as it arrives */
  let e=0;if(!still){if(s.hero)e=ez(cl((y/H-.06)*1.35));else if(s.end)e=ez(cl((s.at[1]-y-H*.55)/(H*.55)));e=Math.max(e,(1-ez(born))*.8)}
  return stateOf(s,y,e)}
/* a still of each card's glass, shown while the live one is elsewhere */
function snap(s){if(!s||!s.el)return;const c=s.el.querySelector('canvas');if(!c)return;const S=stateOf(s,s.at[1]-H/2,0,2.2);const n=render(S,0,1.25);c.width=c.height=n;c.getContext('2d').drawImage(cv,0,side-n,n,n,0,0,n,n)}
function tick(y){
  leads.forEach(l=>{const p=still?1:cl((y+H*.86-l.top)/(H*.34+l.h*.8));l.i.forEach((e,i)=>put(e,'opacity',mix(.14,1,cl((p*1.15-i/l.i.length)*7)).toFixed(2)))});
  if(merge){const p=still?1:cl((y-merge.top)/(merge.h-H)),m=ez(cl(p*1.5-.15)),X=Math.min(W*.24,300),Y=H*.13,k=W<760?1:0;
    merge.s.forEach((e,i)=>{const sx=i%2?1:-1,sy=i<2?-1:1;put(e,'transform',`translate3d(${(sx*X*(1-m)).toFixed(1)}px,${(sy*Y*(1-m)-H*.05+(i-1.5)*-7*m).toFixed(1)}px,0) scale(${(1+m*.12).toFixed(3)})`);put(e.firstChild,'opacity',cl(1-m*2).toFixed(2))});
    put(merge.a,'opacity',cl(1-(m-.35)*5).toFixed(2));put(merge.b,'opacity',cl((m-.6)*4).toFixed(2));put(merge.n,'opacity',cl((m-.8)*5).toFixed(2))}}

/* numbers count up, bars and cells fill, once, when seen */
const seen=new IntersectionObserver(es=>es.forEach(x=>{if(!x.isIntersecting)return;seen.unobserve(x.target);const e=x.target;e.classList.add('seen');if(still||!('count'in e.dataset))return;
  const full=e.textContent,m=full.match(/\d+(\.\d+)?/);if(!m||full.match(/\d+(\.\d+)?/g).length>1)return;const end=+m[0],dec=(m[1]||'.').length-1,t0=performance.now();e.style.minWidth=e.offsetWidth+'px';
  const go=n=>{const p=Math.min(1,(n-t0)/1100);e.textContent=p<1?full.replace(m[0],(end*(1-Math.pow(1-p,4))).toFixed(dec)):full;if(p<1&&e.isConnected)requestAnimationFrame(go)};go(t0)}),{threshold:.35});

/* ---- routes */
const kept={};let clicked=false,prev='home';
const inHome=h=>h===''||h==='home'||h==='contact';
function show(h,fwd){
  if(!inHome(h)&&h!=='work'&&h!=='writing'&&!CASE[h]&&!ART[h])h='home';
  const old=view,oldY=scrollY,next=inHome(h)?'home':h;if(old!=='home')kept[old]=oldY;
  /* where the coloured card is now, so it can grow into (or shrink from) the page */
  let A=null;if(old==='work'&&CASE[next]){const e=V.querySelector(`.card[href="#${next}"]`);A=e&&e.getBoundingClientRect()}else if(CASE[old]&&next==='work'&&oldY<H*.7){A=V.querySelector('.panel').getBoundingClientRect()}
  if(next===old){if(next==='home')to(h==='contact'?LAST:0);else scrollTo({top:0,behavior:still?'auto':'smooth'});return}
  view=next;prev=old;const home=next==='home';document.documentElement.classList.toggle('paged',home);document.body.classList.toggle('inner',!home);
  $('#home').hidden=!home;V.hidden=home;if(home)V.innerHTML='';
  const keep=lastS&&{...lastS,top:0,C:[...lastS.C]};
  if(home){if(h==='contact')idx=LAST;else if(h==='home'&&fwd)idx=0;sp=idx;vel=0;size();mark();move();if(homeStale&&P)texts()}
  else{V.innerHTML=next==='work'?workHTML():next==='writing'?writingHTML():CASE[next]?caseHTML(CASE[next]):artHTML(ART[next]);size();
    const y=(fwd&&!(CASE[old]&&next==='work')&&!(ART[old]&&next==='writing'))?0:kept[next]||0;scrollTo(0,y);
    V.querySelectorAll('[data-count],.see').forEach(e=>seen.observe(e));hover=-1;active=-1;spots=[];relayout();
    const hero=V.querySelector('.hero');if(hero){hero.classList.add('fresh');if(old!=='home')hero.classList.add('far')}
    const el=CASE[next]?hero.querySelector('.panel'):CASE[old]&&V.querySelector(`.card[href="#${old}"]`);
    if(A&&el&&!still&&el.animate)grow(A,el,CASE[next]||CASE[old],hero);
    if(CASE[old]&&next==='work'){const i=spots.findIndex(s=>s.id===old);if(i>=0)hover=i;if(!A&&el){el.scrollIntoView({block:'center'})}}
    const h1=V.querySelector('h1');if(h1&&clicked)h1.focus({preventScroll:true})}
  /* the glass keeps going from where it was */
  if(keep){keep.top=scrollY*(home?0:1);lastS=keep;from=null;bt=1;if(home)fly();else{active=-1}}
  document.querySelectorAll('nav a').forEach(a=>{const k=a.hash.slice(1),on=k===next||(k==='work'&&!!CASE[next])||(k==='writing'&&!!ART[next]);on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
  name();if(still)ask()}
function name(){const c=CASE[view],a=ART[view],l=lang();document.title=(c?c.title[l]+' | ':a?a.title+' | ':view==='work'?['作品','Work'][l]+' | ':view==='writing'?['文章','Writing'][l]+' | ':'')+'Shaochen Jia'}
function grow(A,el,c,hero){const B=el.getBoundingClientRect(),d=document.createElement('div'),r=W<760?28:36;d.className='fly panel';d.style.cssText+=`;inset:auto;${vars(c)}`;document.body.append(d);if(hero)hero.classList.add('wait');else el.style.visibility='hidden';
  const k=x=>({left:x.left+'px',top:x.top+scrollY+'px',width:x.width+'px',height:x.height+'px',borderRadius:r+'px'});
  d.animate([k(A),k(B)],{duration:620,easing:'cubic-bezier(.3,.75,.15,1)',fill:'both'}).onfinish=()=>{if(hero)hero.classList.remove('wait');else el.style.visibility='';d.remove()}}
addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href^="#"]');if(!a||e.ctrlKey||e.metaKey||e.shiftKey)return;clicked=true;const h=a.hash.slice(1);if(h===location.hash.slice(1)||(h==='home'&&view==='home')||(h==='contact'&&view==='home')){e.preventDefault();clicked=false;show(h,true);if(h==='home'&&location.hash)history.replaceState(null,'','#home')}});
addEventListener('hashchange',()=>{const f=clicked;show(location.hash.slice(1),f);clicked=false});
V.addEventListener('pointerover',e=>{if(e.pointerType==='touch')return;const c=e.target.closest('.card');hover=c?spots.findIndex(s=>s.card===c):hover});
V.addEventListener('focusin',e=>{const c=e.target.closest('.card');if(c)hover=spots.findIndex(s=>s.card===c)});
addEventListener('scroll',()=>{if(view==='work'&&Math.abs(scrollY-(V.__y||0))>H*.5){hover=-1;V.__y=scrollY}},{passive:true});
$('#lang').addEventListener('click',()=>name());
document.documentElement.classList.add('paged');
function start(){const h=location.hash.slice(1);if(h&&h!=='home')show(h,false);else name()}
