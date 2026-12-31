// O ouvido do jogo: escuta a criança e compara com a palavra certa e com as trocas comuns (peixe / peisse).
// Uma rede neural pequena (ouvido.json, treinada em fontes/ouvido/) roda aqui mesmo. O som não sai do aparelho e não é gravado.
const SR=16000,N=512,WIN=256,HOP=160,MEL=40;let rede=null,ligando=null;
const abre=j=>{const pega=({b,e,f})=>{const u=Uint8Array.from(atob(b),x=>x.charCodeAt(0)),i=new Int8Array(u.buffer),o=new Float32Array(i.length),por=i.length/e.length;for(let k=0;k<i.length;k++)o[k]=i[k]*e[k/por|0];return{p:o,v:Float32Array.from(f)}};
 rede={fon:j.fonemas,pal:j.palavras,lim:j.limites,c:j.canais,k:j.nucleo,ent:pega(j.entrada),sai:pega(j.saida),bl:j.blocos.map(b=>({dil:b.dil,d:pega(b.d),p:pega(b.p)}))};return true};
export const carrega=j=>j?abre(j):ligando??=fetch('ouvido.json').then(r=>{if(!r.ok)throw 0;return r.json()}).then(abre).catch(()=>{ligando=null;return false});
export const pronto=()=>!!rede,fonemas=k=>rede?.pal[k]?.c[0];
// ---- espectro
const hz=m=>700*(10**(m/2595)-1),me=h=>2595*Math.log10(1+h/700),pts=Array.from({length:MEL+2},(_,i)=>hz(me(60)+(me(7800)-me(60))*i/(MEL+1)));
const filtros=Array.from({length:MEL},(_,i)=>{const r=[];for(let k=0;k<=N/2;k++){const f=k*SR/N,v=Math.min((f-pts[i])/(pts[i+1]-pts[i]),(pts[i+2]-f)/(pts[i+2]-pts[i+1]));if(v>0)r.push([k,v])}return r});
const jan=Float32Array.from({length:WIN},(_,i)=>.5-.5*Math.cos(2*Math.PI*i/WIN)),COS=Float64Array.from({length:N/2},(_,i)=>Math.cos(2*Math.PI*i/N)),SEN=Float64Array.from({length:N/2},(_,i)=>-Math.sin(2*Math.PI*i/N));
function fft(re,im){for(let i=1,j=0;i<N;i++){let b=N>>1;for(;j&b;b>>=1)j^=b;j^=b;if(i<j){[re[i],re[j]]=[re[j],re[i]];[im[i],im[j]]=[im[j],im[i]]}}
 for(let l=2;l<=N;l<<=1){const h=l>>1,z=N/l;for(let i=0;i<N;i+=l)for(let k=0;k<h;k++){const c=COS[k*z],s=SEN[k*z],p=i+k,q=p+h,x=re[q]*c-im[q]*s,y=re[q]*s+im[q]*c;re[q]=re[p]-x;im[q]=im[p]-y;re[p]+=x;im[p]+=y}}}
export function espectro(a){const n=1+Math.floor((a.length-WIN)/HOP),o=new Float32Array(n*MEL),mx=[];
 for(let t=0;t<n;t++){const re=new Float32Array(N),im=new Float32Array(N);for(let i=0;i<WIN;i++)re[i]=a[t*HOP+i]*jan[i];fft(re,im);let m=0;filtros.forEach((f,i)=>{let s=0;for(const[k,v]of f)s+=(re[k]**2+im[k]**2)*v;o[t*MEL+i]=s;m=Math.max(m,s)});mx.push(m)}
 mx.sort((x,y)=>x-y);const q=.98*(n-1),g=(mx[Math.floor(q)]+(mx[Math.ceil(q)]-mx[Math.floor(q)])*(q%1))+1e-9;for(let i=0;i<o.length;i++)o[i]=Math.log10(Math.max(o[i]/g,1e-5))/1.25+2;return{x:o,n}}
