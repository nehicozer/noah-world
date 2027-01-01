// Noah World: primeira parte jogável
import {iconeSom} from './pecas.js';
import {Ator,NOAR} from './anima.js';import {C as COR,relogio} from './noah.js';import {psiu} from './psiu.js';import {usa,em,cheio,elip,forma,traco} from './base.js';
import {OBJ,COISA,porta,passaro,flor,estrela} from './itens.js';import {Mundo,ENFEITES} from './mundo.js';import {FALAS} from './falas.js';
import {iniciar,falar,parar,mede,sfx,vol,ajusta,calaMusica,contexto} from './som.js';import * as OUV from './ouvido.js';import {Capa} from './capa.js';import * as A2 from './cenas.js';
// era: sair no meio de uma tela troca a era, e tudo o que a tela antiga ainda esperava fica parado para sempre
let era=0;const preso=()=>new Promise(()=>{}),depois=(f,ms)=>{const e=era;setTimeout(()=>e==era&&f(),ms)};
const $=s=>document.querySelector(s),cv=$('#c'),c=cv.getContext('2d'),cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),pausa=ms=>{const e=era;return new Promise(r=>setTimeout(()=>e==era&&r(),ms))},rnd=(a,b)=>a+Math.random()*(b-a);

// ---------------------------------------------------------------- escolhas e memória
const OP={
 cab:{ic:'cab',L:[['#dba544','#a96f2c','#f7d988','#94591f','#6d3f17','#7d4a1c'],['#7b4a2b','#4f2c1a','#b57a4a','#3f2113','#2e170d','#4a2817'],['#3d3134','#231a1f','#76636a','#1c1418','#120c0f','#2b2024'],['#e2702e','#a84616','#ffb070','#8a3510','#66260b','#9a4415'],['#f3d57a','#c79a45','#fff0b8','#a87a2c','#805a1e','#a87a2c']],k:['cab','cabS','cabL','lin','linS','sob']},
 jaq:{ic:'jaq',L:[['#22a99b','#137a7c'],['#e8453c','#ab2430'],['#3b7fe0','#24539e'],['#ff9a30','#cf6a18'],['#7a5cf0','#5238b8'],['#4fb646','#2f7f38']],k:['jaq','jaqS']},
 cal:{ic:'cal',L:[['#4166b4','#2b4585'],['#b98a55','#8a6238'],['#3c4252','#252a38'],['#3f9a52','#28703a'],['#c94b4b','#933038'],['#7d63c8','#574295']],k:['cal','calS']},
 ten:{ic:'ten',L:[['#ef5236','#b3302a'],['#2f8fe8','#1c62ac'],['#ffc53d','#dc9222'],['#49b84a','#2c8034'],['#f0619a','#b83c72'],['#3c4252','#252a38']],k:['ten','tenS']},
 spk:{ic:'spk',L:[['#2f74e8','#ffcb33'],['#e2333a','#fff4e0'],['#2fa84f','#ff9430'],['#7a4fd0','#ff8fc4'],['#f0619a','#5fe0d2'],['#2c3140','#8df04f']]}};
const ZERO=()=>({etapa:0,fase:0,criou:false,idade:0,mic:true,voz:1,musica:.6,treino:[],firme:0,cor:{cab:0,jaq:0,cal:0,ten:0,spk:0},amigos:[]});
let S=ZERO();try{const g=JSON.parse(localStorage.getItem('noah-world-1')||'null');if(g&&typeof g=='object')S={...S,...g,cor:{...S.cor,...g.cor}}}catch{}
const guarda=()=>{try{localStorage.setItem('noah-world-1',JSON.stringify(S))}catch{}};
const spk=()=>OP.spk.L[S.cor.spk];
function veste(){for(const k of['cab','jaq','cal','ten'])OP[k].k.forEach((n,i)=>COR[n]=OP[k].L[S.cor[k]][i]);N.A.cores=spk();document.documentElement.style.setProperty('--sa',spk()[0]);document.documentElement.style.setProperty('--sb',spk()[1]);desenhaSpikey()}
vol.voz=S.voz;vol.musica=S.musica;

// ---------------------------------------------------------------- personagens
const NOME={T:'Teco',K:'Mestre Pipoca',D:'Pato',G:'Tartaruga',R:'Raposa',P:'Pinguim'},EX={N:.72,T:.74,K:.86,D:.74,G:.74,R:.74,P:.74},QX=[-300,-830,620,920];
const VOLTA={N:206,D:128,P:118,G:132,R:255,K:120};let passoRef=1,quadro=0;
class Pers{constructor(k,x=0,y=90){this.k=k;this.A=new Ator(k);this.x=x;this.y=y;this.e=EX[k];this.dir=-1;this.vd=-1;this.vis=true;this.on=0;this.tela=document.createElement('canvas');this.id=Pers.n=(Pers.n||0)+1;this.A.fase=0;this.A.anda=0;this.fala=0;this.vel=0;this.h=null;this.pousou=0}
 toca(a){this.A.tocar(a);if(comArte()&&GESTO[a])(this.k=='N'?A2.N:this.k=='T'?A2.T:null)?.faz(GESTO[a]);return this}
 vai(x,y=this.y,v=330){this.ok?.();return new Promise(r=>{this.dst=[x,y,v];this.ok=r;if(Math.abs(x-this.x)>4)this.dir=x>this.x?1:-1})}
 para(){this.dst=null;const o=this.ok;this.ok=null;o?.()}
 // Teco: cada salto sai de um ponto e cai em outro; no chão o pé não escorrega
 salta(dt){const A=this.A,T=.52;if(this.h){const h=this.h,a=A.fase;A.fase+=dt/T;const u=A.fase;if(a<NOAR&&u>=NOAR)sfx.pulo();const g=cl((u-NOAR)/(1-NOAR));this.x=h[0]+h[2]*g;this.y=h[1]+h[3]*g;if(u>=1){this.h=null;A.fase=0;this.pousou=.13;solta(this.x,this.y,6,i=>({k:'p',vx:(i-2.5)*46,vy:-22-rnd(0,26),d:.42,g:70,r:rnd(9,15),cor:'#fff6dc'}))}return 1}
  if(this.pousou>0&&!this.dst){this.pousou-=dt;A.fase+=dt/T;return 1}
  if(this.dst){const[X,Y,v]=this.dst,dx=X-this.x,dy=Y-this.y,d=Math.hypot(dx,dy);if(d<14){this.x=X;this.y=Y;this.para();return this.pousou>0?1:0}const n=Math.max(1,Math.round(d/(v*T)));A.pulo=cl(d/n/175,.5,1.1);if(Math.abs(dx)>4)this.dir=dx>0?1:-1;this.h=[this.x,this.y,dx/n,dy/n];if(!(this.pousou>0))A.fase=.14;this.pousou=0;return 1}return 0}
 passo(dt){const A=this.A;let mov=0;if(this.k=='T')mov=this.salta(dt);
  else if(this.dst){const[X,Y,v]=this.dst,dx=X-this.x,dy=Y-this.y,d=Math.hypot(dx,dy);mov=1;this.vel+=(Math.min(v,d*6+70)-this.vel)*Math.min(1,dt*9);const p=this.vel*dt;if(d<=p+1){this.x=X;this.y=Y;this.vel=0;this.para();mov=this.dst?1:0}else{this.x+=dx/d*p;this.y+=dy/d*p;const a=A.fase;A.fase+=p/VOLTA[this.k];if(this.k=='N'&&this.vis&&Math.floor(a*2)!=Math.floor(A.fase*2))sfx.passo()}}else this.vel=0;
  A.anda+=((mov?1:0)-A.anda)*Math.min(1,dt*(mov?16:11));if(!mov&&A.anda<.02){A.anda=0;A.fase=this.k=='N'?.3:0}
  this.vd+=(this.dir-this.vd)*Math.min(1,dt*15);const f=this.fala?1:0;A.voz+=(f-A.voz)*Math.min(1,dt*9);A.boca=this.mic?micN:this.fala?mede():0;A.passo(dt)}
 desenha(c,v){if(!this.vis)return;const X=v.gx+(this.x-v.cx)*v.s,Y=v.gy+this.y*v.s,e=this.e*v.s;if(X<-330*e||X>v.W+330*e)return;const q=this.A.q;if(!q)return;const R=e*v.d;
  const sb=1-cl(-q.y/320,0,.5);c.fillStyle='rgba(28,72,48,.34)';c.beginPath();c.ellipse(X,Y+3*e,(this.k=='R'?112:104)*e*sb,15*e*sb,0,0,7);c.fill();
  if(!this.pronto||this.r!=R&&!v.mexe||(quadro+this.id)%(this.A.anda?Math.min(2,passoRef):passoRef)==0){const w=Math.ceil(QX[2]*R),h=Math.ceil(QX[3]*R);if(this.tela.width!=w||this.tela.height!=h){this.tela.width=w;this.tela.height=h}const x=this.x2??=this.tela.getContext('2d');x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,w,h);x.setTransform(R,0,0,R,-QX[0]*R,-QX[1]*R);this.A.desenha(x);this.r=R;this.pronto=1}
  c.save();c.translate(X,Y);const vf=Math.abs(this.vd),sx=(this.vd<0?1:-1)*(.62+.38*vf);c.scale(sx*e,e*(1+.05*(1-vf)));c.drawImage(this.tela,QX[0],QX[1],QX[2],QX[3]);c.restore();
  if(this.A.dorme){c.fillStyle='#fff';c.strokeStyle='#2b1a1e';c.lineJoin='round';for(let i=0;i<3;i++){const t=(tempo*.4+i/3)%1,z=(16+26*t)*v.s;c.globalAlpha=Math.sin(t*3.14);c.font=`800 ${z*1.6}px Baloo,sans-serif`;c.lineWidth=z*.28;const a=X+(60+70*t+12*Math.sin(t*7))*v.s,b=Y-(200+150*t)*v.s;c.strokeText('z',a,b);c.fillText('z',a,b)}c.globalAlpha=1}}
}
const N=new Pers('N',-60,90),T=new Pers('T',110,120);const B={};for(const k of'DGRPK')B[k]=new Pers(k);
const TODOS=[N,T,...Object.values(B)];
// arte do Neto (capa e praia do peixinho) numa tela própria. Sem WebGL, o jogo usa o desenho antigo
const X={k:'X',fala:0,toca(a){if(GESTO[a])A2.X?.faz(GESTO[a])}},EL={k:'E',fala:0,toca(a){if(GESTO[a])A2.E?.faz(GESTO[a])}},LIDOS=[...TODOS,X,EL];const FASES=[{cena:'peixe',roda:praiaDoPeixe},{cena:'cachorro',roda:telaCachorro},{cena:'folha',roda:telaFolha},{cena:'raposa',roda:telaRaposa},{cena:'elefante',roda:arena},{cena:'pato',roda:telaPato},{cena:'coelho',roda:telaCoelho},{cena:'pinguim',roda:telaPinguim},{cena:'coruja',roda:telaCoruja},{cena:'psiu',roda:telaPsiu},{cena:'polvo',roda:telaPolvo},{cena:'tartaruga',roda:telaTartaruga},{cena:'baleia',roda:telaBaleia},{cena:'lanterna',roda:telaLanterna},{cena:'tubarao',roda:telaTubarao}];let arte='carregando';const comArte=()=>arte=='ok'&&(cena=='titulo'||cena=='mapa'||FASES.some(f=>f.cena==cena));
const GESTO={festa:'pula',oi:'oi',rir:'rir',gira:'gira',danca:'danca',sacode:'sacode',cava:'cava',sopra:'sopra',chuta:'chuta',olha:'olha'};

