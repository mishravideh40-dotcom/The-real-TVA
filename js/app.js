(async()=>{
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const get=f=>fetch('data/'+f+'.json').then(r=>{if(!r.ok)throw Error(f+' '+r.status);return r.json()});
let W,EV,HR,ED,SAY,CL,LG,CH,FXT,SCORE;
try{[W,EV,HR,ED,SAY,CL,LG,CH,FXT,SCORE]=await Promise.all(['world','events','heroes','earth','lines','clips','logos','choices','fx','score'].map(get))}catch(e){$('card').innerHTML='<h1>The map did not load</h1><p>Reload the page to try again.</p>';console.error(e);return}
const{places:PL,factions:FA,stones:ST,eras:ERA,kinds:KI}=W,{S3,HX,HY}=Art,N=EV.length;Art.link(FA,HR);const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const store={get(k){try{return localStorage.getItem('mciv-'+k)}catch{return null}},set(k,v){try{localStorage.setItem('mciv-'+k,v)}catch{}}};

let real=store.get('l-real')!='0';Art.official(LG.emblems,real);
const film=n=>real&&LG.films[n]?`<img class="film" src="logos/${LG.films[n]}" alt="${esc(n)}" title="${esc(n)}">`:esc(n);
// ---------- boards
const COLS=ED.cols,ROWS=ED.rows,KE=COLS*S3/(2*Math.PI),D=Math.PI/180,mil=l=>1.25*Math.log(Math.tan(Math.PI/4+.4*l*D));
const B={earth:{n:'Earth',w:COLS,h:ROWS,cell:(q,r)=>ED.tiles[r]?.[q]??'.'},cosmos:{n:'Cosmos',w:46,h:29,m:14},multiverse:{n:'Multiverse',w:46,h:29,m:14}};
const cx=(q,r)=>S3*(q+.5+(r&1)/2),cy=r=>1.5*r+1;
const toHex=(x,y)=>{let b=[0,0,1e9];const r0=Math.round((y-1)/1.5);for(let r=r0-1;r<r0+2;r++){const q0=Math.round(x/S3-.5-(r&1)/2);for(let q=q0-1;q<q0+2;q++){const d=(cx(q,r)-x)**2+(cy(r)-y)**2;if(d<b[2])b=[q,r,d]}}return b};
for(const k in B){const b=B[k];b.k=k;b.W=S3*(b.w+.5);b.H=1.5*b.h+.5;b.m??=0;b.mx=b.m*S3;b.my=b.m*1.5} // m: extra tiles painted past the edge of space
for(const k in PL){const p=PL[k],a=p.at;p.id=k;p.about=p.x;p.size=p.r;let x,y; // r becomes the hex row below
 if(p.b=='earth'){let lon=a[1];if(lon<ED.lon0)lon+=360;x=(lon-ED.lon0)*D*KE;y=(mil(ED.top)-mil(a[0]))*KE;[p.q,p.r]=toHex(x,y);x=cx(p.q,p.r);y=cy(p.r)}
 else{x=S3*(a[0]+.5);y=1.5*a[1]+1;[p.q,p.r]=toHex(x,y)}
 p.x=x;p.y=y}
// sea depth by distance from land
const depth=[];{let f=[];for(let r=0;r<ROWS;r++)for(let q=0;q<COLS;q++){const l=ED.tiles[r][q]!='.';depth[r*COLS+q]=l?0:9;if(l)f.push([q,r])}
 for(let d=0;d<4;d++){const n=[];for(const[q,r]of f)for(const[a,b]of nb(q,r)){const i=b*COLS+a;if(a>=0&&b>=0&&a<COLS&&b<ROWS&&depth[i]==9){depth[i]=d;n.push([a,b])}}f=n}}
function nb(q,r){const o=r&1;return[[q+1,r],[q+o,r+1],[q+o-1,r+1],[q-1,r],[q+o-1,r-1],[q+o,r-1]]} // E SE SW W NW NE
const EDGE=[[1,2],[2,3],[3,4],[4,5],[5,0],[0,1]];
const dist=(q,r,a,b)=>{const f=(q,r)=>{const x=q-(r-(r&1))/2;return[x,r,-x-r]},A=f(q,r),C=f(a,b);return Math.max(...A.map((v,i)=>Math.abs(v-C[i])))};

function paint(b,c,s,ox,oy,x0,y0,x1,y1){ // draw tiles in world window at s px per unit
 const r0=Math.max(-b.m,Math.floor(y0/1.5)-1),r1=Math.min(b.h-1+b.m,Math.ceil(y1/1.5)),q0=Math.max(-b.m,Math.floor(x0/S3)-1),q1=Math.min(b.w-1+b.m,Math.ceil(x1/S3));
 for(let r=r0;r<=r1;r++)for(let q=q0;q<=q1;q++){const x=cx(q,r)*s+ox,y=cy(r)*s+oy;
  if(b.k=='earth')Art.tile(c,x,y,s,b.cell(q,r),q,r,depth[r*COLS+q]);
  else{const m=b.k=='multiverse',n=Math.sin(q*.33+Math.sin(r*.41)*1.7)+Math.sin(r*.37-q*.13),t=(n+2)/4,k=Art.rnd(q,r);
   c.fillStyle=Art.mix(m?'#1d0b2e':'#0a1230',m?(k>.5?'#7a2352':'#5a1f7a'):(q+r*.6>34?'#5a2a6e':'#1f4f7a'),t*t*.85+k*.05);Art.hexPath(c,x,y,s*1.01);c.fill();
   c.strokeStyle='rgba(255,255,255,.045)';c.lineWidth=Math.max(.6,s*.03);c.stroke();
   for(let i=0;i<2;i++)if(Art.rnd(q,r,i+3)>.55){c.fillStyle=['#fff','#ffe2ac','#b8dcff'][Math.abs(q*r%3)];c.globalAlpha=.35+.6*Art.rnd(r,q,i);const z=s*(.02+.05*Art.rnd(q,r,i+7)**4);c.beginPath();c.arc(x+(Art.rnd(q,r,i+5)-.5)*1.4*s,y+(Art.rnd(q,r,i+6)-.5)*1.4*s,Math.max(.6,z),0,7);c.fill();c.globalAlpha=1}}}
 if(b.k=='earth'){c.lineCap='round';c.strokeStyle='#e8f6ff';c.lineWidth=s*.11;c.beginPath();
  for(let r=r0;r<=r1;r++)for(let q=q0;q<=q1;q++)if(b.cell(q,r)!='.')nb(q,r).forEach(([a,d],i)=>{if(b.cell(a,d)=='.'){const x=cx(q,r)*s+ox,y=cy(r)*s+oy,[e,f]=EDGE[i];c.moveTo(x+HX[e]*s,y+HY[e]*s);c.lineTo(x+HX[f]*s,y+HY[f]*s)}});c.stroke()}
}
function bitmap(b){if(b.bmp)return b.bmp;const s=b.k=='earth'?11:30,c=document.createElement('canvas');c.width=Math.ceil((b.W+2*b.mx)*s);c.height=Math.ceil((b.H+2*b.my)*s);paint(b,c.getContext('2d'),s,b.mx*s,b.my*s,-b.mx,-b.my,b.W+b.mx,b.H+b.my);if(b.m){const c2=c.getContext('2d'),w=c.width,h=c.height;c2.globalCompositeOperation='destination-out';for(const[x0,y0,x1,y1]of[[0,0,b.mx*s*.8,0],[w,0,w-b.mx*s*.8,0],[0,0,0,b.my*s*.8],[0,h,0,h-b.my*s*.8]]){const g=c2.createLinearGradient(x0,y0,x1,y1);g.addColorStop(0,'#000');g.addColorStop(1,'transparent');c2.fillStyle=g;c2.fillRect(0,0,w,h)}};b.bs=s;return b.bmp=c}

// ---------- state at each turn
let cur=0,S,sp=store.get('spoil')=='1',gate=false;
// a decision comes before its turn. ask = {n: the turn, i: the What If on show, or undefined while the question is open}
let ask=null,picks={};try{picks=JSON.parse(store.get('picks'))||{}}catch{}
const real1=c=>c.o.findIndex(o=>o.c),whatifs=()=>Object.entries(CH).flatMap(([id,c])=>c.o.map((o,i)=>[id,i,o])).filter(x=>!x[2].c);
function view(){if(!ask)return EV[cur];const e=EV[ask.n],c=CH[e.id],o=c.o[ask.i];return{...e,h:o?o.h:c.by,out:{},k:o?'other':'secret'}} // the turn being shown
function branch(){const s=stateAt(ask.n-1),e=EV[ask.n],o=CH[e.id].o[ask.i];s.own[e.p]??=['neutral',0];if(o){Object.assign(s.own,o.own);(o.ruin||[]).forEach(p=>{s.ruin.add(p);s.own[p]??=['neutral',0]});s.th=o.th;s.mood='whatif'}return s}
function stateAt(n){const s={own:{},ruin:new Set,name:{},st:{},act:new Set,out:{},tech:[],won:[],mood:'',th:0};
 for(let i=0;i<=n;i++){const e=EV[i];if(!s.own[e.p])s.own[e.p]=['neutral',0];
  Object.assign(s.own,e.own);(e.ruin||[]).forEach(p=>{s.ruin.add(p);s.own[p]??=['neutral',0]});Object.assign(s.name,e.name);
  for(const k in e.st||{}){s.st[k]=e.st[k];if(e.st[k])s.own[e.st[k]]??=['neutral',0]}
  (e.in||[]).forEach(h=>{s.act.add(h);delete s.out[h]});for(const h in e.out||{}){s.act.delete(h);s.out[h]=e.out[h]}
  (e.tech||[]).forEach(t=>s.tech.push([t,i]));if(e.won)s.won.push([e.won,i]);s.mood=e.mood||'';s.th=e.th}
 return s}
const pname=p=>S.name[p]||PL[p].n,hname=h=>/^(thor|loki|hela|thanos|namor|wenwu|drax|ego|ronan|jane|gorr|wong|ancient|isaiah|bashenga|shuri)$/.test(h)?HR[h][0]:(HR[h][1]||HR[h][0]).split(',')[0],locked=i=>EV[i].sp&&!sp;
const year=e=>{if(e.y<-10000)return Math.abs(e.y)>=1e9?(-e.y/1e9).toFixed(1)+'B BC':(-e.y/1e6).toFixed(1).replace('.0','')+'M BC';return e.y<0?-Math.round(e.y)+' BC':Math.floor(e.y)+(e.y<1000?' AD':'')};
const big=n=>n>=1e9?(n/1e9).toFixed(1)+'B':Math.round(n/1e6)+'M';
function people(e){if(e.mood=='battleworld')return'Unknown';const p=W.pop;if(e.y<p[0][0])return'None yet';let i=1;while(i<p.length-1&&p[i][0]<e.y)i++;const[a,b]=p[i-1],[c,d]=p[i],t=Math.min(1,(e.y-a)/(c-a));return big((b+(d-b)*t)*(e.mood=='snap'||e.id=='snap'?.5:1))}
let terr={};
function borders(){terr={};for(const k in B){const b=B[k],m=new Map;
 for(const p in S.own){const P=PL[p],[f,r]=S.own[p];if(P.b!=k||!r||f=='neutral')continue;
  for(let y=P.r-r;y<=P.r+r;y++)for(let x=P.q-r-1;x<=P.q+r+1;x++){if(x<0||y<0||x>=b.w||y>=b.h)continue;const d=dist(P.q,P.r,x,y);if(d>r)continue;
   if(k=='earth'&&d>0&&b.cell(x,y)=='.'&&f!='talokan')continue;const i=y*b.w+x,o=m.get(i);if(!o||d-r<o[1])m.set(i,[f,d-r])}}
 const g={};for(const[i,[f]]of m){const q=i%b.w,r=(i-q)/b.w,t=g[f]??={fill:new Path2D,edge:new Path2D},x=cx(q,r),y=cy(r);
  HX.forEach((h,j)=>t.fill[j?'lineTo':'moveTo'](x+h,y+HY[j]));t.fill.closePath();
  nb(q,r).forEach(([a,c],j)=>{const o=a<0||a>=b.w?0:m.get(c*b.w+a);if(!o||o[0]!=f){const[e,h]=EDGE[j];t.edge.moveTo(x+HX[e]*.93,y+HY[e]*.93);t.edge.lineTo(x+HX[h]*.93,y+HY[h]*.93)}})}
 terr[k]=g}}

// ---------- camera and drawing
const cv=$('map'),c=cv.getContext('2d'),mini=$('mini');let bd=B.earth,cam={x:180,y:60,s:6},VW=1,VH=1,dpr=1,dirty=true,anim=null,hits=[],pulse=0,dust=[];
const opt=i=>$('l-'+i).checked,imgs={};
function face(h){if(!imgs[h]){const i=imgs[h]=new Image;i.onload=()=>dirty=true;i.src='data:image/svg+xml,'+encodeURIComponent(Art.hero(HR[h],FA[HR[h][2]].c))}return imgs[h]}
function pad(){const r=$('card').getBoundingClientRect(),phone=innerWidth<=640;return phone?{l:0,t:56,b:r.height+8,r:0}:{l:r.width+20,t:56,b:0,r:$('drawer').hidden?0:$('drawer').offsetWidth}}
function minS(b=bd){const p=pad();return Math.min((VW-p.l-p.r)/b.W,(VH-p.t-p.b)/b.H)*.96}
function clamp(m,b=bd){const lo=minS(b);m.s=Math.max(lo,Math.min(b.k=='earth'?46:70,m.s));const p=pad(),mx=(VW/2-p.l)/m.s,Mx=(VW/2-p.r)/m.s,my=(VH/2-p.t)/m.s,My=(VH/2-p.b)/m.s;
 const f=(v,a,z,size)=>a+z>size?(size+a-z)/2:Math.max(a,Math.min(size-z,v));m.x=f(m.x,mx*.7,Mx*.7,b.W);m.y=f(m.y,my*.7,My*.7,b.H);return m}
function fly(t,ms=900){clamp(t);if(calm||!ms){cam=t;anim=null;dirty=true;return}anim={a:{...cam},b:t,t0:performance.now(),ms}}
function centre(x,y,s){const p=pad();return{x:x-(p.l-p.r)/2/s,y:y-(p.t-p.b)/2/s,s}}
function whole(ms){const s=minS();fly(centre(bd.W/2,bd.H/2,s),ms)}
function focus(p,ms){const P=PL[p],near=P.b=='earth'?Math.max(minS()*2.1,Math.min(15,VW/62)):Math.max(minS()*1.5,Math.min(VW,VH)/46);fly(centre(P.x,P.y,near),ms)}
function board(k,quiet){if(bd.k!=k){bd=B[k];bitmap(bd);cam=clamp({x:bd.W/2,y:bd.H/2,s:minS()});if(!quiet)whole(0)}tabsB();dirty=true}
const X=x=>(x-cam.x)*cam.s+VW/2,Y=y=>(y-cam.y)*cam.s+VH/2;
function size(){const r=cv.getBoundingClientRect();VW=r.width;VH=r.height;dpr=Math.min(2,devicePixelRatio||1);cv.width=VW*dpr;cv.height=VH*dpr;clamp(cam);dirty=true}
function gem(x,y,r,k){c.fillStyle='#160a10';c.beginPath();for(let i=0;i<6;i++)c.lineTo(x+HX[i]*r*1.25,y+HY[i]*r*1.35);c.fill();c.fillStyle=ST[k].c;c.beginPath();for(let i=0;i<6;i++)c.lineTo(x+HX[i]*r*.95,y+HY[i]*r*1.05);c.fill();c.fillStyle='rgba(255,255,255,.6)';c.beginPath();c.moveTo(x-r*.45,y-r*.4);c.lineTo(x,y-r*.8);c.lineTo(x,y-r*.1);c.fill()}

function draw(){
 const s=cam.s,e=view();c.setTransform(dpr,0,0,dpr,0,0);c.fillStyle=bd.k=='earth'?'#0a2742':bd.k=='cosmos'?'#0a1230':'#1d0b2e';c.fillRect(0,0,VW,VH);
 const bmp=bitmap(bd);
 if(s>bd.bs*1.5&&!anim)paint(bd,c,s,X(0),Y(0),cam.x-VW/2/s,cam.y-VH/2/s,cam.x+VW/2/s,cam.y+VH/2/s);
 else{c.imageSmoothingQuality='high';c.drawImage(bmp,X(-bd.mx),Y(-bd.my),(bd.W+2*bd.mx)*s,(bd.H+2*bd.my)*s)}
 // tree of timelines
 if(bd.k=='multiverse'){const g=PL.citadel;c.lineCap='round';for(const k in S.own){const p=PL[k];if(p.b!='multiverse'||k=='citadel'||k=='battleworld')continue;const dead=S.ruin.has(k);c.strokeStyle=dead?'rgba(120,90,100,.35)':S.mood=='incursion'?'rgba(255,90,60,.55)':'rgba(150,240,190,.4)';c.setLineDash(dead?[6,8]:[]);
   for(const w of[.34,.1]){c.lineWidth=w*s;c.beginPath();c.moveTo(X(g.x),Y(g.y));c.bezierCurveTo(X(g.x+(p.x-g.x)*.1),Y((g.y+p.y)/2),X(p.x),Y((g.y+p.y)/2),X(p.x),Y(p.y));c.stroke()}}c.setLineDash([])}
 if(opt('borders')){c.save();c.translate(X(0),Y(0));c.scale(s,s);c.lineCap='round';for(const f in terr[bd.k]){const t=terr[bd.k][f],col=FA[f].c;c.globalAlpha=.3;c.fillStyle=col;c.fill(t.fill);c.globalAlpha=.4;c.strokeStyle=col;c.lineWidth=.55;c.stroke(t.edge);c.globalAlpha=1;c.strokeStyle='#1a0a10';c.lineWidth=Math.max(.3,3.6/s);c.stroke(t.edge);c.strokeStyle=Art.mix(col,'#ffffff',.3);c.lineWidth=Math.max(.16,1.9/s);c.stroke(t.edge)}c.restore()}
 const snap=S.mood=='snap'||e.id=='snap'&&!ask;
 if(snap||/^(battleworld|incursion|whatif)$/.test(S.mood)){c.save();if(snap){c.globalCompositeOperation='saturation';c.fillStyle='rgba(120,120,120,.78)';c.fillRect(0,0,VW,VH);c.globalCompositeOperation='source-over';c.fillStyle='rgba(40,28,40,.22)'}else c.fillStyle=S.mood=='incursion'?'rgba(190,30,20,.2)':S.mood=='whatif'?'rgba(140,30,200,.24)':'rgba(20,130,50,.24)';c.fillRect(0,0,VW,VH);c.restore()}
 // sites
 const list=Object.keys(S.own).filter(k=>PL[k].b==bd.k).map(k=>PL[k]).sort((a,b)=>a.y-b.y),now=PL[e.p];
 for(const p of list){const x=X(p.x),y=Y(p.y),[f]=S.own[p.id],ru=S.ruin.has(p.id);if(x<-80||y<-80||x>VW+80||y>VH+80)continue;
  if(p.id==e.p){const R=p.b=='earth'?Math.max(24,1.5*s*(1+pulse*.35)):Math.max(26,(p0(p)+.7)*s*(1+pulse*.25));
   if(e.k=='war'||e.k=='loss'){const z=p.b=='earth'?R*1.25:R*1.4;c.lineJoin='round';Art.burstPath(c,x,y,z);c.fillStyle='#ffd21f';c.fill();c.strokeStyle='#0c0a10';c.lineWidth=3;c.stroke();Art.burstPath(c,x,y,z*.68);c.fillStyle='#ff5a1f';c.fill()}
   else for(const[w,k]of[[7,'#0c0a10'],[3.5,'#fff']]){c.strokeStyle=k;c.globalAlpha=1-pulse*.5;c.lineWidth=w;c.beginPath();c.ellipse(x,y,R,p.b=='earth'?R*.62:R,0,0,7);c.stroke();c.globalAlpha=1}}
  if(p.b=='earth')Art.site(c,x,y+s*.35,Math.max(17,Math.min(58,s*2.1)),p.k,ru,FA[f].c);else Art.planet(c,x,y,p0(p)*s,p.s,ru,p.q*7+p.r)}
 // banners: current event first, then the strongest places
 hits=[];const boxes=[],rank=p=>(p.id==e.p?1e6:0)+(S.own[p.id][0]!='neutral'?100:0)+S.own[p.id][1]*10-(S.ruin.has(p.id)?40:0);
 if(opt('units')&&now.b==bd.k){const u=unitBox(e,now,s),z=now.b=='earth'?Math.max(17,Math.min(58,s*2.1)):p0(now)*s;boxes.push([X(now.x)-z*.7,Y(now.y)-z*.7,z*1.4,z*1.3]);if(u)boxes.push([u.x-u.w/2,u.y,u.w,u.h])}
 const free=(x,y,w,h)=>!boxes.some(b=>x<b[0]+b[2]&&x+w>b[0]&&y<b[1]+b[3]&&y+h>b[1]);
 for(const p of[...list].sort((a,b)=>rank(b)-rank(a))){const x=X(p.x),y=Y(p.y),sz=p.b=='earth'?Math.max(17,Math.min(58,s*2.1)):p0(p)*s,top=p.b=='earth'?y+s*.35-sz*1.35:y-sz-6;hits.push([x-sz*.7,y-sz*1.2,sz*1.4,sz*1.9,p.id]);
  if(!opt('names')&&p.id!=e.p)continue;const[f]=S.own[p.id],ru=S.ruin.has(p.id),on=p.id==e.p,fs=on?18:15;c.font=`400 ${fs}px Anton,Impact,sans-serif`;const n=pname(p.id),tw=c.measureText(n).width,h=fs+13,w=tw+h+18,bx=x-w/2,by=top-h;
  if(p.id!=e.p&&!free(bx-3,by-3,w+6,h+6))continue;boxes.push([bx,by,w,h]);
  const col=ru?'#5d5a63':FA[f].c,k=6,slab=(x,y,w)=>{c.beginPath();c.moveTo(x+k,y);c.lineTo(x+w+k,y);c.lineTo(x+w-k,y+h);c.lineTo(x-k,y+h);c.closePath()};
  c.fillStyle='rgba(0,0,0,.5)';slab(bx+3,by+4,w);c.fill();c.fillStyle=on?'#ec1d24':'#0e0d13';slab(bx,by,w);c.fill();c.fillStyle=on?'#0e0d13':col;slab(bx,by,h);c.fill();
  c.strokeStyle=on?'#fff':'rgba(255,255,255,.55)';c.lineWidth=on?2.5:1;slab(bx,by,w);c.stroke();
  c.save();const g=(h-7)/24;c.translate(bx+3.5,by+3.5);c.scale(g,g);c.fillStyle=on?Art.mix(col,'#ffffff',.25):'#fff';c.fill(Art.glyph(ru?'skull':FA[f].g),'evenodd');c.restore();
  c.fillStyle=ru&&!on?'#aaa6b2':'#fff';c.textBaseline='middle';c.fillText(n,bx+h+9,by+h/2+1);hits.unshift([bx,by,w,h,p.id])}
 // stones
 if(opt('stones')){const at={};for(const k in S.st)if(S.st[k]&&PL[S.st[k]].b==bd.k)(at[S.st[k]]??=[]).push(k);for(const p in at){const P=PL[p],r=Math.max(6,Math.min(11,s*.8)),a=at[p],y=Y(P.y)+(P.b=='earth'?s*.35+13:p0(P)*s+15);a.forEach((k,i)=>gem(X(P.x)+(i-(a.length-1)/2)*r*2.3,y,r,k))}}
 // heroes at the event
 if(opt('units')&&now.b==bd.k&&e.h){const{n,z,x,y,per}=unitBox(e,now,s);
  e.h.forEach((h,i)=>{const row=Math.floor(i/per),inr=Math.min(per,n-row*per),ux=x+(i%per-(inr-1)/2)*(z+3),uy=y+z/2+row*(z+3);c.save();if(e.out?.[h])c.filter='grayscale(1) brightness(.75)';const im=face(h);if(im.complete&&im.naturalWidth)c.drawImage(im,ux-z/2,uy-z/2,z,z);c.restore();hits.unshift([ux-z/2,uy-z/2,z,z,'@'+h])})}
 if(snap&&!calm){c.fillStyle='rgba(214,190,160,.55)';if(!dust.length)for(let i=0;i<110;i++)dust.push([Math.random(),Math.random(),Math.random()]);const t=performance.now()/9000;for(const[a,b,z]of dust)c.fillRect(((a+t*(1+z))%1)*VW,((b-t*z+9)%1)*VH,1.5+z*3,1.5+z*2)}
 c.drawImage(shade(),0,0,VW,VH);drawMini()}
// darker corners, with print dots
let vg;function shade(){const w=Math.round(VW),h=Math.round(VH);if(vg&&vg.width==w&&vg.height==h)return vg;vg=document.createElement('canvas');vg.width=w;vg.height=h;const v=vg.getContext('2d'),g=v.createRadialGradient(w/2,h/2,Math.min(w,h)*.38,w/2,h/2,Math.hypot(w,h)*.56);g.addColorStop(0,'rgba(6,5,14,0)');g.addColorStop(1,'rgba(6,5,14,.72)');v.fillStyle=g;v.fillRect(0,0,w,h);v.fillStyle='rgba(6,5,14,.4)';v.beginPath();for(let r=0;r*8<h;r++)for(let q=0;q*8<w;q++){const x=q*8+(r%2)*4,y=r*8,d=Math.hypot((x-w/2)/w,(y-h/2)/h)*2-.78,z=Math.min(3,d*5);if(z>.4){v.moveTo(x+z,y);v.arc(x,y,z,0,7)}}v.fill();return vg}
function unitBox(e,P,s){if(!e.h)return null;const n=e.h.length,z=innerWidth<=640?46:58,per=Math.min(n,4),gems=opt('stones')&&Object.values(S.st).includes(e.p),y=Y(P.y)+(P.b=='earth'?s*.35+(gems?28:10):p0(P)*s+(gems?30:12));return{n,z,per,x:X(P.x),y,w:per*(z+3),h:Math.ceil(n/per)*(z+3)}}
const p0=p=>(p.size||1.2)*1.3; // planet radius in map units
function drawMini(){if(!mini.offsetWidth)return;const w=230,h=Math.round(w*bd.H/bd.W);if(mini.height!=h*2){mini.width=w*2;mini.height=h*2;mini.style.height=h+'px'}const m=mini.getContext('2d'),k=w*2/bd.W;m.drawImage(bd.bmp,bd.mx*bd.bs,bd.my*bd.bs,bd.W*bd.bs,bd.H*bd.bs,0,0,w*2,h*2);for(const p in S.own)if(PL[p].b==bd.k&&S.own[p][0]!='neutral'){m.fillStyle=FA[S.own[p][0]].c;m.beginPath();m.arc(PL[p].x*k,PL[p].y*k,5,0,7);m.fill()}const P=PL[view().p];if(P.b==bd.k){m.strokeStyle='#fff';m.lineWidth=3;m.beginPath();m.arc(P.x*k,P.y*k,9,0,7);m.stroke()}m.strokeStyle='#fff';m.lineWidth=3;m.strokeRect((cam.x-VW/2/cam.s)*k,(cam.y-VH/2/cam.s)*k,VW/cam.s*k,VH/cam.s*k)}
let pulseT=0;
function loop(t){if(anim){let u=Math.min(1,(t-anim.t0)/anim.ms);const v=u<.5?4*u**3:1-((-2*u+2)**3)/2,{a,b}=anim,ls=Math.log(a.s)+(Math.log(b.s)-Math.log(a.s))*v;cam={x:a.x+(b.x-a.x)*v,y:a.y+(b.y-a.y)*v,s:Math.exp(ls)};if(u>=1)anim=null;dirty=true}
 if(!calm&&t<pulseT){pulse=(Math.sin(t/260)+1)/2;dirty=true}else if(pulse){pulse=0;dirty=true}
 if(!calm&&S&&(S.mood=='snap'||view().id=='snap')&&bd&&!document.hidden)dirty=true;
 if(dirty&&S){dirty=false;draw()}requestAnimationFrame(loop)}

// ---------- pointer
const pt=new Map;let moved=0,pinch=0;
const local=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
const at=(x,y)=>hits.find(h=>x>=h[0]&&y>=h[1]&&x<=h[0]+h[2]&&y<=h[1]+h[3])?.[4];
function zoomAt(x,y,f){const wx=(x-VW/2)/cam.s+cam.x,wy=(y-VH/2)/cam.s+cam.y,lo=minS(),s=Math.max(lo,Math.min(bd.k=='earth'?46:70,cam.s*f));anim=null;cam=clamp({s,x:wx-(x-VW/2)/s,y:wy-(y-VH/2)/s});dirty=true}
cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);pt.set(e.pointerId,local(e));moved=0;pinch=0;$('layers').open=false;$('hits').hidden=true};
cv.onpointermove=e=>{const p=local(e),o=pt.get(e.pointerId);if(!o){cv.classList.toggle('hot',!!at(...p));return}
 pt.set(e.pointerId,p);if(pt.size==2){const[a,b]=[...pt.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch)zoomAt((a[0]+b[0])/2,(a[1]+b[1])/2,d/pinch);pinch=d;moved=99;return}
 moved+=Math.abs(p[0]-o[0])+Math.abs(p[1]-o[1]);if(moved>5){anim=null;cam=clamp({s:cam.s,x:cam.x-(p[0]-o[0])/cam.s,y:cam.y-(p[1]-o[1])/cam.s});dirty=true}};
