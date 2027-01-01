// Os monstrinhos do capítulo 2, desenhados por código no acabamento da arte: contorno escuro, volume macio e olho brilhante.
// Cada um tem o pé em (0,0). As peças (corpo, cabeça, asa, rabo, bocas, olho fechado) giram soltas em cenas.js
import {usa,ctx,em,traco,cheio,forma,pincel,uniao,elip,P,poe} from './base.js';
const TT='#33203a',PI=Math.PI;
// forma com volume: luz de cima à esquerda, sombra recortada embaixo à direita e um fio de luz na borda
function vol(d,[cor,esc,cla],{l=5.5,cx=-20,cy=-40,r=170,s=[13,15],dentro,ct=TT}={}){const c=ctx(),p=P(d);c.save();c.clip(p);const g=c.createRadialGradient(cx,cy,r*.08,cx,cy,r);g.addColorStop(0,cla);g.addColorStop(.42,cor);g.addColorStop(1,esc);c.fillStyle=g;c.fillRect(-400,-500,800,800);
 if(s){c.save();const f=new Path2D();f.rect(-600,-700,1200,1200);f.addPath(p,new DOMMatrix().translate(-s[0],-s[1]));c.fillStyle=esc;c.globalAlpha=.62;c.fill(f,'evenodd');c.restore()}
 dentro?.();c.restore();if(l)traco(p,l,ct)}
const luz=(d,a=.55)=>{const c=ctx();c.save();c.globalAlpha=a;cheio(d,'#fff');c.restore()};
let FE=false;
function olho(x,y,w,h,[a,b,cl],lado=0){if(FE)return fechado(x,y+4,w);const c=ctx(),p=elip(x,y,w,h);forma(p,'#fff',{l:0});c.save();c.clip(p);const X=x+lado*w*.10;const g=c.createLinearGradient(0,y-h,0,y+h);g.addColorStop(0,'#170b1c');g.addColorStop(.45,a);g.addColorStop(1,cl);cheio(elip(X,y+h*.04,w*.86,h*.93),g);cheio(elip(X,y+h*.02,w*.46,h*.56),'#150a18');cheio(elip(X,y+h*.62,w*.50,h*.22),b);cheio(elip(X-w*.28,y-h*.40,w*.34,h*.30,-.2),'#fff');cheio(elip(X+w*.36,y+h*.36,w*.16,h*.13),'#fff');cheio(`M${x-w*1.2},${y-h*1.1} L${x+w*1.2},${y-h*1.1} L${x+w*1.2},${y-h*.70} C${x+w*.4},${y-h*.98} ${x-w*.4},${y-h*.98} ${x-w*1.2},${y-h*.70}Z`,'rgba(50,20,60,.35)');c.restore();traco(p,3.4,TT);pincel(x-w*1.12,y-h*.36,x,y-h*1.46,x+w*1.12,y-h*.36,8,TT,.35,.35)}
const fechado=(x,y,w)=>pincel(x-w,y+4,x,y-w*.95,x+w,y+4,8,TT,.4,.4),corado=(L,cor='rgba(255,110,130,.55)')=>L.forEach(([x,y,a=15,b=9])=>cheio(elip(x,y,a,b),cor));
const boca=(w,h)=>forma(`M${-w},0 C${-w*.5},6 ${w*.5},6 ${w},0 C${w},${h*.8} ${w*.45},${h} 0,${h} C${-w*.45},${h} ${-w},${h*.8} ${-w},0Z`,'#8a1f38',{l:4,ct:TT,dentro(){cheio(elip(0,h*1.02,w*.68,h*.46),'#ff7f8c')}});
const raio=(k=1)=>`M${6*k},${-46*k} L${-22*k},${4*k} L${-3*k},${4*k} L${-10*k},${46*k} L${24*k},${-10*k} L${4*k},${-10*k} L${18*k},${-46*k}Z`;
const estrelinha=(x,y,r,cor='#ffe98a')=>cheio(`M${x},${y-r} Q${x+r*.16},${y-r*.16} ${x+r},${y} Q${x+r*.16},${y+r*.16} ${x},${y+r} Q${x-r*.16},${y+r*.16} ${x-r},${y} Q${x-r*.16},${y-r*.16} ${x},${y-r}Z`,cor);
const redemoinho=(x,y,r,cor,l)=>{const c=ctx();c.beginPath();for(let i=0;i<=46;i++){const a=i/46*4.4*PI*.62,q=r*(1-i/50);c[i?'lineTo':'moveTo'](x+q*Math.cos(a-.6),y+q*Math.sin(a-.6))}c.lineWidth=l;c.lineCap='round';c.strokeStyle=cor;c.stroke()};
const floco=(x,y,r,cor='#fff',l=4)=>{for(let i=0;i<6;i++)em(x,y,i*PI/3,()=>traco(`M0,0 L0,${-r} M0,${-r*.55} L${-r*.28},${-r*.82} M0,${-r*.55} L${r*.28},${-r*.82}`,l,cor))};
const cristal=(x,y,a,w,h)=>em(x,y,a,()=>{const d=`M${-w},8 L${-w*1.1},${-h*.62} L0,${-h} L${w*1.1},${-h*.62} L${w},8Z`;forma(d,'#a5ecff',{l:5,ct:TT,dentro(){cheio(`M${w*.1},12 L${w*.2},${-h*.55} L0,${-h} L${w*2},${-h} L${w*2},12Z`,'#5cc3ee');cheio(`M${-w},8 L${-w*1.1},${-h*.62} L0,${-h} L${-w*.38},${-h*.52} L${-w*.42},8Z`,'#e6fbff')}})});
const gomos=(L,cs)=>L.map(([x,y,r,q=1])=>elip(x,y,r,r*q));

