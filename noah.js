import {TR,usa,ctx,P,em,traco,cheio,forma,pincel,tubo,uniao,poe,elip} from './base.js';
export const C={lin:'#94591f',linS:'#6d3f17',sob:'#7d4a1c',pele:'#ffdcbc',peleS:'#f0b08e',cab:'#dba544',cabS:'#a96f2c',cabL:'#f7d988',jaq:'#22a99b',jaqS:'#137a7c',am:'#ffc53d',amS:'#dc9222',cam:'#fffaf0',camS:'#cfc8dd',cal:'#4166b4',calS:'#2b4585',ten:'#ef5236',tenS:'#b3302a',br:'#ffffff',brS:'#c9cbe0'};
const CACHO='M0,-20 C19,-23 30,-4 21,13 C14,26 -5,29 -18,20 C-7,18 4,11 3,1 C1,-8 -8,-10 -15,-5 C-13,-14 -9,-19 0,-20Z';
const GOTA='M-15,-16 C-4,-27 17,-22 21,-4 C25,15 12,28 -10,31 C-1,23 2,17 0,11 C-9,15 -19,10 -21,0 C-22,-7 -20,-12 -15,-16Z';
// um cacho em gancho, de ponta fina
const GAN='M-24,17 C-31,-8 -12,-29 9,-26 C29,-23 35,-2 24,13 C19,21 9,25 -1,23 C7,18 13,10 9,2 C5,-6 -7,-4 -10,4 C-12,10 -17,15 -24,17Z';
function cacho(x,y,k,a,sombra,luz,m=1){em(x,y,a*Math.PI/180,()=>{const b=P(GAN);cheio(b,sombra?C.cabS:C.cab);if(!sombra)cheio('M-24,17 C-17,15 -12,10 -10,4 C-7,-4 5,-6 9,2 C13,10 7,18 -1,23 C-8,24 -16,22 -24,17Z',C.cabS);
  traco('M-24,17 C-31,-8 -12,-29 9,-26 C29,-23 35,-2 24,13 M-1,23 C7,18 13,10 9,2 C5,-6 -7,-4 -10,4',2/k,sombra?C.linS:C.lin)},k*m,k)}