cv.onpointerup=cv.onpointercancel=e=>{const p=pt.get(e.pointerId);pt.delete(e.pointerId);pinch=0;if(p&&moved<=5&&e.type=='pointerup'){const h=at(...p);if(h)h[0]=='@'?openHero(h.slice(1)):openPlace(h)}};
cv.addEventListener('wheel',e=>{e.preventDefault();zoomAt(...local(e),Math.exp(-e.deltaY*(e.ctrlKey?.01:.0016)))},{passive:false});
mini.onpointerdown=mini.onpointermove=e=>{if(e.type=='pointermove'&&!e.buttons)return;const r=mini.getBoundingClientRect();anim=null;cam=clamp({s:cam.s,x:(e.clientX-r.left)/r.width*bd.W,y:(e.clientY-r.top)/r.height*bd.H});dirty=true};
$('zin').onclick=()=>zoomAt(VW/2,VH/2,1.5);$('zout').onclick=()=>zoomAt(VW/2,VH/2,1/1.5);$('zfit').onclick=()=>whole(500);

// ---------- interface
const KC={cosmic:'#7b3ff2',rise:'#1f7fd6',war:'#ec1d24',find:'#0f8fb0',hero:'#1f5fe0',loss:'#54505e',secret:'#8a35a8',other:'#c2457f'};
const pic=(h,extra='')=>`<button data-hero="${h}" class="${extra}" title="${esc(HR[h][0])}" aria-label="${esc(HR[h][0])}">${Art.hero(HR[h],FA[HR[h][2]].c)}</button>`;
const chip=f=>`<span class="chip" style="--c:${FA[f].c}">${Art.glyphSvg(FA[f].g)}</span>`;
// the question card, and the card for a What If
function askCard(el){const e=view(),c=CH[e.id],o=c.o[ask.i],cast=e.h,seen=picks[e.id]||[];
 el.innerHTML=`<div class="cover">${Art.cover(cast.map(h=>HR[h]),KC[e.k],e.k,cast,{},cast.map(h=>esc(HR[h][0])))}<span class="when">${o?'What if?':'Your call'}</span></div>`+(o
  ?`<h1>${esc(o.n)}</h1><div class="src"><span class="kind" style="--kc:${KC.other}">Another timeline</span><span>Threat ${o.th}/10</span></div><p>${esc(o.x)}</p><div class="opts"><button class="btn main" id="back">Back to what really happened</button><button class="btn" id="again">Choose again</button></div>`
  :`<h1>What would you do?</h1><p>${esc(c.q)}</p><div class="opts">${c.o.map((o,i)=>`<button class="btn" data-pick="${i}">${esc(o.t)}${seen.includes(i)?'<small>Tried</small>':''}</button>`).join('')}</div><p class="hint">One of these is what happened in the films. The rest open a What If. Next turn skips the choice.</p>`);
 el.querySelectorAll('[data-pick]').forEach(b=>b.onclick=()=>pick(+b.dataset.pick));if(o){$('back').onclick=()=>move(1);$('again').onclick=()=>pose(ask.n)}}
