/* Phones and tablets only. The page shows finished pictures of the glass straight away, starts the live
   glass once it is ready, measures how fast the device is, and picks one of three tiers:
   2 standard  live glass, 60 frames a second while moving, 30 at rest
   1 saver     live glass, softer, 30 frames a second
   0 still     pictures of the glass, cross-fading. Everything else on the page keeps working. */
const PH=MOB?(()=>{
const root=document.documentElement,inApp=/MicroMessenger/i.test(navigator.userAgent);
const want=(location.search.match(/[?&]test=(\w+)/)||[])[1],FORCE={std:2,save:1,still:0}[want],testing=/[?&]test\b/.test(location.search);
const store=(k,v)=>{try{if(v===undefined)return sessionStorage.getItem(k);sessionStorage.setItem(k,v)}catch{return null}};
/* sharpness steps, in canvas pixels per CSS pixel */
const STEPS={2:[.75,.9,1.05,1.2,1.35,1.5],1:[.6,.7,.8,.9,1,1],0:[1,1,1,1,1,1]};
let tier=FORCE??(store('tier')===null?2:+store('tier')),beat0=16.7,W0=0,ready=false,phase='wait',pending=null,rafs=[],grace=0,ly=0,letters=[],floor={n:0,bad:0},bench=0;
if(!gl||still)tier=0;
const jobs=[],info={shown:0,glass:0,frames:[],swipe:0};

/* ---- size: the height that can really be seen, toolbars excluded */
function measure(){dpr=devicePixelRatio||1;LV=STEPS[tier].map(v=>v/dpr);
  const zoomed=visualViewport&&visualViewport.scale>1.01;
  if(!zoomed&&(view==='home'||W!==W0||!W0)){W0=W;root.style.setProperty('--vh',innerHeight+'px')}}
function levels(){rest=gov(4,5);moving=gov(3,4);floor={n:0,bad:0}}
levels();

/* ---- pictures of the glass */
const SRC=n=>`/site/still/${n}.webp`;
const img=(n,form)=>`<img src="${SRC(n)}" alt="" loading="lazy" decoding="async" style="--s:${F[form].s||1}">`;
const wall=document.createElement('div');wall.id='stills';$('#stage').append(wall);
const pics=[...Array(LAST+1)].map((_,i)=>{const e=new Image;e.alt='';e.decoding='async';e.onload=()=>{e.ok=1;if(!i)document.body.classList.add('gl')};wall.append(e);return e});
function still_(){const home=view==='home';put(wall,'display',home?'block':'none');if(!home)return;
  pics.forEach((e,i)=>{const d=shown-i,a=ez(cl(1-Math.abs(d)*1.9)),[x,y,s]=place(i),z=REACH*s*H;
    if(!e.src&&(Math.abs(d)<.6||(tier===0&&pics[Math.round(shown)].ok&&Math.abs(d)<1.6)))e.src=SRC('home-'+i);
    put(e,'width',z.toFixed(1)+'px');put(e,'opacity',a.toFixed(3));put(e,'transform',`translate3d(${((x+W/H)*H/2-z/2).toFixed(1)}px,${((1-y)*H/2-z/2-d*H*.2).toFixed(1)}px,0) scale(${(1-Math.min(1,Math.abs(d))*.15).toFixed(3)})`)})}
function hero(el,s,id){let e=el.querySelector('.hst');if(!e){el.insertAdjacentHTML('beforeend',img('hero-'+id,CAST[id].hero).replace('loading="lazy"','class="hst"'));e=el.querySelector('.hst')}
  const z=REACH*s.C[2]*H*(s.f.s||1);e.style.cssText=`width:${z}px;left:${s.at[0]-z/2}px;top:${s.at[1]-z/2}px`}

/* ---- lettering behind the glass, one screen at a time */
const base=()=>{if(view==='home')letter(0,scenes[0])}; /* also finds where the o of the name sits */
function texts(){letters=[0,1,2,3,4,5,6];base()}
function chore(calm,y){
  if(view==='home'){if(!P||!calm||!letters.length)return;letters.sort((a,b)=>Math.abs(a-idx)-Math.abs(b-idx));const i=letters.shift();letter(i,scenes[i]);grace=3;return}
  const k=jobs.findIndex(([s])=>s.at[1]>y-H*.9&&s.at[1]<y+H*1.9);if(k>=0)jobs.splice(k,1)[0][1]()}

/* ---- starting the live glass, while the picture is on screen */
const source=()=>{const s=document.getElementById('fs').textContent;return[['j<7','j<4'],['float(j)/6.','float(j)/3.'],['i<72','i<56'],['i<44','i<32'],['i<6;i++){float c','i<5;i++){float c']].reduce((a,[x,y])=>{if(!a.includes(x))console.error('shader changed: '+x);return a.replace(x,y)},s)};
const par=gl&&gl.getExtension('KHR_parallel_shader_compile');
function spark(){
  if(phase==='wait'){pending=program(source());phase='compile';return}
  if(par&&!gl.getProgramParameter(pending,par.COMPLETION_STATUS_KHR))return;
  if(!adopt(pending)){phase='off';fall(0);return}
  /* one hard picture, timed: a slow device never gets to see a slow screen */
  size();const a=[sp,lit],h=[W,H];if(!h[1])return;sp=1.5;const S=homeState(0);[sp,lit]=a;const px=new Uint8Array(4),go=()=>{const t=performance.now();render(S,0,1.2/dpr);gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);return performance.now()-t};
  go();bench=Math.min(go(),go());
  if(FORCE===undefined){if(bench>90){phase='off';fall(0);return}if(bench>26&&tier>1)fall(1)}
  phase='on';texts();if(view==='home'){letter(idx,scenes[idx]);letters=letters.filter(i=>i!==idx)}else relayout();
  grace=12;ready=true;info.glass=info.glass||performance.now();const on=view!=='home'&&spots[active];if(on&&on.el)on.el.classList.add('live'); /* its picture steps aside */
  root.classList.add('glass')}
function fall(t){tier=t;store('tier',t);levels();
  if(t===0){P=null;ready=false;root.classList.remove('glass');put(cv,'visibility','hidden');put(cv,'display','none');document.querySelectorAll('.spot.live').forEach(e=>e.classList.remove('live'))}else size()}
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();P=null;ready=false;tex.length=0;phase='lost';root.classList.remove('glass');put(cv,'visibility','hidden')});
cv.addEventListener('webglcontextrestored',()=>{if(tier)phase='wait'});

