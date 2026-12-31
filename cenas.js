// Cenas feitas com a arte do Neto: capa, praia, floresta e arena. Aqui mora o movimento; o roteiro fica em jogo.js
import {Palco} from './palco.js';import {TEX,MP,mapa,trilhaDe} from './pecas.js';import {usa} from './base.js';import {TEXB,RODA,PEDAL,BANCO,GUIDAO,perna} from './bici.js';import {MON} from './monstros.js';
const S=Math.sin,PI=Math.PI,cl=(x,a=0,b=1)=>x<a?a:x>b?b:x,ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t;
const mola=t=>t<=0?0:1-Math.exp(-6*t)*Math.cos(t*13);
let P=null,W=1,H=1,D=1,t=0,L=null,pt=[];export let pronto=false;
const gira=(o,px,py,a,w)=>{if(!w||!a)return;a*=w;const c=Math.cos(a),s=S(a),x=o[0]-px,y=o[1]-py;o[0]=px+x*c-y*s;o[1]=py+x*s+y*c};

// ---- volume: a peça plana vira uma bola (cabeça) ou um cilindro (corpo). Girar move o rosto por cima do volume e muda a luz
function redondo(o,q,yaw,pit,kz,cil){const rx=q[2]/2,ry=q[3]/2,u=(o[0]-q[0]-rx)/rx,v=(o[1]-q[1]-ry)/ry,d=1-u*u-(cil?0:v*v),z=d>0?d**.7:0,sy=S(yaw),cy=Math.cos(yaw),sp=S(pit);o[0]+=rx*(z*sy*kz-u*(1-cy)*.30);if(!cil)o[1]+=ry*(z*sp*kz-v*(1-Math.cos(pit))*.3);o[2]=cl(.62*((u*cy-z*sy)-u)*-.55+.22*(z*(cy-1))+(cil?0:.30*z*-sp),-.20,.26)}
// ------------------------------------------------ atores
// Cada um é um corpo com cabeça, braço e rabo soltos. As peças têm mola: chegam atrasadas, passam um pouco e voltam
class Ator{constructor(d){Object.assign(this,{t:Math.random()*9,fala:0,nivel:0,acao:null,ta:0,pisca:0,prox:1.5,pulo:0,sq:0,vs:0,rot:0,ox:0,oy:0,vira:1,vv:1,inc:0,passoF:0,cR:0,cV:0,bR:0,bV:0,rR:0,rV:0,yR:0,yV:0,pR:0,pV:0,olhar:0,vida:1.5+Math.random()*2,lx:0,vx:0,anima:1,op0:1},d)}
 faz(a,op){this.acao=a;this.ta=0;this.op=op||{};if(a=='boing')this.vs=-2.2;if(a=='gira')this.g0=this.vira}
 // anda até um deslocamento (em unidades da arte), com passo de verdade
 corre(x,v=300){return new Promise(ok=>{this.alvo={x,v,ok}})}
 passo(dt){this.t+=dt;this.ta+=dt;if(this.ent!=null)this.ent+=dt;this.cordas&&(this.cordas=this.cordas.map(c=>c<0?c:Math.min(1,c+dt*1.6)));this.prox-=dt;if(this.prox<0){this.prox=Math.random()<.2?.25:1.8+Math.random()*3;this.pisca=.15}this.pisca=Math.max(0,this.pisca-dt);for(let i=0;i<3;i++){this.vs+=(-this.sq*190-this.vs*11)*dt/3;this.sq=cl(this.sq+this.vs*dt/3,-.17,.13)}
  this.pulo=0;this.rot=0;const a=this.acao,u=this.ta,al=this.alto;
  if(a=='pula'||a=='danca'){const d=a=='danca'?.5:.62,n=a=='danca'?1e9:this.vezes||2,k=u/d;if(k>=n)this.fim();else{const f=k%1,m=a=='danca'?.55:1;if(f<.2)this.sq=mix(this.sq,-.11,.45);else{this.pulo=S((f-.2)/.8*PI)*al*m;this.rot=(Math.floor(k)%2?1:-1)*.09*S((f-.2)/.8*PI)}}}
  if(a=='gira'){const d=.75;if(u>=d)this.fim();else{this.pulo=S(cl(u/d)*PI)*al*1.5;this.giro=u/d}}else this.giro=0;
  if(a=='olha'){const k=S(cl(u/1.7)*PI);this.rot=.05*k*this.op0;if(u>1.7)this.fim()}
  if(a=='sacode'){if(u<.9)this.rot=.07*S(u*46)*(1-u/.9);else this.fim()}
  if(a=='cava'){this.rot=.16+.10*S(u*24);this.pulo=6*Math.abs(S(u*24));this.sq=mix(this.sq,-.05+.05*S(u*24),.5)}
  if(a=='sopra'){this.rot=(u<.45?-.16*ss(0,.45,u):mix(-.16,.20,ss(.45,.6,u))*(1-ss(.9,1.3,u)))*-this.olhaPara;if(u>1.3)this.fim()}
  if(a=='kombi'){if(u<.7)this.pulo=S(cl(u/.7)*PI)*al*.8;this.rot=-.10*ss(.1,.5,u)*(1-ss(3.4,3.9,u));if(u>4)this.fim()}
  if(a=='tromba'&&u>1.2||a=='chuta'&&u>1)this.fim();if(a=='rir'){this.rot=.035*S(u*13);if(u>1.6)this.fim()}if(a=='oi'&&u>2.4||a=='aponta'&&u>2.6)this.fim();
  // andar: o corpo balança de um pé para o outro
  let v=0;if(this.alvo){const A=this.alvo,d=A.x-this.ox;v=Math.sign(d)*Math.min(A.v,Math.abs(d)*7+50);const p=v*dt;if(Math.abs(p)>=Math.abs(d)){this.ox=A.x;this.alvo=null;A.ok?.()}else this.ox+=p}
  const vv=v||this.vm||0,and=cl(Math.abs(vv)/120);this.andando=and;if(and>.02){this.passoF+=dt*(this.pata?3.6:2.6)*(.6+.5*and);const f=this.passoF*PI*2;if(this.pata){this.pulo=Math.max(this.pulo,Math.abs(S(f/2))*al*.36*and);this.rot+=.12*Math.cos(f/2*2)*and}else{this.pulo=Math.max(this.pulo,Math.abs(S(f/2))*al*.26*and);this.rot+=.075*S(f/2)*and}const b=Math.floor(this.passoF);if(b!=this.pB){this.pB=b;this.vs=-.9*and;this.pisou?.()}if(Math.abs(vv)>20)this.vira=Math.sign(vv)*this.olhaPara}else if(this.volta&&!this.alvo&&!a)this.vira=1;
  this.vv+=(this.vira-this.vv)*Math.min(1,dt*12);this.inc+=((vv/900)-this.inc)*Math.min(1,dt*6);
  // fala com o corpo todo e fica vivo quando ninguém pede nada
  if(this.fala)this.sq+=(this.nivel-.25)*.035*this.anima;
  if(!this.fala&&!a&&!this.alvo&&!this.vm&&this.anima){this.vida-=dt;if(this.vida<0){this.vida=2.6+Math.random()*3.4;this.solo()}}
  // molas das peças
  const mola2=(x,w,tg,k,c)=>{for(let i=0;i<2;i++){this[w]+=((tg-this[x])*k-this[w]*c)*dt/2;this[x]+=this[w]*dt/2}if(!isFinite(this[x])||!isFinite(this[w]))this[x]=this[w]=0},ace=(this.rot-(this.r0||0))/Math.max(dt,.004);this.r0=this.rot;
  mola2('cR','cV',(this.giroCab?.()||0)-this.rot*.45-this.inc*.5-this.vs*.05,150,11);{const q=this.quieto?.4:1,al=S(this.t*.53)*.16+S(this.t*.31+2)*.14;mola2('yR','yV',(this.olhar||0)+al*q+cl(vv/900,-.3,.3)*this.olhaPara*(this.vira<0?-1:1)+(a=='rir'?.22*S(u*9):0)+(a=='danca'?.5*S(u*6.3):0)+(this.fala?.14*S(this.t*3.7):0)+(a=='olha'?.62*this.op0*S(cl(u/1.7)*PI):0),70,9);mola2('pR','pV',.10*S(this.t*.7+1)+(this.fala?.34*(this.nivel-.25):0)+(a=='pula'||a=='danca'?-.30*cl(this.pulo/60):0)+(a=='cava'?.4:0)+(a=='sopra'?(u<.45?-.35:.35):0),90,10)}mola2('bR','bV',(this.giroBr?.()||0)+(and>.02?.22*S(this.passoF*PI*2):0)+this.vs*.10,170,10)}
 // o que cada um faz sozinho
 solo(){const L=this.manias||['olha','pulinho'],m=L[Math.floor(Math.random()*L.length)];this.op0=Math.random()<.5?1:-1;if(m=='passeio')this.op0=this.lado||1;if(m=='pulinho'){this.vezes=1;this.faz('pula')}else if(m=='passeio'){const d=(this.passeio||70)*this.op0;this.corre(d,340).then(()=>this.corre(0,340)).then(()=>this.vira=1)}else this.faz(m)}
 fim(){const a=this.acao;this.acao=null;this.vezes=0;if(a=='pula'||a=='kombi'||a=='gira')this.vs=-1.8}
 // pernas de verdade: cada uma gira no quadril, uma para a frente e outra para trás, e o pé sai do chão
 pernas(o,x,y){const[hy,a,b]=this.pn,w=ss(hy,mix(hy,this.pe[1],.75),y);if(!w)return;const e=x<(a+b)/2,f=(this.passoF||0)*PI*2/(this.pata?1:2)*1+(e?0:PI),an=this.andando||0,h=this.pe[1]-hy;if(an>.02){gira(o,e?a:b,hy,(this.amplo||.46)*S(f)*an,w);o[1]-=Math.max(0,Math.cos(f))*h*.30*an*w}
  const p=cl(this.pulo/(this.alto||60));if(p){gira(o,e?a:b,hy,(e?.20:-.20)*p*(this.pata?-1:1),w);o[1]-=h*.16*p*w*(e?1:.4)}}
 olhosFechados(){return this.pisca>0||this.acao=='rir'||this.acao=='pula'&&this.pulo>20||this.acao=='danca'&&this.pulo>14}
 desenha(l0){const l=anda(l0),[cx,py]=this.pe,vi0=l.vira||1,gi=this.giro?Math.cos(this.giro*2*PI):1,fl=this.vv*gi,gz=1-Math.abs(cl(fl,-1,1)),vi=vi0*(fl<0?-1:1)*mix(1,this.giro?.74:.88,gz),yaw=cl(this.yR,-.9,.9)-this.olhaPara*(this.giro?(fl<0?-1:1)*(S(this.giro*2*PI)<0?-1:1)*(1):1)*gz*1.25,pit=cl(this.pR,-.6,.6),ent=this.ent!=null?cl(mola(this.ent*1.3),0,1.2):1,k=l.k*ent,q=this.sq+.010*S(this.t*2.3)*this.anima,r=this.rot,al=(this.pulo-this.oy+(this.boia?this.boia*(1+.25*S(this.t*2.4)):0))*k,O=[0,0],LX=l.x+this.ox*l.k*vi0,inc=this.inc*Math.sign(vi)*vi0;if(k<=0)return;
  const sb=1-cl(this.pulo/260,0,.55);P.fig('sombra',LX+(this.sx||0)*k*vi,l.y-4*k,k*this.larg/200*sb,0,{a:.55*sb},k*(this.sy||.23)*sb);
  const tela=o=>{gira(o,cx,py,r,1);const yy=(o[1]-py)*(1+q),xx=(o[0]-cx)*(1-q*.8)-inc*yy*.8;o[0]=LX+xx*k*vi;o[1]=l.y+yy*k-al};
  const QB=P.T[this.n].q,kb=this.kb??.20,v3=o=>redondo(o,QB,yaw*.62,0,kb,1),QC=P.T[this.n+'_cab']?.q,vc=o=>redondo(o,QC,yaw,pit,this.kc??.40);const parte=([px,py2],a,flex)=>{O[0]=px;O[1]=py2;v3(O);corpo(O,this,py2,0,this.alt,this.amp);const dx=O[0]-px,dy=O[1]-py2,c=Math.cos(a),s=S(a);return(x,y,o)=>{if(flex){o[0]=x;o[1]=y;flex(o,x,y);x=o[0];y=o[1]}x-=px;y-=py2;o[0]=px+dx+x*c-y*s;o[1]=py2+dy+x*s+y*c;tela(o)}};
  const fx=this.flex,tronco=(x,y,o)=>{o[0]=x;o[1]=y;fx?.call(this,o,x,y);this.pn&&this.pernas(o,x,y);v3(o);corpo(o,this,y,0,this.alt,this.amp);tela(o)},g=this.malha||{nx:12,ny:24},tem=n=>P.T[this.n+n],br=()=>this.pb&&P.des(this.n+'_br',parte(this.pb,this.bR));
  // o rabo dobra ao longo do comprimento, como um chicote
  if(this.pr){const[px,py2]=this.pr,c=this.crab||80;P.des(this.n+'_rab',(x,y,o)=>{o[0]=x;o[1]=y;const w=cl(Math.hypot(x-px,y-py2)/c);gira(o,px,py2,this.giroRab(this.t-w*.22)*(.35+w)-this.rot*.5*w-this.vs*.10*w,1);corpo(o,this,py2,0,this.alt,this.amp);tela(o)},{nx:10,ny:10})}
  if(this.pb2)P.des(this.n+'_br2',parte(this.pb2,-(this.asas?this.bR:this.bR*.7)));if(this.atras)br();P.des(this.n,tronco,g);if(!this.atras)br();
  const or=this.or&&((o,x,y)=>{for(const[px,py2,tx,ty,rr,f]of this.or){const L2=Math.hypot(tx-px,ty-py2),ux=(tx-px)/L2,uy=(ty-py2)/L2,d=(x-px)*ux+(y-py2)*uy,lat=Math.abs((x-px)*uy-(y-py2)*ux);if(d<=0)continue;const w=cl(d/L2,0,1.2)**1.2*Math.exp(-((lat/rr)**4));gira(o,px,py2,f(this,cl(d/L2,0,1.3))-this.vs*.09-this.cV*.05,w)}});
  const cab=this.pc?parte(this.pc,this.cR,(o,x,y)=>{or?.(o,x,y);vc(o)}):tronco,m=this.pc?{nx:18,ny:16}:g;if(this.mon){const fe=this.olhosFechados()||this.feliz;this.pano?.(tronco,parte);P.des(this.n+'_cab'+(fe?'f':''),cab,m);P.des(this.n+'_b'+(this.fala?(this.nivel<.13?0:this.nivel<.42?1:2):this.feliz||this.acao||this.pulo>10?2:0),cab,{nx:6,ny:6});return}if(this.pc)P.des(this.n+'_cab',cab,m);if((this.olhosFechados()||this.feliz)&&tem('_olho'))P.des(this.n+'_olho',cab,m);if(this.fala){const v=this.nivel;if(v<.13&&tem('_fecha'))P.des(this.n+'_fecha',cab,m);else if(v>=.13&&v<.42&&tem('_meia'))P.des(this.n+'_meia',cab,m)}else if(this.calado)P.des(this.n+'_fecha',cab,m);
  // cordas do elefante: cada uma escorrega e some quando é solta
  this.cordas?.forEach((c,i)=>{if(c<0||c<1)P.des(this.n+'_c'+(i+1),(x,y,o)=>{tronco(x,y,o);if(c>0){o[1]+=60*c*c*k}},{a:c>0?1-c:1})})}
}
// balanço comum: respira e troca o peso de lado
function corpo(o,A,y,cin,alt,amp){const t=A.t,h=cl((A.pe[1]-y)/alt);o[0]+=amp*1.7*S(t*1.15)*h**1.4;o[1]-=amp*.35*(1+S(t*2.3))*ss(0,.7,h);const g=A.acao=='rir'?1:0;if(g)o[1]+=3*S(A.ta*26)*ss(.35,.7,h)}
const falaCab=A=>A.fala?.055*S(A.t*5.3)+.09*(A.nivel-.2):0;const gesto=A=>A.fala?.14*S(A.t*4.1)+.16*A.nivel:0;
const aceno=(A,r=.30)=>{if(A.acao=='oi'||A.acao=='pula')return r*S(A.t*11);const u=A.t%6;return u<2.2?r*.8*S(A.t*10)*ss(0,.3,u)*(1-ss(1.8,2.2,u)):0};
// cada orelha: raiz, ponta, grossura e como ela mexe
const ORE=(px,py,tx,ty,r,f)=>[px,py,tx,ty,r,f],mexe=(v,a,z=0)=>(A,w)=>a*S(A.t*v+z-w*1.2)+(S(A.t*.9+z)>.93?.16*S(A.t*30):0);
const GENTE=['olha','pulinho','rir','olha'],BICHO=['pulinho','sacode','passeio','olha','gira','passeio'];
const N1=()=>new Ator({pn:[610,674,730],n:'n1',pe:[690,868],larg:300,alto:70,alt:570,amp:5,atras:1,olhaPara:1,manias:GENTE,pc:[700,482],pb:[597,516],giroCab(){return .045*S(this.t*1.15+.6)+falaCab(this)+(this.acao=='rir'?.06:0)},giroBr(){return .08*S(this.t*2)+aceno(this)+gesto(this)}});
const T1=()=>new Ator({pn:[768,955,1065],n:'t1',pe:[1008,858],larg:300,alto:95,alt:360,amp:5,olhaPara:1,manias:GENTE,pc:[985,672],pb:[1056,674],giroCab(){return -.05*S(this.t*1.7)+falaCab(this)*.9},giroBr(){return .06*S(this.t*3.1)+gesto(this)*.7+(this.acao=='oi'||this.acao=='pula'?.11*S(this.t*12):0)}});
const N2=()=>new Ator({pn:[735,410,495],n:'n2',pe:[450,1132],larg:440,alto:90,alt:880,amp:7,atras:1,olhaPara:1,manias:GENTE,pc:[452,552],pb:[588,593],giroCab(){return .045*S(this.t*1.15+.6)+falaCab(this)+(this.acao=='rir'?.06:0)},giroBr(){return .08*S(this.t*2.2)+gesto(this)*.6+(this.acao=='aponta'||this.acao=='oi'?-.08+.14*S(this.t*9):0)}});
const T2=()=>new Ator({pn:[985,812,968],n:'t2',pe:[890,1112],larg:340,alto:130,alt:520,amp:7,olhaPara:1,manias:GENTE,pc:[850,812],pb:[928,822],giroCab(){return -.05*S(this.t*1.7)+falaCab(this)*.9},giroBr(){return .06*S(this.t*3.1)+gesto(this)*.7+(this.acao=='oi'||this.acao=='pula'?.11*S(this.t*12):0)}});
// Noah e Teco da floresta e da arena
const N3=()=>new Ator({pn:[556,438,512],n:'n3',pe:[475,702],larg:250,alto:60,alt:545,amp:4.5,olhaPara:1,manias:GENTE,pc:[490,352],pb:[598,361],giroCab(){return .045*S(this.t*1.15+.6)+falaCab(this)+(this.acao=='rir'?.06:0)},giroBr(){return .08*S(this.t*2.2)+gesto(this)+(this.acao=='aponta'||this.acao=='oi'?-.10+.18*S(this.t*9):0)}});
const T3=()=>new Ator({pn:[640,652,745],n:'t3',pe:[705,704],larg:230,alto:85,alt:290,amp:4,olhaPara:1,manias:GENTE,pc:[692,522],pb:[748,576],giroCab(){return -.05*S(this.t*1.7)+falaCab(this)*.9},giroBr(){return .10*S(this.t*3.1)+gesto(this)+(this.acao=='oi'||this.acao=='pula'?.20*S(this.t*12):0)}});
// os monstrinhos: um por tela
const R3=()=>new Ator({pn:[535,905,1000],amplo:.62,n:'r3',pe:[950,586],larg:190,alto:75,alt:205,amp:3,pata:1,volta:1,olhaPara:-1,manias:BICHO,passeio:60,crab:95,pc:[945,518],pr:[998,500],or:[ORE(898,446,878,398,16,mexe(2.1,.10)),ORE(958,456,990,404,20,mexe(2.3,-.10,1)),ORE(922,442,934,390,24,(A,w)=>.13*S(A.t*7-w*2.4)+.07*S(A.t*11))],giroCab(){return .07*S(this.t*1.6)+falaCab(this)*1.4},giroRab(t){return .24*S(t*4.4)}});
const C3=()=>new Ator({pn:[552,88,152],amplo:.6,n:'c3',pe:[124,588],larg:130,alto:60,alt:160,amp:2.5,pata:1,volta:1,olhaPara:1,manias:BICHO,lado:-1,passeio:55,crab:44,pc:[130,516],pr:[82,534],or:[ORE(99,447,76,492,20,(A,w)=>.10*S(A.t*2-w)-A.pulo*.010),ORE(154,447,179,476,18,(A,w)=>-.10*S(A.t*2.2-w)+A.pulo*.010)],giroCab(){return .08*S(this.t*1.9)+falaCab(this)*1.4},giroRab(t){return .34*S(t*13)}});
const F3=()=>new Ator({pn:[665,576,636],amplo:.55,n:'f3',pe:[600,704],larg:140,alto:62,alt:185,amp:2.5,pata:1,volta:1,olhaPara:1,manias:BICHO,lado:-1,passeio:55,crab:62,pc:[618,635],pr:[566,655],pb:[654,642],or:[ORE(587,590,560,543,17,mexe(2.1,.12)),ORE(640,584,655,543,15,mexe(2.4,-.12,1)),ORE(616,574,633,523,20,(A,w)=>.14*S(A.t*3.1-w*1.6))],giroCab(){return .07*S(this.t*1.7)+falaCab(this)*1.4},giroRab(t){return .24*S(t*3.4)},giroBr(){return .08*S(this.t*2.6)+gesto(this)+aceno(this,.26)}});
const P3=()=>new Ator({kb:.12,n:'p3',pe:[365,640],larg:120,alto:50,alt:170,amp:4,boia:34,olhaPara:1,malha:{nx:14,ny:12},flex(o,x,y){const w=ss(345,287,x);gira(o,350,560,.34*S(this.t*8-w*1.4),w);gira(o,345,600,.16*S(this.t*6),ss(585,640,y)*(x<360?1:0))}});
// elefante: a tromba enrola, as orelhas abanam e o rabo balança
const E3=()=>new Ator({kb:.05,n:'e3',pe:[960,612],larg:560,sy:.42,alto:16,alt:540,amp:2.2,anima:.6,olhaPara:-1,manias:['olha','tromba','tromba'],cordas:[-1,-1,-1,-1],malha:{nx:30,ny:26},tr:0,flex(o,x,y){const T=this.tromba(),w1=ss(806,730,x)*ss(352,322,y);if(w1){const w2=ss(300,150,y)*ss(740,700,x);gira(o,690,250,T*1.1,w2);gira(o,806,318,T*.55,w1)}
  const e=ss(998,1016,x)*ss(1192,1150,x)*ss(96,118,y)*ss(376,352,y);if(e)o[0]-=(x-1004)*(.5+.5*S(this.t*(this.acao=='pula'?9:2.2)))*.20*e;const e2=ss(812,798,x)*ss(735,750,x)*ss(108,122,y)*ss(232,214,y);if(e2)o[0]+=(806-x)*(.5+.5*S(this.t*2.2+.4))*.16*e2;const r=ss(1204,1222,x)*ss(345,372,y);if(r)gira(o,1210,350,.20*S(this.t*2.6-r),r)},
 tromba(){const a=this.acao,u=this.ta;return .10*S(this.t*1.5)+(a=='tromba'?-.42*S(cl(u/1.2)*PI):0)+(a=='chuta'?(u<.22?.30*ss(0,.22,u):mix(.30,-.55,ss(.22,.34,u))*(1-ss(.5,.9,u))):0)+(this.fala?.10*S(this.t*6)*(.4+this.nivel):0)}});
