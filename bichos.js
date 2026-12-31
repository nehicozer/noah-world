// Raposa (fogo), tartaruga (terra), pinguim (gelo) e pato (trovão). Desenhos próprios.
import {TR,usa,ctx,P,em,traco,cheio,forma,pincel,tubo,uniao,poe,elip} from './base.js';
const dentro=(L,f)=>{const u=new Path2D();for(const p of L)u.addPath(P(p));const c=ctx();c.save();c.clip(u);f();c.restore()};
const cada=(L,f)=>{for(const p of L)dentro([p],f)};
function olho(x,y,w,h,q,[e,m,cl],palp){w*=1.14;h*=1.12;
  const f=q.feliz||0;if(f>.5||q.pisca>.85){f>.5?pincel(x-w*.52,y+h*.16,x,y-h*.40,x+w*.52,y+h*.16,6):pincel(x-w*.54,y+h*.08,x,y+h*.38,x+w*.54,y+h*.08,5);return}
  const t=h*.5*(1-q.pisca*1.1),b=h*.5,O=`M${x-w*.5},${y-t*.1} C${x-w*.48},${y-t*1.25} ${x+w*.44},${y-t*1.28} ${x+w*.5},${y-t*.12} C${x+w*.52},${y+b*.7} ${x+w*.3},${y+b} ${x},${y+b} C${x-w*.3},${y+b} ${x-w*.52},${y+b*.7} ${x-w*.5},${y-t*.1}Z`;
  forma(O,'#fff',{l:1.8,dentro(){const k0=1+(q.pup||0),ix=x+q.ox*w*.30,iy=y+q.oy*h*.24+h*.03,a=w*.38*k0,k=h*.43*k0;cheio(elip(x,y-t*1.1,w*.9,h*.22),'#c9d2ea');cheio(elip(ix,iy,a,k),e);cheio(elip(ix,iy+k*.08,a*.86,k*.86),m);cheio(elip(ix,iy+k*.50,a*.66,k*.38),cl);cheio(elip(ix,iy-k*.03,a*.50,k*.52),'#150b12');cheio(elip(ix-a*.32,iy-k*.44,a*.40,k*.28,-.2),'#fff');cheio(elip(ix+a*.36,iy+k*.42,a*.22,k*.15),'#fff');cheio(elip(ix-a*.42,iy+k*.34,a*.11,k*.08),'#fff')}});
  pincel(x-w*.58,y-t*.22,x-w*.02,y-t*1.72,x+w*.58,y-t*.24,6.5,TR,.35,.35)}
const sobr=(x,y,w,q,cor,l=6)=>{const s=q.sob||0,z=q.zanga||0;for(const[d,X]of[[-1,x[0]],[1,x[1]]])pincel(X-w/2,y-s*8+(d<0?-3:5)*z,X,y-11-s*9,X+w/2,y-s*8+(d<0?5:-3)*z,l,cor)};
const corado=(L,cor='#ff8f9c')=>{ctx().globalAlpha=.8;for(const[x,y,a,b]of L){cheio(elip(x,y,a*1.2,b*1.15),cor);for(const d of[-.35,.25])traco(`M${x+d*a+2},${y-b*.45} L${x+d*a-3},${y+b*.4}`,1.8,'#e8566c')}ctx().globalAlpha=1};
function bocaP(bx,my,w,q,alt=34){ // boca simples: linha ou aberta
  const A=q.abre||0,s=q.triste||0;w*=1-.4*(q.bico||0)*Math.min(1,A*3);
  if(A>.1){const h=8+alt*A;forma(`M${bx-w},${my-4} C${bx-w*.4},${my+5} ${bx+w*.4},${my+5} ${bx+w},${my-5} C${bx+w*.95},${my+h*.75} ${bx+w*.4},${my+h} ${bx},${my+h} C${bx-w*.45},${my+h} ${bx-w*.95},${my+h*.7} ${bx-w},${my-4}Z`,'#8a1f2d',{l:2.6,dentro(){cheio(elip(bx,my+h+2,w*.66,h*.5),'#f5747c')}})}
  else traco(`M${bx-w},${my-5+s*11} C${bx-w*.45},${my+7-s*17} ${bx+w*.45},${my+7-s*17} ${bx+w},${my-6+s*11}`,2.8)}
function membro(J,cor,cs,l,ponta,so){const[o,e,p]=J,T=tubo(so?[e,p]:J),L=[T,elip(e[0],e[1],e[2],e[2])];if(!so)L.push(elip(o[0],o[1],o[2],o[2]));uniao(L,cor,2);cada(L,()=>cheio(tubo(so?[e,p]:J,.2),cs));ponta&&ponta();
  if(so){const z=Math.hypot(o[0]-e[0],o[1]-e[1])||1;cheio(tubo([[e[0],e[1],e[2]-1],[e[0]+(o[0]-e[0])/z*18,e[1]+(o[1]-e[1])/z*18,e[2]]]),cor)}else if(l>0)cheio(elip(o[0]-9,o[1]+3,o[2]-2,o[2]-3),cor)}
