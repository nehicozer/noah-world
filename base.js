// Ferramentas de desenho: traço de anime, cor chapada e sombra recortada
export const TR='#4d2a3c';
let c;export const usa=x=>{c=x};export const ctx=()=>c;
export const P=s=>s instanceof Path2D?s:new Path2D(s);
export function em(x,y,a,f,sx=1,sy=sx){c.save();c.translate(x,y);if(a)c.rotate(a);if(sx!=1||sy!=1)c.scale(sx,sy);f();c.restore()}
export function traco(s,l=3,cor=TR){c.strokeStyle=cor;c.lineWidth=l;c.lineCap=c.lineJoin='round';c.stroke(P(s))}
export function cheio(s,cor){c.fillStyle=cor;c.fill(P(s))}
// forma: cor, sombras recortadas dentro dela e contorno
export function forma(s,cor,{sombra,cs,luz,cl,l=2.4,ct=TR,dentro}={}){const p=P(s);c.fillStyle=cor;c.fill(p);
  if(sombra||luz||dentro){c.save();c.clip(p);if(sombra){c.fillStyle=cs;for(const q of[].concat(sombra))c.fill(P(q))}if(luz){c.fillStyle=cl;for(const q of[].concat(luz))c.fill(P(q))}dentro&&dentro();c.restore()}
  if(l){c.strokeStyle=ct;c.lineWidth=l;c.lineJoin=c.lineCap='round';c.stroke(p)}}
// linha com começo e fim finos (pincel)
export function pincel(x0,y0,cx,cy,x1,y1,l,cor=TR,ini=.15,fim=.15){const A=[],B=[];for(let i=0;i<=18;i++){const t=i/18,u=1-t,x=u*u*x0+2*u*t*cx+t*t*x1,y=u*u*y0+2*u*t*cy+t*t*y1;let dx=2*u*(cx-x0)+2*t*(x1-cx),dy=2*u*(cy-y0)+2*t*(y1-cy),h=Math.hypot(dx,dy)||1;const w=l/2*Math.max(t<.5?ini:fim,Math.sin(Math.PI*t)**.6);A.push([x-dy/h*w,y+dx/h*w]);B.unshift([x+dy/h*w,y-dx/h*w])}
  c.fillStyle=cor;c.beginPath();[...A,...B].forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();c.fill()}
// tubo macio passando por juntas: [[x,y,raio],...]
export function curva(J,n=22){const R=[];for(let k=0;k<J.length-1;k++){const a=J[Math.max(0,k-1)],b=J[k],d=J[k+1],e=J[Math.min(J.length-1,k+2)];for(let i=k?1:0;i<=n;i++){const t=i/n,t2=t*t,t3=t2*t;R.push([0,1,2].map(j=>.5*(2*b[j]+(d[j]-a[j])*t+(2*a[j]-5*b[j]+4*d[j]-e[j])*t2+(3*b[j]-a[j]-3*d[j]+e[j])*t3)))}}return R}
export function tubo(J,corte){const R=curva(J),A=[],B=[];R.forEach((p,i)=>{const a=R[Math.max(0,i-1)],b=R[Math.min(R.length-1,i+1)],h=Math.hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/h,ny=(b[0]-a[0])/h;A.push([p[0]+nx*p[2],p[1]+ny*p[2]]);B.unshift([p[0]-nx*p[2],p[1]-ny*p[2]])});
  const f=L=>{const q=new Path2D();L.forEach((p,i)=>i?q.lineTo(...p):q.moveTo(...p));q.closePath();return q};
  if(corte==null)return f([...A,...B]);
  // faixa de sombra do lado de baixo/direita
  const S=[];R.forEach((p,i)=>{const a=R[Math.max(0,i-1)],b=R[Math.min(R.length-1,i+1)],h=Math.hypot(b[0]-a[0],b[1]-a[1])||1;let nx=-(b[1]-a[1])/h,ny=(b[0]-a[0])/h;const s=nx*.8+ny*.6>=0?1:-1;S.push([p,nx*s,ny*s])});return f([...S.map(([p,x,y])=>[p[0]+x*p[2]*corte,p[1]+y*p[2]*corte]),...S.reverse().map(([p,x,y])=>[p[0]+x*p[2]*1.6,p[1]+y*p[2]*1.6])])}
// várias peças com um contorno só
export function uniao(L,cor,l=2.4,ct=TR){c.strokeStyle=ct;c.lineWidth=l*2;c.lineJoin='round';for(const p of L)c.stroke(P(p));c.fillStyle=cor;for(const p of L)c.fill(P(p))}
export function poe(s,x,y,a=0,sx=1,sy=sx){const p=new Path2D();p.addPath(P(s),new DOMMatrix().translate(x,y).rotate(a).scale(sx,sy));return p}
export const elip=(x,y,a,b,r=0)=>{const p=new Path2D();p.ellipse(x,y,a,b,r,0,7);return p};
