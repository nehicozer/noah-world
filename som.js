// Vozes, efeitos e música. Efeitos e música são sintetizados aqui, sem arquivo de terceiros.
import {FALAS} from './falas.js';
let ac,gv,gm,ge,an,buf={},fonte=null,fim=null,dados;const nota=n=>440*2**((n-69)/12);
export const vol={voz:1,musica:.6};export const nivel={v:0};
export function iniciar(){if(ac){ac.resume();return}const A=window.AudioContext||window.webkitAudioContext;if(!A)return;try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch{}
 ac=new A();
 // mesa de som: voz na frente, efeitos mais baixos e sem agudo que fere, música no fundo; o limitador no fim só segura picos somados
 const m=ac.createDynamicsCompressor(),sai=ac.createGain();m.threshold.value=-14;m.knee.value=8;m.ratio.value=10;m.attack.value=.003;m.release.value=.2;sai.gain.value=.5;m.connect(sai);sai.connect(ac.destination);
 const filtro=(tipo,f,g=0)=>{const b=ac.createBiquadFilter();b.type=tipo;b.frequency.value=f;if(tipo=='lowpass')b.Q.value=.3;else b.gain.value=g;return b},liga=(...L)=>{for(let i=1;i<L.length;i++)L[i-1].connect(L[i])},vg=ac.createGain();vg.gain.value=.62;
 gv=ac.createGain();ge=ac.createGain();gm=ac.createGain();an=ac.createAnalyser();an.fftSize=512;dados=new Float32Array(512);liga(gv,an,filtro('highshelf',3600,-3),vg,m);liga(ge,filtro('highshelf',1800,-7),filtro('lowpass',5200),m);liga(gm,filtro('lowpass',2600),m);ajusta();ac.resume();
 {const K=Object.keys(FALAS);let i=0;const vai=async()=>{while(i<K.length)await baixa(K[i++])};for(let j=0;j<4;j++)vai()}musica();
 document.addEventListener('visibilitychange',()=>document.hidden?ac.suspend():ac.resume())}
export const contexto=()=>{iniciar();try{if(navigator.audioSession)navigator.audioSession.type='play-and-record'}catch{}return ac};
export function ajusta(){if(!ac)return;gv.gain.value=vol.voz;ge.gain.setTargetAtTime(fonte?.20:.30,ac.currentTime,.05);gm.gain.setTargetAtTime(vol.musica*(fonte||mudo?.10:.30),ac.currentTime,.15)}
let mudo=false;export const calaMusica=x=>{mudo=x;if(ac)gm.gain.setTargetAtTime(x?0:vol.musica*.30,ac.currentTime,.1)};
// o arquivo da voz fica guardado pequeno (mp3). Só as últimas 30 falas ficam abertas na memória
// PAC: na cópia do Claude as vozes vão juntas em pacotes (fontes/empacota.py preenche); aqui fica vazio e cada fala é um mp3
const PAC={},pacs={},pacote=n=>pacs[n]??=fetch(`vozes/p${n}.json`).then(r=>{if(!r.ok)throw 0;return r.json()}).catch(()=>{delete pacs[n];return{}});
const umaVoz=k=>k in PAC?pacote(PAC[k]).then(p=>{if(!p[k])throw 0;return Uint8Array.from(atob(p[k]),c=>c.charCodeAt(0)).buffer}):fetch(`vozes/${k}.mp3`).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()});
const mp3={},baixa=k=>mp3[k]??=umaVoz(k).catch(()=>{delete mp3[k];return null});
// todas as falas chegam com o mesmo volume, também as gravações que entrarem depois: mede só os trechos com voz e nunca passa do pico
const iguala=b=>{if(!b)return b;const d=b.getChannelData(0),w=b.sampleRate*.05|0,E=[];for(let i=0;i+w<=d.length;i+=w){let s=0;for(let j=i;j<i+w;j++)s+=d[j]*d[j];E.push(s/w)}const mx=Math.max(...E,1e-9),V=E.filter(e=>e>mx*.02),r=Math.sqrt(V.reduce((a,e)=>a+e,0)/(V.length||1));let pk=1e-6;for(const x of d)pk=Math.max(pk,Math.abs(x));const g=Math.min(.15/(r||1),.8/pk,4);for(let c=0;c<b.numberOfChannels;c++){const q=b.getChannelData(c);for(let i=0;i<q.length;i++)q[i]*=g}return b};
const carrega=k=>{const q=buf[k]??baixa(k).then(b=>b&&new Promise((a,e)=>ac.decodeAudioData(b.slice(0),a,e))).then(iguala).catch(()=>null).then(b=>{if(!b)delete buf[k];return b});delete buf[k];buf[k]=q;const L=Object.keys(buf);if(L.length>30)delete buf[L[0]];return q};
export function parar(){const f=fim;fim=null;try{fonte?.stop()}catch{}fonte=null;f&&f();ajusta()}
let vez=0;
export async function falar(k){parar();const m=++vez;const b=ac&&await Promise.race([carrega(k),new Promise(r=>setTimeout(r,2500))]);if(m!=vez)return;
 if(!b){await new Promise(r=>{fim=r;setTimeout(r,(FALAS[k]||'').length*62)});return}
 await new Promise(r=>{const s=ac.createBufferSource();s.buffer=b;s.connect(gv);fonte=s;fim=r;const ok=()=>{if(fonte==s){fonte=null;fim=null;ajusta();r()}};s.onended=ok;s.start();setTimeout(ok,b.duration*1000+700);ajusta()})}
