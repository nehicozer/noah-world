// Cenário da região: camadas que se repetem e peças guardadas em imagem para o celular desenhar rápido
import {usa,em,traco,cheio,forma,pincel,elip} from './base.js';import {COISA} from './itens.js';
const tela=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,w|0);c.height=Math.max(1,h|0);return[c,c.getContext('2d')]};
const alea=s=>(a=0,b=1)=>{s=(s*16807)%2147483647;return a+(b-a)*(s/2147483647)};
const CX={arvore:[-350,-690,700,720],arvorinha:[-130,-310,260,330],coqueiro:[-240,-560,460,580],casa:[-110,-190,220,210],pedra:[-125,-165,250,190],cogumelo:[-120,-190,240,212],moita:[-130,-160,260,185],tronco:[-110,-155,220,175],ginasio:[-350,-620,710,650]};
export class Mundo{
 constructor(){this.g={};this.res=0}
 monta(res){ // res: pontos por unidade
  res=Math.min(2,Math.max(.6,res));if(Math.abs(res-this.res)<.12)return;this.res=res;this.g={};const r=alea(23);const W=this.W=1600;
  // chão que se repete, com caminho claro
  {const[c,x]=tela(W*res,900*res);x.scale(res,res);usa(x);const g=x.createLinearGradient(0,0,0,700);g.addColorStop(0,'#69c46a');g.addColorStop(.12,'#93dc72');g.addColorStop(1,'#bdee86');x.fillStyle=g;x.fillRect(0,0,W,900);const v=(X,a,f)=>{for(const d of[-W,0,W])if(X+d>-a&&X+d<W+a)em(X+d,0,0,f)};
   const on=(y,k)=>{let s=`M-20,${y}`;for(let i=0;i<=W+20;i+=20)s+=`L${i},${y+k*9*Math.sin(i/W*Math.PI*8)+5*Math.sin(i/W*Math.PI*14+k)}`;return s};
   for(let i=0;i<120;i++){const t=r(),y=14+t*t*860,k=.4+t*1.5,X=r(0,W),R=r(26,70)*k,h=r(4,9)*k,c=r()<.55?'rgba(108,196,96,.42)':'rgba(220,250,160,.6)';v(X,120,()=>cheio(elip(0,y,R,h),c))}
   cheio(on(52,1)+`L${W+20},196`+on(196,-1).replace('M','L').split('L').filter(Boolean).reverse().map(p=>'L'+p).join('')+'Z','#d9b56f');cheio(on(60,1)+`L${W+20},186`+on(186,-1).split('L').join('L').replace('M','').split('L').filter(Boolean).reverse().map(p=>'L'+p).join('')+'Z','#fbe7b2');
   for(let i=0;i<26;i++){const X=r(0,W),y=r(80,172),R=r(5,13);v(X,30,()=>cheio(elip(0,y,R,R*.42),'rgba(217,181,111,.6)'))}
   for(let i=0;i<96;i++){const X=r(0,W),t=r();let y=22+t*840;if(y>42&&y<204)y=y<120?30:215+r(0,40);const k=.7+t*1.1,q=i%2,cor=['#fff','#ffe35a','#ff9dc4'][i%3];v(X,60,()=>{x.strokeStyle='#4da03f';x.lineWidth=2.4*k;x.lineCap='round';x.beginPath();for(const d of[-1,0,1]){x.moveTo(d*4*k,y);x.quadraticCurveTo(d*5*k,y-10*k,d*12*k,y-(16-Math.abs(d)*4)*k)}x.stroke();if(q){const Z=28*k;cheio(elip(Z,y+6*k,8*k,2.4*k),'rgba(50,120,50,.4)');for(let j=0;j<5;j++)cheio(elip(Z+5.4*k*Math.cos(j*1.257),y+4*k*Math.sin(j*1.257),4*k,4*k),cor);cheio(elip(Z,y,2.8*k,2.8*k),'#f2a02c')}})}
   this.g.chao=c}
  // moitas do fundo
  {const h=150,[c,x]=tela(W*res,h*res);x.scale(res,res);for(const[y,q,A,B,C]of[[84,40,'#4a9c86','#5fb892','#8bd6a4'],[118,50,'#3f9660','#5cbd66','#97e07c']])for(let i=0;i<W/(q*.8);i++){const X=r(0,W),Y=y+r(-14,10),k=q*r(.8,1.25);for(const d of[-W,0,W])if(X+d>-120&&X+d<W+120)for(const[cor,dx,dy,m]of[[A,0,0,1.12],[B,-3,-6,.92],[C,-9,-14,.52]]){x.fillStyle=cor;x.beginPath();for(const o of[[0,0,1],[-.8,.35,.7],[.8,.35,.7],[-.3,-.35,.72]]){const a=X+d+dx+o[0]*k*m,b=Y+dy+o[1]*k*m;x.moveTo(a+k*m*o[2],b);x.arc(a,b,k*m*o[2],0,7)}x.fill()}}this.g.moitas=c}
  // morros
  const R2=Math.min(1,res),mo=(n,A,cor,f,o,ini)=>{const WW=2000,[c,x]=tela(WW*R2,260*R2);x.scale(R2,R2);const h=X=>250-A*(.5+.5*Math.sin(X/WW*6.2832*f+o))-A*.3*Math.sin(X/WW*6.2832*f*2+o*2)-14;x.fillStyle=cor;x.beginPath();x.moveTo(0,260);for(let X=0;X<=WW;X+=8)x.lineTo(X,h(X));x.lineTo(WW,260);x.fill();if(n){x.fillStyle='#7cc0a0';for(let i=0;i<90;i++){const X=r(30,WW-30);x.beginPath();x.ellipse(X,h(X)+r(14,70),r(10,24),r(6,12),0,0,7);x.fill()}}return c};
  this.g.m1=mo(0,150,'#b9d3f2',2,.8);this.g.m2=mo(1,110,'#93d3b4',3,2.6);
  // nuvens
  this.g.nuv=[0,1,2,3].map(i=>{const[c,x]=tela(420*R2,190*R2);x.scale(R2,R2);const P=[];for(let j=0;j<11;j++){const t=j/10*2-1;P.push([210+t*118,150-Math.sqrt(1-t*t*.97)*r(38,78),r(30,50)*(1.12-Math.abs(t)*.62)])}x.beginPath();x.rect(0,0,420,154);x.clip();for(const[cor,dy,k]of[['#c5cdf3',9,1.05],['#ffe3ee',0,.99],['#ffffff',-11,.88]]){x.fillStyle=cor;x.beginPath();for(const p of P){x.moveTo(p[0]+p[2]*k,p[1]+dy);x.arc(p[0]-(1-k)*30,p[1]+dy,p[2]*k,0,7)}x.fill()}return c});
 }
 peca(c,n,x,y,e=1,args=[],inc=0){const k=n+args.join(),[a,b,w,h]=CX[n];if(!this.g[k]){const R=Math.min(2,this.res*Math.max(.6,e)),[t,z]=tela(w*R,h*R);z.scale(R,R);z.translate(-a,-b);usa(z);COISA[n](...args);this.g[k]=t}
  c.save();c.translate(x,y);if(inc)c.transform(1,0,inc,1,0,0);c.scale(e,e);c.drawImage(this.g[k],a,b,w,h);c.restore()}
 // v: {s,gx,gy,W,H,x0,x1} em pontos da tela; c já em pontos da tela
 ceu(c,v,t){const{W,H,s,gy,cx}=v,hz=gy-34*s;const g=c.createLinearGradient(0,0,0,hz);g.addColorStop(0,'#4aa3f7');g.addColorStop(.42,'#8fd6ff');g.addColorStop(.74,'#d9f3ff');g.addColorStop(.9,'#ffeef0');g.addColorStop(1,'#ffdfe6');c.fillStyle=g;c.fillRect(0,0,W,hz+2);
  // sol de anime, com raios largos e bem leves
  {const X=W*.80,Y=hz*.16,R=Math.max(W,hz)*.62,z=c.createRadialGradient(X,Y,0,X,Y,R);z.addColorStop(0,'rgba(255,253,225,.95)');z.addColorStop(.12,'rgba(255,252,236,.5)');z.addColorStop(.45,'rgba(255,255,255,.16)');z.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=z;c.fillRect(0,0,W,hz);c.save();c.beginPath();c.rect(0,0,W,hz);c.clip();c.translate(X,Y);c.rotate(t*.012);c.fillStyle='rgba(255,255,255,.10)';for(let i=0;i<9;i++){c.rotate(.698);c.beginPath();c.moveTo(0,0);c.lineTo(R*1.5,-R*.13);c.lineTo(R*1.5,R*.13);c.fill()}c.restore()}
  const nx=W+460*s;for(let i=0;i<6;i++){const e=[.95,.62,.8,.5,.72,.58][i]*Math.min(1.25,H/900+.35)*s*1.1,x=(((i*nx/6*1.03+t*(5+i%3*3)-cx*s*.06)%nx)+nx)%nx-430*s;c.drawImage(this.g.nuv[i%4],x,hz*[.18,.42,.3,.58,.08,.66][i]-60*e,420*e,190*e)}
  // mar no horizonte
  c.fillStyle='#2f9fdc';c.fillRect(0,hz-46*s,W,48*s);c.fillStyle='#7fd0f2';for(let i=0;i<18;i++){const x=((i*173+t*7-cx*.2)*s%(W+80)+W+80)%(W+80)-60;c.fillRect(x,hz-(8+(i*7)%34)*s,(18+i%4*9)*s,2.4*s)}
  for(const[k,p,ini]of[['m1',.12,300],['m2',.24,430]]){const w=2000*s,o=(ini-cx*p)*s+W*.4;for(let x=o;x<W;x+=w){if(x+w<0)continue;if(x==o){c.save();c.beginPath();c.moveTo(o,hz);c.quadraticCurveTo(o+120*s,hz-30*s,o+520*s,hz-270*s);c.lineTo(W+w,hz-270*s);c.lineTo(W+w,hz+2);c.closePath();c.clip();c.drawImage(this.g[k],x,hz-250*s,w,260*s);c.restore()}else c.drawImage(this.g[k],x,hz-250*s,w,260*s)}}}
 chao(c,v,t){const{s,gy,x0,x1,W,H}=v,X=x=>v.gx+(x-v.cx)*s,w=this.W;
  for(let i=Math.floor(x0/w);i<=x1/w;i++){const a=Math.max(560,i*w);if(i*w+w>560){c.save();c.beginPath();c.rect(X(a),0,X(i*w+w)-X(a)+1,gy);c.clip();c.drawImage(this.g.moitas,X(i*w),gy-150*s+ -18*s,w*s+1,150*s);c.restore()}c.drawImage(this.g.chao,X(i*w),gy-34*s,w*s+1,900*s)}
  const yb=gy+(900-36)*s;if(yb<H){c.fillStyle='#bdee86';c.fillRect(0,yb,W,H-yb)}
  // praia
  if(x0<760){const y0=gy-34*s,p=new Path2D();p.moveTo(X(-3000),y0);p.lineTo(X(560),y0);p.bezierCurveTo(X(700),gy+20*s,X(560),gy+120*s,X(690),gy+260*s);p.bezierCurveTo(X(800),gy+420*s,X(620),gy+600*s,X(720),H+40);p.lineTo(X(-3000),H+40);p.closePath();const g=c.createLinearGradient(0,y0,0,y0+500*s);g.addColorStop(0,'#f2d592');g.addColorStop(1,'#ffeebf');c.fillStyle=g;c.fill(p);c.strokeStyle='#d9b56f';c.lineWidth=5*s;c.stroke(p);
   c.save();c.clip(p);const m=Math.sin(t*.9)*16,sea=(d,cor)=>{c.fillStyle=cor;c.beginPath();c.moveTo(X(-3000),y0-6);c.lineTo(X(-90+d+m*.4),y0-2);c.bezierCurveTo(X(-190+d+m),gy+90*s,X(-280+d+m),gy+200*s,X(-400+d+m*1.5),gy+520*s);c.lineTo(X(-520+d+m),H+40);c.lineTo(X(-3000),H+40);c.fill()};sea(34,'#e0bd78');sea(14,'#ffffff');sea(0,'#7fdcf0');sea(-70,'#43b9e6');c.restore();
   usa(c);for(const[x,y,e,k]of[[330,190,1,0],[120,250,.8,1],[470,60,.7,2],[-60,150,.7,1]]){if(x<x0-40||x>x1+40)continue;em(X(x),gy+y*s,k*.4,()=>k?forma('M-16,8 C-22,-10 -8,-20 0,-20 C8,-20 22,-10 16,8 L6,14 L-6,14Z','#ffb3c7',{l:2,dentro(){traco('M0,14 L0,-18 M0,14 L-11,-12 M0,14 L11,-12',2,'#d9708f')}}):forma('M0,-22 L6,-7 L22,-6 L10,4 L14,20 L0,11 L-14,20 L-10,4 L-22,-6 L-6,-7Z','#ff8a5c',{l:2}),e*s*1.2)}}
 }
}
// enfeites fixos pelo caminho: [peça, x, y, tamanho, argumentos]
export const ENFEITES=[['coqueiro',418,-10,.8],['coqueiro',205,4,1.02],['moita',566,-22,1.15],['arvorinha',620,-8,1],['casa',830,2,1.05],['arvorinha',990,-14,.8],['casa',1690,0,.9,['#ffb52e','#d9831f']],['arvorinha',1840,-10,1.1],['moita',2010,0,.7],['arvorinha',2140,-16,.8],['casa',2700,0,1,['#7a63d6','#51409f']],['arvorinha',2880,-8,1.05],['cogumelo',3030,4,.55],['arvorinha',3130,-14,.85],['arvorinha',4000,-8,1.1],['casa',4160,0,1.05,['#ee3b36','#ad2230']],['moita',4300,0,.7],['arvorinha',4980,-10,1],['casa',5120,0,.95,['#2fa89b','#1b7a72']],['cogumelo',5270,4,.6],['casa',6230,2,1,['#ffb52e','#d9831f']],['arvorinha',6400,-8,1.1],['moita',6540,0,.8],['arvorinha',6660,-10,.9]];