// ---------------------------------------------------------------- pato do raio
const PA=['#fff3cf','#e0a768','#fffef4'],BI=['#ffa42e','#d9621a','#ffd98a'],NV=['#8f7fe6','#5847a8','#cfc6ff'],RA=['#ffd62e','#ee9410','#fff6b0'];
const pato={
pt(){vol('M-4,0 C-34,16 -62,6 -96,30 L-78,-2 L-122,-6 L-92,-30 L-134,-58 L-60,-52 C-34,-46 -8,-30 -4,0Z',RA,{cx:-60,cy:-40,r:90,s:[6,9]})},
pt_br2(){asaPato(-1)},
pt_corpo(){for(const l of[-1,1])em(l*32,-4,0,()=>vol('M-10,-22 L10,-22 L11,-6 C30,-6 36,6 28,12 C18,18 -20,18 -30,12 C-36,4 -26,-6 -10,-7Z',BI,{cx:-6,cy:-8,r:40,s:[3,6]}));
 vol('M-76,-92 C-80,-146 -40,-168 4,-168 C52,-168 84,-140 80,-88 C78,-38 44,-14 0,-14 C-44,-14 -74,-40 -76,-92Z',PA,{cx:-22,cy:-118,r:140});luz('M-60,-104 C-58,-134 -36,-150 -14,-154 C-36,-140 -46,-124 -48,-100Z');
 em(6,-72,0,()=>{forma(raio(.62),'#ffd62e',{l:4,ct:'#c97a12'})})},
pt_br(){asaPato(1)},
pt_cab(){uniao(['M-52,-56 L52,-56 L46,-86 L-46,-86Z'],'#8f7fe6',0);
 vol('M-86,-24 C-92,-78 -50,-106 2,-106 C54,-106 92,-76 86,-24 C82,22 46,42 0,42 C-46,42 -80,22 -86,-24Z',PA,{cx:-26,cy:-60,r:140});luz('M-70,-38 C-68,-66 -48,-84 -24,-90 C-44,-76 -54,-60 -56,-36Z');
 // a nuvem de trovão é o topete
 const G=gomos([[-44,-104,26],[-10,-126,35],[34,-116,30],[62,-92,20],[-66,-86,16],[8,-96,34,.7]]);uniao(G,NV[0],5.5,TT);const c=ctx();G.forEach(p=>{c.save();c.clip(p);const g=c.createLinearGradient(0,-160,0,-76);g.addColorStop(0,NV[2]);g.addColorStop(.5,NV[0]);g.addColorStop(1,NV[1]);c.fillStyle=g;c.fillRect(-120,-170,240,110);c.restore()});traco('M-30,-124 C-24,-138 -8,-142 0,-134 M22,-126 C32,-132 44,-126 44,-116',4,'#ece7ff');
 em(12,-112,.12,()=>forma(raio(.50),'#ffd62e',{l:4,ct:TT}));
 for(const[x,l]of[[-32,-1],[42,1]])olho(x,-24,22,30,['#4a3492','#a88af2','#8a6be0'],.6);corado([[-60,12,13,8],[68,12,13,8]])},
pt_b0(){vol('M-34,-2 C-30,-18 30,-20 40,-2 C44,10 22,18 2,18 C-20,18 -38,10 -34,-2Z',BI,{cx:-8,cy:-12,r:44,s:[4,6],l:5});traco('M-28,4 C-10,12 18,12 34,3',3.6,'#a8480e')},
pt_b1(){em(0,14,0,()=>{vol('M-22,0 C-20,16 22,18 28,0Z',BI,{l:5,s:null});});forma('M-26,4 C-16,16 24,16 32,3 L30,-2 L-24,-2Z','#8a1f38',{l:4,ct:TT});vol('M-34,-2 C-30,-20 30,-22 40,-2 C24,6 -18,8 -34,-2Z',BI,{cx:-8,cy:-12,r:44,s:[4,6],l:5})},
pt_b2(){vol('M-24,2 C-24,36 26,38 32,2Z',BI,{l:5,s:null});forma('M-24,0 C-20,26 24,28 30,0Z','#8a1f38',{l:0,dentro(){cheio(elip(4,24,17,11),'#ff7f8c')}});vol('M-34,-4 C-30,-22 30,-24 40,-4 C24,5 -18,7 -34,-4Z',BI,{cx:-8,cy:-14,r:44,s:[4,6],l:5})}};
function asaPato(l){em(0,0,0,()=>vol('M-6,-12 C24,-16 56,4 66,40 L48,36 L52,60 L32,46 L28,68 C6,56 -14,26 -6,-12Z',PA,{cx:14,cy:0,r:80,s:[7,8],dentro(){cheio('M70,34 L44,18 L46,34 L28,30 L30,44 L14,42 L26,80 L80,80Z',NV[0])}}),l,1)}

