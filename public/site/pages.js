/* What each page says, as HTML. The browser and the server (lib/site.ts) both build pages from this file.
   Addresses are here too: change one and add a redirect from the old one in next.config.ts. */
const SLUG={work:'/work','agent-poc':'/work/enterprise-ai-agent-poc',order:'/work/order-reporting',studio:'/work/architecture-studio-website',family:'/work/family-memory-app',moodle:'/work/moodle-downloader','this-site':'/work/this-website',shopcli:'/work/shopcli',
 writing:'/writing','agent-or-not':'/writing/your-agent-probably-isnt-an-agent','lecture-cost':'/writing/what-one-lecture-recording-costs','dead-state':'/writing/a-failure-state-nobody-could-reach'};
/* l: 0 Chinese, 1 English */
const pathOf=(id,l)=>id==='contact'?(l?'/#contact':'/zh#contact'):SLUG[id]?(l?'':'/zh')+SLUG[id]:l?'/':'/zh';
const go=id=>`href="${pathOf(id,lang())}" data-go="${id}"`;
/* a page holds one language until someone presses the language button, so search engines never read the two mixed together */
let BOTH=false;
const tongues=f=>(BOTH?[0,1]:[lang()]).map(l=>f(l,['zh','en'][l])).join('');
const T2=t=>tongues((l,n)=>`<span data-${n}>${t[l]}</span>`);
const CASE=Object.fromEntries(CASES.map(c=>[c.id,c])),ART=Object.fromEntries(ARTICLES.map(a=>[a.id,a]));
const titleOf=(id,l)=>{const c=CASE[id],a=ART[id],t=c?c.title[l]:a?(l?a.title:a.zh):id==='work'?['作品','Work'][l]:id==='writing'?['文章','Writing'][l]:'';
  return t?t+['｜贾少宸',' | Shaochen Jia'][l]:['贾少宸｜产品与 FDE','Shaochen Jia | Product and Forward Deployed Engineering'][l]};
const kind=c=>c.group==='intern'?['实习经历','Internship']:c.kind,vars=c=>c.cols.split(',').map((v,i)=>`--${'abc'[i]}:${v}`).join(';');
const accent=c=>c.dark?'--k1:#4b7bff;--k2:#a86bff':`--k1:${c.cols.split(',')[1]};--k2:${c.cols.split(',')[2]}`;

const cardHTML=c=>`<a class="card${c.size?' wide':''}${c.dark?' dark':''}" ${go(c.id)} style="${vars(c)}"><span class="tag ${c.group}">${T2(kind(c))}</span><canvas class="paper"></canvas><div class="spot" data-case="${c.id}" data-form="${CAST[c.id].card}">${MOB?PH.img('card-'+c.id,CAST[c.id].card):'<canvas></canvas>'}</div><div class="txt"><div class="n">${c.num}</div><h3>${T2(c.title)}</h3><p class="l">${T2(c.line)}</p><p class="who">${T2(c.role)}<br>${T2(c.org)}${c.group==='intern'?(`<span data-zh>，</span><span data-en>, </span>`+T2(c.time)):''}</p></div></a>`;
function workHTML(){const g=k=>CASES.filter(c=>c.group===k);
  return`<div class="head"><h1 tabindex="-1">${T2(['作品','Work'])}</h1></div>
  <div class="grp"><h2>${T2(['实习经历','Internships'])}</h2><p>${T2([`${g('intern').length} 段，真实客户，公司名已隐去`,`${g('intern').length}, with real clients. Company names withheld.`])}</p></div><div class="cards">${g('intern').map(cardHTML).join('')}</div>
  <div class="grp"><h2>${T2(['项目','Projects'])}</h2><p>${T2(['个人项目与课程项目，非工作经历','Personal and course projects, not employment'])}</p></div><div class="cards">${g('project').map(cardHTML).join('')}</div>${foot()}`}
const foot=()=>`<div class="foot">${T2(['贾少宸','Shaochen Jia'])}<br>kevjia476@gmail.com</div>`;