// peixinho: mora na água, pula e fica um pouco no ar para falar
class Peixe extends Ator{constructor(){super({n:'p3',pe:[882,330],e:'agua',te:0,espera:.6,seguro:false,lado:1,fora:0})}
 def(o,x,y){const v=this.e=='ar'?9:15,c=ss(925,1015,x);gira(o,940,350,.42*S(this.t*v),c);gira(o,882,330,.05*S(this.t*v-1.2),1-c);const f=ss(385,425,y)*(x<940?1:0);o[0]+=7*S(this.t*v*.8+x*.02)*f;const d=ss(285,245,y);o[0]+=5*S(this.t*v*.7)*d}
 passo(dt,l){this.t+=dt;this.te+=dt;this.prox-=dt;if(this.prox<0){this.prox=2+Math.random()*3;this.pisca=.14}this.pisca=Math.max(0,this.pisca-dt);const SU=.46,DE=.44;
  if(this.e=='agua'&&this.te>this.espera&&!mochila){this.e='sobe';this.te=0;esguicho(l,this.x0(l),1)}
  else if(this.e=='sobe'&&this.te>SU){this.e='ar';this.te=0;const f=this.noAr;this.noAr=null;f?.()}
  else if(this.e=='ar'&&!this.seguro&&this.te>.55){this.e='desce';this.te=0}
  else if(this.e=='desce'&&this.te>DE){this.e='agua';this.te=0;this.lado*=-1;this.espera=this.pressa?.25:.9+Math.random()*.6;this.pressa=false;this.bateu=false}
  if(this.e=='desce'&&!this.bateu&&this.te>DE*.80){this.bateu=true;esguicho(l,(this.mira?this.mira[0]:l.px)-l.dx*this.lado*.9,1.25);somAgua?.()}
  const u=this.te;let h=0,g=0,f=0;if(this.e=='sobe'){const k=u/SU;h=1-(1-k)**2;g=mix(.95,.05,ss(.35,1,k));f=k*.42}else if(this.e=='ar'){h=1+.028*S(u*5);g=.07*S(u*4);f=.5+.0*u;f=mix(.42,.58,this.seguro?.5+.3*S(u*1.7):cl(u/.55))}else if(this.e=='desce'){const k=u/DE;h=1-k*k;g=mix(0,-1.15,ss(0,.6,k));f=mix(.58,1,k)}
  this.hh=h;this.gg=g;this.f=this.e=='desce'?mix(this.fa??.58,1,cl(u/DE)):f;if(this.e=='ar')this.fa=f}
 x0(l){return(this.mira?this.mira[0]:l.px)+l.dx*this.lado}
 // pulinho baixo, enquanto espera a criança escolher a bolha
 baixo(){const l=L;this.mira=[l.px,l.agua-46*l.pk]}
 pos(l){const m=this.mira;return[(m?m[0]:l.px)+l.dx*mix(1,-1,this.f)*this.lado,mix(l.agua+95*l.pk,m?m[1]:l.topo,this.hh)]}
 desenha(l){if(this.e=='agua')return;const[X,Y]=this.pos(l),k=l.pk,st=this.e=='ar'?0:.09,f=(x,y,o)=>{x=882-(x-365)*1.42;y=330+(y-560)*1.42;o[0]=x;o[1]=y;this.def(o,x,y);const a=this.gg,xx=(o[0]-882)*(1+st)*k*this.vira,yy=(o[1]-330)*(1-st)*k,c=Math.cos(a),s=S(a)*this.vira;o[0]=X+xx*c-yy*s;o[1]=Y+xx*s+yy*c};
  P.corte(l.agua+7*k);P.des('p3',f,{nx:26,ny:18});const g={nx:8,ny:8};if(this.pisca>0||this.feliz)P.des('p3_olho',f,g);if(this.fala){if(this.nivel<.13)P.des('p3_fecha',f,g);else if(this.nivel<.42)P.des('p3_meia',f,g)}P.corte(null)}
 // o lado em que ele olha acompanha o sentido do pulo
 get vira(){return this.lado>0?1:-1} set vira(v){}
}
let somAgua=null;export const aoSplash=f=>somAgua=f;
function esguicho(l,X,f){const k=l.pk;for(let i=0;i<22;i++){const a=-PI/2+(i/21-.5)*1.7+(Math.random()-.5)*.2,v=(330+Math.random()*330)*k*f;pt.push({n:'gota',x:X+(Math.random()-.5)*60*k,y:l.agua,vx:Math.cos(a)*v,vy:S(a)*v,g:1150*k,d:.75+Math.random()*.3,k:(.22+Math.random()*.34)*k,t:0,chao:l.agua+14*k})}for(let i=0;i<3;i++)pt.push({n:'anel',x:X,y:l.agua+4*k,vx:0,vy:0,g:0,d:.9,k:.5*k,t:-i*.13,cresce:2.6})}
export function estrelas(x,y,n=16){for(let i=0;i<n;i++){const a=i/n*2*PI,v=(180+Math.random()*320)*L.u;pt.push({n:'brilho',x,y,vx:Math.cos(a)*v,vy:S(a)*v-90*L.u,g:330*L.u,d:.7+Math.random()*.5,k:(.25+Math.random()*.4)*L.u,t:0,luz:1})}}
function folhas(x,y,n,z=1){for(let i=0;i<n;i++){const a=Math.random()*2*PI,v=(320+Math.random()*420)*L.u*z;pt.push({n:'folha',x:x+Math.cos(a)*130*L.u*z,y:y+S(a)*130*L.u*z,vx:Math.cos(a)*v,vy:S(a)*v-240*L.u,g:760*L.u,d:1.1+Math.random()*.5,k:(.45+Math.random()*.45)*L.u*(z<1?.7:1),t:0,a,va:(Math.random()-.5)*11})}}

