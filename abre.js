// Peças da tela de abertura: gaivota que bate asa, espuma do mar e a pálpebra do sapinho da placa
import {usa,ctx,cheio,forma,traco,elip} from './base.js';
const TG='#35506e';
// asa: a raiz fica em (0,0) e a ponta vai para a direita; cada lado é espelhado na hora de desenhar
const D={gvA(){forma('M-4,6 C14,-18 46,-30 84,-22 C104,-18 122,-8 132,4 C108,-4 92,0 76,6 C52,16 22,20 -2,16Z','#ffffff',{l:3.4,ct:TG,sombra:'M-4,10 C30,12 70,2 132,4 C108,-2 92,2 76,8 C52,18 22,22 -4,20Z',cs:'#c9dcee'});cheio('M100,-16 C114,-12 126,-4 132,4 C120,-1 110,-2 102,-1Z','#5b6d84')},
 gvC(){forma('M-34,6 C-22,-12 8,-16 30,-8 C40,-14 54,-8 54,2 C54,10 44,14 34,12 C14,24 -14,20 -34,6Z','#ffffff',{l:3.4,ct:TG,sombra:'M-34,6 C-8,18 20,14 54,2 C54,12 44,16 34,14 C14,26 -14,22 -34,6Z',cs:'#d3e2f0'});forma('M52,-2 L70,4 L52,8Z','#ffb02e',{l:2.6,ct:TG});cheio(elip(43,-1,2.8,3.4),'#22324a')},
 // faixa de espuma que some nas duas pontas
 espuma(c){const g=ctx(),n=40,cima=[],b=[];for(let i=0;i<=n;i++){const x=-500+1000*i/n;cima.push([x,-6+5*Math.sin(i*.9)+4*Math.sin(i*2.1+1)]);b.push([x,13+5*Math.sin(i*1.3+2)+3*Math.sin(i*2.7)])}
  const li=q=>q.map((p,i)=>(i?'L':'M')+p[0]+','+p[1]).join(' ');cheio(li(cima)+' '+li(b.reverse()).replace('M','L')+'Z','rgba(255,255,255,.95)');for(let i=0;i<34;i++){const x=-480+960*((i*.618)%1),y=-15-14*((i*.37)%1);cheio(elip(x,y,5+7*((i*.53)%1),2.2+2*((i*.71)%1)),'rgba(255,255,255,.75)')}
  const a=g.createLinearGradient(0,16,0,40);a.addColorStop(0,'rgba(120,95,50,.34)');a.addColorStop(1,'rgba(120,95,50,0)');g.globalCompositeOperation='destination-over';g.fillStyle=a;g.fillRect(-500,8,1000,32);g.globalCompositeOperation='destination-in';const f=g.createLinearGradient(-500,0,500,0);f.addColorStop(0,'rgba(0,0,0,0)');f.addColorStop(.12,'#000');f.addColorStop(.88,'#000');f.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=f;g.fillRect(-500,-45,1000,90);g.globalCompositeOperation='source-over'},
 palp(){cheio(elip(0,0,16,16.5),'#74e72c');traco('M-13,3 C-7,11 7,11 13,3',3.6,'#10220c')}};
export const TEXC=[['gvA',300,90,D.gvA],['gvC',160,70,D.gvC],['espuma',1000,90,D.espuma],['palp',40,40,D.palp]];