// ---------------------------------------------------------------- coelho do vento
const CO=['#c9f3ea','#6fbfc0','#ffffff'],BR=['#ffffff','#bfe0ea','#ffffff'],LE=['#ff8a4a','#d1502c','#ffc79a'];
const coelho={
co_rab(){const G=gomos([[-26,-4,24],[-46,-18,18],[-40,8,17],[-14,-18,17]]);uniao(G,'#fff',5.5,TT);redemoinho(-32,-5,19,'#7fd0d4',5)},
co_corpo(){for(const l of[-1,1])em(l*34,0,0,()=>vol('M-24,-20 C-14,-34 18,-32 24,-14 C34,-4 32,12 16,13 L-20,13 C-36,12 -36,-8 -24,-20Z',CO,{cx:-6,cy:-20,r:46,s:[4,6]}));
 vol('M-54,-70 C-56,-120 -34,-146 0,-146 C36,-146 58,-120 56,-70 C54,-30 32,-12 0,-12 C-32,-12 -52,-30 -54,-70Z',CO,{cx:-18,cy:-100,r:110});
 forma('M-28,-80 C-28,-112 28,-112 30,-78 C32,-40 16,-22 0,-22 C-18,-22 -30,-42 -28,-80Z','#fff',{l:0});redemoinho(1,-62,20,'#8fdcdc',5.5)},
co_br(){vol('M-14,-10 C-4,-22 18,-16 24,0 C34,22 36,44 24,54 C8,60 -4,46 -8,26 C-12,12 -20,0 -14,-10Z',CO,{cx:0,cy:4,r:56,s:[5,6]})},
co_br2(){em(0,0,0,()=>coelho.co_br(),-1,1)},
co_cab(){ // cachecol, orelhas compridas com ponta de nuvem e rosto
 for(const[l,a]of[[-1,-.20],[1,.24]])em(l*34,-74,a,()=>{const X=l;vol(`M${-22*X},14 C${-40*X},-60 ${-34*X},-120 ${2*X},-142 C${34*X},-124 ${36*X},-54 ${22*X},16Z`,CO,{cx:-10,cy:-80,r:110,s:[6,4]});forma(`M${-9*X},8 C${-20*X},-50 ${-16*X},-90 ${2*X},-106 C${18*X},-88 ${20*X},-44 ${10*X},8Z`,'#ffc0c8',{l:0});const G=gomos([[-12,-138,17],[10,-148,20],[20,-128,15],[0,-124,16]]);uniao(G,'#fff',5,TT);redemoinho(4,-138,14,'#7fd0d4',4.4)});
 vol('M-84,-26 C-88,-76 -46,-100 0,-100 C48,-100 88,-76 86,-26 C84,20 48,38 0,38 C-48,38 -82,20 -84,-26Z',CO,{cx:-26,cy:-60,r:132});luz('M-68,-40 C-64,-66 -46,-80 -24,-84 C-42,-72 -52,-58 -54,-36Z');
 forma('M-46,14 C-44,-8 -20,-10 0,-4 C22,-10 46,-8 48,14 C46,38 -44,38 -46,14Z','#fff',{l:0});
 const T=gomos([[-14,-100,15],[8,-106,18],[26,-94,12]]);uniao(T,'#fff',5,TT);
 olho(-38,-28,22,31,['#0f5f6e','#7fe6e0','#35b5bc'],.4);olho(40,-28,22,31,['#0f5f6e','#7fe6e0','#35b5bc'],.4);forma('M-9,-4 C-6,-10 8,-10 11,-4 C9,5 -6,5 -9,-4Z','#ff7f96',{l:3.4,ct:TT});corado([[-60,10,12,8],[62,10,12,8]]);
 vol('M-54,34 C-24,50 26,50 56,33 C64,44 58,58 46,62 C18,72 -20,72 -46,62 C-58,56 -60,44 -54,34Z',LE,{cx:-20,cy:40,r:80,s:[2,8]})},
co_pano(){vol('M0,-12 C-30,-24 -56,2 -86,-10 L-78,12 L-96,28 C-60,34 -34,12 0,14Z',LE,{cx:-40,cy:-6,r:70,s:[3,8]})},
co_b0(){pincel(-14,-2,-7,9,1,0,4.6,TT,.5,.5);pincel(1,0,9,9,16,-2,4.6,TT,.5,.5)},co_b1(){boca(11,13);dentes(4)},co_b2(){boca(18,24);dentes(6)}};
const dentes=h=>forma(`M-7,1 L8,1 L7,${h+4} L-6,${h+4}Z`,'#fff',{l:2.4,ct:TT});