// ---- rede: convoluções no tempo
const densa=(x,n,ci,co,k,w)=>{const o=new Float32Array(n*co),h=k>>1;for(let t=0;t<n;t++)for(let c=0;c<co;c++){let s=w.v[c];for(let j=0;j<k;j++){const u=t+j-h;if(u<0||u>=n)continue;const b=(c*k+j)*ci,ub=u*ci;for(let i=0;i<ci;i++)s+=x[ub+i]*w.p[b+i]}o[t*co+c]=s}return o};
export function passa({x,n}){const C=rede.c,K=rede.k,y=densa(x,n,MEL,C,5,rede.ent);for(let i=0;i<y.length;i++)if(y[i]<0)y[i]=0;
 for(const b of rede.bl){const d=new Float32Array(n*C);for(let t=0;t<n;t++)for(let j=0;j<K;j++){const u=t+(j-(K>>1))*b.dil;if(u<0||u>=n)continue;for(let c=0;c<C;c++)d[t*C+c]+=y[u*C+c]*b.d.p[c*K+j]}
  for(let t=0;t<n;t++)for(let c=0;c<C;c++)d[t*C+c]+=b.d.v[c];const p=densa(d,n,C,C,1,b.p);for(let i=0;i<p.length;i++)if(p[i]>0)y[i]+=p[i]}
 const S=rede.fon.length+1,o=densa(y,n,C,S,1,rede.sai),g=new Float32Array(n+1);let ouviu='',ant=0;
 for(let t=0;t<n;t++){let m=0;for(let i=1;i<S;i++)if(o[t*S+i]>o[t*S+m])m=i;const M=o[t*S+m];let s=0;for(let i=0;i<S;i++)s+=Math.exp(o[t*S+i]-M);const l=M+Math.log(s);for(let i=0;i<S;i++)o[t*S+i]-=l;g[t+1]=g[t]+o[t*S+m];if(m&&m!=ant)ouviu+=rede.fon[m-1];ant=m}
 return{o,n,S,g,ouviu}}
// Quanto o som se afasta destes fonemas (0 = igual). Pode haver outras palavras antes e depois: "é o peixe!"
const FORA=1.5;
export function longe({o,n,S,g},fon,inicio){const r=[0];for(const f of fon)r.push(rede.fon.indexOf(f)+1,0);const L=r.length;let a=new Float64Array(L).fill(-1e9),fim=-1e9;
 for(let t=0;t<n;t++){const b=new Float64Array(L).fill(-1e9),e=t?(inicio?-1e9:g[t]-FORA):0;for(let i=0;i<L;i++){let s=a[i];if(i&&a[i-1]>s)s=a[i-1];if(i>1&&r[i]&&r[i]!=r[i-2]&&a[i-2]>s)s=a[i-2];if(i<2&&e>s)s=e;b[i]=s+o[t*S+r[i]]}a=b;const z=Math.max(a[L-1],a[L-2])+g[n]-g[t+1]-(t<n-1?FORA:0);if(z>fim)fim=z}
 return g[n]-fim}
// troca que é só um pedaço da palavra (sapato / apato): só vale se a fala começou nela
export const menor=(r,L,cert='')=>{let m=1e9;for(const f of L)m=Math.min(m,longe(r,f,cert.endsWith(f)));return m};
/* veredito da fala. alvo: a palavra pedida; outras: as que também cabem na cena.
   certo: passou. troca: falou com um som trocado. outra: falou outra palavra da cena. quase: não deu para entender. */
export function avalia(som,alvo,outras=[],calma=0){const p=rede?.pal[alvo];if(!p||som.length<SR*.12)return{v:'quase'};const r=passa(espectro(som)),n=p.c[0].length,c=menor(r,p.c),t=p.t.length?menor(r,p.t,p.c[0]):1e9,d=c/n,L=rede.lim;let o=1e9,q=null;for(const k of outras){if(k==alvo)continue;const z=menor(r,rede.pal[k].c);if(z<o){o=z;q=k}}
 const v=q&&o<c-L.margem&&o/rede.pal[q].c[0].length<L.outra?'outra':d<=L.certo+calma&&t-c>=(p.m??L.troca)?'certo':t<c&&t/n<L.outra?'troca':'quase';return{v,d,m:t-c,outra:q,ouviu:r.ouviu}}