// ------------------------------------------------ onde fica cada coisa, para qualquer tela
function lugarCapa(){const d=W/H>1.12;let bg,k,n,te,b,lo;
 if(d){const kb=Math.max(W/1672,H/941);k=Math.min(kb,H/900);const fy=H-(900-868)*k;let oy=cl(fy-868*kb,H-941*kb,0);bg={k:kb,x:(W-1672*kb)/2,y:oy};const w2=W/2/k,sb=Math.min(0,836+w2-14-1640),X=x=>W/2+(x-836)*k;const st=sb*.97,sn=sb*.80;
  n={k,x:X(690+sn),y:fy};te={k,x:X(1008+st),y:fy-10*k};b={k:k*.66,x:X(1407+sb),y:fy-150*k};const kl=Math.min(k,W*.96/1200);lo={k:kl,x:W/2,y:Math.max(174*k*.98,174*kl+6)}}
 else{const kb=Math.max(W/1500,H*.00136);bg={k:kb,x:W/2-760*kb,y:Math.min(0,.52*H-565*kb)};if(bg.y+941*kb<H)bg.y=H-941*kb;const kl=Math.min(W*.96/1190,H*.27/339),lh=339*kl;lo={k:kl,x:W/2,y:.035*H+lh/2};const kbt=Math.min(W*.46/478,H*.145/319);const by=H-.035*H-160*kbt;b={k:kbt,x:W/2,y:by};const fy=by-172*kbt,top=lo.y+lh/2+.02*H;k=Math.min(W*.95/600,(fy-top)/582);n={k,x:W/2-148*k,y:fy};te={k,x:W/2+150*k,y:fy-4*k}}
 return{d,bg,n,t:te,b,l:lo,u:k,fundo:'f1'}}
// tela deitada: a arte cobre tudo e o chão fica sempre à vista. cx e vao: o meio e a largura que precisam caber
function deitada(bg,cx,vao,chao=712){const kb=Math.max(W/1344,H/756)*1.05,kx=Math.min(kb,W/vao),pe=H<520?58:0,ka=Math.min(kb,kx,(H-pe)/(chao+24)),fy=H-Math.max(24*ka,pe);return{d:true,fundo:bg,u:ka,ka,bg:{k:kb,x:cl(W/2-cx*kb,W-1344*kb,0),y:cl(fy-chao*kb,H-756*kb,0)},em:(x,y,k,vira)=>({k:k*ka,x:W/2+(x-cx)*kx,y:fy-(chao-y)*ka,vira})}}
function empe(bg,cx,m){const kb=H*m/756;return{d:false,fundo:bg,u:W/420,bg:{k:kb,x:cl(W/2-cx*kb,W-1344*kb,0),y:H-756*kb},em:(x,y,k,vira)=>({k,x:x*W,y:y*H,vira})}}
// lugares durante o minigame: quem anda até onde, e onde ficam as coisas
const LM={
 cachorro:L=>L.d?{n:L.em(235,676,.80),t:L.em(1085,696,.80,-1),b:L.em(690,650,1.25,1),conchas:[470,690,910].map(x=>L.em(x,716,.80))}:{n:L.em(.17,.60,Math.min(W*.30/298,H*.24/589)),t:L.em(.83,.61,Math.min(W*.31/281,H*.17/376),-1),b:L.em(.50,.63,Math.min(W*.36/139,H*.20/168)),conchas:[.19,.5,.81].map(x=>L.em(x,.80,W*.29/170))},
 folha:L=>L.d?{b:L.em(240,668,1.30),n:L.em(1105,686,.86,-1),t:L.em(975,706,.84,-1),flores2:[425,548,671,794].map((x,i)=>L.em(x,706-(i%2)*14,.86))}:{b:L.em(.20,.62,Math.min(W*.36/166,H*.20/191)),n:L.em(.80,.60,Math.min(W*.32/337,H*.24/557),-1),t:L.em(.54,.615,Math.min(W*.30/250,H*.17/314),-1),flores2:[.15,.385,.615,.85].map((x,i)=>L.em(x,.835-(i%2)*.012,W*.24/190))},
 raposa:L=>L.d?{n:L.em(300,690,.80),t:L.em(425,710,.78),b:L.em(1085,680,1.25,1),tochas:[575,695,815,935].map((x,i)=>L.em(x,684-(i%2)*16,.86))}:{n:L.em(.15,.80,Math.min(W*.30/337,H*.24/557)),t:L.em(.42,.82,Math.min(W*.32/250,H*.18/314)),b:L.em(.78,.81,Math.min(W*.42/216,H*.22/209),1),tochas:[.14,.38,.62,.86].map((x,i)=>L.em(x,.565-(i%2)*.012,W*.21/170))}};