function mao(tipo){
  if(tipo=='aberta'){ctx().translate(0,-12);const D=[[-13,-4,-19,-25,6.2],[-5,-9,-7,-37,6.4],[4,-9,6,-38,6.4],[12,-5,18,-30,5.8],[-14,10,-30,-2,6.6]].map(([a,b,x,y,r])=>tubo([[a,b+8,r],[(a+x)/2,(b+y)/2,r],[x,y,r*.92]]));const pontas=[[-19,-25,5.7],[-7,-37,5.9],[6,-38,5.9],[18,-30,5.3],[-30,-2,6]].map(([x,y,r])=>elip(x,y,r,r));
    uniao([...D,...pontas,P('M-17,-2 C-12,-12 12,-12 17,-1 C20,12 14,26 9,32 L-9,32 C-16,24 -20,10 -17,-2Z')],C.pele,2);ctx().save();cheio('M6,30 C12,22 15,12 13,3 C20,8 19,22 10,31Z',C.peleS);ctx().restore();pincel(-9,14,0,4,8,9,1.6,'#c98566');}
  else if(tipo=='punho'){forma('M-13,-30 L12,-30 C18,-24 20,-14 18,-4 C16,8 8,14 -4,13 C-16,12 -21,2 -20,-10 C-19,-20 -17,-26 -13,-30Z',C.pele,{sombra:'M8,-34 C10,-14 8,2 -8,16 L30,20 L26,-34Z',cs:C.peleS});traco('M-19,-6 C-10,-10 -3,-9 2,-5 M-18,1 C-11,-2 -5,-1 0,2',1.8);traco('M2,-14 C-6,-16 -14,-14 -17,-10',2)}
  else{forma('M-12,-3 C-17,8 -17,20 -14,30 C-12,42 -5,49 3,47 C11,45 15,35 15,23 C15,12 14,4 12,-3Z',C.pele,{sombra:'M6,-6 C5,14 8,32 -4,50 L26,50 L24,-6Z',cs:C.peleS});traco('M-3,47 C-5,40 -5,35 -4,30 M4,46 C4,39 4,34 4,30',1.8);forma('M-11,4 C-20,11 -22,23 -17,32 C-13,35 -9,30 -8,21 C-7,17 -5,13 -4,10',C.pele,{l:2.4})}
}
function olho(x,y,w,h,q,lado){ // q: pisca, ox, oy, feliz
  w*=1.12;h*=1.10;y+=2;
  const f=q.feliz||0;if(f>.5||q.pisca>.85){f>.5?pincel(x-w*.62,y+h*.16,x,y-h*.42,x+w*.62,y+h*.14,6):pincel(x-w*.62,y+h*.12,x,y+h*.40,x+w*.62,y+h*.10,5);return}
  const t=h*.5*(1-q.pisca*1.1),b=h*.48,forO=`M${x-w*.5},${y-t*.30} C${x-w*.42},${y-t*1.12} ${x+w*.34},${y-t*1.16} ${x+w*.5},${y-t*.34} C${x+w*.56},${y+b*.35} ${x+w*.36},${y+b} ${x+w*.02},${y+b} C${x-w*.32},${y+b} ${x-w*.54},${y+b*.4} ${x-w*.5},${y-t*.30}Z`;
  forma(forO,'#ffffff',{l:0,dentro(){const ix=x+q.ox*w*.30-w*.03,iy=y+q.oy*h*.25+h*.02,a=w*.37,k=h*.43;cheio(elip(x,y-t*1.0,w*.8,h*.20),'#c9cde6');cheio(elip(ix,iy,a,k),'#2a130c');cheio(elip(ix,iy+k*.10,a*.84,k*.82),'#7a3c1c');cheio(elip(ix,iy+k*.52,a*.62,k*.34),'#c9803f');cheio(elip(ix,iy-k*.04,a*.48,k*.50),'#1a0c0a');cheio(elip(ix-a*.34,iy-k*.44,a*.40,k*.27,-.2),'#fff');cheio(elip(ix+a*.36,iy+k*.42,a*.24,k*.15),'#fff');cheio(elip(ix-a*.44,iy+k*.36,a*.11,k*.08),'#fff')}});
  pincel(x-w*.60,y-t*.20,x-w*.02,y-t*1.72,x+w*.60,y-t*.24,7.5,TR,.35,.35);pincel(x-w*.24,y+b+.5,x+w*.02,y+b+4,x+w*.26,y+b-1,2.4);
  if(q.pisca<.4)pincel(x-w*.36,y-t-7,x,y-t-13,x+w*.40,y-t-6,1.6,'#b87552');
}
export function cabeca(q){
  // cabelo de trás: massa única com pontas viradas
  const anel=[[-92,-14,.70,-120,-1],[-103,-44,.86,-100,-1],[-104,-80,.98,-78,-1],[-84,-112,1.05,-52,-1],[-52,-134,1.1,-30,-1],[-14,-146,1.14,-8,-1],[26,-146,1.16,10,1],[64,-132,1.12,32,1],[96,-104,1.08,54,1],[114,-68,1.02,76,1],[118,-30,.98,96,1],[108,6,.90,118,1],[90,36,.76,140,1]];
  const M=elip(6,-56,114,96),N=P('M50,-50 L112,-20 C116,24 100,48 82,54 L60,40Z'),A2=anel.map(([x,y,k,a,m])=>poe(GAN,x,y,a,k*m,k));
  ctx().save();ctx().translate(q.hbx,q.hby);const FL=[[92,-146,.66,-15],[142,-88,.62,30],[128,28,.55,75]].map(([x,y,k,a])=>poe('M-18,16 C-22,-6 -4,-22 22,-24 C10,-14 14,2 6,14 C0,22 -14,24 -18,16Z',x*.93,y*.9,a+62,k*1.25,k*1.25));
  uniao([M,N,...A2,...FL],C.cab,2.4);FL.forEach((f,i)=>i>1&&cheio(f,C.cabS));
  anel.forEach(([x,y,k,a,m],i)=>cacho(x,y,k,a,i>8,0,m));cheio(elip(4,-54,98,84),C.cabS);ctx().restore();
  // orelha
  forma('M74,-6 C86,-27 109,-20 108,4 C107,26 91,42 76,34Z',C.pele,{sombra:'M88,-30 C100,-10 98,20 76,40 L120,40 L120,-30Z',cs:C.peleS});traco('M84,-2 C92,-10 100,-4 98,8 M90,4 C86,10 88,16 92,18',1.8);
  // rosto
  const j=(q.abre||0)*9;const R=`M-78,-60 C-82,-30 -79,-14 -81,2 C-93,20 -92,50 -72,${71+j*.4} C-57,${88+j} -42,${96+j} -24,${96+j} C0,${96+j} 34,${86+j*.6} 56,62 C69,44 77,28 79,6 L88,-70 L0,-120Z`;
  forma(R,C.pele,{sombra:['M96,-60 C62,-20 74,22 50,48 C28,72 0,86 -30,92 L-30,120 L120,120 L120,-60Z','M-90,-64 C-74,-22 -50,-44 -30,-22 C-14,-44 4,-42 16,-20 C34,-46 48,-30 60,-14 C68,-30 80,-20 96,-6 L96,-130 L-96,-130Z'],cs:C.peleS});
  // boca
  const mx=-24+q.gx*3,my=60,A=q.abre||0,w=25+4*(q.riso||0)-9*(q.bico||0);
  if(A>.12){const h=10+26*A;forma(`M${mx-w},${my-2} C${mx-w*.4},${my+4} ${mx+w*.5},${my+4} ${mx+w+3},${my-5} C${mx+w*1.0},${my+h*.75} ${mx+w*.35},${my+h} ${mx-1},${my+h} C${mx-w*.6},${my+h} ${mx-w},${my+h*.55} ${mx-w},${my-2}Z`,'#8c2230',{l:2.6,dentro(){cheio(elip(mx+1,my+h+1,w*.72,h*.46),'#f4737c');cheio(`M${mx-w*1.2},${my-8} L${mx+w*1.3},${my-10} L${mx+w},${my+4} C${mx+w*.4},${my+9} ${mx-w*.4},${my+9} ${mx-w},${my+5}Z`,'#fff')}})}
  else{const r=q.riso??.6;pincel(mx-w*.9,my+4-6*r+2,mx-2,my+4+13*r,mx+w,my+2-7*r,3.4)}
  // nariz e bochechas
  pincel(-31+q.gx*4,36,-39+q.gx*4,42,-28+q.gx*4,43,2.6);
  ctx().globalAlpha=.8;for(const[x,y,a,b]of[[-64,45,14,8.500],[43,47,19,9.500]]){cheio(elip(x,y,a,b),'#ff96a0');for(const d of[-.4,.25])traco(`M${x+d*a+2},${y-b*.45} L${x+d*a-3},${y+b*.4}`,1.7,'#e8566c')}ctx().globalAlpha=1;
  // olhos e sobrancelhas
  olho(-50+q.gx*3,8,34,58,q,-1);olho(21+q.gx*3,8,43,62,q,1);
  // cachos da frente, de trás para a frente
  ctx().save();ctx().translate(q.hbx*.6,q.hby*.6);
  const T=[[-78,-62,.86,-96,-1],[-54,-76,.95,176,1],[-18,-82,1.08,166,1],[22,-84,1.02,198,-1],[56,-72,1.0,190,-1],[82,-46,.86,214,-1],[88,-8,.62,120,1]],F=T.map(([x,y,k,a,m])=>poe(GAN,x,y,a,k*m,k));
  uniao([...F,elip(4,-100,84,30)],C.cab,2.2);cheio(elip(4,-106,92,34),C.cab);
  for(const[x,y,k,a,s,m]of [[-84,-98,1.0,-66,0,-1],[-52,-122,1.2,-34,0,-1],[-4,-128,1.3,-8,0,-1],[46,-122,1.25,26,0,1],[88,-92,1.1,58,1,1],[100,-50,.95,88,1,1],[-30,-100,1.15,-14,0,-1],[24,-102,1.2,14,0,1],[64,-92,1.0,40,0,1]])cacho(x,y,k,a,s,0,m);
  T.forEach(([x,y,k,a,m],i)=>cacho(x,y,k,a,i>4,0,m));
  // faixa de brilho em zigue-zague
  cheio('M-88,-104 C-78,-122 -66,-130 -52,-134 C-58,-124 -54,-119 -46,-122 C-36,-134 -20,-141 -4,-141 C-13,-132 -9,-126 0,-129 C12,-139 28,-140 42,-134 C32,-130 32,-122 40,-121 C28,-122 20,-118 13,-110 C8,-119 -4,-119 -14,-109 C-20,-119 -34,-116 -42,-104 C-50,-113 -64,-110 -72,-97 C-76,-104 -82,-105 -88,-104Z',C.cabL);
  ctx().restore();
  // sobrancelhas aparecem por cima, como em anime
  const s=q.sob||0,z=q.zanga||0;pincel(-72+q.gx*3,-33-s*8-z*3,-56+q.gx*3,-46-s*9,-34+q.gx*3,-35-s*8+z*5,6.5,C.sob,.2,.5);pincel(1+q.gx*3,-36-s*8+z*5,24+q.gx*3,-51-s*9,50+q.gx*3,-34-s*8-z*3,7,C.sob,.5,.2);
}
// passo: u de 0 a 1 é a volta de uma perna. Apoio (pé no chão, indo para trás) e balanço (pé no ar, indo para a frente)
const APOIO=.56,suave=x=>x*x*(3-2*x);
export function pePasso(u,A){u=((u%1)+1)%1;let x,y,a;if(u<APOIO){const k=u/APOIO;x=-A+2*A*k;a=k<.16?.34*(1-k/.16):k>.62?-.62*((k-.62)/.38)**1.6:0;y=a<0?-44*Math.sin(-a):-24*Math.sin(a)}
 else{const k=(u-APOIO)/(1-APOIO);x=A-2*A*suave(k);a=k<.3?-.62-.35*Math.sin(k/.3*1.57):-.97+(.97+.34)*suave((k-.3)/.7);y=-(27*(1-k)**2+8*k+38*Math.sin(Math.PI*Math.min(1,k*1.08)))}return[x,y,a]}