// sequência de cores: quantas ele acertou, em ordem, a partir da primeira que falta
export function sequencia(som,seq,todas,calma=0){if(!rede||som.length<SR*.12)return{n:0,v:'quase'};const r=passa(espectro(som)),L=rede.lim;let n=0;
 const junta=s=>{let J=[''];for(const k of s){const P=rede.pal[k].c,b=[];for(const a of J)for(const x of P)b.push(a+(a.at(-1)==x[0]?x.slice(1):x));J=b.length>24?b.filter((_,i)=>i%Math.ceil(b.length/24)==0):b}return J};
 for(let k=1;k<=seq.length;k++){const J=junta(seq.slice(0,k)),c=menor(r,J);if(c/J[0].length<=L.certo+calma)n=k}
 if(n)return{n,v:'certo',ouviu:r.ouviu};const a=avalia(som,seq[0],todas,calma);return{n:a.v=='certo'?1:0,v:a.v,outra:a.outra,ouviu:r.ouviu}}
// ---- microfone: devolve só o trecho em que alguém falou
export async function microfone(ac){const fluxo=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:false,autoGainControl:true,channelCount:1}}),fonte=ac.createMediaStreamSource(fluxo),no=ac.createScriptProcessor(1024,1,1),mudo=ac.createGain();let ouvindo=null;mudo.gain.value=0;no.onaudioprocess=e=>ouvindo?.(e.inputBuffer.getChannelData(0));fonte.connect(no);no.connect(mudo);mudo.connect(ac.destination);
 return{vivo:()=>fluxo.active,fecha(){ouvindo=null;fluxo.getTracks().forEach(t=>t.stop());fonte.disconnect();no.disconnect()},
  escuta({espera=6500,maximo=4000,silencio=650,nivel,sinal}={}){return new Promise(ok=>{const taxa=ac.sampleRate,buf=[];let tam=0,ini=-1,fim=0,alto=0,piso=1;const zero=performance.now(),acaba=v=>{if(!ouvindo)return;ouvindo=null;clearInterval(vig);nivel?.(0);ok(v)},vig=setInterval(()=>{if(sinal?.())acaba(null);else if(performance.now()-zero>espera+maximo+1500||!fluxo.active)acaba(null)},80);
   ouvindo=b=>{const c=Float32Array.from(b);buf.push(c);tam+=c.length;let e=0;for(const v of c)e+=v*v;e=Math.sqrt(e/c.length);const ms=tam/taxa*1000;if(ini<0)piso=Math.min(piso,Math.max(e,.0008))*1.004;nivel?.(Math.min(1,e*9));
    if(ini<0){alto=e>Math.max(piso*3.5,.008)?alto+1:0;if(alto>=2){ini=tam-c.length*alto;fim=ms}else if(ms>espera)acaba(null);return}
    if(e>Math.max(piso*2.5,.006))fim=ms;if(ms-fim>silencio||ms-ini/taxa*1000>maximo){const t=new Float32Array(tam);let o=0;for(const x of buf){t.set(x,o);o+=x.length}acaba(reduz(t.subarray(Math.max(0,Math.floor(ini-taxa*.25)),Math.min(tam,Math.floor((fim+180)/1000*taxa))),taxa))}}})}}}
export function reduz(a,de){if(de==SR)return Float32Array.from(a);const r=de/SR,n=Math.floor(a.length/r),o=new Float32Array(n),m=16,fc=Math.min(1,1/r),l=Math.ceil(m*Math.max(1,r));for(let i=0;i<n;i++){const c=i*r;let s=0,p=0;for(let k=Math.max(0,Math.ceil(c-l));k<=Math.min(a.length-1,c+l);k++){const d=k-c,x=Math.PI*d*fc,w=(d?Math.sin(x)/x:1)*(.5+.5*Math.cos(Math.PI*d/l));s+=a[k]*w;p+=w}o[i]=s/p}return o}