const LF={
 cachorro:()=>{if(W/H>1.12){const L=deitada('g4',690,900);return{...L,n:L.em(470,690,.86),t:L.em(700,708,.86),b:L.em(930,672,1.5,-1),coisa:L.em(840,722,1.5)}}const L=empe('g4',400,1.15),k=Math.min(W*.46/298,H*.33/589);return{...L,n:L.em(.45,.685,k),t:L.em(.235,.815,Math.min(W*.44/281,H*.23/376)),b:L.em(.74,.80,Math.min(W*.46/139,H*.27/168),-1),coisa:L.em(.52,.825,W*.13/52)}},
 folha:()=>{if(W/H>1.12){const L=deitada('g5',640,920);return{...L,n:L.em(870,696,.96,-1),t:L.em(650,712,.98,-1),b:L.em(375,664,1.5,1),flores:[[255,700],[480,718],[305,722],[520,650],[215,640],[1010,716],[760,728]].map(([x,y])=>L.em(x,y,.62))}}const L=empe('g5',440,1.15);return{...L,n:L.em(.66,.70,Math.min(W*.56/337,H*.35/557),-1),t:L.em(.75,.815,Math.min(W*.44/250,H*.23/314),-1),b:L.em(.27,.80,Math.min(W*.48/166,H*.27/191),1),flores:[[.08,.83],[.44,.84],[.25,.85],[.93,.70],[.50,.70],[.92,.86],[.60,.86]].map(([x,y])=>L.em(x,y,W*.13/115))}},
 raposa:()=>{if(W/H>1.12){const L=deitada('g2',690,860);return{...L,n:L.em(500,698,.96),t:L.em(715,712,.96),b:L.em(975,628,1.35,1)}}const L=empe('g2',330,1.15);return{...L,n:L.em(.70,.70,Math.min(W*.56/337,H*.35/557),-1),t:L.em(.24,.815,Math.min(W*.44/250,H*.23/314)),b:L.em(.74,.80,Math.min(W*.50/216,H*.27/209),1)}},
 elefante:()=>{if(W/H>1.12){const L=deitada('g3',705,1160,738);return{...L,n:L.em(250,676,.68),t:L.em(425,704,.78),b:L.em(625,706,1.12),e:L.em(965,612,1)}}const L=empe('g3',430,1.25);return{...L,e:L.em(.5,.625,Math.min(W/655,H*.42/558)),n:L.em(.18,.80,Math.min(W*.36/337,H*.24/557)),t:L.em(.43,.82,Math.min(W*.34/250,H*.17/314)),b:L.em(.79,.815,Math.min(W*.34/166,H*.19/191))}}};
function lugarPeixe(){const d=W/H>1.12;if(d){const L=deitada('g1',735,940);return{...L,n:L.em(500,700,.62),t:L.em(975,690,.62),px:W/2+18*L.ka,dx:52*L.ka,pk:L.ka*.86,agua:L.bg.y+448*L.bg.k,topo:Math.max(L.bg.y+185*L.bg.k,118*L.ka),hz:353}}
 const kb=Math.max(W/1217,H*.00086)*1.05,bg={k:kb,x:cl(W/2-760*kb,W-1217*kb,0),y:Math.min(0,.43*H-607*kb)};if(bg.y+1293*kb<H)bg.y=H-1293*kb;const k=Math.min(W*.97/825,H*.40/900),fy=.815*H;
 return{d,bg,n:{k,x:W*.5-190*k,y:fy},t:{k,x:W*.5+238*k,y:fy},px:W*.62,dx:.07*W,pk:Math.min(W*.44/233,H*.2/195),agua:bg.y+690*kb,topo:.305*H,u:k*1.4,fundo:'f2',hz:607}}

// ------------------------------------------------ fundo vivo: mar, folhas, barco e gaivotas
const G=(x,y,cx,cy,r)=>{const d=((x-cx)**2+(y-cy)**2)/(r*r);return d>4?0:Math.exp(-d*1.6)};
// mx: o mar só ondula entre essas colunas; cerca, placa, pedras e coqueiros ficam firmes
const VIDA={f1:{hz:565,ar:712,mx:[318,370,1490,1550],folha:[[150,130,190,150,200],[1610,140,150,1655,230]],flor:[[85,820,80],[1600,870,80]],mato:[[375,745,42],[450,905,50]],ave:[[488,383,34],[962,370,54],[1103,384,34],[1195,439,28]],barco:[411,545,52],sol:[1505,90]},
 g1:{hz:353,ar:462,mx:[425,470,800,865],folha:[[130,90,150,135,140],[1262,75,140,1270,120],[165,262,55,163,298],[1245,262,55,1245,300]],flor:[[75,680,70],[1268,680,70],[1300,466,42],[1172,502,38],[60,442,26]],mato:[[40,590,60],[1300,585,60],[270,720,45]],ave:[[413,189,32],[760,146,50],[817,198,28]],sol:[888,82],fraco:.45},
 g2:{folha:[[75,60,130,0,10],[1290,85,130,1344,30],[70,610,110,0,720],[1290,640,110,1344,740],[215,315,60,200,370]],flor:[[235,175,52],[673,185,34],[1160,165,52],[1292,460,50]],mato:[[1060,690,55],[250,700,50]],ave:[],luz:[[235,182,1],[673,188,.6],[1160,165,1],[737,368,.45],[1021,364,.45]],vaga:22},
 g3:{folha:[[80,640,120,0,740],[1262,630,120,1344,740],[120,40,130,60,0],[1240,40,130,1300,0],[300,20,90,330,0]],flor:[[145,378,26],[578,376,22]],mato:[[25,480,55]],ave:[],luz:[[520,60,1.6]],vaga:26},
 f2:{hz:607,ar:785,mx:[236,300,1070,1130],folha:[[150,110,260,150,190]],flor:[[60,1200,100],[1175,1220,90]],mato:[[275,825,34],[1165,810,55]],ave:[[727,150,60],[727,264,52]],barco:[195,580,55],sol:[1050,82]}};
const espelho=V=>({...V,mx:V.mx&&V.mx.map(x=>1344-x).reverse(),folha:V.folha.map(([x,y,r,a,b])=>[1344-x,y,r,1344-a,b]),flor:V.flor.map(([x,...r])=>[1344-x,...r]),mato:V.mato.map(([x,...r])=>[1344-x,...r]),ave:V.ave.map(([x,...r])=>[1344-x,...r]),luz:V.luz?.map(([x,...r])=>[1344-x,...r]),sol:V.sol&&[1344-V.sol[0],V.sol[1]]});
VIDA.g1.barco=[312,336,46];VIDA.f1.barco=null;VIDA.f2.barco=null;VIDA.g4={...espelho(VIDA.g1),barco:[1032,336,46]};VIDA.g5={...espelho(VIDA.g2),luz:null};
// ---- profundidade: o que está perto anda mais que o que está longe quando a câmera passeia
const PERTO={g1:[[0,215,0,560,.75],[1165,1344,0,480,.75],[0,130,520,756,1],[1140,1344,500,756,1],[880,1180,60,400,.22]],g2:[[0,260,0,620,.8],[1130,1344,0,520,.8],[770,1080,60,420,.30],[0,140,520,756,1],[1120,1344,520,756,1]],g3:[[0,90,0,640,.8],[1270,1344,0,640,.8],[130,560,60,480,.34],[820,1200,60,480,.38],[0,140,620,756,1],[1180,1344,620,756,1]],f1:[[0,300,0,820,.75],[1480,1672,0,820,.75]],f2:[[0,300,0,900,.75]]};
PERTO.g4=PERTO.g1.map(([a,b,...r])=>[1344-b,1344-a,...r]);PERTO.g5=PERTO.g2.map(([a,b,...r])=>[1344-b,1344-a,...r]);
const prof=(f,x,y)=>{const q=P.T[f].q,hz=VIDA[f].hz||q[3]*.55;let d=y<hz?.06+.10*(y/hz):.16+.72*(y-hz)/(q[3]-hz);for(const[a,b,c,e,v]of PERTO[f]||[]){const w=ss(a-70,a+30,x+(a<=0?200:0))*(1-ss(b-30,b+70,x-(b>=q[2]?200:0)))*ss(c-60,c+40,y+(c<=0?200:0))*(1-ss(e-40,e+60,y-(e>=q[3]?200:0)));d+=(v-d)*w}return d};
export const cam={x:0,y:0,ax:0,ay:0,z:1,zx:0,zy:0,foco:0};
function camera(dt){const calma=matchMedia('(prefers-reduced-motion:reduce)').matches?.25:1;cam.ax=(.62*S(t*.31)+.38*S(t*.17+1)+cam.foco)*calma;cam.ay=.5*S(t*.23+2)*calma;cam.x+=(cam.ax-cam.x)*Math.min(1,dt*1.6);cam.y+=(cam.ay-cam.y)*Math.min(1,dt*1.6)}
const passeio=()=>L?.bg&&cena.nome!='mapa'?24*L.bg.k:0;
// lugar de uma coisa no chão, já com o passeio da câmera
function anda(l){if(!L?.bg||l.solto)return l;const q=P.T[L.fundo].q,d=prof(L.fundo,cl((l.x-L.bg.x)/L.bg.k,0,q[2]),cl((l.y-L.bg.y)/L.bg.k,0,q[3])),A=passeio();return{...l,x:l.x-cam.x*d*A,y:l.y-cam.y*d*A*.35}}
// pontos do fundo: o que mexe em cada um é calculado uma vez só
const PF={};function pontos(f){if(PF[f])return PF[f];const V=VIDA[f],q=P.T[f].q,R=[],nx=88,ny=56,add=(a,...z)=>z[0]>.012&&a.push(z);for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const x=i/nx*q[2],y=j/ny*q[3],a=[];
  if(V.mx&&y>V.hz+4&&y<V.ar+30)add(a,ss(V.hz+4,V.hz+50,y)*(1-ss(V.ar,V.ar+30,y))*ss(V.mx[0],V.mx[1],x)*(1-ss(V.mx[2],V.mx[3],x)),0);
  for(const[cx,cy,r,px,py]of V.folha)add(a,G(x,y,cx,cy,r)*ss(8,70,Math.hypot(x-px,y-py)),1,cx,cy);for(const[cx,cy,r]of V.flor)add(a,G(x,y,cx,cy,r),2,cx);for(const[cx,cy,r]of V.mato)add(a,G(x,y,cx,cy,r)*ss(cy+r*.8,cy-r*.5,y),3,cx);V.ave.forEach(([cx,cy,r],k)=>add(a,G(x,y,cx,cy,r),4,cx,k));if(V.barco)add(a,G(x,y,...V.barco),5,V.barco[0],V.barco[1]);R.push([prof(f,x,y),a])}return PF[f]=R}
function fundo(l){const V=VIDA[l.fundo],{k,x:ox,y:oy}=l.bg,Q=pontos(l.fundo),A=passeio(),BQ=P.T[l.fundo].q;let n=0;P.des(l.fundo,(x,y,o)=>{const[d,a]=Q[n++];let X=x,Y=y;for(const[w,q,cx,cy]of a){if(q==0){X+=w*(4.5*S(y*.085+t*1.7)+2.5*S(y*.21-t*2.3));Y+=w*3.2*S(x*.017+t*1.5+y*.03)}
   else if(q==1){X+=w*11*S(t*1.1+cy*.01)+w*3*S(t*2.7+cx);Y+=w*7*S(t*1.4+cx)}else if(q==2){X+=w*7*S(t*1.3+cx);Y+=w*4*S(t*1.7+cx)}else if(q==3)X+=w*8*S(t*1.9+cx);
   else if(q==4){X+=w*14*S(t*.6+cy*2);Y+=w*(9*S(t*.9+cy)+.25*Math.abs(x-cx)*S(t*5+cy*1.7))}else{const g=.05*S(t*1.4);X+=w*(-(y-cy)*g+6*S(t*.35));Y+=w*((x-cx)*g+3*S(t*1.9))}}
  o[0]=ox+X*k-cam.x*d*A;o[1]=oy+Y*k-cam.y*d*A*.35;if(x<=0)o[0]=Math.min(o[0],-2);else if(x>=BQ[2])o[0]=Math.max(o[0],W+2);if(y<=0)o[1]=Math.min(o[1],-2);else if(y>=BQ[3])o[1]=Math.max(o[1],H+2)},{nx:88,ny:56});
 if(V.luz)V.luz.forEach(([x,y,r],i)=>P.fig('luz',ox+x*k,oy+y*k,k*r*(.95+.07*S(t*3.1+i*2)),0,{luz:1,a:.30+.08*S(t*4.3+i)}));
 for(let i=0;i<(V.vaga||0);i++){const a=S(t*1.3+i*2.1);if(a>0)P.fig('faisca',ox+((i*.618%1)*1344+26*S(t*.5+i))*k,oy+(150+(i*.37%1)*480+20*S(t*.8+i*3))*k,k*.42*a,0,{luz:1,a:.8*a})}
 if(!V.sol)return;const[sx,sy]=V.sol,X=ox+sx*k,Y=oy+sy*k,lz=V.fraco||1;P.fig('raios',X,Y,k*(1.25+.06*S(t*1.3))*lz**.3,t*.06,{luz:1,a:(.30+.08*S(t*1.7))*lz});P.fig('luz',X,Y,k*2.1*lz**.3,0,{luz:1,a:(.22+.06*S(t*2.1))*lz});
 // brilhos no mar
 for(let i=0;i<16;i++){const a=S(t*1.5+i*2.4);if(a>0){const bx=(i*.618%1)*P.T[l.fundo].q[2],by=V.hz+14+(i*.37%1)*(V.ar-V.hz-50);P.fig('brilho',ox+bx*k,oy+by*k,k*.30*a,0,{luz:1,a:.85*a})}}}