export function mede(){if(!fonte)return nivel.v*=.7;an.getFloatTimeDomainData(dados);let s=0;for(const x of dados)s+=x*x;const r=Math.min(1,Math.sqrt(s/dados.length)*4.2/Math.max(.2,vol.voz));return nivel.v+=(r-nivel.v)*.5}
// ---- efeitos
const env=(g,t,a,p,d)=>{g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(p,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d)};
function tom(f,{t=0,d=.3,p=.3,tipo='sine',a=.014,ate,onde=ge}={}){if(!ac)return;const T=ac.currentTime+t,o=ac.createOscillator(),g=ac.createGain();o.type=tipo;o.frequency.setValueAtTime(f,T);if(ate)o.frequency.exponentialRampToValueAtTime(ate,T+d);env(g,T,a,p,d);o.connect(g);g.connect(onde);o.start(T);o.stop(T+a+d+.05)}
let rb;function ruido({t=0,d=.2,p=.3,f=1200,q=1,ate,tipo='bandpass'}={}){if(!ac)return;if(!rb){rb=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const x=rb.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=Math.random()*2-1}const T=ac.currentTime+t,s=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain();s.buffer=rb;s.loop=true;b.type=tipo;b.frequency.setValueAtTime(f,T);if(ate)b.frequency.exponentialRampToValueAtTime(ate,T+d);b.Q.value=q;env(g,T,.02,p,d);s.connect(b);b.connect(g);g.connect(ge);s.start(T);s.stop(T+d+.1)}
const marimba=(n,t=0,p=.35,onde=ge)=>{tom(nota(n),{t,d:.55,p,onde});tom(nota(n)*4,{t,d:.12,p:p*.22,onde})};
// os sons perdidos da ilha
const SONS=[()=>{for(const[n,q]of[[96,0],[91,.16],[100,.32]])tom(nota(n),{t:q,d:.5,p:.26,ate:nota(n)*1.06})},()=>{for(const q of[0,.17,.34]){tom(620,{t:q,d:.09,p:.6,ate:380,tipo:'triangle'});ruido({t:q,d:.05,p:.4,f:1300})}},()=>{for(const q of[0,.26]){tom(1900,{t:q,d:.09,p:.3,ate:3100});tom(3000,{t:q+.1,d:.14,p:.3,ate:1700})}},()=>{ruido({d:.75,p:.42,f:420,ate:2400,q:.8});tom(140,{d:.6,p:.2,ate:300,tipo:'triangle'})},
 ()=>{ruido({d:.08,p:.5,f:3200,ate:900});tom(180,{t:.05,d:.7,p:.45,ate:48,tipo:'triangle'});ruido({t:.06,d:.8,p:.4,f:420,ate:90})},()=>{for(const q of[0,.42])ruido({t:q,d:.55,p:.36,f:500,ate:1700,q:2.4})},()=>{for(const q of[0,.14,.32]){ruido({t:q,d:.05,p:.4,f:4200,q:3});tom(2100,{t:q,d:.16,p:.2,ate:2600})}},()=>{for(const[n,q]of[[76,0],[79,.22],[84,.44]])tom(nota(n),{t:q,d:.9,p:.2,a:.12})},
 ()=>{for(const q of[0,.24]){tom(260,{t:q,d:.16,p:.5,ate:760});ruido({t:q+.08,d:.1,p:.2,f:900,ate:400,q:2})}},()=>{ruido({d:1,p:.42,f:500,ate:3000,q:.7});ruido({t:.55,d:.8,p:.26,f:3600,ate:800,q:.6})},()=>{tom(240,{d:.8,p:.34,ate:520,a:.1});tom(520,{t:.75,d:.9,p:.3,ate:300,a:.06});tom(480,{d:.8,p:.1,ate:1040,a:.1})},()=>{for(const[n,q]of[[88,0],[95,.13],[88,.34],[100,.47]])tom(nota(n),{t:q,d:.5,p:.2})}];