const cristal=(x,y,a,L,w,[c1,c2,c3],br=0)=>em(x,y,a,()=>{forma(`M${-w*.62},6 L${-w},${-L*.62} L${-w*.1},${-L} L${w},${-L*.66} L${w*.66},6Z`,c1,{l:2.2,sombra:`M${w*.25},8 L${w*.30},${-L*.60} L${-w*.1},${-L} L${w*1.4},${-L*.8} L${w*1.2},8Z`,cs:c2,luz:`M${-w*.62},6 L${-w},${-L*.62} L${-w*.1},${-L} L${-w*.42},${-L*.58} L${-w*.3},6Z`,cl:c3});traco(`M${w*.28},4 L${w*.30},${-L*.60} L${-w*.1},${-L}`,1.3,'rgba(255,255,255,.75)');if(br>.05){ctx().globalAlpha=Math.min(.6,br*.5);cheio(`M${-w*.62},6 L${-w},${-L*.62} L${-w*.1},${-L} L${w},${-L*.66} L${w*.66},6Z`,'#fff');ctx().globalAlpha=1}});
const CI=['#5fdfe0','#2ba3bd','#c4fbf4'],LI=['#b796f0','#7b5cc4','#e6d6ff'],GE=['#aee4fb','#5fb0e4','#f0fcff'];
function halo(x,y,r,cor,a){if(a<.03)return;const c=ctx(),g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,cor);g.addColorStop(1,cor+'00');c.save();c.globalAlpha=Math.min(.85,a);c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);c.restore()}
// partículas do elemento em volta
function particulas(q,n,rx,ry,cy,f){const b=q.br||0;if(b<.05)return;for(let i=0;i<n;i++){const v=(q.t*.55+i*.618)%1,a=i*2.4+q.t*.5,k=Math.sin(v*Math.PI)*b;em((i%2?1:-1)*rx*(.72+.34*((i*7)%5)/4)+8*Math.sin(a),cy+Math.sin(a)*ry-v*46,a,()=>f(i),Math.max(.01,k))}}
const estrela='M0,-15 C2,-4 4,-2 15,0 C4,2 2,4 0,15 C-2,4 -4,2 -15,0 C-4,-2 -2,-4 0,-15Z';
const BASE={pisca:0,ox:-.25,oy:.05,feliz:0,gx:0,riso:.5,abre:.35,cab:-.02,cx:0,cy:0,hx:0,hy:0,inc:0,resp:0,pup:0,len:0,br:0,pe:[-40,0,0],pd:[44,0,0]};
export const RB={K:{...BASE,abre:.2,be:[-100,-150,-120,-96,0,'solta'],bd:[104,-150,124,-96,0,'solta'],pe:[-34,0,0],pd:[38,0,0]},R:{...BASE,be:[-50,-70,-54,-16,0,'solta'],bd:[16,-70,12,-12,0,'solta']},G:{...BASE,be:[-96,-138,-108,-92,.15,'solta'],bd:[104,-138,116,-92,-.15,'solta']},P:{...BASE,be:[-94,-140,-118,-84,0,'solta'],bd:[98,-140,122,-84,0,'solta']},D:{...BASE,be:[-86,-130,-116,-96,0,'solta'],bd:[92,-130,122,-96,0,'solta']}};

// ------------------------------------------------------------------ raposa
const FX={o:'#ff8a2b',oS:'#d4551d',oL:'#ffb35c',c:'#fff2d8',cS:'#e6bf9e',p:'#4a2a33',pS:'#2f1a24'};
// raposa correndo: corpo comprido, quatro patas e cauda solta
function junta2(hx,hy,x,y,a,b,s){let dx=x-hx,dy=y-hy,d=Math.hypot(dx,dy);const m=(a+b)*.99;if(d>m){dx*=m/d;dy*=m/d;d=m}const h=Math.acos(Math.max(-1,Math.min(1,(a*a+d*d-b*b)/(2*a*d)))),t=Math.atan2(dy,dx)+h*s;return[hx+a*Math.cos(t),hy+a*Math.sin(t),hx+dx,hy+dy]}
function corre(q){const u=q.u,S=x=>Math.sin(6.2832*x),K=x=>Math.cos(6.2832*x),pit=.10*S(u+.1),es=9*K(u); // estica e encolhe
  const pe=(ox,oy,f,l,tr)=>{const v=u+f,X=ox-8-56*K(v),no=S(v)<0,Y=no?-8:-8-46*S(v),[kx,ky,px,py]=junta2(ox,oy,X,Y,46,50,tr?-1:1),J=[[ox,oy,tr?27:20],[kx,ky,15],[px,py,11.5]];forma(tubo(J),l?FX.oS:FX.o,{sombra:tubo(J,l?.0:.25),cs:FX.oS});const M=tubo([[(kx+px)/2,(ky+py)/2,13.5],[px,py,12]]);cheio(M,FX.p);traco(M,2);
    em(px-3,py+1,no?0:.5*S(v),()=>forma('M-20,-4 C-18,-14 12,-14 15,-3 C17,7 10,9 0,9 L-10,9 C-20,9 -23,4 -20,-4Z',l?FX.pS:FX.p,{l:2.2}))};
  const fx=-52-es,tx=84+es,fy=-104+16*pit*6,ty=-104-16*pit*6;
  pe(fx+16,fy+6,.10,1,0);pe(tx+2,ty+4,.60,1,1);
  // cauda
  {const a=16*S(u-.18),b2=30*S(u-.34),c2=40*S(u-.5),J=[[tx+4,ty-8,15],[tx+52,ty-26+a*.5,27],[tx+104,ty-38+b2*.7,38],[tx+150,ty-54+c2*.7,30],[tx+186,ty-76+c2,4]],T=tubo(J);forma(T,FX.o,{l:2.6,sombra:tubo(J,.15),cs:FX.oS,dentro(){em(tx+126,ty-46+b2*.7,0,()=>cheio('M4,-70 L-8,-40 L10,-26 L-6,-8 L12,6 L-4,24 L10,70 L110,70 L110,-90Z','#ffc93a'))}})}
  const B=[[fx-10,fy-20,40],[fx+36,fy-10,46],[(fx+tx)/2+18,(fy+ty)/2-6-4*K(u),39],[tx-4,ty-6,42],[tx+14,ty-6,30]];forma(tubo(B),FX.o,{l:2.6,sombra:tubo(B,.3),cs:FX.oS});
  pe(tx,ty+2,.48,0,1);cheio(elip(tx-2,ty-6,27,27),FX.o);pe(fx,fy+4,0,0,0);cheio(elip(fx,fy-4,23,24),FX.o);
  em(fx+2,fy-28,.18+pit,()=>forma('M-44,-40 C-62,-20 -58,2 -62,18 L-44,12 L-38,34 L-22,18 L-6,38 L4,12 L24,16 C22,-6 30,-22 24,-44Z',FX.c,{l:2.4,sombra:'M6,-50 C6,-10 -6,10 -20,40 L40,40 L40,-50Z',cs:FX.cS}));
  return[fx-30,fy-74+10*S(u+.2),pit*.6-.05]}