/* ---- no mouse here, so the glass turns by itself, along the path a slow hand would draw.
   SIDE and TILT run from 0 to 1, the edge of the screen for a mouse. LAP is one sway there and back, in seconds.
   A finger on the screen takes over, and the sway picks up again once it lifts */
const SIDE=.9,TILT=.75,LAP=5.5;let way=0,ramp=0,held=false;
function lean(dt){if(!ready||still)return;ramp=Math.min(1,ramp+dt/1.5);way+=dt*6.2832/LAP;if(held)return;
  const a=ez(ramp),o=view==='home'?cl(1-shown*1.6):0,w=Math.sin(way);
  /* on the first screen it stands in for the o of the name: it faces the reader, turns to each side and comes back to rest there.
     The second terms cancel the drift that every shape has */
  mx=mix(w*SIDE*a,(w*w*w*.8*a-Math.sin(T*.35)*.22)/.8,o);my=mix(Math.sin(way*.73+.6)*TILT*a,-Math.sin(T*.5)*.08/.45,o)}
F.ring.rx=F.ring.ry=0;
/* a plain ball looks the same from every side, so on phones small drops circle the last one, melting in and out */
F.drop.k=.3;F.drop.q=t=>{const a=ez(ramp),b=(r,i,s,z)=>{const w=t*1.1+i*2.1,d=r*a*(.8+.2*Math.sin(t*.9+i*1.7));return[Math.cos(w)*d,Math.sin(w)*d*.9,Math.sin(w*.7+i)*z*a,0,0,0,s,0]};
  return[[0,0,0,0,0,0,.78-.2*a,0],b(.74,0,.2,.25),b(.78,1,.14,.3),b(.7,2,.17,.2)]};
addEventListener('touchstart',()=>{held=true},{passive:true});
for(const k of['touchend','touchcancel'])addEventListener(k,e=>{held=e.touches.length>0},{passive:true});

