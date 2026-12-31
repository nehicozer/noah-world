import {TR,usa,ctx,P,em,traco,cheio,forma,pincel,tubo,uniao,poe,elip} from './base.js';
const C={v:'#5fc244',vS:'#38903a',vL:'#9be06a',cr:'#fff1cb',crS:'#e0bd94',ve:'#ee3b36',veS:'#ad2230',az:'#3b86e0',azS:'#24569e',ma:'#3a9a3c'};
function olho(x,y,w,h,q,l){w*=1.08;h*=1.06;
  const f=q.feliz||0;if(f>.5||q.pisca>.85){f>.5?pincel(x-w*.5,y+h*.14,x,y-h*.44,x+w*.5,y+h*.14,6.5):pincel(x-w*.52,y+h*.06,x,y+h*.38,x+w*.52,y+h*.06,5.5);return}
  const t=h*.5*(1-q.pisca*1.1),b=h*.5,O=`M${x-w*.5},${y} C${x-w*.5},${y-t*1.3} ${x+w*.5},${y-t*1.3} ${x+w*.5},${y} C${x+w*.5},${y+b*1.3} ${x-w*.5},${y+b*1.3} ${x-w*.5},${y}Z`;
  forma(O,'#fff',{l:2.6,dentro(){const ix=x+q.ox*w*.34,iy=y+q.oy*h*.25+h*.03,a=w*.35*(1+(q.pup||0)),k=h*.40*(1+(q.pup||0));cheio(elip(x,y-t*1.15,w*.9,h*.24),'#c8d3ea');cheio(elip(ix,iy,a,k),'#4a1608');cheio(elip(ix,iy+k*.08,a*.86,k*.86),'#d9641c');cheio(elip(ix,iy+k*.50,a*.66,k*.38),'#ffc24a');cheio(elip(ix,iy-k*.02,a*.50,k*.54),'#1a0b0a');cheio(elip(ix-a*.32,iy-k*.44,a*.38,k*.27,-.2),'#fff');cheio(elip(ix+a*.36,iy+k*.42,a*.22,k*.15),'#fff');cheio(elip(ix-a*.42,iy+k*.36,a*.10,k*.07),'#fff')}});
  pincel(x-w*.55,y-t*.30,x,y-t*1.66,x+w*.55,y-t*.30,6,TR,.3,.3)}
function mao(t){const D=t=='aberta'?[[-16,-16,-32,-30],[0,-20,0,-44],[16,-16,31,-31]]:[[-9,14,-20,34],[1,18,1,42],[11,14,21,33]];
  uniao([...D.map(([a,b,x,y])=>tubo([[a*.4,b*.4,8.5],[(a+x)/2,(b+y)/2,7],[x,y,7.5]])),...D.map(([,,x,y])=>elip(x,y,10,9.5)),elip(0,t=='aberta'?-9:8,15,15)],C.v,2);
  ctx().save();const u=new Path2D();D.forEach(([,,x,y])=>u.addPath(elip(x,y,10,9.5)));ctx().clip(u);D.forEach(([,,x,y])=>cheio(elip(x-2.5,y-3,8,7),C.vL));ctx().restore()}