function raposa(q){const b=q.resp,br=q.br||0,L=q.len||0;let pata,H=null;if(q.w>.35)H=corre(q);else{
  // cauda em caracol com ponta de brasa
  em(56,-34,L*.010,()=>{const J=[[0,0,20],[66,4,34],[128,-48,44],[128,-138,40],[68,-184,31],[12,-150,24],[14,-92,17],[54,-82,11],[68,-112,6],[52,-126,2]];halo(46,-128,120,'#ffb52e',br*.9);const T=tubo(J);forma(T,FX.o,{l:2.6,sombra:tubo(J,.15),cs:FX.oS,dentro(){cheio('M80,-240 L68,-208 L86,-194 L70,-174 L84,-158 L80,-60 L-40,-60 L-40,-240Z','#ffc93a');cheio('M-40,-150 L-4,-134 L8,-148 L22,-130 L40,-142 L84,-134 L84,-50 L-40,-50Z',br>.4?'#fffbe0':'#ffe98a')}})});
  // corpo sentado
  forma('M-14,-150 C40,-170 98,-120 104,-62 C108,-24 92,-4 60,-2 L24,-2 C-2,-4 -14,-40 -14,-80Z',FX.o,{sombra:'M76,-160 C78,-90 70,-40 10,0 L130,0 L130,-160Z',cs:FX.oS});
  forma('M40,-14 C52,-22 90,-22 98,-10 C104,2 96,6 84,6 L46,6 C34,4 32,-8 40,-14Z',FX.p,{l:2.4,sombra:'M30,-2 L110,-2 L110,10 L30,10Z',cs:FX.pS});pincel(28,-22,26,-74,66,-86,3.2);
  pata=(B,l,so)=>{const o=[l>0?20:-46,-118+b,20],e=[B[0],B[1],17],p=[B[2],B[3],14.5];membro([o,e,p],FX.o,FX.oS,0,()=>{cada([tubo([e,p]),elip(p[0],p[1],15,15)],()=>{const a=Math.atan2(p[1]-e[1],p[0]-e[0]);em(e[0]+(p[0]-e[0])*.40,e[1]+(p[1]-e[1])*.40,a,()=>{cheio('M6,-26 L-4,-16 L8,-9 L-5,-1 L8,7 L-3,15 L6,28 L90,28 L90,-28Z',FX.p);cheio('M12,6 L90,6 L90,28 L12,28Z',FX.pS)})});
      em(p[0]-(p[1]>-60?5:0),p[1]+(p[1]>-60?2:-3),p[1]>-60?0:-.2,()=>{forma('M-20,-4 C-18,-15 14,-15 18,-3 C20,9 12,13 0,13 L-10,13 C-20,12 -23,6 -20,-4Z',FX.p,{l:2.2,sombra:'M-30,5 L30,3 L30,20 L-30,20Z',cs:FX.pS});traco('M-9,4 L-10,12 M2,4 L2,12',1.6,'#8a5a62')})},so)};
  em(q.hx*.6,q.hy*.5,q.inc*.7,()=>{
    pata(q.be,-1);
    forma(`M-66,${-190+b} C-84,-140 -78,-84 -56,-58 C-40,-42 8,-42 24,-56 C52,-80 56,-140 44,${-192+b}Z`,FX.o,{sombra:'M30,-200 C40,-130 24,-80 -10,-50 L80,-50 L80,-200Z',cs:FX.oS});
    pata(q.bd,1);
    em(0,b,0,()=>forma('M-70,-196 C-82,-168 -78,-150 -84,-132 L-62,-138 L-60,-108 L-40,-122 L-26,-88 L-10,-118 L10,-100 L14,-130 L36,-124 C34,-146 48,-166 44,-198Z',FX.c,{l:2.4,sombra:['M20,-200 C24,-150 0,-120 -26,-88 L60,-90 L60,-200Z','M-90,-200 L60,-200 L60,-172 C10,-156 -40,-156 -90,-176Z'],cs:FX.cS}))})}
  // cabeça
  const cab=()=>{const or=L*.012,g=q.gx*4,A=q.abre||0,j=A*13,bx=-14+q.gx*5;
    for(const l of[-1,1])em(l>0?58:-56,-62,l*.02+or*(l>0?1:.8)+(q.ore||0)*l,()=>{const X=l;const O=`M${-34*X},22 C${-42*X},-30 ${-26*X},-94 ${40*X},-158 C${46*X},-150 ${44*X},-140 ${50*X},-132 C${62*X},-80 ${52*X},-20 ${30*X},26Z`;forma(O,FX.o,{sombra:l>0?'M20,-170 C34,-100 26,-30 6,30 L80,30 L80,-170Z':'M-6,-10 L-6,30 L60,30 L40,-10Z',cs:FX.oS,dentro(){cheio(`M${-60*X},-104 L${-6*X},-92 L${4*X},-104 L${16*X},-88 L${28*X},-102 L${42*X},-86 L${90*X},-96 L${90*X},-190 L${-60*X},-190Z`,FX.p)}});
      cheio(`M${-14*X},14 C${-20*X},-24 ${-6*X},-60 ${24*X},-84 C${36*X},-56 ${32*X},-14 ${18*X},14Z`,'#ffc3a0');cheio(`M${6*X},14 C${12*X},-24 ${18*X},-56 ${24*X},-84 C${36*X},-56 ${32*X},-14 ${18*X},14Z`,'#e89272')});
    const H=`M-88,-52 C-62,-92 54,-94 86,-52 C106,-30 110,-6 106,8 C118,14 132,14 146,10 C138,24 128,32 118,34 C124,44 134,48 142,50 C122,62 102,60 90,56 C62,${80+j} 22,${88+j} -14,${88+j} C-52,${88+j} -82,${78+j} -98,54 C-112,60 -130,58 -144,48 C-134,46 -126,42 -122,34 C-134,30 -144,22 -150,8 C-136,12 -124,12 -112,6 C-114,-8 -108,-32 -88,-52Z`;
    forma(H,FX.o,{dentro(){cheio('M160,-100 C96,-70 112,-10 86,30 C60,70 0,84 -50,110 L170,130Z',FX.oS);const D=`M-170,-4 C-120,22 -96,8 ${-76+g},34 C${-58+g},44 ${-44+g},26 ${bx-24},14 C${bx-8},4 ${bx+8},4 ${bx+22},14 C${34+g},28 ${48+g},44 ${64+g},32 C86,6 118,22 170,-4 L170,150 L-170,150Z`;cheio(D,FX.c);dentro([D],()=>cheio(`M160,-10 C120,40 70,${66+j*.6} -20,${70+j} C-60,${74+j} -90,${62+j} -160,40 L-160,150 L170,150Z`,FX.cS));cheio('M-78,-50 C-60,-76 -26,-84 4,-82 C-24,-74 -52,-62 -66,-38Z',FX.oL)}});
    // brasinhas nas bochechas
    for(const[x,y,r]of[[-104,22,4.5],[-92,34,3.4],[92,20,5],[80,34,3.6]])em(x+g*.4,y,.8,()=>cheio(`M${-r},${-r} L${r},${-r} L${r},${r} L${-r},${r}Z`,br>.4?'#fff6b0':'#ffc93a'));
    // topete
    const v=L*.4;uniao([`M-34,-74 C-44,-96 ${-40+v},-112 ${-26+v},-124 C-24,-108 -12,-98 -10,-78Z`,`M-18,-76 C-20,-108 ${-2+v},-134 ${20+v},-142 C12,-122 22,-104 16,-76Z`,`M4,-76 C8,-98 ${30+v},-112 ${48+v},-112 C38,-100 42,-88 34,-72Z`],FX.o,2);cheio('M-30,-66 L30,-66 L34,-84 L-34,-84Z',FX.o);cheio(`M8,-78 C14,-98 ${32+v},-108 ${44+v},-110 C36,-100 38,-88 32,-76Z`,FX.oS);
    olho(-58+g,-8,36,58,q,['#5a1a08','#c8431a','#ffc043']);olho(32+g,-8,42,62,q,['#5a1a08','#c8431a','#ffc043']);sobr([-60+g,34+g],-48,32,q,FX.p,8);
    bocaP(bx,50,24,q,30);if(A>.1)cheio(`M${bx-17},${49} l4,8 l5,-6Z`,'#fff');traco(`M${bx},36 L${bx},48`,2.2);
    forma(`M${bx-12},25 C${bx-8},20 ${bx+8},20 ${bx+12},25 C${bx+10},34 ${bx+3},38 ${bx},38 C${bx-3},38 ${bx-10},34 ${bx-12},25Z`,'#3a1d24',{l:1.5});cheio(elip(bx-4,26,3.4,2),'#c7a7ae')};
  if(H)em(H[0],H[1],H[2],()=>em(0,-50,0,cab));else em(q.hx+q.cx,-196+q.hy+b*1.3+q.cy,q.cab+q.inc,()=>em(-4,-62,0,cab));
  if(q.frente)em(q.hx*.6,q.hy*.5,q.inc*.7,()=>{if(q.be[3]<q.be[1])pata(q.be,-1,1);if(q.bd[3]<q.bd[1])pata(q.bd,1,1)});
  particulas(q,12,170,120,-170,i=>{cheio('M0,-20 C12,-8 13,4 8,12 C4,18 -5,18 -9,12 C-14,4 -5,-2 0,-20Z',i%2?'#ffb52e':'#ff7a2b');cheio('M1,-4 C6,3 6,8 2,12 C-3,14 -6,9 -4,5Z','#fff2a8')})}