function card(){const e=EV[cur],el=$('card');el.scrollTop=0;el.classList.toggle('asking',!!ask&&!gate);if(ask&&!gate)return askCard(el);
 if(gate){el.innerHTML=`<div class="cover">${Art.cover([HR.doom],'#1f8a42','cosmic',['doom'],{},['Doctor Doom'])}<span class="when">December 2028</span></div><h1>Doomsday spoilers ahead</h1><p>The last six turns cover the plot and ending of Avengers: Doomsday. They stay hidden until you ask for them.</p><div class="row"><button class="btn main" id="ok">Show me Doomsday</button><button class="btn" id="no">Go back</button></div>`;
  $('ok').onclick=()=>{sp=true;store.set('spoil','1');gate=false;go(EV.findIndex(e=>e.sp));if(vo)say(clips(EV[cur]))};$('no').onclick=()=>{gate=false;render()};return}
 const rows=[],add=(a,b)=>b.length&&rows.push(`<dt>${a}</dt><dd>${b.map(x=>`<span>${x}</span>`).join('')}</dd>`);
 add('Where',[`<button class="link" data-place="${e.p}">${esc(pname(e.p))}</button>`]);
 add('Unlocked',(e.tech||[]).map(esc));add('Wonder',e.won?[esc(e.won)]:[]);
 add('Lost',Object.entries(e.out||{}).slice(0,6).map(([h,w])=>`<b>${esc(HR[h][0])}</b>: ${esc(w)}`).concat(Object.keys(e.out||{}).length>6?[`and ${Object.keys(e.out).length-6} more`]:[]));
 const mv=Object.entries(e.st||{});add('Stones',mv.length>3&&mv.every(m=>m[1]==mv[0][1])?[mv[0][1]?`All ${mv.length} are now at ${esc(pname(mv[0][1]))}`:'All six are gone']:mv.map(([k,p])=>`${ST[k].n} to ${esc(pname(p))}`));
 const cast=e.h||[],P=PL[e.p],f=S.own[e.p]?.[0];
 if(cast.length)rows.unshift(`<dt>Cast</dt><dd class="cast">${cast.map(h=>`<button class="link" data-hero="${h}">${esc(hname(h))}</button>`).join('')}</dd>`);
 el.innerHTML=`<div class="cover">${Art.cover(cast.map(h=>HR[h]),KC[e.k],e.k,cast,e.out,cast.map(h=>esc(HR[h][0])))}${cast.length?'':'<canvas id="spot" width="720" height="400"></canvas>'}<span class="when">${esc(e.d)}</span></div><h1>${esc(e.t)}</h1><div class="src"><span class="kind" style="--kc:${KC[e.k]}">${KI[e.k]}</span><span>${film(e.s)}</span><button id="hear" aria-label="Listen to this turn"><svg viewBox="0 0 20 20" width="16" aria-hidden="true"><path d="M2 7h4l5-5v16l-5-5H2z" fill="currentColor"/><path d="M13.500 6q3 4 0 8M16 3.500q5 6.500 0 13" fill="none" stroke="currentColor" stroke-width="1.800"/></svg><span>Listen</span></button></div><p>${esc(e.x)}</p>${(SAY[e.id]||[]).map(([h,t],i)=>`<div class="talk${i%2?' r':''}" id="q${i+1}">${pic(h)}<p><b>${esc(hname(h))}</b>${esc(t)}</p></div>`).join('')}${CH[e.id]?`<div class="opts"><button class="btn" id="what">${picks[e.id]?'Choose differently':'What would you have done?'}</button></div>`:''}<dl>${rows.join('')}</dl>`;if($('what'))$('what').onclick=()=>{stop();pose(cur)};$('hear').onclick=()=>{const on=document.body.classList.contains('talking');if(timer)stop();else if(on)hush();else say(clips(e))};if(document.body.classList.contains('talking'))lit(true);
 if(!cast.length){const v=$('spot').getContext('2d'),ru=S.ruin.has(e.p);if(P.b=='earth')Art.site(v,360,350,230,P.k,ru,FA[f].c);else Art.planet(v,360,215,P.s=='asgard'||P.s=='ship'?105:128,P.s,ru,P.q*7+P.r)}}