const lead=t=>tongues((i,l)=>`<p class="lead ${l}-l" data-${l}>${i?t[1].split(' ').map(w=>`<i>${w} </i>`).join(''):[...t[0]].map(ch=>`<i>${ch}</i>`).join('')}</p>`);
const count=s=>`<b data-count>${s}</b>`;
const BLOCK={
 lead:b=>`<section class="blk">${lead(b.t)}</section>`,
 stats:b=>`<section class="blk"><div class="stats${b.items.length<3?' few':b.items.length>3?' many':''}">${b.items.map(([n,t])=>`<div>${count(n)}<span class="c">${T2(t)}</span></div>`).join('')}</div></section>`,
 points:b=>`<section class="blk">${b.h?`<h2 class="sub">${T2(b.h)}</h2>`:''}${b.items.map(([a,s])=>`<div class="pt"><h3>${T2(a)}</h3><p>${T2(s)}</p></div>`).join('')}</section>`,
 bars:b=>{const top=Math.max(...b.rows.map(r=>r[1]));return`<section class="blk see">${b.rows.map((r,i)=>`<div class="bar${i===b.rows.length-1?' key':''}"><div class="lb"><span>${T2(r[0])}</span><strong>${T2(r[2])}</strong></div><div class="tr"><div class="fl" style="--w:${(r[1]/top*100).toFixed(1)}%"></div></div></div>`).join('')}<p class="note">${T2(b.s)}</p></section>`},
 grid:b=>`<section class="blk see"><div class="viz"><div>${count(b.num)}<h3>${T2(b.t)}</h3><p>${T2(b.s)}</p></div><div class="cells" style="--n:${b.total>14?6:4}" aria-hidden="true">${[...Array(b.total)].map((_,i)=>`<i class="${i<b.fill?'f':''}" style="--i:${i}"></i>`).join('')}</div></div></section>`,
 steps:b=>`<section class="blk"><ol class="steps">${b.items.map(([n,t],i)=>`<li style="--i:${i}">${count(n)}<span class="c">${T2(t)}</span></li>`).join('')}</ol><p class="note">${T2(b.s)}</p></section>`,
 merge:b=>`<section class="merge"><div class="stick">${b.from.map(f=>`<div class="slab"><span>${T2(f)}</span></div>`).join('')}<div class="word a">${T2(b.a)}</div><div class="word b">${T2(b.b)}</div><p class="note">${T2(b.s)}</p></div></section>`,
 end:(b,c)=>{const n=CASES[(CASES.indexOf(c)+1)%CASES.length];return`<section class="end${c.dark?' dark':''}"><div class="spot" data-case="${c.id}" data-form="${CAST[c.id].end}">${MOB?PH.img('end-'+c.id,CAST[c.id].end):''}</div><h2>${T2(b.t)}</h2><div class="go"><a ${go('work')}>${T2(['返回作品','Back to work'])}</a>${(b.links||[]).map(([t,u])=>Array.isArray(u)?tongues((i,l)=>`<a data-${l} href="${u[i]}">${t[i]}</a>`):`<a href="${u}">${T2(t)}</a>`).join('')}<a ${go(n.id)}>${T2(['下一个：'+n.title[0],'Next: '+n.title[1]])}</a></div></section>`}};
function caseHTML(c){const right=!!c.right,meta=k=>`<dl class="${k}">${[c.role,c.org,c.time,c.where].map(t=>`<dd>${T2(t)}</dd>`).join('')}</dl>`;
  return`<div style="${vars(c)};${accent(c)}"><section class="hero"><div class="panel"><canvas class="paper"></canvas></div><article class="p${c.dark?' dark':''}${right?' r':''}"><div class="big">${c.num}</div><div class="cap"><span class="tag ${c.group}">${T2(kind(c))}</span><h1 tabindex="-1">${T2(c.title)}</h1><p>${T2(c.line)}</p></div>${meta('meta')}</article><a class="back" ${go('work')}>${T2(['返回作品','Back to work'])}</a></section>${meta('metab')}${c.body.map(b=>BLOCK[b.k](b,c)).join('')}</div>`}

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
const mins=a=>T2([`${a.date}，约 ${a.min} 分钟`,`${a.date}, ${a.min} minute read`]);
const writingHTML=()=>`<div class="head w"><div class="spot" data-form="pen">${MOB?PH.img('pen','pen'):''}</div><h1 tabindex="-1">${T2(['文章','Writing'])}</h1></div><div class="list">${ARTICLES.map(a=>`<a ${go(a.id)}><h2>${T2([a.zh,a.title])}</h2><p>${T2([a.zdek,a.dek])}<small>${mins(a)}</small></p></a>`).join('')}</div>${foot()}`;
const PROSE=a=>tongues((l,n)=>`<div class="prose" data-${n} lang="${l?'en':'zh-CN'}">${prose(l?a.md:a.zmd)}</div>`);
function artHTML(a){const n=ARTICLES[(ARTICLES.indexOf(a)+1)%ARTICLES.length];return`<article class="art"><a class="back" ${go('writing')}>${T2(['返回文章','Back to writing'])}</a><header><h1 tabindex="-1">${T2([a.zh,esc(a.title)])}</h1><p class="dek">${T2([a.zdek,a.dek])}</p><p class="when">${mins(a)}</p></header>${PROSE(a)}</article><div class="list" style="margin-top:90px"><a ${go(n.id)}><h2>${T2([n.zh,n.title])}</h2><p>${T2(['下一篇','Next'])}<small>${mins(n)}</small></p></a></div>${foot()}`}

const innerHTMLOf=id=>id==='work'?workHTML():id==='writing'?writingHTML():CASE[id]?caseHTML(CASE[id]):artHTML(ART[id]);