// ------------------------------------------------------------------ tartaruga
const TT={p:'#d9975c',pS:'#a9653a',pL:'#f0bd84',c:'#ffeecb',cS:'#dfbb8f',k:'#8f4f30',kS:'#67321f',ro:'#6a4a8c',roS:'#483066',am:'#e8b04a',amS:'#b97f2b'};
function peG(x,y,l){em(x,y,0,()=>{forma('M-36,-34 C-14,-44 26,-40 32,-18 C36,-2 26,6 6,6 L-34,6 C-50,4 -50,-22 -36,-34Z',TT.p,{sombra:'M30,-44 C26,-14 0,-4 -60,-2 L-50,12 L50,12 L50,-44Z',cs:TT.pS});for(const u of[-36,-19,-1])forma(elip(u,-1,8.5,8),TT.c,{l:2.2,sombra:elip(u+3,5,10,6),cs:TT.cS})},l,1)}
function tartaruga(q){const b=q.resp,br=q.br||0,sup=f=>em(q.hx,-60+q.hy,q.inc,()=>em(0,60,0,f));
  sup(()=>{halo(40,-170,220,'#8ff5ee',br*.8);
    for(const[x,y,a,L,w,c]of[[-70,-176,-.72,70,17,LI],[-86,-130,-1.15,58,15,CI],[70,-196,.50,112,24,CI],[96,-160,.86,118,25,LI],[108,-118,1.24,92,21,CI],[104,-80,1.6,56,15,LI]])cristal(x,y+b*.5,a,L,w,c,br);
    em(12,-118+b*.5,0,()=>{forma('M-104,8 C-112,-60 -66,-106 6,-106 C78,-106 118,-60 110,8 C104,66 60,92 4,92 C-52,92 -98,66 -104,8Z',TT.ro,{sombra:'M60,-110 C76,-30 50,50 -20,100 L130,100 L130,-110Z',cs:TT.roS});traco('M-94,20 C-86,62 -48,84 4,84 C60,84 96,60 102,16',15);traco('M-94,20 C-86,62 -48,84 4,84 C60,84 96,60 102,16',10,TT.am)})});
  forma(`M60,-30 C84,-34 108,-26 122,${-8+(q.len||0)*.4} C104,-4 80,-2 58,-8Z`,TT.p,{l:2.4,sombra:'M50,-16 L130,-12 L130,4 L50,4Z',cs:TT.pS});
  const mb=(B,l,so)=>membro([[l>0?58:-54,-176+b,19],[B[0],B[1],18],[B[2],B[3],14]],TT.p,TT.pS,l,()=>{const T=[[B[2],B[3]]];void T;const a=Math.atan2(B[3]-B[1],B[2]-B[0]);uniao([elip(B[2]+Math.cos(a)*3,B[3]+Math.sin(a)*3,14,14)],TT.p,0);traco(poe('M0,-14 C9,-14 17,-8 17,0 C17,8 9,14 0,14',B[2]+Math.cos(a)*1,B[3]+Math.sin(a)*1,a*180/Math.PI),2.4);for(const d of[-.55,0,.55])cheio(elip(B[2]+Math.cos(a+d)*12.5,B[3]+Math.sin(a+d)*12.5,4,3.6),TT.c)},so);
  sup(()=>mb(q.be,-1));
  for(const[l,L]of[[1,q.pd],[-1,q.pe]]){const J=[[l*34+q.hx,-60+q.hy,34],[L[0]+l*8+l*q.hy*.3,-38+L[1]*.6+q.hy*.3,31],[L[0]+l*4,-20+L[1],20]];forma(tubo(J),TT.p,{sombra:tubo(J,l>0?.1:.5),cs:TT.pS});peG(L[0]+l*8,L[1],l>0?-1:1)}
  sup(()=>{em(0,b*.5,0,()=>forma('M-52,-200 C-74,-160 -80,-110 -68,-76 C-58,-42 -30,-32 4,-32 C40,-32 64,-44 74,-76 C84,-110 76,-160 56,-200Z',TT.p,{sombra:'M44,-204 C62,-140 60,-70 6,-28 L100,-28 L100,-204Z',cs:TT.pS,dentro(){forma('M-46,-210 C-60,-160 -62,-110 -50,-82 C-42,-56 -22,-46 0,-46 C24,-46 44,-58 50,-84 C60,-116 52,-164 42,-210Z',TT.c,{l:2.4,sombra:['M30,-210 C44,-140 36,-80 -8,-40 L70,-40 L70,-210Z','M-70,-210 L70,-210 L70,-172 C30,-156 -30,-156 -70,-174Z'],cs:TT.cS});traco('M-4,-168 C-8,-130 -6,-80 -2,-48 M-56,-134 C-24,-124 24,-124 56,-135 M-52,-90 C-24,-80 24,-80 52,-91',2.4,'#a9733f')}}));mb(q.bd,1)});
  const cab=()=>{const g=q.gx*4,A=q.abre||0,j=A*16,bx=-14+q.gx*5;
    for(const[x,y,a,L,w,c]of[[-44,-78,-.42,42,12,CI],[34,-82,.34,44,12,CI],[-6,-88,-.03,66,16,LI]])cristal(x,y,a,L,w,c,br);
    const H=`M-104,-18 C-104,-72 -62,-98 -4,-98 C58,-98 102,-68 104,-16 C118,0 122,22 112,40 C96,${68+j*.6} 50,${84+j} -6,${84+j} C-62,${84+j} -106,${68+j*.6} -118,38 C-124,20 -120,-2 -104,-18Z`;
    forma(H,TT.p,{dentro(){cheio('M140,-110 C86,-70 104,0 78,34 C50,72 -20,82 -70,110 L150,130Z',TT.pS);const D=`M-140,10 C-116,16 ${-92+g},26 ${-80+g},36 C-54,22 -34,26 ${bx},26 C24,26 44,22 ${70+g},36 C88,26 116,14 140,8 L140,140 L-140,140Z`;cheio(D,TT.c);dentro([D],()=>cheio(`M130,0 C110,44 60,${62+j} -10,${66+j} C-60,${68+j} -100,54 -140,26 L-140,140 L140,140Z`,TT.cS));
      // placas da testa
      const K=['M-34,-112 L-26,-62 L16,-60 L28,-112Z','M-40,-112 L-34,-60 L-72,-44 L-120,-70 L-90,-120Z','M34,-112 L24,-60 L62,-44 L110,-60 L90,-120Z','M-76,-38 L-124,-62 L-130,-10 L-98,-14Z','M68,-38 L114,-56 L130,-10 L94,-12Z'];for(const k of K)cheio(k,TT.k);cheio('M20,-120 C40,-90 60,-60 66,-40 L68,-30 L92,-8 L140,-8 L140,-120Z','rgba(70,25,20,.35)');cheio('M-30,-94 L-26,-76 L-6,-74 L-6,-94Z M-46,-92 L-42,-76 L-68,-64 L-82,-76Z','#b06a42')}});
    corado([[-90+g,34,15,10],[84+g,34,17,11]]);
    pincel(bx-9,16,bx-6,19,bx-5,23,3.4);pincel(bx+9,16,bx+6,19,bx+5,23,3.4);
    olho(-60+g,-4,38,54,q,['#0a3b42','#12868c','#7ff0dc']);olho(36+g,-4,44,58,q,['#0a3b42','#12868c','#7ff0dc']);sobr([-62+g,38+g],-40,34,q,TT.kS,5);bocaP(bx,40,40,q,40)};
  em(q.hx,-60+q.hy,q.inc,()=>{em(q.cx,-130+b*1.4+q.cy,q.cab,()=>em(0,-62,0,cab));if(q.frente)em(0,60,0,()=>{for(const[B,l]of[[q.be,-1],[q.bd,1]])if(B[3]<B[1])mb(B,l,1)})});
  particulas(q,12,180,130,-180,i=>{const c=i%2?CI:LI;forma('M0,-18 L10,-4 L5,16 L-5,16 L-10,-4Z',c[0],{l:1.8,luz:'M0,-18 L-10,-4 L-5,16 L-1,-2Z',cl:c[2]})})}