export const sfx={
 som(i){SONS[i]()},sino(f=1){for(const[n,p,d]of[[60,.42,2.6],[67,.20,2],[72,.26,2.2],[76,.14,1.6],[84,.10,1]])tom(nota(n),{d:d*f+.15,p:p*f*.7,a:.004});ruido({d:.05,p:.25*f,f:2600})},
 sinoM(f=1){for(const[n,p,d]of[[65,.36,3.2],[72,.22,2.8],[77,.26,2.4],[81,.16,2.2],[88,.10,1.6]]){tom(nota(n),{d:d*f+.2,p:p*f*.7,a:.006});tom(nota(n)*1.004,{d:d*f+.2,p:p*f*.7*.5,a:.006})}},tinta(){tom(300,{d:.14,p:.4,ate:880});ruido({t:.05,d:.18,p:.22,f:1400,ate:500,q:1.5})},onda(){ruido({d:1.3,p:.42,f:420,ate:2800,q:.7});ruido({t:.7,d:.9,p:.24,f:3400,ate:700,q:.6})},canto(i){tom(nota([60,64,67,72,76,79,84][i%7]),{d:.7,p:.3,a:.05,ate:nota([60,64,67,72,76,79,84][i%7])*1.03});marimba([72,76,79,84,88,91,96][i%7],0,.3)},acende(){[76,83,88,95].forEach((n,i)=>tom(nota(n),{t:i*.06,d:.7,p:.16}))},
 sinoL(f=1){for(const[n,p,d]of[[67,.34,3],[74,.2,2.6],[79,.26,2.4],[83,.14,2],[91,.10,1.4]])tom(nota(n),{d:d*f+.2,p:p*f*.7,a:.006})},raio(){ruido({d:.12,p:.6,f:4200,ate:700});tom(240,{t:.03,d:.8,p:.5,ate:44,tipo:'triangle'});ruido({t:.05,d:.9,p:.45,f:500,ate:80})},brisa(){ruido({d:.6,p:.16,f:600,ate:1500,q:1.8})},gelo(){for(const q of[0,.06]){ruido({t:q,d:.05,p:.28,f:4600,q:3});tom(1900+q*9000,{t:q,d:.2,p:.12,ate:2700})}},estrela(i){tom(nota([72,74,76,79,81,84,86,88,91,93][i%10]),{d:.5,p:.16,a:.02})},
 vez(){tom(880,{d:.08,p:.22});tom(1175,{t:.09,d:.12,p:.22})},ouvi(){tom(1175,{d:.07,p:.14,ate:980})},
 toque(){tom(620,{d:.09,p:.25,ate:900})},pop(){tom(300,{d:.12,p:.4,ate:1100});ruido({d:.06,p:.12,f:3000})},boing(){tom(220,{d:.32,p:.35,ate:420,tipo:'triangle'});tom(420,{t:.12,d:.3,p:.25,ate:240,tipo:'triangle'})},
 certo(){[72,76,79,84].forEach((n,i)=>marimba(n,i*.08,.34))},festa(){[72,76,79,84,79,84,88].forEach((n,i)=>marimba(n,i*.11,.34));ruido({t:.5,d:.7,p:.06,f:6000,q:.6})},
 trim(){for(const q of[0,.17]){tom(2640,{t:q,d:.34,p:.2});tom(3960,{t:q,d:.2,p:.09})}},corrente(){ruido({d:.03,p:.05,f:2400,q:2})},
 passo(){ruido({d:.05,p:.05,f:700,q:1.4})},pulo(){tom(260,{d:.12,p:.06,ate:420})},vento(){ruido({d:.42,p:.3,f:500,ate:2600,q:1.2})},
 toc(){tom(760,{d:.07,p:.6,ate:520,tipo:'triangle'});ruido({d:.03,p:.4,f:1800})},brilho(){[84,88,91,96].forEach((n,i)=>tom(nota(n),{t:i*.05,d:.35,p:.12}))},
 piu(){tom(1900,{d:.09,p:.3,ate:3100});tom(3000,{t:.1,d:.16,p:.3,ate:1700})},pingo(){ruido({d:.3,p:.13,f:900,ate:2900,q:.7});tom(520,{d:.14,p:.08,ate:1300})},buzina(){for(const f of[415,523])tom(f,{d:.2,p:.13,tipo:'square',a:.02})},splash(){ruido({d:.4,p:.3,f:900,ate:3200,q:.7});tom(500,{d:.2,p:.2,ate:1400})},
 porta(){tom(90,{d:.8,p:.4,ate:140,tipo:'triangle'});ruido({d:.7,p:.12,f:300,ate:900});[60,67,72,76,79,84].forEach((n,i)=>marimba(n,.4+i*.1,.3))},trovao(){tom(120,{d:.5,p:.35,ate:50,tipo:'triangle'});ruido({d:.6,p:.35,f:300,ate:90})},
 psiu(){ruido({d:.13,p:.16,f:5200,q:1.5});tom(1500,{t:.12,d:.2,p:.1,ate:2300});ruido({t:.14,d:.18,p:.06,f:3500})},flor(i){marimba([72,76,79,84][i],0,.5);tom(nota([72,76,79,84][i]-12),{d:.5,p:.12,tipo:'triangle'})},conta(i){marimba([72,76,79][i%3],0,.4)}};