function stats(){const e=view(),n=Object.keys(ST);$('stats').innerHTML=`<button data-tab="log"><b>${year(e)}</b>${esc(ERA[e.e].n)}</button><button data-tab="about"><b>${people(e)}</b>People on Earth</button><button data-tab="heroes"><b>${S.act.size}</b>In play</button><button data-tab="heroes"><b>${Object.keys(S.out).length}</b>Lost</button><button data-tab="tech"><b>${S.tech.length}</b>Discoveries</button><button data-tab="stones"><span class="gems">${n.map(k=>`<i class="gem${S.st[k]?'':' off'}" style="--c:${ST[k].c}"></i>`).join('')}</span>Infinity Stones</button><button data-tab="about" id="threat" style="--w:${S.th*10}%;--tc:${S.th>7?'#ff4a3a':S.th>4?'#f0a02e':'#6fbf5a'}" aria-label="Threat ${S.th} out of 10"><i></i>Threat ${S.th}/10</button>`}
function tabsB(){const b=PL[view().p].b;$('boards').innerHTML=Object.keys(B).map(k=>`<button data-b="${k}" aria-pressed="${bd.k==k}">${B[k].n}${b==k&&bd.k!=k?' •':''}</button>`).join('')}
$('boards').onclick=e=>{const k=e.target.dataset.b;if(k){board(k);whole(0)}};
const cnt=ERA.map((_,i)=>EV.filter(e=>e.e==i).length);
function line(){const e=EV[cur].e;let i0=0;$('eras').innerHTML=ERA.map((a,i)=>{const f=i<e?100:i>e?0:(cur-i0+1)/cnt[i]*100;i0+=cnt[i];return`<div style="flex:${cnt[i]};--c:${a.c};--f:${f}%"><span>${esc(a.n)}</span></div>`}).join('');$('scrub').value=cur;$('scrub').setAttribute('aria-valuetext',EV[cur].d+', '+EV[cur].t);$('turnNo').textContent=`${cur+1} of ${N}`}
function render(){if(!timer)hush();S=ask?branch():stateAt(cur);borders();card();stats();line();tabsB();if(!$('drawer').hidden)codex(tab,sel);dirty=true}
let eraT,timer=0;
const splash=(t,q,cast)=>`<div class="reel">${cast.slice(0,9).map((h,i)=>`<i style="--i:${i};--k:${FA[HR[h][2]].c}"><svg viewBox="2 6 60 62" preserveAspectRatio="xMidYMin slice">${Art.bust(HR[h])}</svg></i>`).join('')}</div><div class="slab"><h2>${esc(t)}</h2><p>${esc(q)}</p></div>`;
function go(n,o={}){n=Math.max(0,Math.min(N-1,n));if(locked(n)){gate=true;stop();card();return}
 const was=EV[cur].e,first=!S;gate=false;ask=null;cur=n;render();const e=EV[n];store.set('turn',e.id);if(vo)pack(e.e)?.wait.catch(()=>{});theme(cue(e));if(!o.fast)fx(FXE[e.id]||e.k);if(!o.hash)history.replaceState(null,'','#'+e.id);
 pulseT=performance.now()+3200;const nb=PL[e.p].b,change=bd.k!=nb;if(opt('follow')||first){board(nb,1);if(change)cam=clamp(centre(PL[e.p].x,PL[e.p].y,minS()*1.05));focus(e.p,o.fast?0:900)}
 if(was!=e.e&&!first){const a=ERA[e.e],k=$('eraCard');k.hidden=true;void k.offsetWidth;k.style.setProperty('--c',a.c);k.innerHTML=splash(a.n,a.q,[...new Set(EV.filter((x,i)=>x.e==e.e&&!locked(i)).flatMap(x=>x.h||[]))]);k.hidden=false;clearTimeout(eraT);eraT=setTimeout(()=>k.hidden=true,2800)}}
