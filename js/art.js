// Everything drawn by hand: emblems, hero portraits, terrain, cities and planets.
const Art=(()=>{
const G={ // faction emblems on a 24 x 24 grid
 star:'M12 2l3 6.6 7 .8-5.2 4.8 1.4 7L12 17.7 5.8 21.200l1.4-7L2 9.400l7-.8z',
 eye:'M1 12Q12 1 23 12 12 23 1 12zM12 7.500a4.5 4.5 0 100 9 4.5 4.5 0 000-9z',
 claw:'M4 2l3 9-3 11c5-5 5-14 0-20zM11 2l3 9-3 11c5-5 5-14 0-20zM18 2l3 9-3 11c5-5 5-14 0-20z',
 hammer:'M4 3h16v8H4zM10.5 11h3v11h-3z',
 rings:'M8 4a7 7 0 100 14A7 7 0 008 4zm0 3a4 4 0 110 8 4 4 0 010-8zM16 6a7 7 0 100 14 7 7 0 000-14zm0 3a4 4 0 110 8 4 4 0 010-8z',
 gem:'M12 1l9 7-9 15L3 8z',
 skull:'M12 2a9 9 0 00-6 15.700V22h12v-4.300A9 9 0 0012 2zM8.5 9.500a2 2 0 110 4 2 2 0 010-4zm7 0a2 2 0 110 4 2 2 0 010-4z',
 wave:'M1 10q5.5-8 11 0t11 0v4q-5.5 8-11 0T1 14z',
 flame:'M12 1c1 5 7 7 7 13a7 7 0 01-14 0c0-3 2-4 2-7 2 1 3 2 3 4 2-3 3-6 2-10z',
 wing:'M12 21L1 5q8 1 11 6 3-5 11-6z',
 hour:'M4 2h16v3l-6 7 6 7v3H4v-3l6-7-6-7z',
 mask:'M2 6q10-5 20 0 0 11-7 13l-3-3-3 3Q2 17 2 6zM5 9l5 2.5-4 1zM19 9l-5 2.5 4 1z',
 hex:'M12 1l10 5.500v11L12 23 2 17.500v-11zM12 6l-5.5 3v6l5.5 3 5.5-3V9z',
 arrow:'M12 1l10 21h-5l-2-5H8.500L6 22H2zM12 9l-2 5h4z',
 crown:'M2 6l5 5 5-8 5 8 5-5-2 14H4z',
 four:'M15 2v11h4v4h-4v5h-5v-5H2v-4L9 2zM10 8l-3 5h3z'};
// one emblem per faction and per major hero, all drawn for this project
{const f=n=>+n.toFixed(2),C=(x,y,r)=>`M${f(x-r)} ${y}a${r} ${r} 0 1 0 ${f(2*r)} 0a${r} ${r} 0 1 0 ${f(-2*r)} 0z`,
 S=(n,R,r,x=12,y=12,o=-Math.PI/2)=>'M'+Array.from({length:n*2},(_,i)=>{const t=o+i*Math.PI/n,q=i%2?r:R;return f(x+q*Math.cos(t))+' '+f(y+q*Math.sin(t))}).join('L')+'z',
 O=(R=11.500,w=1.700)=>C(12,12,R)+C(12,12,f(R-w)),mir=d=>d+' '+d.replace(/([MLQ ])(-?[\d.]+) (-?[\d.]+)/g,(m,p,x,y)=>p+f(24-x)+' '+y),A='M10.700 4.300L13.400 4.300L17.700 18L14.700 18L13.900 15L9.800 15L8.400 18L5.600 18zM12.300 8.200L10.700 12.600L13.300 12.600z';
 const eyes=(x,y,w,h)=>mir(`M${f(12-x-w)} ${y}L${f(12-x)} ${f(y+h)}L${f(12-x-w*.7)} ${f(y+h*1.2)}z`),shieldRound=C(12,12,11.500)+C(12,12,9.600)+C(12,12,7.700)+S(5,7,2.700),cat='M3 1L8 5L16 5L21 1L20.500 12L17 18L12 23L7 18L3.500 12z'+eyes(1.500,11,5,2.600);
 Object.assign(G,{
 celestials:'M5 1L19 1L21.500 10L18 19L12 23L6 19L2.500 10z'+[5.500,9.500,13.500].map((y,i)=>C(8.300+i*.4,y,1.400)+C(15.700-i*.4,y,1.400)).join(''),
 wakanda:cat,asgard:'M3 4L5 2L19 2L21 4L21 9L19 11L5 11L3 9zM10.300 11L13.700 11L13.700 20L10.300 20zM9 20L15 20L15 23L9 23zM12 3.800L15 6.500L12 9.200L9 6.500z',
 eternals:O(),
 inhumans:O()+'M7 4L9.500 4L9.500 11Q9.500 13.500 12 13.500Q14.500 13.500 14.500 11L14.500 4L17 4L17 11Q17 15 13.400 15.800L13.400 20.500L10.600 20.500L10.600 15.800Q7 15 7 11z',target:C(12,12,11)+C(12,12,8.200)+C(12,12,5.400)+C(12,12,2.600),
 sorcerers:O()+S(4,9.300,6.400)+C(12,12,4.700)+'M8 12Q12 8.500 16 12Q12 15.500 8 12z'+C(12,12,1.200),
 frost:S(6,11.500,2.200)+C(12,12,1.300),
 darkelves:'M12 1Q4 1 5 11Q6 20 12 23Q18 20 19 11Q20 1 12 1z'+mir('M7.500 9Q9 7.500 10.800 10.500Q9.500 12.500 7.800 11.500z'),
 tenrings:Array.from({length:10},(_,i)=>{const t=i*Math.PI/5-Math.PI/2,x=f(12+8.600*Math.cos(t)),y=f(12+8.600*Math.sin(t));return C(x,y,2.500)+C(x,y,1.300)}).join('')+C(12,12,2),
 talokan:'M5 8.800A7 7 0 0119 8.800z'+[12.800,18].map(y=>`M1 ${y}Q4 ${y-4} 8 ${y}Q12 ${y+4} 16 ${y}Q19.500 ${y-3.5} 23 ${y}L23 ${y+2.6}Q19.500 ${y-.9} 16 ${y+2.6}Q12 ${y+6.6} 8 ${y+2.6}Q4 ${y-1.4} 1 ${y+2.6}z`).join(''),
 witches:'M1 7L6.500 11L8.500 2L12 9L15.500 2L17.500 11L23 7L18 20L12 15.500L6 20z',
 hydra:'M10.500 23L10.500 9L8 5L12 .5L16 5L13.500 9L13.500 23z'+C(11,5,.7)+C(13,5,.7)+C(4.200,6.700,.8)+C(19.800,6.700,.8)+mir('M9.300 23L6 23Q6.500 17.500 3.800 15.500Q1.500 13.500 2.200 10.500L.5 7.500L3.500 3L7.200 6.200L6.200 10Q5.500 11.800 7 13Q9.800 15.500 9.300 23z'),
 allies:O()+S(5,9.300,3.600),
 shield:O(11.700,1.300)+'M12 5L13.500 6.300L13 8L16 7.500L20.500 6L18.500 12L15 14.200L16 18L12 20.500L8 18L9 14.200L5.500 12L3.500 6L8 7.500L11 8L10.500 6.300z',
 redroom:O()+'M7 4.500L17 4.500L13 12L17 19.500L7 19.500L11 12z',
 kree:S(8,11.800,6)+C(12,12,4.400)+S(4,4,1.500),
 skrulls:'M1 6L5.500 8.500Q6.500 2 12 2T18.500 8.500L23 6L18.500 14.500L16 20L12 23L8 20L5.500 14.500z'+eyes(1.500,10,4.200,2.200)+'M9.500 16.500L14.500 16.500L13.800 17.700L10.200 17.700zM10.500 19L13.500 19L13 20L11 20z',
 nova:S(4,11.800,2.600)+C(5.200,5.200,2)+C(18.800,5.200,2)+C(12,12,1.500)+C(5.200,18.800,2)+C(18.800,18.800,2),
 ravagers:'M12 1Q13 7 17 10Q20 13 18.500 17Q17 22.500 12 23Q7 22.500 5.500 17Q4.500 13 7 9.500Q8 12 9.500 12Q12.500 8 12 1zM12 12Q15.500 16 14 19Q12 21 10 19Q9 16 12 12z',
 ego:C(12,12,7)+C(9.500,10,1.800)+C(14.500,14.500,1.200)+'M1 16.500Q3 11 4 12Q3 15 5.500 16.500Q12 20 19.500 11Q22 7 20 6.500Q24 5 22 10Q15 21 6 19.500Q1.500 19 1 16.500z',
 stark:O()+S(3,8.200,4.100,12,12,Math.PI/2)+C(12,12,2.400),
 avengers:O()+A,newavengers:S(6,12,10.400)+S(6,10,8.660)+A,
 guardians:'M2 2L22 2L20.500 14L12 23L3.500 14z'+S(5,7.500,3,12,11),
 thanos:'M6 23L6 16.500L3.500 12.500L3.500 6L6.500 6L6.500 3.500L10 3.500L10 2L13.500 2L13.500 3.500L17 3.500L17 6L20.500 6L20.500 14L18 17L18 23z'+[5.700,9,12.300,15.600].map(x=>C(x+.6,8.300,1.150)).join('')+C(12,14,2.300)+'M6.800 19L17.200 19L17.200 20.300L6.800 20.300z',
 ultron:'M4 1L12 4L20 1L22 10L18 19L12 23L6 19L2 10z'+eyes(1.800,8.500,5,2.600)+'M8 15.500L16 15.500L14 19L10 19z',
 highevo:S(6,11.800,10.220)+S(6,9.600,8.310)+S(3,7.200,3.600)+C(12,12,1.500),
 sakaar:'M12 1Q20.500 2 20.500 11L20.500 22L14.800 22L14.800 14.500L17 14.500L17 11L7 11L7 14.500L9.200 14.500L9.200 22L3.500 22L3.500 11Q3.500 2 12 1z',
 kingpin:'M12 1L17.500 5L15.500 11L8.500 11L6.500 5zM12 3.500L14.500 5.500L12 9L9.500 5.500zM10.800 12L13.200 12L13.200 23L10.800 23z',
 hand:'M6 13L4 7.500Q4 5.500 6 6L8 11L8 3.500Q9 1.500 10.300 3.500L10.800 10L11.700 2Q13 .5 14 2.200L13.900 10.200L15.800 4Q17.200 3 17.900 4.800L17 13L19.500 11.500Q21.500 11.500 20.800 13.500L16.500 20Q15 23 11.500 23Q7.500 22.500 6 13z',
 defenders:'M4 0L8.500 6L15.500 6L20 0L19.500 13L16 20L12 23L8 20L4.500 13z'+eyes(1.600,10.500,4.600,2.400),
 government:'M3 3Q12 -.5 21 3L21 11Q21 19 12 23.500Q3 19 3 11z'+S(5,6.500,2.500,12,11.500),
 tva:O()+'M11 5L13 5L13 11.500L17.500 14L16.500 15.700L11 12.700z'+[0,1,2,3].map(i=>C(f(12+7.600*Math.cos(i*Math.PI/2+.8)),f(12+7.600*Math.sin(i*Math.PI/2+.8)),.8)).join(''),
 kang:O(11.500,1.800)+O(7.800,1.800)+C(12,12,3),
 xmen:O()+'M5.500 5.500L9 5.500L12 9.800L15 5.500L18.500 5.500L14 12L18.500 18.500L15 18.500L12 14.200L9 18.500L5.500 18.500L10 12z',
 ff:O()+'M14.500 4.500L14.500 13.500L17.500 13.500L17.500 16L14.500 16L14.500 19.500L11.500 19.500L11.500 16L5.500 16L5.500 13.500L11.500 4.500zM11.500 9.200L8.700 13.500L11.500 13.500z',
 doom:'M12 .5Q2.500 2.500 2.500 14L4.500 23L19.500 23L21.500 14Q21.500 2.500 12 .5zM6.500 9L17.500 9L17.500 16L14.500 21L9.500 21L6.500 16z'+mir('M8 11L11 11.700L11 13L8 13z')+'M9.500 16L14.500 16L14.500 17L9.500 17zM10 18.200L14 18.200L13.700 19.200L10.300 19.200z',
 neutral:'M12 2L20 12L12 22L4 12zM12 7L16 12L12 17L8 12z',
 // heroes
 roundshield:shieldRound,redstar:S(5,12,4.700),
 spider:C(12,9,2)+'M12 11.200Q15 13 14 17.500L12 20.500L10 17.500Q9 13 12 11.200z'+mir('M10.300 10L5.500 7L6 1.500L4 7.700L9.800 11.500zM9.800 12.200L3.500 11.200L1 15L3 12.700L9.500 13.700zM9.500 14.500L4.500 16.500L4.500 22.500L6 17.500L9.500 16.200z'),
 bow:'M8 1Q19.500 3.500 20 10.400L17.300 10.400Q16.500 5.500 8.600 3.300zM8 23Q19.500 20.500 20 13.600L17.300 13.600Q16.500 18.500 8.600 20.700zM7.400 1.500L8 3.500L3.400 10.800L1.900 10.800zM7.400 22.500L8 20.500L3.400 13.200L1.900 13.200zM1.500 11.300L20.500 11.300L20.500 8.800L24 12L20.500 15.200L20.500 12.700L1.500 12.700z',
 fist:'M4 10L4 6.500Q4 5 6 5L7.500 5L7.500 4Q9 2.500 11 4Q13 2.500 14.500 4Q17 3 18 5L19 5.500Q21 7 20.500 12L18 17L18 23L7.500 23L7.500 17L4 13zM8 7.500L8 10.500L9.200 10.500L9.200 7.500zM11.500 7L11.500 10.500L12.700 10.500L12.700 7zM15 7.500L15 10.500L16.200 10.500L16.200 7.500zM7 12.500L15 12.500L15 13.700L7 13.700z',
 poolmask:C(12,12,11.500)+mir('M4.500 9L10 11L9.500 15.500Q5.500 15 4.500 9z'),
 claws:'M8 .5Q8.500 12 1.500 22Q2.500 10 8 .5zM14.500 .5Q15 13 8 23.500Q9 11 14.500 .5zM21.500 2Q22 14 15 23.500Q16 12 21.500 2z',
 skull:'M12 1Q3 1 3 9.500Q3 13 6 15.500L7 23L9 23L9 19L10 19L10 23L11.400 23L11.400 19L12.600 19L12.600 23L14 23L14 19L15 19L15 23L17 23L18 15.500Q21 13 21 9.500Q21 1 12 1z'+mir('M5.500 9L10.500 10.500Q10 14 7.500 13.500Q5.500 12.500 5.500 9z')+'M12 13.500L13 16L11 16z',
 moon:'M16.500 1A11.500 11.500 0 1016.500 23A13 13 0 0116.500 1z',
 bolt:'M14.500 0L4 13.500L10.500 13.500L8 24L20 9.500L13 9.500z',
 lokihelm:'M7 12.500Q7 8 12 8Q17 8 17 12.500L17 17L15 22L13.500 23L13.500 16L15.500 14.200L12 13L8.500 14.200L10.500 16L10.500 23L9 22L7 17z'+mir('M6.200 12Q-.5 9 2.500 .5Q3.200 5.800 8.200 7.500Q6.500 9 6.200 12z'),
 leaf:'M12 23L11.200 16Q2 15 4 5Q9 6 11 11Q10 5 13 1Q18 6 14 12Q17 9 21 9.500Q21 16 12.900 16.500z',
 ant:C(12,4.500,2.800)+C(12,10.500,2.400)+'M12 13Q16.500 14 15.500 19Q14 23 12 23T8.500 19Q7.500 14 12 13z'+mir('M10 3L6.500 0L9 4.500zM9.800 9.500L4 6L3.500 1.500L2.500 6.700L9.600 11zM9.600 11.500L2 13L.5 17L3 14.200L10 12.800zM9.500 13.500L5 18L5.500 23L6.500 18.500L9 15.500z'),
 flamekit:G.flame});
 G.eternals=O()+S(4,9,2.300);G.frost=S(6,11.800,2.300)+C(12,12,1.200)}

// real logos (data/logos.json) stand in for the drawn emblems while the Official logos layer is on
const MINE={};const official=(set,on)=>{for(const k in set){MINE[k]??=G[k];G[k]=on?set[k]:MINE[k];delete P2[k]}};
const P2={};const glyph=g=>P2[g]||(P2[g]=new Path2D(G[g]));
const glyphSvg=(g,c='#fff')=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="${c}" fill-rule="evenodd" d="${G[g]}"/></svg>`;
const mix=(a,b,t)=>{const h=c=>{c=c.replace('#','');if(c.length==3)c=[...c].map(x=>x+x).join('');return[0,2,4].map(i=>parseInt(c.slice(i,i+2),16))};const A=h(a),B=h(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')};

// ---- portraits: [name, alias, faction, suit, accent, face, feature]
const SOFT=new Set('Hela|Valkyrie|Sersi|Agatha Harkness|The Ancient One|Peggy Carter|Janet van Dyne|Carol Danvers|Natasha Romanoff|Gamora|Nebula|Mantis|Pepper Potts|Wanda Maximoff|Hope van Dyne|Jessica Jones|MJ|Yelena Belova|Sylvie|America Chavez|Kate Bishop|Kamala Khan|Jennifer Walters|Jane Foster|Riri Williams|Maya Lopez|Monica Rambeau|Jean Grey|Sue Storm|Shalla-Bal|Valentina de Fontaine|Elektra Natchios|Melinda May|Daisy Johnson|Jemma Simmons|Trish Walker|Mariah Dillard|Claire Temple|Colleen Wing|Karen Page|Nico Minoru|Karolina Dean|Medusa|Tandy Bowen|Karli Morgenthau|Layla El-Faouly|Elsa Bloodstone|Rio Vidal|Jocasta|Ava Starr|Cassandra Nova|Laura'.split('|'));
function parts(h){
 const[N,,,a0,b,f,k]=h,soft=SOFT.has(N),a=/Banner/.test(N)?f:a0,dk=mix(f,'#1a0a10',.35),hi=mix(f,'#ffffff',.25);
 const E=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`,p=(d,c,x='')=>`<path d="${d}" fill="${c}" ${x}/>`;
 const ink='fill="none" stroke="#120c12" stroke-linecap="round"',one=(x,m)=>p(`M${x-3.2} 31q3.200-2.800 6.400 0-3.200 2-6.400 0z`,'#fff','stroke="none"')+`<circle cx="${x+m*.3}" cy="30.900" r="1.500" fill="#120c12" stroke="none"/>`;
 const eyes=one(27.2,1)+one(36.8,-1)+`<path d="${soft?'M23.500 27.800q3-1.800 6 0M40.500 27.800q-3-1.800-6 0':'M23.500 27.600l6.300.9M40.500 27.600l-6.300.9'}" ${ink} stroke-width="${soft?1.1:1.7}"/>${soft?`<path d="M23.300 30.800l-1.200-1M40.700 30.800l1.200-1" ${ink} stroke-width="1.200"/>`:''}<path d="M32.500 32l1 4-2.300.3" ${ink} stroke-width="1" opacity=".6"/>`,glow=(c='#fff')=>p('M22.5 29l7 2.5-1 2.500q-5 0-6-5zM41.5 29l-7 2.5 1 2.500q5 0 6-5z',c);
 const mouth=soft?p('M28.600 40.200q1.700-1.700 3.400-.6 1.700-1.100 3.400.6-1.600 2.300-3.400 2.300t-3.400-2.300z',mix(f,'#a01830',.62),'stroke="none"'):p('M28.5 40q3.5 1 7 0','none',`stroke="${mix(dk,'#000000',.45)}" stroke-width="1.5" stroke-linecap="round"`);
 const cap=c=>p('M20 30Q18 14 32 14t12 16q-2-8-6-9-6 3-13 0-4 2-5 9z',c),long=c=>p('M19 46Q15 13 32 13t13 33l-5 2V28q-8-1-10-6-3 6-6 6v20z',c),beard=c=>p('M21.5 33Q23 48 32 48t10.5-15q-2 5-6 5h-9q-4 0-6-5z',c);
 let back='',top='',e=eyes+mouth;
 switch(k){
 case'hair':back=long('#2b1a16');top=cap('#2b1a16');break;case'blond':back=long('#d9b45a');top=cap('#e2c06a');break;case'red':back=long('#a8381f');top=cap('#b8442a');break;
 case'hairw':top=cap('#d9d7d2');break;case'short':top=cap('#3a261c');break;
 case'beard':back=long('#4a3324');top=cap('#4a3324')+beard('#4a3324')+mouth;break;
 case'goatee':top=cap('#2a2024')+p('M29 40h6l-3 6zM27 37.500h10v1.500H27z','#2a2024')+p('M20 28l2-6 1 6zM44 28l-2-6-1 6z','#cfcfcf');break;
 case'moustache':top=cap('#4a382c')+p('M26.5 37q5.5-3 11 0l-1 1.800h-9z','#4a382c');break;
 case'topknot':top=cap('#1d1717')+E(32,12,4,'#1d1717')+p('M29 41h6l-3 5z','#1d1717');break;
 case'patch':top=cap('#d9d7d2')+beard('#d9d7d2')+E(27.5,31,3.6,'#c9962e');break;
 case'patchbald':top=E(27.5,31,3.7,'#111')+p('M20 25l23-3v1.600L20 27z','#111');break;
 case'bald':break;
 case'chin':top=p('M27 41v5M32 42v5M37 41v5','none',`stroke="${dk}" stroke-width="1.8"`)+p('M19 28q0-16 13-16t13 16l-4-6H23z','#d2a437');break;
 case'horns':back=long('#1d1717');top=p('M20 27q0-12 12-12t12 12l-6-4H26z','#d2a437')+p('M21 20Q12 14 18 3q0 10 8 13zM43 20q9-6 3-17 0 10-8 13z','#e6bd52');break;
 case'smallhorns':top=p('M20 33V24q0-10 12-10t12 10v9l-6-2h-12z',a)+p('M23 17l0-7 5 5zM41 17l0-7-5 5z',a);e=glow('#e23b3b')+mouth;break;
 case'antlers':top=p('M20 32Q20 14 32 14t12 18l-6-5H26z',a)+p('M22 18L10 6l4 12-8-4 12 10zM42 18L54 6l-4 12 8-4-12 10zM29 14l3-12 3 12z',a);break;
 case'helmet':top=p('M19 40V27q0-14 13-14t13 14v13l-5-3v-9H24v9z',b)+p('M31 13h2v15h-2z',mix(b,'#ffffff',.4));break;
 case'cowl':top=p('M19.5 34V26q0-13 12.5-13t12.5 13v8l-5-1-1-4H25.500l-1 4z',a)+`<text x="32" y="25" text-anchor="middle" font="700" font-size="9" font-weight="800" font-family="Arial" fill="#fff" stroke="none">★</text>`;e=eyes+p('M24 36h16v3q-2 6-8 6t-8-6z','#ecc8a8')+mouth;break;
 case'ears':top=p('M20 24l-1-12 9 5zM44 24l1-12-9 5z',f);e=glow(f=='#1c1c24'||f=='#1c1c26'?'#e8e4ff':'#ffe9a8');break;
 case'mask':e=glow('#f4f4f4');break;
 case'spider':e=p('M22 28q8 0 8 6-7 2-8-6zM42 28q-8 0-8 6 7 2 8-6z','#fff','stroke="#111" stroke-width="1.5"')+p('M32 15v13M20 26q12 4 24 0','none','stroke="#5a0c12" stroke-width=".8"');break;
 case'iron':top=p('M23 26h18l-1 13-4 6h-8l-4-6z',b);e=p('M24.5 30h6v2.200h-6zM33.5 30h6v2.200h-6z','#d8f6ff')+p('M29 40h6','none','stroke="#5a2a10" stroke-width="1.5"');break;
 case'robot':top=p('M20 24h24l-2-8-10-4-10 4z',mix(f,'#000000',.25));e=E(27.5,30.5,2.3,'#ff4a3a')+E(36.5,30.5,2.3,'#ff4a3a')+p('M27 38h10v3H27zM29 38v3M32 38v3M35 38v3','#2b2f36');break;
 case'doom':back=p('M12 50Q10 9 32 7t20 43z','#24552f');top=p('M20 26Q22 14 32 14t12 12l-4-4H24z','#24552f');e=p('M24 29h6v2.500h-6zM34 29h6v2.500h-6z','#1c1206')+p('M27 38h10M27 41h10M32 24v10','none','stroke="#4c545c" stroke-width="1.5"')+E(24,40,1,'#5c646c')+E(40,40,1,'#5c646c');break;
 case'hood':back=p('M12 50Q10 9 32 7t20 43z','#e9e9ec');top=p('M20 28Q21 14 32 14t12 14l-4-5H24z','#cfcfd6')+p('M32 15a4 4 0 104 5 3.5 3.5 0 01-4-5z','#8d8d98');e=glow('#dfe9ff');break;
 case'tiara':back=long('#8a3018');top=cap('#96381c')+p('M20 24l4-9 3 6 5-9 5 9 3-6 4 9-9 2-3 5-3-5z','#c2203a');break;
 case'crown':top=cap('#1a1412')+p('M20 22L18 9l8 6 6-9 6 9 8-6-2 13z','#d9a63a');break;
 case'claws':top=p('M20 27L17 9l10 8h10L47 9l-3 18-6-4H26z','#1c1c22');e=glow()+mouth;break;
 case'goggles':top=cap('#1d1512')+p('M21 27h22v6q-5 3-9-1h-4q-4 4-9 1z','#c8323a');e=mouth;break;
 case'glasses':top=cap('#3a2a1e');e=eyes+p('M22.5 28h8v6h-8zM33.5 28h8v6h-8zM30.5 30h3','none','stroke="#222" stroke-width="1.5"')+mouth;break;
 case'antenna':back=long('#1a1414');top=cap('#1a1414')+p('M27 15q-2-8-7-9M37 15q2-8 7-9','none','stroke="#1a1414" stroke-width="1.8"')+E(20,6,2,'#8fe08f')+E(44,6,2,'#8fe08f');break;
 case'fin':top=p('M30 22L32 3l7 5-2 14z','#e2452f');break;
 case'gem':top=p('M32 18l3 4-3 5-3-5z','#ffd23a')+p('M20 27q2-13 12-13t12 13l-5-4H25z','#2f8a5a');break;
 case'twig':top=p('M24 17l-3-9 6 6 3-11 3 11 6-8-1 12z',mix(f,'#2a1a0a',.3))+p('M21 9l-4-3 5 0z','#7fc24a');break;
 case'dome':top='<circle cx="32" cy="29" r="17" fill="#cfeaf4" opacity=".75"/><path d="M22 22q5-7 12-6" stroke="#fff" stroke-width="2.5" fill="none"/>';e='';break;
 case'flame':top=p('M19 30Q14 18 23 8q0 6 4 6 1-7 6-11 0 7 5 9 3-1 3-5 8 11 3 23l-6-6H25z','#ffb52e')+p('M23 27q-1-8 5-12 1 5 5 4 4 0 4-3 5 5 4 11l-5-3h-8z','#ff7a1f');break;
 case'rock':top=p('M22 24h9v-6h-7zM33 24h9l-2-6h-7zM21 36l5 1v6zM43 36l-5 1v6zM29 41h6v5h-6z',mix(f,'#5a2a08',.35));break;
 }
 const dark=mix(a,'#07060c',.5),em=h[7]||'star';
 const chest=k=='iron'?'<circle cx="32" cy="69" r="4.600" fill="#fff"/><circle cx="32" cy="69" r="2.800" fill="#7fe4ff" stroke="none"/>':k=='spider'?p('M32 63l2 4 7-3-5 5 6 5-7-2-3 6-3-6-7 2 6-5-5-5 7 3z','#0c0a10'):k=='cowl'?`<g transform="translate(23 61) scale(.76)"><path d="${G.star}" fill="#fff"/></g>`:k=='ears'&&/Panther/.test(h[1])?p('M20 56l3 7 2-5 3 8 2.500-6 1.500 8 1.500-8 2.500 6 3-8 2 5 3-7q-12 9-24 0z','#d8dbe6'):N=='Thor'?[[22,64],[42,64],[24,74],[40,74]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.200" fill="#cfd6e0"/>`).join(''):/Banner/.test(N)?p('M32 60v20M18 70q8 5 14 0 6 5 14 0','none','stroke="#1d3a1c" stroke-width="1.400"'):`<g transform="translate(26.500 66) scale(.46)"><path d="${G[em]}" fill="${mix(b,'#ffffff',.55)}" fill-rule="evenodd" stroke="none"/></g>`;
 const suit=(N=='Thor'?p('M4 82Q0 52 20 47h24q20 5 16 35z','#b3202c'):'')+p('M26 40h12v12H26z',dk)+p('M2 82Q2 55 21 49l11 7 11-7q19 6 19 33z',a)+p('M44 49.500q18 6 18 32.500H47q3-18-3-32.500z',dark,'stroke="none" opacity=".75"')+p('M20.500 49.200l11.500 9 11.500-9 3 1.200L32 66 17.500 50.400z',b)+`<path d="M11 82q0-12 3-18M53 82q0-12-3-18" fill="none" stroke="#0c0a10" stroke-width="1.200"/>${chest}`;
 const skull=p(soft?'M21.500 26Q21.500 15 32 15t10.500 11v7q-.8 6-5 9.700L34 45.500h-4l-3.500-2.800q-4.200-3.700-5-9.700z':'M21 26Q21 15 32 15t11 11v8l-1.800 6.500-5.700 5.500h-7l-5.700-5.500L21 34z',f)+p(soft?'M37 16q5.500 3 5.500 10v7q-.8 6-5 9.700l-3 2.300q4.500-6 4-13.500 0-9-1.500-15.500z':'M36.500 15.700Q43 18 43 26v8l-1.800 6.500-5.700 5.500h-2q5.500-6 5-14.500-.2-9-2-15.800z',dk,'stroke="none" opacity=".5"')+p('M23 25q1-6 5-7.500-2.500 4-2.500 8z',hi,'stroke="none" opacity=".6"');
 return(back+suit+skull+e+top).replace(/(\.\d)00\b/g,'$1')}
const OWN={steve:'roundshield',sam:'roundshield',walker:'roundshield',isaiah:'roundshield',alexei:'redstar',bucky:'redstar',peter:'spider',tobey:'spider',thor:'asgard',jane:'asgard',loki:'lokihelm',sylvie:'lokihelm',tony:'stark',rhodey:'stark',riri:'stark',banner:'fist',jen:'fist',ben:'fist',natasha:'redroom',yelena:'redroom',clint:'bow',kate:'bow',scott:'ant',hank:'ant',wade:'poolmask',logan:'claws',frank:'skull',redskull:'hydra',carol:'kree',monica:'kree',kamala:'bolt',marc:'moon',wanda:'witches',groot:'leaf',yondu:'ravagers',johnny:'flamekit',shuri:'wakanda',torres:'shield',wenwu:'tenrings',shangchi:'tenrings',quill:'guardians',captaincarter:'roundshield',robbie:'skull',dex:'target',tommy:'bolt',rio:'skull',manthing:'leaf',uatu:'eye',jack:'claw',andrew:'spider',laura:'claws',cable:'xmen'};
let FA={};const link=(f,H)=>{FA=f;for(const k in f)if(G[k])f[k].g=k;for(const k in H)H[k][7]=OWN[k]||H[k][2]}; // emblems go on the suits
const INK='stroke="#0c0a10" stroke-width="1.1" stroke-linejoin="round"';
const bust=h=>{const g=parts(h);return`<g stroke="#0c0a10" stroke-width="4.2" stroke-linejoin="round">${g}</g><g ${INK}>${g}</g>`};
const HEXP='M32 1L59 16.500v31L32 63 5 47.500v-31z'.replace(/00\b/g,'');
let DOTS='';for(let r=0;r<20;r++)for(let q=0;q<37;q++){const z=.5+r*.17;DOTS+=`M${(q*10+(r%2)*5-z).toFixed(1)} ${r*10}a${z.toFixed(2)} ${z.toFixed(2)} 0 1 0 ${(2*z).toFixed(2)} 0a${z.toFixed(2)} ${z.toFixed(2)} 0 1 0 ${(-2*z).toFixed(2)} 0`}
function hero(h,ring){return`<svg xmlns="http://www.w3.org/2000/svg" width="96" height="96" viewBox="0 0 64 64"><defs><clipPath id="hx"><path d="M32 4L56.500 18v28L32 60 7.500 46V18z"/></clipPath></defs><path d="M32 1L59 16.500v31L32 63 5 47.500v-31z" fill="#0c0a10"/><path d="M32 3L57.300 17.500v29L32 61 6.700 46.500v-29z" fill="#fff"/><g clip-path="url(#hx)"><path d="M0 0h64v64H0z" fill="${ring}"/><path d="M32 30L0-6h20zM32 30L44-6h20zM32 30L72 14v26zM32 30L-8 14v26z" fill="#fff" opacity=".28"/><g ${INK} transform="translate(0 1)">${parts(h)}</g></g></svg>`.replace(/(\.\d)00\b/g,'$1')}
// the picture at the head of an event: rays, print dots and the cast, like a comic cover
function cover(cast,col,kind,ids=[],gone={},names=[]){
 const n=cast.length,W=360,H=200,deep=mix(col,'#07060c',.62),lite=mix(col,'#ffffff',.35);let rays='';
 for(let i=0;i<14;i++){const t=i/14*6.283,u=t+.22;rays+=`M180 118L${(180+420*Math.cos(t)).toFixed(0)} ${(118+420*Math.sin(t)).toFixed(0)}L${(180+420*Math.cos(u)).toFixed(0)} ${(118+420*Math.sin(u)).toFixed(0)}z`}
 let burst='';if(kind=='war'||kind=='loss'){for(let i=0;i<36;i++){const r=i%2?96+rnd(i,3)*18:140+rnd(i,7)*50,t=i/36*6.283;burst+=(i?'L':'M')+(180+r*1.250*Math.cos(t)).toFixed(0)+' '+(112+r*.8*Math.sin(t)).toFixed(0)}burst=`<path d="${burst}z" fill="#ffd21f" stroke="#0c0a10" stroke-width="4"/><path d="${burst}z" fill="#ff5a1f" transform="translate(52 32) scale(.71)"/>`}
 let kr='';if(/cosmic|other|secret/.test(kind))for(let i=0;i<34;i++){const s=i%2,x=s?360-rnd(i,1)**2*120:rnd(i,2)**2*120;kr+=`<circle cx="${x.toFixed(0)}" cy="${(rnd(i,5)*200).toFixed(0)}" r="${(3+rnd(i,9)*13).toFixed(0)}"/>`}
 const sc=n<2?2.7:n<3?2.6:n<4?2.45:n<5?2.2:n<6?2.05:1.9,w=64*sc,gap=n>1?Math.min(w*.8,(W+w*.22-w)/(n-1)):0,x0=(W-gap*(n-1)-w)/2;
 const ord=cast.map((_,i)=>i).sort((p,q)=>Math.abs(q-(n-1)/2)-Math.abs(p-(n-1)/2));
 return`<svg viewBox="0 0 360 200" preserveAspectRatio="xMidY${n<5?"Min":n<6?"Mid":"Max"} slice" role="group" aria-label="Who is here"><path d="M0 0h360v200H0z" fill="${deep}"/><path d="${rays}" fill="${col}"/>${burst||`<ellipse cx="180" cy="125" rx="150" ry="92" fill="${lite}" opacity=".55"/>`}<path d="${DOTS}" fill="#0c0a10" opacity=".3"/><g fill="#0c0a10">${kr}</g>${n==1?`<g transform="translate(${kind=='hero'?'84 -2':'96 8'}) scale(${kind=='hero'?8:7})" opacity=".92"><path d="${G[cast[0][7]]}" fill="#fff" fill-rule="evenodd" opacity=".5"/></g>`:''}${ord.map(i=>`<g data-hero="${ids[i]||''}" ${gone[ids[i]]?'class="gone"':''} transform="translate(${(x0+gap*i).toFixed(1)} ${(206-79*sc+(Math.abs(i-(n-1)/2)*5)).toFixed(1)}) scale(${sc})"><title>${names[i]||''}</title>${bust(cast[i])}</g>`).join('')}</svg>`}
const burstPath=(c,x,y,r)=>{c.beginPath();for(let i=0;i<28;i++){const k=i%2?r*.66:r*(.92+rnd(i,4)*.3),t=i/28*Math.PI*2;c.lineTo(x+k*Math.cos(t)*1.15,y+k*Math.sin(t)*.8)}c.closePath()};

// ---- hex terrain
const S3=Math.sqrt(3),HX=[0,S3/2,S3/2,0,-S3/2,-S3/2],HY=[-1,-.5,.5,1,.5,-.5];
const rnd=(q,r,k=0)=>{const s=Math.sin(q*127.1+r*311.7+k*74.7)*43758.5453;return s-Math.floor(s)};
const T={i:'#d5e2ee',t:'#7f8a86',f:'#2c5b50',g:'#4b8a5c',w:'#9c9a57',s:'#8f8350',d:'#c99d6a',j:'#1d6a4b',m:'#66647a',h:'#7d7763'};
const SEA=['#2a86a8','#1b6189','#13466c','#0d3354','#0a2742'];
function hexPath(c,x,y,s){c.beginPath();for(let i=0;i<6;i++)c.lineTo(x+HX[i]*s,y+HY[i]*s);c.closePath()}
function tri(c,x,y,w,h,l,d){c.fillStyle=l;c.beginPath();c.moveTo(x-w,y);c.lineTo(x,y-h);c.lineTo(x,y);c.fill();c.fillStyle=d;c.beginPath();c.moveTo(x,y);c.lineTo(x,y-h);c.lineTo(x+w,y);c.fill()}
function tile(c,x,y,s,t,q,r,depth){
 const n=rnd(q,r);let col=t=='.'?SEA[Math.min(depth,4)]:T[t];
 c.fillStyle=mix(col,n>.5?'#ffffff':'#0b1420',Math.abs(n-.5)*.24);hexPath(c,x,y,s*1.02);c.fill();
 if(s<5)return;
 if(t=='.'){if(n>.86){c.strokeStyle='rgba(255,255,255,.18)';c.lineWidth=s*.07;c.beginPath();c.arc(x-s*.2,y,s*.2,Math.PI,0);c.arc(x+s*.2,y,s*.2,Math.PI,0);c.stroke()}return}
 const u=(k,a)=>(rnd(q,r,k)-.5)*a*s;
 if(t=='m'){for(const[dx,dy,w,h]of[[-.35,.25,.42,.8],[.3,.4,.5,1.05]]){const X=x+dx*s+u(1,.15),Y=y+dy*s;tri(c,X,Y,w*s,h*s,'#c0b6a5','#665d57');tri(c,X,Y-h*s*.62,w*s*.38,h*s*.38,'#fff','#cfd8e0')}}
 else if(t=='h'){c.fillStyle='#85794f';for(const d of[-.3,.32]){c.beginPath();c.ellipse(x+d*s,y+.25*s,.36*s,.32*s,0,Math.PI,0);c.fill()}c.fillStyle='rgba(255,245,200,.25)';c.beginPath();c.ellipse(x-.38*s,y+.25*s,.2*s,.25*s,0,Math.PI,0);c.fill()}
 else if(t=='f'){for(let k=0;k<4;k++){const X=x+(k%2?.32:-.32)*s+u(k,.3),Y=y+(k>1?.55:.05)*s+u(k+5,.2);tri(c,X,Y,.2*s,.55*s,'#3a6a48','#1f4430')}}
 else if(t=='j'){for(let k=0;k<5;k++){const X=x+u(k,1.1),Y=y+u(k+6,1);c.fillStyle='#1c5633';c.beginPath();c.arc(X,Y+.06*s,.24*s,0,7);c.fill();c.fillStyle='#48a05c';c.beginPath();c.arc(X-.05*s,Y-.04*s,.15*s,0,7);c.fill()}}
 else if(t=='d'){c.strokeStyle='rgba(140,95,40,.4)';c.lineWidth=s*.07;for(const d of[-.3,.25]){c.beginPath();c.moveTo(x-.5*s,y+d*s);c.quadraticCurveTo(x-.1*s,y+(d-.3)*s,x+.5*s,y+d*s);c.stroke()}}
 else if(t=='w'||t=='g'){if(n>.55){c.strokeStyle=t=='w'?'rgba(120,95,20,.35)':'rgba(30,80,20,.35)';c.lineWidth=s*.06;c.beginPath();for(let k=-1;k<2;k++){c.moveTo(x-.4*s,y+k*.26*s);c.lineTo(x+.4*s,y+(k*.26-.12)*s)}c.stroke()}}
 else if(t=='s'){c.fillStyle='rgba(80,95,30,.65)';for(let k=0;k<2;k++){c.beginPath();c.arc(x+u(k,1),y+u(k+3,.9),.13*s,0,7);c.fill()}}
}

// ---- settlements, drawn standing on (x, y)
function site(c,x,y,s,k,ruin,col){
 const R=(a,b,w,h,f)=>{c.fillStyle=f;c.fillRect(x+a*s,y-(b+h)*s,w*s,h*s)};
 c.fillStyle='rgba(20,10,8,.35)';c.beginPath();c.ellipse(x+.08*s,y,.62*s,.2*s,0,0,7);c.fill();
 if(ruin||k=='wreck'){R(-.45,0,.2,.35,'#5d5450');R(-.2,0,.16,.18,'#443b3a');R(.05,0,.22,.5,'#6a605a');R(.17,0,.1,.38,'#3d3534');R(.32,0,.16,.14,'#5d5450');c.fillStyle='#e2571f';c.beginPath();c.arc(x-.1*s,y-.1*s,.08*s,0,7);c.fill();c.fillStyle='rgba(40,34,36,.45)';for(let i=0;i<3;i++){c.beginPath();c.arc(x+(.08+i*.1)*s,y-(.62+i*.22)*s,(.1+i*.05)*s,0,7);c.fill()}return}
 if(k=='city'){for(const[a,w,h]of[[-.52,.2,.42],[-.3,.22,.85],[.2,.22,.6],[.4,.16,.34],[-.06,.24,1.15]]){R(a,0,w,h,'#ece2cd');R(a+w*.55,0,w*.45,h,'#8f97a5');c.fillStyle='#ffd77a';for(let v=.1;v<h-.08;v+=.16)c.fillRect(x+(a+w*.15)*s,y-(v+.06)*s,.05*s,.05*s)}R(-.06,1.15,.24,.06,col)}
 else if(k=='town'){for(const[a,h]of[[-.45,.24],[.08,.3],[-.18,.4]]){R(a,0,.32,h,'#eadcc0');R(a+.2,0,.12,h,'#b09a7c');c.fillStyle=col;c.beginPath();c.moveTo(x+(a-.05)*s,y-h*s);c.lineTo(x+(a+.16)*s,y-(h+.24)*s);c.lineTo(x+(a+.37)*s,y-h*s);c.fill()}}
 else if(k=='temple'){let h=0;for(const w of[.8,.6,.4]){R(-w/2,h,w,.2,'#e8d6b0');R(0,h,w/2,.2,'#b3946a');h+=.2;c.fillStyle=col;c.beginPath();c.moveTo(x-(w/2+.12)*s,y-h*s);c.lineTo(x,y-(h+.17)*s);c.lineTo(x+(w/2+.12)*s,y-h*s);c.fill();h+=.09}R(-.03,h,.06,.22,'#e9b949')}
 else if(k=='palace'){R(-.5,0,1,.34,'#e6d3aa');R(.1,0,.4,.34,'#b2935f');for(const[a,h]of[[-.5,.72],[.32,.72],[-.13,1]]){R(a,0,.2,h,'#f0e2c0');R(a+.12,0,.12,h,'#ab8c5a');c.fillStyle=col;c.beginPath();c.moveTo(x+(a-.04)*s,y-h*s);c.lineTo(x+(a+.12)*s,y-(h+.3)*s);c.lineTo(x+(a+.28)*s,y-h*s);c.fill()}}
 else{R(-.5,0,1,.3,'#b9bfc6');R(.1,0,.4,.3,'#70777f');R(-.36,.3,.5,.22,'#d6dade');R(.24,.3,.05,.6,'#dadfe4');c.fillStyle=col;c.beginPath();c.arc(x+.265*s,y-.95*s,.09*s,0,7);c.fill();R(-.12,0,.2,.18,'#33383f')}
}

// ---- planets
const PL={earth:['#3f8fd0','#58a35c'],gold:['#e9b949','#b5702a'],asgard:['#e9b949','#5a7ec0'],dead:['#6a6672','#46424e'],fire:['#e2571f','#5a1a10'],ice:['#a9d8f2','#5c93c4'],star:['#fff0b8','#f0983a'],blue:['#2d7fd0','#1a4a8a'],green:['#58a868','#2f6a44'],water:['#3fa8c0','#7fc8a8'],skull:['#b9a98e','#6a5a48'],ego:['#e58ab8','#e8b04a'],rust:['#c27a45','#7a4226'],violet:['#8a5ad0','#4a2a80'],ship:['#c9a86a','#6a5030'],citadel:['#c9a4f0','#4a2f7a'],tva:['#e0912f','#7a4518'],quantum:['#b04fd8','#2fb0d0'],red:['#c23a3a','#e6c22e'],retro:['#5cc0e8','#f08a4a'],doom:['#2f8a46','#8c959c']};
function planet(c,x,y,R,s,ruin,seed){
 const[a,b]=ruin?['#5a4a4e','#2c2226']:PL[s];
 if(!ruin){const g=c.createRadialGradient(x,y,R*.9,x,y,R*1.7);g.addColorStop(0,mix(a,'#ffffff',.2)+'70');g.addColorStop(1,a+'00');c.fillStyle=g;c.beginPath();c.arc(x,y,R*1.7,0,7);c.fill()}
 if(s=='asgard'&&!ruin){ // a golden city on a disc of rock
  c.fillStyle='#4a5a86';c.beginPath();c.moveTo(x-R*1.3,y);c.lineTo(x-R*.5,y+R*.8);c.lineTo(x,y+R*1.1);c.lineTo(x+R*.6,y+R*.7);c.lineTo(x+R*1.3,y);c.fill();c.fillStyle='#5f9e7a';c.beginPath();c.ellipse(x,y,R*1.3,R*.32,0,0,7);c.fill();
  for(const[d,h]of[[-.8,.5],[-.6,.75],[-.4,1],[-.2,1.3],[0,1.6],[.2,1.3],[.4,1],[.6,.75],[.8,.5]]){c.fillStyle=d<0?'#f6d777':'#cf9730';c.fillRect(x+(d-.09)*R,y-h*R,.18*R,h*R)}return}
 if(s=='ship'){c.fillStyle=a;c.beginPath();c.moveTo(x-R*2,y);c.lineTo(x-R*.8,y-R*.7);c.lineTo(x+R*1.6,y-R*.3);c.lineTo(x+R*2,y+R*.3);c.lineTo(x-R*.8,y+R*.7);c.fill();c.fillStyle=b;c.beginPath();c.moveTo(x-R*2,y);c.lineTo(x+R*2,y+R*.3);c.lineTo(x-R*.8,y+R*.7);c.fill();if(ruin){c.fillStyle='#e2571f';c.beginPath();c.arc(x,y,R*.4,0,7);c.fill()}return}
 c.save();c.beginPath();c.arc(x,y,R,0,7);c.fillStyle=a;c.fill();c.clip();c.fillStyle=b;
 if(/earth|green|water|retro/.test(s))for(let i=0;i<5;i++){c.beginPath();c.ellipse(x+(rnd(seed,i)-.5)*1.7*R,y+(rnd(seed,i,2)-.5)*1.6*R,R*(.25+rnd(i,seed)*.3),R*(.14+rnd(i,seed,1)*.22),rnd(i,seed,3)*3,0,7);c.fill()}
 else if(/dead|skull|rust|ice|violet/.test(s))for(let i=0;i<7;i++){c.globalAlpha=.6;c.beginPath();c.arc(x+(rnd(seed,i)-.5)*1.8*R,y+(rnd(seed,i,2)-.5)*1.8*R,R*(.08+rnd(i,seed)*.18),0,7);c.fill()}
 else for(let i=-3;i<4;i++){c.globalAlpha=.55;c.beginPath();c.ellipse(x,y+i*R*.32,R*1.2,R*.1*(1+rnd(i+9,seed)),-.25,0,7);c.fill()}
 c.globalAlpha=1;
 if(s=='skull'){c.fillStyle='#2a1c1c';c.beginPath();c.ellipse(x-R*.35,y,R*.24,R*.3,0,0,7);c.ellipse(x+R*.35,y,R*.24,R*.3,0,0,7);c.fill()}
 {const g=c.createRadialGradient(x-R*.35,y-R*.4,R*.1,x-R*.1,y-R*.1,R*1.15);g.addColorStop(0,'rgba(255,255,255,.35)');g.addColorStop(.4,'rgba(255,255,255,0)');g.addColorStop(.62,'rgba(8,4,24,.12)');g.addColorStop(1,'rgba(8,4,24,.78)');c.fillStyle=g;c.fillRect(x-R,y-R,R*2,R*2)}
 c.restore();
 if(ruin){c.strokeStyle='#ff7a3a';c.lineWidth=Math.max(1,R*.07);c.beginPath();c.moveTo(x-R*.6,y-R*.7);c.lineTo(x-R*.1,y-R*.1);c.lineTo(x-R*.3,y+R*.3);c.lineTo(x+R*.4,y+R*.85);c.moveTo(x-R*.1,y-R*.1);c.lineTo(x+R*.7,y-R*.4);c.stroke();c.fillStyle='#4a3c40';for(let i=0;i<6;i++){c.beginPath();c.arc(x+R*(1.1+rnd(i,seed)*.6),y-R*(rnd(i,seed,1)*1.6-.3),R*.09,0,7);c.fill()}}
 else if(/tva|citadel|doom|star/.test(s)){c.strokeStyle=mix(a,'#ffffff',.45);c.lineWidth=Math.max(1,R*.09);c.beginPath();c.ellipse(x,y,R*1.55,R*.4,-.3,-.35,Math.PI+.35);c.stroke()}
}
return{official,link,bust,cover,burstPath,G,glyph,glyphSvg,mix,hero,tile,hexPath,site,planet,rnd,HX,HY,S3};
})();
