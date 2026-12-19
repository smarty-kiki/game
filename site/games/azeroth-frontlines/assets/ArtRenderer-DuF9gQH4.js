import{W as G,h as O,i as j,C as H,M as Y,P as D,S as R,m as M,V as I,f as T,g as N,A as U,B as X,T as J,b as K}from"./three-CECh2Q5I.js";import{p as _,r as Q}from"./index-CW8fh3JW.js";const Z=`uniform vec2 pointer;
uniform float clock;
varying vec2 p;
void main(){
p=vec2(uv.x,1.-uv.y);
float breath=.5-.5*cos(clock*1.37);
vec2 tilt=pointer*vec2(.034,.026);
vec3 q=position;
q.xy*=1.+.012*breath;
q.xz=mat2(cos(tilt.x),-sin(tilt.x),sin(tilt.x),cos(tilt.x))*q.xz;
q.yz=mat2(cos(tilt.y),-sin(tilt.y),sin(tilt.y),cos(tilt.y))*q.yz;
float depth=1.-q.z*.42;
q.xy=q.xy*1.032+pointer*vec2(.006,.004)+vec2(0.,.0025*(breath-.5));
vec4 clip=projectionMatrix*modelViewMatrix*vec4(q,1.);
vec4 pivot=projectionMatrix*modelViewMatrix*vec4(0.,0.,0.,1.);
clip.xy+=pivot.xy*(depth-1.);
clip.w=depth;
gl_Position=clip;
}`,$=`uniform sampler2D paper;
uniform vec4 eyes;
uniform vec3 tint;
uniform vec2 magic, pointer;
uniform float clock, eyelid, living, eyeScale;
varying vec2 p;
vec3 eyeLight(vec3 rgb,vec2 c){
if(c.x<.01)return rgb;
vec2 d=(p-c)*vec2(43.,138.)*eyeScale;
if(dot(d,d)>1.44)return rgb;
float area=1.-smoothstep(.67,1.12,length(d));
float lid=eyelid*living;
float lash=1.-smoothstep(.04,.31,abs(d.y-.18+.22*d.x*d.x));
vec3 closed=mix(rgb*.42+vec3(.13,.061,.045),vec3(.023,.01,.012),lash);
vec2 glint=d-vec2(-.10,-.12);
float speck=exp(-dot(glint,glint)*23.);
float shine=(.78+.22*sin(clock*1.8))*(1.-lid)*area;
return mix(rgb,closed,lid*area)+shine*(tint*.081+vec3(.37)*speck);
}
void main(){
vec3 rgb=texture2D(paper,vec2(p.x,1.-p.y)).rgb;
float luma=dot(rgb,vec3(.2126,.7152,.0722));
float bright=smoothstep(.075,.64,luma);
vec2 v=(p-magic)*vec2(1.,1.45);
float pulse=.56+.44*sin(clock*1.92);
float core=exp(-dot(v,v)*108.);
float ray=exp(-dot(v*vec2(12.,65.),v*vec2(12.,65.)));
float face=1.-smoothstep(.08,.195,length((p-vec2(.513,.195))*vec2(.9,1.45)));
float axis=p.x+.42*p.y-.088*pointer.x+.037*pointer.y;
float band=axis+1.-3.45*fract(clock*.139);
float sheen=exp(-band*band*43.)*(1.-face)*bright;
vec3 light=tint*pulse*(core*(.046+.19*bright)+ray*.26);
light+=mix(tint,vec3(1.,.86,.65),.65)*sheen*.28;
rgb+=light*(1.-rgb);
rgb=eyeLight(eyeLight(rgb,eyes.xy),eyes.zw);
gl_FragColor=vec4(rgb,1.);
#include <colorspace_fragment>
}`;function ee(n){const l=c=>{const i=Math.max(0,1-Math.abs(c)/(c<0?.078:.138));return i*i*(3-2*i)},r=n%15.4;return Math.max(l(r-2.25),l(r-7.43),.86*l(r-7.77),l(r-11.97))}function ie(n,l){const r=n.classList.contains("masterwork"),c=n.querySelector(".art-window")??n,i=new G({alpha:!0,antialias:!1,powerPreference:"low-power"}),k=new O,z=new j(-.5,.5,.5,-.5,.01,10);z.position.z=2;const t={paper:{value:null},clock:{value:0},eyes:{value:new I},magic:{value:new M},tint:{value:new H},pointer:{value:new M},eyeScale:{value:1},eyelid:{value:0},living:{value:0}},v=new Y(new D(1,1),new R({vertexShader:Z,fragmentShader:$,uniforms:t,depthWrite:!1}));k.add(v);const s=i.domElement;s.className="epoch-canvas",s.setAttribute("aria-hidden","true"),c.append(s);const u=new AbortController;let h,x=2/3;const q=new M,L=new M;window.addEventListener("pointermove",e=>{q.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2)},{passive:!0,signal:u.signal});const S=()=>{const e=c.clientWidth,a=c.clientHeight;if(!e||!a)return;const d=Math.min(2,devicePixelRatio,2048/Math.max(e,a)),o=r?Math.min(1,e/a/x):Math.max(1,e/a/x);v.scale.set(o*x*a/e,o,1),v.position.y=r?0:(1-o)*.27,r&&v.scale.multiplyScalar(.958),i.getPixelRatio()!==d&&i.setPixelRatio(d),(s.width!==Math.floor(e*d)||s.height!==Math.floor(a*d))&&i.setSize(e,a,!1)},P=new ResizeObserver(S);P.observe(c),S();const g=new Float32Array(336);for(let e=0;e<g.length;e+=3)g[e]=Math.random()-.5,g[e+1]=Math.random()-.5,g[e+2]=e<252?.1+Math.random()*.12:.3+Math.random()*.12;const p=new T(new N,new R({uniforms:{clock:{value:0},pointer:{value:L},density:{value:i.getPixelRatio()},hue:{value:t.tint.value}},transparent:!0,depthWrite:!1,blending:U,vertexShader:`uniform float clock, density;
uniform vec2 pointer;
varying float opacity, nearLayer, seed;
void main(){
vec3 pos=position;
seed=fract(pos.z*523.);
nearLayer=step(.28,pos.z);
float phase=seed*6.283+clock*(.34+.22*seed);
pos.x+=sin(phase)*(.019+nearLayer*.036)+pointer.x*.09*pos.z;
pos.y=fract(pos.y+clock*(.009+pos.z*.079)+pointer.y*.08*pos.z)-.5;
float edge=1.-smoothstep(.40,.5,max(abs(pos.x),abs(pos.y)));
float quiet=smoothstep(.085,.25,length((pos.xy-vec2(0.,.29))*vec2(.86,1.)));
opacity=(.57+.37*sin(phase*3.1))*edge*(.2+.8*quiet);
gl_PointSize=density*mix(2.2+4.2*seed,14.+24.*seed,nearLayer);
gl_Position=projectionMatrix*modelViewMatrix*vec4(pos,1.);
}`,fragmentShader:`uniform vec3 hue;
varying float opacity, nearLayer, seed;
void main(){
vec2 d=gl_PointCoord-.5;
float r=length(d);
float disc=1.-smoothstep(.21,.5,r);
float fine=exp(-r*r*23.)+.16*exp(-abs(d.x*d.y)*180.)*disc;
float bokeh=(.085+.055*smoothstep(.24,.36,r))*disc;
gl_FragColor=vec4(mix(hue,vec3(1.,.81,.43),seed*.58),mix(fine,bokeh,nearLayer)*opacity);
#include <colorspace_fragment>
}`}));p.geometry.setAttribute("position",new X(g,3)),p.renderOrder=6,k.add(p);let f=0;function A(e){if(!n.isConnected||u.signal.aborted||!t.paper.value)return;const a=e*.001;L.lerp(q,.065),t.clock.value=p.material.uniforms.clock.value=a,t.pointer.value.copy(L),t.eyelid.value=t.living.value?ee(a):0,p.material.uniforms.density.value=i.getPixelRatio(),i.render(k,z),f=requestAnimationFrame(A)}const B=()=>{cancelAnimationFrame(f),!document.hidden&&t.paper.value&&(f=requestAnimationFrame(A))};document.addEventListener("visibilitychange",B,{signal:u.signal}),s.addEventListener("webglcontextlost",l,{signal:u.signal});function C(e){e?.dispose(),e?.image?.close?.()}async function E(e,a,d){h?.abort(),h=new AbortController;const{signal:o}=h;let m;try{const b=d??new Image;if(!d){const F=()=>b.removeAttribute("src");o.addEventListener("abort",F,{once:!0}),b.src=_(e,a);try{await b.decode()}finally{o.removeEventListener("abort",F)}if(o.aborted)return}if(m=await createImageBitmap(b,{imageOrientation:"flipY"}),o.aborted)return;const y=Q[e+(a==="ultimate"?2e3:a==="origin"?1e3:0)];t.eyes.value.fromArray(y),t.eyeScale.value=y[7]??(e===136?a==="ultimate"?1.9:1.58:1),t.magic.value.fromArray(y,4),t.tint.value.setHex(y[6]),t.living.value=y[0]&&(e!==144||a==="origin")?1:0,x=m.width/m.height;const w=new J(m);w.colorSpace=K,w.flipY=!1,w.needsUpdate=!0;const W=t.paper.value;t.paper.value=w,m=void 0,S(),cancelAnimationFrame(f),A(performance.now()),C(W),s.dataset.source=_(e,a),n.classList.add("painted-ready")}catch{o.aborted||l()}finally{m?.close()}}function V(){u.abort(),h?.abort(),cancelAnimationFrame(f),P.disconnect(),n.classList.remove("painted-ready"),s.remove(),C(t.paper.value),t.paper.value=null,v.geometry.dispose(),v.material.dispose(),p.material.dispose(),p.geometry.dispose(),i.dispose(),i.forceContextLoss()}return{load:E,dispose:V}}export{ie as createStage};
