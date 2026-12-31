// Poses-alvo por ação e molas que deixam tudo macio
import {noah,REPOUSO as RN} from './noah.js';import {teco,REPOUSO as RT} from './teco.js';import {bicho,RB} from './bichos.js';
const S=Math.sin,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),sv=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},jan=(t,a,b,e=.14,s=.22)=>sv(a,a+e,t)*(1-sv(b-s,b,t)),rnd=(a,b)=>a+Math.random()*(b-a);
const salto=(t,a,d,h)=>{const x=(t-a)/d;return x>0&&x<1?4*h*x*(1-x):0};
const MAO={N:{alto:['bd',118,-372,146,-452,.2],alto2:['be',-116,-372,-146,-452,-.2],rosto:['bd',98,-330,60,-404,-.4],rosto2:['be',-96,-330,-70,-404,.4],nuca:['bd',128,-400,104,-470,-.5],peito:['bd',92,-300,24,-322,1.2],barriga:['bd',94,-304,34,-290,1.5],lado:['be',-112,-318,-150,-300,-1.35],fala:['bd',104,-318,128,-362,.5]},
 T:{alto:['bd',132,-186,186,-252,.3],alto2:['be',-128,-186,-186,-246,-.3],rosto:['bd',122,-146,112,-192,-.25],rosto2:['be',-118,-146,-114,-190,.25],nuca:['bd',160,-200,172,-290,-.5],peito:['bd',104,-138,48,-138,1.4],barriga:['bd',104,-136,40,-116,1.6],lado:['be',-122,-150,-160,-138,1.1],fala:['bd',126,-160,160,-196,.6]},
 G:{alto:['bd',122,-176,160,-226,0],alto2:['be',-116,-176,-154,-222,0],rosto:['bd',112,-142,88,-186,0],rosto2:['be',-108,-142,-90,-186,0],nuca:['bd',142,-180,146,-262,0],peito:['bd',100,-130,44,-128,0],barriga:['bd',100,-130,40,-108,0],lado:['be',-116,-150,-156,-140,0],fala:['bd',116,-150,146,-184,0]},
 P:{alto:['bd',110,-190,152,-236,0],alto2:['be',-110,-190,-148,-234,0],rosto:['bd',100,-160,88,-212,0],rosto2:['be',-98,-160,-90,-212,0],nuca:['bd',120,-190,140,-250,0],peito:['bd',90,-130,46,-112,0],barriga:['bd',90,-130,42,-100,0],lado:['be',-110,-150,-152,-146,0],fala:['bd',110,-160,154,-176,0]},
 K:{alto:['bd',130,-200,176,-250,0],alto2:['be',-126,-200,-172,-248,0],rosto:['bd',118,-180,104,-226,0],rosto2:['be',-114,-180,-104,-226,0],nuca:['bd',134,-200,164,-256,0],peito:['bd',108,-146,54,-120,0],barriga:['bd',108,-146,50,-108,0],lado:['be',-124,-160,-172,-154,0],fala:['bd',124,-166,174,-188,0]},
 D:{alto:['bd',110,-170,154,-214,0],alto2:['be',-106,-170,-150,-212,0],rosto:['bd',100,-150,92,-196,0],rosto2:['be',-98,-150,-92,-196,0],nuca:['bd',116,-170,146,-222,0],peito:['bd',90,-120,40,-100,0],barriga:['bd',90,-120,38,-92,0],lado:['be',-106,-134,-152,-130,0],fala:['bd',106,-140,154,-160,0]},
 R:{alto:['bd',66,-112,92,-164,0],alto2:['be',-88,-112,-112,-162,0],rosto:['bd',52,-116,40,-170,0],rosto2:['be',-84,-116,-78,-170,0],nuca:['bd',70,-116,96,-170,0],peito:['bd',40,-84,6,-70,0],barriga:['bd',22,-70,14,-14,0],lado:['be',-74,-84,-104,-70,0],fala:['bd',54,-96,78,-132,0]}};
