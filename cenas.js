// Cenas feitas com a arte do Neto: capa, praia, floresta e arena. Aqui mora o movimento; o roteiro fica em jogo.js
import {Palco} from './palco.js';
const S=Math.sin,PI=Math.PI,cl=(x,a=0,b=1)=>x<a?a:x>b?b:x,ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},mix=(a,b,t)=>a+(b-a)*t;
const mola=t=>t<=0?0:1-Math.exp(-6*t)*Math.cos(t*13);
let P=null,W=1,H=1,D=1,t=0,L=null,pt=[];export let pronto=false;
const gira=(o,px,py,a,w)=>{if(!w||!a)return;a*=w;const c=Math.cos(a),s=S(a),x=o[0]-px,y=o[1]-py;o[0]=px+x*c-y*s;o[1]=py+x*s+y*c};

// ------------------------------------------------ atores
class Ator{constructor(d){Object.assign(this,{t:Math.random()*9,fala:0,nivel:0,acao:null,ta:0,pisca:0,prox:1.5,pulo:0,sq:0,vs:0,rot:0},d)}
 faz(a){this.acao=a;this.ta=0;if(a=='boing')this.vs=-2.2}
 passo(dt){this.t+=dt;this.ta+=dt;if(this.ent!=null)this.ent+=dt;this.cordas&&(this.cordas=this.cordas.map(c=>c<0?c:Math.min(1,c+dt*1.6)));this.prox-=dt;if(this.prox<0){this.prox=Math.random()<.2?.25:1.8+Math.random()*3;this.pisca=.15}this.pisca=Math.max(0,this.pisca-dt);for(let i=0;i<3;i++){this.vs+=(-this.sq*190-this.vs*11)*dt/3;this.sq=cl(this.sq+this.vs*dt/3,-.16,.12)}
  this.pulo=0;this.rot=0;const a=this.acao,u=this.ta;if(a=='pula'){const d=.62,n=this.vezes||2,k=u/d;if(k>=n)this.fim();else{const f=k%1;if(f<.2){this.sq=mix(this.sq,-.10,.4)}else{this.pulo=S((f-.2)/.8*PI)*this.alto}}}
  if(a=='kombi'){if(u<.7){this.pulo=S(cl(u/.7)*PI)*this.alto*.8}this.rot=-.10*ss(.1,.5,u)*(1-ss(3.4,3.9,u));if(u>4)this.fim()}
  if(a=='rir'&&u>1.6||a=='oi'&&u>2.4||a=='aponta'&&u>2.6)this.fim()}
 fim(){const a=this.acao;this.acao=null;if(a=='pula'||a=='kombi')this.vs=-1.6}
 olhosFechados(){return this.pisca>0||this.acao=='rir'||this.acao=='pula'&&this.pulo>20}
 // corpo dobra bem de leve; cabeça e braço giram inteiros, presos nele
 desenha(l){const[cx,py]=this.pe,vi=l.vira||1,ent=this.ent!=null?cl(mola(this.ent*1.3),0,1.2):1,k=l.k*ent,q=this.sq,r=this.rot,al=(this.pulo+(this.boia?this.boia*(1+.25*S(this.t*2.4)):0))*k,O=[0,0];if(k<=0)return;
  const sb=1-cl(this.pulo/260,0,.55);P.fig('sombra',l.x+(this.sx||0)*k*vi,l.y-4*k,k*this.larg/200*sb,0,{a:.55*sb},k*(this.sy||.23)*sb);
  const tela=o=>{gira(o,cx,py,r,1);const yy=(o[1]-py)*(1+q),xx=(o[0]-cx)*(1-q*.8);o[0]=l.x+xx*k*vi;o[1]=l.y+yy*k-al};
  const parte=([px,py2],a)=>{O[0]=px;O[1]=py2;corpo(O,this,py2,0,this.alt,this.amp);const dx=O[0]-px,dy=O[1]-py2,c=Math.cos(a),s=S(a);return(x,y,o)=>{x-=px;y-=py2;o[0]=px+dx+x*c-y*s;o[1]=py2+dy+x*s+y*c;tela(o)}};
  const tronco=(x,y,o)=>{o[0]=x;o[1]=y;corpo(o,this,y,0,this.alt,this.amp);tela(o)},g={nx:6,ny:24},tem=n=>P.T[this.n+n],br=()=>this.pb&&P.des(this.n+'_br',parte(this.pb,this.giroBr()));
  if(this.pr)P.des(this.n+'_rab',parte(this.pr,this.giroRab()));if(this.atras)br();P.des(this.n,tronco,g);if(!this.atras)br();
  const cab=this.pc?parte(this.pc,this.giroCab()):tronco,m=this.pc?undefined:g;if(this.pc)P.des(this.n+'_cab',cab);if((this.olhosFechados()||this.feliz)&&tem('_olho'))P.des(this.n+'_olho',cab,m);if(this.fala){const v=this.nivel;if(v<.13&&tem('_fecha'))P.des(this.n+'_fecha',cab,m);else if(v>=.13&&v<.42&&tem('_meia'))P.des(this.n+'_meia',cab,m)}else if(this.calado)P.des(this.n+'_fecha',cab,m);
  // cordas do elefante: cada uma escorrega e some quando é solta
  this.cordas?.forEach((c,i)=>{if(c<0||c<1)P.des(this.n+'_c'+(i+1),(x,y,o)=>{tronco(x,y,o);if(c>0){o[1]+=60*c*c*k}},{a:c>0?1-c:1})})}
}
// balanço comum: respira e troca o peso de lado
function corpo(o,A,y,cin,alt,amp){const t=A.t,h=cl((A.pe[1]-y)/alt);o[0]+=amp*S(t*1.15)*h**1.4;o[1]-=amp*.35*(1+S(t*2.3))*ss(0,.7,h);const g=A.acao=='rir'?1:0;if(g)o[1]+=3*S(A.ta*26)*ss(.35,.7,h)}
const falaCab=A=>A.fala?.03*S(A.t*5.3)+.035*A.nivel:0;
const aceno=(A,r=.24)=>{if(A.acao=='oi'||A.acao=='pula')return r*S(A.t*11);const u=A.t%6;return u<2.2?r*.8*S(A.t*10)*ss(0,.3,u)*(1-ss(1.8,2.2,u)):0};
const N1=()=>new Ator({n:'n1',pe:[690,868],larg:300,alto:70,alt:570,amp:5,atras:1,pc:[700,482],pb:[597,516],giroCab(){return .028*S(this.t*1.15+.6)+falaCab(this)+(this.acao=='rir'?.04:0)},giroBr(){return .05*S(this.t*2)+aceno(this)}});
const T1=()=>new Ator({n:'t1',pe:[1008,858],larg:300,alto:95,alt:360,amp:5,pc:[985,672],pb:[1056,674],giroCab(){return -.030*S(this.t*1.7)+falaCab(this)*.8},giroBr(){return .045*S(this.t*3.1)+(this.acao=='oi'||this.acao=='pula'?.09*S(this.t*12):0)}});
const N2=()=>new Ator({n:'n2',pe:[450,1132],larg:440,alto:90,alt:880,amp:7,atras:1,pc:[452,552],pb:[588,593],giroCab(){return .028*S(this.t*1.15+.6)+falaCab(this)+(this.acao=='rir'?.04:0)},giroBr(){return .06*S(this.t*2.2)+(this.acao=='aponta'||this.acao=='oi'?-.08+.12*S(this.t*9):0)}});
const T2=()=>new Ator({n:'t2',pe:[890,1112],larg:340,alto:130,alt:520,amp:7,pc:[850,812],pb:[928,822],giroCab(){return -.030*S(this.t*1.7)+falaCab(this)*.8},giroBr(){return .045*S(this.t*3.1)+(this.acao=='oi'||this.acao=='pula'?.09*S(this.t*12):0)}});
// Noah e Teco da floresta e da arena
const N3=()=>new Ator({n:'n3',pe:[475,702],larg:250,alto:60,alt:545,amp:4.5,pc:[490,352],pb:[598,361],giroCab(){return .028*S(this.t*1.15+.6)+falaCab(this)+(this.acao=='rir'?.04:0)},giroBr(){return .05*S(this.t*2.2)+(this.acao=='aponta'||this.acao=='oi'?-.10+.14*S(this.t*9):0)}});
const T3=()=>new Ator({n:'t3',pe:[705,704],larg:230,alto:85,alt:290,amp:4,pc:[692,522],pb:[748,576],giroCab(){return -.030*S(this.t*1.7)+falaCab(this)*.8},giroBr(){return .07*S(this.t*3.1)+(this.acao=='oi'||this.acao=='pula'?.16*S(this.t*12):0)}});
// os monstrinhos: um por tela
const R3=()=>new Ator({n:'r3',pe:[950,586],larg:190,alto:75,alt:205,amp:3,pc:[945,518],pr:[998,500],giroCab(){return .04*S(this.t*1.6)+falaCab(this)*1.3},giroRab(){return .15*S(this.t*4.4)}});
const C3=()=>new Ator({n:'c3',pe:[124,588],larg:130,alto:60,alt:160,amp:2.5,pc:[130,516],pr:[82,534],giroCab(){return .05*S(this.t*1.9)+falaCab(this)*1.3},giroRab(){return .24*S(this.t*13)}});
const F3=()=>new Ator({n:'f3',pe:[600,704],larg:140,alto:62,alt:185,amp:2.5,pc:[618,635],pr:[566,655],pb:[654,642],giroCab(){return .045*S(this.t*1.7)+falaCab(this)*1.3},giroRab(){return .15*S(this.t*2.8)},giroBr(){return .05*S(this.t*2.6)+aceno(this,.2)}});
const P3=()=>new Ator({n:'p3',pe:[365,640],larg:120,alto:50,alt:170,amp:4,boia:34});
const E3=()=>new Ator({n:'e3',pe:[960,612],larg:560,sy:.42,alto:16,alt:540,amp:2.2,cordas:[-1,-1,-1,-1]});
// peixinho: mora na água, pula e fica um pouco no ar para falar
class Peixe extends Ator{constructor(){super({n:'p3',pe:[882,330],e:'agua',te:0,espera:.6,seguro:false,lado:1,fora:0})}
 def(o,x,y){const v=this.e=='ar'?9:15,c=ss(925,1015,x);gira(o,940,350,.42*S(this.t*v),c);gira(o,882,330,.05*S(this.t*v-1.2),1-c);const f=ss(385,425,y)*(x<940?1:0);o[0]+=7*S(this.t*v*.8+x*.02)*f;const d=ss(285,245,y);o[0]+=5*S(this.t*v*.7)*d}
 passo(dt,l){this.t+=dt;this.te+=dt;this.prox-=dt;if(this.prox<0){this.prox=2+Math.random()*3;this.pisca=.14}this.pisca=Math.max(0,this.pisca-dt);const SU=.46,DE=.44;
  if(this.e=='agua'&&this.te>this.espera&&!mochila){this.e='sobe';this.te=0;esguicho(l,this.x0(l),1)}
  else if(this.e=='sobe'&&this.te>SU){this.e='ar';this.te=0;const f=this.noAr;this.noAr=null;f?.()}
  else if(this.e=='ar'&&!this.seguro&&this.te>.55){this.e='desce';this.te=0}
  else if(this.e=='desce'&&this.te>DE){this.e='agua';this.te=0;this.lado*=-1;this.espera=this.pressa?.25:.9+Math.random()*.6;this.pressa=false;this.bateu=false}
  if(this.e=='desce'&&!this.bateu&&this.te>DE*.80){this.bateu=true;esguicho(l,l.px-l.dx*this.lado*.9,1.25);somAgua?.()}
  const u=this.te;let h=0,g=0,f=0;if(this.e=='sobe'){const k=u/SU;h=1-(1-k)**2;g=mix(.95,.05,ss(.35,1,k));f=k*.42}else if(this.e=='ar'){h=1+.028*S(u*5);g=.07*S(u*4);f=.5+.0*u;f=mix(.42,.58,this.seguro?.5+.3*S(u*1.7):cl(u/.55))}else if(this.e=='desce'){const k=u/DE;h=1-k*k;g=mix(0,-1.15,ss(0,.6,k));f=mix(.58,1,k)}
  this.hh=h;this.gg=g;this.f=this.e=='desce'?mix(this.fa??.58,1,cl(u/DE)):f;if(this.e=='ar')this.fa=f}
 x0(l,s=1){return l.px+l.dx*(s>0?this.lado:this.lado)*(s>0?1:1)}
 pos(l){return[l.px+l.dx*mix(1,-1,this.f)*this.lado,mix(l.agua+95*l.pk,l.topo,this.hh)]}
 desenha(l){if(this.e=='agua')return;const[X,Y]=this.pos(l),k=l.pk,st=this.e=='ar'?0:.09,f=(x,y,o)=>{x=882-(x-365)*1.42;y=330+(y-560)*1.42;o[0]=x;o[1]=y;this.def(o,x,y);const a=this.gg,xx=(o[0]-882)*(1+st)*k*this.vira,yy=(o[1]-330)*(1-st)*k,c=Math.cos(a),s=S(a)*this.vira;o[0]=X+xx*c-yy*s;o[1]=Y+xx*s+yy*c};
  P.corte(l.agua+7*k);P.des('p3',f,{nx:26,ny:18});const g={nx:8,ny:8};if(this.pisca>0||this.feliz)P.des('p3_olho',f,g);if(this.fala){if(this.nivel<.13)P.des('p3_fecha',f,g);else if(this.nivel<.42)P.des('p3_meia',f,g)}P.corte(null)}
 // o lado em que ele olha acompanha o sentido do pulo
 get vira(){return this.lado>0?1:-1}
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
function deitada(bg,cx,vao,chao=712){const kb=Math.max(W/1344,H/756),kx=Math.min(kb,W/vao),pe=H<520?58:0,ka=Math.min(kb,kx,(H-pe)/(chao+24)),fy=H-Math.max(24*ka,pe);return{d:true,fundo:bg,u:ka,ka,bg:{k:kb,x:cl(W/2-cx*kb,W-1344*kb,0),y:cl(fy-chao*kb,H-756*kb,0)},em:(x,y,k,vira)=>({k:k*ka,x:W/2+(x-cx)*kx,y:fy-(chao-y)*ka,vira})}}
function empe(bg,cx,m){const kb=H*m/756;return{d:false,fundo:bg,u:W/420,bg:{k:kb,x:cl(W/2-cx*kb,W-1344*kb,0),y:H-756*kb},em:(x,y,k,vira)=>({k,x:x*W,y:y*H,vira})}}
const LF={
 cachorro:()=>{if(W/H>1.12){const L=deitada('g4',690,900);return{...L,n:L.em(470,690,.86),t:L.em(700,708,.86),b:L.em(930,672,1.5,-1),coisa:L.em(840,722,1.5)}}const L=empe('g4',400,1.15),k=Math.min(W*.46/298,H*.33/589);return{...L,n:L.em(.45,.685,k),t:L.em(.235,.815,Math.min(W*.44/281,H*.23/376)),b:L.em(.74,.80,Math.min(W*.46/139,H*.27/168),-1),coisa:L.em(.52,.825,W*.13/52)}},
 folha:()=>{if(W/H>1.12){const L=deitada('g5',640,920);return{...L,n:L.em(870,696,.96,-1),t:L.em(650,712,.98,-1),b:L.em(375,664,1.5,1),flores:[[255,700],[480,718],[305,722],[520,650],[215,640],[1010,716],[760,728]].map(([x,y])=>L.em(x,y,.62))}}const L=empe('g5',440,1.15);return{...L,n:L.em(.66,.70,Math.min(W*.56/337,H*.35/557),-1),t:L.em(.75,.815,Math.min(W*.44/250,H*.23/314),-1),b:L.em(.27,.80,Math.min(W*.48/166,H*.27/191),1),flores:[[.08,.83],[.44,.84],[.25,.85],[.93,.70],[.50,.70],[.92,.86],[.60,.86]].map(([x,y])=>L.em(x,y,W*.13/115))}},
 raposa:()=>{if(W/H>1.12){const L=deitada('g2',690,860);return{...L,n:L.em(500,698,.96),t:L.em(715,712,.96),b:L.em(975,628,1.35,1)}}const L=empe('g2',330,1.15);return{...L,n:L.em(.70,.70,Math.min(W*.56/337,H*.35/557),-1),t:L.em(.24,.815,Math.min(W*.44/250,H*.23/314)),b:L.em(.74,.80,Math.min(W*.50/216,H*.27/209),1)}},
 elefante:()=>{if(W/H>1.12){const L=deitada('g3',705,1160,738);return{...L,n:L.em(250,676,.68),t:L.em(425,704,.78),b:L.em(625,706,1.12),e:L.em(965,612,1)}}const L=empe('g3',430,1.25);return{...L,e:L.em(.5,.625,Math.min(W/655,H*.42/558)),n:L.em(.18,.80,Math.min(W*.36/337,H*.24/557)),t:L.em(.43,.82,Math.min(W*.34/250,H*.17/314)),b:L.em(.79,.815,Math.min(W*.34/166,H*.19/191))}}};
function lugarPeixe(){const d=W/H>1.12;if(d){const L=deitada('g1',735,940);return{...L,n:L.em(500,700,.62),t:L.em(975,690,.62),px:W/2+18*L.ka,dx:52*L.ka,pk:L.ka*.86,agua:L.bg.y+448*L.bg.k,topo:Math.max(L.bg.y+185*L.bg.k,118*L.ka),hz:353}}
 const kb=Math.max(W/1217,H*.00086),bg={k:kb,x:cl(W/2-760*kb,W-1217*kb,0),y:Math.min(0,.43*H-607*kb)};if(bg.y+1293*kb<H)bg.y=H-1293*kb;const k=Math.min(W*.97/825,H*.40/900),fy=.815*H;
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
VIDA.g4=espelho(VIDA.g1);VIDA.g5={...espelho(VIDA.g2),luz:null};
function fundo(l){const V=VIDA[l.fundo],{k,x:ox,y:oy}=l.bg;P.des(l.fundo,(x,y,o)=>{let X=x,Y=y;if(V.mx&&y>V.hz+4&&y<V.ar+30){const w=ss(V.hz+4,V.hz+50,y)*(1-ss(V.ar,V.ar+30,y))*ss(V.mx[0],V.mx[1],x)*(1-ss(V.mx[2],V.mx[3],x));X+=w*(4.5*S(y*.085+t*1.7)+2.5*S(y*.21-t*2.3));Y+=w*3.2*S(x*.017+t*1.5+y*.03)}
  for(const[cx,cy,r,px,py]of V.folha){const w=G(x,y,cx,cy,r)*ss(8,70,Math.hypot(x-px,y-py));if(w){X+=w*6*S(t*1.1+cy*.01);Y+=w*4*S(t*1.4+cx)}}
  for(const[cx,cy,r]of V.flor){const w=G(x,y,cx,cy,r);X+=w*6*S(t*1.3+cx);Y+=w*3*S(t*1.7+cx)}for(const[cx,cy,r]of V.mato){const w=G(x,y,cx,cy,r)*ss(cy+r*.8,cy-r*.5,y);X+=w*6*S(t*1.9+cx)}
  V.ave.forEach(([cx,cy,r],i)=>{const w=G(x,y,cx,cy,r);X+=w*12*S(t*.6+i*2);Y+=w*(8*S(t*.9+i)+.22*Math.abs(x-cx)*S(t*5+i*1.7))});
  const[,,LW,LH]=P.T[l.fundo].q,b=cl(Math.min(x,y,LW-x,LH-y)/40);o[0]=ox+(x+(X-x)*b)*k;o[1]=oy+(y+(Y-y)*b)*k},{nx:88,ny:56});
 if(V.luz)V.luz.forEach(([x,y,r],i)=>P.fig('luz',ox+x*k,oy+y*k,k*r*(.95+.07*S(t*3.1+i*2)),0,{luz:1,a:.30+.08*S(t*4.3+i)}));
 for(let i=0;i<(V.vaga||0);i++){const a=S(t*1.3+i*2.1);if(a>0)P.fig('faisca',ox+((i*.618%1)*1344+26*S(t*.5+i))*k,oy+(150+(i*.37%1)*480+20*S(t*.8+i*3))*k,k*.42*a,0,{luz:1,a:.8*a})}
 if(!V.sol)return;const[sx,sy]=V.sol,X=ox+sx*k,Y=oy+sy*k,lz=V.fraco||1;P.fig('raios',X,Y,k*(1.25+.06*S(t*1.3))*lz**.3,t*.06,{luz:1,a:(.30+.08*S(t*1.7))*lz});P.fig('luz',X,Y,k*2.1*lz**.3,0,{luz:1,a:(.22+.06*S(t*2.1))*lz});
 // brilhos no mar
 for(let i=0;i<16;i++){const a=S(t*1.5+i*2.4);if(a>0){const bx=(i*.618%1)*P.T[l.fundo].q[2],by=V.hz+14+(i*.37%1)*(V.ar-V.hz-50);P.fig('brilho',ox+bx*k,oy+by*k,k*.30*a,0,{luz:1,a:.85*a})}}}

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
 pronto=true}
export function tam(w,h,d){W=w;H=h;D=d;if(!P)return;P.tam(W,H,D);monta2()}
const monta2=()=>{L=cena.nome=='peixe'?lugarPeixe():LF[cena.nome]?LF[cena.nome]():lugarCapa()};
const QUEM={peixe:P3,cachorro:C3,folha:F3,raposa:R3},ELENCO={cachorro:[N1,T1],folha:[N3,T3],raposa:[N3,T3],elefante:[N3,T3]};
export function vai(n){cena.nome=n;cena.e=0;pt=[];mochila=null;bot.ido=-1;E=null;coisas=[];fogo=-1;foco=null;if(n=='capa'){N=N1();T=T1();X=null}else if(n=='peixe'){N=N2();T=T2();X=new Peixe();T.calado=false}else if(ELENCO[n]){N=ELENCO[n][0]();T=ELENCO[n][1]();X=n=='elefante'?null:QUEM[n]();if(n=='elefante')E=E3()}else{N=T=X=null;return}monta2()}
export const caixaBotao=()=>L&&cena.nome=='capa'?[L.b.x,L.b.y,150*L.b.k]:null;export const ondePeixe=()=>{if(!L||!cena.nome||cena.nome=='capa')return null;if(cena.nome=='peixe')return X&&[...X.pos(L),125*L.pk,X.e!='agua'];const a=foco=='e'?E:X||E,l=a==E?L.e:L.b;return a?[l.x,l.y-a.alt*l.k*.5,Math.max(a.alt*.55*l.k,54),true]:null};
// ---- o que a fala da criança faz acontecer
export const focaElefante=v=>foco=v?'e':null;
export function amigo(n){if(X&&!n){const q=ondePeixe();estrelas(q[0],q[1],14);X=null;return}X=QUEM[n]();X.ent=0;estrelas(L.b.x,L.b.y-80*L.b.k,16)}
export function solta(i){E.cordas[i]=0;const[x,y]=[[868,525],[1022,548],[1085,528],[1185,530]][i],k=L.e.k;folhas(L.e.x+(x-960)*k,L.e.y+(y-612)*k,12,.45);E.vs=-.9}
export function acendeFogo(){fogo=0;const{k,x,y}=L.bg;estrelas(x+268*k,y+470*k,24)}
export function desenterra(){coisas=[{n:'pedra',l:'coisa',t:0,k:1.25}];for(let i=0;i<22;i++)pt.push({n:'areia',x:L.coisa.x+(Math.random()-.5)*50*L.u,y:L.coisa.y,vx:(Math.random()-.5)*420*L.u,vy:-(160+Math.random()*420)*L.u,g:1100*L.u,d:.8,k:(.10+Math.random()*.22)*L.u,t:0});}
export function floresce(){coisas=L.flores.map((_,i)=>({n:i%2?'flor2':'flor1',i,t:-i*.22,k:1,haste:1}))}
function poeCoisa(c,dt){const antes=c.t;c.t+=dt;if(c.t<0)return;const l=c.haste?L.flores[c.i]:L[c.l],e=cl(mola(c.t*1.1),0,1.25),k=l.k*c.k*e,q=P.T[c.n].q,a=.07*S(t*1.8+(c.i||0));if(antes<=0)estrelas(l.x,l.y-60*l.k,6);const X0=l.x,Y0=l.y-(c.haste?74*l.k*e:0);
 if(c.haste){P.fig('folha',X0-34*k,l.y-22*k,k*.62,-.5+a);P.fig('folha',X0+34*k,l.y-22*k,k*.62,Math.PI+.5+a);P.fig('folha',X0,l.y-42*k,k*.7,-PI/2+a)}else P.fig('sombra',X0,l.y,k*q[2]/190,0,{a:.5},k*.09);
 const cs=Math.cos(a*(c.haste?1:0)),sn=S(a*(c.haste?1:0)),mx=q[0]+q[2]/2,my=q[1]+q[3]*(c.haste?.62:1);P.des(c.n,(x,y,o)=>{x=(x-mx)*k;y=(y-my)*k;o[0]=X0+x*cs-y*sn;o[1]=Y0+x*sn+y*cs-(c.haste?0:Math.max(0,S(cl(c.t/.6)*PI))*70*l.k)})}
function chama(dt){if(fogo<0)return;fogo+=dt;const{k,x,y}=L.bg,e=cl(mola(fogo),0,1.25),X0=x+268*k,Y0=y+530*k;P.fig('luz',X0,Y0-60*k,k*(3.0+.18*S(t*9))*e,0,{luz:1,a:.24+.04*S(t*13)});P.des('fogo',(px,py,o)=>{const u=(530-py)/130,h=cl(u);o[0]=X0+((px-268)*(1+.05*S(t*8))+9*h*h*S(t*7+py*.05))*k*e;o[1]=Y0+(py-530)*(1+.07*S(t*10)+.04*S(t*17))*k*e},{nx:8,ny:12});if(Math.random()<dt*9)pt.push({n:'faisca',x:X0+(Math.random()-.5)*70*k,y:Y0-70*k,vx:(Math.random()-.5)*40*k,vy:-(70+Math.random()*90)*k,g:-20*k,d:1.3,k:.4*k,t:0,luz:1})}
export const aperta=v=>{bot.ap=v};export function clica(){bot.ap=0;bot.vv=5.5;bot.ido=0;folhas(L.b.x,L.b.y,26);estrelas(L.b.x,L.b.y,18);N.faz('pula');T.faz('pula')}
// a Kombi salta das costas do Teco, cresce, buzina e volta
export function mostraKombi(){T.faz('kombi');mochila={u:0,b:0};return new Promise(r=>kombiFim=r)}let buzina=null;export const aoBuzinar=f=>buzina=f;
function kombi(dt){if(!mochila)return;const m=mochila;m.u+=dt;const u=m.u,k=L.t.k,cx=L.t.x+(992-890)*k,cy=L.t.y-(1112-888)*k,alvo=L.d?[W/2,H*.40]:[W/2,H*.33],e=ss(.45,1.15,u)*(1-ss(4.1,4.7,u)),X0=mix(cx,alvo[0],e),Y0=mix(cy,alvo[1],e)-S(e*PI)*70*L.u,Q=P.T.k3.q,qx=Q[0]+Q[2]/2,qh=Q[3]/2,gr=Math.min(H*.38/Q[3],W*.44/Q[2]),z=mix(k*1.0,gr,e<1?e:1),bi=(u>2.2&&u<2.42||u>2.55&&u<2.85)?1:0;
 if(bi&&!m.bi){m.b++;buzina?.()}m.bi=bi;if(u<.4)return;P.fig('raios',X0,Y0,gr*.75*e,t*.5,{luz:1,a:.75*e});P.fig('luz',X0,Y0,gr*.95*e,0,{luz:1,a:.55*e});const st=.05*S(u*9)*e+(bi?.10:0),a=e*.10*S(u*4.5);
 P.des('k3',(x,y,o)=>{const xx=(x-qx)*z*(1+st),yy=(y-Q[1]-qh)*z*(1-st)+(qh*z*st),c=Math.cos(a),s=S(a);o[0]=X0+xx*c-yy*s;o[1]=Y0+xx*s+yy*c},{nx:6,ny:8});
 for(let i=0;i<6;i++){const q=S(u*5+i*2);if(q>0&&e>.9)P.fig('brilho',X0+[-70,70,-50,60,0,-80][i]*gr,Y0+[-60,-45,65,55,-90,5][i]*gr,gr*.22*q,0,{luz:1,a:q})}
 if(u>4.75){mochila=null;T.sq=-.05;estrelas(cx,cy,10);const f=kombiFim;kombiFim=null;f?.()}}
export function quadro(dt,op={}){if(!pronto||!cena.nome||!L)return;t+=dt;cena.e+=dt;if(bot.ido>=0)bot.ido+=dt;for(const a of[N,T])if(a){a.passo(dt)}
 fundo(L);if(cena.nome=='capa'){N.desenha(L.n);T.desenha(L.t);botao(L.b,dt);logo(L.l,cena.e)}
 else if(cena.nome=='peixe'){X.passo(dt,L);X.desenha(L);pts(dt,1);N.desenha(L.n);T.desenha(L.t);kombi(dt)}
 else{X?.passo(dt);E?.passo(dt);chama(dt);for(const[a,l]of[[E,L.e],[N,L.n],[X,L.b],[T,L.t]].filter(z=>z[0]).sort((a,b)=>a[1].y-b[1].y))a.desenha(l);for(const c of coisas)poeCoisa(c,dt)}
 pts(dt,cena.nome=='capa'?0:2)}
function pts(dt,q){for(const p of pt){const agua=p.n=='gota'||p.n=='anel';if(q&&(q==1)!=agua)continue;p.t+=dt;if(p.t<0)continue;p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.chao&&p.vy>0&&p.y>p.chao)p.t=9;if(p.va)p.a+=p.va*dt;const v=p.t/p.d;if(v>=1)continue;const a=agua?1-v*v*v:cl((1-v)*3),k=p.k*(p.cresce?1+v*p.cresce:p.luz?S(cl(v*1.1,0,1)*PI)+.1:1);P.fig(p.n,p.x,p.y,k,p.n=='gota'?Math.atan2(-p.vx,p.vy):p.a||0,{a:p.n=='anel'?1-v:a,luz:p.luz})}pt=pt.filter(p=>p.t<p.d)}