// ------------------------------------------------ vida em volta: nuvem, siri, borboleta, folha que cai
const BG=(x,y)=>{const l=L.bg,q=P.T[L.fundo].q,d=prof(L.fundo,cl(x,0,q[2]),cl(y,0,q[3])),A=passeio();return[l.x+x*l.k-cam.x*d*A,l.y+y*l.k-cam.y*d*A*.35,l.k]};
function borboleta(i,cor,x0,y0,rx,ry){const v=t*(.33+.05*i)+i*2,bx=x0+rx*S(v)+30*S(v*3.1),by=y0+ry*S(v*1.7+i)+14*S(t*3+i),[X,Y,k]=BG(bx,by),e=k*.40,ab=.25+.75*Math.abs(S(t*9+i*2)),g=.25*Math.cos(v),c=Math.cos(g),n=S(g);for(const l of[-1,1])P.des('as_'+cor,(x,y,o)=>{x*=l*ab*e;y*=e;o[0]=X+x*c-y*n;o[1]=Y+x*n+y*c});P.fig('asaC',X,Y,e,g)}
const siri={x:.5,al:.3,v:0,es:2,d:1};function oSiri(dt,a,b,y){siri.es-=dt;if(siri.es<0){if(siri.v){siri.v=0;siri.es=1+Math.random()*3}else{siri.al=Math.random();siri.v=1;siri.es=9}}if(siri.v){const d=siri.al-siri.x;siri.x+=Math.sign(d)*Math.min(Math.abs(d),dt*.16);if(Math.abs(d)<.01){siri.v=0;siri.es=1+Math.random()*3}}const[X,Y,k]=BG(a+(b-a)*siri.x,y),p=siri.v?Math.abs(S(t*16)):0;P.fig('sombra',X,Y+17*k,k*.26,0,{a:.5},k*.05);P.fig('siri',X,Y-p*7*k,k*.62,(siri.v?.10*S(t*16):.05*S(t*2)),{},k*.62*(1+.05*S(t*3)))}
const cai=Array.from({length:9},(_,i)=>({f:(i*.618)%1,v:.045+.03*((i*.37)%1),i}));
function folhasCaindo(n,tex,cor){for(const c of cai.slice(0,n)){const u=(c.f+t*c.v)%1,x=((c.i*.271+.06*S(t*.7+c.i)+u*.22)%1)*W,y=(u*1.15-.08)*H,e=L.u*(tex=='petala'?.8:.34)*(1+.5*((c.i*.53)%1));P.des(tex,(a,b,o)=>{const g=t*.9*(c.i%2?1:-1)+c.i,cs=Math.cos(g),sn=S(g);a*=e*(.35+.65*Math.abs(S(t*1.7+c.i)));b*=e;o[0]=x-cam.x*30*L.u+a*cs-b*sn;o[1]=y+a*sn+b*cs},{a:.92,cor})}}
function nuvem(i,x0,x1,y,e,v){const u=(i*.37+t*v)%1,[X,Y,k]=BG(x0+(x1-x0)*u,y+4*S(t*.4+i));P.fig('nuvem',X,Y,k*e,0,{a:.82*S(cl(u)*PI)**.6,cor:L.fundo=='g4'?[1,.95,.84]:[1,1,1]},k*e*.86)}
// atrás dos personagens
function vidaAtras(dt){const f=L.fundo;if(f=='g1'){nuvem(0,300,900,235,.62,.012);nuvem(1,330,860,120,.8,.009);oSiri(dt,330,1010,585)}else if(f=='g4'){nuvem(0,440,1040,215,.62,.012);nuvem(1,480,1010,120,.75,.009);oSiri(dt,380,1040,575)}else if(f=='f2'){nuvem(0,250,950,300,1.1,.011)}else if(f=='g5'||f=='g2'){borboleta(0,'rosa',f=='g2'?330:980,330,170,70);borboleta(1,'amarela',f=='g2'?640:560,250,240,60)}else if(f=='g3'){borboleta(0,'azul',300,330,190,80);borboleta(1,'rosa',760,210,200,70)}}
const FRENTE={g1:['pf1','pd1'],g4:['pf1','pd1'],f1:null,f2:['pf1','pd1'],g2:['pf2','pd2'],g5:['pf2','pd2'],g3:['pf3','pd3']};
// na frente de tudo: folhagem grande nos cantos, que anda mais que o resto
function vidaFrente(dt){const F=FRENTE[L.fundo];if(!F)return;if(L.fundo=='g5')folhasCaindo(6,'petala');else if(L.fundo=='g3'||L.fundo=='g2')folhasCaindo(L.fundo=='g3'?7:4,'folha');if(L.fundo=='g1'||L.fundo=='g4')borboleta(2,'amarela',L.fundo=='g1'?1120:220,430,120,60);
 const k=L.d?H*.36/236:Math.min(W*.36/240,H*.17/236);F.forEach((n,i)=>{const q=P.T[n].q,X0=i?W:0,Y0=H,sx=i?q[0]+q[2]:q[0];P.des(n,(x,y,o)=>{const h=cl((q[1]+q[3]-y)/q[3]),a=x-sx,b=y-(q[1]+q[3]);o[0]=X0+a*k-(cam.x*44+(i?-26:26))*k+(13*S(t*1.15+i*2)+6*S(t*2.3+x*.02))*k*h**1.5;o[1]=Y0+b*k+(16-cam.y*14)*k+4*S(t*1.6+x*.03+i)*k*h},{nx:14,ny:14})})}
// ------------------------------------------------ coisas dos minigames
// {n, em():{x,y,k}, dx,dy (em unidades da coisa), e, ex, a, al, z:-1 atrás, 0 pela altura, 1 na frente}
let OB=[];export const poe=o=>{const q={dx:0,dy:0,e:1,ex:1,a:0,al:1,z:0,t:0,...o};OB.push(q);return q};export const tira=o=>{OB=OB.filter(q=>q!=o)};export const limpa=()=>{OB=[];noite=null};export const lugares=()=>L;
const lob=o=>{const l=o.em?o.em():{x:o.x,y:o.y,k:o.k};return o.solto?l:anda(l)};export const ondeOb=o=>{const l=lob(o);return[l.x+o.dx*l.k,l.y+o.dy*l.k,l.k]};
function desOb(o,dt){o.t+=dt;o.passo?.(o,dt);if(o.e<=.01||o.al<=0)return;const l=lob(o),X=l.x+o.dx*l.k,Y=l.y+o.dy*l.k,k=l.k*o.e;if(o.des)return o.des(o,X,Y,k,l);if(o.sombra)P.fig('sombra',X,l.y,k*o.sombra,0,{a:.5*cl(1+o.dy/500)},k*o.sombra*.2);P.fig(o.n,X,Y,k*o.ex,o.a,{a:o.al,cor:o.cor,luz:o.luz},k)}
function desSino(X,Y,k,a,corda=1){const s=S(a),c=Math.cos(a);if(corda){const q=200*k;P.des('corda',(x,y,o)=>{const u=(y-200)*k;o[0]=X-s*u*.25+x*k*.8;o[1]=Y+u},{nx:1,ny:6})}P.fig('sino',X-s*100*k,Y+c*100*k,k,a)}
export const D2={
 sino(o,X,Y,k){o.b*=.994;desSino(X,Y,k,o.b*S(o.t*6),1);if(o.orb)for(let i=0;i<4;i++)if(o.orb>i){const a=o.t*(o.festa?3:1)+i*PI/2,r=(o.festa?150:125)*k;P.fig('som_'+i,X+r*Math.cos(a),Y+100*k+r*.62*S(a),k*.36,0)}},
 bolha(o,X,Y,k){const w=1+.045*S(o.t*2.6),h=1-.045*S(o.t*2.6);if(o.brilha)P.fig('luz',X,Y,k*(1.25+.15*S(t*6)),0,{luz:1,a:.75});if(o.ob)P.fig('ob_'+o.ob,X,Y,k*.72,.13*S(o.t*1.7));P.fig('bolha',X,Y,k*w,.2*S(o.t*.8),{a:o.al},k*h)},
 flor(o,X,Y,k){const b=.07*S(o.t*1.6+o.i)+o.b*.10*S(o.t*17),h=150*(1+.10*o.b),HX=X+S(b)*h*k,HY=Y-Math.cos(b)*h*k;if(o.brilha||o.b>.1)P.fig('luz',HX,HY,k*(1.1+.5*o.b),0,{luz:1,a:o.brilha?.6+.2*S(t*6):.65*o.b});P.des('haste',(x,y,o2)=>{const u=cl(-y/150,0,1);o2[0]=X+(x+S(b)*h*u*u)*k;o2[1]=Y+(y*(1+.10*o.b*u))*k},{nx:2,ny:10});P.fig((o.b>.35?'fl2_':o.b>.08||o.t%5>4.6?'fl1_':'fl_')+o.cor2,HX,HY,k*(1+.24*o.b),b*1.6,{},k*(1+.24*o.b))},
 tocha(o,X,Y,k){P.fig('sombra',X,Y+3*k,k*.42,0,{a:.6},k*.09);P.fig('tocha',X,Y,k);if(o.f>0){const e=cl(mola(o.f),0,1.2);o.f+=1/60;chamaEm(X,Y-150*k,k*.62*e,o.i)}},
};
function chamaEm(X,Y,k,z=0){P.des('fogo',(x,y,o)=>{const u=(505-y)/105,h=cl(u);if(y>505)y=505;o[0]=X+((x-268)*(1+.05*S(t*8+z))+12*h*h*S(t*7+y*.05+z))*k;o[1]=Y+(y-505)*(1+.08*S(t*10+z)+.05*S(t*17))*k},{nx:8,ny:12});P.fig('luz',X,Y-30*k,k*2.2,0,{luz:1,a:.35+.06*S(t*13+z)})}
export function explode(x,y,k,cor){for(let i=0;i<16;i++){const a=i/16*2*PI,v=(170+Math.random()*260)*k;pt.push({n:'gota',x,y,vx:Math.cos(a)*v,vy:S(a)*v-60*k,g:760*k,d:.6+Math.random()*.4,k:(.16+Math.random()*.2)*k,t:0,sol:1})}pt.push({n:'onda',x,y,vx:0,vy:0,g:0,d:.45,k:.5*k,cresce:1.4,t:0,luz:1})}
export function faiscas(x,y,n,k){for(let i=0;i<n;i++)pt.push({n:'faisca',x:x+(Math.random()-.5)*20*k,y:y+(Math.random()-.5)*20*k,vx:(Math.random()-.5)*120*k,vy:(Math.random()-.6)*120*k,g:120*k,d:.4+Math.random()*.4,k:(.4+Math.random()*.5)*k,t:0,luz:1})}
export function explodeFogo(x,y,k){faiscas(x,y,22,k*2.2);pt.push({n:'luz',x,y,vx:0,vy:0,g:0,d:.5,k:2.2*k,t:0,luz:1})}
export const limpaObs=()=>{OB=[]},murcha=()=>{for(const c of coisas)c.some=1};
export function areiaVoa(x,y,k,n=8){for(let i=0;i<n;i++)pt.push({n:'areia',x:x+(Math.random()-.5)*50*k,y,vx:(Math.random()-.5)*360*k,vy:-(120+Math.random()*300)*k,g:1100*k,d:.7,k:(.10+Math.random()*.2)*k,t:0})}
const FCOR=[[1,.35,.55],[1,.80,.10],[.25,.72,1],[.70,.42,1],[.35,.88,.35]];
export function fogosArt(){for(let i=0;i<8;i++)setTimeout(()=>{if(!L)return;const x=W*(.12+.76*Math.random()),y=H*(.10+.28*Math.random()),cor=FCOR[i%5],u=L.u;for(let q=0;q<22;q++){const a=q/22*2*PI,v=(q%2?330:200)*u;pt.push({n:'brilho',x,y,vx:Math.cos(a)*v,vy:S(a)*v,g:170*u,d:1+Math.random()*.4,k:(.5+Math.random()*.35)*u,a:a,va:3,t:0,cor:q%4==1?[1,1,.75]:cor})}pt.push({n:'luz',x,y,vx:0,vy:0,g:0,d:.4,k:.8*u,t:0,luz:1})},i*240)}
// a noite: um pano escuro com buracos onde há luz
let noite=null,panoN=null;export const escurece=()=>{noite={a:0,al:1,luzes:[]}},clareia=()=>{if(noite)noite.al=0};export const luzDaNoite=f=>noite?.luzes.push({f,e:0});
function aNoite(dt){if(!noite)return;noite.a+=(noite.al-noite.a)*Math.min(1,dt*1.7);if(!noite.al&&noite.a<.01){noite=null;return}const w=160,h=Math.max(60,Math.round(160*H/W)),r=w/W;panoN??=document.createElement('canvas');if(panoN.width!=w||panoN.height!=h){panoN.width=w;panoN.height=h}const c=panoN.getContext('2d');c.globalCompositeOperation='source-over';c.clearRect(0,0,w,h);c.fillStyle=`rgba(10,16,58,${.80*noite.a})`;c.fillRect(0,0,w,h);c.globalCompositeOperation='destination-out';
 const buraco=(x,y,R,a)=>{x*=r;y*=r;R*=r;const g=c.createRadialGradient(x,y,0,x,y,R);g.addColorStop(0,`rgba(0,0,0,${a})`);g.addColorStop(.55,`rgba(0,0,0,${a*.8})`);g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(x-R,y-R,2*R,2*R)};for(const[a,l]of[[N,'n'],[T,'t'],[X,'b']])if(a){const q=anda(onde(l));buraco(q.x,q.y-a.alt*q.k*.5,a.alt*q.k*(l=='b'?1.05:.85),l=='b'?.85:.62)}for(const z of noite.luzes){z.e+=(1-z.e)*Math.min(1,dt*4);const[x,y,R]=z.f();buraco(x,y,R*z.e*(1+.04*S(t*9+x)),1)}
 if(!P.T.noite)P.tex('noite',panoN,[0,0,1,1]);else P.muda('noite',panoN);P.des('noite',(x,y,o)=>{o[0]=x*W;o[1]=y*H})}