// ---- música: melodia própria em dó maior, bem leve
const MEL=[72,0,76,0,79,76,0,74, 72,0,69,0,72,0,0,0, 74,0,77,0,81,79,0,77, 76,0,74,0,79,0,0,0, 72,0,76,0,79,84,0,81, 79,0,76,0,77,0,74,0, 76,72,0,74,71,0,74,0, 72,0,0,0,0,0,0,0],BX=[48,53,50,55,48,53,55,48];
function musica(){let i=0,T=ac.currentTime+.4;const P=.235;const t=()=>{if(ac.state=='running'){if(T<ac.currentTime)T=ac.currentTime+.05;while(T<ac.currentTime+.6){const d=T-ac.currentTime,c=i%128,n=MEL[i%64],b=BX[(i>>3)%8];if(n&&(c<64||i%3))marimba(n,d,.26,gm);if(i%8==0)tom(nota(b),{t:d,d:.9,p:.3,tipo:'triangle',onde:gm});if(i%8==4)tom(nota(b+7),{t:d,d:.6,p:.18,tipo:'triangle',onde:gm});if(i%4==2)for(const a of[16,19])tom(nota(b+a),{t:d,d:.22,p:.07,onde:gm});i++;T+=P*(i%2?1.12:.88)}}setTimeout(t,200)};t()}
