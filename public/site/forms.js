/* The glass vocabulary for the inner pages. Each work gets three pictures of its own:
   card = what the job was, hero = the thing that made it interesting, end = how it finished.
   q(t) returns up to twelve pieces, so every picture also moves in its own way. */
const box=(x,y,hx,hy,o={})=>[x,y,o.z||0,hx,hy,o.d??.04,o.r??.07,o.turn||0];
const ball=(x,y,r,z=0)=>[x,y,z,0,0,0,r,0];
/* a rod from one point to another */
const rod=(x1,y1,x2,y2,r=.1,z=0,d=0)=>[(x1+x2)/2,(y1+y2)/2,z,Math.hypot(x2-x1,y2-y1)/2,0,d,r,Math.atan2(y2-y1,x2-x1)];
const wob=(t,a=1)=>Math.sin(t)*a,loopy=(t,s)=>((t/s)%1+1)%1,sm=(a,b,x)=>ez(cl((x-a)/(b-a)));
const TINT={blue:[.5,.22,0],pink:[0,.42,.22],gold:[0,.14,.6],green:[.42,0,.3],violet:[.2,.4,0],aqua:[.6,.06,.04],red:[0,.75,.6]};
Object.assign(F,{
/* data and agent: inspecting tables / a database being fed / accepted */
 lens:{q:t=>{const x=wob(t*.7,.2)-.12,y=wob(t*1.1,.12)+.18;return[rod(x+.43,y-.43,x+.88,y-.88,.1)]},more:t=>{const x=wob(t*.7,.2)-.12,y=wob(t*1.1,.12)+.18;return{discs:[[x,y,0,.3,0,.23]],ring:[x,y,0,.56,.075]}},k:.02,rx:.12,ry:-.18,sway:.5,arc:0,s:1.3,mat:{film:1.3}},
 vault:{q:t=>[...Array(9)].map((_,i)=>{const a=t*.8+i*.698,z=((t*.16+i*.27)%1)*1.5-.75;return ball(Math.cos(a)*.98,Math.sin(a)*.98,.05+.035*(i%3),z)}),more:()=>({discs:[-.52,0,.52].map(z=>[0,0,z,.62,.13,.07])}),k:.02,rx:-1.12,ry:0,sway:.45,arc:0,s:1.12,out:'spin',mat:{tint:[.18,.08,0],film:1.5}},
 check:{q:()=>[rod(-.68,-.02,-.2,-.5,.2,0,.06),rod(-.2,-.5,.72,.52,.2,0,.06)],k:.03,rx:.1,ry:-.45,arc:1,s:1.1,mat:{film:1.6}},
/* invoices: the printer / the stopwatch / the key that used to be a person */
 printer:{q:t=>{const p=loopy(t,5),L=.08+.56*sm(0,.62,p),g=sm(.8,.98,p),y=.6-L-g*.5,o=[box(0,.74,.78,.07,{d:.26,r:.11}),box(0,y,.5*(1-g),L*(1-g),{d:.012,r:.045*(1-g)-.02*g})];
   for(let i=0;i<4;i++){const ly=.6-2*L+.2+i*.26,on=ly<.5&&g<.05?1:0;o.push([-.12+(i%2)*.06,ly,.11,.24-(i%3)*.05,0,0,on?.036:-.05,0])}return o},k:.02,rx:.3,ry:-.42,arc:0,s:1.25,mat:{tint:[.12,.04,0]}},
 watch:{q:t=>{const m=1.57-t*2.4,h=1.57-t*.2;return[rod(0,0,Math.cos(m)*.52,Math.sin(m)*.52,.04,.14),rod(0,0,Math.cos(h)*.32,Math.sin(h)*.32,.055,.14),ball(0,0,.09,.16),box(0,1.0,.05,.05,{r:.07}),rod(.62,.74,.72,.86,.07),...[0,1,2,3].map(i=>ball(Math.cos(i*1.571)*.55,Math.sin(i*1.571)*.55,.04,.1))]},more:()=>({discs:[[0,0,-.1,.6,.01,.05]],ring:[0,0,0,.74,.115]}),k:.02,rx:.18,ry:.42,arc:0,s:1.1,out:'zoom',mat:{film:1.35}},
 key:{q:()=>[rod(-.2,0,.98,0,.1),box(.62,-.2,.02,.12,{r:.075,d:.02}),box(.88,-.24,.02,.17,{r:.075,d:.02})],more:()=>({ring:[-.58,0,0,.36,.12]}),k:.03,rx:0,ry:-.3,turn:t=>[Math.sin(t*.9)*1.1,0],arc:0,s:1.32,mat:{tint:[0,.35,1.5],film:1.3}},
/* the studio: a building / a browser / letting go */
 temple:{q:t=>{const f=i=>wob(t*1.3-i*.55,.035);return[box(0,-.78+f(0),.88,.04,{d:.3}),...[-.63,-.21,.21,.63].map((x,i)=>box(x,-.22+f(i+1),0,.34,{r:.095,d:0})),box(0,.32+f(5),.82,.03,{d:.26}),rod(-.86,.54+f(6),0,.96+f(6),.075,0,.24),rod(0,.96+f(6),.86,.54+f(6),.075,0,.24)]},k:.02,rx:.22,ry:.55,arc:0,s:1.15,mat:{film:.9}},
 browser:{q:t=>{const w=wob(t*.9,.17);return[box(0,.66,.96,.07,{d:.06}),rod(-.99,.62,-.99,-.72,.045),rod(.99,.62,.99,-.72,.045),rod(-.99,-.76,.99,-.76,.045),ball(-.84,.67,.045,.13),ball(-.68,.67,.045,.13),ball(-.52,.67,.045,.13),box(-.4+w,.1,.42+w,.26,{r:.06,d:.03}),box(.53+w,.1,.3-w,.26,{r:.06,d:.03}),box(0,-.45,.8,.07,{r:.06,d:.03})]},k:.012,rx:.12,ry:-.5,arc:0,s:1.15,out:'fall',mat:{film:1.7,tint:[.5,.55,.05]}},
 balloon:{q:t=>{const y=wob(t*1.1,.07),o=[ball(0,.38+y,.58),ball(0,-.26+y,.075)];for(let i=0;i<5;i++){const p=j=>[wob(t*1.6-j*.9,.022*j),-.32-j*.17+y],a=p(i),b=p(i+1);o.push(rod(a[0],a[1],b[0],b[1],.022))}return o},k:.05,rx:0,ry:0,arc:0,s:1.15,mat:{tint:[.1,.36,.08],film:1.6}},
/* family: a heartbeat / a fan of photographs / two directions */
 heart:{q:t=>{const p=loopy(t,1.5),b=1+.07*(Math.exp(-p*9)+.6*Math.exp(-Math.abs(p-.22)*14));return[rod(-.02*b,-.36*b,-.345*b,.22*b,.385*b),rod(.02*b,-.36*b,.345*b,.22*b,.385*b),ball(0,-.62*b,.25*b),ball(0,-.8*b,.12*b)]},k:.13,rx:.05,ry:-.35,arc:0,s:1.2,mat:{tint:[0,.62,.4],film:1.2}},
 photos:{q:t=>[...Array(5)].map((_,i)=>{const a=(i-2)*(-.3+wob(t*.7,.07));return[Math.sin(-a)*.85,Math.cos(a)*.85-.72,(i-2)*.17,.33,.44,.012,.045,a]}),k:.01,rx:.15,ry:.5,arc:0,s:1.2,out:'spin',mat:{film:1.5,tint:[.02,.08,.05]}},
 arrows:{q:t=>[-1,1].flatMap(s=>{const x=s*.44,y=wob(t*1.4+s*.8,.11)+s*.1;return[rod(x,-.66+y,x,.5+y,.115),rod(x,.56+y,x-.3,.2+y,.115),rod(x,.56+y,x+.3,.2+y,.115)]}),k:.03,rx:.1,ry:-.4,arc:0,s:1.15,mat:{tint:TINT.pink,film:1.3}},
/* Moodle: downloading / a folder filling up / switched on, runs by itself */
 download:{q:t=>{const a=.16*Math.abs(Math.sin(t*1.7));return[rod(0,.86+a,0,-.1+a,.13),rod(0,-.18+a,-.36,.18+a,.13),rod(0,-.18+a,.36,.18+a,.13),rod(-.78,-.3,-.78,-.76,.1),rod(-.78,-.76,.78,-.76,.1),rod(.78,-.76,.78,-.3,.1)]},k:.03,rx:.12,ry:.4,arc:0,s:1.15,mat:{tint:[.25,0,.16],film:1.1}},
 folder:{q:t=>[box(0,-.06,.8,.52,{z:-.2,d:.01}),box(-.45,.6,.27,.03,{z:-.2,d:.01}),...[0,1,2].map(i=>{const p=loopy(t+i*1.6,4.8),y=.98-.88*sm(.08,.6,p),g=(1-sm(.85,1,p))*sm(0,.12,p);return[-.38+i*.38,y,-.04+i*.05,.17*g,.27*g,.008,.05*g-.02,wob(i*2+1,.12)*(1-sm(.2,.55,p))]}),box(0,-.24,.86,.36,{z:.2,d:.01})],k:.01,rx:.2,ry:-.45,arc:0,s:1.08,out:'rise',mat:{tint:[.9,.05,.7],film:1.6}},
 power:{q:t=>{const a=wob(t*1.5,.07);return[rod(0,.2+a,0,.9+a,.13,.2)]},more:()=>({ring:[0,-.06,0,.68,.135]}),k:.04,rx:.2,ry:.45,arc:0,s:1.15,mat:{tint:[.5,0,.34],film:1.6}},
/* this site: liquid / a wave of frames / an eye that follows you */
 blob:{q:t=>[...Array(7)].map((_,i)=>ball(Math.sin(t*(.5+i*.07)+i*1.9)*.55,Math.cos(t*(.62+i*.05)+i*2.6)*.5,.2+.05*(i%3),Math.sin(t*.7+i)*.3)),k:.62,rx:0,ry:0,arc:0,s:1.25,mat:{film:2.4}},
 wave:{q:t=>[...Array(12)].map((_,i)=>box((i-5.5)*.185,0,0,.1+.27*(1+Math.sin(t*2.6-i*.6)),{r:.066,d:.16})),k:.01,rx:.32,ry:-.6,arc:0,s:1.15,out:'zoom',mat:{film:2}},
 eye:{q:()=>[ball(sx*.26,-sy*.22,.37,.1),...[-2,-1,0,1,2].map(i=>{const a=1.571+i*.42;return rod(Math.cos(a)*1.0,Math.sin(a)*1.0,Math.cos(a)*1.2,Math.sin(a)*1.2,.045)})],more:()=>({ring:[0,0,0,.74,.1]}),k:.02,rx:0,ry:0,sway:.35,arc:0,s:1.08,mat:{film:2}},
/* ShopCLI: the prompt / the shop / the idea */
 prompt:{q:t=>[rod(-.78,.5,-.2,.02,.14),rod(-.2,.02,-.78,-.46,.14),box(.42,-.48,.36*sm(.15,.4,Math.abs(Math.sin(t*1.8))),0,{r:.12,d:0})],k:.03,rx:.1,ry:-.4,arc:0,s:1.2,mat:{tint:TINT.aqua,film:1.1}},
 bag:{q:t=>[box(0,-.3,.56,.46,{d:.2,r:.1}),...[0,1,2].map(i=>ball(-.3+i*.3,.56+.12*Math.abs(Math.sin(t*1.5+i*1.1)),.1+.03*(i%2),-.05))],more:()=>({ring:[0,.3,.2,.3,.055]}),k:.02,rx:.15,ry:.5,arc:0,s:1.15,out:'fall',mat:{tint:[.3,.03,0],film:1.2}},
 bulb:{q:t=>{const g=.5+.5*Math.sin(t*1.6);return[ball(0,.24,.54),box(0,-.38,.13,.05,{d:.13,r:.1}),box(0,-.62,.17,0,{d:.17,r:.06}),box(0,-.78,.12,0,{d:.12,r:.055}),...[-2,-1,0,1,2].map(i=>{const a=1.571+i*.62,r=.78;return rod(Math.cos(a)*r,.24+Math.sin(a)*r,Math.cos(a)*(r+.1+.1*g),.24+Math.sin(a)*(r+.1+.1*g),.045)})]},k:.09,rx:.05,ry:0,arc:0,s:1.1,mat:{tint:[0,.04,.36],film:1}},
/* writing: a pen drawing its line */
 pen:{q:t=>{const p=ez(cl(loopy(t,4.2)*1.25)),x=mix(-.85,.1,p);return[rod(x+.24,-.42,x+.86,.42,.125),ball(x+.12,-.58,.085),ball(x+.05,-.68,.045),rod(-.85,-.78,x+.02,-.78,.035)]},k:.1,rx:.05,ry:-.2,arc:0,s:1.25,mat:{film:1.6}}
});
/* which picture goes where; paper = the drawing the glass bends */
const CAST={
 'agent-poc':{card:'lens',hero:'vault',end:'check',paper:['table','graph']},
 order:{card:'printer',hero:'watch',end:'key',paper:['invoice','ticks']},
 studio:{card:'temple',hero:'browser',end:'balloon',paper:['plan','wire']},
 family:{card:'heart',hero:'photos',end:'arrows',paper:['frames','curve']},
 moodle:{card:'download',hero:'folder',end:'power',paper:['files','sound']},
 'this-site':{card:'blob',hero:'wave',end:'eye',paper:['contour','beats']},
 shopcli:{card:'prompt',hero:'bag',end:'bulb',paper:['code','uml']}
};
/* line drawings, centred on the glass and fading out around it. u = unit size */
const seedy=n=>{let s=n;return()=>(s=(s*16807)%2147483647)/2147483647};
const PAPER={
 table(x,u){for(let r=-7;r<=7;r++)for(let c=-6;c<=6;c++){x.strokeRect(c*u*.44,r*u*.22,u*.44,u*.22);if((r*7+c*3)%4)x.fillRect(c*u*.44+u*.06,r*u*.22+u*.085,u*(.1+((r*5+c*11)%7+7)%7*.03),u*.05)}},
 graph(x,u){const R=seedy(11),p=[...Array(26)].map(()=>[(R()-.5)*u*4.2,(R()-.5)*u*3]);p.forEach((a,i)=>{p.map((b,j)=>[Math.hypot(a[0]-b[0],a[1]-b[1]),j]).sort((m,n)=>m[0]-n[0]).slice(1,3).forEach(([,j])=>{x.beginPath();x.moveTo(...a);x.lineTo(...p[j]);x.stroke()});x.beginPath();x.arc(a[0],a[1],u*(.03+.03*(i%3)),0,7);x.fill()})},
 invoice(x,u){for(let i=-2;i<=2;i++){const l=i*u*1.05-u*.45;x.strokeRect(l,-u*1.5,u*.9,u*3);for(let j=0;j<13;j++)x.fillRect(l+u*.1,-u*1.35+j*u*.21,u*(j%4===0?.35:.66),u*.05)}},
 ticks(x,u){for(let i=0;i<60;i++){const a=i/60*6.2832,b=i%5?1.42:1.32;x.lineWidth=u*(i%5?.014:.035);x.beginPath();x.moveTo(Math.cos(a)*u*b,Math.sin(a)*u*b);x.lineTo(Math.cos(a)*u*1.52,Math.sin(a)*u*1.52);x.stroke()}for(const r of[.45,.95]){x.lineWidth=u*.014;x.beginPath();x.arc(0,0,u*r,0,7);x.stroke()}},
 plan(x,u){for(let i=-9;i<=9;i++){x.globalAlpha=.4;x.beginPath();x.moveTo(i*u*.25,-u*2);x.lineTo(i*u*.25,u*2);x.moveTo(-u*2.4,i*u*.25);x.lineTo(u*2.4,i*u*.25);x.stroke()}x.globalAlpha=1;x.lineWidth=u*.045;x.strokeRect(-u*1.25,-u*.75,u*2.5,u*1.5);x.beginPath();x.moveTo(-u*.25,-u*.75);x.lineTo(-u*.25,u*.25);x.moveTo(u*.5,u*.75);x.lineTo(u*.5,-u*.1);x.lineTo(u*1.25,-u*.1);x.stroke();x.lineWidth=u*.014;x.beginPath();x.arc(-u*.25,u*.75,u*.5,-1.571,0);x.stroke()},
 wire(x,u){for(const[l,t,w,h]of[[-1.6,-1.2,3.2,.3],[-1.6,-.75,1.9,1.2],[.45,-.75,1.15,.55],[.45,-.1,1.15,.55],[-1.6,.6,1,.7],[-.5,.6,1,.7],[.6,.6,1,.7]]){x.strokeRect(l*u,t*u,w*u,h*u);if(h>.5){x.beginPath();x.moveTo(l*u,t*u);x.lineTo((l+w)*u,(t+h)*u);x.moveTo((l+w)*u,t*u);x.lineTo(l*u,(t+h)*u);x.stroke()}}},
 frames(x,u){[[-1.3,-.7,-.12],[-.1,-.95,.08],[1.05,-.55,-.05],[-.85,.55,.1],[.4,.45,-.09],[1.5,.65,.12]].forEach(([a,b,r],i)=>{x.save();x.translate(a*u,b*u);x.rotate(r);x.strokeRect(-u*.45,-u*.52,u*.9,u*1.04);x.strokeRect(-u*.38,-u*.45,u*.76,u*.7);x.beginPath();x.arc(-u*.12,-u*.05,u*.13,0,7);x.arc(u*.14,-u*.02,u*.1,0,7);x.stroke();x.restore()})},
 curve(x,u){for(let i=-4;i<=4;i++){x.globalAlpha=.45;x.beginPath();x.moveTo(-u*2.4,i*u*.35);x.lineTo(u*2.4,i*u*.35);x.stroke()}x.globalAlpha=1;for(const[k,w]of[[1,.05],[.55,.02]]){x.lineWidth=u*w;x.beginPath();for(let i=0;i<=60;i++){const p=i/60,y=1.1-k*2.1/(1+Math.exp(-(p-.52)*9))+.04*Math.sin(p*31);i?x.lineTo((p*4.6-2.3)*u,y*u):x.moveTo((p*4.6-2.3)*u,y*u)}x.stroke()}},
 files(x,u){for(let r=-6;r<=6;r++){const y=r*u*.27;x.strokeRect(-u*1.75,y-u*.07,u*.11,u*.15);x.fillRect(-u*1.55,y-u*.02,u*(1.2+((r*37)%9+9)%9*.09),u*.05);x.fillRect(u*1.1,y-u*.02,u*.5,u*.05)}},
 sound(x,u){const R=seedy(5);x.lineCap='round';for(let r=-2;r<=2;r++)for(let i=-34;i<=34;i++){const h=u*(.03+.17*R()*Math.abs(Math.sin(i*.21+r)));x.lineWidth=u*.025;x.beginPath();x.moveTo(i*u*.07,r*u*.55-h);x.lineTo(i*u*.07,r*u*.55+h);x.stroke()}},
 contour(x,u){for(let r=-13;r<=13;r++){x.beginPath();for(let i=0;i<=70;i++){const X=(i/70-.5)*4.6,y=r*.13+.16*Math.sin(X*2.1+r*.16)+.07*Math.sin(X*4.7-r*.3);i?x.lineTo(X*u,y*u):x.moveTo(X*u,y*u)}x.stroke()}},
 beats(x,u){for(let i=-40;i<=40;i++){x.lineWidth=u*(i%5?.012:.03);x.beginPath();x.moveTo(i*u*.06,-u*(i%5?1:1.35));x.lineTo(i*u*.06,u*(i%5?1:1.35));x.stroke()}},
 code(x,u){x.font=`500 ${u*.17}px ui-monospace,Consolas,monospace`;['$ shop list --category books','  12 items','$ shop cart add 0042 --qty 2','  added','$ shop cart show','  0042  x2   58.00','$ shop checkout','  order placed','$ shop order status','  packed','$ shop help','  list  cart  checkout  order'].forEach((l,i)=>x.fillText(l,-u*1.6,(i-5.4)*u*.25))},
 uml(x,u){const b=[[-1.6,-1.2],[-.35,-1.2],[.9,-1.2],[-1.6,-.15],[-.35,-.15],[.9,-.15],[-1,.85],[.3,.85]];b.forEach(([l,t])=>{x.strokeRect(l*u,t*u,u*.85,u*.6);x.beginPath();x.moveTo(l*u,(t+.18)*u);x.lineTo((l+.85)*u,(t+.18)*u);x.stroke();x.fillRect((l+.1)*u,(t+.28)*u,u*.5,u*.045);x.fillRect((l+.1)*u,(t+.4)*u,u*.36,u*.045)});x.beginPath();for(const[a,c]of[[0,3],[1,4],[2,5],[3,6],[4,6],[5,7]]){x.moveTo((b[a][0]+.42)*u,(b[a][1]+.6)*u);x.lineTo((b[c][0]+.42)*u,b[c][1]*u)}x.stroke()}
};
function paperOn(c,name,w,h,cx,cy,u,color){const z=MOB?1.5:Math.min(2,Math.max(1.25,dpr));c.width=Math.round(w*z);c.height=Math.round(h*z);const x=c.getContext('2d');x.scale(z,z);x.strokeStyle=x.fillStyle=color;x.lineWidth=u*.014;x.save();x.translate(cx,cy);PAPER[name](x,u);x.restore();
  x.globalAlpha=1;x.globalCompositeOperation='destination-in';const g=x.createRadialGradient(cx,cy,u*.7,cx,cy,u*1.95);g.addColorStop(0,'#000');g.addColorStop(1,'#0000');x.fillStyle=g;x.fillRect(0,0,w,h);x.globalCompositeOperation='source-over'}