// ------------------------------------------------ mudança de lugar: cada um anda até o lugar do minigame e volta
let mini=0,miniAlvo=0;const onde=q=>{const a=L[q],M=L.m?.[q];if(!a||!M||!mini)return a;const e=mini*mini*(3-2*mini);return{x:mix(a.x,M.x,e),y:mix(a.y,M.y,e),k:mix(a.k,M.k,e),vira:e<.5?a.vira:M.vira}};
export const arruma=v=>new Promise(ok=>{miniAlvo=v;const f=()=>mini==miniAlvo?ok():setTimeout(f,50);f()});
function muda(dt){if(mini==miniAlvo){for(const a of[N,T,X])if(a)a.vm=0;return}const s0=Math.sign(miniAlvo-mini);mini=cl(mini+s0*dt/1.25);for(const[a,q]of[[N,'n'],[T,'t'],[X,'b']])if(a&&L.m?.[q])a.vm=mini==miniAlvo?0:Math.sign((L.m[q].x-L[q].x)*s0)*280}
export const ondeAtor=q=>{const l=anda(onde(q));return[l.x,l.y,l.k]};
// ------------------------------------------------ mapa
let fm=[0,0,0];export const falaMapa=(...a)=>fm=a;let mp=null;const LG=['p3','c3_cab','f3_cab','r3_cab','e3'];
function lugarMapa(){const q=W/H>1.12?'d':'p',m=MP[q],k=Math.max(W/m.w,H/m.h),x=(W-m.w*k)/2,y=(H-m.h*k)/2;return{d:q=='d',q,m,u:k*(q=='d'?1:.9),k,x,y,T:trilhaDe(m)}}
export function montaMapa(de,visto){mp={i:de,u:de,vai:null,visto,sons:visto,voa:null,sb:.12,psi:0,psiA:0,n:N3(),te:T3(),gi:0,sob:0};for(const a of[mp.n,mp.te]){a.anima=.5;a.manias=['olha','rir'];a.quieto=1}}
export const andaMapa=(ate,pisou)=>new Promise(ok=>{mp.vai={ate,ok};mp.n.pisou=pisou});export const sinoMapa=(b,voa)=>{mp.sbA=b;if(voa!=null)mp.voa=voa},psiuMapa=v=>{mp.psiA=v},pertoSino=z=>{cam.z1=z;if(z>1)[cam.zx,cam.zy]=[L.x+L.m.sino[0]*L.k,L.y+(L.m.sino[1]+60)*L.k]};export const ondeLugar=i=>{const[x,y]=L.m.p[i];return[L.x+x*L.k,L.y+y*L.k,70*L.k]};
export function chegaPerto(i){const[x,y]=ondeLugar(i);cam.z1=2.6;cam.zx=x;cam.zy=y}
function quadroMapa(dt){const n='mapa_'+L.q,E=.5*Math.min(2,Math.max(1,D*L.k/.5))*1;if(!P.T[n]){const s=Math.min(1.5,Math.max(.8,L.k*D)),c=document.createElement('canvas');c.width=L.m.w*s;c.height=L.m.h*s;mapa(c.getContext('2d'),L.q,s);P.tex(n,c,[0,0,L.m.w,L.m.h])}const M=(x,y)=>[L.x+x*L.k,L.y+y*L.k];
 P.des(n,(x,y,o)=>{o[0]=L.x+x*L.k;o[1]=L.y+y*L.k});for(let i=0;i<14;i++){const a=S(t*1.4+i*2.3);if(a>0){const z=[[.03,.1],[.1,.06],[.3,.07],[.55,.05],[.8,.06],[.96,.3],[.97,.6],[.9,.93],[.7,.95],[.5,.96],[.25,.95],[.05,.9],[.03,.6],[.04,.35]][i],[X,Y]=M(z[0]*L.m.w,z[1]*L.m.h);P.fig('brilho',X,Y,L.k*.4*a,0,{luz:1,a})}}
 const m=mp;if(m.vai){const d=m.vai.ate-m.u;m.u+=Math.sign(d)*Math.min(Math.abs(d),dt/3.1);if(Math.abs(m.vai.ate-m.u)<1e-4){m.u=m.vai.ate;const f=m.vai.ok;m.vai=null;f()}}
 const em=u=>{if(u<0){const[a,b]=L.m.cais,p=L.m.p[0];return[mix(p[0],a,-u),mix(p[1],b,-u)]}const z=cl(u,0,4)*40,i=Math.min(159,Math.floor(z)),f=z-i,a=L.T[i],b=L.T[i+1];return[mix(a[0],b[0],f),mix(a[1],b[1],f)]};
 L.m.p.forEach(([x,y],i)=>{const[X,Y]=M(x,y),ab=i<=m.visto,p=i==Math.round(m.vai?m.vai.ate:m.u)?1+.05*S(t*4):1,k=L.k*p;if(i==(m.vai?m.vai.ate:-1))P.fig('luz',X,Y,k*(1.1+.12*S(t*5)),0,{luz:1,a:.8});P.fig(ab?'marca':'marcaT',X,Y,k*.92,0,{},k*.92);const q=P.T[LG[i]].q,z=78/Math.max(q[2],q[3])*k,b=.06*S(t*2+i);P.des(LG[i],(a,b2,o)=>{a=(a-q[0]-q[2]/2)*z;b2=(b2-q[1]-q[3]/2)*z;const c=Math.cos(b),s2=S(b);o[0]=X+a*c-b2*s2;o[1]=Y+a*s2+b2*c},{cor:ab?[1,1,1]:[.16,.22,.36],a:ab?1:.85});if(!ab)P.fig('ponto',X,Y,k*.50,0)});
 // o Grande Sino e os sons que ainda estão perdidos
 {const[bx,by]=M(...L.m.sino),k=L.k*.62;if(m.voa!=null)m.voa+=dt;m.sb+=((m.sbA||0)-m.sb)*Math.min(1,dt*1.5);desSino(bx,by-70*k,k,m.sb*S(t*7),0);
  for(let i=0;i<4;i++){if(i<m.sons)continue;const c=M(L.m.p[i][0],L.m.p[i][1]-118),v=m.voa==null?1:cl((m.voa-i*.45)/1.5),e=v*v*(3-2*v);if(m.voa!=null&&m.voa<0)continue;const X=mix(bx,c[0],e),Y=mix(by,c[1],e)-S(e*PI)*230*L.k+7*L.k*S(t*2.2+i),z=L.k*(.56+.04*S(t*3+i))*(m.voa==null?1:Math.min(1,.3+v*2));P.fig('som_'+i,X,Y,z,.12*S(t*1.5+i));if(v>0&&v<1&&Math.random()<dt*30)faiscas(X,Y,1,L.k*1.6)}}
 // alguém espia atrás da moita
 m.psi+=(m.psiA-m.psi)*Math.min(1,dt*6);if(m.psi>.02){const[X,Y]=M(...L.m.moita),k=L.k*.42;P.fig('psiu',X,Y+(70-165*m.psi)*k,k*.72,.06*S(t*3),{cor:[.42,.36,.78],a:cl(m.psi*1.6)});P.fig('ob_moita',X,Y+8*k,k*1.25)}
 // os dois na bicicleta azul
 const P0=em(m.u),dl=m.vai?Math.sign(m.vai.ate-m.u):1,Pf=em(m.u+.06*dl),lado=m.vai?Math.sign(Pf[0]-P0[0])||m.lado||1:m.lado||1,anda=m.vai?1:0;m.lado=lado;m.lv=(m.lv??lado)+(lado-(m.lv??lado))*Math.min(1,dt*9);m.vel=(m.vel||0)+(anda-(m.vel||0))*Math.min(1,dt*5);const inc=anda?cl(Math.atan2(Pf[1]-P0[1],Math.abs(Pf[0]-P0[0])),-.30,.30):0;m.inc=(m.inc||0)+(inc-(m.inc||0))*Math.min(1,dt*6);
 for(const a of[m.n,m.te])a.passo(dt);m.te.fala=fm[0];m.n.fala=fm[1];m.te.nivel=m.n.nivel=fm[2];const ds=m.vai?0:m.u<0?30:86;m.ds=(m.ds??ds)+(ds-(m.ds??ds))*Math.min(1,dt*4);const pb=M(P0[0]+(m.u<0?58:0),P0[1]+(m.u<0?-16:18)+m.ds);bicicleta(m,dt,pb[0],pb[1],L.k*(L.d?.34:.37));
 // nuvens passeando sobre o mapa
 for(const[i,x,y,e]of L.d?[[0,.1,.13,1.3],[1,.93,.86,1.2],[2,.5,.06,1]]:[[0,.12,.06,1.4],[1,.9,.93,1.3],[2,.85,.10,1.1]]){const[X,Y]=M(x*L.m.w+40*S(t*.22+i*2),y*L.m.h+10*S(t*.3+i));P.fig('sombra',X+18*L.k,Y+60*L.k,L.k*e*.8,0,{a:.18},L.k*e*.3);P.fig('nuvem',X,Y,L.k*e)}}

