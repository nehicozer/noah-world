// Capa: a primeira tela. Praia própria (não é o mundo da aventura), logo desenhada letra por letra e lugares calculados pelo tamanho da tela
import {usa,em,traco,cheio,forma,elip,TR} from './base.js';import {OBJ} from './itens.js';
const tela=(w,h)=>{const c=document.createElement('canvas');c.width=Math.ceil(w);c.height=Math.ceil(h);return[c,c.getContext('2d')]};
const LW=1000,LH=640,ALT=510; // logo em pontos próprios; altura do Noah no mundo
// onde fica cada coisa: logo em cima, turma no meio, botão embaixo. Nada encosta em nada
export function lugares(W,H,topo=0){const d=W/H>1.1;let lh,lw,ly,ch,pe,dx,bd,bx,by;
 if(d){lh=Math.min(.44*H,.50*W*LH/LW);lw=lh*LW/LH;ly=.025*H;ch=.43*H;pe=.90*H;bd=Math.max(66,Math.min(.20*H,170));bx=W/2;by=pe-bd*.62;dx=bd*.5+ch*.36+Math.max(12,.03*H)}
 else{lw=Math.min(.92*W,.36*H*LW/LH);lh=lw*LH/LW;ly=topo+.03*H;bd=Math.min(.155*H,.30*W,150);const f=.055*H+bd*.12,sobra=H-(ly+lh)-bd-f-.04*H;ch=Math.min(sobra*.88,.74*W,.40*H);pe=H-bd-f-.04*H;bx=W/2;by=H-f-bd/2;dx=Math.min(ch*.42,W*.225)}
 return{d,logo:[W/2-lw/2,ly,lw,lh],s:ch/ALT/.72*.72,pe,dx,bot:[bx,by,bd],hz:d?.54*H:.50*H}}