function pe(x,y,a,l){em(x,y,a,()=>{const D=[[-52,-8],[-30,1],[-3,3]];uniao([P('M-34,-30 C-14,-40 18,-36 24,-16 C27,0 14,8 -8,8 L-44,6 C-52,-4 -48,-22 -34,-30Z'),...D.map(([x,y])=>elip(x,y-5,14,12))],C.v,2);{const u=P('M-34,-30 C-14,-40 18,-36 24,-16 C27,0 14,8 -8,8 L-44,6 C-52,-4 -48,-22 -34,-30Z'),k=new Path2D(u);D.forEach(([x,y])=>k.addPath(elip(x,y-5,14,12)));ctx().save();ctx().clip(k);cheio('M30,-34 C22,-10 -10,0 -70,2 L-60,14 L34,14Z',C.vS);ctx().restore()}D.forEach(([x,y])=>cheio(elip(x-3,y-9,8.5,6),C.vL));traco('M-41,-7 C-39,-3 -39,2 -41,6 M-16,-4 C-14,0 -14,5 -16,9',2);},l,1)}
function braco(B,l,b,q,so){const ox=l>0?64:-60,oy=-196+b,[ex,ey,px,py,a,t0]=B,t=py<ey-8?'aberta':t0,J=so?[[ex,ey,15],[px,py,13]]:[[ox,oy,19],[ex,ey,15],[px,py,13]];em(px,py,a,()=>mao(t),l>0?-1:1,1);const T=tubo(J),O=elip(ox,oy,19,19),K=elip(ex,ey,15,15);uniao(so?[T,K]:[T,O,K],C.v,2);const u=new Path2D();u.addPath(T);so||u.addPath(O);u.addPath(K);ctx().save();ctx().clip(u);cheio(tubo(J,.2),C.vS);ctx().restore();em(px,py,0,()=>cheio(elip(0,0,11,11),C.v));if(so){const z=Math.hypot(ox-ex,oy-ey)||1;cheio(tubo([[ex,ey,14],[ex+(ox-ex)/z*18,ey+(oy-ey)/z*18,15]]),C.v)}else if(l>0)cheio(elip(ox-9,oy+3,17,16),C.v)}
export function cabeca(q){const A=q.abre||0,j=A*40;
  // cabeça: dois olhos altos, bochechas largas, virada de leve para a esquerda
  const H=`M-150,-6 C-160,-44 -140,-68 -118,-82 C-134,-130 -112,-172 -72,-172 C-40,-172 -20,-150 -14,-118 C-4,-122 14,-122 24,-117 C32,-152 58,-174 90,-170 C130,-165 146,-124 128,-80 C150,-62 162,-34 154,-2 C146,${42+j*.5} 78,${66+j} -4,${66+j} C-82,${66+j} -142,${40+j*.5} -150,-6Z`;
  const bx=-14+q.gx*5,mL=[bx-108,-8],mR=[bx+112,-10],my=30;
  forma(H,C.v,{dentro(){
    cheio(`M170,-190 C120,-150 128,-60 108,-10 C92,40 20,66 -60,72 L190,110Z`,C.vS);
    // barriga da boca
    const sg=(q.triste||0)*(1-Math.min(1,A*6)),D=`M-190,2 C-150,2 ${mL[0]-10},${-6+sg*24} ${mL[0]},${-10+sg*24} C${bx-60},${my+6-sg*36} ${bx+60},${my+8-sg*36} ${mR[0]},${-12+sg*24} C${mR[0]+20},-6 170,-4 190,-8 L190,140 L-190,140Z`;cheio(D,C.cr);
    ctx().save();ctx().clip(P(D));cheio(`M180,-30 C130,10 90,46 -10,${50+j} C-60,${56+j} -110,${44+j} -170,20 L-170,140 L190,140Z`,C.crS);ctx().restore();
    // brilho e manchas
    cheio('M-120,-92 C-130,-128 -112,-160 -80,-164 C-104,-148 -114,-122 -106,-94Z',C.vL);cheio('M34,-120 C38,-146 54,-162 78,-164 C58,-152 48,-138 46,-118Z',C.vL);
    for(const[x,y,a,b,r]of[[-2,-100,13,8,.1],[22,-88,7,5,0],[146,-50,9,14,.3],[134,-24,6,8,.2]])cheio(elip(x,y,a,b,r),x>100?'#2c7a35':C.ma)}});
  // boca
  const w=1+.06*(q.riso||0)-.42*(q.bico||0)*Math.min(1,A*3),X=x=>bx+(x)*w,s=q.triste||0;
  if(A>.1&&q.bico>.1)traco(`M${bx-108},-10 C${bx-60},${my+4} ${bx+60},${my+5} ${bx+112},-12`,3.2);
  if(A>.1){const h=26+64*A;const M=`M${X(-104)},-8 C${X(-58)},${my+2} ${X(58)},${my+3} ${X(108)},-10 C${X(96)},${h*.75} ${X(44)},${h} ${X(-2)},${h} C${X(-48)},${h} ${X(-90)},${h*.75} ${X(-104)},-8Z`;forma(M,'#8a1f2d',{l:2.8,dentro(){cheio(elip(bx,h+4,58,h*.46),'#f5747c');cheio(elip(bx-8,h-6,36,h*.2),'#ff9a9c');cheio(`M${X(-120)},-20 C${X(-58)},${my+14} ${X(58)},${my+15} ${X(124)},-22 L${X(120)},-60 L${X(-120)},-60Z`,'#5d1220')}})}
  else traco(`M${X(-108)},${-10+s*24} C${X(-60)},${my+4-s*36} ${X(60)},${my+5-s*36} ${X(112)},${-12+s*24}`,3.2);
  pincel(X(-114),-2+s*18,X(-112),-14+s*20,X(-102),-16+s*22,3);pincel(X(119),-4+s*18,X(116),-16+s*20,X(106),-18+s*22,3);
  // narinas, bochechas e olhos
  pincel(bx-14,-36,bx-10,-32,bx-9,-26,4);pincel(bx+12,-36,bx+9,-32,bx+9,-26,4);
  ctx().globalAlpha=.85;for(const[x,y,a,b]of[[-121+q.gx*4,4,19,12],[115+q.gx*4,2,22,13]]){cheio(elip(x,y,a,b),'#ff8f9c');for(const d of[-.35,.25])traco(`M${x+d*a+2},${y-b*.4} L${x+d*a-4},${y+b*.4}`,2,'#e8566c')}ctx().globalAlpha=1;
  olho(-77+q.gx*4,-118,58,78,q,-1);olho(82+q.gx*4,-118,64,82,q,1);
}
export const REPOUSO={pisca:0,ox:-.25,oy:.05,feliz:0,gx:0,riso:.5,abre:.42,cab:-.02,cx:0,cy:0,hx:0,hy:0,inc:0,resp:0,pup:0,len:0,be:[-98,-150,-104,-104,.15,'solta'],bd:[100,-150,106,-104,-.15,'solta'],pe:[-52,0,0],pd:[56,0,0]};
// Teco de costas, para mostrar a mochila
function costas(q){const b=q.resp;for(const l of[-1,1]){const L=l>0?q.pd:q.pe,J=[[l*38,-66,34],[L[0],-40,29],[L[0]+l*2,-16,17]];forma(tubo(J),C.v,{sombra:tubo(J,l>0?.1:.6),cs:C.vS});pe(L[0]+l*8,L[1]-4,0,l>0?-1:1)}
  for(const[B,l]of[[q.be,-1],[q.bd,1]])braco(B,l,b,q);
  em(0,b*.5,0,()=>{forma('M-60,-216 C-74,-180 -84,-130 -78,-88 C-70,-46 -34,-34 0,-34 C34,-34 70,-46 78,-88 C84,-130 74,-180 60,-216Z',C.v,{sombra:'M40,-220 L40,-30 L100,-30 L100,-220Z',cs:C.vS})});
  em(0,-206+b*1.4,q.cab,()=>em(0,-60,0,()=>{forma('M-154,-6 C-162,-40 -146,-66 -126,-82 C-144,-126 -126,-168 -84,-170 C-52,-172 -28,-150 -22,-118 C-8,-122 8,-122 22,-118 C28,-150 52,-172 84,-170 C126,-168 144,-126 126,-82 C146,-66 162,-40 154,-6 C144,44 80,66 0,66 C-80,66 -144,44 -154,-6Z',C.v,{cs:C.vS,sombra:'M170,-190 C116,-150 130,-60 104,-10 C80,40 -20,58 -130,40 L-60,110 L190,90Z',dentro(){for(const[x,y,a,k]of[[-70,-60,22,15],[-30,-88,12,8],[58,-70,20,14],[16,-34,26,17],[-104,-10,15,20],[96,-14,13,18],[-46,6,13,9]])cheio(elip(x,y,a,k,.1),C.ma);cheio('M-120,-96 C-128,-130 -110,-158 -84,-162 C-104,-146 -114,-122 -108,-98Z',C.vL)}})}));
  em(0,-124+b*.6,0,()=>{forma('M-84,-54 C-104,-46 -106,30 -92,48 L92,48 C106,30 104,-46 84,-54Z',C.ve,{sombra:'M60,-70 L60,60 L120,60 L120,-70Z',cs:C.veS});forma('M-62,-88 C-30,-100 30,-100 62,-88 C82,-78 84,-40 84,0 C84,40 82,62 64,70 C30,78 -30,78 -64,70 C-82,62 -84,40 -84,0 C-84,-40 -82,-78 -62,-88Z',C.ve,{sombra:'M66,-100 L66,90 L100,90 L100,-100Z',cs:C.veS});
    const K='M-52,-76 C-26,-85 26,-85 52,-76 C68,-68 70,-36 70,0 C70,34 68,50 54,57 C26,64 -26,64 -54,57 C-68,50 -70,34 -70,0 C-70,-36 -68,-68 -52,-76Z';
    forma(K,C.az,{l:2.4,sombra:'M52,-90 C58,-30 52,30 30,74 L90,74 L90,-90Z',cs:C.azS,dentro(){cheio('M-80,-14 L80,-14 L80,2 C50,8 24,26 0,42 C-24,26 -50,8 -80,2Z','#f6f4fb');cheio('M52,-14 L80,-14 L80,2 C70,4 60,8 50,12Z','#cfd0e6');traco('M-80,2 C-50,8 -24,26 0,42 C24,26 50,8 80,2',2.2)}});
    for(const l of[-1,1])forma(`M${l*3},-62 L${l*42},-60 C${l*52},-50 ${l*56},-36 ${l*57},-22 L${l*3},-22Z`,'#20486e',{l:2.4,luz:`M${l*10},-70 L${l*24},-70 L${l*8},-14 L${l*-6},-14Z`,cl:'#3b6f9d'});
    const pi=q.t%3.4<.13;for(const l of[-1,1]){if(pi)pincel(l*27-13,-40,l*27,-33,l*27+13,-40,4.5);else{forma(elip(l*27,-41,14,16),'#fff',{l:2.2});cheio(elip(l*27+2*Math.sin(q.t),-39,9,11.5),'#24120c');cheio(elip(l*27+2,-34,5.5,5),'#9a5a2a');cheio(elip(l*27-3,-44,3.8,4.2),'#fff')}
      forma(elip(l*46,20,12.5,12.5),'#fff',{l:2.2});cheio(elip(l*46,20,8.6,8.6),'#ffcf3f');cheio(elip(l*46-2.5,17,3,3),'#fff7cf');cheio(elip(l*56,-4,4,4),'#ff8a2c')}
    let e='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?4.6:11;e+=(i?'L':'M')+r*Math.cos(a)+','+(6+r*Math.sin(a))}forma(e+'Z','#ffcf3f',{l:2});
    forma('M-38,42 C-16,54 16,54 38,42 L40,49 C16,62 -16,62 -40,49Z','#fff',{l:2.2,sombra:'M10,40 L10,70 L50,60 L50,36Z',cs:'#cfd0e6'});c_costura(K)});
  em(0,-206+b,0,()=>{forma('M-62,-6 C-40,12 40,12 62,-6 C64,6 56,16 0,20 C-56,16 -64,6 -62,-6Z',C.ve,{sombra:'M10,-10 L10,30 L80,30 L80,-10Z',cs:C.veS})})}