// a bicicleta: rodas e pedais giram, as pernas acompanham e o conjunto balança
function bicicleta(m,dt,X,Y,k){m.gi+=dt*m.vel*7.5;const g=m.gi,lv=Math.abs(m.lv)<.3?.3*Math.sign(m.lv||1):m.lv,a=m.inc+.018*S(t*2.1)*(1-m.vel),qu=(5*Math.abs(S(g*1.0))+3*S(g*2.3))*m.vel,c=Math.cos(a),s=S(a),n=m.n,te=m.te;P.fig('sombra',X,Y,k*2.0,0,{a:.5},k*.26);
 const G=(x,y,o)=>{const X0=x*c-y*s,Y0=x*s+y*c;o[0]=X+X0*k*lv;o[1]=Y+(Y0-qu)*k},fig=(nm,x0,y0,r=0,z=1,op={})=>{const cs=Math.cos(r),sn=S(r);P.des(nm,(x,y,o)=>{x*=z;y*=z;G(x0+x*cs-y*sn,y0+x*sn+y*cs,o)},op)};
 // membro preso por uma ponta: (px,py) é a articulação dentro do desenho
 const osso=(nm,x0,y0,r,px,py)=>{const cs=Math.cos(r),sn=S(r);P.des(nm,(x,y,o)=>{x-=px;y-=py;G(x0+x*cs-y*sn,y0+x*sn+y*cs,o)})},pe=f=>{const z=g+f,p=[PEDAL[0]+42*S(z),PEDAL[1]+42*Math.cos(z)],q=[BANCO[0]+14,BANCO[1]-14],l=perna(q,[p[0]-14,p[1]-14]);return{pedal:()=>osso('bi_ped',PEDAL[0],PEDAL[1],-z,0,-0),perna(){osso('bi_canela',l.j[0],l.j[1],l.k,-14,-75);osso('bi_coxa',q[0],q[1],l.c,0,-55)}}},A=pe(PI),B=pe(0);
 A.pedal();A.perna();for(const[x,y]of RODA)fig('bi_roda',x,y,g*1.3);fig("bi_quadro",0,-200,0);
 // peça de um personagem sentado: (ax,ay) da arte cai em (bx,by) da bicicleta
 const senta=(at,ax,ay,bx,by,z,corte,bra)=>{const f=.030*S(g*2)*m.vel+.015*S(t*2.2),cs=Math.cos(f),sn=S(f),pl=(x,y,o)=>{x=(x-ax)*z;y=(y-ay)*z;G(bx+x*cs-y*sn,by+x*sn+y*cs,o)},gir=([px,py],r,vol)=>{const c2=Math.cos(r),s2=S(r);return(x,y,o)=>{if(vol){o[0]=x;o[1]=y;vol(o);x=o[0];y=o[1]}x-=px;y-=py;pl(px+x*c2-y*s2,py+x*s2+y*c2,o)}};
  P.des(corte||at.n,pl,{nx:2,ny:2});P.des(at.n+'_br',gir(at.pb,bra));const q=P.T[at.n+'_cab'].q,cab=gir(at.pc,at.cR*.7,o=>redondo(o,q,cl(at.yR,-.6,.6),cl(at.pR,-.4,.4),.4)),mm={nx:14,ny:12};P.des(at.n+'_cab',cab,mm);if(at.olhosFechados())P.des(at.n+'_olho',cab,mm);if(at.fala){const v=at.nivel;if(v<.13)P.des(at.n+'_fecha',cab,mm);else if(v<.42)P.des(at.n+'_meia',cab,mm)}};
 senta(te,690,690,-176,-216,1.06,null,.10+.10*S(t*3)*(te.fala?2:.5));senta(n,474,560,BANCO[0]+18,BANCO[1]-8,.88,'n3_tr',.42+.03*S(g*2));B.pedal();B.perna()}

// ------------------------------------------------ peças da capa
const bot={ap:0,v:0,vv:0,ido:-1};
function logo(l,e){const z=1-Math.exp(-5*e)*Math.cos(e*9),{k}=l,Y=l.y-(1-cl(z,0,1.2))*l.y*2.4+5*k*S(t*1.4),a=.010*S(t*1.1);
 // luz que corre em volta da placa
 for(const s of[0,PI])for(let i=0;i<30;i++){const u=t*1.15+s-i*.055,x=l.x+S(u)*640*k,y=Y+Math.cos(u)*150*k+S(u*3)*14*k;if(Math.cos(u)<.25||i%2==0)P.fig('faisca',x,y,k*(1.05-i*.028),0,{luz:1,a:(1-i/30)*.75})}
 P.des('l1',(x,y,o)=>{const X=x-868,Yy=y-174;const c=Math.cos(a),s=S(a);o[0]=l.x+(X*c-Yy*s)*k;o[1]=Y+(X*s+Yy*c)*k},{nx:48,ny:16,brilho:[(t%4.5)*1.1-.4,.09,.55]});
 for(let i=0;i<7;i++){const a=S(t*1.8+i*1.9);if(a>0)P.fig('brilho',l.x+[-590,-430,-130,130,330,520,600][i]*k,Y+[60,-125,140,-135,130,-110,70][i]*k,k*.7*a,t*.3,{luz:1,a})}}
function botao(l,dt){const{k,x,y}=l;bot.vv+=((bot.ap?-.16:0)-bot.v)*420*dt-bot.vv*13*dt;bot.v+=bot.vv*dt;let e=1+.028*S(t*3.6)+bot.v,gx=.03*S(t*1.8);P.fig('sombra',x,y+146*k,k*1.45,0,{a:.5},k*.30);P.fig('luz',x,y,k*(2.1+.12*S(t*3.6)),0,{luz:1,a:.20+.12*S(t*3.6)+(bot.ido>=0?.5:0)});
 P.des('b1',(X,Y,o)=>{X-=1407;Y-=687;const r=Math.hypot(X,Y),f=ss(150,235,r),a=Math.atan2(Y,X),z=e+f*(-bot.v*1.6+.03*S(t*3+a*5));const g=gx*f+(f?.02*S(t*2.4+a*7)*f:0),c=Math.cos(g),s=S(g);o[0]=x+(X*c-Y*s)*z*k;o[1]=y+(X*s+Y*c)*z*k},{nx:30,ny:22,brilho:[(t%3)*1.3-.5,.10,.5]});
 // ondas que chamam o toque
 for(let i=0;i<2;i++){const u=(t*.55+i*.5)%1;P.fig('onda',x,y,k*(1.18+u*.42),0,{luz:1,a:(1-u)*.5})}}

// ------------------------------------------------ roda
export const cena={nome:null,e:0};export let N=null,T=null,X=null,E=null;let coisas=[],fogo=-1,foco=null;let ult=0,rodando=false,mochila=null,kombiFim=null;
export async function monta(cv){P=new Palco(cv);await P.carrega('arte/');const R=(n,s,f)=>P.pinta(n,s,s,c=>{c.translate(s/2,s/2);f(c)}),rad=(c,r,L)=>{const g=c.createRadialGradient(0,0,0,0,0,r);for(const[a,b]of L)g.addColorStop(a,b);c.fillStyle=g;c.fillRect(-r,-r,2*r,2*r)};
 P.pinta('sombra',256,256,c=>{c.translate(128,128);rad(c,128,[[0,'rgba(92,52,20,.85)'],[.62,'rgba(92,52,20,.62)'],[1,'rgba(92,52,20,0)']])});R('luz',256,c=>rad(c,128,[[0,'rgba(255,250,200,1)'],[.4,'rgba(255,240,150,.45)'],[1,'rgba(255,230,120,0)']]));R('faisca',64,c=>rad(c,32,[[0,'rgba(255,255,255,1)'],[.25,'rgba(240,255,140,.9)'],[.55,'rgba(120,230,255,.35)'],[1,'rgba(80,200,255,0)']]));
 R('raios',512,c=>{for(let i=0;i<16;i++){c.rotate(PI/8);const g=c.createLinearGradient(0,0,256,0);g.addColorStop(0,'rgba(255,245,200,.9)');g.addColorStop(1,'rgba(255,240,180,0)');c.fillStyle=g;c.beginPath();c.moveTo(0,-7);c.lineTo(i%2?170:250,0);c.lineTo(0,7);c.fill()}});
 R('brilho',96,c=>{c.fillStyle='#fff';c.beginPath();c.moveTo(0,-46);c.quadraticCurveTo(4,-4,46,0);c.quadraticCurveTo(4,4,0,46);c.quadraticCurveTo(-4,4,-46,0);c.quadraticCurveTo(-4,-4,0,-46);c.fill();rad(c,20,[[0,'rgba(255,255,255,.9)'],[1,'rgba(255,255,255,0)']])});
 R('gota',128,c=>{c.beginPath();c.moveTo(0,-54);c.bezierCurveTo(18,-18,38,0,38,20);c.arc(0,20,38,0,PI);c.bezierCurveTo(-38,0,-18,-18,0,-54);const g=c.createLinearGradient(0,-50,0,56);g.addColorStop(0,'#e9fcff');g.addColorStop(1,'#46c6f5');c.fillStyle=g;c.fill();c.lineWidth=7;c.strokeStyle='#fff';c.stroke();c.fillStyle='#fff';c.beginPath();c.ellipse(-13,18,7,13,.3,0,7);c.fill()});
 P.pinta('anel',256,96,c=>{c.translate(128,48);c.lineWidth=9;c.strokeStyle='rgba(255,255,255,.95)';c.beginPath();c.ellipse(0,0,110,34,0,0,7);c.stroke();c.lineWidth=4;c.strokeStyle='rgba(170,240,255,.9)';c.beginPath();c.ellipse(0,2,84,24,0,0,7);c.stroke()});R('onda',384,c=>{c.lineWidth=9;c.strokeStyle='rgba(255,236,130,.9)';c.beginPath();c.arc(0,0,150,0,7);c.stroke()});
 R('areia',64,c=>rad(c,32,[[0,'#ffe3a6'],[.7,'#eebb6a'],[1,'rgba(226,170,90,0)']]));R('folha',128,c=>{c.beginPath();c.moveTo(-56,10);c.quadraticCurveTo(-10,-46,56,-8);c.quadraticCurveTo(6,40,-56,10);const g=c.createLinearGradient(0,-40,0,36);g.addColorStop(0,'#8be23a');g.addColorStop(1,'#1f9427');c.fillStyle=g;c.fill();c.lineWidth=5;c.strokeStyle='#0d4a17';c.lineJoin='round';c.stroke();c.lineWidth=3;c.beginPath();c.moveTo(-52,9);c.quadraticCurveTo(0,-8,46,-7);c.stroke()});
 for(const[n,w,h,f]of TEX)P.pinta(n,w,h,c=>{usa(c);f(c)},n.startsWith('as')||n=='petala'?1.5:2);
 for(const[n,w,h,f]of TEXB)P.pinta(n,w,h,c=>{usa(c);f(c)},1.5);
 // Noah sentado: só da cintura para cima, as pernas são as que pedalam
 {const i=new Image();i.src='arte/n3.webp';await i.decode();const q=P.T.n3.q,s=i.width/q[2],h=248,c=document.createElement('canvas');c.width=i.width;c.height=h*s;c.getContext('2d').drawImage(i,0,0);P.tex('n3_tr',c,[q[0],q[1],q[2],h])}
 pronto=true}