function junta(hx,hy,x,y,a,b){let dx=x-hx,dy=y-hy,d=Math.hypot(dx,dy);const m=(a+b)*.995;if(d>m){dx*=m/d;dy*=m/d;d=m}const h=Math.acos(Math.max(-1,Math.min(1,(a*a+d*d-b*b)/(2*a*d)))),t=Math.atan2(dy,dx)+h;return[hx+a*Math.cos(t),hy+a*Math.sin(t),hx+dx,hy+dy]}
function pernas(q){const w=q.w,HX=q.hx,HY=q.hy,mi=(a,b)=>a+(b-a)*w;const P=[[q.u+.5,-1,q.pe],[q.u,1,q.pd]];
  for(const[u,l,R]of P){const[px,py,pa]=pePasso(u,q.A||80),fx=mi(R[0],px+l*9),fy=mi(R[1],py),fa=mi(R[2],pa),hx=l*mi(27,15)+HX,hy=-204+HY;
    // tornozelo gira junto com o pé
    const ax=fx+38*Math.sin(fa),ay=fy-38*Math.cos(fa),[kx,ky,tx,ty]=junta(hx,hy,ax,ay,86,88),lon=l<0;
    const J=[[hx,hy,29],[(hx+kx)/2,(hy+ky)/2,25],[kx,ky,20.5],[(kx+tx)/2+3,(ky+ty)/2,18.5],[tx,ty,13]];forma(tubo(J),C.pele,{sombra:tubo(J,lon?-.35:.25),cs:C.peleS});pincel(kx-13,ky-2,kx-9,ky+7,kx,ky+8,2);tenis(fx+(tx-ax),fy+(ty-ay),fa,-1);
    const v=.80,cx=hx+(kx-hx)*v,cy=hy+(ky-hy)*v,a=Math.atan2(ky-hy,kx-hx),K=[[hx,hy-14,38],[hx+(kx-hx)*.4,hy+(ky-hy)*.4,35],[cx,cy,33]];forma(tubo(K),C.cal,{sombra:tubo(K,lon?-.5:.2),cs:C.calS});
    em(cx,cy,a,()=>traco('M-9,-32 C-6,-12 -6,12 -9,32',2));if(!lon)em(hx+(kx-hx)*.52+12,hy+(ky-hy)*.52,a-1.57,()=>forma('M-11,-17 L13,-15 L12,17 L-11,16Z',C.cal,{l:2.2,sombra:'M4,-20 L4,20 L20,20 L20,-20Z',cs:C.calS}))}
  em(HX,HY,0,()=>forma('M-47,-262 L53,-262 C57,-236 55,-212 46,-192 C20,-182 -16,-182 -42,-192 C-52,-214 -52,-240 -47,-262Z',C.cal,{l:0,sombra:['M34,-264 L30,-180 L70,-180 L70,-264Z','M-60,-262 L60,-262 L60,-240 C20,-226 -20,-228 -60,-242Z'],cs:C.calS}))}