// ---------------------------------------------------------------- câmera e tela
const LONGE=1.22;const M=new Mundo(),CP=new Capa(M);let W=1,H=1,D=1,tempo=0,cena='titulo';const cam={x:60,w:620,h:640,fx:.5,fy:null,s:0,gy:0,ax:0};
// resolução: começa alta e desce um degrau se o aparelho não acompanha
const DEGRAU=[2,1.6,1.3,1];let tetoD=(navigator.deviceMemory||8)<4?1.6:2;const deitado=()=>W/H>1.1;
function alvoCam(){if(cena=='titulo'&&CP.L)return{s:CP.L.s,gy:CP.L.pe,gx:W/2};const z=cena=='mundo'?LONGE:1,w=(deitado()?Math.max(cam.w,cam.wd||0):cam.w)*z;const s=Math.min(W/w,H/(cam.h*z)),fy=cam.fy??(deitado()?.77:.62);return{s,gy:H*fy,gx:W*cam.fx}}
let vis={};const X2=x=>vis.gx+(x-vis.cx)*vis.s,Y2=y=>vis.gy+y*vis.s;
function tamanho(){W=innerWidth;H=innerHeight;D=Math.min(tetoD,devicePixelRatio||1);cam.s=0;if(arte=='sem'){cv.width=W*D;cv.height=H*D;M.monta(Math.max(Math.min(W/560,H/640),.5)*D);CP.monta(W,H,D,parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--ts'))||0);if(fonteOk)CP.fazLogo()}else cv.width=cv.height=1;if(arte=='ok')A2.tam(W,H,D);lugarCapa();if(cena=='criar')camCriar()}
let fonteOk=false;const lugarCapa=()=>{if(arte=='ok'){const q=A2.caixaBotao(),b=$('#bjogar').style;if(q){b.left=q[0]-q[2]+'px';b.top=q[1]-q[2]+'px';b.width=b.height=2*q[2]+'px'}return}if(!CP.L)return;const[x,y,d]=CP.L.bot,b=$('#bjogar').style;b.left=x-d/2+'px';b.top=y-d/2+'px';b.width=b.height=d+'px';b.setProperty('--d',d+'px');if(cena=='titulo'){N.x=-CP.L.dx/CP.L.s;T.x=CP.L.dx/CP.L.s;N.y=0;T.y=6}};
addEventListener('resize',tamanho);
// a câmera responde ao dedo e, quando o aparelho deixa, à inclinação do celular
addEventListener('pointermove',e=>{if(e.pointerType!='mouse'||e.buttons||W>900)A2.inclina((e.clientX/W-.5)*1.6,(e.clientY/H-.5)*1.2)},{passive:true});
{let g0=null,b0=0;addEventListener('deviceorientation',e=>{if(e.gamma==null)return;const d=(screen.orientation?.angle||0)%180,g=d?e.beta:e.gamma,b=d?e.gamma:e.beta;g0??=g;b0||=b;g0+=(g-g0)*.02;b0+=(b-b0)*.02;const x=(g-g0)/14,y=(b-b0)/18;if(Math.abs(x)+Math.abs(y)>.05)A2.inclina(x,y)})}
function passoCam(dt){const a=alvoCam(),k=cam.s?1-Math.exp(-dt*3.2):1;const m0=cam.s;cam.s+=(a.s-cam.s)*k;cam.gy+=(a.gy-cam.gy)*k;cam.gx=cam.s==a.s&&k==1?a.gx:(cam.gx??a.gx)+(a.gx-(cam.gx??a.gx))*k;if(cam.segue){const o=N.x+(N.dst?N.dir*30:20);cam.x=Math.max(cam.min??-1e9,o)}cam.ax+=(cam.x-cam.ax)*(k==1?1:1-Math.exp(-dt*3.6));if(Math.abs(a.s-cam.s)<a.s*.004)cam.s=a.s;
 const cx=cam.ax;vis={s:cam.s,gx:cam.gx,gy:cam.gy,cx,W,H,d:D,mexe:cam.s!=a.s,x0:cx-cam.gx/cam.s,x1:cx+(W-cam.gx)/cam.s}}
const baixo=()=>{const a=alvoCam();return(H-a.gy)/a.s};

// ---------------------------------------------------------------- partículas e desenho
let PT=[];const solta=(x,y,n,f)=>{for(let i=0;i<n;i++)PT.push({x,y,t:0,...f(i)})};
const CR=['#ffcf3f','#ee3b36','#2f9fe8','#4db352','#ff6fa5','#7a5cf0'];
const brilha=(x,y,n=12,cor)=>solta(x,y,n,i=>{const a=i/n*6.283+rnd(-.2,.2),v=rnd(130,330);return{k:'e',vx:Math.cos(a)*v,vy:Math.sin(a)*v-60,d:rnd(.5,.9),g:260,r:rnd(7,15),cor:cor||(i%2?'#ffe35a':'#fff')}});
const confete=()=>solta(vis.cx,-700,matchMedia('(prefers-reduced-motion:reduce)').matches?14:90,i=>({k:'c',x:vis.cx+rnd(-420,420),y:rnd(-1000,-560),vx:rnd(-40,40),vy:rnd(120,260),d:rnd(2.4,4),g:40,r:rnd(9,15),cor:CR[i%6],a:rnd(0,6)}));
let cenario=[]; // coisas da missão: {y, f(c)} em unidades do mundo
let alvos=[];let brilhoAlvo=null;
const noMundo=(x,y,f,e=1,a=0)=>{c.save();c.translate(X2(x),Y2(y));c.scale(vis.s*e,vis.s*e);if(a)c.rotate(a);usa(c);f();c.restore()};
const PET=Array.from({length:16},(_,i)=>({a:Math.random(),b:Math.random(),v:.5+Math.random(),i}));
function petalas(){for(const p of PET){const y=((p.b+tempo*.022*p.v)%1),x=((p.a+tempo*.012*p.v+.03*Math.sin(tempo*.8+p.i))%1),e=(.55+.5*p.v)*Math.min(1.3,H/800+.3);c.save();c.translate(x*(W+60)-30,y*(H+40)-20);c.rotate(tempo*.7*p.v+p.i);c.scale(e,e*(.45+.55*Math.abs(Math.sin(tempo*1.3+p.i))));c.globalAlpha=.85;c.fillStyle=p.i%4?'#ffc2d6':'#fff';c.beginPath();c.moveTo(0,-8);c.quadraticCurveTo(9,-3,0,8);c.quadraticCurveTo(-9,-3,0,-8);c.fill();c.restore()}c.globalAlpha=1}
function desenhaArte(dt){const n=mede();if(cena=='mapa')A2.falaMapa(T.fala,N.fala,N.mic?micN:n);for(const[a,p]of[[A2.N,N],[A2.T,T],[A2.X,X],[A2.E,EL]])if(a){a.fala=p.fala;a.nivel=p.mic?micN:p.fala?n:0}A2.quadro(dt)}
function desenha(dt){if(comArte())return desenhaArte(dt);if(cena=='titulo'&&arte=='carregando')return;c.setTransform(D,0,0,D,0,0);const v=vis;if(cena=='titulo'){CP.desenha(c,tempo);petalas();N.desenha(c,v);T.desenha(c,v);CP.desenhaLogo(c,tempo);return}M.ceu(c,v,tempo);M.chao(c,v,tempo);
 const L=[];for(const[n,x,y,e,a]of ENFEITES)if(x>v.x0-420&&x<v.x1+420)L.push([y,()=>{const b=balanco[x]||0;M.peca(c,n,X2(x),Y2(y),e*v.s,a,0);if(b){}} ,n,x,y,e,a]);
 for(const k of cenario)if(k.x==null||k.x>v.x0-500&&k.x<v.x1+500)L.push([k.y,k.f]);for(const p of TODOS)L.push([p.y+(p.z||0),()=>p.desenha(c,v)]);
 L.sort((a,b)=>a[0]-b[0]);for(const o of L){if(o[2]){const[,,n,x,y,e,a]=o,b=balanco[x]||0;c.save();c.translate(X2(x),Y2(y));c.scale(1+b*.10,1-b*.13);c.translate(-X2(x),-Y2(y));M.peca(c,n,X2(x),Y2(y),e*v.s,a||[]);c.restore()}else o[1]()}
 if(brilhoAlvo){const a=alvos.find(z=>z.id==brilhoAlvo);if(a)noMundo(a.x,a.y,()=>{const p=(tempo*1.1)%1;c.strokeStyle='#fff';c.lineWidth=9;c.globalAlpha=1-p;c.beginPath();c.arc(0,0,a.r*(.8+.5*p),0,7);c.stroke();c.strokeStyle='#ffe35a';c.globalAlpha=.9;c.lineWidth=7;c.setLineDash([16,14]);c.lineDashOffset=-tempo*50;c.beginPath();c.arc(0,0,a.r*1.02,0,7);c.stroke()})}
 petalas();
 for(const p of PT){noMundo(p.x,p.y,()=>{c.globalAlpha=cl((p.d-p.t)/.3);if(p.k=='c'){c.rotate(p.a+p.t*4);c.scale(1,Math.sin(p.t*7+p.a));c.fillStyle=p.cor;c.fillRect(-p.r/2,-p.r/3,p.r,p.r*.66)}else if(p.k=='p'){c.globalAlpha=.75*cl((p.d-p.t)/p.d);cheio(elip(0,0,p.r*(1+p.t*2),p.r*(.75+p.t*1.4)),p.cor)}else if(p.k=='n'){c.scale(p.r,p.r);cheio(elip(0,0,8,6,-.3),p.cor);traco('M7,-2 L7,-30 C10,-22 18,-22 18,-12',3,p.cor)}else{const s=p.r*Math.sin(cl(p.t/p.d)*3.14);cheio(`M0,${-s} C${s*.15},${-s*.2} ${s*.2},${-s*.15} ${s},0 C${s*.2},${s*.15} ${s*.15},${s*.2} 0,${s} C${-s*.15},${s*.2} ${-s*.2},${s*.15} ${-s},0 C${-s*.2},${-s*.15} ${-s*.15},${-s*.2} 0,${-s}Z`,p.cor)}})}
 if(seta&&cena=='mundo'){const x=N.x+Math.min(210,(vis.x1-N.x)*.62),y=Math.min(118,(H-vis.gy)/vis.s-56);noMundo(x+14*Math.sin(tempo*5),y,()=>{forma('M-46,-17 L6,-17 L6,-42 L56,0 L6,42 L6,17 L-46,17 C-54,17 -54,-17 -46,-17Z','#ffc93c',{l:5,sombra:'M-60,4 L70,4 L70,50 L-60,50Z',cs:'#dc9222'})})}
}
const balanco={};const treme=async x=>{if(balanco[x])return;const t0=tempo;while(tempo-t0<.6){balanco[x]=Math.sin((tempo-t0)*21)*(1-(tempo-t0)/.6);await quadroNovo()}delete balanco[x]};
let esperaQ=[];const quadroNovo=()=>new Promise(r=>esperaQ.push(r));
const anima=async(d,f)=>{const t0=tempo;let k=0;while(k<1){k=cl((tempo-t0)/d);f(k);if(k<1)await quadroNovo()}};
const mola=t=>t>=1?1:1-Math.cos(t*4.5*Math.PI)*Math.exp(-t*6);

let pesado=0,ult=performance.now(),med=16,lento=0;function laco(t){const real=t-ult,dt=Math.min(.05,real/1000);ult=t;if(real<200){med+=(real-med)*.05;if(++lento>90){lento=0;passoRef=med>32?3:med>24?2:med<22?1:passoRef;pesado=med>25?pesado+1:0;if(pesado>1&&!document.hidden){const d=DEGRAU.find(v=>v<Math.min(tetoD,devicePixelRatio||1)-.05);pesado=0;if(d){tetoD=d;tamanho()}}}}
 tempo+=dt;quadro++;passoCam(dt);for(const p of TODOS)if(p.vis)p.passo(dt);for(const p of PT){p.t+=dt;p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt}PT=PT.filter(p=>p.t<p.d);
 const E=esperaQ;esperaQ=[];for(const r of E)r();if(!telaAberta)desenha(dt);else fichaViva(dt);requestAnimationFrame(laco)}

// ---------------------------------------------------------------- falas e legenda
let ultima=null,vezFala=0;const TD=['#titulo','#criar','#spikey','#pais','#fim'];
const legenda=t=>{$('#legenda').hidden=!t;if(t)$('#legenda p').textContent=t};
async function diz(p,id,{pede:q}={}){const m=++vezFala;for(const o of LIDOS)o.fala=0;if(p)p.fala=1;legenda(FALAS[id]);if(q)ultima=[p,id];$('#brepete').hidden=!q;const e=era;await falar(id);if(e!=era)return preso();if(p)p.fala=vezFala==m?0:p.fala;if(m==vezFala&&!q)legenda('')}
const cala=()=>{vezFala++;for(const o of LIDOS)o.fala=0;parar()};
$('#brepete').onclick=()=>{if(ultima)diz(ultima[0],ultima[1],{pede:1})};
const BOA=['t_boa1','t_boa2','t_boa3','t_boa4'];let ib=0;const elogia=()=>diz(T,BOA[ib++%4]);

// ---------------------------------------------------------------- toque
let espera=null,seta=false,andando=null;
cv.addEventListener('pointerdown',e=>{iniciar();if(comArte()&&cena!='titulo')return tocaPeixe(e.clientX,e.clientY);const x=vis.cx+(e.clientX-vis.gx)/vis.s,y=(e.clientY-vis.gy)/vis.s;let m=null,md=1.25;for(const a of alvos){const d=Math.hypot(x-a.x,y-a.y)/a.r;if(d<md){md=d;m=a}}
 if(m&&espera){const r=espera;espera=null;r(m.id);return}
 if(cena!='mundo')return;
 if(espera==null&&andando){let en=null;for(const[n,ex,ey,k]of ENFEITES){const hh={arvorinha:250,casa:170,cogumelo:170,moita:130,coqueiro:420}[n]*k;if(Math.abs(x-ex)<70*k&&y<ey&&y>ey-hh)en=ex}if(en!=null){treme(en);sfx.boing();brilha(en,-150,8);}
  if(Math.hypot(x-T.x,y-(T.y-110))<95&&!T.dst){T.toca(['rir','oi','festa'][ib++%3]);sfx.pop();return}andando(x);return}
 for(const p of TODOS)if(p.vis&&Math.hypot(x-p.x,y-(p.y-110))<95&&!p.A.dorme&&!p.fala){p.toca(p.k=='N'?'oi':'rir');sfx.pop();break}});
// espera a criança tocar em um alvo; se demorar, repete o pedido e mostra o brilho
async function pede({quem,fala,dica}){let vivo=true;const id=fala?diz(quem||T,fala,{pede:1}):0;void id;let n=0;(async()=>{while(vivo){for(let i=0;i<90&&vivo;i++)await pausa(100);if(!vivo||document.hidden||telaAberta)continue;n++;brilhoAlvo=typeof dica=='function'?dica():dica;if(fala&&n<4)diz(quem||T,fala,{pede:1})}})();const r=await new Promise(r=>espera=r);vivo=false;cala();sfx.toque();return r}

// ---------------------------------------------------------------- conversa: a criança responde falando
let mic=null,micN=0,voz=false,falouVolta=false;const TREINA=k=>FALAS['m_'+k]||FALAS[k];
const DICA={x:'x',s:'s',z:'z',k:'k',l:'l',r:'r',h:'h',p:'p',b:'p',m:'p',t:'t',d:'t'};
// que som faltou na troca: compara a palavra certa com o que foi ouvido
function somTrocado(k,ouviu){const c=OUV.fonemas(k);if(!c)return null;for(const f of'xskzrlhtdpbm')if(c.includes(f)&&![...ouviu].some(o=>o==f))return DICA[f];return null}
const cartao=(k,pas=0)=>{const e=$('#palavra');e.hidden=!k;if(!k)return;const t=(FALAS['l_'+k]||'').split(/[- ]/),S2=FALAS['l_'+k].includes('-')?'':' ';e.replaceChildren(...t.map((x,i)=>{const b=document.createElement('b');b.textContent=x+S2;b.style.setProperty('--d',(i*pas).toFixed(2)+'s');b.className=pas?'canta':'';return b}))};
const digaP=(q,k)=>{cartao(k);return diz(q,FALAS['m_'+k]?'m_'+k:k)};
async function devagar(q,k){cartao(k,/^[fgj]\d/.test(k)?.34:.42);await diz(q,'l_'+k)}
const mostraMic=e=>{const b=$('#bmic');b.hidden=!e;b.className=e||''};
// liga o ouvido por alguns segundos. devolve o som, ou null se ninguém falou
async function ouve(op={}){const e0=era;await pausa(120);while(telaAberta||document.hidden)await pausa(200);if(!mic?.vivo()){await religa();if(!voz)return null}calaMusica(true);escutando=true;sfx.vez();await pausa(230);mostraMic('ouvindo');N.fala=1;N.mic=1;T.A.alvo=[-.7,0];let som=null;
 som=await mic.escuta({...op,nivel:v=>{micN+=(v-micN)*.5;$('#bmic').style.setProperty('--n',micN.toFixed(2))},sinal:()=>e0!=era||telaAberta||document.hidden||op.sinal?.()});if(e0!=era)return preso();N.fala=0;N.mic=0;micN=0;T.A.alvo=null;escutando=false;mostraMic(null);if(!voz)return null;if(som)sfx.ouvi();if(telaAberta)return ouve(op);return som}
async function religa(){try{mic=await OUV.microfone(contexto())}catch{mic=null;voz=false}}
const FIRME=[.0,.35,-.3];
const guardaTreino=k=>{if(!S.treino.includes(k)){S.treino.push(k);guarda()}},tiraTreino=k=>{if(S.treino.includes(k)){S.treino=S.treino.filter(x=>x!=k);guarda()}};
// o Teco acalma, fala certo e a aventura segue. A palavra fica guardada para treinar depois.
async function ajuda(quem,k,frase='t_calma'){T.dir=quem==T?T.dir:T.dir;quem.toca('oi');await diz(quem,frase);await diz(quem==EL?T:quem,'t_assim');await digaP(quem,k);await pausa(250);await devagar(quem,k);guardaTreino(k);if(!falouVolta){falouVolta=true;await diz(T,'t_volta')}cartao(null)}
// pergunta, escuta, ensina. devolve 'certo' ou 'ajuda'
async function conversa({quem=T,pergunta,alvo,outras=[],aoOutra,aoErro,falaOutra='t_outra'}){let n=0,sil=0;const aj=quem==EL||quem==X?T:quem;pedido=[alvo];await diz(quem,pergunta,{pede:1});for(;;){const som=await ouve(sil>2?{espera:20000}:{});if(!voz)return'toque';
  if(!som){if(++sil<3){T.toca('curioso');await diz(aj,'t_ouvi');await diz(quem,pergunta,{pede:1})}else if(sil<9)await diz(quem,pergunta,{pede:1});continue}sil=0;
  const v=OUV.avalia(som,alvo,outras,FIRME[S.firme]+.22*n);registro.push({alvo,...v});if(v.v=='certo'){cartao(null);legenda('');if(!n)tiraTreino(alvo);return'certo'}
  n++;sfx.boing();aoErro?.();if(n>=3){await ajuda(quem==X?T:quem,alvo,quem.k=='K'?'k_calma':quem==EL?'e_calma':'t_calma');return'ajuda'}
  if(v.v=='outra'&&aoOutra){await Promise.all([aoOutra(v.outra),diz(T,falaOutra)]);if(n<2){await diz(quem,pergunta,{pede:1});continue}}
  if(n==1){await diz(aj,'t_quase1');await digaP(quem==X?T:quem,alvo);const z=v.v=='troca'?somTrocado(alvo,v.ouviu):null;if(z){T.toca('curioso');await diz(aj,'z_'+z)}await devagar(quem==X?T:quem,alvo)}else{await diz(aj,'t_quase2');await devagar(quem==X?T:quem,alvo);await pausa(200);await devagar(quem==X?T:quem,alvo)}
  await diz(aj,'t_vez'+(n>1?2:1))}}
const registro=[];let pedido=null;
// fala livre: oi, tchau, vamos. Qualquer som da criança vale
async function solto(quem,pergunta,vezes=2,op={}){pedido=null;for(let i=0;i<vezes;i++){if(!voz)return false;await diz(quem,pergunta,{pede:1});const s=await ouve({espera:4500,maximo:2500,...op});if(op.sinal?.())return false;if(s){legenda('');return true}}legenda('');return false}
// O microfone é pedido uma vez só, no toque do botão de jogar. Depois o jogo escuta sozinho, sem pedir de novo.
let ligandoMic=null,avisou=false,porque='';
function ligaMic(){if(voz||!S.mic)return ligandoMic=Promise.resolve(voz);if(!navigator.mediaDevices?.getUserMedia){porque='sem';return ligandoMic=Promise.resolve(false)}
 OUV.carrega();return ligandoMic=OUV.microfone(contexto()).then(async m=>{mic=m;if(!await OUV.carrega())throw{name:'rede'};voz=true;navigator.wakeLock?.request('screen').catch(()=>{});return true}).catch(e=>{mic?.fecha();mic=null;porque=e?.name=='NotFoundError'?'falta':e?.name=='rede'?'rede':'nao';return false})}
const AVISO={sem:'Este navegador não libera o microfone. Abra o jogo no Chrome ou no Safari.',falta:'Não achei um microfone neste aparelho.',rede:'A internet falhou. Toque no microfone para tentar de novo.',nao:'O microfone está bloqueado. Toque no cadeado ao lado do endereço, permita o microfone e toque aqui de novo.'};
async function pedeMic(){if(voz||!S.mic)return;const e=era,lig=await(ligandoMic||ligaMic());if(e!=era)return preso();if(lig)return;if(avisou)return;avisou=true;const t=$('#micro'),claude=!!window.claude;t.hidden=false;t.className='tela negado';$('#micro .nega').textContent=claude?'O aplicativo do Claude não libera o microfone para jogos. Abra pelo endereço do jogo, no navegador:':AVISO[porque];$('#bfora').hidden=!claude;
 await new Promise(ok=>{$('#bligar').onclick=async()=>{sfx.toque();t.className='tela ligando';if(await ligaMic())ok();else{t.className='tela negado';if(!claude)$('#micro .nega').textContent=AVISO[porque]}};$('#btocar').onclick=()=>{sfx.toque();ok()}});t.hidden=true}

// ---------------------------------------------------------------- caminhada
const POSTO=[0,1300,2400,3500,4600,5800];const FIM=5800;
async function caminha(ate){cam.segue=true;cam.fy=null;cam.min=undefined;cam.w=740;cam.h=790;cam.wd=0;seta=true;let desde=tempo,av=0;const esq=N.x-240;
 await new Promise(r=>{let fim=false;andando=x=>{desde=tempo;if(fim)return;cala();if(x>N.x+30){seta=false;const d=x>N.x+100||1?ate:x;N.vai(d,90).then(()=>{if(!fim&&Math.abs(N.x-ate)<6){fim=true;r()}})}else if(x<N.x-60){N.vai(Math.max(esq,x),90).then(()=>{seta=!fim})}};
  if(voz)(async()=>{for(let i=0;i<3&&!fim&&!N.dst&&voz;i++){desde=tempo+99;T.toca('oi');await diz(T,'t_vamos');legenda('');if(fim||N.dst)break;const s=await ouve({espera:6000,maximo:2000,sinal:()=>fim||N.dst||!andando});if(fim||N.dst)break;if(s){N.toca('festa');await pausa(250);andando?.(N.x+300);break}}desde=tempo})();
  (async()=>{while(!fim){await quadroNovo();if(!T.h){const fx=N.dst?N.dst[0]:N.x,pr=N.x+N.dir*N.vel*.5,al=(N.dst&&(fx-pr)*N.dir>0?pr:fx)-N.dir*135;if(Math.abs(al-T.x)>70)T.vai(al,122,520);else if(!N.dst&&!T.dst)T.dir=N.dir}if(cena!='mundo')desde=tempo;if(!N.dst&&!telaAberta&&tempo-desde>8&&av<3){desde=tempo;av++;T.toca('oi');diz(T,av==1?'t_anda':'t_vem')}}})()});
 andando=null;seta=false;cam.segue=false;cala();legenda('')}
// lugares do Noah e do Teco durante uma brincadeira
async function arruma(x,{w=760,h=800,fy=.62,mg=118,fd=.70}={}){cam.segue=false;cam.fy=deitado()?fd:fy;if(!deitado()&&W/H>.65)w=Math.max(w,980);cam.x=x;cam.w=w;cam.h=h;cam.wd=1260;const d=deitado(),yb=d?Math.min(130,baixo()-10):Math.min(470,baixo()-(mg/alvoCam().s));const p=d?[[x-440,yb-20],[x-570,yb]]:[[x-215,yb],[x-40,yb+14]];await Promise.all([N.vai(p[0][0],p[0][1],380),T.vai(p[1][0],p[1][1],380)]);N.dir=T.dir=1;return yb}
async function voltaTrilha(){cam.fy=null;cam.wd=0;await Promise.all([N.vai(cam.x+20,90,380),T.vai(cam.x-140,122,380)]);N.dir=T.dir=1}

// ---------------------------------------------------------------- novo amigo
async function amigo(k,frase,x,y){const p=B[k];sfx.festa();p.toca('poder');brilha(x,y-120,18);N.toca('festa');T.toca('festa');await diz(p,frase);
 N.toca('relogio');sfx.brilho();if(!S.amigos.includes(k))S.amigos.push(k);S.etapa++;guarda();trilha();const b=$('#bspikey');b.classList.remove('pula');void b.offsetWidth;b.classList.add('pula');await Promise.all([diz(T,S.amigos.length==1?'t_ficha':BOA[ib++%4]),pausa(1500)]);
 if(voz){if(await solto(T,'t_tchau',1))N.toca('oi');p.toca('oi');await pausa(500)}cenario=cenario.filter(z=>z.fica);const v=voltaTrilha();p.z=0;p.vai(x+1100,60,{D:310,P:270,G:185,R:560}[k]).then(()=>{p.vis=false});await v}

// ---------------------------------------------------------------- chegada
async function praia(){N.x=-40;T.x=150;N.y=90;T.y=124;N.dir=1;T.dir=-1;cam.x=90;cam.w=560;cam.h=660;cam.wd=0;
 let px=0,py=0,pa=0;cenario=[{x:205,y:300,f:()=>noMundo(205-30+px,-300+py,()=>OBJ.peixe(),1,pa+.12*Math.sin(tempo*5))}];
 T.toca('festa');await diz(T,'t_praia1');if(voz){if(await solto(T,'t_oi')){N.toca('oi');T.toca('festa');await pausa(700)}}T.dir=1;T.toca('curioso');alvos=[{id:'peixe',x:175,y:-300,r:85}];brilhoAlvo='peixe';let res='toque';if(voz){alvos=[];await pausa(500);res=await conversa({pergunta:'t_quebicho',alvo:'peixe',outras:['pato','bola','sapato'],aoErro(){anima(.7,k=>pa=.3*Math.sin(k*20)*(1-k))}});if(res=='certo'){sfx.certo();N.toca('festa');brilha(175,-300,16);await diz(T,'w_peixe')}if(res=='toque')alvos=[{id:'peixe',x:175,y:-300,r:85}]}if(!voz||res=='certo')await diz(T,'t_praia2');
 espera=null;if(!voz){const q=new Promise(r=>espera=r);await Promise.race([q,pausa(5000)]);espera=null}alvos=[];brilhoAlvo=null;sfx.boing();await anima(.9,k=>{px=-330*k;py=-150*Math.sin(k*3.14)+430*k*k;pa=-9*k});sfx.splash();brilha(-155,130,14,'#bff0ff');cenario=[];T.toca('rir');N.toca('rir');T.dir=-1;await pausa(1100);
 await diz(T,'t_praia3');T.toca('mochila');await pausa(1500);sfx.brilho();await pausa(700);await T.vai(70,124);await Promise.all([diz(T,'t_spikey'),pausa(300).then(()=>{N.toca('relogio');$('#bspikey').hidden=false;$('#bspikey').classList.add('pula')})]);T.dir=1;
 S.etapa=1;guarda();trilha()}

// ---------------------------------------------------------------- pato: a árvore maluca
async function pato(){const x=POSTO[1]+60,p=B.D;p.vis=true;p.x=x+230;p.y=60;p.dir=-1;const n=S.idade;let itens=['sapato','peixe','maca','bola',...(n?['chapeu']:[]),...(n>1?['balao']:[])];const L=[[-205,-380],[0,-540],[205,-380],[0,-350],[-190,-535],[190,-535]];const O=itens.map((k,i)=>({k,x:x+L[i][0],y:L[i][1],e:1,a:0,o:0,i}));let frutas=0;
 cenario=[{x,y:-6,fica:1,f:()=>M.peca(c,'arvore',X2(x),Y2(-6),vis.s,[])},{x,y:-5,fica:1,f:()=>{for(const o of O)if(o.e>.01)noMundo(o.x+o.o,o.y+5*Math.sin(tempo*2+o.i),()=>{cheio(elip(0,0,78,74),'rgba(255,255,255,.24)');OBJ[o.k]()},o.e,o.a+.07*Math.sin(tempo*1.7+o.i));if(frutas)for(const[a,b]of[[-250,-430],[-120,-500],[30,-560],[170,-500],[250,-410],[-60,-370],[90,-390],[-190,-330]])noMundo(x+a,b,()=>OBJ.maca(),.5*frutas,.1*Math.sin(tempo*2+a))}}];
 await arruma(x,{h:deitado()?930:800,fd:.80});p.toca('confuso');await diz(p,'d_1');
 const R=[[['t_agua','peixe'],['t_pe','sapato'],['t_fruta','maca']],[['t_agua','peixe'],['t_cabeca','chapeu'],['t_pe','sapato'],['t_fruta','maca']],[['t_rpato','sapato'],['t_rceu','chapeu'],['t_raviao','balao'],['t_rcola','bola'],['t_fruta','maca']]][n];
 for(const[f,certo]of R){let er=0;for(;;){alvos=O.filter(o=>o.e>.5).map(o=>({id:o.k,x:o.x,y:o.y,r:82}));let t,aj=0;if(voz){brilhoAlvo=null;const z=await conversa({pergunta:f,alvo:certo,outras:O.filter(o=>o.e>.5).map(o=>o.k),aoOutra(k){const w=O.find(z=>z.k==k);return w&&anima(.7,k=>{w.o=22*Math.sin(k*24)*(1-k)})},aoErro(){p.toca('rir')}});if(z=='toque')continue;t=certo;aj=z=='ajuda'}else t=await pede({fala:f,dica:certo});const o=O.find(z=>z.k==t);if(t==certo){alvos=[];brilhoAlvo=null;sfx.certo();brilha(o.x,o.y,14);if(!aj)diz(T,'w_'+t);await anima(.5,k=>{o.e=1+.45*Math.sin(k*3.14);o.a=.3*Math.sin(k*12)});await pausa(350);const x0=o.x,y0=o.y,dx=(x+(o.i%2?330:-330))-o.x;sfx.pop();await anima(.7,k=>{o.x=x0+dx*k;o.y=y0-190*Math.sin(k*2.6)+320*k*k;o.a=7*k;o.e=1-k*k*.98});o.e=0;if(certo!='maca'&&!aj){N.toca('oi');await elogia()}break}
   er++;sfx.boing();p.toca('rir');const an=anima(.7,k=>{o.o=22*Math.sin(k*24)*(1-k);o.a=.25*Math.sin(k*20)*(1-k)});await Promise.all([an,falaPar('w_'+t)]);if(er>1)brilhoAlvo=certo;await diz(T,er%2?'t_miss1':'t_miss2')}}
 alvos=[];for(const o of O)o.e=0;sfx.brilho();await anima(.8,k=>{frutas=mola(k)});frutas=1;
 await amigo('D','d_ok',p.x,p.y)}
let certa='';const falaPar=id=>diz(T,id);

// ---------------------------------------------------------------- tartaruga: toc toc toc
async function tartaruga(){const x=POSTO[2]+60,p=B.G;p.vis=true;p.x=x+40;p.y=70;p.dir=-1;p.A.dorme=true;p.e=.95;let n=0,pul=0;
 cenario=[{x,y:71,f:()=>{for(let i=0;i<3;i++)noMundo(x+40+(i-1)*92,-400,()=>estrela(38,i<n?'#ffe35a':'#e9e2d0',4),i==n-1?1+.5*pul:1)}}];
 await arruma(x,{w:700,h:760,fy:.52});T.toca('curioso');await diz(T,'t_tart1');alvos=[{id:'g',x:p.x,y:p.y-150,r:170}];
 const soma=()=>{if(n>=3)return;n++;pul=1;sfx.toc();sfx.conta(n-1);brilha(p.x+rnd(-60,60),p.y-160,7);p.A.val.sq=-.12;p.A.v.y=-260;anima(.3,k=>pul=1-k)};
 if(voz){alvos=[];const z=await conversa({pergunta:'t_acorda',alvo:'acorda'});if(z!='toque'){soma();await pausa(500);while(n<3&&voz){await diz(T,'t_vez2',{pede:1});if(await ouve({espera:5000}))soma();else if(n<3){await digaP(T,'acorda');soma()}cartao(null);await pausa(450)}}if(!voz)alvos=[{id:'g',x:p.x,y:p.y-150,r:170}]}
 if(n<3)diz(T,'t_tart2',{pede:1});let i0=tempo;(async()=>{let v=0;while(n<3){await pausa(300);if(!telaAberta&&tempo-i0>9&&v<4&&n<3){i0=tempo;v++;brilhoAlvo='g';diz(T,'t_tart2',{pede:1})}}})();
 while(n<3){const t=await new Promise(r=>espera=r);if(t=='g'){i0=tempo;soma()}}
 espera=null;alvos=[];brilhoAlvo=null;cala();legenda('');await pausa(450);p.A.dorme=false;p.toca('susto');sfx.certo();await pausa(900);p.toca('oi');await diz(p,'g_1');await amigo('G','g_ok',p.x,p.y);p.e=EX.G}

// ---------------------------------------------------------------- raposa: esconde-esconde
async function raposa(){const x=POSTO[3]+60,p=B.R,n=S.idade;p.vis=true;p.x=x;p.y=60;p.dir=-1;const nomes=['pedra','cogumelo','moita','tronco'].slice(0,n?4:3),dx=nomes.length==3?[-245,0,245]:[-280,-94,94,280],esc=nomes.length==3?1.02:.82,cx=x;
 const Q=nomes.map((k,i)=>({k,x:cx+dx[i],b:0}));cenario=Q.map(o=>({x:o.x,y:10,f:()=>{c.save();c.translate(X2(o.x),Y2(10));c.scale(1+o.b*.1,1-o.b*.12);c.translate(-X2(o.x),-Y2(10));M.peca(c,o.k,X2(o.x),Y2(10),esc*vis.s,[]);c.restore()}}));
 await arruma(x,{fy:.46});p.toca('oi');await diz(p,'r_1');const bal=o=>anima(.6,k=>o.b=Math.sin(k*18)*(1-k));
 const CL={pedra:'t_pedra',cogumelo:'t_cogu',moita:'t_moita',tronco:'t_tronco'};if(voz)await diz(p,'r_2');const J=voz?[['moita','pedra'],['cogumelo','moita','pedra'],['tronco','cogumelo','pedra']][n].map(k=>['t_cade',[k]]):n==2?[['t_2a',['cogumelo','pedra']],['t_2b',['tronco','moita']],['t_2c',['pedra','tronco']]]:(n?['moita','pedra','tronco']:['cogumelo','pedra']).map(k=>[CL[k],[k]]);
 for(const[f,seq]of J){sfx.vento();p.toca('oi');const fim=seq[seq.length-1],qf=Q.find(o=>o.k==fim);const bd=vis.x1+170,be=vis.x0-170;await p.vai(bd,40,640);p.y=1;const vo=p.vai(be,1,760);for(const o of [...Q].reverse())(async()=>{while(p.dst&&p.x>o.x)await quadroNovo();bal(o)})();await vo;p.vis=false;p.x=qf.x;await pausa(250);
  if(voz){p.e=.62;p.y=1;p.vis=true;p.toca('curioso')}
  let i=0,er=0;while(i<seq.length){if(voz){const z=await conversa({pergunta:f,alvo:seq[0],outras:Q.map(o=>o.k),aoOutra:k=>bal(Q.find(o=>o.k==k)),aoErro(){bal(qf);p.toca('rir')}});if(z!='toque'){i++;bal(qf);sfx.certo();brilha(qf.x,-110,10);break}p.vis=false}alvos=Q.map(o=>({id:o.k,x:o.x,y:-70*esc,r:96}));const t=await pede({fala:f,dica:()=>seq[i]}),o=Q.find(z=>z.k==t);bal(o);if(t==seq[i]){i++;brilhoAlvo=null;sfx.certo();brilha(o.x,-110,10)}else{er++;i=0;sfx.boing();T.toca('confuso');if(er>1)brilhoAlvo=seq[0];await diz(T,'t_nada')}}
  alvos=[];p.vis=true;p.e=EX.R;p.x=qf.x;p.y=2;p.pronto=0;await anima(.35,k=>{p.y=2-120*Math.sin(k*1.57)});p.z=60;p.toca('festa');brilha(p.x,-230,16);await diz(p,'r_ach');p.z=60;await p.vai(p.x,60,500);p.z=0}
 await amigo('R','r_ok',p.x,p.y)}

// ---------------------------------------------------------------- pinguim: flores cantoras
// a criança fala as cores na ordem: pode ser uma de cada vez ou todas juntas
const ajudou=new Set;  // cor em que o Teco já ajudou: dali em diante, um erro só e a música segue
async function falaCores(p,F,seq,NC,canta){let i=0,n=0,sil=0;const X1=p==X,c2=X1?'v_c2':'p_c2',c3=X1?'v_c3':c3,e=X1?T:p,nomes=NC.slice(0,F.length),resta=()=>seq.slice(i).map(k=>NC[k]);await diz(p,seq.length>1?c2:c3,{pede:1});
 while(i<seq.length){pedido=resta();const som=await ouve({maximo:2200+1300*(seq.length-i),silencio:750});if(!voz)return false;if(!som){if(++sil>8)continue;await diz(e,'t_ouvi');for(const k of seq.slice(i))await canta(F[k]);await diz(p,c3,{pede:1});continue}sil=0;
  const v=OUV.sequencia(som,resta(),nomes,FIRME[S.firme]+.22*n);registro.push({alvo:resta().join(' '),...v});if(v.n){for(let j=0;j<v.n;j++){await canta(F[seq[i]]);i++}if(i<seq.length)await diz(p,c3,{pede:1});continue}
  n++;sfx.boing();const k=NC[seq[i]],o=F[seq[i]],ja=ajudou.has(k);
  if(n>=3||ja){if(!ja)await diz(T,'t_calma');await diz(T,'t_assim');ajudou.add(k);guardaTreino(k);while(i<seq.length){canta(F[seq[i]],.9);await digaP(T,NC[seq[i]]);i++}cartao(null);if(!falouVolta){falouVolta=true;await diz(T,'t_volta')}break}
  await diz(e,v.v=='outra'?'t_outra':'t_quase1');canta(o,.9);await digaP(e,k);if(n>1||v.v=='troca')await devagar(e,k);cartao(null);if(v.v=='outra'){await pausa(200);for(const z of seq.slice(i))await canta(F[z])}await diz(p,c3,{pede:1})}
 cartao(null);return true}
async function pinguim(){ajudou.clear();const x=POSTO[4]+60,p=B.P,n=S.idade;p.vis=true;p.x=x+30;p.y=-4;p.dir=-1;const nf=n?4:3,CF=[['#ff6fa5','#cf3f7c'],['#ffd83a','#e0a31c'],['#4fa8ff','#2470d0'],['#a573f0','#6f42c4']],NC=['rosa','amarela','azul','roxa'],dx=nf==3?[-235,0,235]:[-276,-92,92,276],yf=deitado()?84:120,F=dx.map((d,i)=>({x:x+d,b:0,i}));
 cenario=F.map(o=>({x:o.x,y:yf,f:()=>noMundo(o.x,yf,()=>flor(...CF[o.i],o.b,tempo+o.i),nf==3?1.12:.98)}));
 await arruma(x,{fy:.46,fd:.62});p.toca('oi');await diz(p,voz?'p_c1':'p_1');const canta=(o,d=.42)=>{sfx.flor(o.i);solta(o.x,yf-230,2,()=>({k:'n',vx:rnd(-50,50),vy:-150,d:1,g:20,r:1.3,cor:CF[o.i][1]}));return anima(d,k=>o.b=Math.sin(k*3.14))};
 const R=voz?[[1,2,2],[2,3,3],[3,3,4]][n]:[[2,2,3],[3,3,4],[3,4,5]][n];let ant=-1;for(const tam of R){const seq=[];for(let i=0;i<tam;i++){let k;do k=Math.floor(Math.random()*nf);while(k==ant);seq.push(k);ant=k}let ok=false,er=0;while(!ok){alvos=[];await pausa(350);p.toca('oi');for(const k of seq){if(voz&&!n){canta(F[k],.8);await diz(p,'m_'+NC[k])}else await canta(F[k],n?.5:.62);await pausa(120)}
   if(voz){if(await falaCores(p,F,seq,NC,canta))ok=true;if(ok||voz)break;continue}
   ok=true;alvos=F.map(o=>({id:'f'+o.i,x:o.x,y:yf-125,r:92}));for(let i=0;i<seq.length;i++){certa='f'+seq[i];if(er>1)brilhoAlvo=certa;const t=await pede({quem:p,fala:i?null:'p_vez',dica:()=>'f'+seq[i]});brilhoAlvo=null;const o=F[+t[1]];canta(o);if(+t[1]!=seq[i]){ok=false;er++;alvos=[];await pausa(500);await diz(p,'p_denovo');break}}}
  alvos=[];legenda('');await pausa(450);sfx.certo();for(const o of F)anima(.7,k=>o.b=Math.sin(k*3.14));brilha(x,-120,16);N.toca('festa');await elogia()}
 await amigo('P','p_ok',p.x,p.y)}

// ---------------------------------------------------------------- árvore-ginásio
async function ginasio(){const x=FIM+60;let q=0,luz=0,ab=0,orbe=0,psi=0,bx=0,by=0;const ps=[x-7,-52];
 cenario=[{x,y:-4,f:()=>{M.peca(c,'ginasio',X2(x),Y2(-4),vis.s,[]);noMundo(x,-4,()=>porta(q,luz,tempo))}},{x,y:0,f:()=>{if(!q)noMundo(ps[0]+bx,ps[1]+by,()=>passaro(ab,tempo),1.05+ab*.12);else noMundo(ps[0]+bx,ps[1]+by,()=>passaro(ab,tempo),1.05)}},
  {x:x+262,y:36,f:()=>{if(psi>0){c.save();c.beginPath();c.rect(0,0,W,Y2(20));c.clip();noMundo(x+262,60-112*psi,()=>psiu(c,{t:tempo,pisca:Math.sin(tempo*1.3)>.97?1:0,ox:-.7,resp:2*Math.sin(tempo*2),br:.5}),.62);c.restore()}M.peca(c,'moita',X2(x+262),Y2(36),.85*vis.s,[])}},
  {x,y:900,f:()=>{if(orbe>0)noMundo(x,-60-330*Math.min(1,orbe),()=>{const g=c.createRadialGradient(0,0,10,0,0,190);g.addColorStop(0,'rgba(255,244,170,.95)');g.addColorStop(1,'rgba(255,230,90,0)');c.fillStyle=g;c.fillRect(-190,-190,380,380);em(0,0,tempo*.5,()=>estrela(104,'#ffe35a',5));em(0,4,0,()=>passaro(.35*Math.abs(Math.sin(tempo*4)),tempo),1.05,1.05)},cl(orbe)*(1+.04*Math.sin(tempo*4)))}}];
 const pos=[['D',-300,50],['G',262,130],['R',-178,0],['P',160,30]];for(const[k,a,b]of pos){const o=B[k];o.vis=true;o.x=x+a;o.y=b;o.dir=a<0?1:-1;o.e=.62;o.z=0}
 await arruma(x,{h:820,fy:.50,mg:150});for(const[k]of pos)B[k].toca('oi');await diz(T,'t_gin1');alvos=[{id:'b',x:ps[0],y:ps[1],r:80}];
 const soma=()=>{if(luz>=3)return;luz++;sfx.piu();sfx.conta(luz-1);brilha(ps[0],ps[1]-20,8,'#bfeaff');anima(.45,k=>ab=Math.sin(k*3.14))};if(voz){alvos=[];const z=await conversa({pergunta:'t_gin2',alvo:'piu'});if(z!='toque'){soma();await pausa(600);while(luz<3&&voz){await diz(T,'t_vez2',{pede:1});if(!await ouve({espera:5000}))await digaP(T,'piu');soma();cartao(null);await pausa(500)}}if(!voz)alvos=[{id:'b',x:ps[0],y:ps[1],r:80}]}
 if(luz<3){diz(T,'t_gin2',{pede:1});brilhoAlvo='b'}let i0=tempo;(async()=>{let v=0;while(luz<3){await pausa(300);if(!telaAberta&&tempo-i0>9&&v<4&&luz<3){i0=tempo;v++;diz(T,'t_gin2',{pede:1})}}})();
 while(luz<3){const t=await new Promise(r=>espera=r);if(t=='b'){i0=tempo;soma()}}
 espera=null;alvos=[];brilhoAlvo=null;cala();legenda('');await pausa(600);sfx.porta();anima(1,k=>{bx=-150*k;by=-250*Math.sin(k*1.57);ab=Math.abs(Math.sin(k*20))});await anima(1.1,k=>q=Math.sin(k*1.57));await lider(x);await anima(1.1,k=>orbe=mola(k));sfx.festa();confete();for(const o of TODOS)if(o.vis)o.toca('festa');await diz(T,'t_fim1');confete();for(const o of TODOS)if(o.vis)o.toca(o.k=='N'||o.k=='T'?'festa':'poder');await pausa(2600);
 sfx.psiu();await pausa(500);T.toca('curioso');N.toca('curioso');await anima(.8,k=>psi=mola(k));await diz(T,'t_fim2');await pausa(600);sfx.vento();await anima(.4,k=>psi=1-k);psi=0;T.toca('rir');await diz(T,'t_fim3');confete();for(const o of TODOS)if(o.vis)o.toca('festa');
 S.etapa=6;guarda();trilha();alvos=[];falouVolta=false;if(voz&&S.treino.length)await diz(T,'t_volta');fimTela()}

// ---------------------------------------------------------------- líder do ginásio: trava-língua que cresce
let medalha=null;
async function lider(x){const p=B.K,n=S.idade;p.x=x-7;p.y=-2;p.e=.42;p.dir=-1;p.vis=true;p.z=0;sfx.brilho();brilha(x-7,-80,14);p.vai(x+20,112,190);await anima(1.5,k=>p.e=.42+(EX.K-.42)*k);p.dir=-1;
 for(const k of'GP')B[k].toca('oi');T.toca('susto');N.toca('susto');await diz(T,'t_lider');p.toca('oi');await diz(p,'k_1');await diz(p,'k_2');
 let ac=0,pl=0;const est={x,y:901,f:()=>{for(let i=0;i<3;i++)noMundo(p.x+(i-1)*84,p.y-395,()=>estrela(34,i<ac?'#ffe35a':'#e9e2d0',4),i==ac-1?1+.5*pl:1)}};cenario.push(est);await diz(p,'k_3');
 for(const[i,l]of[...'abc'].entries()){const k='f'+n+l;if(i==2)await diz(p,'k_4');p.toca('falar');let z='toque';if(voz){cartao(k);z=await conversa({quem:p,pergunta:k,alvo:k})}
  if(z=='toque'){diz(p,k,{pede:1});alvos=[{id:'k',x:p.x,y:p.y-150,r:170}];await new Promise(r=>espera=r);espera=null;alvos=[];cala();legenda('')}
  ac++;pl=1;anima(.4,k=>pl=1-k);sfx.certo();brilha(p.x,p.y-300,16);for(const o of TODOS)if(o.vis&&o!=p)o.toca(i==2?'festa':'oi');if(i<2&&z!='ajuda')await diz(p,'k_boa'+(i+1));else await pausa(400)}
 cartao(null);p.toca('poder');sfx.festa();confete();await diz(p,'k_fim');cenario=cenario.filter(o=>o!=est);p.vai(x+110,96,260);if(!S.amigos.includes('K'))S.amigos.push('K');guarda()}

// ---------------------------------------------------------------- treino: as palavras que ficaram para depois
const FIGURA={peixe:'peixe',sapato:'sapato',maca:'maca',bola:'bola',chapeu:'chapeu',balao:'balao'};let figura=null;
async function treinar(){if(!voz){await pedeMic();if(!voz)return false}$('#fim').hidden=true;const L=[...S.treino];await diz(T,'t_treino');for(const k of L){figura=k;T.toca('falar');const v=await conversa({quem:k[0]=='f'&&k.length==3?B.K:T,pergunta:FALAS['m_'+k]?'m_'+k:k,alvo:k});if(v=='toque')break;if(v=='certo'){tiraTreino(k);sfx.certo();brilha(T.x,T.y-200,18);T.toca('festa');N.toca('festa');await elogia()}}figura=null;cartao(null);sfx.festa();confete();await diz(T,'t_treinou');fimTela();return true}
const fimTela=()=>{legenda('');$('#btreino').hidden=!S.treino.length;$('#fim').hidden=false};

// ---------------------------------------------------------------- roteiro
const ETAPAS=[praia,pato,tartaruga,raposa,pinguim,ginasio];
async function aventura(){cena='mundo';mostra(null);$('#topo').hidden=false;$('#bspikey').hidden=S.etapa<1;for(const k in B)B[k].vis=false;await pedeMic();for(const o of TODOS){o.para();o.h=null;o.vel=0;o.pousou=0}
 if(S.etapa>=6)S.etapa=5;if(S.etapa>0){N.x=S.etapa==1?380:POSTO[S.etapa]-520;T.x=N.x-150;N.y=90;T.y=122;N.dir=T.dir=1;cam.ax=cam.x=N.x+40}
 for(let i=S.etapa;i<6;i++){if(i>0)await caminha(POSTO[i]);await ETAPAS[i]()}}
const mostra=q=>{for(const s of['#titulo','#criar','#fim','#fim2'])$(s).hidden=s!=q};
function titulo(){cena='titulo';document.body.classList.toggle('arte',arte=='ok');N.dir=1;T.dir=-1;cam.x=cam.ax=0;cam.s=0;$('#bteste').hidden=arte!='ok';if(arte=='ok')A2.vai('capa');lugarCapa();mostra('#titulo')}
// a tela se fecha num círculo e abre já na próxima
async function passagem(f,tela){const o=$('#iris'),e=era,pr=tela&&arte=='ok'&&A2.prepara(tela).catch(()=>{});o.hidden=false;o.className='fecha1';await pausa(620);await pr;if(e!=era)return preso();f();o.className='abre1';await pausa(600);o.hidden=true}
let indo=false;$('#bjogar').onclick=async()=>{if(indo||arte=='carregando')return;indo=true;teste=false;iniciar();ligaMic();if(arte=='ok'){sfx.pop();sfx.festa();A2.clica();await pausa(950);indo=false;{const f=S.fase<FASES.length?S.fase||0:0;return viagem(f)}}
 sfx.festa();N.toca('festa');T.toca('festa');await passagem(entraMundo);indo=false};
{const b=$('#bjogar');b.addEventListener('pointerdown',()=>{if(comArte()&&!indo){iniciar();sfx.toque();A2.aperta(true)}});for(const e of['pointerup','pointerleave','pointercancel'])b.addEventListener(e,()=>A2.aperta(false))}
function entraMundo(){cena='mundo';document.body.classList.remove('arte');if(arte=='ok')A2.vai(null);N.vis=T.vis=true;N.x=-40;N.y=90;T.x=150;T.y=124;cam.x=cam.ax=66;cam.w=600;cam.h=deitado()?640:900;cam.wd=0;cam.fx=.5;cam.fy=null;for(const o of[N,T]){o.A.acao=null}if(S.criou)aventura();else criar();cam.s=0}

// ---------------------------------------------------------------- tela 2: o peixinho que pula e fala no ar
let escutando=false;A2.aoSplash(()=>{if(cena=='peixe'&&!escutando&&!telaAberta)sfx.pingo()});A2.aoBuzinar(()=>sfx.buzina());
// ele só fala enquanto está fora da água: espera o alto do pulo, fala e mergulha
async function noAr(id,extra){const p=A2.X;while(p.seguro)await quadroNovo();p.pressa=true;if(p.e=='agua')p.espera=Math.min(p.espera,p.te+.05);await new Promise(r=>p.noAr=()=>{p.seguro=true;r()});extra?.();await diz(X,id);p.seguro=false;p.pressa=false}
let alvosA=null;const toque=L=>new Promise(r=>alvosA={L,r}); // sem microfone: toca numa das coisas
function tocaPeixe(x,y){if(alvosA){let b=null,bd=1e9;for(const a of alvosA.L){const[X0,Y0,k]=a.f(),d=Math.hypot(x-X0,y-Y0);if(d<bd&&d<Math.max(60,k*110)){bd=d;b=a}}if(b){const r=alvosA.r;alvosA=null;sfx.toque();r(b.id);return}}
 if(cena=='mapa')return tocaMapa(x,y);const q=A2.ondePeixe();if(!q)return;if(Math.hypot(x-q[0],y-q[1])<q[2]*1.25&&q[3]||espera&&Math.abs(x-q[0])<q[2]*1.4){if(espera){const r=espera;espera=null;r('peixe');return}A2.estrelas(q[0],q[1],8);sfx.pop();if(!X.fala)X.toca(['gira','festa','sacode'][ib++%3]);return}if(!X.fala&&!N.fala&&!T.fala){sfx.pop();(x<W/2?N:T).toca(['rir','festa','oi'][ib++%3])}}
let fase=0,volta=0,rodada=0,corrente=0,teste=false;
function larga(){era++;esperaQ=[];cala();espera=null;alvosA=null;irJa=null;clearInterval(corrente);N.fala=N.mic=T.fala=0;micN=0;escutando=false;mostraMic(null);calaMusica(false);legenda('');cartao(null);$('#micro').hidden=true;$('#iris').hidden=true;MB(false);return++rodada}
const irFase=i=>{fase=i;cena=FASES[i].cena;document.body.classList.add('arte');mostra(null);legenda('');cartao(null);A2.vai(cena)};
async function abreFase(i){rFase=larga();await passagem(()=>{MB(false);irFase(i);sonsDaTela(i);$('#bmapa').hidden=!teste;$('#bmapa').textContent='Mapa'},FASES[i].cena);$('#topo').hidden=false;N.vis=T.vis=false;FASES[i].roda();depois(()=>{A2.adianta('mapa');if(FASES[i+1])A2.adianta(FASES[i+1].cena)},2500)}
// pergunta que se responde falando; sem microfone, um toque no monstrinho resolve
async function pergunta(op){let z='toque';if(voz)z=await conversa(op);if(z=='toque'){diz(op.quem||T,op.pergunta,{pede:1});await new Promise(r=>espera=r);espera=null;cala();legenda('')}cartao(null);sfx.certo();return z}
const brilhaX=()=>{const q=A2.ondePeixe();if(q)A2.estrelas(q[0],q[1],24);sfx.brilho()},todosPulam=()=>{N.toca('festa');T.toca('festa');X.toca('festa')};
const fechaFase=()=>{if(teste){sfx.festa();return mapaAberto(fase)}S.fase=fase+1;guarda();legenda('');sfx.festa();if(fase%5<4){viagem(fase+1);return}$('#fim2').classList.toggle('ultima',fase==FASES.length-1);mostra('#fim2')};
// ---- os quatro sons: ficam na mochila-Kombi do Teco e aparecem no alto da tela
let nSons=0,capS=-1;const sonsDaTela=i=>mostraSons(i%5,undefined,Math.floor(i/5));function mostraSons(n,pula,cap=Math.floor(fase/5)){nSons=n;const q=$('#sons');if(capS!=cap){capS=cap;q.replaceChildren();for(let i=0;i<4;i++){const v=document.createElement('canvas');v.width=v.height=96;const c=v.getContext('2d');c.translate(48,48);c.scale(.62,.62);iconeSom(c,i+4*cap);q.append(v)}}[...q.children].forEach((v,i)=>{v.className=i<n?(pula===i?'tem novo':'tem'):''})}
// o som aparece, a criança imita e ele entra na mochila
async function guardaSom(i,quem,fala,de){const u=Math.min(W/420,H/620)*1.15,p={x:de?.[0]??W/2,y:de?.[1]??H*.5},r=A2.poe({n:'raios',solto:1,luz:1,e:0,al:.8,z:1,em:()=>({...p,k:u}),passo(o,dt){o.a+=dt*.5}}),o=A2.poe({n:'som_'+i,solto:1,z:1,e:.2,em:()=>({...p,k:u}),passo(o){o.dy=8*Math.sin(o.t*2.4)}});
 sfx.brilho();sfx.som(i);const x0=p.x,y0=p.y;anima(.8,k=>{const e=k*k*(3-2*k);p.x=x0+(W/2-x0)*e;p.y=y0+(H*.36-y0)*e;o.e=.2+.75*mola(k);r.e=.55*k});await pausa(700);await diz(quem,fala);sfx.som(i);await pausa(650);
 if(voz)await solto(T,'t_g'+i,2);else{diz(T,'t_g'+i,{pede:1});await Promise.race([toque([{id:1,f:()=>[p.x,p.y,1]}]),pausa(9000)]);alvosA=null;cala();legenda('')}
 sfx.som(i);A2.estrelas(p.x,p.y,18);await pausa(500);if(rFase!=rodada)return;
 if(i==0){const k=A2.mostraKombi();sfx.vento();const f=diz(T,'t_guarda');await pausa(1500);await voaPara(o,r,p,W/2,H*(W>H?.40:.33));mostraSons(1,0);await Promise.all([f,k])}
 else{const q=A2.ondeAtor('t');await voaPara(o,r,p,q[0]-20*q[2],q[1]-170*q[2]);mostraSons(i%4+1,i%4);sfx.buzina();T.toca('festa');if(i%4==0)await diz(T,'t_guarda2')}
 N.toca('festa');await pausa(500)}
let rFase=0;async function voaPara(o,r,p,x,y){const x0=p.x,y0=p.y;sfx.vento();await anima(.6,k=>{const e=k*k;p.x=x0+(x-x0)*e;p.y=y0+(y-y0)*e-60*Math.sin(k*3.14);o.e=.95-.65*e;r.e=.55*(1-k)});A2.tira(o);A2.tira(r);A2.estrelas(x,y,14);sfx.certo()}
const TW='todos';const todosFazem=g=>{for(const p of[N,T,X])p.toca(g)},paramDanca=()=>{for(const a of[A2.N,A2.T,A2.X])if(a?.acao=='danca')a.acao=null};
const embaralha=L=>{L=[...L];for(let i=L.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[L[i],L[j]]=[L[j],L[i]]}return L};

// ---------------------------------------------------------------- mapa: Noah e Teco andam até o próximo lugar
// modo de testes: todos os lugares abertos, um toque leva direto. Não mexe no progresso da criança
const PARTES=FASES.length/5;let parte=0;async function mapaAberto(i=0){teste=true;larga();await passagem(()=>{cena='mapa';document.body.classList.add('arte');mostra(null);$('#topo').hidden=false;parte=Math.floor(i/5);$('#bmapa').hidden=false;$('#bmapa').textContent='Parte '+((parte+1)%PARTES+1);N.vis=T.vis=false;mostraSons(4,undefined,parte);A2.vai('mapa');A2.montaMapa(i,parte*5+4)},'mapa');legenda('Modo de testes: toque no lugar que você quer jogar');$('#brepete').hidden=true}
$('#bteste').onclick=()=>{if(indo||arte!='ok')return;iniciar();ligaMic();sfx.pop();mapaAberto(Math.min(S.fase||0,FASES.length-1))};$('#bmapa').onclick=()=>{iniciar();sfx.toque();mapaAberto(cena=='mapa'?(parte+1)%PARTES*5:fase)};
let irJa=null;async function tocaMapa(x,y){if(teste){if(!$('#iris').hidden)return;for(let i=0;i<FASES.length;i++){const[a,b,r]=A2.ondeLugar(i);if(Math.hypot(x-a,y-b)<r*1.3){sfx.toque();A2.estrelas(a,b,14);A2.chegaPerto(i);legenda('');await pausa(420);return abreFase(i)}}return}for(let i=0;i<FASES.length;i++){const[a,b,r]=A2.ondeLugar(i);if(Math.hypot(x-a,y-b)<r*1.3){if(i==irJa?.i)irJa.r();else if(i<(irJa?.i??0)){sfx.toque();abreFase(i)}else sfx.boing();return}}irJa?.r()}
async function viagem(i){const r=larga(),saiu=()=>r!=rodada;await passagem(()=>{MB(false);cena='mapa';document.body.classList.add('arte');mostra(null);legenda('');cartao(null);$('#topo').hidden=false;sonsDaTela(i);$('#bmapa').hidden=true;N.vis=T.vis=false;A2.vai('mapa');A2.montaMapa(i-1,i);if(i%5==0){A2.sinoMapa(.25,-99);A2.pertoSino(W>H?1.7:1.5)}},'mapa');if(saiu())return;
 let foi;const toca=new Promise(k=>irJa={i,r(){foi=true;cala();k()}}),segue=()=>!foi&&!saiu();
 // o começo da história: o Grande Sino balança e os quatro sons fogem
 if(!i){sfx.sino(.5);await pausa(700);if(segue())await diz(T,'h_1');if(segue()){A2.sinoMapa(1.1);sfx.sino(1);depois(()=>segue()&&sfx.sino(1),700);await diz(T,'h_2')}if(saiu())return;A2.sinoMapa(.8,0);A2.pertoSino(1);for(let k=0;k<4;k++)depois(()=>{if(!saiu())sfx.som(k)},k*450);if(segue())await Promise.all([diz(T,'h_3'),pausa(2600)]);A2.sinoMapa(0);if(segue())await diz(T,'h_4');if(segue())await diz(T,'h_5');if(segue()){sfx.trim();await diz(T,'t_bici')}}
 else if(i==5){sfx.sino(.5);await pausa(600);if(segue())await diz(T,'a_1');if(segue()){A2.sinoMapa(.3);sfx.sinoL(.2);await diz(T,'a_2')}if(saiu())return;A2.sinoMapa(.15,0);A2.pertoSino(1);for(let k=0;k<4;k++)depois(()=>{if(!saiu())sfx.som(4+k)},k*450);if(segue())await Promise.all([diz(T,'a_3'),pausa(2600)]);A2.sinoMapa(0);if(segue()){sfx.psiu();A2.psiuMapa(1);await diz(T,'a_4');A2.psiuMapa(0)}if(segue())await diz(T,'a_5')}
 else if(i==10){sfx.sinoL(.5);await pausa(600);if(segue())await diz(T,'i_1');if(segue()){A2.sinoMapa(.3);sfx.sinoM(.2);await diz(T,'i_2')}if(saiu())return;A2.sinoMapa(.15,0);A2.pertoSino(1);for(let k=0;k<4;k++)depois(()=>{if(!saiu())sfx.som(8+k)},k*450);if(segue())await Promise.all([diz(T,'i_3'),pausa(2600)]);A2.sinoMapa(0);if(segue()){sfx.pingo();await diz(T,'i_4')}if(segue())await diz(T,'i_5')}
 else{await pausa(350);sfx.som(i-1-Math.floor(i/5));await diz(T,'t_m'+i);if(i==3&&segue()){sfx.psiu();A2.psiuMapa(1);await pausa(900);if(segue())await diz(T,'t_psiu');A2.psiuMapa(0);sfx.vento()}if(i==13&&segue()){sfx.canto(0);A2.psiuMapa(1);await pausa(900);if(segue())await diz(T,'t_barb');A2.psiuMapa(0)}}
 if(saiu())return;await pedeMic();foi=false;const toca2=new Promise(k=>irJa={i,r(){foi=true;k()}});
 if(voz)await Promise.race([toca2,solto(T,'t_vamos',2,{sinal:()=>foi||saiu()})]);else{diz(T,'t_anda');await Promise.race([toca2,pausa(9000)])}irJa=null;if(saiu())return;cala();legenda('');sfx.certo();
 sfx.trim();corrente=setInterval(()=>sfx.corrente(),150);await A2.andaMapa(i);clearInterval(corrente);if(!saiu())sfx.trim();if(saiu())return;sfx.brilho();const[a,b]=A2.ondeLugar(i);A2.estrelas(a,b,16);if(i%5<4)sfx.som(i-Math.floor(i/5));else[sfx.sino,sfx.sinoL,sfx.sinoM][Math.floor(i/5)](.25);await diz(T,'t_chega');if(saiu())return;A2.chegaPerto(i);sfx.vento();await pausa(420);abreFase(i)}

// ---------------------------------------------------------------- minigame do peixe: bolhas mágicas
// a criança escolhe: diz qualquer coisa que esteja nas bolhas
async function qualquer(pergunta,L,brilho){let n=0,sil=0;const nomes=()=>L.map(o=>o.ob);await diz(T,pergunta,{pede:1});for(;;){pedido=nomes();const som=await ouve(sil>2?{espera:20000}:{maximo:3000});if(!voz)return null;
  if(!som){if(++sil<3)await diz(T,'t_ouvi');if(sil<9)await diz(T,pergunta,{pede:1});continue}
  let m=null,md=1e9;for(const o of L){const v=OUV.avalia(som,o.ob,nomes(),FIRME[S.firme]+.2*n);if(v.v=='certo'&&v.d<md){md=v.d;m=o}}registro.push({alvo:nomes().join('|'),v:m?'certo':'quase',ouviu:m?.ob});if(m)return m;
  n++;sfx.boing();if(n>1||L.length==1){const o=L[0];brilho?.(o,1);await conversa({pergunta:'t_esta',alvo:o.ob,outras:nomes()});brilho?.(o,0);if(!voz)return null;return o}await diz(T,'t_quase1');await diz(T,pergunta,{pede:1})}}
// faz barulho à vontade: quanto mais alto, mais acontece
async function barulho(seg,f){if(!voz)return;if(!mic?.vivo())await religa();if(!voz)return;const e0=era,fim=performance.now()+seg*1000;let ult=0;calaMusica(true);escutando=true;mostraMic('ouvindo');N.fala=1;N.mic=1;while(performance.now()<fim&&voz){await mic.escuta({espera:seg*1000,maximo:seg*1000,silencio:seg*1000,sinal:()=>e0!=era||performance.now()>fim||f.acabou?.(),nivel:v=>{micN+=(v-micN)*.5;$('#bmic').style.setProperty('--n',micN.toFixed(2));const a=performance.now();if(v>.16&&a-ult>130){ult=a;f(v)}}});if(e0!=era)return preso();if(f.acabou?.())break}N.fala=0;N.mic=0;micN=0;escutando=false;calaMusica(false);mostraMic(null)}
async function saltaEm(o){const p=A2.X;while(p.e!='agua')await quadroNovo();p.mira=A2.ondeOb(o);p.mira[1]+=24*p.mira[2];p.espera=p.te+.04;await new Promise(r=>p.noAr=r)}
const estoura=o=>{const[x,y,k]=A2.ondeOb(o);A2.explode(x,y,k*1.2);A2.estrelas(x,y,8);sfx.pop();sfx.splash();o.z=-1;const ob=o.ob;o.ob=null;o.al=0;A2.tira(o);if(ob){const c=A2.poe({n:'ob_'+ob,em:o.em,dx:o.dx,dy:o.dy,e:.72,z:-1});anima(1.1,k=>{c.dy=o.dy-120*Math.sin(k*2.2)+330*k*k;c.a=5*k;c.e=.72+.3*Math.sin(k*3);c.al=k>.85?(1-k)/.15:1}).then(()=>{A2.tira(c);sfx.pingo()})}};
async function bolhas(){const A=A2.lugares,lug=i=>()=>{const L=A();return L.d?L.em([675,800,925][i],[232,196,232][i],.74):{x:W*[.18,.5,.82][i],y:H*[.300,.262,.300][i],k:W*.27/190}};const n=S.idade,ond=[embaralha(['bola','maca','sapato']),embaralha(['chapeu','balao','peixe'])];
 MB(true,'bolhas');A2.X.baixo();await diz(X,'x_poder');for(const[w,nomes]of ond.entries()){if(w)await diz(X,'x_mais');const L=nomes.map((ob,i)=>{const o=A2.poe({ob,des:A2.D2.bolha,em:lug(i),e:.1,dy:0}),q=A2.ondePeixe(),l=o.em(),dx=(q[0]-l.x)/l.k,dy=(q[1]-l.y)/l.k;o.dx=dx;o.dy=dy;o.e=0;depois(()=>{sfx.pingo();const p=A2.ondePeixe();A2.explode(p[0],p[1],l.k*.5);anima(1.1,k=>{const e=1-(1-k)**3;o.dx=dx*(1-e)+26*Math.sin(k*9)*(1-k);o.dy=dy*(1-e)-90*Math.sin(k*3.14)*(1-k);o.e=Math.min(1,.12+k*1.2)})},i*420);return o});if(!w)await diz(X,'x_som');await pausa(1500);let q=w?'t_mais':'t_bolha2';
  while(L.length){let o=null;if(voz)o=await qualquer(q,L,(o,v)=>o.brilha=v);if(!o){diz(T,q,{pede:1});const id=await toque(L.map(z=>({id:z,f:()=>A2.ondeOb(z)})));o=id;cala();legenda('')}cartao(null);L.splice(L.indexOf(o),1);const nome=o.ob;await saltaEm(o);estoura(o);N.toca('festa');T.toca('oi');await diz(T,'w_'+nome);A2.X.baixo();q='t_mais'}
  await pausa(300)}
 // chuva de bolhas: vale qualquer som
 const CH=Array.from({length:14},(_,i)=>{const x=.08+.84*((i*.618)%1),y=.14+.34*((i*.37)%1),o=A2.poe({des:A2.D2.bolha,solto:1,em:()=>({x:W*x,y:H*(y+.012*Math.sin(tempo*1.3+i)),k:(.22+.20*((i*.53)%1))*Math.min(W/420,H/620)*1.3}),e:0,dy:300,z:1});depois(()=>anima(.9,k=>{o.e=Math.min(1,k*1.5);o.dy=300*(1-mola(k*.9))}),i*80);return o});await pausa(900);
 if(voz){await diz(T,'t_barulho');const f=v=>{for(let i=0;i<(v>.5?2:1);i++){const o=CH.pop();if(o)estoura(o)}};f.acabou=()=>!CH.length;await barulho(8,f)}while(CH.length){estoura(CH.pop());await pausa(110)}todosPulam();await diz(X,'x_uau');A2.X.mira=null}
async function praiaDoPeixe(){$('#topo').hidden=false;N.vis=T.vis=false;await pausa(500);await pedeMic();falouVolta=false;
 T.toca('oi');await Promise.all([diz(T,'t_olha'),pausa(700).then(()=>A2.N.faz('aponta'))]);await noAr('x_oi');N.toca('oi');T.toca('rir');await noAr('x_q');
 await pergunta({pergunta:'t_quebicho',alvo:'peixe',outras:['pato','bola','sapato'],aoErro(){T.toca('oi')}});
 A2.X.feliz=true;N.toca('festa');T.toca('festa');await noAr('x_ok',()=>{const q=A2.ondePeixe();A2.estrelas(q[0],q[1],26);sfx.brilho()});await pausa(250);
 A2.X.feliz=false;await bolhas();MB(false);const q=A2.ondePeixe();await guardaSom(0,X,'x_achou',q);await noAr('x_tchau',()=>{N.toca('oi');T.toca('oi')});fechaFase()}

// ---------------------------------------------------------------- minigame do cachorrinho: o brinquedo embaixo da concha
const MB=(v,q='mini')=>{const c=document.body.classList;c.remove('mini','bolhas');if(v)c.add(q)};
async function conchas(){MB(true);A2.arruma(1);await pausa(1300);await pergunta({quem:X,pergunta:'c_poder',alvo:'pedra',aoErro(){X.toca('sacode')}});X.toca('cava');for(let i=0;i<3;i++){const q=A2.ondeAtor('b');A2.areiaVoa(q[0]-40*q[2],q[1],q[2]*1.2,9);sfx.vento();await pausa(260)}A2.X.acao=null;X.toca('festa');const COR=['azul','rosa','amarela'],n=S.idade,lug=s=>{const C=A2.lugares().m.conchas,i=Math.min(1,Math.floor(s)),f=s-i,a=C[i],b=C[i+1];return{x:a.x+(b.x-a.x)*f,y:a.y+(b.y-a.y)*f,k:a.k}};
 const H1=COR.map((cor,i)=>{const o=A2.poe({n:'cc_'+cor,cor2:cor,s:i,em(){return lug(this.s)},dy:90,e:0,sombra:.55});depois(()=>{sfx.som(1);const q=o.em();A2.areiaVoa(q.x,q.y,q.k*1.5,16);anima(.6,k=>{o.e=Math.min(1,k*3);o.dy=90-136*mola(k);o.a=.1*Math.sin(k*20)*(1-k)})},i*340);return o});await pausa(1700);
 const abre2=async(o,v)=>{const d0=o.dy,a0=o.a;await anima(.32,k=>{o.dy=d0+((v?-175:-46)-d0)*k;o.a=a0+((v?-.42:0)-a0)*k});if(!v)sfx.toc()};
 const RO=[['bola',2,.85],['sapato',3,.68],['som',n?5:4,.55]];for(const[r,[ob,trocas,dur]]of RO.entries()){let o=H1[Math.floor(Math.random()*3)];const b=A2.poe({n:ob=='som'?'som_1':'ob_'+ob,em:()=>lug(o.s),dy:-34,e:0,sombra:.3,zy:-1});X.toca('gira');abre2(o,1);sfx.pop();anima(.4,k=>b.e=.62*mola(k));await diz(X,r?'c_rapido':'c_olho');await pausa(300);await abre2(o,0);b.al=0;await pausa(250);A2.X.faz('danca');
  let ant='';for(let i=0;i<trocas;i++){let a,q;do{a=Math.floor(Math.random()*3);q=(a+1+Math.floor(Math.random()*2))%3}while([a,q].sort().join()==ant);ant=[a,q].sort().join();const A=H1[a],Q=H1[q],s1=A.s,s2=Q.s;sfx.vento();A.zy=30;Q.zy=-30;await anima(dur,k=>{const e=k*k*(3-2*k),y=Math.sin(e*3.14);A.s=s1+(s2-s1)*e;Q.s=s2+(s1-s2)*e;A.dy=-46+34*y;Q.dy=-46-40*y;A.a=.10*Math.sin(k*12);Q.a=-A.a});A.s=s2;Q.s=s1;A.zy=Q.zy=0;A.a=Q.a=0;A.dy=Q.dy=-46;await pausa(90)}
  paramDanca();const errou=async k=>{const z=H1.find(q=>q.cor2==k);if(!z||z==o)return;await abre2(z,1);const[x,y,e]=A2.ondeOb(z);A2.areiaVoa(x,y+90*e,e);sfx.boing();await pausa(350);await abre2(z,0)};
  let z='toque';if(voz)z=await conversa({pergunta:'t_qpedra',alvo:o.cor2,outras:COR,falaOutra:'t_nada2',aoOutra:errou,aoErro(){X.toca('sacode')}});if(z=='toque'){diz(T,'t_qpedra',{pede:1});for(;;){const id=await toque(H1.map(h=>({id:h,f:()=>A2.ondeOb(h)})));if(id==o)break;await errou(id.cor2);diz(T,'t_nada2',{pede:1})}cala();legenda('')}
  cartao(null);sfx.certo();b.al=1;abre2(o,1);await anima(.5,k=>{b.e=.62+.45*mola(k);b.dy=-34-30*Math.sin(k*3)});const[x,y]=A2.ondeOb(b);A2.estrelas(x,y,20);todosPulam();X.toca('gira');
  if(ob=='som'){const q=A2.ondeOb(b);A2.tira(b);for(const h of H1)anima(.5,k=>{h.dy=-46+170*k;h.e=1-k}).then(()=>A2.tira(h));await guardaSom(1,X,'c_achou',q);break}
  if(voz){const z=await conversa({pergunta:'t_oque',alvo:ob});if(z!='toque')sfx.certo()}await diz(T,'w_'+ob);cartao(null);diz(X,'c_nao');await anima(.7,k=>{b.dy=-64-620*k;b.a=6*k;b.e=1.07*(1-k*.7)});A2.tira(b);await abre2(o,0);await pausa(900)}
 todosFazem('danca');A2.fogosArt();sfx.festa();await pausa(1500);paramDanca();A2.arruma(0);await pausa(1300)}
async function telaCachorro(){await pausa(500);await pedeMic();T.toca('oi');await Promise.all([diz(T,'t_areia'),pausa(700).then(()=>N.toca('oi'))]);X.toca('gira');await diz(X,'c_oi');await diz(X,'c_q');
 await pergunta({pergunta:'t_quebicho',alvo:'cachorro',outras:['peixe','pato'],aoErro(){X.toca('sacode')}});todosPulam();brilhaX();await diz(X,'c_ok');await pausa(200);await diz(X,'c_som');await conchas();fechaFase()}

// ---------------------------------------------------------------- minigame da raposinha da floresta: flores que cantam
// o poder das plantas: folhas mágicas saem do rabo da raposinha e fazem a flor crescer
const TAM=[.72,.86,1];async function folhasPara(o){const a=A2.ondeAtor('b'),b=A2.ondeOb(o),L=[0,1,2].map(i=>A2.poe({n:'folha',solto:1,x:a[0],y:a[1]-90*a[2],k:b[2]*.8,z:1,em(){return{x:this.x,y:this.y,k:this.k}},i}));sfx.vento();await anima(.55,k=>{for(const f of L){const u=Math.max(0,Math.min(1,k*1.25-f.i*.12));f.x=a[0]+(b[0]-a[0])*u;f.y=a[1]-90*a[2]+(b[1]-a[1]+80*a[2])*u-120*a[2]*Math.sin(u*3.14);f.a=u*9+f.i;if(f.i==0)A2.faiscas(f.x,f.y,1,a[2])}});L.forEach(A2.tira);A2.estrelas(b[0],b[1]-40*b[2],7)}
async function jardim(){const L0=A2.lugares;MB(true);A2.arruma(1);await pausa(1300);await pergunta({quem:X,pergunta:'v_poder',alvo:'flor',outras:['folha'],aoErro(){X.toca('sacode')}});X.toca('gira');sfx.vento();ajudou.clear();const n=S.idade,NC=['rosa','amarela','azul','roxa'].slice(0,n?4:3),F=NC.map((cor2,i)=>{const o=A2.poe({des:A2.D2.flor,cor2,i,b:0,e:0,em(){const f=A2.lugares().m.flores2;if(NC.length==4)return f[i];const a=f[0],b=f[3],m=L0().d?0:.03*W;return{x:a.x+m+(b.x-a.x-2*m)*i/2,y:f[i%2].y,k:a.k*1.1}}});depois(()=>{folhasPara(o).then(()=>{sfx.conta(i);anima(.8,k=>o.e=TAM[0]*mola(k))})},i*320);return o});await pausa(2300);
 const canta=(o,d=.46)=>{sfx.flor(o.i);const[x,y,k]=A2.ondeOb(o);A2.faiscas(x,y-265*k,5,k*1.4);return anima(d,k=>o.b=Math.sin(k*3.14))};const R=[[2,3,3],[2,3,4],[3,4,5]][n];let ant=-1;
 for(const[r,tam]of R.entries()){if(r){X.toca('gira');for(const o of F)folhasPara(o).then(()=>{sfx.conta(o.i);const a=o.e;anima(.6,k=>o.e=a+(TAM[r]-a)*mola(k))});await pausa(1000)}const seq=[];for(let i=0;i<tam;i++){let k;do k=Math.floor(Math.random()*F.length);while(k==ant);seq.push(k);ant=k}await diz(X,r?'v_mais':'v_c1');let ok=false,er=0;
  while(!ok){await pausa(250);for(const k of seq){if(voz&&!n){canta(F[k],.85);await diz(T,'m_'+NC[k])}else await canta(F[k],n?.5:.62);await pausa(110)}
   if(voz){ok=await falaCores(X,F,seq,NC,canta);if(ok)break;continue}
   ok=true;diz(X,'v_c2',{pede:1});for(const k of seq){if(er>1)F[k].brilha=1;const id=await toque(F.map(o=>({id:o,f(){const[x,y,q]=A2.ondeOb(o);return[x,y-120*q,q]}})));F[k].brilha=0;cala();canta(id);if(id!=F[k]){ok=false;er++;sfx.boing();await pausa(500);break}}}
  legenda('');cartao(null);await pausa(400);sfx.certo();for(const o of F)anima(.7,k=>o.b=Math.sin(k*3.14));todosPulam();if(r<R.length-1)await elogia()}
 // a festa: as flores tocam sozinhas e todo mundo dança
 todosFazem('danca');A2.fogosArt();const fala=diz(X,'v_festa');for(const k of[0,1,2,1,0,2,1,2,0,1,2,0]){canta(F[k%F.length],.34);await pausa(270)}await fala;paramDanca();const q=A2.ondeOb(F[1]);await guardaSom(2,X,'v_achou',[q[0],q[1]-150*q[2]]);for(const o of F)anima(.4,k=>o.e=1-k).then(()=>A2.tira(o));A2.arruma(0);await pausa(600);A2.floresce();sfx.brilho();await pausa(1500)}
async function telaFolha(){await pausa(500);await pedeMic();T.toca('oi');await Promise.all([diz(T,'t_mata'),pausa(600).then(()=>A2.N.faz('aponta'))]);X.toca('gira');await diz(X,'v_oi');
 await pergunta({pergunta:'t_rabo',alvo:'folha',outras:['flor'],aoErro(){X.toca('sacode')}});todosPulam();brilhaX();await diz(X,'v_ok');await pausa(200);await diz(X,'v_som');await jardim();fechaFase()}

// ---------------------------------------------------------------- minigame da raposa de fogo: tochas no escuro
async function tochas(){MB(true);A2.arruma(1);await diz(X,'q_som');await diz(X,'q_poder');const n=S.idade,obs=embaralha(['cogumelo','bola','chapeu','balao']).slice(0,n?4:3),TO=obs.map((ob,i)=>{const o=A2.poe({des:A2.D2.tocha,i,f:0,e:0,ob,em(){const q=A2.lugares().m.tochas;if(obs.length==4)return q[i];const a=q[0],b=q[3];return{x:a.x+(b.x-a.x)*i/2,y:q[i%2].y,k:a.k*1.1}}});depois(()=>{sfx.toc();anima(.5,k=>o.e=mola(k))},i*160);return o});await pausa(800);
 for(const[i,o]of[...TO].reverse().entries()){await pergunta({quem:X,pergunta:i?'q_outra':'q_fala',alvo:'fogo',aoErro(){X.toca('sacode')}});X.toca('sopra');await pausa(480);sfx.vento();const de=A2.ondeAtor('b'),b=A2.poe({n:'bolaF',solto:1,x:0,y:0,k:de[2]*.7,z:1,em(){return{x:this.x,y:this.y,k:this.k}}}),x0=de[0]-70*de[2],y0=de[1]-105*de[2],ate=A2.ondeOb(o),x1=ate[0],y1=ate[1]-165*ate[2];await anima(.62,k=>{b.x=x0+(x1-x0)*k;b.y=y0+(y1-y0)*k-150*de[2]*Math.sin(k*3.14);b.a=k*9;b.ex=1.25;A2.faiscas(b.x,b.y,1,de[2])});A2.tira(b);
  o.f=.01;sfx.pop();sfx.brilho();A2.explodeFogo(x1,y1,ate[2]);A2.luzDaNoite(()=>{const q=A2.ondeOb(o);return[q[0],q[1]-190*q[2],270*q[2]]});const c=A2.poe({n:'ob_'+o.ob,em:o.em,dy:-150,e:0,z:1});await anima(.75,k=>{c.dy=-150-155*mola(k);c.e=.70*mola(k);c.a=.12*Math.sin(k*14)*(1-k)});c.passo=(z,dt)=>{z.dy=-305+7*Math.sin(z.t*2.4);z.a=.07*Math.sin(z.t*1.9)};N.toca('festa');
  if(voz){await conversa({pergunta:'t_sombra',alvo:o.ob,outras:obs,aoErro(){T.toca('olha')}});sfx.certo()}cartao(null);const q=A2.ondeOb(c);A2.estrelas(q[0],q[1],14);T.toca('festa');await diz(T,FALAS['w_'+o.ob]?'w_'+o.ob:'m_'+o.ob);if(i<TO.length-1)await pausa(150)}
 todosFazem('danca');A2.fogosArt();sfx.festa();await diz(X,'q_fim');paramDanca();for(const o of TO)anima(.5,k=>o.e=1-k);await pausa(500);A2.limpaObs();A2.arruma(0);await pausa(1200)}
async function telaRaposa(){await pausa(500);await pedeMic();T.toca('oi');A2.escurece();sfx.vento();await Promise.all([diz(T,'t_frio'),pausa(500).then(()=>A2.N.faz('aponta'))]);X.toca('gira');await diz(X,'q_oi');
 await pergunta({pergunta:'t_quebicho',alvo:'raposa',outras:['cachorro','pato'],aoErro(){X.toca('sacode')}});todosPulam();brilhaX();await diz(X,'q_ok');await pausa(200);await tochas();
 await pergunta({quem:X,pergunta:'q_fogo',alvo:'fogo',aoErro(){X.toca('sacode')}});X.toca('sopra');await pausa(480);A2.acendeFogo();A2.clareia();sfx.vento();await pausa(900);todosPulam();sfx.brilho();await diz(X,'q_ok2');MB(false);const{bg:g}=A2.lugares();await guardaSom(3,X,'q_achou',[g.x+268*g.k,g.y+470*g.k]);fechaFase()}

// ---------------------------------------------------------------- fase final. Os amigos soltam as cordas, o elefante brinca de bola e propõe o trava-língua
async function bolaNoAlto(){await diz(EL,'e_poder');const tr=()=>{const l=A2.ondeAtor('e'),r=62*l[2];return{x:Math.max(r+6,l[0]-318*l[2]),y:l[1]-500*l[2],k:l[2]*1.02}},b=A2.poe({n:'ob_bola',solto:1,em:tr,dy:-700,e:1,z:1}),vezes=S.idade?6:5;let alto=0;
 const cai2=d=>anima(d,k=>{b.dy=-alto*(1-k*k);b.a+=.05}),flutua=()=>{b.passo=z=>{z.dy=-14*Math.abs(Math.sin(z.t*2.2));z.a+=.02}};alto=700;await cai2(1.1);sfx.boing();flutua();
 for(let i=0;i<vezes;i++){await pergunta({quem:EL,pergunta:i?(i%2?'e_alto':'e_bola'):'e_bola',alvo:'bola',aoErro(){T.toca('oi')}});EL.toca('chuta');await pausa(250);b.passo=null;sfx.boing();sfx.conta(i);const q=A2.ondeOb(b);A2.estrelas(q[0],q[1],8+3*i);const h=[260,330,400,480,560,640][i]*(A2.lugares().d?.62:.8),ult=i==vezes-1;N.toca('festa');T.toca('festa');
  if(ult){sfx.vento();const o=A2.ondeOb(b),l=tr(),s=A2.ondeOb(SINO),Y=s[1]+100*s[2];b.em=()=>l;b.passo=null;await anima(.5,k=>{b.dx=(s[0]-l.x)/l.k*k;b.dy=(Y-l.y)/l.k*k-60*Math.sin(k*3.14);b.a+=.3;b.e=1-.35*k});sfx.sino(.7);SINO.b=.8;A2.estrelas(s[0],Y,20);const x1=b.dx,y1=b.dy;anima(1,k=>{b.dx=x1+260*k;b.dy=y1-260*k+1500*k*k;b.a+=.2;b.al=k>.8?(1-k)*5:1}).then(()=>A2.tira(b))}else{await anima(.55,k=>{b.dy=-h*Math.sin(k*1.57);b.a+=.14});alto=h;await cai2(.75);flutua()}}
 todosPulam();EL.toca('festa');await pausa(1100);await diz(EL,'e_falta');await pausa(300)}
let SINO=null;
async function arena(){MB(true,'bolhas');SINO=A2.poe({des:A2.D2.sino,solto:1,z:-1,b:.05,orb:0,em(){const L=A2.lugares();return L.d?{x:W*.385,y:H*.07,k:H*.24/220}:{x:W*.40,y:H*.035,k:W*.25/180}}});await pausa(500);await pedeMic();T.toca('olha');await Promise.all([diz(T,'t_preso'),pausa(500).then(()=>A2.N.faz('aponta'))]);await diz(EL,'e_oi');await diz(EL,'e_som');SINO.b=.15;await diz(T,'t_devolve');
 const L=[['peixe','t_quem','peixe'],['cachorro','t_quem','cachorro'],['folha','t_rabo2','folha'],['raposa','t_quem','raposa']];
 for(const[i,[q,f,alvo]]of L.entries()){sfx.pop();A2.amigo(q);X.toca('gira');await pausa(700);await pergunta({pergunta:f,alvo,outras:L.map(l=>l[2]).filter(k=>k!=alvo),aoErro(){X.toca('sacode')}});{const q=A2.ondeAtor('t'),c=A2.ondeCorda(i),u=Math.min(W/420,H/620),p={x:q[0],y:q[1]-150*q[2]},o=A2.poe({n:'som_'+i,solto:1,z:1,e:.3,em:()=>({...p,k:u})}),vo=async(x,y,d)=>{const a=p.x,b=p.y;await anima(d,k=>{const e=k*k*(3-2*k);p.x=a+(x-a)*e;p.y=b+(y-b)*e-90*u*Math.sin(k*3.14);o.e=.3+.3*Math.sin(k*3.14)})};sfx.som(i);await vo(...c,.75);A2.solta(i);A2.estrelas(...c,12);sfx.pop();X.toca('festa');N.toca('festa');const s=A2.ondeOb(SINO);await vo(s[0],s[1]+100*s[2],.7);A2.tira(o);SINO.orb=i+1;SINO.b=.25;sfx.sino(.25)}await pausa(300);
  if(i==1)await diz(EL,'e_bom');else if(i<3)await elogia();sfx.pop();A2.amigo(null);await pausa(500)}
 A2.focaElefante(true);A2.E.feliz=true;EL.toca('festa');todosPulam();brilhaX();await diz(EL,'e_ok');A2.E.feliz=false;await pausa(200);await bolaNoAlto();await diz(EL,'e_desafio');
 for(const[i,l]of[...'abc'].entries()){const k='f'+S.idade+l;if(i==2)await diz(EL,'e_4');if(voz)cartao(k);const z=await pergunta({quem:EL,pergunta:k,alvo:k});brilhaX();N.toca(i==2?'festa':'oi');T.toca(i==2?'festa':'oi');if(i<2&&z!='ajuda')await diz(EL,'e_boa'+(i+1));else await pausa(400)}
 A2.E.feliz=true;EL.toca('festa');SINO.festa=1;SINO.b=1.1;sfx.sino(1);depois(()=>{SINO.b=1.1;sfx.sino(1)},1100);A2.fogosArt();await pausa(1500);todosFazem('danca');sfx.festa();depois(()=>A2.fogosArt(),1500);await diz(EL,'e_tocou');await pausa(1200);paramDanca();
 // as palavras em que a criança precisou de ajuda voltam no fim, sem pressa
 await revisa(EL);
 // alguém espia: a porta para o próximo capítulo
 const ps=A2.poe({n:'psiu',solto:1,cor:[.42,.36,.78],dy:420,em:()=>{const d=W>H;return{x:W*(d?.86:.80),y:H*(d?1:.97),k:(d?H*.36:W*.36)/400}}});sfx.psiu();await anima(.7,k=>{ps.dy=420-500*mola(k);ps.a=.06*Math.sin(k*6)});N.toca('olha');await diz(T,'t_fim2');await pausa(500);sfx.vento();await anima(.35,k=>ps.dy=-80+500*k);A2.tira(ps);await diz(T,'t_fim3');fechaFase()}
async function revisa(lider){if(voz&&S.treino.length){await diz(T,'t_treino');for(const k of S.treino.slice(0,3)){const v=await conversa({quem:/^[fgj]\d/.test(k)?lider:T,pergunta:FALAS['m_'+k]?'m_'+k:k,alvo:k});if(v=='toque')break;if(v=='certo'){tiraTreino(k);sfx.certo();N.toca('festa');await elogia()}}cartao(null);await diz(T,'t_treinou')}}
// ================================================================ capítulo 2: o lado alto da ilha
// ouve por um tempo e entrega o volume a cada instante (som comprido, barulho)
async function sustenta(seg,f){if(!voz)return;if(!mic?.vivo())await religa();if(!voz)return;const e0=era,agora=()=>performance.now(),fim=agora()+seg*1000;let u=agora();calaMusica(true);escutando=true;mostraMic('ouvindo');N.fala=1;N.mic=1;while(agora()<fim&&voz&&!f.acabou()){await mic.escuta({espera:seg*1000,maximo:seg*1000,silencio:seg*1000,sinal:()=>e0!=era||agora()>fim||f.acabou(),nivel:v=>{const a=agora(),dt=Math.min(.2,(a-u)/1000);u=a;micN+=(v-micN)*.5;$('#bmic').style.setProperty('--n',micN.toFixed(2));f(v,dt)}});if(e0!=era)return preso()}N.fala=0;N.mic=0;micN=0;escutando=false;calaMusica(false);mostraMic(null)}
const nomeia=ob=>diz(T,FALAS['w_'+ob]?'w_'+ob:'m_'+ob),obM=i=>()=>A2.lugares().m.ob[i],nasce=(o,d=.6)=>anima(d,k=>o.e=mola(k));
const quemE=async(alvo,outras,ok)=>{await pergunta({pergunta:'t_quebicho',alvo,outras,aoErro(){X.toca('sacode')}});todosPulam();brilhaX();await diz(X,ok);await pausa(200)};
const comeca=async(fala,oi)=>{await pausa(500);await pedeMic();T.toca('oi');await Promise.all([diz(T,fala),pausa(600).then(()=>A2.N.faz('aponta'))]);X.toca('gira');await diz(X,oi)};
// ---- pato do raio: o barulho da criança enche a nuvem, a palavra solta o raio e uma casa acende
async function tempestade(){MB(true);A2.arruma(1);await pausa(1300);const CA=[0,1,2].map(i=>{const o=A2.poe({des:A2.D2.casa,i,em:obM(i),e:0});depois(()=>{sfx.toc();nasce(o)},i*200);return o});
 const NU=A2.poe({des:A2.D2.nuvem,solto:1,z:1,cheia:0,e:0,em:()=>W/H>1.12?{x:W*.545,y:H*.23,k:H*.0016}:{x:W*.5,y:H*.265,k:W*.0022}});await pausa(500);await diz(X,'pt_som');sfx.vento();nasce(NU,.9);X.toca('festa');await diz(X,'pt_poder');
 for(let i=0;i<3;i++){await diz(i?X:T,i?'pt_mais':'t_encher');const f=(v,dt)=>{NU.treme=v>.1?1:0;if(v>.1){NU.cheia=Math.min(1,NU.cheia+dt*(.16+.34*v));T.toca('festa')}};f.acabou=()=>NU.cheia>=1;
  if(voz)await sustenta(10,f);else for(let q=0;q<4;q++){await Promise.race([toque([{id:1,f:()=>A2.ondeOb(NU)}]),pausa(6000)]);alvosA=null;sfx.trovao();const c0=NU.cheia;NU.treme=1;await anima(.35,k=>NU.cheia=c0+.25*k);NU.treme=0}
  legenda('');const c0=NU.cheia;if(c0<1)await anima(.6,k=>NU.cheia=c0+(1-c0)*k);NU.treme=0;sfx.trovao();await pausa(250);
  await pergunta({quem:X,pergunta:'pt_cheia',alvo:'raio',aoErro(){X.toca('sacode')}});X.toca('festa');const n=A2.ondeOb(NU),c=A2.ondeOb(CA[i]);sfx.raio();A2.relampago();const r=A2.poe({des:A2.D2.raio,solto:1,z:1,em:()=>({x:n[0],y:n[1]+30*n[2],k:n[2]}),x1:c[0],y1:c[1]-180*c[2]});
  CA[i].luz2=1;A2.acendeVila(i+1);A2.estrelas(c[0],c[1]-120*c[2],22);await anima(.55,k=>{r.al=k<.5?1:2-2*k;CA[i].e=1+.16*Math.sin(k*3.14)});A2.tira(r);anima(.6,k=>NU.cheia=1-k);N.toca('festa');T.toca('festa');if(i<2)await elogia();await pausa(200)}
 anima(.8,k=>{NU.dy=-420*k;NU.al=1-k}).then(()=>A2.tira(NU));todosFazem('danca');sfx.festa();A2.fogosArt();await diz(X,'pt_fim');paramDanca();const q=A2.ondeOb(CA[2]);await guardaSom(4,X,'pt_achou',[q[0],q[1]-120*q[2]])}
async function telaPato(){await comeca('t_vila','pt_oi');await quemE('pato',['peixe','cachorro','raposa'],'pt_ok');await tempestade();fechaFase()}
// ---- coelho do vento: som comprido faz a pipa subir. Ela nunca cai abaixo da estrela que já pegou
async function voo(){MB(true);A2.arruma(1);await pausa(1300);await diz(X,'co_som');const n=S.idade,mao=()=>{const a=A2.ondeAtor('b'),v=A2.lugares().m.b.vira||1;return[a[0]+58*a[2]*v,a[1]-118*a[2]]};
 const PI=A2.poe({des:A2.D2.pipa,solto:1,z:1,h:0,alvo:0,forca:0,e:0,mao,em(){const M=A2.lugares().m.ob,m=mao(),k=M[0].k,P0=[{x:m[0]+(M[0].x-m[0])*.35,y:m[1]-(W/H>1.12?60:170)*k},...M],s=Math.min(2.999,this.h*3),i=Math.floor(s),f=s-i,a=P0[i],b=P0[i+1];return{x:a.x+(b.x-a.x)*f+14*k*Math.sin(tempo*1.3),y:a.y+(b.y-a.y)*f+9*k*Math.sin(tempo*2.1),k}},passo(o,dt){o.h+=(o.alvo-o.h)*Math.min(1,dt*3.5);A2.venta(o.forca)}});X.toca('gira');sfx.vento();anima(.8,k=>PI.e=(W/H>1.12?1:.8)*mola(k));await diz(X,'co_poder');
 await pergunta({pergunta:'t_pipaq',alvo:'pipa',outras:['bola','flor'],aoErro(){X.toca('sacode')}});await diz(T,'w_pipa');
 const ES=[0,1,2].map(i=>{const o=A2.poe({n:i<2?'estrelaO':'som_5',solto:1,em:obM(i),e:0,passo(z){z.a=.12*Math.sin(z.t*2+i);z.dy=7*Math.sin(z.t*2.3+i)}});depois(()=>{sfx.conta(i);nasce(o)},i*260);return o});await pausa(900);
 for(let i=0;i<3;i++){const base=i/3,topo=(i+1)/3;await diz(T,i==1?'t_pipa2':'t_pipa',{pede:1});let som=0,quieto=0;const sobe=[.22,.17,.14][n],f=(v,dt)=>{PI.forca+=((v>.09?1:0)-PI.forca)*Math.min(1,dt*7);if(v>.09){quieto=0;PI.alvo=Math.min(topo,PI.alvo+dt*sobe);if((som-=dt)<0){som=.5;sfx.brisa()}}else if((quieto+=dt)>1.6)PI.alvo=Math.max(base,PI.alvo-dt*.03)};f.acabou=()=>PI.alvo>=topo-.001;
  if(voz)for(let q=0;q<2&&!f.acabou();q++){if(q){X.toca('sacode');await diz(X,'co_quase')}await sustenta(9,f)}else while(!f.acabou()){await Promise.race([toque([{id:1,f:()=>A2.ondeOb(PI)},{id:1,f:()=>A2.ondeOb(ES[i])}]),pausa(6000)]);alvosA=null;sfx.brisa();PI.forca=1;const a0=PI.alvo;await anima(.7,k=>PI.alvo=Math.min(topo,a0+.115*k));PI.forca=.2}
  legenda('');PI.forca=.6;const a0=PI.alvo;await anima(.9,k=>PI.alvo=a0+(topo-a0)*k);PI.forca=0;const[x,y]=A2.ondeOb(ES[i]);A2.estrelas(x,y,20);sfx.certo();todosPulam();A2.tira(ES[i]);if(i<2){sfx.conta(i);await elogia()}else PI.pega='som_5'}
 A2.fogosArt();await pausa(500);const q=A2.ondeOb(PI);PI.pega=null;await guardaSom(5,X,'co_achou',q);anima(.8,k=>PI.e=1-k).then(()=>A2.tira(PI));todosFazem('danca');sfx.festa();await pausa(1200);paramDanca()}
async function telaCoelho(){await comeca('t_venta','co_oi');await quemE('coelho',['cachorro','raposa','pato'],'co_ok');await voo();fechaFase()}
// ---- pinguim do gelo: olha os blocos, tudo congela, e a memória da criança derrete e vira ponte
async function gelo(){MB(true);A2.arruma(1);await pausa(1300);await diz(X,'pi_som');await diz(X,'pi_poder');const R=[[2,2,3],[2,3,3],[3,3,3]][S.idade],total=R.reduce((a,b)=>a+b),pool=embaralha(['bola','chapeu','sapato','maca','balao','peixe','cogumelo','casa','pipa']);let feitos=0;
 const lugP=j=>()=>{const L=A2.lugares(),u=j/(total-1);return L.d?L.em(950-430*u,700,.62):{x:W*(.90-.72*u),y:H*.675,k:W*.0011}},som=A2.poe({n:'som_6',em(){const p=lugP(total-1)();return{x:p.x-34*p.k,y:p.y,k:p.k}},dy:-120,e:0,passo(o){o.dy=-120+8*Math.sin(o.t*2.4)}});nasce(som);
 for(const[r,n]of R.entries()){const B=pool.splice(0,n).map((ob,i)=>{const o=A2.poe({des:A2.D2.bloco,ob,ge:0,em:obM(n==2?i*2:i),dy:-500,e:1});depois(()=>anima(.6,k=>o.dy=-500*(1-mola(k))).then(()=>sfx.gelo()),i*220);return o});await diz(X,r?'pi_mais':'pi_olha');for(const o of B){o.brilha=1;await nomeia(o.ob);await pausa(S.idade?120:450);o.brilha=0}
  await pausa(300);X.toca('sopra');sfx.vento();await Promise.all([diz(X,'pi_gela'),pausa(500).then(()=>anima(.9,k=>B.forEach(o=>o.ge=k)))]);sfx.gelo();
  for(const o of embaralha(B)){o.brilha=1;await pergunta({pergunta:'t_bloco',alvo:o.ob,outras:B.map(b=>b.ob),aoErro(){sfx.gelo();anima(.4,k=>o.treme=1-k)}});o.brilha=0;sfx.gelo();anima(.5,k=>{o.ge=1-k;o.treme=1-k});const[x,y,e]=A2.ondeOb(o);A2.estrelas(x,y-80*e,14);N.toca('festa');T.toca('festa');await nomeia(o.ob);await pausa(150);
   const j=feitos++,p=A2.poe({n:'ponte',em:lugP(j),e:0,zy:-30});anima(.45,k=>{o.e=1-k;o.dy=-60*k}).then(()=>A2.tira(o));sfx.splash();nasce(p)}
  await diz(X,'pi_boa')}
 // desliza pela ponte, pega o som e volta
 const P=A2.X,vai=async(j,d)=>{const b=A2.lugares().m.b,p=lugP(j)(),x0=P.ox,y0=P.oy,x1=(p.x-b.x)/b.k*(b.vira||1),y1=(p.y-4*p.k-b.y)/b.k;P.vira=x1<x0?-1:1;await anima(d,k=>{const e=k*k*(3-2*k);P.ox=x0+(x1-x0)*e;P.oy=y0+(y1-y0)*Math.min(1,e*2.5)})};
 diz(X,'pi_fim');X.toca('festa');await vai(0,.5);sfx.vento();A2.faiscas(...A2.ondeAtor('b').slice(0,2),8,1);await vai(total-1,1.7);sfx.certo();X.toca('gira');const q=A2.ondeOb(som);A2.tira(som);await pausa(500);await guardaSom(6,X,'pi_achou',q);sfx.vento();await vai(0,1.3);const x0=P.ox,y0=P.oy;P.vira=1;await anima(.5,k=>{P.ox=x0*(1-k);P.oy=y0*(1-k)});todosFazem('danca');A2.fogosArt();sfx.festa();await pausa(1300);paramDanca()}
async function telaPinguim(){await comeca('t_gelado','pi_oi');await quemE('pinguim',['pato','peixe','coruja'],'pi_ok');await gelo();fechaFase()}
// ---- coruja dos sonhos: as estrelas se ligam e a criança descobre o desenho
const CEU={peixe:[[-85,0],[-45,-40],[8,-46],[50,-10],[88,-45],[80,0],[88,45],[50,10],[8,46],[-45,40]],balao:[[0,-95],[48,-74],[62,-24],[36,28],[0,50],[-36,28],[-62,-24],[-48,-74]],lua:[[22,-90],[-28,-78],[-66,-32],[-66,26],[-28,72],[30,80],[70,44],[20,36],[-14,-8],[-6,-56]],casa:[[0,-92],[45,-52],[88,-14],[58,-14],[58,76],[0,76],[-58,76],[-58,-14],[-88,-14],[-45,-52]],chapeu:[[-92,46],[-50,34],[-42,-14],[-36,-62],[36,-62],[42,-14],[50,34],[92,46],[0,66]],pipa:[[0,-95],[34,-50],[66,-8],[34,42],[0,90],[-34,42],[-66,-8],[-34,-50]]};
async function sonhos(){MB(true);A2.arruma(1);await pausa(1300);await diz(X,'cu_som');const L=embaralha(Object.keys(CEU).filter(k=>k!='lua')).slice(0,S.idade>1?4:3);let q=null;for(const[i,ob]of L.entries()){const o=A2.poe({des:A2.D2.ceu,solto:1,z:-1,ob,pts:CEU[ob],liga:0,nasce:0,fig:0,em:()=>A2.lugares().m.ceu});if(i){X.toca('gira');await diz(X,'cu_outro')}
  for(let k=0;k<o.pts.length;k++)depois(()=>sfx.pingo(),k*90);anima(1,k=>o.nasce=k);await pergunta({quem:X,pergunta:i?'m_estrela':'cu_poder',alvo:'estrela',aoErro(){X.toca('sacode')}});X.toca('sopra');sfx.brilho();let u=0;await anima(S.idade?2.2:2.8,k=>{o.liga=k;const v=Math.floor(k*o.pts.length);if(v>u){u=v;sfx.estrela(v)}});await pausa(250);
  await pergunta({pergunta:'t_desenho',alvo:ob,outras:Object.keys(CEU),aoErro(){T.toca('olha');anima(.8,k=>o.e=1+.12*Math.sin(k*3.14))}});sfx.certo();anima(.9,k=>o.fig=mola(k));q=A2.lugares().m.ceu;A2.estrelas(q.x,q.y,26);todosPulam();await nomeia(ob);await pausa(700);if(i<L.length-1)await elogia();await anima(.6,k=>{o.e=1-k});A2.tira(o)}
 todosFazem('danca');A2.fogosArt();sfx.festa();await diz(X,'cu_fim');paramDanca();q=A2.lugares().m.ceu;await guardaSom(7,X,'cu_achou',[q.x,q.y])}
async function telaCoruja(){await comeca('t_noite','cu_oi');await quemE('coruja',['pato','pinguim','raposa'],'cu_ok');await sonhos();fechaFase()}
// ---- Psiu: esconde-esconde, conversa, trava-língua e festa
async function esconde(){const HS=['pedra','moita','tronco','cogumelo'],AL={pedra:160,moita:150,tronco:158,cogumelo:192},E=embaralha(HS).map((ob,i)=>{const o=A2.poe({des:A2.D2.esconde,ob,i,alto:AL[ob],em:obM(i),e:0,olho:0});depois(()=>{sfx.pop();nasce(o)},i*160);return o});await pausa(900);
 const pisca=o=>{sfx.psiu();return anima(.5,k=>{o.olho=mola(k);o.treme=1-k})};let seq=embaralha(E).slice(0,S.idade?4:3);await pisca(seq[0]);await diz(X,'ps_psiu');await diz(T,'t_quem3');
 for(const[i,o]of seq.entries()){const errou=async k=>{const z=E.find(q=>q.ob==k);if(!z||z==o)return;sfx.boing();await anima(.5,k=>z.treme=1-k);sfx.psiu()};let z='toque';if(voz)z=await conversa({pergunta:'t_cade2',alvo:o.ob,outras:HS,falaOutra:'t_nada',aoOutra:errou,aoErro(){anima(.5,k=>o.treme=1-k)}});if(z=='toque'){diz(T,'t_cade2',{pede:1});for(;;){const id=await toque(E.map(q=>({id:q,f(){const[x,y,k]=A2.ondeOb(q);return[x,y-80*k,k]}})));if(id==o)break;await errou(id.ob);diz(T,'t_nada',{pede:1})}cala();legenda('')}
  cartao(null);sfx.certo();N.toca('festa');T.toca('festa');const a=A2.ondeOb(o),p=A2.poe({n:'ps_todo',solto:1,z:1,x:a[0],y:a[1]-20*a[2],k:a[2]*.50,e:0,em(){return{x:this.x,y:this.y,k:this.k}},passo(q){q.ex=.85+.15*Math.sin(q.t*22)}});o.olho=0;A2.estrelas(a[0],a[1]-120*a[2],12);const y0=p.y;await anima(.5,k=>{p.e=mola(k);p.y=y0-90*a[2]*mola(k)});
  if(i<seq.length-1){await diz(X,'ps_ui');const b=A2.ondeOb(seq[i+1]),x1=p.x,y1=p.y;sfx.vento();await anima(.9,k=>{const e=k*k*(3-2*k);p.x=x1+(b[0]-x1)*e;p.y=y1+(b[1]-20*b[2]-y1)*e-150*a[2]*Math.sin(k*3.14);p.a=.3*Math.sin(k*6);p.e=k>.85?(1-k)/.15:1});A2.tira(p);diz(T,'t_fugiu');await pisca(seq[i+1]);await pausa(900)}
  else{const b=A2.lugares().m.b,x1=p.x,y1=p.y;sfx.brilho();await anima(.8,k=>{p.x=x1+(b.x-x1)*k;p.y=y1+(b.y-52*b.k-y1)*k-80*a[2]*Math.sin(k*3.14);p.k=a[2]*.5+(b.k-a[2]*.5)*k});A2.tira(p);A2.amigo('psiu')}}
 for(const o of E)anima(.5,k=>o.e=1-k).then(()=>A2.tira(o))}
async function telaPsiu(){MB(true,'bolhas');A2.arruma(1);SINO=A2.poe({des:A2.D2.sino,lua:1,solto:1,z:-1,b:.05,orb:0,em(){const L=A2.lugares();return L.d?{x:W*.385,y:H*.07,k:H*.24/220}:{x:W*.42,y:H*.075,k:W*.27/180}}});await pausa(500);await pedeMic();T.toca('olha');await Promise.all([diz(T,'t_escuro'),pausa(500).then(()=>A2.N.faz('aponta'))]);await esconde();
 X.toca('gira');await diz(X,'ps_achou');await pergunta({pergunta:'t_quebicho',alvo:'morcego',outras:['coruja','pato','raposa'],aoErro(){X.toca('sacode')}});todosPulam();brilhaX();await diz(X,'ps_ok');await pausa(300);await diz(X,'ps_1');await diz(X,'ps_2');T.toca('oi');await diz(T,'t_desc');
 if(voz)await solto(T,'t_amigo',2);else{diz(T,'t_amigo',{pede:1});await Promise.race([new Promise(r=>espera=r),pausa(8000)]);espera=null;cala();legenda('')}N.toca('oi');X.toca('gira');A2.X.feliz=true;brilhaX();sfx.festa();await diz(X,'ps_feliz');A2.X.feliz=false;await diz(X,'ps_devolve');
 for(let i=0;i<4;i++){const q=A2.ondeAtor('t'),s=A2.ondeOb(SINO),u=Math.min(W/420,H/620),x0=q[0],y0=q[1]-150*q[2],o=A2.poe({n:'som_'+(4+i),solto:1,z:1,e:.3,x:x0,y:y0,em(){return{x:this.x,y:this.y,k:u}}});sfx.som(4+i);T.toca('festa');await anima(.85,k=>{const e=k*k*(3-2*k);o.x=x0+(s[0]-x0)*e;o.y=y0+(s[1]+100*s[2]-y0)*e-70*u*Math.sin(k*3.14);o.e=.3+.4*Math.sin(k*3.14)});A2.tira(o);SINO.orb=i+1;SINO.b=.25;sfx.sinoL(.3);A2.estrelas(s[0],s[1]+100*s[2],8);await pausa(250)}
 await diz(X,'ps_trava');for(const[i,l]of[...'abc'].entries()){const k='g'+S.idade+l;if(i==2)await diz(X,'ps_4');if(voz)cartao(k);const z=await pergunta({quem:X,pergunta:k,alvo:k});brilhaX();todosPulam();if(i<2&&z!='ajuda')await elogia();else await pausa(400)}
 A2.X.feliz=true;SINO.festa=1;SINO.b=1.1;sfx.sinoL(1);depois(()=>{SINO.b=1.1;sfx.sinoL(1)},1200);A2.fogosArt();await pausa(1400);todosFazem('danca');sfx.festa();await diz(X,'ps_tocou');A2.convida([['pato',[[560,612],[.14,.615]],.66],['coelho',[[690,600],[.38,.60]],.62],['pinguim',[[820,612],[.62,.615]],.66],['coruja',[[950,600],[.86,.60]],.66]]);sfx.brilho();await diz(T,'t_festa2');A2.festaDaTurma('danca');todosFazem('danca');A2.fogosArt();depois(()=>A2.fogosArt(),1800);sfx.festa();await pausa(3600);A2.festaDaTurma('pula');paramDanca();A2.X.feliz=false;
 await revisa(X);sfx.sino(.12);await pausa(900);sfx.sino(.12);N.toca('olha');await diz(T,'t_fim4');fechaFase()}
// ================================================================ capítulo 3: o fundo do mar
// ---- polvo da tinta: a criança descobre a cor que falta na fila e o polvo pinta
const TINTAS={rosa:[1,.46,.68],azul:[.36,.66,1],amarela:[1,.85,.26],roxa:[.74,.48,1]};
async function pintura(){MB(true);A2.arruma(1);await pausa(1300);await diz(X,'oc_som');await diz(X,'oc_poder');const C=embaralha(Object.keys(TINTAS)),n=S.idade,F=n==0?['ab','ba','ab']:n==1?['ab','abb','abc']:['abb','abc','aabb'];let ult;
 const poeFila=L=>L.map((cor,i)=>{const o=A2.poe({des:A2.D2.concha,i,cor:i==L.length-1?null:TINTAS[cor],nome:cor,e:0,em(){const l=A2.lugares(),u=i/(L.length-1);return l.d?l.em(505+430*u,636+14*Math.sin(u*3.14),.66*Math.min(1,6/L.length)):{x:W*(.12+.76*u),y:H*(.535+.02*Math.sin(u*3.14)),k:W*.00098*Math.min(1,5/L.length)}}});depois(()=>{sfx.flor(i%4);nasce(o,.5)},i*150);return o});
 for(const[r,pad]of F.entries()){const cs=[C[r%4],C[(r+1)%4],C[(r+2)%4]],q=pad.length==2?5:pad.length==3?6:8,O=poeFila(Array.from({length:q},(_,i)=>cs[pad.charCodeAt(i%pad.length)-97])),o=O[q-1];if(r)await diz(X,'oc_mais');await pausa(900);
  const canta=async()=>{for(const z of O.slice(0,-1)){z.brilha=z.b=1;sfx.flor(C.indexOf(z.nome));await pausa(330);z.brilha=0}};await canta();o.brilha=1;
  await pergunta({pergunta:'t_qcor',alvo:o.nome,outras:C,aoErro(){canta()}});X.toca('sopra');sfx.tinta();const a=A2.ondeAtor('b'),b=A2.ondeOb(o),x0=a[0],y0=a[1]-170*a[2],g=A2.poe({n:'gota',solto:1,z:1,cor:TINTAS[o.nome],x:x0,y:y0,e:.2,em(){return{x:this.x,y:this.y,k:Math.min(W/420,H/620)*.8}},passo(z){z.a=z.t*5}});
  await anima(.65,k=>{g.x=x0+(b[0]-x0)*k;g.y=y0+(b[1]-70*b[2]-y0)*k-130*b[2]*Math.sin(k*3.14);g.e=.3+1.2*Math.sin(k*2.6)});A2.tira(g);o.cor=TINTAS[o.nome];o.brilha=0;o.b=1;sfx.tinta();A2.explode(b[0],b[1]-70*b[2],b[2]);A2.estrelas(b[0],b[1]-70*b[2],20);A2.corDoFundo((r+1)/3);ult=b;todosPulam();await diz(T,'m_'+o.nome);if(r<2)await elogia();await pausa(300);if(r<2){for(const z of O)anima(.4,k=>z.e=1-k).then(()=>A2.tira(z));await pausa(450)}}
 todosFazem('danca');A2.fogosArt();sfx.festa();await diz(X,'oc_fim');paramDanca();await guardaSom(8,X,'oc_achou',[ult[0],ult[1]-70*ult[2]])}
async function telaPolvo(){await comeca('t_recife','oc_oi');await quemE('polvo',['peixe','pinguim','tartaruga'],'oc_ok');await pintura();fechaFase()}
// ---- tartaruga da onda: a onda traz siris, a criança conta e eles abrem a concha gigante
async function mare(){MB(true);A2.arruma(1);await pausa(1300);if(W/H<=1.12)nasce(A2.poe({des:A2.D2.pedrona,z:-2,e:0,em:()=>({x:W*.5,y:H*.735,k:W*.0027})}),.7);const G=A2.poe({des:A2.D2.gigante,ab:0,som:1,z:-1,e:0,em:()=>A2.lugares().m.gig});sfx.boing();nasce(G,.8);await pausa(700);await diz(X,'ta_som');await diz(X,'ta_poder');
 const Q=embaralha([[2,3,3],[2,3,5],[3,5,2]][S.idade]),NUM=['','','dois','tres','quatro','cinco'];
 for(const[r,n]of Q.entries()){await pergunta({quem:X,pergunta:r?'ta_mais':'m_onda',alvo:'onda',aoErro(){X.toca('sacode')}});X.toca('danca');sfx.onda();const d=W/H>1.12,w=A2.poe({n:'ondaG',solto:1,z:1,al:.95,u:0,em(){return{x:W*(1.45-1.9*this.u),y:H*(d?.74:.53),k:d?H*.0019:W*.0021}},passo(o){o.dy=10*Math.sin(o.t*5)}});
  const SI=Array.from({length:n},(_,i)=>A2.poe({des:A2.D2.siriD,i,e:0,zy:30,em(){const l=A2.lugares(),v=(i/(n-1)-.5)*Math.min(1,.34+n*.14);return l.d?l.em(720+v*420,716,.80):{x:W*(.5+v*.78),y:H*.560,k:W*.0020}}}));
  await anima(1.9,k=>{w.u=k;const x=(1.45-1.9*k)*W;for(const o of SI)if(!o.e&&x<A2.ondeOb(o)[0]){o.e=.01;nasce(o,.5);sfx.pop()}});for(const o of SI)if(!o.e)nasce(o,.4);A2.tira(w);paramDanca();await pausa(500);
  const conta=async()=>{for(const[i,o]of SI.entries()){o.brilha=1;sfx.conta(i);anima(.35,k=>o.b=Math.sin(k*3.14));await pausa(520);o.brilha=0}};
  await pergunta({pergunta:'t_siris',alvo:NUM[n],outras:NUM.slice(2),aoErro(){conta()}});todosPulam();await conta();await nomeia(NUM[n]);
  // os siris empurram a tampa
  await Promise.all([diz(T,'ta_forca'),pausa(200).then(()=>{sfx.trovao();for(const o of SI)o.anda=1;const a0=G.ab,a1=[.18,.45,1][r],P0=SI.map(o=>A2.ondeOb(o)),g=A2.lugares().m.gig;return anima(1.5,k=>{const e=k*k*(3-2*k);SI.forEach((o,i)=>{const s=(i%2?1:-1)*(110+26*(i>>1));o.dx=(g.x+s*g.k-P0[i][0])/P0[i][2]*e;o.dy=(g.y+10*g.k-P0[i][1])/P0[i][2]*e});G.treme=k<.95?1:0;G.ab=a0+(a1-a0)*Math.max(0,(k-.5)*2)})})]);sfx.certo();const c=A2.ondeOb(G);A2.estrelas(c[0],c[1]-90*c[2],18);if(r<2){for(const o of SI)anima(.6,k=>o.e=1-k).then(()=>A2.tira(o));await elogia()}else for(const o of SI)o.anda=0}
 G.som=0;const c=A2.ondeOb(G);A2.fogosArt();await guardaSom(9,X,'ta_achou',[c[0],c[1]-130*c[2]]);todosFazem('danca');sfx.festa();await pausa(1300);paramDanca()}
async function telaTartaruga(){await comeca('t_mora','ta_oi');await quemE('tartaruga',['coelho','polvo','pato'],'ta_ok');await mare();fechaFase()}
// ---- baleia do canto: cantar sobe, silêncio desce. As notas passam devagar e a baleia pega cada uma
const NOTAS=[[1,.62,.76],[1,.85,.35],[.55,.90,.62],[.58,.80,1],[.84,.66,1]];
async function canto(){MB(true);A2.arruma(1);await pausa(1300);await diz(X,'ba_som');await diz(X,'ba_poder');const B=A2.X,total=[5,6,7][S.idade],r0=rodada,vivo=()=>r0==rodada&&cena=='baleia';let som=0,pegas=0,alt=0,va=0,ajuda=0,roda=false;const lb=()=>A2.lugares().m.b,topo=()=>{const b=lb();return(b.y-H*(W/H>1.12?.46:.40))/b.k};
 const notas=[0,1,2].map(i=>A2.poe({n:'notaM',solto:1,z:1,cor:NOTAS[i],u:1.1+i*.42,h:[.30,.78,.52][i],em(){const b=lb();return{x:W*this.u,y:b.y-(150+this.h*topo())*b.k,k:b.k*.95}},passo(o,dt){o.a=.14*Math.sin(o.t*3+i);if(!roda||o.pega)return;o.u-=dt*[.13,.16,.19][S.idade]*(W/H>1.12?.8:1);const b=lb(),dx=(o.u*W-b.x)/b.k;if(Math.abs(dx)<260&&ajuda)o.h+=(alt-o.h)*Math.min(1,dt*ajuda);if(Math.abs(dx)<100&&Math.abs(o.h-alt)*topo()<135)pegaNota(o);else if(o.u<-.12){volta(o);ajuda=Math.min(4,ajuda+.8)}}}));
 const volta=o=>{o.u=Math.max(1.12,...notas.map(z=>z==o?0:z.u+.42));o.h=[.22,.86,.5,.7,.34][Math.floor(Math.random()*5)];o.cor=NOTAS[pegas%5]},pegaNota=o=>{o.pega=1;sfx.canto(pegas);const[x,y]=A2.ondeOb(o);A2.estrelas(x,y,16);pegas++;B.vs=-1;(pegas%2?N:T).toca('festa');anima(.35,k=>{o.e=1+.6*k;o.al=1-k}).then(()=>{o.e=o.al=1;o.pega=0;pegas<total?volta(o):A2.tira(o)})};
 const fis=A2.poe({des(){},em:lb,passo(o,dt){va+=((som>.09?1:-.42)*.62-va)*Math.min(1,dt*3.2);alt=Math.max(0,Math.min(1,alt+va*dt));if(alt==0||alt==1)va*=.5;B.boia=26+alt*topo()}});
 await diz(T,'t_cantar',{pede:1});roda=true;const f=v=>{som=v};f.acabou=()=>pegas>=total||!vivo();let q=0;
 while(pegas<total&&vivo()){if(voz){if(q++){som=0;await diz(X,'ba_quase')}ajuda=Math.max(ajuda,q>2?3:0);await sustenta(14,f);som=0;if(q>3){ajuda=4;while(pegas<total&&vivo()){som=Math.sin(tempo*1.3)>0?.4:0;await pausa(200)}}}
  else{await Promise.race([toque([{id:1,f:()=>{const b=A2.ondeAtor('b');return[b[0],b[1]-(150+alt*topo())*b[2],b[2]]}},...notas.map(z=>({id:1,f:()=>A2.ondeOb(z)}))]),pausa(5000)]);alvosA=null;som=.5;X.toca('sopra');await pausa(480);som=0;if(q++>5)ajuda=Math.max(ajuda,2.5)}}
 if(!vivo())return;roda=false;cala();legenda('');som=0;for(const z of notas)anima(.4,k=>z.e=1-k).then(()=>A2.tira(z));A2.fogosArt();await diz(X,'ba_fim');for(let i=0;i<7;i++)depois(()=>sfx.canto(i),i*220);todosFazem('danca');A2.tira(fis);const b0=B.boia;await anima(1.6,k=>B.boia=b0+(26-b0)*k*k*(3-2*k));paramDanca();const b=A2.ondeAtor('b');await guardaSom(10,X,'ba_achou',[b[0],b[1]-330*b[2]])}
async function telaBaleia(){await comeca('t_canto','ba_oi');await quemE('baleia',['tartaruga','peixe','coelho'],'ba_ok');await canto();fechaFase()}
// ---- peixe-lanterna: a criança diz luz, aparece uma sombra e ela descobre o que é
async function sombras(){MB(true);A2.arruma(1);await pausa(1300);await diz(X,'la_som');const L=embaralha(['bola','sapato','chapeu','casa','maca','balao','pipa','peixe']).slice(0,S.idade?4:3);let c;
 for(const[i,ob]of L.entries()){const o=A2.poe({des:A2.D2.vulto,ob,ac:0,rev:0,em:obM(0)});A2.luzDaNoite(()=>{const q=A2.ondeOb(o);return[q[0],q[1]-90*q[2],150*q[2]*Math.max(.01,o.ac)]});await pergunta({quem:X,pergunta:i?'la_mais':'la_poder',alvo:'acende',aoErro(){X.toca('sacode')}});X.toca('gira');sfx.acende();await anima(.9,k=>o.ac=mola(k));await pausa(250);
  await pergunta({pergunta:'t_vulto',alvo:ob,outras:L,aoErro(){anima(.6,k=>o.treme=1-k)}});sfx.certo();c=A2.ondeOb(o);A2.estrelas(c[0],c[1]-90*c[2],22);todosPulam();await anima(.7,k=>o.rev=k);await nomeia(ob);await pausa(500);if(i<L.length-1)await elogia();await anima(.5,k=>{o.e=1-k;o.ac=1-k});A2.tira(o)}
 A2.clareia();sfx.acende();A2.fogosArt();todosFazem('danca');sfx.festa();await diz(X,'la_fim');paramDanca();const b=A2.ondeAtor('b');await guardaSom(11,X,'la_achou',[b[0]+80*b[2],b[1]-330*b[2]])}
async function telaLanterna(){depois(()=>{if(cena=='lanterna'){A2.escurece();sfx.vento()}},1500);await comeca('t_fundo','la_oi');await quemE('peixe',['polvo','baleia','pato'],'la_ok');await sombras();fechaFase()}
// ---- Dentinho, o tubarão tímido: a criança chama com carinho, ele sai de trás do coral e os dois tocam o Sino do Mar
async function telaTubarao(){MB(true,'bolhas');A2.arruma(1);SINO=A2.poe({des:A2.D2.sino,lua:2,solto:1,z:-1,b:.05,orb:0,em(){const L=A2.lugares();return L.d?{x:W*.41,y:H*.07,k:H*.24/220}:{x:W*.5,y:H*.085,k:W*.27/180}}});
 const R=A2.poe({des(o,X,Y,k){A2.desenhaRochedo(X+(o.treme||0)*Math.sin(tempo*44)*5*k,Y,k*1.12)},zy:20,em:()=>A2.lugares().m.b});await pausa(500);await pedeMic();T.toca('olha');await Promise.all([diz(T,'t_palacio'),pausa(500).then(()=>A2.N.faz('aponta'))]);
 const treme=()=>anima(.5,k=>R.treme=1-k);A2.amigo('tubarao');const P=A2.X;P.ent=1;P.quieto=1;P.boia=0;const mexe=(ox,bo,d=.8)=>{const a=P.ox,b=P.boia;return anima(d,k=>{const e=k*k*(3-2*k);P.ox=a+(ox-a)*e;P.boia=b+(bo-b)*e})};sfx.trovao();treme();await mexe(0,70);await diz(X,'tu_ei');await pausa(200);await mexe(0,0,.5);await diz(T,'t_vergonha');
 for(let i=0;i<3;i++){if(voz)await solto(T,'t_vem'+(i+1),2);else{diz(T,'t_vem'+(i+1),{pede:1});await Promise.race([new Promise(r=>espera=r),pausa(8000)]);espera=null;cala();legenda('')}N.toca('oi');T.toca('oi');treme();sfx.canto(i);await mexe([-20,20,0][i],[110,165,215][i]);await diz(X,'tu_r'+(i+1))}
 anima(.9,k=>R.e=1-k).then(()=>A2.tira(R));sfx.vento();await mexe(0,0,.9);P.quieto=0;brilhaX();X.toca('gira');await diz(X,'tu_achou');await pergunta({pergunta:'t_quebicho',alvo:'tubarao',outras:['baleia','peixe','polvo'],aoErro(){X.toca('sacode')}});todosPulam();brilhaX();await diz(X,'tu_ok');await diz(X,'tu_1');await diz(X,'tu_2');T.toca('oi');await diz(T,'t_dentes');P.feliz=true;X.toca('rir');brilhaX();sfx.festa();await diz(X,'tu_feliz');P.feliz=false;await diz(X,'tu_devolve');
 for(let i=0;i<4;i++){const q=A2.ondeAtor('t'),s=A2.ondeOb(SINO),u=Math.min(W/420,H/620),x0=q[0],y0=q[1]-150*q[2],o=A2.poe({n:'som_'+(8+i),solto:1,z:1,e:.3,x:x0,y:y0,em(){return{x:this.x,y:this.y,k:u}}});sfx.som(8+i);T.toca('festa');await anima(.85,k=>{const e=k*k*(3-2*k);o.x=x0+(s[0]-x0)*e;o.y=y0+(s[1]+100*s[2]-y0)*e-70*u*Math.sin(k*3.14);o.e=.3+.4*Math.sin(k*3.14)});A2.tira(o);SINO.orb=i+1;SINO.b=.25;sfx.sinoM(.3);A2.estrelas(s[0],s[1]+100*s[2],8);await pausa(250)}
 await diz(X,'tu_trava');for(const[i,l]of[...'abc'].entries()){const k='j'+S.idade+l;if(i==2)await diz(X,'tu_4');if(voz)cartao(k);const z=await pergunta({quem:X,pergunta:k,alvo:k});brilhaX();todosPulam();if(i<2&&z!='ajuda')await elogia();else await pausa(400)}
 P.feliz=true;SINO.festa=1;SINO.b=1.1;sfx.sinoM(1);depois(()=>{SINO.b=1.1;sfx.sinoM(1)},1200);A2.fogosArt();await pausa(1400);todosFazem('danca');sfx.festa();await diz(X,'tu_tocou');A2.convida([['polvo',[[500,600],[.14,.60]],.60],['tartaruga',[[660,590],[.38,.585]],.60],['baleia',[[820,600],[.62,.60]],.58],['lanterna',[[965,590],[.86,.585]],.60]]);sfx.brilho();await diz(T,'t_festa2');A2.festaDaTurma('danca');todosFazem('danca');A2.fogosArt();depois(()=>A2.fogosArt(),1800);sfx.festa();await pausa(3600);A2.festaDaTurma('pula');paramDanca();P.feliz=false;
 await revisa(X);sfx.sino(.12);await pausa(900);N.toca('olha');await diz(T,'t_fim5');fechaFase()}
$('#bpeixe').onclick=()=>{iniciar();sfx.toque();mostra(null);abreFase(fase)};
$('#bsegue').onclick=async()=>{iniciar();sfx.festa();mostra(null);if(fase+1<FASES.length)return viagem(fase+1);S.fase=0;guarda();$('#topo').hidden=true;await passagem(titulo,'capa')};
setInterval(()=>{if(cena=='mundo'&&espera&&!telaAberta){const a=Math.random()<.5?N:T;if(!a.dst&&!a.h&&!a.fala&&!a.A.acao)a.toca(Math.random()<.6?'curioso':'oi')}if(cena=='titulo'&&!telaAberta&&!indo)(Math.random()<.5?N:T).toca(['oi','rir','oi'][Math.floor(Math.random()*3)])},3800);

// ---------------------------------------------------------------- criador
let aba='cab',saiCriar=null;
function camCriar(){const d=deitado();const h=d?0:$('#criar').offsetHeight||330,L=d?W/2:W,s=Math.min((H-h-44)/430,L/410);cam.fx=d?.25:.46;cam.fy=(H-h-22-N.y*s)/H;cam.h=H/s;cam.w=W/s;cam.wd=0}
async function criar(volta){cena='criar';document.body.className='criando';mostra('#criar');legenda('');const saiu=new Promise(r=>saiCriar=r);montaCriar();cam.segue=false;const x=N.x;cam.x=N.x;N.dir=-1;T.vis=deitado()?false:true;const tx=T.x,ty=T.y;T.x=N.x+185;T.y=N.y-30;T.dir=-1;camCriar();if(!volta){diz(T,'t_ola').then(()=>saiCriar&&diz(T,'t_cores'))}
 await saiu;document.body.className='';S.criou=true;guarda();sfx.festa();brilha(N.x,-200,20);N.toca('festa');await diz(T,'t_pronto');T.vis=true;cam.fx=.5;cam.fy=null;N.dir=1;if(volta){T.x=tx;T.y=ty;volta()}else aventura()}
$('#bpronto').onclick=()=>{cala();saiCriar?.();saiCriar=null};
function icone(cv,f,w=120){cv.width=cv.height=w;const x=cv.getContext('2d');x.clearRect(0,0,w,w);x.translate(w/2,w/2);x.scale(w/120,w/120);usa(x);f(x)}
const ICO={cab(){for(const[x,y,r]of[[-24,2,22],[22,2,22],[0,-14,28],[-12,-24,18],[16,-22,18]])forma(elip(x,y,r,r),COR.cab,{l:3});for(const[x,y,r]of[[-22,2,18],[22,2,18],[0,-12,26]])cheio(elip(x,y,r,r),COR.cab);traco('M-28,4 C-26,-10 -10,-8 -14,4 C-18,12 -26,6 -20,0 M8,-14 C10,-28 28,-22 22,-10 C16,-4 10,-10 14,-14 M-8,-26 C-4,-34 8,-32 4,-24 M16,14 C20,4 34,8 28,18',4,COR.cabS)},
 jaq(){forma('M-20,-36 L20,-36 L46,-18 L36,8 L26,2 L26,38 L-26,38 L-26,2 L-36,8 L-46,-18Z',COR.jaq,{l:3.4,sombra:'M10,-40 L14,44 L60,44 L60,-40Z',cs:COR.jaqS});forma('M-9,-36 L9,-36 L4,38 L-4,38Z','#fffaf0',{l:2.6});traco('M-26,32 L26,32',5,'#ffc53d')},
 cal(){forma('M-32,-30 L32,-30 L40,34 L8,36 L0,-2 L-8,36 L-40,34Z',COR.cal,{l:3.4,sombra:'M14,-34 L22,40 L50,40 L44,-34Z',cs:COR.calS});traco('M-33,-20 L33,-20',3)},
 ten(){forma('M-10,-30 C2,-24 16,-26 26,-32 C32,-12 42,-8 44,6 L44,16 L-46,16 C-50,2 -42,-6 -28,-10 C-18,-14 -12,-20 -10,-30Z',COR.ten,{l:3.4,sombra:'M22,-36 C22,-8 0,4 -56,4 L-56,20 L50,20 L50,-30Z',cs:COR.tenS});forma('M-48,12 L46,10 L44,26 L-42,28Z','#fff',{l:3});traco('M-16,-10 L-2,-2 M-9,-19 L8,-10',5,'#fff')},
 spk(){em(0,0,0,()=>relogio({cores:spk(),tela:0}),1.75,1.75)}};
const ABN={cab:'Cabelo',jaq:'Jaqueta',cal:'Bermuda',ten:'Tênis',spk:'Spikey'};
function montaCriar(){const a=$('.abas'),k=$('.cores');a.replaceChildren(...Object.keys(OP).map(n=>{const b=document.createElement('button'),v=document.createElement('canvas');b.append(v);b.setAttribute('role','tab');b.setAttribute('aria-label',ABN[n]);b.setAttribute('aria-selected',n==aba);icone(v,ICO[n]);b.onclick=()=>{aba=n;sfx.toque();montaCriar();if(n=='spk')N.toca('relogio')};return b}));
 k.replaceChildren(...OP[aba].L.map((o,i)=>{const b=document.createElement('button');b.style.background=aba=='spk'?`linear-gradient(135deg,${o[0]} 50%,${o[1]} 50%)`:o[0];b.setAttribute('aria-label',`${ABN[aba]}, cor ${i+1}`);b.setAttribute('aria-pressed',S.cor[aba]==i);b.onclick=()=>{S.cor[aba]=i;guarda();veste();N.pronto=0;sfx.pop();brilha(N.x,-190,8);if(aba=='spk')N.toca('relogio');else N.toca(['festa','rir','oi'][i%3]);montaCriar()};return b}))}

// ---------------------------------------------------------------- Spikey e trilha
function trilha(){const t=$('#trilha');t.replaceChildren(...[...'DGRPK'].map(k=>{const v=document.createElement('canvas');mini(v,k,S.amigos.includes(k));return v}),(()=>{const v=document.createElement('canvas');icone(v,()=>{if(S.etapa>=6)estrela(50,'#ffe35a',5);else{c0(()=>estrela(46,'#cfc7b4',4))}},80);return v})())}
const c0=f=>f();
const BIC={};function mini(v,k,tem,w=100){v.width=v.height=w;const x=v.getContext('2d');if(!BIC[k]){const A=new Ator(k);A.px=A.po=1e9;for(let i=0;i<60;i++)A.passo(1/60);BIC[k]=A}const f={D:[.52,0,-250],G:[.44,0,-255],R:[.42,-6,-255],P:[.46,0,-245],K:[.42,0,-235],T:[.42,0,-262]}[k];x.save();x.scale(w/100,w/100);x.translate(50+f[1],52);x.scale(f[0]*.62,f[0]*.62);x.translate(0,-f[2]);BIC[k].desenha(x);x.restore();if(!tem){x.globalCompositeOperation='source-in';x.fillStyle='#8b93a7';x.fillRect(0,0,w,w);x.globalCompositeOperation='source-over';x.fillStyle='#fff';x.font=`800 ${w*.5}px Baloo,sans-serif`;x.textAlign='center';x.fillText('?',w/2,w*.68)}}
function desenhaSpikey(){for(const s of['#bspikey canvas','#bfspikey canvas']){const v=$(s);icone(v,()=>em(4,4,0,()=>relogio({cores:spk(),tela:0}),1.95,1.95),v.width)}}
let telaAberta=null,FA=null,fk='T',tempoF=0;
const abre=q=>{telaAberta=q;$(q).hidden=false;cala()};const fecha=()=>{if(!telaAberta)return;$(telaAberta).hidden=true;telaAberta=null;falandoF=0;parar();if(espera&&ultima&&!$('#legenda').hidden)diz(ultima[0],ultima[1],{pede:1})};
for(const b of document.querySelectorAll('.fecha'))b.onclick=()=>{sfx.toque();fecha()};
let falandoF=0;const abreSpikey=()=>{if(cena=='criar')return;sfx.brilho();abre('#spikey');escolhe(S.amigos.at(-1)||'T')};$('#bspikey').onclick=$('#bfspikey').onclick=abreSpikey;
function escolhe(k){fk=k;const tem=k=='T'||S.amigos.includes(k);FA=new Ator(k);FA.passo(.016);$('#spikey h2').textContent=tem?NOME[k]:'?';$('.sobre').textContent=tem?FALAS['s_'+k].replace(/^(Oi! )?(Eu s|S)ou o? ?a? ?[^!]*! /,''):'Quem será? Continue a aventura!';
 $('.amigos').replaceChildren(...[...'TDGRPK'].map(q=>{const b=document.createElement('button'),v=document.createElement('canvas'),t=q=='T'||S.amigos.includes(q);mini(v,q,t,140);b.append(v);b.setAttribute('aria-label',t?NOME[q]:'Amigo ainda não encontrado');b.setAttribute('aria-pressed',q==k);b.onclick=()=>{sfx.pop();escolhe(q)};return b}));
 FA.tem=tem;parar();if(tem){FA.tocar(k=='T'?'oi':'poder');if(k=='D')sfx.trovao();const m=++falandoF;falar('s_'+k).then(()=>{if(m==falandoF)falandoF=0})}else{falandoF=0;sfx.boing()}}
function fichaViva(dt){if(telaAberta!='#spikey'||!FA)return;const v=$('#ficha'),w=v.clientWidth,h=v.clientHeight;if(v.width!=Math.round(w*D)){v.width=w*D;v.height=h*D}const x=v.getContext('2d');FA.voz+=((falandoF?1:0)-FA.voz)*.15;FA.boca=falandoF?mede():0;FA.passo(dt);x.setTransform(D,0,0,D,0,0);const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#8fd8fa');g.addColorStop(1,'#e6fbff');x.fillStyle=g;x.fillRect(0,0,w,h);x.fillStyle='#8bd35f';x.beginPath();x.ellipse(w/2,h*1.02,w*.75,h*.24,0,0,7);x.fill();const s=Math.min(h/470,w/470);x.save();x.translate(w/2-(fk=='R'?22*s:0),h*.92);x.scale(s,s);if(FA.tem)FA.desenha(x);x.restore();if(!FA.tem){const t=FA.sil??=document.createElement('canvas');t.width=v.width;t.height=v.height;const z=t.getContext('2d');z.setTransform(D*s,0,0,D*s,D*(w/2-(fk=='R'?22*s:0)),D*h*.92);FA.desenha(z);z.globalCompositeOperation='source-in';z.fillStyle='#3d5a80';z.setTransform(1,0,0,1,0,0);z.fillRect(0,0,t.width,t.height);x.setTransform(1,0,0,1,0,0);x.drawImage(t,0,0)}}

// ---------------------------------------------------------------- área dos pais (segurar por 1,5 s)
{const b=$('#bpais');let h;const larga=()=>{clearTimeout(h);b.classList.remove('segura')};b.addEventListener('pointerdown',()=>{b.classList.add('segura');h=setTimeout(()=>{larga();paisAbre()},1500)});for(const e of['pointerup','pointerleave','pointercancel'])b.addEventListener(e,larga);b.onkeydown=e=>{if(e.key=='Enter')paisAbre()};b.oncontextmenu=e=>e.preventDefault()}
const OQ=['Palavras curtas, uma ou duas cores e trava-língua bem fácil.','Palavras maiores, duas ou três cores e trava-língua médio.','Rimas, três ou quatro cores e trava-língua com PR.'];
function paisAbre(){abre('#pais');paisMostra()}
function paisMostra(){document.querySelectorAll('.idade button').forEach(b=>{b.setAttribute('aria-pressed',b.dataset.i==S.idade);b.onclick=()=>{S.idade=+b.dataset.i;guarda();paisMostra()}});$('#oque').textContent=OQ[S.idade]+' Vale a partir do próximo desafio.';$('#vvoz').value=S.voz;$('#vmus').value=S.musica;$('#cmic').checked=S.mic;document.querySelectorAll('.rigor button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.r==S.firme));$('#ptreino').textContent=S.treino.length?S.treino.map(k=>TREINA(k).replace(/[!.]$/,'')).join(', '):'Nenhuma por enquanto.';$('#breset').className='lin';$('#breset').textContent='Começar do zero';$('#bcores').hidden=!andando&&$('#fim').hidden;$('#ptelas').hidden=arte!='ok';document.querySelectorAll('.telas button').forEach((b,i)=>{b.setAttribute('aria-pressed',comArte()&&fase==i&&cena!='titulo');b.onclick=()=>{S.fase=i;guarda();fecha();indo=false;iniciar();ligaMic();abreFase(i)}})}
$('#vvoz').oninput=e=>{vol.voz=S.voz=+e.target.value;ajusta();guarda()};$('#vmus').oninput=e=>{vol.musica=S.musica=+e.target.value;ajusta();guarda()};$('#cmic').onchange=e=>{S.mic=e.target.checked;guarda();if(!S.mic){voz=false;mic?.fecha();mic=null;mostraMic(null)}};document.querySelectorAll('.rigor button').forEach(b=>b.onclick=()=>{S.firme=+b.dataset.r;guarda();paisMostra()});
$('#breset').onclick=e=>{const b=e.target;if(!b.classList.contains('certeza')){b.classList.add('certeza');b.textContent='Toque de novo para apagar o progresso';return}const g={idade:S.idade,mic:S.mic,voz:S.voz,musica:S.musica};S={...ZERO(),...g};guarda();location.reload()};
$('#bcores').onclick=()=>{fecha();const f=!$('#fim').hidden,o={x:cam.x,w:cam.w,h:cam.h,wd:cam.wd,segue:cam.segue},a=andando,s=seta;andando=null;seta=false;N.para();T.para();T.h=null;$('#topo').hidden=true;criar(()=>{Object.assign(cam,o);cena='mundo';andando=a;seta=s||!!a;$('#topo').hidden=false;mostra(f?'#fim':null)})};
$('#btreino').onclick=()=>{iniciar();treinar()};
$('#bdenovo').onclick=()=>{S.etapa=0;S.amigos=[];guarda();trilha();sfx.festa();$('#fim').hidden=true;cenario=[];cam.fy=null;for(const k in B){B[k].vis=false;B[k].e=EX[k]}if(arte=='ok')abreFase(0);else aventura()};

tamanho();veste();for(const k in B)B[k].vis=false;titulo();A2.monta($('#arte')).then(()=>{arte='ok';A2.tam(W,H,D);if(cena=='titulo')titulo();setTimeout(()=>{A2.adianta('mapa');A2.adianta(FASES[Math.min(S.fase||0,FASES.length-1)].cena)},600)}).catch(e=>{arte='sem';console.warn('arte',e);tamanho();titulo()});document.fonts?.load('800 40px Baloo','NOAHWRLD').finally(()=>{fonteOk=true;if(arte=='sem')CP.fazLogo();trilha()});requestAnimationFrame(laco);
// para os testes automáticos: onde está cada alvo na tela
window.__tela=i=>{rodada++;indo=true;irFase(i);$('#topo').hidden=false};window.__lugar=i=>A2.ondeLugar(i);window.__mapa=i=>{cena="mapa";A2.vai("mapa");A2.montaMapa(i-1,i)};window.__alvoCerto=()=>certa;window.__nw={get s(){return{cena,etapa:S.etapa,espera:!!espera,voz,ouvindo:$('#bmic').className=='ouvindo'&&!$('#bmic').hidden,dormindo:$('#bmic').className=='espera'&&!$('#bmic').hidden,treino:S.treino,alvosA:alvosA?.L.map(a=>[...a.f(),a.id.brilha?1:0]),registro,pedido,fase,alvos:alvos.map(a=>({id:a.id,x:X2(a.x),y:Y2(a.y),r:a.r*vis.s})),andando:!!andando&&!N.dst,ultima:ultima?.[1],fps:1000/med,passoRef,fim:!$('#fim').hidden,fim2:!$('#fim2').hidden,peixe:comArte()?A2.ondePeixe():null,arte}}};