/* ---- frames */
function loop(n){requestAnimationFrame(loop);
  const y=scrollY,calm=y===ly&&bt>=1&&born>=1&&(view!=='home'||(sp===idx&&!vel&&!drag&&(idx!==1||lit>=1))),slow=calm||tier===1,gap=n-last;
  if(rafs.length<24)rafs.push(n);
  if(slow&&gap<28)return;
  last=n;const dt=Math.min(gap/1000||0,.05);T+=dt;ly=y;lean(dt);glide(dt);draw(dt);
  if(!info.shown)info.shown=performance.now();
  if(tier&&!ready&&phase!=='off'&&phase!=='lost'&&rafs.length>=12&&(calm||phase==='compile')){
    if(phase==='wait'){const g=rafs.slice(1).map((v,i)=>v-rafs[i]).sort((a,b)=>a-b);beat0=Math.max(16.7,g[g.length>>1]);if(beat0>26&&beat0<40&&tier>1&&FORCE===undefined)fall(1)} /* battery saver holds the whole browser at 30 */
    if(tier)spark();last=performance.now();return}
  chore(calm,y);
  if(!P||gap>1500||document.hidden)return;
  if(!calm){info.frames.push(gap);if(info.frames.length>40)info.frames.shift()}else if(info.frames.length>8){info.swipe=info.frames.reduce((a,b)=>a+b)/info.frames.length;info.frames=[]}
  if(grace>0){grace--;return}
  const late=gap>(slow?47:24),g=(view==='home'?Math.abs(sp-Math.round(sp))>.03:bt<1)?moving:rest;
  if(g.i===0){floor.n++;if(late)floor.bad++;if(floor.n>=40){if(floor.bad>13&&FORCE===undefined)fall(tier-1);floor={n:0,bad:0}}}
  g.see(late)}

function boot(){unveil();size();letter(0,scenes[0]);size();T=1;mark();start();if(view==='home')still_();requestAnimationFrame(loop);
  document.fonts.load('600 80px "Inter Tight"').then(()=>{base();size();texts();relayout()}).catch(()=>{});
  let rt,w=W,h=innerHeight;const again=()=>{clearTimeout(rt);rt=setTimeout(()=>{const nw=root.clientWidth,nh=innerHeight;
    /* a toolbar sliding away while reading is not a new layout */
    if(nw===w&&(view!=='home'||nh===h))return;w=nw;h=nh;size();base();size();move();texts();relayout()},140)};
  addEventListener('resize',again);addEventListener('routed',()=>{h=0;again()});if(testing)panel()}

/* ---- in-app browsers */
root.classList.add(inApp?'wx':'web');
const toast=(zh,en)=>{let t=$('#toast');if(!t){t=document.createElement('div');t.id='toast';t.setAttribute('role','status');document.body.append(t)}t.textContent=document.body.classList.contains('en')?en:zh;t.classList.remove('on');void t.offsetWidth;t.classList.add('on')};
const copy=async s=>{try{await navigator.clipboard.writeText(s);return true}catch{const i=document.createElement('textarea');i.value=s;i.readOnly=true;i.style.cssText='position:fixed;left:0;top:0;opacity:0;font-size:16px';document.body.append(i);i.select();i.setSelectionRange(0,s.length);let ok=false;try{ok=document.execCommand('copy')}catch{}i.remove();return ok}};
document.addEventListener('click',async e=>{const a=e.target.closest&&e.target.closest('a[href^="mailto:"]');if(!a)return;e.preventDefault();const m=a.href.slice(7);await copy(m)?toast('邮箱已复制','Email address copied'):toast(m,m)});
/* WeChat on Android enlarges page text by itself, which breaks the giant numbers */
const wxFont=()=>{const b=window.WeixinJSBridge;b.invoke('setFontSizeCallback',{fontSize:0});b.on('menu:setfont',()=>b.invoke('setFontSizeCallback',{fontSize:0}))};
if(inApp&&/Android/i.test(navigator.userAgent))window.WeixinJSBridge?wxFont():document.addEventListener('WeixinJSBridgeReady',wxFont);

/* ---- the readout on ?test addresses. Tap it to try the other tiers */
function panel(){const b=document.createElement('button');b.id='panel';b.type='button';document.body.append(b);
  const next=()=>['','std','save','still'][(['','std','save','still'].indexOf(want||'')+1)%4];
  b.onclick=()=>{store('tier',2);location.href=location.pathname+'?test'+(next()?'='+next():'')+location.hash;};
  setInterval(()=>{const q=view==='home'?rest:rest;b.textContent=`${['静态','省电','标准'][tier]}档${FORCE===undefined?'（自动）':'（手选）'}\n文字 ${(info.shown/1000).toFixed(2)} 秒，玻璃 ${info.glass?(info.glass/1000).toFixed(2)+' 秒':tier?'准备中':'不用'}\n翻屏 ${info.swipe?Math.round(1000/info.swipe)+' 帧/秒':'滑一下试试'}，单帧 ${bench.toFixed(1)} 毫秒\n清晰度 ${STEPS[tier][q.i]}，屏幕 ${W}×${H}@${dpr.toFixed(1)}\n点这里换档`},500)}
return{measure,texts,still:still_,hero,img,boot,jobs,info,get tier(){return tier},get ready(){return ready}}})():null;