// ------------------------------------------------------------------ asas
function asa(B,l,b,o,cores,tipo){const[x,y]=[B[2],B[3]],ox=o[0]*l+(l>0?4:0),oy=o[1]+b,L=Math.hypot(x-ox,y-oy)||1,a=Math.atan2(y-oy,x-ox);em(ox,oy,a,()=>{const s=l>0?1:-1;
  if(tipo=='P'){const F=`M-14,${-20} C${L*.4},-30 ${L*.85},-24 ${L+10},0 C${L*.85},20 ${L*.4},26 -14,20Z`;forma(F,cores[0],{dentro(){const g=ctx().createLinearGradient(0,0,L+10,0);g.addColorStop(.0,cores[0]);g.addColorStop(.35,cores[0]);g.addColorStop(.36,cores[2]);g.addColorStop(.68,cores[2]);g.addColorStop(.69,cores[3]);g.addColorStop(.88,cores[3]);g.addColorStop(.89,cores[4]);cheio(F,g);ctx().globalAlpha=.28;cheio(`M14,${s*26} C${L*.4},${s*5} ${L*.8},${s*4} ${L+20},${-s*2} L${L+20},${s*40} L14,${s*40}Z`,'#0b1140');ctx().globalAlpha=1}})}
  else{const F=`M-14,${-22} C${L*.4},-34 ${L*.8},-30 ${L+12},-20 C${L+6},-14 ${L+4},-12 ${L+2},-9 C${L+12},-6 ${L+16},-2 ${L+18},2 C${L+8},5 ${L+2},6 ${L-4},7 C${L},14 ${L},18 ${L},24 C${L*.6},32 ${L*.3},30 -14,20Z`;forma(F,cores[0],{dentro(){cheio(`M${L*.72},-40 L${L*.66},-24 L${L*.78},-14 L${L*.68},-2 L${L*.76},10 L${L*.62},34 L${L+40},40 L${L+40},-40Z`,cores[2]);ctx().globalAlpha=.8;cheio(`M14,${s*30} C${L*.4},${s*9} ${L*.8},${s*5} ${L+20},${s} L${L+20},${s*40} L14,${s*40}Z`,cores[1]);ctx().globalAlpha=1}});traco(`M${L*.55},-6 C${L*.7},-4 ${L*.8},-6 ${L-2},-8 M${L*.5},9 C${L*.65},11 ${L*.75},9 ${L-6},7`,1.9)}})
  ;if(l>0)em(ox,oy,a,()=>cheio(elip(-9,0,17,23),cores[0]))}