export function tam(w,h,d){W=w;H=h;D=d;if(!P)return;P.tam(W,H,D);monta2()}
const monta2=()=>{L=cena.nome=='mapa'?lugarMapa():cena.nome=='peixe'?lugarPeixe():LF[cena.nome]?LF[cena.nome]():lugarCapa();L.m=L.m||LM[cena.nome]?.(L)};
const QUEM={peixe:P3,cachorro:C3,folha:F3,raposa:R3},ELENCO={cachorro:[N1,T1],folha:[N3,T3],raposa:[N3,T3],elefante:[N3,T3]};
export function vai(n){cena.nome=n;cena.e=0;pt=[];mochila=null;bot.ido=-1;E=null;coisas=[];fogo=-1;foco=null;OB=[];noite=null;mini=miniAlvo=0;cam.z=n=='capa'||n=='mapa'||!n?1:1.22;cam.z1=1;cam.zx=W/2;cam.zy=H*.62;if(n=='mapa'){N=T=X=null;monta2();return}if(n=='capa'){N=N1();T=T1();X=null}else if(n=='peixe'){N=N2();T=T2();X=new Peixe();T.calado=false}else if(ELENCO[n]){N=ELENCO[n][0]();T=ELENCO[n][1]();X=n=='elefante'?null:QUEM[n]();if(n=='elefante')E=E3()}else{N=T=X=null;return}monta2()}
export const caixaBotao=()=>L&&cena.nome=='capa'?[L.b.x,L.b.y,150*L.b.k]:null;export const ondePeixe=()=>{if(!L||!cena.nome||cena.nome=='capa'||cena.nome=='mapa')return null;if(cena.nome=='peixe')return X&&[...X.pos(L),125*L.pk,X.e!='agua'];const a=foco=='e'?E:X||E,l=a&&(a==E?anda(L.e):anda(onde('b')));return a?[l.x+a.ox*l.k,l.y-a.alt*l.k*.5,Math.max(a.alt*.55*l.k,54),true]:null};
// ---- o que a fala da criança faz acontecer
export const focaElefante=v=>foco=v?'e':null;
export function amigo(n){if(X&&!n){const q=ondePeixe();estrelas(q[0],q[1],14);X=null;return}X=QUEM[n]();X.ent=0;estrelas(L.b.x,L.b.y-80*L.b.k,16)}
export function solta(i){E.cordas[i]=0;const[x,y]=[[868,525],[1022,548],[1085,528],[1185,530]][i],k=L.e.k;folhas(L.e.x+(x-960)*k,L.e.y+(y-612)*k,12,.45);E.vs=-.9}
export const ondeCorda=i=>{const[x,y]=[[868,525],[1022,548],[1085,528],[1185,530]][i],k=L.e.k;return[L.e.x+(x-960)*k,L.e.y+(y-612)*k]};
export const jogaFolhas=(x,y,n,k)=>folhas(x,y,n,k)
export function acendeFogo(){fogo=0;const{k,x,y}=L.bg;estrelas(x+268*k,y+470*k,24)}
export function desenterra(){coisas=[{n:'pedra',l:'coisa',t:0,k:1.25}];for(let i=0;i<22;i++)pt.push({n:'areia',x:L.coisa.x+(Math.random()-.5)*50*L.u,y:L.coisa.y,vx:(Math.random()-.5)*420*L.u,vy:-(160+Math.random()*420)*L.u,g:1100*L.u,d:.8,k:(.10+Math.random()*.22)*L.u,t:0});}
export function floresce(){coisas=L.flores.map((_,i)=>({n:i%2?'flor2':'flor1',i,t:-i*.22,k:1,haste:1}))}
function poeCoisa(c,dt){const antes=c.t;c.t+=dt;if(c.some){c.k-=dt*2;if(c.k<=0){c.k=0;return}}if(c.t<0)return;const l=anda(c.haste?L.flores[c.i]:L[c.l]),e=cl(mola(c.t*1.1),0,1.25),k=l.k*c.k*e,q=P.T[c.n].q,a=.07*S(t*1.8+(c.i||0));if(antes<=0)estrelas(l.x,l.y-60*l.k,6);const X0=l.x,Y0=l.y-(c.haste?74*l.k*e:0);
 if(c.haste){P.fig('folha',X0-34*k,l.y-22*k,k*.62,-.5+a);P.fig('folha',X0+34*k,l.y-22*k,k*.62,Math.PI+.5+a);P.fig('folha',X0,l.y-42*k,k*.7,-PI/2+a)}else P.fig('sombra',X0,l.y,k*q[2]/190,0,{a:.5},k*.09);
 const cs=Math.cos(a*(c.haste?1:0)),sn=S(a*(c.haste?1:0)),mx=q[0]+q[2]/2,my=q[1]+q[3]*(c.haste?.62:1);P.des(c.n,(x,y,o)=>{x=(x-mx)*k;y=(y-my)*k;o[0]=X0+x*cs-y*sn;o[1]=Y0+x*sn+y*cs-(c.haste?0:Math.max(0,S(cl(c.t/.6)*PI))*70*l.k)})}
function chama(dt){if(fogo<0)return;fogo+=dt;const{k,x,y}=L.bg,e=cl(mola(fogo),0,1.25),X0=x+268*k,Y0=y+530*k;P.fig('luz',X0,Y0-60*k,k*(3.0+.18*S(t*9))*e,0,{luz:1,a:.24+.04*S(t*13)});P.des('fogo',(px,py,o)=>{const u=(530-py)/130,h=cl(u);o[0]=X0+((px-268)*(1+.05*S(t*8))+9*h*h*S(t*7+py*.05))*k*e;o[1]=Y0+(py-530)*(1+.07*S(t*10)+.04*S(t*17))*k*e},{nx:8,ny:12});if(Math.random()<dt*9)pt.push({n:'faisca',x:X0+(Math.random()-.5)*70*k,y:Y0-70*k,vx:(Math.random()-.5)*40*k,vy:-(70+Math.random()*90)*k,g:-20*k,d:1.3,k:.4*k,t:0,luz:1})}
export const aperta=v=>{bot.ap=v};export function clica(){bot.ap=0;bot.vv=5.5;bot.ido=0;folhas(L.b.x,L.b.y,26);estrelas(L.b.x,L.b.y,18);N.faz('pula');T.faz('pula')}
// a Kombi salta das costas do Teco, cresce, buzina e volta
export function mostraKombi(){T.faz('kombi');mochila={u:0,b:0};return new Promise(r=>kombiFim=r)}let buzina=null;export const aoBuzinar=f=>buzina=f;
function kombi(dt){if(!mochila)return;const m=mochila;m.u+=dt;const u=m.u,lt=anda(L.t),k=lt.k,cx=lt.x+(992-890)*k,cy=lt.y-(1112-888)*k,alvo=L.d?[W/2,H*.40]:[W/2,H*.33],e=ss(.45,1.15,u)*(1-ss(4.1,4.7,u)),X0=mix(cx,alvo[0],e),Y0=mix(cy,alvo[1],e)-S(e*PI)*70*L.u,Q=P.T.k3.q,qx=Q[0]+Q[2]/2,qh=Q[3]/2,gr=Math.min(H*.38/Q[3],W*.44/Q[2]),z=mix(k*1.0,gr,e<1?e:1),bi=(u>2.2&&u<2.42||u>2.55&&u<2.85)?1:0;
 if(bi&&!m.bi){m.b++;buzina?.()}m.bi=bi;if(u<.4)return;P.fig('raios',X0,Y0,gr*.75*e,t*.5,{luz:1,a:.75*e});P.fig('luz',X0,Y0,gr*.95*e,0,{luz:1,a:.55*e});const st=.05*S(u*9)*e+(bi?.10:0),a=e*.10*S(u*4.5);
 P.des('k3',(x,y,o)=>{const xx=(x-qx)*z*(1+st),yy=(y-Q[1]-qh)*z*(1-st)+(qh*z*st),c=Math.cos(a),s=S(a);o[0]=X0+xx*c-yy*s;o[1]=Y0+xx*s+yy*c},{nx:6,ny:8});
 for(let i=0;i<6;i++){const q=S(u*5+i*2);if(q>0&&e>.9)P.fig('brilho',X0+[-70,70,-50,60,0,-80][i]*gr,Y0+[-60,-45,65,55,-90,5][i]*gr,gr*.22*q,0,{luz:1,a:q})}
 if(u>4.75){mochila=null;T.sq=-.05;estrelas(cx,cy,10);const f=kombiFim;kombiFim=null;f?.()}}
// todo mundo vira o rosto para quem está falando
function olhares(){const G=[[N,'n'],[T,'t'],[X,'b'],[E,'e']].filter(z=>z[0]&&z[0].acao!==undefined&&(L[z[1]]||z[1]=='b')),q=G.find(z=>z[0].fala),x=z=>z[0]==X&&cena.nome=='peixe'?X.pos(L)[0]:onde(z[1])?.x??0;for(const z of G){const a=z[0];if(!q||q==z){a.olhar=0;continue}const l=onde(z[1]);a.olhar=.52*cl((x(q)-x(z))/(W*.3),-1,1)*Math.sign((l?.vira||1)*a.vv||1)}}
export function quadro(dt,op={}){if(!pronto||!cena.nome||!L)return;t+=dt;cena.e+=dt;if(bot.ido>=0)bot.ido+=dt;camera(dt);cam.z+=((cam.z1||1)-cam.z)*Math.min(1,dt*1.9);if(Math.abs(cam.z-(cam.z1||1))<.001)cam.z=cam.z1||1;P.zoom(cam.z,cam.zx,cam.zy);
 if(cena.nome=='mapa'){quadroMapa(dt);pts(dt,2);return}
 muda(dt);olhares();for(const a of[N,T])if(a){a.passo(dt)}
 fundo(L);if(cena.nome=='capa'){N.desenha(L.n);T.desenha(L.t);botao(L.b,dt);logo(L.l,cena.e)}
 else if(cena.nome=='peixe'){vidaAtras(dt);for(const o of OB)if(o.z<0)desOb(o,dt);X?.passo(dt,L);X?.desenha(L);pts(dt,1);for(const o of OB)if(!o.z)desOb(o,dt);N.desenha(L.n);T.desenha(L.t);vidaFrente(dt);for(const o of OB)if(o.z>0)desOb(o,dt);kombi(dt)}
 else{vidaAtras(dt);X?.passo(dt);E?.passo(dt);chama(dt);const F=[[E,L.e],[N,onde('n')],[X,onde('b')],[T,onde('t')]].filter(z=>z[0]).map(([a,l])=>[l.y,()=>a.desenha(l)]);for(const o of OB)if(!o.z)F.push([lob(o).y+(o.zy||0),()=>desOb(o,dt)]);for(const o of OB)if(o.z<0)desOb(o,dt);aNoite(dt);F.sort((a,b)=>a[0]-b[0]);
  // de noite, o pano escuro cobre tudo menos o que tem luz
  for(const f of F)f[1]();for(const c of coisas)poeCoisa(c,dt);vidaFrente(dt);for(const o of OB)if(o.z>0)desOb(o,dt)}
 pts(dt,cena.nome=='capa'?0:2)}
function pts(dt,q){for(const p of pt){const agua=(p.n=='gota'||p.n=='anel')&&!p.sol;if(q&&(q==1)!=agua)continue;p.t+=dt;if(p.t<0)continue;p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.chao&&p.vy>0&&p.y>p.chao)p.t=9;if(p.va)p.a+=p.va*dt;const v=p.t/p.d;if(v>=1)continue;const a=agua?1-v*v*v:cl((1-v)*3),k=p.k*(p.cresce?1+v*p.cresce:p.luz?S(cl(v*1.1,0,1)*PI)+.1:1);P.fig(p.n,p.x,p.y,k,p.n=='gota'?Math.atan2(-p.vx,p.vy):p.a||0,{a:p.n=='anel'?1-v:a,luz:p.luz,cor:p.cor})}pt=pt.filter(p=>p.t<p.d)}