function c_costura(K){const c=ctx();c.save();c.scale(.92,.925);c.setLineDash([5,5]);traco(K,1.7,'#d8ecff');c.restore()}
export function teco(c,q){usa(c);if(q.costas){costas({...REPOUSO,...q});return}q={...REPOUSO,...q};const b=q.resp,HX=q.hx,HY=q.hy,sup=f=>em(HX,-60+HY,q.inc,()=>em(0,60,0,f));
  // mochila atrás
  sup(()=>{em(0,b*.8,0,()=>{forma('M-72,-196 C-88,-160 -88,-90 -76,-62 L82,-62 C98,-90 98,-160 84,-200Z',C.ve,{sombra:'M50,-210 L50,-50 L110,-50 L110,-210Z',cs:C.veS});forma('M74,-190 C92,-180 100,-150 98,-100 C98,-74 90,-66 78,-62Z',C.az,{sombra:'M88,-190 L88,-60 L110,-60 L110,-190Z',cs:C.azS})});
  braco(q.be,-1,b,q)});
  // pernas
  for(const[l,L]of[[1,q.pd],[-1,q.pe]]){const T=tubo([[(l>0?38:-36)+HX,-66+HY,34],[L[0]+(l>0?8:-8)+l*HY*.3,-40+L[1]*.6+HY*.3,29],[L[0]+l*2,-18+L[1],17]]);forma(T,C.v,{sombra:tubo([[(l>0?38:-36)+HX,-66+HY,34],[L[0]+(l>0?8:-8)+l*HY*.3,-40+L[1]*.6+HY*.3,29],[L[0]+l*2,-18+L[1],17]],l>0?.1:.5),cs:C.vS});pe(L[0],L[1],L[2]*l,l>0?-1:1)}
  // tronco
  sup(()=>{em(0,b*.5,0,()=>{forma('M-58,-216 C-70,-180 -82,-130 -76,-88 C-68,-46 -34,-34 4,-34 C42,-34 74,-46 82,-88 C88,-130 74,-180 62,-216Z',C.v,{sombra:'M44,-220 C66,-150 64,-80 10,-30 L100,-30 L100,-220Z',cs:C.vS,dentro(){forma('M-50,-226 C-60,-176 -64,-124 -58,-94 C-50,-58 -24,-46 -2,-46 C24,-46 48,-60 56,-96 C62,-130 54,-180 44,-226Z',C.cr,{l:0,sombra:['M34,-226 C50,-150 44,-90 -6,-44 L80,-40 L80,-226Z','M-80,-226 L80,-226 L80,-182 C30,-160 -30,-160 -80,-184Z'],cs:C.crS});}});
    // alças
    for(const l of[-1,1]){const T=tubo([[l*50,-212,8],[l*66,-168,8],[l*74,-118,7]]);forma(T,C.ve,{l:2.2,sombra:tubo([[l*50,-212,8],[l*66,-168,8],[l*74,-118,7]],.1),cs:C.veS});forma(`M${l*62-9},-164 L${l*62+11},-168 L${l*64+13},-154 L${l*64-8},-150Z`,'#ffc93c',{l:2})}});
  braco(q.bd,1,b,q);
  // lenço
  em(0,-206+b,0,()=>{const v=q.len||0;forma(`M-24,14 L30,16 C${22+v},36 ${10+v},56 ${-2+v},70 C${-14+v},52 -22,32 -24,14Z`,C.ve,{sombra:`M14,10 C10,36 4,54 ${-4+v},74 L40,60 L40,10Z`,cs:C.veS});
    forma(`M52,10 C70,18 ${84+v},34 ${88+v},52 C${74+v},50 ${64+v},52 ${56+v},58 C54,42 48,26 44,16Z`,C.ve,{sombra:`M62,8 C70,30 66,44 60,62 L100,60 L96,10Z`,cs:C.veS});
    forma('M-66,-16 C-74,2 -52,20 0,24 C44,24 74,8 70,-14Z',C.ve,{sombra:'M-80,-20 L80,-20 L80,-2 C40,12 -40,12 -80,-4Z',cs:C.veS});for(const[x,y]of[[-46,10],[-22,17],[4,19],[30,16],[0,40],[12,30]])cheio(elip(x+(y>25?v*.5:0),y,3.8,3.4),'#fff0d8');
    forma('M40,2 C52,-4 64,4 62,16 C58,26 42,24 38,16Z',C.ve,{l:2.2})});
  em(2+q.cx,-206+b*1.4+q.cy,q.cab,()=>em(0,-60,0,()=>cabeca(q)));if(q.frente)for(const[B,l]of[[q.be,-1],[q.bd,1]])if(B[3]<B[1])braco(B,l,b,q,1)});
}