const pePato=(x,y,l,o,oS)=>em(x,y,0,()=>{forma('M-10,-26 L8,-26 L12,-12 C24,-8 26,4 16,6 L6,4 L-4,8 L-16,5 L-30,7 C-42,4 -38,-8 -26,-11 L-12,-15Z',o,{sombra:'M30,-30 C20,-4 -10,-1 -50,0 L-40,14 L40,14Z',cs:oS})},l,1);

// ------------------------------------------------------------------ pinguim
const PP={n:'#2b3f8f',nS:'#1a2560',nL:'#5a78cf',c:'#fff8ec',cS:'#cdcbe6',o:'#ffa63a',oS:'#d9731f'};
function bico(x,y,q,w,h,c,cs){const A=q.abre||0,d=h*(.25+1.1*A);if(A>.08){forma(`M${x-w*.62},${y+2} C${x-w*.5},${y+d+h*.7} ${x+w*.5},${y+d+h*.7} ${x+w*.62},${y+2}Z`,c,{l:2.4,dentro(){cheio(`M${x-w*.5},${y} C${x-w*.38},${y+d+h*.36} ${x+w*.38},${y+d+h*.36} ${x+w*.5},${y}Z`,'#8a1f2d');cheio(elip(x,y+d+h*.2,w*.26,h*.3),'#f5747c')}})}
  forma(`M${x-w},${y+h*.18} C${x-w*.7},${y-h*.35} ${x-w*.3},${y-h*.85} ${x},${y-h*.85} C${x+w*.3},${y-h*.85} ${x+w*.7},${y-h*.35} ${x+w},${y+h*.16} C${x+w*.6},${y+h*.62} ${x-w*.6},${y+h*.64} ${x-w},${y+h*.18}Z`,c,{l:2.4,sombra:`M${x-w*1.2},${y+h*.2} C${x-w*.4},${y+h*.34} ${x+w*.3},${y+h*.3} ${x+w*.5},${y-h} L${x+w*1.4},${y-h} L${x+w*1.4},${y+h} L${x-w*1.2},${y+h}Z`,cs});cheio(elip(x-w*.3,y-h*.36,w*.16,h*.12,-.4),'#fff0c8')}
function pinguim(q){const b=q.resp,br=q.br||0,sup=f=>em(q.hx,-50+q.hy,q.inc,()=>em(0,50,0,f)),AS=[PP.n,PP.nS,'#2f86c4','#4fd6cf','#cdb2f7'];
  forma(`M52,-46 C78,-50 96,-40 106,${-26+(q.len||0)*.4} C90,-18 68,-16 48,-22Z`,PP.n,{sombra:'M40,-30 L110,-26 L110,-8 L40,-8Z',cs:PP.nS});
  pePato(q.pd[0]+4,q.pd[1],-1,PP.o,PP.oS);pePato(q.pe[0]-2,q.pe[1],1,PP.o,PP.oS);
  sup(()=>{asa(q.be,-1,b,[54,-168],AS,'P');
    em(0,b*.5,0,()=>forma('M-62,-196 C-84,-150 -90,-96 -76,-58 C-64,-24 -34,-12 4,-12 C42,-12 70,-24 82,-58 C96,-96 88,-150 66,-196Z',PP.n,{sombra:'M50,-200 C76,-130 70,-50 10,-6 L110,-6 L110,-200Z',cs:PP.nS,dentro(){forma('M-52,-206 C-70,-150 -74,-98 -62,-62 C-52,-34 -28,-24 0,-24 C28,-24 50,-36 60,-64 C70,-98 64,-150 50,-206Z',PP.c,{l:2,sombra:['M34,-206 C54,-130 44,-60 -8,-18 L90,-18 L90,-206Z','M-80,-206 L80,-206 L80,-170 C30,-152 -30,-152 -80,-172Z'],cs:PP.cS});
      em(-8,-96,.1,()=>{let s='';for(let i=0;i<6;i++){const a=i*Math.PI/3,c=Math.cos(a),n=Math.sin(a),f=(r,d)=>`${(c*r-n*d).toFixed(1)},${(n*r+c*d).toFixed(1)}`;s+=`M0,0 L${f(30,0)} M${f(16,0)} L${f(24,8)} M${f(16,0)} L${f(24,-8)} `}if(br>.05)halo(0,0,60,'#8fe9ff',br);traco(s,5.5,br>.4?'#7ff0ff':'#5bbdf0')})}}));
    asa(q.bd,1,b,[58,-168],AS,'P')});
  const cab=()=>{const g=q.gx*4,bx=-14+q.gx*5;halo(-4,-110,120,'#a8ecff',br);
    for(const[x,y,a,L,w]of[[-58,-70,-.62,44,12],[50,-72,.58,46,12],[-32,-84,-.30,62,14],[26,-86,.28,64,14],[-4,-90,0,90,18]])cristal(x,y,a,L,w,GE,br);
    forma('M-106,2 C-110,-62 -62,-96 -2,-96 C60,-96 108,-62 106,4 C106,58 60,84 0,84 C-62,84 -104,58 -106,2Z',PP.n,{sombra:'M60,-100 C92,-50 92,30 30,90 L130,90 L130,-100Z',cs:PP.nS,luz:'M-88,-34 C-78,-66 -48,-84 -16,-86 C-44,-74 -66,-56 -76,-28Z',cl:PP.nL,dentro(){forma(`M${-14+g*.6},-34 C-34,-66 -84,-62 -94,-20 C-102,26 -70,74 -8,74 C54,74 86,30 80,-16 C74,-60 14,-68 ${-14+g*.6},-34Z`,PP.c,{l:2,sombra:'M70,-60 C74,10 44,56 -40,66 L-20,90 L110,90 L110,-60Z',cs:PP.cS})}});
    corado([[-76+g,28,14,10],[56+g,28,16,10]],'#ffa0ad');
    olho(-54+g,-6,38,54,q,['#141f5c','#2f5fc4','#8fdcff']);olho(30+g,-6,43,57,q,['#141f5c','#2f5fc4','#8fdcff']);sobr([-56+g,32+g],-46,28,q,'#8fd8f5',6);bico(bx,28,q,24,17,PP.o,PP.oS)};
  em(q.hx,-50+q.hy,q.inc,()=>{em(q.cx,-136+b*1.4+q.cy,q.cab,()=>em(0,-62,0,cab));if(q.frente)em(0,50,0,()=>dentro(['M-300,-600 L300,-600 L300,-178 L-300,-178Z'],()=>{for(const[B,l]of[[q.be,-1],[q.bd,1]])if(B[3]<-140)asa(B,l,b,[l<0?54:58,-168],AS,'P')}))});
  particulas(q,14,180,140,-180,()=>{let s='';for(let i=0;i<3;i++){const a=i*Math.PI/3;s+=`M${-13*Math.cos(a)},${-13*Math.sin(a)} L${13*Math.cos(a)},${13*Math.sin(a)} `}traco(s,6,'#4fa8dc');traco(s,3.2,'#fff')})}

