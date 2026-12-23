/* Liquid glass, ray-marched. Ten balls that melt into each other, plus a water level.
   World units: screen height = 1, origin in the middle, y up. The camera is flat, so DOM and glass line up exactly. */
(()=>{const VS='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const FS=`precision highp float;
uniform vec4 b[10],tr;uniform vec2 res,lp;uniform float k,rm,lvl,ice,T,sh,px,on;uniform vec3 g,ink,ab,gl;uniform sampler2D tx;
float smin(float a,float c,float q){float h=max(q-abs(a-c),0.)/q;return min(a,c)-h*h*q*.25;}
float wv(vec2 p){return sin(p.x*7.+T*1.7)*.007+sin(p.x*13.-T*2.3+p.y*9.)*.004+sin(p.x*3.1-T*.9)*.008;}
float balls(vec3 p){float d=1e2;for(int i=0;i<10;i++){float r=b[i].w;if(r>.001)d=smin(d,length(p-b[i].xyz)-r,min(k,r*1.6));}return d;}
float map(vec3 p){float d=balls(p);if(lvl>-.6){float w=p.y-lvl-wv(p.xz);d=smin(d,-smin(-w,.2-abs(p.z),.07),.09);}return d;}
float flat2(vec2 p){float d=1e2;for(int i=0;i<10;i++){float r=b[i].w;if(r>.001)d=smin(d,length(p-b[i].xy)-r,min(k,r*1.6));}return d;}
vec3 h3(vec3 p){p=vec3(dot(p,vec3(127.1,311.7,74.7)),dot(p,vec3(269.5,183.3,246.1)),dot(p,vec3(113.5,271.9,124.6)));return fract(sin(p)*43758.5453);}
float bx(vec2 q,vec2 s,float e){vec2 a=smoothstep(s+e,s-e,abs(q));return a.x*a.y;}
vec3 env(vec3 d){vec3 c=mix(gl*.22,mix(g,vec3(1.),.45),smoothstep(-.55,.75,d.y));vec2 q=d.xy/(abs(d.z)+.3);
 c+=1.9*bx(q-vec2(-.72,.95)-lp*.3,vec2(.5,.34),.05);c+=.9*bx(q-vec2(1.5,.15)-lp*.2,vec2(.1,1.1),.07);c+=.35*bx(q-vec2(.1,-1.5),vec2(1.2,.18),.2);return c;}
float txt(vec2 p){vec2 u=(p-tr.xy)/tr.zw;u.y=-u.y;if(on<.01||u.x<0.||u.y<0.||u.x>1.||u.y>1.)return 0.;return texture2D(tx,u).a*on;}
void main(){vec2 uv=(gl_FragCoord.xy-.5*res)/res.y;float f=flat2(uv);bool wet=lvl>-.6&&uv.y<lvl+.12;
 float s=0.;if(sh>0.){float q=flat2(uv+vec2(-.012,.055));s=sh*(1.-smoothstep(-.07,.075,q));}
 vec4 bk=vec4(mix(ink,gl,.45)*s*.34,s*.34);
 if(f>.004&&!wet){gl_FragColor=bk;return;}
 float z=.5,d=0.,m=1e2;vec3 p;bool hit=false;for(int i=0;i<44;i++){p=vec3(uv,z);d=map(p);if(d<m)m=d;if(d<.0006){hit=true;break;}z-=d*.92;if(z<-.32)break;}
 float al=hit?1.:1.-smoothstep(0.,px*1.6,m);if(al<=0.){gl_FragColor=bk;return;}
 vec2 e=vec2(.0012,-.0012);vec3 n=normalize(e.xyy*map(p+e.xyy)+e.yyx*map(p+e.yyx)+e.yxy*map(p+e.yxy)+e.xxx*map(p+e.xxx));if(n.z<0.)n.z=0.,n=normalize(n);
 float crk=0.,w=0.;if(lvl>-.6)w=smoothstep(.03,-.03,uv.y-lvl)*smoothstep(-.01,.05,f);
 if(w>0.)n=normalize(n+w*vec3(sin(uv.x*17.+uv.y*11.+T*1.1)+sin(uv.x*7.-uv.y*19.-T*.8),cos(uv.y*23.+uv.x*9.+T*.9),0.)*.035);
 if(ice>.01){vec3 q=p*8.5,ip=floor(q),fp=fract(q),id=vec3(0.);float a=9.,c=9.;for(int x=-1;x<2;x++)for(int y=-1;y<2;y++)for(int zz=-1;zz<2;zz++){vec3 o=vec3(float(x),float(y),float(zz)),h=h3(ip+o),r=o+h-fp;float l=dot(r,r);if(l<a){c=a;a=l;id=h;}else if(l<c)c=l;}
  crk=(1.-smoothstep(.0,.03,sqrt(c)-sqrt(a)))*ice;n=normalize(n+(id-.5)*vec3(1.,1.,.4)*.85*ice);}
 float nv=clamp(n.z,0.,1.),th=mix(clamp((p.z+.02)*2.,0.,.6),.16,w);
 float o2=1.-nv;vec2 of=-n.xy*(th*.2+o2*o2*rm*.4+.004);float t1=txt(uv+of*.975),t2=txt(uv+of),t3=txt(uv+of*1.03);
 vec3 base=mix(g,vec3(1.),.12*(1.-nv)),R=mix(base,ink,vec3(t1,t2,t3));float lum=dot(g,vec3(.3,.6,.1));
 vec3 c=R*exp(-ab*mix(.2*clamp(p.z/rm,0.,1.)+.03,.14,w)*(1.-.35*ice));
 float up=dot(n.xy,normalize(vec2(.45,-.9)));c+=gl*(pow(max(up,0.),2.)*(1.-nv)*1.05+(1.-lum)*(.3+.35*(1.-nv)))*(1.-w*.6);
 c=mix(c,c*.72+gl*.1,smoothstep(.55,.95,1.-nv)*.6);
 float F=.05+.8*pow(1.-nv,3.2);vec3 v=normalize(vec3(uv*.5,-1.));c=mix(c,env(reflect(v,n)),F*(1.-w*.4));vec3 r=reflect(v,n);vec2 q=r.xy/(abs(r.z)+.3);c+=.55*bx(q-vec2(-.72,.95)-lp*.3,vec2(.5,.34),.05)*(1.-ice*.4);c+=.22*bx(q-vec2(1.5,.15)-lp*.2,vec2(.1,1.1),.07);
 c=mix(c,vec3(.93,.97,1.),ice*(.3+.35*(1.-nv)));c+=crk*.2;
 c=clamp(c,0.,1.);gl_FragColor=vec4(c*al,al)+bk*(1.-al);}`;
window.OBLiquid=cv=>{const gl=cv.getContext('webgl',{alpha:true,antialias:false,powerPreference:'high-performance'});if(!gl)return null;
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));return o};
let U,q=1;const init=()=>{const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,VS));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(p);gl.useProgram(p);
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const a=gl.getAttribLocation(p,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
 U=new Proxy({},{get:(o,n)=>n in o?o[n]:o[n]=gl.getUniformLocation(p,n)});gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());for(const[a,b]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,a,b)};init();
const L={lost:false,get q(){return q},set q(v){q=v;L.size()},size(){const d=Math.min(devicePixelRatio||1,1.75)*q;const W=Math.round(innerWidth*d),H=Math.round(cv.clientHeight*d);if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H}},
 text(c){gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c)},
 /* only the pixels around the liquid are drawn */
 draw(s){if(L.lost)return;const W=cv.width,H=cv.height,as=W/H;gl.disable(gl.SCISSOR_TEST);gl.viewport(0,0,W,H);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);
 let x0=9,x1=-9,y0=9,y1=-9;for(let i=0;i<40;i+=4){const r=s.b[i+3];if(r<=.001)continue;const m=r+(s.sh?.17:.06);x0=Math.min(x0,s.b[i]-m);x1=Math.max(x1,s.b[i]+m);y0=Math.min(y0,s.b[i+1]-m-(s.sh?.06:0));y1=Math.max(y1,s.b[i+1]+m)}
 if(s.lvl>-.6){x0=-as;x1=as;y0=-.5;y1=Math.max(y1,s.lvl+.13)}if(x1<x0)return;const X0=Math.max(0,Math.floor(x0*H+W/2)),X1=Math.min(W,Math.ceil(x1*H+W/2)),Y0=Math.max(0,Math.floor((y0+.5)*H)),Y1=Math.min(H,Math.ceil((y1+.5)*H));if(X1<=X0||Y1<=Y0)return;
 gl.enable(gl.SCISSOR_TEST);gl.scissor(X0,Y0,X1-X0,Y1-Y0);gl.uniform4fv(U.b,s.b);gl.uniform4fv(U.tr,s.tr);gl.uniform2f(U.res,W,H);gl.uniform2fv(U.lp,s.lp);for(const n of['k','rm','lvl','ice','T','sh','on'])gl.uniform1f(U[n],s[n]);gl.uniform1f(U.px,1/H);for(const n of['g','ink','ab','gl'])gl.uniform3fv(U[n],s[n]);gl.drawArrays(gl.TRIANGLES,0,3)}};
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();L.lost=true});cv.addEventListener('webglcontextrestored',()=>{init();L.lost=false;L.restored&&L.restored()});return L}})();