// ---------------------------------------------------------------- pinguim do gelo
const PI2=['#3b57b4','#1f2c72','#86a6f2'],BA=['#ffffff','#bcd4f0','#ffffff'];
const pinguim={
pi_corpo(){for(const l of[-1,1])em(l*34,-2,0,()=>vol('M-26,-8 C-18,-22 18,-22 28,-8 C36,6 24,14 0,14 C-26,14 -34,4 -26,-8Z',BI,{cx:-4,cy:-10,r:40,s:[3,6]}));
 vol('M-78,-86 C-80,-144 -46,-170 0,-170 C48,-170 82,-142 80,-84 C78,-34 48,-10 0,-10 C-46,-10 -76,-36 -78,-86Z',PI2,{cx:-30,cy:-120,r:150,dentro(){em(0,0,0,()=>vol('M-52,-78 C-54,-134 -28,-150 2,-150 C34,-150 58,-130 56,-76 C54,-30 32,-12 2,-12 C-28,-12 -50,-32 -52,-78Z',BA,{cx:-16,cy:-104,r:120,l:0}))}});floco(3,-74,27,'#7cc9f2',6)},
pi_br(){vol('M-10,-12 C10,-22 34,2 42,40 C46,62 38,76 26,74 C8,70 -18,24 -10,-12Z',PI2,{cx:6,cy:6,r:80,s:[6,6]});for(const[x,y,a]of[[38,54,1.9],[30,68,2.4]])cristal(x,y,a,7,20)},
pi_br2(){em(0,0,0,()=>pinguim.pi_br(),-1,1)},
pi_cab(){cristal(-40,-88,-.44,13,48);cristal(48,-86,.46,13,46);cristal(-20,-98,-.16,16,68);cristal(28,-98,.18,16,64);cristal(4,-98,0,19,90);
 vol('M-88,-26 C-92,-80 -50,-106 2,-106 C56,-106 94,-78 90,-24 C86,24 48,44 0,44 C-48,44 -84,22 -88,-26Z',PI2,{cx:-34,cy:-70,r:150});luz('M-72,-42 C-68,-70 -48,-86 -24,-92 C-44,-78 -54,-62 -58,-38Z',.4);
 vol('M-70,-14 C-72,-52 -40,-68 -14,-48 C-6,-42 8,-42 16,-48 C44,-68 76,-50 74,-12 C70,24 42,36 2,36 C-40,36 -68,22 -70,-14Z',BA,{cx:-22,cy:-30,r:110,l:0,s:[4,8]});
 olho(-34,-20,20,29,['#1d3f9a','#8fd6ff','#4a9cf0'],.4);olho(40,-20,20,29,['#1d3f9a','#8fd6ff','#4a9cf0'],.4);corado([[-54,16,12,8],[60,16,12,8]])},
pi_b0(){vol('M-20,-4 C-10,-16 16,-16 26,-4 C18,10 -10,12 -20,-4Z',BI,{cx:-4,cy:-10,r:30,s:[3,5],l:4.6});traco('M-14,-1 C-4,4 12,4 20,-1',3,'#a8480e')},
pi_b1(){forma('M-14,0 C-10,16 16,16 20,0Z','#8a1f38',{l:4.4,ct:TT});vol('M-20,-4 C-10,-18 16,-18 26,-4 C14,4 -8,4 -20,-4Z',BI,{cx:-4,cy:-10,r:30,s:[3,5],l:4.6})},
pi_b2(){vol('M-16,2 C-14,28 20,28 22,2Z',BI,{l:4.6,s:null});forma('M-12,2 C-10,20 16,20 18,2Z','#8a1f38',{l:0,dentro(){cheio(elip(3,19,11,8),'#ff7f8c')}});vol('M-20,-6 C-10,-20 16,-20 26,-6 C14,3 -8,3 -20,-6Z',BI,{cx:-4,cy:-12,r:30,s:[3,5],l:4.6})}};