export class Capa{
 constructor(M){this.M=M;this.logo=null}
 monta(W,H,D,topo){this.W=W;this.H=H;this.D=D;this.L=lugares(W,H,topo);this.fundo=null;this.logo=null}
 // ------------------------------------------------ cenário parado, guardado em imagem
 areia(x){const{W,H,L}=this,k=Math.abs(x-W/2)/(W/2);return L.hz+H*(L.d?.135:.115)-H*.06*k*k}
 pinta(){const{W,H,D,L,M}=this,[t0,c0]=tela(W*D,H*D),[t1,c1]=tela(W*D,H*D);c0.scale(D,D);c1.scale(D,D);let c=c0;const hz=L.hz,U=H/760,p=(n,x,y,e,a=[],vira)=>{c.save();c.translate(x,y);if(vira)c.scale(-1,1);M.peca(c,n,0,0,e*U,a);c.restore()};
  // mar em faixas, mais claro perto da areia
  let g=c.createLinearGradient(0,hz,0,hz+H*.14);g.addColorStop(0,'#2f92dd');g.addColorStop(.45,'#45b8ea');g.addColorStop(1,'#8be6ee');c.fillStyle=g;c.fillRect(0,hz,W,H*.2);c.fillStyle='rgba(255,255,255,.55)';c.fillRect(0,hz,W,2*U);
  // ilhinhas no horizonte: o mundo é um mar de ilhas
  const ilha=(x,y,l,f)=>{c.save();c.translate(x,y);usa(c);cheio(elip(0,5*U,l*1.12,7*U),'rgba(255,255,255,.6)');forma(`M${-l},${3*U} C${-l*.9},${-9*U} ${l*.9},${-9*U} ${l},${3*U} C${l*.6},${8*U} ${-l*.6},${8*U} ${-l},${3*U}Z`,'#f6dc9c',{l:2*U});forma(`M${-l*.84},${-2*U} C${-l*.7},${-24*U} ${-l*.2},${-20*U} 0,${-26*U} C${l*.3},${-22*U} ${l*.7},${-24*U} ${l*.84},${-2*U} C${l*.4},${3*U} ${-l*.4},${3*U} ${-l*.84},${-2*U}Z`,'#7fd36c',{l:2*U,sombra:`M${l*.2},${-40*U} L${l*.1},${9*U} L${l},${9*U} L${l},${-40*U}Z`,cs:'#55b45c'});c.restore();f()};
  const ix=L.d?[.5,.768]:[.5,.80],e=L.d?.66:.52;ilha(W*ix[1],hz+8*U,98*U*e,()=>{p('casa',W*ix[1]-62*U*e,hz-8*U,.20*e);p('ginasio',W*ix[1]+4*U*e,hz-10*U,.27*e);p('casa',W*ix[1]+66*U*e,hz-6*U,.18*e,['#ffb52e','#d9831f'])});
  ilha(W*ix[0],hz+4*U,27*U,()=>{p('coqueiro',W*ix[0]-7*U,hz-6*U,.092);p('coqueiro',W*ix[0]+9*U,hz-5*U,.07,[],1)});
  // areia: uma baía larga
  const q=(dy)=>{const s=new Path2D();s.moveTo(-9,this.areia(-9)+dy);for(let x=0;x<=W+20;x+=12)s.lineTo(x,this.areia(x)+dy+5*U*Math.sin(x/W*9));s.lineTo(W+20,H+9);s.lineTo(-9,H+9);s.closePath();return s};
  cheioC(c,q(0),'#d8b06c');g=c.createLinearGradient(0,hz+H*.08,0,H);g.addColorStop(0,'#f8dfa2');g.addColorStop(1,'#ffefc4');cheioC(c,q(9*U),g);
  // ondinhas na areia
  c.strokeStyle='rgba(216,176,108,.55)';c.lineCap='round';c.lineWidth=3*U;for(let i=0;i<15;i++){const x=(i*.618%1)*W,y=hz+H*.17+((i*.383)%1)*H*.30,l=(16+i%4*9)*U;c.beginPath();c.moveTo(x-l,y);c.quadraticCurveTo(x,y-5*U,x+l,y);c.stroke()}
  c=c1;
  // cantos verdes, onde nascem os coqueiros
  const grama=(lado)=>{const X=x=>lado>0?W-x:x,w=(L.d?.255*W:.34*W),y0=this.areia(X(0))+20*U,b=L.d?.165*H:.10*H,s=new Path2D();s.moveTo(X(-20),y0-12*U);s.bezierCurveTo(X(w*.45),y0-16*U,X(w*1.02),y0+b*.28,X(w),y0+b*.55);s.bezierCurveTo(X(w*.9),y0+b*.95,X(w*.35),y0+b*.86,X(-20),y0+b*1.12);s.closePath();c.save();c.translate(0,7*U);cheioC(c,s,'#d8b06c');c.restore();const z=c.createLinearGradient(0,y0-16*U,0,y0+b);z.addColorStop(0,'#6fcb69');z.addColorStop(1,'#a8e37a');cheioC(c,s,z);c.strokeStyle='#3f9150';c.lineWidth=2.4*U;c.stroke(s);return[X,w,y0,b]};
  {const[X,w,y,b]=grama(-1);if(L.d)p('arvorinha',X(w*.08),y+8*U,.82);p('moita',X(w*.02),y+b*.40,L.d?.86:.6);p('coqueiro',X(L.d?w*.46:w*.10),y+b*.42,L.d?.80:.72);p('moita',X(w*.74),y+b*.50,L.d?.38:.28)}
  {const[X,w,y,b]=grama(1);if(L.d)p('arvorinha',X(w*.02),y+4*U,.9);p('coqueiro',X(L.d?w*.20:w*.08),y+b*.30,L.d?.86:.78,[],1);if(L.d)p('casa',X(w*.52),y+b*.50,.74);p('moita',X(w*.05),y+b*.72,L.d?.72:.5)}
  // enfeites na areia, longe da turma
  usa(c);const pe=L.pe,o=(x,y,e,f)=>em(W*x,y,0,f,e*U,e*U);const B=(k,x,y,e)=>{c.fillStyle='rgba(170,120,60,.28)';c.beginPath();c.ellipse(W*x,y+58*e*U,52*e*U,10*e*U,0,0,7);c.fill();em(W*x,y,0,()=>OBJ[k](),e*U,e*U)};
  const concha=(x,y,e,a)=>em(W*x,y,a,()=>forma('M-16,8 C-22,-10 -8,-20 0,-20 C8,-20 22,-10 16,8 L6,14 L-6,14Z','#ffb3c7',{l:2,dentro(){traco('M0,14 L0,-18 M0,14 L-11,-12 M0,14 L11,-12',2,'#d9708f')}}),e*U,e*U);
  const estr=(x,y,e,a)=>em(W*x,y,a,()=>forma('M0,-22 L6,-7 L22,-6 L10,4 L14,20 L0,11 L-14,20 L-10,4 L-22,-6 L-6,-7Z','#ff8a5c',{l:2}),e*U,e*U);
  if(L.d){const m=Math.min(.10*W,L.bot[0]-L.dx-.36*.43*H-90*U);castelo(c,Math.max(70*U,m),pe+.045*H,.80*U);const Z=1-Math.max(70*U,m)/W;B('bola',Z,pe-.01*H,.62);concha(.5+(L.dx+.02*W)/W*.45,pe+.062*H,.8,-.3);estr(.5-(L.dx+.02*W)/W*.5,pe+.066*H,.8,.3);concha(Math.min(.97,Z+.05),pe+.065*H,.6,.5)}
  else{const yb=L.bot[1];castelo(c,W*.155,yb+.045*H,.62*U);B('bola',.86,yb+.005*H,.5);concha(.73,yb+.065*H,.75,-.3);estr(.27,yb+.088*H,.65,.3)}
  this.fundo=t0;this.frente=t1}
 desenha(c,t){const{W,H,D,L,M}=this;if(!this.fundo||this.res!=M.res){this.res=M.res;this.pinta()}const hz=L.hz,U=H/760;
  let g=c.createLinearGradient(0,0,0,hz);g.addColorStop(0,'#3f9bf5');g.addColorStop(.5,'#85d2ff');g.addColorStop(.86,'#dff5ff');g.addColorStop(1,'#fff0ec');c.fillStyle=g;c.fillRect(0,0,W,hz+2);
  // raios de luz saindo de trás da logo
  const X=W/2,Y=L.logo[1]+L.logo[3]*.55,R=Math.hypot(W,H);c.save();c.beginPath();c.rect(0,0,W,hz);c.clip();g=c.createRadialGradient(X,Y,0,X,Y,L.logo[2]*.95);g.addColorStop(0,'rgba(255,252,220,.95)');g.addColorStop(.5,'rgba(255,252,225,.45)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(0,0,W,hz);c.translate(X,Y);c.rotate(t*.02);g=c.createRadialGradient(0,0,0,0,0,R*.7);g.addColorStop(0,'rgba(255,255,255,.42)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;for(let i=0;i<14;i++){c.rotate(Math.PI/7);c.beginPath();c.moveTo(0,0);c.lineTo(R,-R*.085);c.lineTo(R,R*.085);c.fill()}c.restore();
  // nuvens: umas altas, passando, e um banco delas no horizonte
  const nx=W+500*U;for(const[i,y,e,v]of[[0,.05,.9,5],[2,.20,.7,8],[1,.10,.8,4],[3,.27,.6,7]]){const x=((nx*(.12+i*.27)+t*v)%nx)-440*U*e;c.drawImage(M.g.nuv[i],x,H*y,420*U*e,190*U*e)}
  for(let i=-1;i<W/(300*U)+1;i++){const e=.95+.3*((i*7+14)%3)/2;c.drawImage(M.g.nuv[((i%4)+4)%4],i*300*U+18*Math.sin(t*.12+i),hz-122*U*e,420*U*e,190*U*e)}
  c.drawImage(this.fundo,0,0,W,H);
  // brilhos do mar e espuma que vai e vem
  c.fillStyle='rgba(255,255,255,.75)';for(let i=0;i<22;i++){const x=((i*.618)%1)*W,k=(i*.37)%1,y=hz+(8+k*62)*U,a=.5+.5*Math.sin(t*1.6+i*2.1);if(y<this.areia(x)-12*U){c.globalAlpha=a*.8;const l=(9+k*16)*U;c.beginPath();c.roundRect(x-l,y,l*2,2.6*U,2*U);c.fill()}}c.globalAlpha=1;
  const m=Math.sin(t*.9)*4*U;for(const[dy,l,cor]of[[-3*U,9*U,'#ffffff'],[-15*U+m*.6,3*U,'rgba(255,255,255,.65)']]){c.strokeStyle=cor;c.lineWidth=l;c.lineJoin='round';c.beginPath();for(let x=-12;x<=W+12;x+=12){const y=this.areia(x)+m+dy+5*U*Math.sin(x/W*9)+2*U*Math.sin(x*.05/U+t);x<0?c.moveTo(x,y):c.lineTo(x,y)}c.stroke()}c.drawImage(this.frente,0,0,W,H)}
 // ------------------------------------------------ logo
 fazLogo(){const{D,L}=this,e=L.logo[2]/LW*D,[t,c]=tela(LW*e,LH*e);const F="800 ";const linha=(txt,cx,y,tam,arco,gir,avanco)=>{c.font=F+tam+'px Baloo';const w=[...txt].map(z=>z=='*'?tam*.70:c.measureText(z).width*avanco);let x=cx-w.reduce((a,b)=>a+b)/2;return[...txt].map((z,i)=>{const X=x+w[i]/2,k=(X-cx)/(LW/2);x+=w[i];return{z,x:X,y:y+arco*k*k+(i%2?-1:1)*tam*.018,a:gir*k+(i%2?.025:-.025),tam}})};
  const N=linha('NOAH',500,322,318,70,.20,1.0),O=linha('W*RLD',500,560,232,34,.12,1.02),T=[...N,...O];
  const cada=(x,f)=>{for(const l of T){x.save();x.translate(l.x,l.y);x.rotate(l.a);x.font=F+l.tam+'px Baloo';x.textAlign='center';x.lineJoin='round';f(l,x);x.restore()}};const bola=(l,x,r)=>{x.beginPath();x.arc(0,-l.tam*.315,l.tam*.335+r,0,7);x.fill()};
  c.scale(e,e);
  // contornos juntos: roxo escuro com altura, branco e roxo fino
  const cont=(cor,g,dy)=>cada(c,(l,x)=>{x.translate(0,dy);x.strokeStyle=x.fillStyle=cor;if(l.z=='*')return bola(l,x,g);x.lineWidth=g*2;x.strokeText(l.z,0,0);x.fillText(l.z,0,0)});
  for(let i=5;i>=0;i--)cont('#3c1f45',39,i*4.4);cont('#ffffff',30,0);for(let i=4;i>=0;i--)cont('#5b2a63',15,i*3.5);
  cada(c,(l,x)=>{if('OADR'.includes(l.z)){x.fillStyle='#5b2a63';x.fill(elip(0,-l.tam*(l.z=='A'?.26:l.z=='R'?.42:.315),l.tam*.10,l.tam*(l.z=='O'||l.z=='D'?.17:.07)))}});
  // letras com degradê, brilho em cima e sombra embaixo
  const COR=[['#fff27a','#ffc526','#ff8a1f'],['#c9f8ff','#4cc3ff','#2a78ea']];T.forEach((l,i)=>{const[tl,x]=tela(420*e,420*e);x.scale(e,e);x.translate(210,330);x.font=F+l.tam+'px Baloo';x.textAlign='center';const k=l.tam,q=COR[i<4?0:1],g=x.createLinearGradient(0,-k*.64,0,0);g.addColorStop(0,q[0]);g.addColorStop(.5,q[1]);g.addColorStop(1,q[2]);
   if(l.z!='*'){x.fillStyle=g;x.fillText(l.z,0,0);x.globalCompositeOperation='source-atop';x.fillStyle='rgba(255,255,255,.30)';x.beginPath();x.moveTo(-210,-k*.9);x.lineTo(210,-k*.9);x.lineTo(210,-k*.38);x.bezierCurveTo(70,-k*.30,-70,-k*.46,-210,-k*.34);x.fill();const fio=(dy,cor)=>{const[f,z]=tela(420*e,420*e);z.scale(e,e);z.translate(210,330);z.font=x.font;z.textAlign='center';z.fillStyle=cor;z.fillText(l.z,0,0);z.globalCompositeOperation='destination-out';z.fillStyle='#000';z.fillText(l.z,0,dy);x.drawImage(f,-210,-330,420,420)};fio(k*.026,'rgba(255,255,255,.85)');fio(-k*.030,i<4?'rgba(214,84,12,.55)':'rgba(20,60,170,.55)');c.save();c.translate(l.x,l.y);c.rotate(l.a);c.drawImage(tl,-210,-330,420,420);c.restore()}});
  this.olho=O[1];this.logo=t}
 desenhaLogo(c,t){const L=this.L.logo;if(!this.logo)return;const k=L[2]/LW;c.save();c.translate(L[0]+L[2]/2,L[1]+L[3]/2);const b=1+.008*Math.sin(t*1.8);c.scale(b,b);c.translate(-L[2]/2,-L[3]/2);c.drawImage(this.logo,0,0,L[2],L[3]);c.scale(k,k);usa(c);
  // o "o" de World é um planetinha com a cara do Teco
  const o=this.olho,r=o.tam*.335;c.translate(o.x,o.y);c.rotate(o.a);c.translate(0,-o.tam*.315);
  for(const l of[-1,1])forma(elip(l*r*.52,-r*.80,r*.40,r*.40),'#63c846',{l:7});forma(elip(0,0,r,r),'#63c846',{l:7,sombra:`M${r*.3},${-r*1.2} C${r*.75},0 ${r*.2},${r*.75} ${-r*.9},${r*.72} L0,${r*1.4} L${r*1.4},${r} L${r*1.4},${-r}Z`,cs:'#3f9c3e'});for(const l of[-1,1])cheio(elip(l*r*.52,-r*.78,r*.36,r*.36),'#63c846');
  const p=t%4.1<.14;for(const l of[-1,1]){const x=l*r*.50,y=-r*.70;if(p)traco(`M${x-r*.22},${y} L${x+r*.22},${y}`,8);else{forma(elip(x,y,r*.27,r*.30),'#fff',{l:4.5});const d=r*.07*Math.sin(t*.8);cheio(elip(x+d,y+r*.03,r*.15,r*.19),'#2a130c');cheio(elip(x+d-r*.05,y-r*.05,r*.06,r*.07),'#fff')}}
  forma(`M${-r*.55},${r*.06} C${-r*.25},${r*.24} ${r*.25},${r*.24} ${r*.55},${r*.06} C${r*.50},${r*.62} ${-r*.50},${r*.62} ${-r*.55},${r*.06}Z`,'#8c2230',{l:5,dentro(){cheio(elip(0,r*.60,r*.34,r*.22),'#f4737c')}});for(const l of[-1,1])cheio(elip(l*r*.72,r*.02,r*.13,r*.08),'#ff96a0');
  c.restore();
  // estrelinhas de brilho em volta
  for(const[x,y,z,f]of[[.055,.30,30,0],[.945,.24,36,1.7],[.10,.80,22,3.1],[.93,.84,26,4.4]]){const a=Math.max(0,Math.sin(t*1.5+f)),s=z*k*a;c.save();c.translate(L[0]+L[2]*x,L[1]+L[3]*y);c.fillStyle='#fff';c.beginPath();c.moveTo(0,-s);c.quadraticCurveTo(0,0,s,0);c.quadraticCurveTo(0,0,0,s);c.quadraticCurveTo(0,0,-s,0);c.quadraticCurveTo(0,0,0,-s);c.fill();c.restore()}}
}
const cheioC=(c,p,cor)=>{c.fillStyle=cor;c.fill(p)};
function castelo(c,x,y,e){c.save();c.translate(x,y);c.scale(e,e);usa(c);const A='#f0c777',S='#cf9c50',o={l:2.6,cs:S};cheio(elip(0,4,86,13),'rgba(170,120,60,.30)');const torre=(X,w,h,t)=>{forma(`M${X-w},4 L${X-w*.88},${-h} L${X+w*.88},${-h} L${X+w},4Z`,A,{...o,sombra:`M${X+w*.25},${-h-20} L${X+w*.35},10 L${X+w*2},10 L${X+w*2},${-h-20}Z`});let s=`M${X-w*1.1},${-h+3} L${X-w*1.1},${-h-18}`;for(let i=0;i<5;i++){const a=X-w*1.1+w*2.2*i/5,b=a+w*2.2/5,y=i%2?-h-9:-h-18;s+=` L${a},${y} L${b},${y}`}forma(s+` L${X+w*1.1},${-h+3}Z`,A,{...o,sombra:`M${X+w*.35},${-h-30} L${X+w*.35},${-h+9} L${X+w*2},${-h+9} L${X+w*2},${-h-30}Z`})};
 traco('M0,-104 L0,-150',4.5,'#8a5228');forma('M2,-150 L40,-138 L2,-124Z','#ee4a3a',{l:2.4});torre(0,28,86);torre(-48,22,48);torre(48,22,48);forma('M-13,4 L-13,-20 C-13,-36 13,-36 13,-20 L13,4Z','#8a5a30',{l:2.4});forma('M-6,-58 a6,7 0 1,1 12,0 L6,-48 L-6,-48Z','#8a5a30',{l:2});c.restore()}