const ta=(t,d)=>t>.18&&t<d-.38?1:0;
const vai=(p,k,m,w,tipo,dx=0,dy=0,da=0)=>{const[l,...v]=MAO[k][m],b=p[l];[v[0],v[1],v[2]+dx,v[3]+dy,v[4]+da].forEach((x,i)=>b[i]+=(x-b[i])*w);if(w>.4)b[5]=tipo||'aberta'};
export const ACOES={
 oi:{t:'Dizer oi',d:2.6,f(p,t,k){const w=jan(t,.1,2.3),o=S(t*13);vai(p,k,'alto',w,'aberta',(k=='N'?40:34)*o+6,-Math.abs(o)*8,.75*o);p.inc+=.035*S(t*6.5)*w;p.hy+=4*Math.abs(o)*w;p.hx+=5*S(t*6.5)*w;p.abre+=.4*w;p.riso+=.3*w;p.cab+=-.07*w+.02*o*w;p.inc-=.03*w;p.sob+=.5*w}},
 festa:{t:'Comemorar',d:3,f(p,t,k){const w=jan(t,.1,2.7);let y=0,a=0;for(const s of[.42,1.12,1.82]){y+=salto(t,s,.46,80);a+=jan(t,s-.26,s+.02,.14,.08)+jan(t,s+.45,s+.66,.05,.15)}p.y-=y;p.hy+=(k=='N'?26:20)*a;p.sq+=.05*cl(y/60)-.05*a;vai(p,k,'alto',w,'aberta',0,8*S(t*12),.2*S(t*12));vai(p,k,'alto2',w,'aberta',0,8*S(t*12+1),-.2*S(t*12));p.abre+=.8*w;p.riso+=.4*w;p.feliz+=y>20?1:0;{const g=cl(y/60),sg=t<1?-1:t<1.7?1:-1;p.inc+=.09*sg*g;p.sq+=.05*g;p.pe[0]-=g*(k=='N'?34:18);p.pd[0]+=g*(k=='N'?34:18);p.pe[1]-=g*(sg<0?30:6);p.pd[1]-=g*(sg>0?30:6);p.pe[2]-=.45*g;p.pd[2]-=.45*g}p.cab-=.05*w*S(t*4);p.sob+=w}},
 rir:{t:'Dar risada',d:2.8,f(p,t,k){const w=jan(t,.1,2.5),o=S(t*22);vai(p,k,'barriga',w,'punho',0,3*o);p.feliz+=w;p.abre+=(.55+.28*o)*w;p.riso+=.4*w;p.cy+=3.5*o*w;p.inc+=(.05+.012*o)*w;p.cab-=(.09+.02*o)*w;p.resp+=2.5*o*w}},
 susto:{t:'Levar um susto',d:2.4,f(p,t,k){p.frente=ta(t,this.d);const w=jan(t,.12,2.1,.07,.3);p.y-=salto(t,.12,.3,40);vai(p,k,'rosto',w,'aberta',26,-4);vai(p,k,'rosto2',w,'aberta',-26,-4);p.abre+=.55*w;p.bico+=w;p.riso-=.6*w;p.sob+=2*w;p.pup-=.4*w;p.ox*=1-w;p.inc+=.05*w;p.sq+=.05*jan(t,.12,.5,.06,.2)}},
 curioso:{t:'Ficar curioso',d:3.4,f(p,t,k){p.frente=ta(t,this.d);const w=jan(t,.1,3.1,.3,.35),v=S((t-.3)*2);p.cab+=.15*w;p.gx+=1.8*v*w;p.ox+=(.5*v+.1)*w;p.oy-=.15*w;p.inc+=.07*w;p.hx+=8*v*w;p.abre-=.35*w;p.riso-=.2*w;p.sob+=1.1*w;vai(p,k,'rosto',w,'punho',-12,10,-.2)}},
 sono:{t:'Ter soninho',d:5,f(p,t,k){p.frente=ta(t,2.3);const w=jan(t,.1,4.7,.6,.5),b=jan(t,.4,2,.4,.4),q=jan(t,2.3,4.2,1.3,.14);p.pisca+=(.45+.55*b)*w*(1-q)+q;p.abre+=(-.45+1.2*b)*w;p.bico+=.9*b;p.riso-=.5*w;p.cab+=(-.06*b+.16*q)*w;p.cy+=16*q;p.hy+=6*q;vai(p,k,'rosto',b,'aberta',-14,16,-.5)}},
 medo:{t:'Sentir medo',d:3,f(p,t,k){p.frente=ta(t,this.d);const w=jan(t,.1,2.7,.14,.4),o=S(t*50);p.x+=2.4*o*w;p.hy+=18*w;p.cy+=8*w;vai(p,k,'rosto',w,'punho',-14,20);vai(p,k,'rosto2',w,'punho',14,20);p.abre-=.6*w;p.triste+=.85*w;p.riso-=1.6*w;p.sob+=.7*w;p.zanga-=1.6*w;p.pup-=.35*w;p.ox+=.55*S(t*4)*w}},
 confuso:{t:'Ficar confuso',d:3.2,f(p,t,k){const w=jan(t,.1,2.9,.2,.35);vai(p,k,'nuca',w,'punho',5*S(t*14),4*S(t*14+1));vai(p,k,'lado',w,'aberta');p.cab-=.14*w;p.ox+=.5*w;p.oy-=.7*w;p.abre-=.6*w;p.riso-=1.1*w;p.triste+=.4*w;p.zanga+=.6*w;p.sob+=.6*w}},
 falar:{t:'Falar',d:4,f(p,t,k){const w=jan(t,.1,3.7),n=Math.floor(t*6.4),h=x=>{const v=S(x*127.1)*43758.5;return v-Math.floor(v)},s=Math.abs(S(t*6.4*Math.PI))*(.4+.6*h(n))*(n%9>6?0:1);fala(p,s,h(n+9),t,w,k)}},
 relogio:{t:'Usar o Spikey',so:'N',d:4.4,f(p,t,k){const w=jan(t,.1,4.1,.35,.4),v=jan(t,.9,3.8,.25,.3);vai(p,k,'peito',w,'punho');p.cab+=.10*w;p.ox+=.75*w;p.oy+=.8*w;p.gx+=1.1*w;p.sob+=.6*v;p.tela+=v;p.abre+=(-.3+.25*v)*w}},
 mochila:{t:'Ver a mochila',so:'T',d:4.6,f(p,t){const w=jan(t,.15,4.2,.45,.45);p.vira=w;p.cab+=.05*S(t*3)*w;p.hy+=6*(jan(t,.05,.5)+jan(t,3.9,4.4))}},
 poder:{t:'Mostrar o poder',so:'RGPDK',d:3.8,f(p,t,k){const w=jan(t,.15,3.5,.45,.5),o=S(t*9);p.br+=w;p.hy+=16*jan(t,.05,.6,.2,.2)-6*w;p.abre+=.35*w;p.riso+=.4*w;p.sob+=.8*w;p.cab-=.05*w;p.sq+=.03*w;if(k!='R'){vai(p,k,'alto',w,'aberta',0,6*o);vai(p,k,'alto2',w,'aberta',0,6*o)}else vai(p,k,'alto',w,'aberta',0,5*o)}},
};
function fala(p,s,b,t,w,k){p.abre+=(-p.abre+s)*w;p.bico+=(b>.6?.8:0)*s*w;p.cab+=(.055*S(t*3.1)+.03*s)*w;p.cy-=5*s*w;p.hy+=5*(1-s)*w;p.inc+=.03*S(t*2.3)*w;p.hx+=5*S(t*2.3)*w;p.sq+=.018*(s-.4)*w;p.sob+=(.5*s+.3*S(t*1.9))*w;p.gx+=.5*S(t*1.6)*w;vai(p,k,'fala',.85*w,'aberta',24*S(t*3.7),20*S(t*3.7+1),.4*S(t*3.7))}
const F=k=>/^(pisca|feliz)/.test(k)?[14,1]:/^(abre|bico|ox|oy|br)/.test(k)?[10,1]:k=='y'||k=='x'?[16,1]:/^p[ed]/.test(k)?[10,1]:/^hy|^sq/.test(k)?[6,.6]:/^b[ed]/.test(k)?[6,.6]:/^c|^inc|^gx/.test(k)?[4,.6]:[4.5,.8];
// Jeito de andar de cada um. f = fase (1 volta = 2 passos, ou 1 salto). Entra depois das molas, para o pé nunca atrasar.
const ss=x=>{x=cl(x);return x*x*(3-2*x)};
export const NOAR=.40; // no salto, a parte da volta em que o Teco ainda está no chão
function ANDAR(q,f,w,k,alt=1){const m=(a,b)=>a+(b-a)*w,u=((f%1)+1)%1,s=S(6.2832*u),c=Math.cos(6.2832*u),braco=(B,ox,oy,l,g)=>{const t=g*.6,d=t+.34+.26*Math.max(0,g),X=ox-64*S(t),Y=oy+64*Math.cos(t);[X,Y,X-60*S(d),Y+60*Math.cos(d),d].forEach((x,i)=>B[i]=m(B[i],x));B[5]='solta'};
 if(k=='N'){q.w=w;q.u=u;const c2=Math.cos(12.566*(u-.05));q.hy+=w*(3+5.5*c2);q.hx+=w*3*s;q.inc=m(q.inc,-.055-.012*c2);q.cab=m(q.cab,.03+.018*Math.cos(12.566*(u-.16)));q.cy+=w*2*Math.cos(12.566*(u-.16));q.gx=m(q.gx,-1.7);
  braco(q.be,-54,-368,-1,c);braco(q.bd,58,-368,1,-c);q.frente=0;return}
 if(k=='T'){ // salto de sapo: abaixa, estica, voa e amortece
  let y=0,sq=0,hy=0,inc=0,X=0,Y=0,a=0,ab=0;if(u<NOAR){const v=u/NOAR,am=1-ss(v/.45),pr=ss((v-.35)/.4)*(1-ss((v-.86)/.14));hy=30*am+34*pr;sq=-.13*am-.10*pr+.12*ss((v-.86)/.14);inc=-.05*pr+.05*am;ab=-.7*pr+.35*am;}
  else{const v=(u-NOAR)/(1-NOAR);y=-400*alt*v*(1-v);const sobe=1-ss(v/.55),desce=ss((v-.45)/.5),topo=S(Math.PI*v);sq=.13*sobe+.05*desce-.03*topo;inc=-.20*sobe+.10*desce;X=46*sobe-34*desce;Y=20*sobe-30*topo+10*desce;a=-.55*sobe+.35*desce;ab=-.4+1.6*ss(v/.5)-.5*desce}
  q.y+=y*w;q.sq+=sq*w;q.hy+=hy*w;q.inc=m(q.inc,inc);q.cab=m(q.cab,-inc*.6);for(const[P,l]of[[q.pe,-1],[q.pd,1]]){P[0]+=w*(X+l*3);P[1]+=w*(Y+(l>0?-4:0)*(X?1:0));P[2]=m(P[2],a*-l*.8)}
  for(const[B,l]of[[q.be,-1],[q.bd,1]]){const g=ab;B[0]=m(B[0],l*(104+10*Math.max(0,g)));B[1]=m(B[1],-158-26*g);B[2]=m(B[2],l*(120+44*Math.max(0,g))+(g<0?26:0));B[3]=m(B[3],-118-(g>0?96:42)*g);B[4]=m(B[4],l*(-.2+.5*g));B[5]='solta'}q.gx=m(q.gx,-.6);q.frente=0;return}
 if(k=='R'){q.w=w;q.u=u;q.y-=w*(15+13*S(6.2832*(u-.12)));q.gx=m(q.gx,-1.2);q.frente=0;return}
 // pato, pinguim e tartaruga: gingado, um pé de cada vez
 const[R,le,av,bo,cb]={D:[.15,24,24,9,.8],P:[.19,17,17,7,.75],G:[.075,20,30,6,.5],K:[.11,20,20,7,.7]}[k],pi=Math.abs(s);q.inc=m(q.inc,R*s);q.hx+=w*R*78*s;q.cab=m(q.cab,-R*cb*s);q.y-=w*bo*pi*.5;q.hy+=w*bo*(1-pi);q.sq-=w*.03*(1-pi);q.gx=m(q.gx,-1);
 // com o corpo caído para um lado, o pé do outro lado sobe e vai para a frente
 for(const[P,g]of[[q.pe,1],[q.pd,-1]]){const z=Math.max(0,g*s);P[1]-=w*le*z;P[0]+=w*(av*g*c+R*30*s)}
 for(const[B,l]of[[q.be,-1],[q.bd,1]]){if(k=='G'){B[0]+=w*l*2;B[2]+=w*(18*l*c);B[3]+=w*(-10-8*l*c)}else{const v=k=='D'?14*S(12.566*u+.8):5*s*l;B[0]+=w*l*10;B[1]-=w*(14+v*.5);B[2]+=w*l*40;B[3]-=w*(50+v)}}q.frente=0}