// ------------------------------------------------------------------ pato
const DD={a:'#ffd83d',aS:'#eda526',aL:'#fff09a',o:'#ff9433',oS:'#d9621f',n:'#8c86e0',nS:'#5b52ad',nL:'#c3c2ff',c:'#fff4cd',cS:'#eccb83'};
const RAIO='M6,-34 L-16,4 L-2,3 L-9,34 L17,-8 L2,-6 L14,-32Z';
function pato(q){const b=q.resp,br=q.br||0,L=q.len||0,sup=f=>em(q.hx,-50+q.hy,q.inc,()=>em(0,50,0,f)),AS=[DD.a,DD.aS,'#fffbe6'];
  forma(`M52,-74 C76,-84 92,-100 ${100+L*.3},-112 C104,-98 102,-90 98,-84 C106,-84 112,-84 118,-82 C108,-62 86,-46 54,-44Z`,DD.a,{sombra:'M50,-58 C80,-62 100,-76 120,-84 L120,-40 L50,-40Z',cs:DD.aS});
  pePato(q.pd[0]+0,q.pd[1],-1,DD.o,DD.oS);pePato(q.pe[0]+4,q.pe[1],1,DD.o,DD.oS);
  sup(()=>{asa(q.be,-1,b,[52,-146],AS,'D');
    em(0,b*.5,0,()=>forma('M-52,-180 C-78,-140 -84,-92 -70,-58 C-58,-28 -30,-18 2,-18 C38,-18 64,-28 76,-58 C88,-92 80,-140 56,-180Z',DD.a,{sombra:'M44,-184 C68,-120 62,-50 8,-12 L100,-12 L100,-184Z',cs:DD.aS,dentro(){cheio(elip(-10,-84,46,52),DD.c);dentro([elip(-10,-84,46,52)],()=>cheio('M24,-150 C38,-90 20,-50 -30,-30 L60,-20 L60,-150Z',DD.cS));cheio('M-80,-190 L80,-190 L80,-158 C30,-142 -30,-142 -80,-160Z',DD.aS)}}));
    asa(q.bd,1,b,[58,-146],AS,'D')});
  const cab=()=>{const g=q.gx*4,bx=-18+q.gx*6;halo(0,-90,190,'#fff27a',br);
    forma('M-102,6 C-106,-54 -62,-88 -2,-88 C60,-88 104,-54 102,8 C100,56 58,80 0,80 C-60,80 -100,56 -102,6Z',DD.a,{sombra:'M56,-100 C88,-50 86,30 20,84 L130,90 L130,-100Z',cs:DD.aS});
    corado([[-78+g,28,15,10],[62+g,28,17,11]],'#ff9a5c');
    olho(-58+g,2,38,54,q,['#2c1560','#6b3fc0','#c9a5ff']);olho(28+g,2,43,57,q,['#2c1560','#6b3fc0','#c9a5ff']);
    // nuvem de tempestade
    const v=L*.35,N=[[-88,-52,27],[-66,-82,33],[-30,-104,38],[14,-110,40],[54,-94,36],[84,-62,30],[96,-34,20],[-50,-61,24],[-12,-69,26],[28,-70,26],[62,-57,24]].map(([x,y,r],i)=>[x+v*(y<-80?1:.4),y+(q.nu||0)*(y<-80?1:.5),r+(br>.05?2*Math.sin(q.t*9+i):0)]);
    const E=N.map(([x,y,r])=>elip(x,y,r,r));uniao(E,DD.n,2.4);dentro(E,()=>{cheio('M-140,-52 C-90,-30 -60,-52 -30,-40 C0,-26 30,-46 60,-30 C90,-20 110,-60 130,-60 L130,20 L-140,20Z',DD.nS);cheio('M70,-140 C80,-100 74,-70 90,-40 L130,-20 L130,-140Z',DD.nS);for(const[x,y,r]of[N[1],N[2],N[3]])cheio(elip(x-r*.22,y-r*.25,r*.62,r*.55),DD.nL);for(const[x,y,r]of[N[1],N[2],N[3]])cheio(elip(x+r*.05,y+r*.02,r*.62,r*.55),DD.n)});
    traco(poe('M-22,14 C-26,-2 -14,-18 4,-18',-62,-66,0)+'',0.01);for(const[x,y,a,k]of[[-48,-84,0,1],[-6,-92,.2,1.1],[40,-86,.5,1],[-24,-54,.1,.8],[46,-52,.5,.8]])em(x,y,a,()=>traco('M-14,12 C-20,-4 -8,-18 8,-14',2.2/k,'#453a8f'),k);
    const p=1+.14*br*Math.sin(q.t*22);em(48+v,-164+(q.nu||0)*1.6,.22,()=>forma(RAIO,br>.3?'#fffbd0':'#ffe23f',{l:2.4,sombra:'M10,-40 L2,-6 L-9,36 L30,0 L30,-40Z',cs:br>.3?'#ffe95e':'#f5a92a'}),1.05*p);em(-30+v,-164+(q.nu||0)*1.3,-.2,()=>forma(RAIO,br>.3?'#fffbd0':'#ffe23f',{l:3,sombra:'M10,-40 L2,-6 L-9,36 L30,0 L30,-40Z',cs:br>.3?'#ffe95e':'#f5a92a'}),.62*p);
    sobr([-58+g,30+g],-36,28,q,'#3b2f86',4.5);bico(bx,28,q,36,17,DD.o,DD.oS);cheio(elip(bx-7,19,2.2,2.6),'#8a3a12');cheio(elip(bx+7,19,2.2,2.6),'#8a3a12')};
  em(q.hx,-50+q.hy,q.inc,()=>{em(q.cx,-118+b*1.4+q.cy,q.cab,()=>em(0,-62,0,cab));if(q.frente)em(0,50,0,()=>dentro(['M-300,-600 L300,-600 L300,-160 L-300,-160Z'],()=>{for(const[B,l]of[[q.be,-1],[q.bd,1]])if(B[3]<-130)asa(B,l,b,[l<0?52:58,-146],AS,'D')}))});
  particulas(q,12,180,140,-190,()=>forma(RAIO,'#fff06a',{l:2.4}))}