function step(d){if(ask&&d>0)return go(ask.n);if(ask){ask=null;show(EV[cur].p);return}let n=cur+d;while(EV[n]&&EV[n].k=='other'&&!opt('other'))n+=d;if(!EV[n])return stop();if(d>0&&CH[EV[n].id]&&!picks[EV[n].id]&&!locked(n)&&opt('choices'))return pose(n,1);go(n)}
function show(p){render();pulseT=performance.now()+3200;const b=PL[p].b;if(opt('follow')){board(b,1);focus(p,900)}}
function note(i){const id=EV[ask.n].id;(picks[id]??=[]).includes(i)||picks[id].push(i);store.set('picks',JSON.stringify(picks))}
// ask the question. In playback an unanswered question follows the films after a while
function pose(n,quiet){ask={n};gate=false;show(EV[n].p);fx('choice');if(!quiet&&vo)say([EV[n].id+'_q'])}
function pick(i){const n=ask.n,on=timer;clearTimeout(timer);note(i);if(CH[EV[n].id].o[i].c){go(n);aloud(on);return}
 ask={n,i};show(EV[n].p);theme('era8');fx('whatif');aloud(on)}
const ico={play:'<svg viewBox="0 0 20 20" width="18"><path d="M5 3l12 7-12 7z" fill="currentColor"/></svg>',stop:'<svg viewBox="0 0 20 20" width="18"><path d="M4 3h4v14H4zM12 3h4v14h-4z" fill="currentColor"/></svg>'};
// ---------- music and effects. Browsers only allow sound after a tap, so nothing starts before the first one
let ac,mus,fxg,fxb,want='',now1=null,vox=false;const bufs={};
const FXE={};for(const[k,v]of Object.entries({thunder:'thor-banished wakanda-battle new-asgard-raid thor-falls nidavellir',snap:'snap tony-snaps',portal:'agamotto doctor-strange strange-crash endgame no-way-home illuminati multiverse-madness unmasked',web:'homecoming ferry elementals raimi brand-new-day',repulsor:'iron-man-cave i-am-iron-man iron-man-3 stark-expo ironheart',smash:'hulk-born harlem hulkbuster helicarrier sakaar-arena red-hulk she-hulk',shield:'rebirth cap-wakes new-cap stuttgart winter-soldier civil-war karli'}))for(const i of v.split(' '))FXE[i]=k;
const cue=e=>e.k=='war'?'battle':e.k=='loss'?'loss':'era'+e.e,raw=f=>fetch('audio/'+f+'.mp3').then(r=>{if(!r.ok)throw Error(f);return r.arrayBuffer()}),pull=f=>(f=='fx'?fxr:raw(f)).then(b=>new Promise((y,n)=>ac.decodeAudioData(b,y,n)));
let fxr=raw('fx'),late=null;fxr.catch(()=>{});
const level=()=>vox?.24:.6;
function duck(on){vox=on;if(!ac)return;const t=ac.currentTime;mus.gain.cancelScheduledValues(t);mus.gain.setTargetAtTime(level(),t,on?.12:.6);fxg.gain.setTargetAtTime(on?.42:.7,t,.05)}
function wake(){if(!opt('music')&&!opt('fx'))return;if(!ac){const A=window.AudioContext||window.webkitAudioContext;if(!A)return;ac=new A;mus=ac.createGain();fxg=ac.createGain();mus.gain.value=level();fxg.gain.value=.7;mus.connect(ac.destination);fxg.connect(ac.destination);pull('fx').then(b=>{fxb=b;if(late&&performance.now()-late[1]<1500)fx(late[0])}).catch(()=>{});if(want)theme(want)}if(ac.state!='running'&&!document.hidden)ac.resume().catch(()=>{})}
for(const t of['pointerup','touchend','keydown','click'])addEventListener(t,wake,{capture:true,passive:true});
document.addEventListener('visibilitychange',()=>{if(!ac)return;document.hidden?ac.suspend():ac.resume().catch(()=>{})});
async function theme(k){want=k;if(!ac&&opt('music'))raw('m-'+k).catch(()=>{});if(!ac||!opt('music')||now1?.k==k)return;try{bufs[k]??=pull('m-'+k);const b=await bufs[k];if(want!=k||now1?.k==k||!opt('music'))return;quiet();
  const s=ac.createBufferSource(),g=ac.createGain(),t=ac.currentTime;s.buffer=b;s.loop=true;s.loopStart=.2;s.loopEnd=.2+SCORE[k];g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(1,t+1.8);s.connect(g).connect(mus);s.start(0,.2);now1={k,s,g};
  const old=Object.keys(bufs).filter(x=>x!=k);if(old.length>2)delete bufs[old[0]]}catch{delete bufs[k]}}