// ---------------------------------------------------------------- coruja dos sonhos
const CR=['#a567d8','#5f2f9c','#e2b8ff'],CF=['#ffeeda','#eebf9f','#fffaf0'],OU=['#ffd24a','#e8952a','#fff3b0'];
const asaCoruja=()=>{vol('M-8,-14 C22,-20 52,14 54,66 C54,92 44,108 32,112 C6,96 -22,30 -8,-14Z',CR,{cx:8,cy:4,r:120,s:[7,7],dentro(){const c=ctx(),g=c.createLinearGradient(0,20,0,112);g.addColorStop(0,'rgba(60,40,150,0)');g.addColorStop(1,'rgba(44,38,140,.95)');c.fillStyle=g;c.fillRect(-60,-20,160,160);for(const[x,y,r]of[[26,40,6],[38,66,8],[24,78,5],[34,92,5],[12,48,4]])estrelinha(x,y,r)}});traco('M20,66 C24,74 32,74 36,66 M14,46 C18,54 24,54 28,46',3.4,'#5f2f9c')};
const coruja={
cu_rab(){vol('M-26,-10 L-34,34 L-14,26 L0,42 L14,26 L34,34 L26,-10Z',CR,{cx:0,cy:-4,r:60,s:[4,5]})},
cu_corpo(){for(const l of[-1,1])em(l*30,2,0,()=>{for(const x of[-11,0,11])vol(`M${x-8},-12 L${x+8},-12 L${x+8},4 C${x+7},14 ${x-7},14 ${x-8},4Z`,OU,{cx:x,cy:-6,r:20,s:[2,3],l:4})});
 vol('M-74,-88 C-76,-144 -42,-168 0,-168 C44,-168 78,-142 76,-86 C74,-34 44,-6 0,-6 C-42,-6 -72,-36 -74,-88Z',CR,{cx:-26,cy:-120,r:150,dentro(){vol('M-46,-78 C-48,-130 -22,-146 2,-146 C28,-146 50,-126 48,-76 C46,-34 26,-14 0,-14 C-26,-14 -44,-34 -46,-78Z',CF,{cx:-12,cy:-100,r:110,l:0})}});for(const[y,L]of[[-100,[-20,2,24]],[-76,[-30,-9,13,35]],[-52,[-18,2,24]]])for(const x of L)pincel(x-8,y,x,y+11,x+8,y,4.4,'#d99a78',.4,.4)},
cu_br(){asaCoruja()},cu_br2(){em(0,0,0,asaCoruja,-1,1)},
cu_cab(){for(const l of[-1,1])em(l*56,-72,l*.18,()=>vol(`M${-26*l},20 C${-22*l},-14 ${2*l},-44 ${28*l},-62 C${34*l},-30 ${30*l},2 ${18*l},32Z`,CR,{cx:-8,cy:-20,r:70,s:[5,4]}));
 vol('M-94,-24 C-98,-78 -54,-104 0,-104 C56,-104 98,-76 94,-22 C90,28 50,46 0,46 C-50,46 -90,26 -94,-24Z',CR,{cx:-34,cy:-70,r:152});
 // disco do rosto, em forma de coração
 vol('M0,-54 C-18,-84 -78,-72 -78,-20 C-78,18 -36,38 0,38 C38,38 78,18 78,-20 C78,-72 18,-84 0,-54Z',CF,{cx:-24,cy:-40,r:120,l:4,ct:'#7a4a8e',s:[4,7]});
 em(2,-84,-.35,()=>forma('M10,-22 C-20,-22 -24,20 8,24 C-6,12 -6,-10 10,-22Z','#ffd24a',{l:4.4,ct:TT}));
 olho(-36,-20,24,30,['#8a4a10','#ffe27a','#ffab2e'],.3);olho(38,-20,24,30,['#8a4a10','#ffe27a','#ffab2e'],.3);corado([[-56,18,12,7],[58,18,12,7]])},
cu_b0(){vol('M-13,-10 C-6,-18 8,-18 15,-10 C14,4 6,14 1,18 C-5,14 -12,4 -13,-10Z',OU,{cx:-3,cy:-10,r:26,s:[3,3],l:4.4})},
cu_b1(){forma('M-10,2 C-8,18 10,18 12,2Z','#8a1f38',{l:4.2,ct:TT});vol('M-14,-10 C-6,-19 8,-19 16,-10 C14,0 6,7 1,9 C-5,7 -12,0 -14,-10Z',OU,{cx:-3,cy:-12,r:26,s:[3,3],l:4.4})},
cu_b2(){vol('M-13,2 C-12,28 14,28 15,2Z',OU,{l:4.4,s:null});forma('M-10,2 C-8,20 10,20 12,2Z','#8a1f38',{l:0,dentro(){cheio(elip(1,18,8,7),'#ff7f8c')}});vol('M-15,-12 C-6,-22 8,-22 17,-12 C14,-1 6,6 1,8 C-5,6 -12,-1 -15,-12Z',OU,{cx:-3,cy:-14,r:26,s:[3,3],l:4.4})}};