export class Ator{constructor(k){this.k=k;this.R={x:0,y:0,sq:0,frente:0,vira:0,zanga:0,sob:0,triste:0,bico:0,...(k=='N'?RN:k=='T'?RT:RB[k])};this.v={};this.val={};this.t=rnd(0,9);this.px=this.t+1.5;this.po=this.t+1;this.ol=[-.2,0];this.acao=null;this.boca=0;this.voz=0;this.mt={}}
 tocar(a){if(!ACOES[a])return;if(ACOES[a].so&&!ACOES[a].so.includes(this.k))return;this.acao=a;this.ta=0}
 passo(dt){dt=Math.min(dt,.05);this.t+=dt;const t=this.t,R=this.R,p={};for(const k in R)p[k]=Array.isArray(R[k])?[...R[k]]:R[k];
  const r=S(t*2);p.resp+=3*r;p.hy+=2.6*S(t*2-.5);p.sq+=.008*r;p.hx+=7*S(t*.9);p.inc+=.020*S(t*.9);p.cab+=.034*S(t*.9-.8);for(const b of[p.be,p.bd]){b[2]+=3*S(t*1.5+b[0]);b[3]+=2.6*r}
  if(t>this.po){this.po=t+rnd(1.4,3.4);this.ol=Math.random()<.5?[R.ox,0]:[rnd(-.6,.6),rnd(-.3,.35)]}if(this.alvo)this.ol=this.alvo;if(!this.acao||this.acao=='falar'){p.ox=this.ol[0];p.oy=this.ol[1];p.gx+=this.ol[0]*1.2;p.cab+=this.ol[0]*.03}
  if(t>this.px){this.pf=t;this.px=t+(Math.random()<.18?.3:rnd(2.2,4.6))}if(t-this.pf<.13)p.pisca=1;
  if(this.acao){this.ta+=dt;if(this.ta>ACOES[this.acao].d)this.acao=null;else ACOES[this.acao].f(p,this.ta,this.k)}
  if(this.voz>.02)fala(p,this.boca,0,t,this.voz,this.k);
  if(this.dorme){p.pisca=1;p.cab+=.17;p.cy+=18;p.hy+=6;p.abre=.12;p.riso=.3;p.gx=0}
  const n=Math.max(1,Math.ceil(dt*120)),h=dt/n,m=(k,a,f=F(k))=>{let x=this.val[k]??a,v=this.v[k]||0;const w=6.2832*f[0];for(let i=0;i<n;i++){v=(v+h*w*w*(a-x))/(1+2*f[1]*w*h+w*w*h*h);x+=v*h}this.val[k]=x;this.v[k]=v;return x};
  const q={};for(const k in p)q[k]=Array.isArray(p[k])?p[k].map((a,i)=>typeof a=='number'?m(k+i,a):a):m(k,p[k]);
  // o que é solto chega atrasado
  const X=q.hx+q.inc*160+q.cab*60+q.x,Y=q.y+q.hy+q.cy;const ax=X-m('ax',X,[2.8,.3]),ay=Y-m('ay',Y,[3.2,.3]),lim=(x,a)=>a*Math.tanh(x/a);q.hbx=lim(-ax*.45,9);q.hby=lim(-ay*.28,10);q.solto=lim(-ax*.9,12);q.len=lim(-ax*1.4+ay*.2,16)+2*S(t*1.7);
  q.nu=lim(-ay*.3,12);q.ore=lim(ay*.006,.2);q.pisca=cl(q.pisca,0,1);q.abre=cl(q.abre,0,1.1);q.bico=cl(q.bico);q.feliz=cl(q.feliz);q.t=t;q.frente=p.frente;q.vira=p.vira;q.costas=q.vira>.5;q.cores=this.cores;q.w=0;if(this.anda>.01)ANDAR(q,this.fase,this.anda,this.k,this.pulo);return this.q=q}
 desenha(c){const q=this.q;c.save();c.translate(q.x,q.y);c.scale((1-q.sq*.7)*Math.max(.04,Math.abs(Math.cos(q.vira*Math.PI))),1+q.sq);this.k=='N'?noah(c,q):this.k=='T'?teco(c,q):bicho(this.k,c,q);c.restore()}}