function quiet(){if(!now1)return;const{s,g}=now1,t=ac.currentTime;g.gain.cancelScheduledValues(t);g.gain.setValueAtTime(g.gain.value,t);g.gain.linearRampToValueAtTime(0,t+1.6);s.stop(t+1.7);now1=null}
let fxs;function fx(k){if(!fxb)late=[k,performance.now()];if(!ac||!fxb||!opt('fx')||!FXT[k])return;try{fxs?.stop()}catch{}fxs=ac.createBufferSource();fxs.buffer=fxb;fxs.connect(fxg);fxs.start(0,Math.max(0,FXT[k][0]-.02),FXT[k][1]+.05)}
for(const i of['music','fx','choices']){const b=$('l-'+i);b.checked=store.get('l-'+i)!='0';b.onchange=()=>{store.set('l-'+i,b.checked?'1':'0');if(i=='music')b.checked?(wake(),theme(want||cue(EV[cur]))):ac&&quiet()}}
// the narrator: one clip per turn and one per era
const voice=new Audio;voice.preload='auto';let vo=store.get('voice')!='0',talk=0;
// clips are packed into one mp3 per era; data/clips.json says which bytes belong to which clip
const packs={};let url;
function pack(n){if(n>=ERA.length)return;const p=packs[n]??={};p.wait??=fetch('audio/era-'+n+'.mp3').then(r=>{if(!r.ok)throw Error('audio '+r.status);return r.blob()}).then(b=>p.blob=b).catch(e=>{delete packs[n];throw e});return p}
const QUIET='data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YQAAAAA=';
// a turn is the narrator, then each character with a line
const clips=e=>[e.id,...(SAY[e.id]||[]).map((_,i)=>e.id+'_'+(i+1))];
function speaker(id){const q=id&&id.startsWith(EV[cur].id+'_')?$('q'+id.slice(EV[cur].id.length+1)):null;document.querySelectorAll('.talk.on').forEach(x=>x.classList.remove('on'));if(q){q.classList.add('on');const c=$('card'),y=q.offsetTop+q.offsetHeight+14-c.clientHeight;if(y>c.scrollTop)c.scrollTo({top:y,behavior:calm?'auto':'smooth'})}}
function hush(){talk++;voice.onended=voice.onerror=null;voice.pause();speaker();lit(false)}
function lit(on){duck(on);document.body.classList.toggle('talking',on);const b=$('hear');if(b)b.lastElementChild.textContent=on?'Stop':'Listen'}
function say(ids,done){ids=ids.filter(i=>CL[i]);hush();const me=talk;const next=()=>{if(me!=talk)return;const id=ids.shift();if(!id){speaker();lit(false);done?.(true);return}
  const fail=()=>{if(me==talk){hush();done?.(false)}};const p=pack(CL[id][0]),go=()=>{if(me!=talk)return;const[,at,len]=CL[id];URL.revokeObjectURL(url);url=URL.createObjectURL(p.blob.slice(at,at+len,'audio/mpeg'));voice.onended=next;voice.onerror=fail;voice.src=url;voice.play().catch(fail)};
  lit(true);speaker(id);if(p.blob)go();else{voice.src=QUIET;voice.play().catch(()=>{});p.wait.then(go,fail)}};next()}
function stop(){clearTimeout(timer);timer=0;hush();$('play').innerHTML=ico.play;$('play').setAttribute('aria-label','Play the timeline')}
// playback: read the turn aloud, pause for a breath, move on. Muted, or with no sound, each turn lasts seven seconds
const ready=()=>{const e=EV[Math.min(N-1,cur+4)].e;if(e!=EV[cur].e)pack(e)?.wait.catch(()=>{})}; // fetch the next era's sound early
const lines=()=>{if(!ask)return clips(EV[cur]);const id=EV[ask.n].id;return[id+(ask.i==null?'_q':'_w'+ask.i)]};
const aloud=on=>{if(on)turn();else if(vo){ready();say(lines())}};
// Next and Previous read the new turn aloud. They stop at its end, unless the timeline was already playing
function move(d){const on=timer,from=cur,was=ask,era=EV[cur].e;clearTimeout(timer);if(was&&d>0&&was.i==null)note(real1(CH[EV[was.n].id]));step(d);if(gate||cur==from&&ask==was)return;const fresh=d>0&&EV[cur].e!=era;if(on)return turn(fresh);if(vo&&(ask||cur!=from||d>0)){ready();say([...(fresh?['era-'+EV[cur].e]:[]),...lines()])}}
function turn(newEra){const on=()=>{if(cur==N-1&&!ask){stop();return}move(1)};timer=1;
 const wait=ms=>{clearTimeout(timer);timer=setTimeout(on,ms)};const slow=ask?ask.i==null?9000:3000:900;if(!vo)return wait(ask?14000:7000);
 ready();say([...(newEra?['era-'+EV[cur].e]:[]),...lines()],ok=>{if(timer)wait(ok?slow:9000)})}
$('play').onclick=()=>{if(timer)return stop();if(cur==N-1&&!ask)go(0);if(gate)return;$('play').innerHTML=ico.stop;$('play').setAttribute('aria-label','Pause');turn(!ask&&(!cur||EV[cur-1].e!=EV[cur].e))};stop();
const mute=()=>{$('voice').setAttribute('aria-pressed',vo);$('voice').title=vo?'Voice-over on':'Voice-over off'};mute();
$('voice').onclick=()=>{vo=!vo;store.set('voice',vo?'1':'0');mute();if(timer){hush();clearTimeout(timer);turn()}else if(!vo)hush()};
$('next').onclick=()=>move(1);$('prev').onclick=()=>move(-1);$('scrub').max=N-1;$('scrub').oninput=e=>{stop();go(+e.target.value,{fast:1})};
for(const i of['borders','units','stones','names'])$('l-'+i).onchange=()=>dirty=true;
$('l-real').checked=real;$('l-real').onchange=e=>{real=e.target.checked;store.set('l-real',real?'1':'0');Art.official(LG.emblems,real);for(const h in imgs)delete imgs[h];render()};