// ------------------------------------------------------------------ Mestre Pipoca, guardião do ginásio da floresta
const KK={a:'#fff6e4',aS:'#efcfc0',aL:'#ffffff',f:'#7ed35c',fS:'#3f9e4a',o:'#ffb03a',oS:'#e07a24',r:'#ff7f9e',rS:'#d44f78'};
const FOFO=(cx,cy,rx,ry,n,b)=>{const L=[];for(let i=0;i<n;i++){const a=i/n*6.283;L.push(elip(cx+rx*Math.cos(a),cy+ry*Math.sin(a),b,b))}L.push(elip(cx,cy,rx+b*.35,ry+b*.35));return L};
function pipoca(q){const b=q.resp,br=q.br||0,L=q.len||0,sup=f=>em(q.hx,-50+q.hy,q.inc,()=>em(0,50,0,f)),AS=[KK.a,KK.aS,KK.r];halo(0,-190,260,'#fff2a0',br*.9);
  // cauda de folhas
  sup(()=>{for(const[a,k]of[[.5,1],[.95,1.1],[1.4,.95]])em(60,-86,a+L*.006,()=>{forma('M-16,0 C-34,-60 -18,-108 0,-132 C18,-108 34,-60 16,0Z',KK.f,{sombra:'M2,-140 L2,10 L50,10 L50,-140Z',cs:KK.fS});traco('M0,-4 L0,-104',2.2,KK.fS)},k)});
  pePato(q.pd[0],q.pd[1],-1,KK.o,KK.oS);pePato(q.pe[0]+4,q.pe[1],1,KK.o,KK.oS);
  sup(()=>{asa(q.be,-1,b,[-0+70,-176],AS,'D');em(0,b*.6,0,()=>{const F=FOFO(2,-168,92,122,17,31);uniao(F,KK.a,2.6);dentro(F,()=>{cheio('M70,-340 C120,-220 110,-90 -20,-18 L180,0 L180,-340Z',KK.aS);for(const[x,y,z]of[[-58,-92,16],[-16,-66,18],[30,-74,17],[-46,-132,13],[6,-116,15],[52,-122,14]])traco(`M${x-z},${y-4} C${x-z*.6},${y+z*.7} ${x+z*.6},${y+z*.7} ${x+z},${y-4}`,2.6,'#e6b9ab')})})});
  const g=q.gx*4,bx=-14+q.gx*6;
  em(q.hx+q.cx,-196+q.hy+b*1.4+q.cy,q.cab+q.inc,()=>{
    // topete de folhas e milho estourado
    for(const[x,a,k]of[[-34,-.55,.62],[34,.5,.62],[0,-.02,.86]])em(x,-86,a+L*.008,()=>{forma('M-18,8 C-38,-44 -20,-92 0,-116 C20,-92 38,-44 18,8Z',KK.f,{sombra:'M2,-120 L2,12 L50,12 L50,-120Z',cs:KK.fS,luz:'M-14,-10 C-24,-46 -14,-76 -4,-94 C-10,-60 -8,-30 -6,-4Z',cl:'#c0f09a'});traco('M0,2 L0,-88',2.2,KK.fS)},k);
    const P=[[-46,-80,21],[-20,-94,24],[14,-96,25],[44,-82,21],[0,-78,24]].map(([x,y,r])=>elip(x,y,r,r));uniao(P,'#fffdf4',2.4);dentro(P,()=>{cheio('M20,-130 C40,-100 50,-80 70,-60 L90,-140Z','#ffe3a6');for(const[x,y]of[[-34,-86],[-4,-100],[28,-90]])traco(`M${x-8},${y+4} C${x-6},${y-8} ${x+6},${y-8} ${x+7},${y+2}`,2.2,'#f0b95a')});
    // máscara do rosto, bochechas e olhos
    cheio('M-74,-8 C-84,-54 -44,-72 -8,-50 C30,-74 78,-54 70,-6 C66,40 30,52 -4,50 C-40,52 -70,36 -74,-8Z','#fffdf6');corado([[-66+g,26,17,12],[60+g,26,18,12]]);
    olho(-42+g,-8,38,52,q,['#20482a','#3f9e4a','#c8f08a']);olho(32+g,-8,43,55,q,['#20482a','#3f9e4a','#c8f08a']);
    // sobrancelhas fofas de vovô
    const s=q.sob||0;for(const[x,l]of[[-44+g,-1],[34+g,1]])em(x,-50-s*8,l*-.12+(q.zanga||0)*l*.1,()=>uniao([elip(-14,2,11,8),elip(0,-2,13,9),elip(14,2,11,8)],'#fff',2.1));
    bico(bx,18,q,30,17,KK.o,KK.oS);
    // bigode de penas
    for(const l of[-1,1])em(bx+l*9,38+(q.abre||0)*3,l*.10+(q.abre||0)*l*.12,()=>forma(`M0,-6 C${l*18},-16 ${l*44},-8 ${l*56},-22 C${l*58},4 ${l*30},18 0,8Z`,'#fff',{l:2.4,sombra:`M0,4 C${l*26},8 ${l*44},0 ${l*62},-18 L${l*60},24 L0,20Z`,cs:KK.aS}))});
  // medalha do som
  sup(()=>em(-6,-78+b,L*.004,()=>{forma('M-40,-26 C-20,-8 20,-8 40,-26 L34,-34 C16,-20 -16,-20 -34,-34Z',KK.r,{l:2.4});const E='M0,-20 L6,-7 L20,-6 L9,4 L13,19 L0,11 L-13,19 L-9,4 L-20,-6 L-6,-7Z';em(0,8,0,()=>forma(E,br>.3?'#fff8b8':'#ffd23f',{l:2.4,sombra:'M4,-24 L4,24 L26,24 L26,-24Z',cs:'#eda526'}),1.1)}));
  sup(()=>asa(q.bd,1,b,[78,-176],AS,'D'));
  particulas(q,14,200,150,-220,i=>i%2?forma('M0,-15 C16,-10 12,10 0,17 C-12,10 -16,-10 0,-15Z',KK.f,{l:2}):cheio(estrela,'#fff6b0'))}
export const BICHO={K:pipoca,R:raposa,G:tartaruga,P:pinguim,D:pato};
export const bicho=(k,c,q)=>{usa(c);BICHO[k]({...RB[k],...q})};
export {olho,sobr,corado,bocaP,halo};