export function corpo(q){
  const b=q.resp||0,HX=q.hx,HY=q.hy,sup=f=>em(HX,-250+HY,q.inc,()=>em(0,250,0,f));sup(()=>{
  // capuz atrás
  em(4,-392+b,0,()=>forma('M-58,10 C-66,-14 -44,-34 -4,-36 C42,-38 74,-18 68,14 C60,34 -46,34 -58,10Z',C.jaqS));
  // braço de trás (lado esquerdo da tela)
  braco(q.be,-1,b,q)});
  // pernas
  if(q.w>.02)pernas(q);else{
  for(const[l,L]of[[1,q.pd],[-1,q.pe]]){const hx=(l>0?26:-28)+HX,ht=-200+HY,[fx,fy,ag]=L,kx=(hx+fx)/2+(l>0?3:-4)+L[3],ky=-122+fy*.55+HY*.45,kk=HY*.32*l;
    forma(tubo([[hx,ht,28],[kx+kk,ky-6,20],[kx+kk+(fx-kx-kk)*.45,ky*.6+fy*.4-4,18.5],[fx,fy-44,12.5]]),C.pele,{sombra:tubo([[hx,ht,28],[kx+kk,ky-6,20],[kx+kk+(fx-kx-kk)*.45,ky*.6+fy*.4-4,18.5],[fx,fy-44,12.5]],.25),cs:C.peleS});
    pincel(kx+kk-9,ky+2,kx+kk-2,ky+8,kx+kk+7,ky+3,2);tenis(fx,fy,ag,l)}
  // bermuda
  const f1=q.pe[0]*.55-14-HX*.45-HY*.3,f2=q.pd[0]*.55+14-HX*.45+HY*.3;ctx().save();ctx().translate(HX,HY);const by=-HY*.55;
  forma(`M-46,-262 L52,-262 C58,-230 ${f2+34},${by-180} ${f2+35},${by-142} C${f2+14},${by-134} ${f2-12},${by-134} ${f2-27},${by-140} L4,-196 L${f1+28},${by-140} C${f1+10},${by-133} ${f1-18},${by-134} ${f1-33},${by-143} C${f1-33},${by-180} -52,-228 -46,-262Z`,C.cal,{cs:C.calS,sombra:[`M36,-262 C40,-220 ${f2+14},${by-190} ${f2+13},${by-130} L${f2+50},${by-130} L70,-262Z`,`M4,-200 C-6,-190 ${f1+8},${by-170} ${f1+12},${by-130} L${f1+32},${by-134}Z`,'M-60,-262 L60,-262 L60,-240 C20,-226 -20,-228 -60,-242Z']});
  traco(`M4,-232 L4,-196 M4,-196 C-4,-200 -10,-202 -16,-202 M${f1-32},${by-154} C${f1-12},${by-146} ${f1+8},${by-146} ${f1+25},${by-151} M${f2-24},${by-151} C${f2-8},${by-146} ${f2+16},${by-146} ${f2+34},${by-153}`,2);
  forma(`M${f2+16},-206 L${f2+37},${by-198} L${f2+40},${by-164} L${f2+17},${by-168}Z`,C.cal,{l:2.2,sombra:`M${f2+28},-210 L${f2+28},${by-160} L${f2+50},${by-160} L${f2+50},-210Z`,cs:C.calS});
  ctx().restore()}
  // camiseta e pescoço
  sup(()=>{ctx().save();ctx().translate(0,b);
  forma('M-52,-386 L48,-386 C54,-330 54,-280 52,-252 C20,-240 -20,-240 -46,-252 C-50,-300 -56,-340 -52,-386Z',C.cam,{sombra:['M28,-390 C20,-340 24,-290 14,-240 L70,-240 L70,-390Z','M-60,-392 L60,-392 L60,-366 C20,-352 -24,-352 -60,-370Z'],cs:C.camS});
  cheio('M-48,-284 C-20,-276 20,-276 52,-285 L52,-276 C20,-267 -20,-267 -47,-275Z',C.am);cheio('M-47,-270 C-20,-262 20,-262 52,-271 L52,-264 C20,-255 -20,-255 -47,-263Z',C.jaq);
  em(-10,-318,-.05,()=>{let s='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?8.5:20;s+=(i?'L':'M')+r*Math.cos(a)+','+r*Math.sin(a)}forma(s+'Z',C.ten,{l:2})});
  forma('M-24,-418 L22,-418 C22,-398 26,-390 34,-384 C16,-368 -22,-368 -38,-384 C-28,-390 -24,-400 -24,-418Z',C.pele,{sombra:'M-40,-424 L50,-424 L40,-376 C18,-388 -8,-386 -30,-396Z',cs:C.peleS});
  pincel(-40,-384,-4,-362,36,-385,5,C.am,.8,.8);traco('M-40,-386 C-20,-368 18,-368 36,-387',1.6);
  // jaqueta aberta
  const jl='M-50,-396 C-62,-392 -70,-380 -72,-362 C-70,-320 -66,-280 -64,-246 C-52,-238 -38,-238 -30,-243 C-30,-290 -34,-340 -36,-392Z',jr='M34,-396 C54,-394 72,-384 74,-360 C74,-320 72,-280 70,-246 C54,-236 38,-236 28,-241 C32,-290 32,-340 26,-388Z';
  forma(jl,C.jaq,{sombra:['M-44,-400 C-46,-340 -40,-290 -42,-236 L-26,-236 L-32,-400Z','M-76,-300 C-64,-292 -60,-270 -60,-240 L-80,-240Z'],cs:C.jaqS});forma(jr,C.jaq,{sombra:'M56,-400 C48,-350 58,-300 46,-232 L84,-232 L84,-400Z',cs:C.jaqS});
  traco('M-36,-392 C-34,-340 -30,-290 -30,-252',4.6,C.am);traco('M26,-388 C32,-340 32,-290 28,-250',4.6,C.am);traco('M-33.5,-392 C-31.5,-340 -27.5,-290 -27.5,-252 M23.5,-388 C29.5,-340 29.5,-290 25.5,-250 M-38.5,-392 C-36.5,-340 -32.5,-290 -32.5,-252 M28.5,-388 C34.5,-340 34.5,-290 30.5,-250',1.3);
  forma('M-65,-260 C-52,-252 -40,-252 -30,-256 L-30,-241 C-40,-236 -54,-236 -65,-244Z',C.am,{l:2.4});forma('M28,-254 C40,-249 56,-250 71,-260 L71,-243 C56,-233 40,-233 27,-239Z',C.am,{l:2.4,sombra:'M52,-264 L52,-230 L80,-230 L80,-264Z',cs:C.amS});
  traco('M-58,-306 L-46,-276 M58,-306 L46,-276',3.2,C.am);traco('M-60.5,-305 L-48.5,-275 M60.5,-305 L48.5,-275',1.6);
  // gola do capuz e cordões
  forma('M-44,-408 C-58,-404 -62,-392 -52,-378 C-44,-366 -34,-360 -28,-352 C-30,-372 -32,-388 -28,-398Z',C.jaq,{sombra:'M-34,-410 C-42,-390 -38,-370 -28,-350 L-20,-350 L-20,-410Z',cs:C.jaqS});forma('M34,-410 C54,-406 62,-392 50,-376 C40,-364 26,-358 18,-350 C22,-370 26,-384 22,-398Z',C.jaq,{sombra:'M44,-410 C52,-390 36,-372 18,-350 L60,-350 L70,-410Z',cs:C.jaqS});
  const bal=q.solto||0;for(const[x,y]of[[-30,-360],[22,-358]]){const p=`M${x},${y} C${x-1},${y+16} ${x+bal*.6},${y+24} ${x+bal},${y+38}`;traco(p,5.4);traco(p,2.8,'#fff8e6');cheio(elip(x+bal,y+40,3.4,4.4),C.am)}
  ctx().restore();
  if(q.be[5]=='punho'&&q.be[3]>q.be[1]+20){const[ex,ey,px,py,a]=q.be,g=Math.atan2(py-ey,px-ex);em(px,py,a,()=>mao('punho'),-1,1);punhoJaqueta(px,py,g)}
  braco(q.bd,1,b,q)});
}
function tenis(x,y,a,l){em(x,y,a||0,()=>{const e=l>0?1:-1;
  forma('M-15,-58 L15,-58 L14,-34 L-14,-34Z','#fff',{sombra:'M4,-60 L4,-30 L20,-30 L20,-60Z',cs:C.brS,l:2.6});traco('M-14,-50 L14,-50',3,C.am);
  em(0,0,0,()=>{forma('M-17,-42 C-6,-37 8,-37 17,-43 C20,-30 26,-22 27,-10 L27,-2 L-46,-2 C-49,-14 -44,-24 -32,-28 C-24,-31 -19,-36 -17,-42Z',C.ten,{sombra:'M10,-46 C12,-30 6,-18 -30,-9 L-48,0 L34,0 L30,-44Z',cs:C.tenS});forma('M-46,-4 C-49,-15 -44,-24 -34,-27 C-26,-22 -23,-12 -24,-3Z','#fff',{l:2.4,sombra:'M-30,-28 C-28,-16 -36,-8 -50,-7 L-50,0 L-20,0Z',cs:C.brS});
    forma('M-48,-8 C-20,-5 10,-6 28,-10 C31,-3 29,3 24,4 L-42,4 C-50,3 -51,-4 -48,-8Z','#fff',{l:2.6,sombra:'M-60,-1 L40,-3 L40,10 L-60,10Z',cs:C.brS});traco('M-22,-30 L-8,-24 M-17,-37 L-2,-31',5);traco('M-22,-30 L-8,-24 M-17,-37 L-2,-31',2.8,'#fff')})},e2(l),1)}
const e2=l=>l>0?-1:1;
export function braco(B,l,b,q,so){ // B: cotovelo x,y ; punho x,y ; ângulo da mão ; tipo
  const ox=l>0?60:-58,oy=-372+b,[ex,ey,px,py,a,t]=B;const J=so?[[ex,ey,21],[px,py,19]]:[[ox,oy,24],[ex,ey,21],[px,py,19]];
  em(px,py,a,()=>mao(t),l>0?1:-1,1); // o dedão fica sempre do lado do corpo
  const T=tubo(J),O=elip(ox,oy,24,24),K=elip(ex,ey,21,21);uniao(so?[T,K]:[T,O,K],C.jaq,2);{const u=new Path2D();u.addPath(T);so||u.addPath(O);u.addPath(K);ctx().save();ctx().clip(u);cheio(tubo(J,.25),C.jaqS);ctx().restore()}
  if(so){const z=Math.hypot(ox-ex,oy-ey)||1;cheio(tubo([[ex,ey,20],[ex+(ox-ex)/z*24,ey+(oy-ey)/z*24,21]]),C.jaq)}else if(l>0){cheio(elip(ox-9,oy+1,20,19),C.jaq);cheio(`M${ox-26},${oy-10} L${ox},${oy-22} L${ox+4},${oy+16} L${ox-24},${oy+18}Z`,C.jaq)}
  // dobra no cotovelo e punho canelado
  const vx=px-ex,vy=py-ey,h=Math.hypot(vx,vy)||1,ang=Math.atan2(vy,vx);
  em(ex,ey,ang,()=>{traco('M-6,-12 C-2,-6 4,-4 10,-5 M-9,-4 C-3,1 3,2 8,1',2)});
  punhoJaqueta(px,py,ang);
  if(l>0)em(px-vx/h*22,py-vy/h*22,ang+Math.PI/2,()=>relogio({...q,giro:-(ang+Math.PI/2)+.12}));
}
const punhoJaqueta=(x,y,g)=>em(x,y,g,()=>{forma('M-7,-20 L7,-18 L7,18 L-7,20Z',C.am,{l:2.6,sombra:'M-10,4 L10,4 L10,24 L-10,24Z',cs:C.amS});traco('M-5,-9 L6,-8 M-5,2 L6,2 M-5,11 L6,10',1.4)});
export function relogio(q){const[a,b]=q.cores||['#2f74e8','#ffcb33'];forma('M-23,-8 L23,-8 L23,8 L-23,8Z',a,{l:2.6});em(-2,0,(q.giro||0),()=>{uniao([-56,-28,0,28,56].map(g=>poe('M-7,-15 L0,-31 L7,-15Z',0,0,g)).concat(elip(0,0,19,19)),b,1.6);forma(elip(0,0,14.5,14.5),q.tela>.5?'#fff3b8':'#c9f7ff',{l:2.2});if(q.tela>.5){for(let i=-2;i<3;i++){const h=3+5*Math.abs(Math.sin((q.t||0)*7+i*1.4));traco(`M${i*4.2},${-h} L${i*4.2},${h}`,2.4,'#17405c')}}else{cheio(elip(-5,-2,2,3.2),'#17405c');cheio(elip(5,-2,2,3.2),'#17405c');traco('M-4.5,4.5 C-2,7.5 2,7.5 4.5,4.5',1.8,'#17405c')}})}
export const REPOUSO={pisca:0,ox:-.2,oy:0,feliz:0,gx:0,riso:.8,abre:.28,bico:0,sob:0,zanga:0,cab:-.03,cx:0,cy:0,resp:0,tela:0,giro:0,solto:0,hx:0,hy:0,inc:0,hbx:0,hby:0,be:[-126,-318,-86,-274,2.2,'punho'],bd:[88,-306,86,-236,-.05,'solta'],pe:[-52,0,0,0],pd:[50,0,0,0]};
export function noah(c,q){usa(c);q={...REPOUSO,...q};corpo(q);em(q.hx,-250+q.hy,q.inc,()=>{em(2+q.cx,-152+q.resp*1.4+q.cy,q.cab,()=>em(6,-100,0,()=>cabeca(q),1.30,1.26));if(q.frente){em(0,250,0,()=>{for(const[B,l]of[[q.be,-1],[q.bd,1]])if(B[3]<B[1])braco(B,l,q.resp,q,1)})}})}
