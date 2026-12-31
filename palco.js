// Palco: anima a arte pronta. Cada peça é uma malha que dobra, então o desenho mexe sem ser refeito
const VS='attribute vec2 p,u;varying vec2 v;uniform vec2 r;uniform vec3 z;void main(){v=u;vec2 q=(p-z.yz)*z.x+z.yz;gl_Position=vec4(q.x/r.x*2.-1.,1.-q.y/r.y*2.,0.,1.);}';
const FS='precision mediump float;varying vec2 v;uniform sampler2D s;uniform vec4 c;uniform vec3 b;void main(){vec4 q=texture2D(s,v);float k=max(0.,1.-abs(v.x+v.y*.35-b.x)/b.y)*b.z;q.rgb+=vec3(k*q.a);gl_FragColor=q*vec4(c.rgb,1.)*c.a;if(c.a<0.){gl_FragColor=vec4(q.rgb*-c.a,0.);}}';
export class Palco{
 constructor(cv){this.cv=cv;const g=this.g=cv.getContext('webgl',{alpha:false,antialias:true,premultipliedAlpha:true});if(!g)throw Error('sem webgl');const sh=(t,s)=>{const x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);return x},P=g.createProgram();g.attachShader(P,sh(g.VERTEX_SHADER,VS));g.attachShader(P,sh(g.FRAGMENT_SHADER,FS));g.linkProgram(P);g.useProgram(P);this.U={r:g.getUniformLocation(P,'r'),c:g.getUniformLocation(P,'c'),b:g.getUniformLocation(P,'b'),z:g.getUniformLocation(P,'z')};this.zoom(1);
  this.bp=g.createBuffer();this.bu=g.createBuffer();this.bi=g.createBuffer();this.ap=g.getAttribLocation(P,'p');this.au=g.getAttribLocation(P,'u');g.enableVertexAttribArray(this.ap);g.enableVertexAttribArray(this.au);g.enable(g.BLEND);g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);this.T={};this.G={}}
 tex(n,img,q){const g=this.g,t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,img);for(const[k,v]of[[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE],[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_MAG_FILTER,g.LINEAR]])g.texParameteri(g.TEXTURE_2D,k,v);this.T[n]={t,q}}
 async carrega(dir,L){const J=await(await fetch(dir+'arte.json')).json();await Promise.all((L||Object.keys(J)).map(async n=>{const i=new Image();i.src=dir+n+'.webp';await i.decode();this.tex(n,i,J[n])}))}
 // aproxima a câmera de um ponto da tela
 zoom(k,x=0,y=0){this.z=[k,x,y];this.g.uniform3f(this.U.z,k,x,y)}
 // desenhos pequenos feitos aqui: luz, sombra, gota, folha
 pinta(n,w,h,f,s=0){const c=document.createElement('canvas'),x=c.getContext('2d');c.width=w*(s||1);c.height=h*(s||1);if(s){x.scale(s,s);x.translate(w/2,h/2)}f(x);this.tex(n,c,[-w/2,-h/2,w,h])}
 // desenho que muda a cada quadro (a noite, com os buracos de luz)
 muda(n,c){const g=this.g;g.bindTexture(g.TEXTURE_2D,this.T[n].t);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,c)}
 tam(W,H,D){this.W=W;this.H=H;this.D=D;this.cv.width=W*D;this.cv.height=H*D;this.g.viewport(0,0,W*D,H*D);this.g.uniform2f(this.U.r,W,H)}
 grade(nx,ny){const k=nx+'x'+ny;if(this.G[k])return this.G[k];const u=new Float32Array((nx+1)*(ny+1)*2),i=new Uint16Array(nx*ny*6);let a=0;for(let y=0;y<=ny;y++)for(let x=0;x<=nx;x++){u[a++]=x/nx;u[a++]=y/ny}a=0;for(let y=0;y<ny;y++)for(let x=0;x<nx;x++){const q=y*(nx+1)+x;i.set([q,q+1,q+nx+1,q+1,q+nx+2,q+nx+1],a);a+=6}const g=this.g,bu=g.createBuffer(),bi=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,bu);g.bufferData(g.ARRAY_BUFFER,u,g.STATIC_DRAW);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,bi);g.bufferData(g.ELEMENT_ARRAY_BUFFER,i,g.STATIC_DRAW);return this.G[k]={u,bu,bi,n:i.length,p:new Float32Array(u.length)}}
 // n: textura; f(x,y,o): do ponto da arte para o ponto da tela; luz: soma em vez de cobrir
 des(n,f,{nx=1,ny=1,a=1,luz=0,cor=[1,1,1],brilho}={}){const g=this.g,t=this.T[n],m=this.grade(nx,ny),[x,y,w,h]=t.q,o=[0,0];for(let i=0;i<m.u.length;i+=2){f(x+m.u[i]*w,y+m.u[i+1]*h,o);m.p[i]=o[0];m.p[i+1]=o[1]}
  g.bindTexture(g.TEXTURE_2D,t.t);g.bindBuffer(g.ARRAY_BUFFER,this.bp);g.bufferData(g.ARRAY_BUFFER,m.p,g.DYNAMIC_DRAW);g.vertexAttribPointer(this.ap,2,g.FLOAT,false,0,0);g.bindBuffer(g.ARRAY_BUFFER,m.bu);g.vertexAttribPointer(this.au,2,g.FLOAT,false,0,0);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,m.bi);g.blendFunc(g.ONE,g.ONE_MINUS_SRC_ALPHA);g.uniform4f(this.U.c,...cor,luz?-a:a);g.uniform3f(this.U.b,...(brilho||[-9,1,0]));g.drawElements(g.TRIANGLES,m.n,g.UNSIGNED_SHORT,0)}
 // figura solta: centro, tamanho, giro
 fig(n,X,Y,k,a=0,op={},ky=k){const c=Math.cos(a),s=Math.sin(a);this.des(n,(x,y,o)=>{x*=k;y*=ky;o[0]=X+x*c-y*s;o[1]=Y+x*s+y*c},op)}
 corte(y){const g=this.g;if(y==null)g.disable(g.SCISSOR_TEST);else{g.enable(g.SCISSOR_TEST);const[k,,cy]=this.z,h=Math.max(0,Math.min(this.H,(y-cy)*k+cy));g.scissor(0,(this.H-h)*this.D,this.W*this.D,h*this.D)}}
}