// ---------- codex
let tab='log',sel=null;const TABS={log:'Chronicle',heroes:'Heroes',factions:'Factions',places:'Places',stones:'Stones',tech:'Discoveries',films:'Movies and shows',whatif:'What Ifs',about:'About'};
const evItem=i=>`<button class="item${i==cur?' on':''}" data-ev="${i}"><span class="yr">${year(EV[i])}</span><span>${locked(i)?'Hidden Doomsday turn':esc(EV[i].t)}<small>${esc(EV[i].s)}</small></span></button>`;
const hItem=h=>`<button class="item" data-hero="${h}"><span class="pic${S.out[h]?' gone':''}">${Art.hero(HR[h],FA[HR[h][2]].c)}</span><span>${esc(HR[h][0])}<small>${esc(S.out[h]||HR[h][1]||FA[HR[h][2]].n)}</small></span></button>`;
const hTile=h=>`<button class="tile${S.out[h]?' gone':''}" data-hero="${h}" style="--k:${FA[HR[h][2]].c}"><svg viewBox="0 4 64 66" aria-hidden="true">${Art.bust(HR[h])}</svg><b class="badge">${Art.glyphSvg(HR[h][7])}</b><span>${esc(hname(h))}</span></button>`;
const pItem=p=>`<button class="item" data-place="${p}">${chip(S.own[p]?.[0]||'neutral')}<span>${esc(pname(p))}<small>${S.ruin.has(p)?'In ruins':esc(FA[S.own[p]?.[0]||'neutral'].n)}</small></span></button>`;
// a season belongs to its show, and a turn can belong to two titles
const titles=s=>s.split(' / ').map(t=>t.replace(/, seasons? .*/,'')),FILMS={};EV.forEach((e,i)=>titles(e.s).forEach(t=>(FILMS[t]??=[]).push(i)));
const fItem=t=>{const a=FILMS[t],y=a.filter(i=>EV[i].y>1900).map(i=>Math.floor(EV[i].y));return`<button class="item" data-film="${esc(t)}"><span class="yr">${a.length} turn${a.length>1?'s':''}</span><span>${esc(t)}<small>${y.length?y[0]==y[y.length-1]?y[0]:y[0]+' to '+y[y.length-1]:'Ancient times'}</small></span></button>`};
const evs=f=>EV.map((e,i)=>i).filter(i=>i<=cur&&f(EV[i])).map(evItem).join('');
function codex(t,s){tab=t;sel=s??null;const d=$('drawer');let h='',title=TABS[t];
 if(t=='log')h=ERA.map((a,i)=>`<h3>${esc(a.n)}</h3>`+EV.map((e,j)=>e.e==i?evItem(j):'').join('')).join('');
 if(t=='heroes'){if(s){const r=HR[s];title=r[0];h=`<div class="cover big">${Art.cover([r],FA[r[2]].c,'hero',[s],S.out[s]?{[s]:1}:{},[esc(r[0])])}</div><div class="item flat"><span class="chip" style="--c:${FA[r[2]].c}">${Art.glyphSvg(r[7])}</span><span>${esc(r[1]||r[0])}<small>${esc(FA[r[2]].n)}. ${S.act.has(s)?'In play this turn.':S.out[s]?esc(S.out[s])+'.':'Has not appeared yet.'}</small></span></div><h3>Story so far</h3>${evs(e=>e.h?.includes(s)||e.in?.includes(s)||e.out?.[s])||'<p>Nothing yet. Play on.</p>'}`}
  else h=`<h3>In play</h3>${'<div class="grid">'+[...S.act].map(hTile).join('')+'</div>'}${Object.keys(S.out).length?'<h3>Lost</h3><div class="grid">'+Object.keys(S.out).map(hTile).join('')+'</div>':''}`}
 if(t=='factions'){const on={};for(const p in S.own){const f=S.own[p][0];if(f!='neutral'&&S.own[p][1])(on[f]??=[]).push(p)}
  h=Object.keys(on).sort((a,b)=>on[b].length-on[a].length).map(f=>`<div class="item fac"><span class="crest" style="--c:${FA[f].c}">${Art.glyphSvg(f)}</span><span><b>${esc(FA[f].n)}</b><small>${esc(FA[f].x)}</small></span></div>${on[f].map(p=>`<button class="link" style="margin:0 0 6px 92px;min-height:32px" data-place="${p}">${esc(pname(p))}</button>`).join('')}`).join('')||'<p>No faction holds territory yet.</p>'}
 if(t=='places'){if(s){const p=PL[s],o=S.own[s];title=pname(s);const st=Object.keys(S.st).filter(k=>S.st[k]==s);h=`<div class="item">${chip(o?.[0]||'neutral')}<span>${S.ruin.has(s)?'In ruins':esc(FA[o?.[0]||'neutral'].n)}<small>${B[p.b].n} map</small></span></div><p>${esc(p.about)}</p>${st.length?`<p>Holds the ${st.map(k=>ST[k].n).join(', ')}.</p>`:''}<button class="btn" data-fly="${s}">Show on the map</button><h3>What happened here</h3>${evs(e=>e.p==s||e.own?.[s]||e.ruin?.includes(s)||Object.values(e.st||{}).includes(s))}`}
  else h=Object.keys(B).map(b=>`<h3>${B[b].n}</h3>`+(Object.keys(S.own).filter(p=>PL[p].b==b).map(pItem).join('')||'<p>Nothing discovered yet.</p>')).join('')}
 if(t=='stones')h=Object.keys(ST).map(k=>{const p=S.st[k];return`<h3><span class="gem${p?'':' off'}" style="--c:${ST[k].c}"></span> ${ST[k].n}</h3><p>${p?`At <button class="link" data-place="${p}">${esc(pname(p))}</button>`:p===''?'Gone from this universe.':'Not found yet.'}</p>${evs(e=>e.st&&k in e.st)}`}).join('');
 if(t=='tech')h=(S.won.length?'<h3>Wonders</h3>'+S.won.map(([n,i])=>`<button class="item" data-ev="${i}"><span class="yr">${year(EV[i])}</span><span>${esc(n)}</span></button>`).join(''):'')+'<h3>Discoveries</h3>'+(S.tech.map(([n,i])=>`<button class="item" data-ev="${i}"><span class="yr">${year(EV[i])}</span><span>${esc(n)}</span></button>`).join('')||'<p>None yet.</p>');
 if(t=='films'){if(s){title=s;h=(real&&LG.films[s]?`<p>${film(s)}</p>`:'')+FILMS[s].map(evItem).join('')}else h=Object.keys(FILMS).sort((a,b)=>a.replace(/^The /,'').localeCompare(b.replace(/^The /,''))).map(fItem).join('')}
 if(t=='whatif'){const a=whatifs(),got=a.filter(([id,i])=>picks[id]?.includes(i)),hid=id=>locked(EV.findIndex(e=>e.id==id));h=`<p><b>${got.length} of ${a.length} What Ifs found.</b> At ${Object.keys(CH).length} big moments the game stops and asks what you would do.</p>`+Object.keys(CH).map(id=>[id,EV.findIndex(e=>e.id==id)]).sort((a,b)=>a[1]-b[1]).map(([id,n])=>`<h3>${esc(EV[n].t)}</h3>`+a.filter(x=>x[0]==id).map(([,i,o])=>{const ok=picks[id]?.includes(i);return`<button class="item" data-if="${n}${ok?'.'+i:''}"><span class="yr">${ok?'Found':'?'}</span><span>${ok?esc(o.n):'Not found yet'}<small>${esc(ok?o.t:'Go to this decision')}</small></span></button>`}).join('')).join('')+(Object.keys(picks).length?'<button class="btn" id="wipe">Forget my choices</button>':'')}
 if(t=='about')h=`<p>The Marvel Cinematic Universe as a strategy-game map, from the Big Bang to Avengers: Doomsday. Every turn is one event. Borders, heroes, stones and ruins all follow from the turns before it.</p><h3>Controls</h3><p>Next turn, or the left and right arrow keys, moves through time, with a narrator reading each turn and the characters answering in their own voices. Play, or Space, carries on from turn to turn by itself. The speaker button beside Play turns the voices off, and Listen on a card reads that turn again. At big moments the game asks what you would do. One answer is what happened, and the others show you a What If; you can switch the questions off under Options. Drag the map to move, scroll or pinch to zoom, and select any city, planet or portrait for its story.</p><h3>What is estimated</h3><p>Dates follow the MCU's own timeline where it gives one, and fan wikis for the rest. Ancient dates are approximate. Threat is this game's own score. Population is real-world history, halved after the Snap. Space and the multiverse are laid out for reading, not to scale, and a few towns sit one tile away from their neighbours so that both fit.</p><h3>Sources</h3><p><a href="https://marvelcinematicuniverse.fandom.com/wiki/Timeline">Marvel Cinematic Universe Wiki</a>, <a href="https://en.wikipedia.org/wiki/Marvel_Cinematic_Universe_timeline">Wikipedia</a>, and Hindi timeline videos translated for this project. Coastlines from Natural Earth. The film logos and a few team marks, such as the Avengers and Fantastic Four ones, come from Wikimedia Commons, which lists them as public domain; they are trademarks of Marvel. Turn off Official logos under Options to see the emblems drawn for this game instead. The narrator is a computer voice (Kokoro), and the characters are acted by another (Chatterbox). They do not copy the film actors, and the characters\' lines were written for this game, not taken from the films. The music and sound effects were made for this game too, with free instrument sounds (FluidR3); none of it is from the films. The What Ifs are invented here. The idea comes from <a href="https://karpathy.ai/usaciv/">usaciv</a> by Andrej Karpathy.</p><p>An unofficial fan project, not connected with Marvel or Disney.</p>${sp?'<button class="btn" id="hide">Hide Doomsday spoilers again</button>':''}`;
 d.innerHTML=`<header><h2>${esc(title)}</h2><button class="btn" id="shut" aria-label="Close">×</button></header><div id="tabs">${Object.keys(TABS).map(k=>`<button data-tab="${k}" aria-pressed="${k==t}">${TABS[k]}</button>`).join('')}</div><div id="body">${h}</div>`;
 d.hidden=false;$('codexBtn').setAttribute('aria-expanded','true');$('shut').onclick=shut;if($('wipe'))$('wipe').onclick=()=>{picks={};store.set('picks','{}');codex('whatif');card()};if($('hide'))$('hide').onclick=()=>{sp=false;store.set('spoil','0');if(EV[cur].sp)go(EV.findIndex(e=>e.sp)-1);else codex('about')};
 d.querySelector('#tabs [aria-pressed=true]').scrollIntoView({inline:'center',block:'nearest'});if(t=='log')d.querySelector('.on')?.scrollIntoView({block:'center'})}
