// A bicicleta azul do mapa: o Noah pedala de verdade e o Teco vai na garupa. Medidas na escala do Noah, com o chão em y=0
import {ctx,em,traco,cheio,forma,pincel,elip} from './base.js';
const TT='#2b2038',AZ='#2f86ee',AE='#1b56b4',AL='#8cc6ff',PI=Math.PI,S=Math.sin,C=Math.cos;
const cano=(d,l=15)=>{traco(d,l+9,TT);traco(d,l,AE);em(-1.5,-2.4,0,()=>traco(d,l*.66,AZ))},brilho=(d,l=4)=>traco(d,l,AL);
export const RODA=[[-158,-86],[158,-86]],PEDAL=[-8,-92],BANCO=[-34,-206],GUIDAO=[138,-320];
export const TEXB=[
['bi_quadro',560,420,()=>em(0,200,0,()=>{ // quadro, garupa, selim e guidão
 traco('M-158,-86 L-196,-182 M-158,-86 L-128,-182',13,TT);traco('M-158,-86 L-196,-182 M-158,-86 L-128,-182',6,'#c9d4e6');
 cano('M-158,-86 L-8,-92 L-30,-196 L-158,-86');cano('M-30,-190 L104,-212 L-8,-92');cano('M158,-86 C140,-130 118,-170 100,-226 L88,-268');brilho('M-22,-184 L98,-205');brilho('M-150,-92 L-20,-96');brilho('M146,-108 C130,-140 118,-168 104,-212');
 traco('M88,-262 C84,-296 80,-318 108,-322 L150,-318',20,TT);traco('M88,-262 C84,-296 80,-318 108,-322 L150,-318',11,'#dfe7f2');traco('M122,-321 L154,-317',19,TT);traco('M124,-321 L152,-317',11,'#ef4b44');
 forma('M-224,-196 L-84,-196 C-78,-196 -78,-182 -84,-182 L-224,-182 C-232,-182 -232,-196 -224,-196Z','#c9d4e6',{l:5,ct:TT});forma('M-216,-212 C-190,-222 -118,-222 -94,-212 C-88,-204 -92,-196 -98,-196 L-212,-196 C-222,-196 -222,-206 -216,-212Z','#ef4b44',{l:5,ct:TT,luz:'M-204,-212 C-180,-217 -130,-217 -108,-212 L-110,-208 L-202,-208Z',cl:'#ff9a8c'});
 traco('M-28,-190 L-34,-214',16,TT);traco('M-28,-190 L-34,-214',7,'#c9d4e6');forma('M-76,-226 C-80,-240 -48,-238 -28,-234 C-10,-232 8,-230 10,-222 C8,-212 -22,-212 -42,-208 C-64,-206 -74,-214 -76,-226Z','#4a3448',{l:5,ct:TT,luz:'M-66,-228 C-52,-233 -26,-228 -6,-224 L-42,-222Z',cl:'#8a6a80'});
 forma(elip(150,-206,17,19),'#ffe27a',{l:5,ct:TT});forma('M126,-222 L146,-226 L150,-186 L128,-190Z','#c9d4e6',{l:4.5,ct:TT});
 // corrente e para-lamas
 traco('M-158,-106 L-8,-119 M-158,-74 L-8,-65',7,TT);ctx().setLineDash([5,5]);traco('M-158,-106 L-8,-119 M-158,-74 L-8,-65',3.4,'#b9c6da');ctx().setLineDash([]);
 for(const x of[-158,158]){traco(`M${x-96},-96 A97 97 0 0 1 ${x+60},-162`,15,TT);traco(`M${x-96},-96 A97 97 0 0 1 ${x+60},-162`,7,AZ);traco(`M${x-82},-142 A97 97 0 0 1 ${x-10},-182`,2.6,'#d3e8ff')}
 traco(elip(-8,-92,25,25),13,TT);traco(elip(-8,-92,25,25),6,'#ffcf3f')})],
['bi_roda',190,190,()=>{traco(elip(0,0,78,78),21,TT);traco(elip(0,0,78,78),11,'#574a62');traco(elip(0,0,69,69),5,'#dfe7f2');for(let i=0;i<8;i++)em(0,0,i*PI/4,()=>traco('M0,-10 L0,-66',2.6,'#b9c6da'));forma(elip(0,0,12,12),AZ,{l:5,ct:TT});forma(elip(0,-44,9,9),'#ffcf3f',{l:3,ct:TT})}],
['bi_ped',34,110,()=>{traco('M0,0 L0,42',13,TT);traco('M0,0 L0,42',6,'#dfe7f2');forma('M-15,37 L15,37 L15,48 L-15,48Z','#ef4b44',{l:4,ct:TT})}],
['bi_coxa',90,150,()=>em(0,-55,0,()=>{forma('M-31,-14 C-10,-30 26,-26 33,-6 C36,30 31,68 25,92 C8,100 -14,100 -27,92 C-33,60 -37,20 -31,-14Z','#2c55a4',{l:5,ct:TT,sombra:'M10,-30 C18,20 14,60 4,104 L50,104 L50,-30Z',cs:'#1d3c7c'});traco('M-26,82 C-10,90 10,90 25,82',4,'#1d3c7c')})],
['bi_canela',120,190,()=>em(-14,-75,0,()=>{forma('M-19,-10 C-8,-18 12,-18 19,-8 C23,24 17,62 14,92 L-13,92 C-19,60 -25,24 -19,-10Z','#f6bd8e',{l:5,ct:TT,sombra:'M5,-20 C10,30 6,70 2,100 L30,100 L30,-20Z',cs:'#dd9666'});forma('M-16,80 L17,80 L17,104 L-16,104Z','#fff',{l:4.5,ct:TT});forma('M-21,98 C-6,92 12,94 20,98 C34,108 60,108 64,126 C64,136 58,140 48,140 L-18,140 C-28,136 -28,112 -21,98Z','#e23a3a',{l:5,ct:TT});forma('M-23,132 C10,128 40,130 65,128 C68,140 60,147 48,147 L-14,147 C-24,147 -26,140 -23,132Z','#fff',{l:4.5,ct:TT});traco('M18,104 L26,116 M28,108 L36,119',4.5,'#fff')})],
['bi_manga',90,130,()=>em(0,-36,0,()=>{forma('M-25,-8 C-22,-30 20,-32 26,-8 C28,20 24,48 21,72 L-20,72 C-24,46 -28,18 -25,-8Z','#1f9a8c',{l:5,ct:TT,sombra:'M6,-40 C14,10 10,50 4,84 L40,84 L40,-40Z',cs:'#137064',luz:'M-16,-10 C-14,-22 -2,-24 4,-20 C-6,-8 -8,20 -8,44 L-15,44Z',cl:'#4cc8b4'});forma('M-23,58 L23,58 L23,76 L-22,76Z','#f2b13c',{l:4.5,ct:TT})})],
['bi_mao',110,130,()=>em(0,-36,0,()=>{forma('M-15,-10 C-10,-18 12,-18 16,-8 C17,16 15,36 14,54 L-13,54 C-16,34 -17,12 -15,-10Z','#f6bd8e',{l:5,ct:TT,sombra:'M5,-20 L4,60 L30,60 L30,-20Z',cs:'#dd9666'});forma('M-18,26 L18,26 L17,40 L-17,40Z','#2f6fd0',{l:4,ct:TT});forma('M-21,52 C-12,42 14,42 22,52 C28,66 24,82 8,84 C-12,86 -26,74 -21,52Z','#f6bd8e',{l:5,ct:TT,sombra:'M8,40 C14,60 10,76 0,90 L40,90 L40,40Z',cs:'#dd9666'});traco('M-10,70 L-8,82 M1,70 L2,83 M12,68 L13,80',3.2,'#a8623c')})]];
// ângulo do quadril e do joelho para o pé chegar no pedal
export function perna(q,p,a=80,b=122){let dx=p[0]-q[0],dy=p[1]-q[1],d=Math.min(Math.hypot(dx,dy),(a+b)*.995),t=Math.atan2(dy,dx),h=Math.acos(Math.max(-1,Math.min(1,(a*a+d*d-b*b)/(2*a*d)))),c=t-h,j=[q[0]+a*C(c),q[1]+a*S(c)];return{c:c-PI/2,j,k:Math.atan2(p[1]-j[1],p[0]-j[0])-PI/2}}
// ombro e cotovelo para a mão segurar a manopla; o cotovelo dobra para trás
export function braco(q,p,a=68,b=66){const dx=p[0]-q[0],dy=p[1]-q[1],d=Math.min(Math.hypot(dx,dy),(a+b)*.99),T=Math.atan2(dy,dx),h=Math.acos(Math.max(-1,Math.min(1,(a*a+d*d-b*b)/(2*a*d)))),c=T+h,j=[q[0]+a*C(c),q[1]+a*S(c)];return{c:c-PI/2,j,k:Math.atan2(p[1]-j[1],p[0]-j[0])-PI/2}}