// ---------------------------------------------------------------- Psiu, o morceguinho da sombra: uma orelha dobrada, lua na barriga
const PS=['#5877cf','#2a3680','#a5bdf7'],PC=['#fff0dc','#dcb8b4','#fffaf2'],PO=['#ffb9ab','#d97f86','#ffdcd2'];
const psiu2={
ps_br(){vol('M-4,-14 C34,-34 82,-26 112,-54 C116,-10 104,30 84,58 C78,40 66,36 56,50 C50,32 36,32 28,48 C18,34 4,20 -4,14Z',PS,{cx:24,cy:-20,r:120,s:[6,9],dentro(){traco('M0,-4 C40,-16 72,-10 84,52 M0,-2 C26,2 48,20 56,46 M2,2 C14,12 24,28 28,44',4,'#2a3680');for(const[x,y,r]of[[78,-10,7],[56,8,5],[92,-30,5],[34,-8,4.5]])estrelinha(x,y,r)}})},
ps_br2(){em(0,0,0,()=>psiu2.ps_br(),-1,1)},
ps_corpo(){for(const l of[-1,1])em(l*24,0,0,()=>vol('M-17,-16 C-10,-26 12,-26 18,-14 C24,0 18,12 0,12 C-18,12 -26,0 -17,-16Z',PS,{cx:-4,cy:-14,r:34,s:[3,5]}));
 vol('M-56,-74 C-58,-118 -36,-140 0,-140 C38,-140 60,-116 58,-72 C56,-32 34,-10 0,-10 C-34,-10 -54,-34 -56,-74Z',PS,{cx:-20,cy:-100,r:115,dentro(){vol('M-34,-68 C-36,-108 -16,-120 2,-120 C22,-120 40,-106 38,-66 C36,-32 20,-18 0,-18 C-18,-18 -32,-34 -34,-68Z',PC,{cx:-10,cy:-84,r:90,l:0})}});em(2,-68,-.3,()=>{const c=ctx(),g=c.createRadialGradient(0,0,4,0,0,46);g.addColorStop(0,'rgba(255,236,140,.9)');g.addColorStop(1,'rgba(255,236,140,0)');c.fillStyle=g;c.fillRect(-46,-46,92,92);forma('M10,-24 C-22,-22 -24,22 8,24 C-6,12 -6,-12 10,-24Z','#ffd84a',{l:3.6,ct:'#b8741a'})})},
ps_cab(){ // orelha dobrada e orelha em pé
 em(-52,-68,-.12,()=>{vol('M-34,30 C-54,-20 -52,-72 -26,-98 C0,-108 26,-90 32,-60 C38,-30 38,0 36,28Z',PS,{cx:-14,cy:-50,r:100,s:[4,2]});vol('M30,-68 C16,-116 -40,-124 -78,-92 C-104,-68 -110,-38 -104,-12 C-88,-34 -66,-42 -44,-42 C-14,-44 16,-50 30,-68Z',PO,{cx:-50,cy:-80,r:90,s:[3,10]})});
 em(58,-66,.30,()=>{vol('M-38,26 C-62,-46 -38,-122 8,-162 C58,-112 68,-38 34,30Z',PS,{cx:-10,cy:-90,r:130,s:[7,3]});vol('M-18,20 C-34,-36 -18,-92 9,-120 C38,-86 42,-28 18,22Z',PO,{cx:0,cy:-60,r:90,l:0,s:[7,2]})});
 vol('M-92,-22 C-96,-74 -52,-98 0,-98 C54,-98 96,-74 92,-20 C88,28 50,46 0,46 C-50,46 -88,26 -92,-22Z',PS,{cx:-30,cy:-64,r:146});luz('M-74,-38 C-70,-64 -52,-80 -28,-86 C-46,-72 -56,-58 -60,-34Z',.4);
 vol('M-64,10 C-54,-12 -28,-8 0,-6 C28,-8 56,-12 66,10 C60,38 34,42 0,42 C-34,42 -60,38 -64,10Z',PC,{cx:-20,cy:0,r:90,l:0,s:[3,7]}); vol('M-30,-84 C-40,-104 -30,-122 -14,-134 C-14,-118 -6,-112 2,-116 C4,-132 18,-138 32,-138 C22,-126 26,-112 34,-104 C40,-96 38,-88 32,-82 C10,-70 -12,-72 -30,-84Z',PS,{cx:-6,cy:-116,r:50,s:[4,4]});cheio('M-27,-82 L30,-82 L36,-66 L-32,-66Z','#6d8ae2');
 olho(-40,-26,23,31,['#4a1f7a','#ffb7ee','#b05fe0'],.3);olho(42,-26,23,31,['#4a1f7a','#ffb7ee','#b05fe0'],.3);forma('M-8,0 C-5,-5 7,-5 10,0 C8,8 -5,8 -8,0Z',TT,{l:0});corado([[-62,14,13,8],[64,14,13,8]])},
ps_b0(){pincel(-13,0,1,12,15,0,5,TT,.4,.4);forma('M-11,2 L-3,4 L-7,13Z','#fff',{l:2.4,ct:TT})},ps_b1(){boca(12,14);presa()},ps_b2(){boca(18,25);presa()}};
const presa=()=>{for(const x of[-9,9])forma(`M${x-4},2 L${x+4},2 L${x},11Z`,'#fff',{l:2,ct:TT})};
// nome, caixa [x,y,w,h], desenho. O corpo usa o nome sem sufixo
const cx=(n,x,y,w,h,f)=>[n,[x,y,w,h],f];
export const MON=[
cx('pt',-90,-180,180,205,pato.pt_corpo),cx('pt_rab',-145,-70,150,110,pato.pt),cx('pt_br',-20,-30,100,110,pato.pt_br),cx('pt_br2',-80,-30,100,110,pato.pt_br2),cx('pt_cab',-100,-172,205,225,pato.pt_cab),
cx('co',-75,-155,150,180,coelho.co_corpo),cx('co_rab',-75,-45,80,75,coelho.co_rab),cx('co_br',-30,-30,75,100,coelho.co_br),cx('co_br2',-45,-30,75,100,coelho.co_br2),cx('co_cab',-125,-260,255,340,coelho.co_cab),cx('co_pano',-105,-30,115,70,coelho.co_pano),
cx('pi',-90,-180,180,205,pinguim.pi_corpo),cx('pi_br',-25,-30,95,130,pinguim.pi_br),cx('pi_br2',-70,-30,95,130,pinguim.pi_br2),cx('pi_cab',-100,-200,205,255,pinguim.pi_cab),
cx('cu',-86,-180,172,205,coruja.cu_corpo),cx('cu_rab',-45,-20,90,70,coruja.cu_rab),cx('cu_br',-25,-28,90,150,coruja.cu_br),cx('cu_br2',-65,-28,90,150,coruja.cu_br2),cx('cu_cab',-108,-156,216,212,coruja.cu_cab),
cx('ps',-70,-152,140,172,psiu2.ps_corpo),cx('ps_br',-14,-65,136,135,psiu2.ps_br),cx('ps_br2',-122,-65,136,135,psiu2.ps_br2),cx('ps_cab',-170,-250,310,306,psiu2.ps_cab),
...[['pt',pato],['co',coelho],['pi',pinguim],['cu',coruja],['ps',psiu2]].flatMap(([n,o])=>[...[0,1,2].map(i=>cx(`${n}_b${i}`,-46,-32,98,76,o[`${n}_b${i}`]))])];
// cabeça de olhos fechados: o mesmo desenho, com a pálpebra
for(const m of MON.filter(m=>m[0].endsWith('_cab')))MON.push([m[0]+'f',m[1],()=>{FE=true;m[2]();FE=false}]);
export const fechaOlhos=v=>{FE=v};export {cristal,floco,vol,estrelinha,redemoinho,raio,gomos,olho,luz,corado,boca};