function shut(){$('drawer').hidden=true;$('codexBtn').setAttribute('aria-expanded','false');sel=null}
const openHero=h=>codex('heroes',h),openPlace=p=>codex('places',p);
$('codexBtn').onclick=()=>$('drawer').hidden?codex('log'):shut();$('brand').onclick=()=>codex('about');
document.addEventListener('click',e=>{const b=e.target.closest('[data-hero],[data-place],[data-ev],[data-tab],[data-fly],[data-film],[data-if]');if(!b)return;const d=b.dataset;$('hits').hidden=true;
 if(d.hero)openHero(d.hero);else if(d.place)openPlace(d.place);else if(d.film)codex('films',d.film);else if(d.tab)codex(d.tab);else{if(innerWidth<=640)shut();if(d.if){stop();const[n,i]=d.if.split('.');if(i==null)pose(+n);else{ask={n:+n};pick(+i)}return}if(d.ev){stop();go(+d.ev)}else{board(PL[d.fly].b,1);focus(d.fly,700)}}});
// search: every word must match something, accents and small typing mistakes are forgiven
const plain=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/ø/g,'o').replace(/['’]s\b/g,'').replace(/[.'’]/g,'').replace(/[^a-z0-9]+/g,' ').trim();
const SHORT={nwh:'no way home',ffh:'far from home',aou:'age of ultron',iw:'infinity war',mom:'multiverse of madness',gotg:'guardians of the galaxy',aos:'agents of shield',catws:'winter soldier',spiderman:'spider man',ironman:'iron man',antman:'ant man',xmen:'x men',shangchi:'shang chi',whatif:'what if',ock:'octopus',cap:'captain'};
const near=(a,b,m)=>{if(Math.abs(a.length-b.length)>m)return false;let p=[...Array(b.length+1).keys()];for(let i=1;i<=a.length;i++){const q=[i];for(let j=1;j<=b.length;j++)q[j]=Math.min(p[j]+1,q[j-1]+1,p[j-1]+(a[i-1]!=b[j-1]));p=q}return p[b.length]<=m};
let index;const build=()=>{const I=[];
 for(const k in HR){const a=EV.map((e,i)=>i).filter(i=>EV[i].in?.includes(k)||EV[i].h?.includes(k));if(a.length)I.push({g:'Heroes and villains',e:HR[k].slice(0,2).map(plain),a:plain(HR[k][0]+' '+HR[k][1]),b:plain(FA[HR[k][2]].n),h:()=>hItem(k),at:a[0],n:a.length})}
 for(const t in FILMS)I.push({g:'Movies and shows',a:plain(t),b:'',h:()=>fItem(t),at:-1,n:4+FILMS[t].length});
 for(const k in PL){const i=EV.findIndex(e=>e.p==k||e.own?.[k]);if(i>=0)I.push({g:'Places',a:plain(PL[k].n),b:plain(PL[k].about),h:()=>pItem(k),at:i,n:1})}
 EV.forEach((e,i)=>I.push({g:'Turns',a:plain(e.t),b:plain([e.s,e.x,e.d,...(e.tech||[]),...(e.h||[]).flatMap(h=>HR[h].slice(0,2)),PL[e.p].n,...(SAY[e.id]||[]).map(l=>l[1])].join(' ')),h:()=>evItem(i),at:i,n:0}));
 for(const x of I){x.A=x.a.split(' ');x.B=x.b.split(' ')}return I};
function find(q){index??=build();const w=plain(q).split(' ').flatMap(x=>(SHORT[x]||x).split(' ')).filter(Boolean),all=w.join(' ');if(!w.length)return[];
 const run=(fuzzy,any)=>index.filter(x=>x.at<0||!locked(x.at)).map(x=>{let s=0;for(const t of w){const m=t.length>6?2:1;const v=x.A.includes(t)?10:x.A.some(y=>y.startsWith(t))?7:x.B.includes(t)?3:t.length>2&&x.B.some(y=>y.startsWith(t))?2:fuzzy&&t.length>3&&x.A.some(y=>near(t,y,m)||y.length>t.length&&near(t,y.slice(0,t.length),1))?4:0;if(!v&&!any)return null;s+=v}if(!s)return null;
  if(x.a==all||x.e?.includes(all))s+=30;else if(x.a.startsWith(all))s+=12;else if(x.a.includes(all))s+=6;return[s+Math.min(5,x.n/4),x]}).filter(Boolean).sort((a,b)=>b[0]-a[0]);
 let r=run(0);if(!r.length||r[0][0]<7*w.length){const f=run(1);if(f.length)r=f}return r.length?r:w.length>1?run(1,1):r}
$('q').oninput=()=>{const o=$('hits'),q=$('q').value.trim();if(!q){o.hidden=true;return}const r=find(q),g={};for(const[s,x]of r){const a=g[x.g]??={s,x:[]};if(a.x.length<({Turns:14}[x.g]||5))a.x.push(x)}
 for(const k in g)if(k=='Turns')g[k].x.sort((a,b)=>a.at-b.at);
 o.innerHTML=Object.entries(g).sort((a,b)=>b[1].s-a[1].s).map(([k,a])=>`<h3>${k}</h3>${a.x.map(x=>x.h()).join('')}`).join('')||'<p>Nothing matches that. Try a hero, a movie, a show or a place.</p>';o.hidden=false;o.scrollTop=0};
$('q').onfocus=()=>$('q').value&&$('q').oninput();
$('find').onkeydown=e=>{const a=[...$('hits').querySelectorAll('button')],i=a.indexOf(document.activeElement);if(e.key=='Enter'&&e.target==$('q')){a[0]?.click();$('q').blur()}
 else if(e.key=='ArrowDown'&&!$('hits').hidden){e.preventDefault();a[Math.min(a.length-1,i+1)]?.focus()}else if(e.key=='ArrowUp'&&i>=0){e.preventDefault();(a[i-1]||$('q')).focus()}};
addEventListener('keydown',e=>{if(e.key=='Escape'){$('hits').hidden=true;$('layers').open=false;shut();$('q').blur();return}if(e.ctrlKey||e.metaKey||e.altKey||/^(INPUT|TEXTAREA)$/.test(e.target.tagName))return;
 if(e.key=='ArrowRight')$('next').click();else if(e.key=='ArrowLeft')$('prev').click();else if(e.key==' '&&e.target.tagName!='BUTTON'&&e.target.tagName!='SUMMARY'){e.preventDefault();$('play').click()}else if(e.key=='/'){e.preventDefault();$('q').focus()}});
addEventListener('hashchange',()=>{const i=EV.findIndex(e=>'#'+e.id==location.hash);if(i>=0&&i!=cur)go(i)});
const ro=new ResizeObserver(size);ro.observe(cv);

// ---------- start: a shared link, else the last turn played, else the beginning
size();document.fonts?.ready.then(()=>dirty=true);
const start=data=>{const id=location.hash.slice(1)||data?.turn||store.get('turn');let i=EV.findIndex(e=>e.id==id);if(i<0)i=0;const g=locked(i);if(g)i=EV.findIndex(e=>e.sp)-1;bd=B[PL[EV[i].p].b];go(i,{fast:1});if(g){gate=true;card()}requestAnimationFrame(loop);
 if(!calm&&!data){const k=$('eraCard');k.style.setProperty('--c','#ec1d24');k.innerHTML=splash('Marvel Civilization','From the first light to Doomsday',['tony','steve','thor','wanda','peter','tchalla','natasha','banner','strange']);k.hidden=false;eraT=setTimeout(()=>k.hidden=true,2600)}};
start();
})();
