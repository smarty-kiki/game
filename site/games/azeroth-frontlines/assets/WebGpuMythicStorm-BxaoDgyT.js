var Z=Object.defineProperty;var D=(c,r,u)=>r in c?Z(c,r,{enumerable:!0,configurable:!0,writable:!0,value:u}):c[r]=u;var Y=(c,r,u)=>D(c,typeof r!="symbol"?r+"":r,u);const X=(c,r)=>`
struct Scene {
  pv: mat4x4f, right: vec4f, up: vec4f,
  path: vec4f, frame: vec4f, burst: vec4f,
  cylinders: array<vec4f,32>,
}
struct Grain { p: vec3f, axes: u32, v: vec3f, style: u32 }
@group(0) @binding(0) var<uniform> s: Scene;
@group(0) @binding(1) var<storage,read_write> state: array<Grain>;
@group(0) @binding(2) var<storage,read> sprites: array<Grain>;

fn rand(k:u32)->f32 {
  var a = (k ^ (k>>16u))*0x7feb352du;
  a = (a ^ (a>>15u))*0x846ca68bu;
  return f32(a ^ (a>>16u)) * 2.3283064e-10;
}
fn ring(a:f32)->vec2f { return vec2f(cos(a),sin(a)); }
fn xyz(q:vec2f,y:f32)->vec3f { return vec3f(q.x,y,q.y); }
// Curl of a periodic vector potential. No texture samples or CPU noise field.
fn curl(p:vec3f)->vec3f {
  return sin(p.yzx*2.1) - cos(p.zxy*2.1);
}
@compute @workgroup_size(256)
fn solve(@builtin(global_invocation_id) gid:vec3u) {
  let i = gid.x;
  if(i>=50000u){return;}
  let id = u32(s.frame.z);
  let dt = s.frame.y;
  let t = s.frame.x;
  let src = s.path.xy;
  let dst = s.path.zw;
  let span = dst-src;
  let axis = select(vec2f(0.,-1.), span / max(length(span),0.001),length(span)>0.01);
  let side = vec2f(-axis.y,axis.x);
  let key = i + u32(s.burst.x)*50001u;
  let u = rand(key);
  let a = rand(key+78341u);
  let b = rand(key+145307u);
  let phase = select(-1.,1.,(i&1u)!=0u);
  var g = state[i];
  var p = g.p.xyz;
  var v = g.v.xyz;
  // Phase the handoff across 80 ms. Each particle changes ownership exactly once.
  let delay = select(0.,rand(i)*.08,s.burst.y>1.5);
  let born = s.burst.y>0. && t>delay && t-dt<=delay+.000001;
  if(born) {
    let radial = ring(a*6.283185);
    let tangent = vec2f(-radial.y,radial.x);
    if(id<=2u){
      let lane = select(sign(src.x),phase,id==2u);
      let edge = select(-1.,1.,(i&2u)!=0u);
      let start = vec2f(lane*${r}+edge*1.48,sign(src.y)*.82);
      let away = vec2f(edge*abs(radial.x),radial.y*.61);
      let power = select(.77,1.,id==2u);
      p=xyz(start+radial*.18*b,.08+.18*a);
      v=xyz((away+radial*.41)*power*(.45+3.55*b),power*(1.05+4.6*a));
      if(u<.33){
        let front=select(1.,.73,b>.56);
        p=xyz(start+away*(.075+.17*b),.08+.14*a);
        v=xyz(away*front*power*(4.45+.41*b),.28+.36*b);
      }else if(u>.81){
        v=xyz(away*(.62+2.*b),.64+1.33*a);
      }
    }else if(id==151u){
      // Counterposed plumes wound around the impact point.
      let spiral = ring(phase*1.5708 + 8.2*u + .55*a);
      let height = .12 + u*3.1;
      p = xyz(dst + spiral*(.22 + 1.85*u + .4*b),height);
      v = xyz(vec2f(-spiral.y,spiral.x)*(3.4+2.1*a),1.8+2.8*b);
    }else if(id==251u){
      // A hot expanding wall and a narrower returning current share one dispatch.
      let route = max(4.,length(span));
      let k = select(.02+.41*u,.73+.27*u,phase<0.);
      let arc = side*(a-.5)*(1.1+4.2*k);
      p = xyz(src + axis*k*route + arc,2.6-1.87*k + .55*b);
      v = xyz(phase*(axis*route+arc)*(.79+.51*b),-.86*phase);
    }else if(id==244u){
      let angle = u*14. + phase*1.57 + b*1.35;
      let r = ring(angle);
      p = xyz(dst + r*(0.24 + 3.1*u + .85*a), .45 + 5.4*u + .7*b);
      v = xyz(vec2f(-r.y,r.x)*5.3 - r*1.35,-1.1-3.*a);
    }else if(id==136u){
      let roll = ring(13.*u+b*1.1)*phase*(.08+.38*a);
      p = xyz(src + span*u*.82 + side*roll.x,1.26+roll.y);
      v = xyz(axis*(5.5+6.*a)+side*(b-.5),b-.4);
    }else if(id==144u){
      p = xyz(dst + radial*(.18+.65*b),.08+.38*u);
      v = xyz(radial*(2.+6.7*sqrt(u)) + tangent*(b-.5),.4+2.8*b);
    }else{
      let angle = (u-.5)*3.75;
      let blade = ring(angle)*(1.85+.44*a);
      let start = mix(src,dst,.54);
      p = xyz(start + side*phase*(blade.x-.84)+axis*blade.y,.55+.86*b);
      v = xyz(side*phase*(.8+2.*a-3.1*blade.y)+axis*(blade.x*3.1-1.4),1.+4.*b);
    }
  }
  let d = p.xz-dst;
  if(id<=2u){
    if(u>.81){
      v+=(vec3f(1.55,.24,0.)-v+curl(p+vec3f(.45*t))*.82)*dt;
    }else if(u<.33){
      v+=xyz(-v.xz*.84,-1.65)*dt;
    }else{
      v+=xyz(vec2f(.38,0.)-v.xz*.32,-9.81)*dt;
    }
  }else if(id==151u){
    let lift = clamp(t*.68 + u*.46,0.,1.);
    let feather = floor(8.*u)*.125;
    let wing = vec2f(phase*(.28+3.3*feather+1.15*b), (a-.5)*.88+1.35*b);
    let vane = ring(phase*1.5708 + u*8.2 + 3.15*t + .55*a);
    let center = dst + mix(vane*(.37+1.68*u),wing,smoothstep(.18,.87,lift));
    let height = .34 + lift*(2.25 + 2.15*sin(feather*2.49) + 1.53*b) + .42*(a-.5);
    v += (xyz(center-p.xz,height-p.y)*22. - v*5.1 + curl(p)*1.35)*dt;
  }else if(id==251u){
    let k = clamp(dot(p.xz-src,axis)/max(4.,length(span)),0.,1.);
    let channel = src + axis*max(4.,length(span))*k + side*(a-.5)*(.6+k*4.8);
    let center = xyz(channel, .52+(1.-k)*2.15+.33*sin(6.*t+u*7.));
    v += ((center-p)*8. + curl(p)*1.95 - v*.74)*dt;
  }else if(id==244u){
    let wind = vec2f(-d.y,d.x)*3.2 -d*(3.2+u*1.5);
    v += xyz(wind-v.xz*1.15,-7.5)*dt;
  }else if(id==136u){
    let w = ring(t*5.8+u*11.+b*.8)*phase;
    let along = (u-.5)*5.8 + (b-.5)*1.1;
    let center = xyz(dst+side*w.x*(.6+a*1.05)+axis*along,1.55+w.y*(.75+.55*b));
    let flow = curl(p+vec3f(.5*t,-t,.6*t));
    v += ((center-p)*17.+flow*6.2-v*3.55)*dt;
  }else if(id==144u){
    v += xyz(-v.xz*.34,-8.5)*dt;
  }else{
    v += xyz(vec2f(-d.y,d.x)*phase*1.4-v.xz*1.35,-10.)*dt;
  }
  let old = p;
  p += v*dt;
  var impact = select(unpack4x8unorm(g.style).y,0.,born)*max(0.,1.-dt*4.6);
  let river = abs(p.z) <= ${c};
  let offset = abs(p.x)-${r};

  if(river && p.y < .48 && abs(abs(offset)-1.2)<.46){
    let rail = sign(p.x)*(${r}+sign(offset)*1.2);
    let face = select(-1.,1.,old.x>rail);
    if((p.x-rail)*face < .045 && v.x*face < 0.){
      p.x=rail+.045*face;
      v.x *= -.69;
      v.y=max(v.y,1.+a);
      impact=1.;
    }
  }
  let floorY = select(.06,select(0.,.18,abs(abs(p.x)-${r})<=1.2),river);
  if(p.y<=floorY && v.y<0.){
    p.y=floorY;
    let bounce = select(select(.36,.58,id==145u),.24,river&&floorY==0.&&id!=145u);
    v=xyz(v.xz*select(.99,.91,id==244u),-v.y*bounce);
    impact=max(impact,min(1.,v.y*.45));
  }
  for(var n=0u; n<u32(s.frame.w); n++){
    let c = s.cylinders[n];
    let r = c.z;
    let rel = p.xz - c.xy;
    if(p.y>c.w || dot(rel,rel)>r*r){continue;}
    if(old.y>=c.w && v.y<0.){
      p.y=c.w;
      v.y *= -.58;
    }else{
      let len = length(rel);
      let normal = select(axis,rel/max(.0001,len),len>.0001);
      let into = min(dot(v.xz,normal),0.);
      let along = vec2f(-normal.y,normal.x);
      let slip = select(0.,phase*(-into)*.62,id==136u);
      let elasticity = select(.6,.14,id==136u);
      p = xyz(c.xy+normal*(r+.003),p.y);
      v = xyz(v.xz-normal*(1.+elasticity)*into+along*slip,
              max(v.y,select(.24,1.6+b*3.,id==144u)-.14*into));
    }
    impact=1.;
  }
  // Two camera-plane axes calculated once per grain, not once per corner.
  // Preserve position and velocity at full precision across frames.
  let view = vec2f(dot(v,s.right.xyz),dot(v,s.up.xyz));
  let speed = length(view);
  let axis2 = select(vec2f(0.,1.),view/max(.001,speed),speed>.001);
  var size = (.008+.027*b*b+.010*impact)*select(1.,.82,id==136u);
  var alpha=.10+.53*b*b*b+.28*impact;
  if(id==151u || id==251u){ alpha*=.73; size*=.84; }
  if(id<=2u){
    let mist=u>.81;
    size*=select(.82,2.65,mist);
    alpha*=select(select(.74,.95,id==2u),.085,mist)*(1.-smoothstep(.4,1.86,t));
  }
  let major = axis2*size*(1.+min(speed*.15,2.));
  let minor = vec2f(-axis2.y,axis2.x)*size;
  let axes = pack4x8snorm(vec4f(major*7.,minor*21.));
  let style = pack4x8unorm(vec4f(smoothstep(.52,1.,b),impact,alpha,u));
  state[i]=Grain(p,axes,v,style);
}

struct Pixel {
  @builtin(position) clip:vec4f,
  @location(0) uv:vec2f,
  @location(1) @interpolate(flat) tint:vec4f,
}
@vertex fn vert(@builtin(instance_index) i:u32,@builtin(vertex_index) j:u32)->Pixel {
  let q = sprites[i];
  let info = unpack4x8unorm(q.style);
  let axes = unpack4x8snorm(q.axes);
  let hero = u32(s.frame.z);
  let uv = vec2f(f32(j&1u),f32(j>>1u))*2.-1.;
  let d = axes.xy*(uv.x/7.) + axes.zw*(uv.y/21.);
  var clip = s.pv*vec4f(q.p+s.right.xyz*d.x+s.up.xyz*d.y,1.);
  clip.z=(clip.z+clip.w)*.5;
  var cold=vec3f(.09,.53,1.);
  var hot=vec3f(.76,1.,1.);
  if(hero<=2u){
    cold=select(vec3f(.13,.76,.98),vec3f(.54,.66,1.),s.burst.w==2.);
    if(s.burst.w==1.){cold=vec3f(.99,.21,.016);hot=vec3f(1.,.8,.24);}
    if(hero==2u && info.w<.33){cold=vec3f(1.,.47,.02);hot=vec3f(1.,.95,.51);}
  }else if(hero==151u){
    cold=vec3f(.96,.046,.012);
    hot=vec3f(1.,.81,.13);
  }else if(hero==251u){
    let home = (i&1u)==0u;
    cold=select(vec3f(1.,.14,.028),vec3f(.025,.67,.33),home);
    hot=select(vec3f(1.,.85,.25),vec3f(.42,1.,.72),home);
  }else if(hero==136u){
    cold=vec3f(.25,.015,.55);
    hot=vec3f(1.,.12,.38);
  }else if(hero==144u){
    cold=vec3f(.035,.16,.76);
    hot=vec3f(.32,.92,1.);
  }else if(hero==145u){
    cold=vec3f(.09,.85,.04);
    hot=vec3f(1.,.8,.074);
  }
  let color=mix(cold,hot,info.x);
  let alpha=info.z*s.burst.z;
  return Pixel(clip,uv,vec4f(mix(color,vec3f(1.),.44*info.y),alpha));
}
@fragment fn frag(p:Pixel)->@location(0) vec4f {
  let a=abs(p.uv);
  var radius=dot(a,a);
  if(s.frame.z==244.){radius=max(a.y,dot(a,vec2f(.866,.5)));}
  if(s.frame.z==144.){radius=a.x+.82*a.y;}
  let core=saturate(1.11-1.24*radius);
  let alpha=p.tint.w*core;
  return vec4f(min(vec3f(1.),p.tint.xyz+vec3f(.16)*core*core)*alpha,alpha);
}
`;class ee{constructor(){Y(this,"slow",0)}sample(r){return this.slow=r>19?this.slow+1:0,this.slow>=10}}async function ae(c,r,u,k,A,$,N,x,_,G){const i=document.createElement("canvas"),h=i.getContext("webgpu");if(!h)throw new Error("WebGPU canvas unavailable");const s=await r.requestDevice();let y=!1,M,S;function m(){y||(y=!0,x.removeEventListener("abort",m),s.removeEventListener("uncapturederror",g),i.remove(),h?.unconfigure(),S?.destroy(),M?.destroy(),s.destroy())}function g(){y||(m(),_())}x.addEventListener("abort",m,{once:!0}),s.lost.then(g),s.addEventListener("uncapturederror",g);try{let P=function(l,a){return s.createBindGroup({layout:l,entries:[{binding:0,resource:{buffer:L}},{binding:a,resource:{buffer:H}}]})},U=function(l){const a=e[26]-e[24],o=e[27]-e[25],t=l.x-e[24],n=l.z-e[25],f=Math.min(1,Math.max(0,(t*a+n*o)/(a*a+o*o+1e-4)));return(t-f*a)**2+(n-f*o)**2},I=function(){Q.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse).toArray(e,0);const l=k.matrixWorld.elements;for(let t=0;t<3;t++)e[16+t]=l[t],e[20+t]=l[4+t];b.length=0;for(const t of A.units)t.hp>0&&b.push(t);let a=0;function o(t,n,f){const d=36+4*a++;e[d]=t.x,e[d+1]=t.z,e[d+2]=n,e[d+3]=f}for(const t of A.towers)t.hp>0&&(t.type==="king"?o(t,1.42,3.9):o(t,1.1,2.8));a+b.length>32&&b.sort((t,n)=>U(t)-U(n));for(const t of b){if(a===32)break;const n=t.boss?1.6:t.unit?.roleClass==="tank"?1.3:1;o(t,.41*n,1.65*n+(t.unit?.isFlying?1.2:0))}e[31]=a},V=function(l,a,o){if(y||v&&l<=2&&(e[30]>l||e[30]===l&&p<.65))return;const t=v&&p>0;v||(z=w=q=0,T.sample(0)),v=!0,p=0,e[24]=a.x,e[25]=a.z,e[26]=o.x,e[27]=o.z,e[30]=l,e[32]=(e[32]+1)%65536,e[33]=t?2:1,e[35]=A.arena.mode,i.dataset.hero=String(l)},R=function(l){if(!v||y||!h)return;if(document.hidden||l<=0){z=0;return}const a=performance.now(),o=Number(document.timeline.currentTime??a);if(z){const n=a-z;if(T.sample(n))return g();w+=o-W,q++,w>=200&&(G(Math.round(q*1e3/w)),q=w=0)}z=a,W=o;const t=Math.min(l,1/30);if(p+=t,p>=2.35){v=!1,i.hidden=!0,i.dataset.active="0",G();return}try{i.width!==u.width&&(i.width=u.width),i.height!==u.height&&(i.height=u.height),I(),e[28]=p,e[29]=t,e[34]=Math.min(1,(2.35-p)/1.15),s.queue.writeBuffer(L,0,e),(e[33]===1||p>=.08)&&(e[33]=0);const n=s.createCommandEncoder(),f=n.beginComputePass();f.setPipeline(E),f.setBindGroup(0,J),f.dispatchWorkgroups(196),f.end();const d=n.beginRenderPass({colorAttachments:[{view:h.getCurrentTexture().createView(),loadOp:"clear",storeOp:"store",clearValue:[0,0,0,0]}]});d.setPipeline(F),d.setBindGroup(0,K),d.draw(4,5e4),d.end(),s.queue.submit([n.finish()]),i.hidden&&(i.hidden=!1,i.dataset.active="1")}catch{g()}};x.throwIfAborted();const j=c.getPreferredCanvasFormat();s.pushErrorScope("validation");const C=s.createShaderModule({code:X($,N)}),B={srcFactor:"one",dstFactor:"one-minus-src-alpha"},[E,F]=await Promise.all([s.createComputePipelineAsync({layout:"auto",compute:{module:C,entryPoint:"solve"}}),s.createRenderPipelineAsync({layout:"auto",vertex:{module:C,entryPoint:"vert"},primitive:{topology:"triangle-strip"},fragment:{module:C,entryPoint:"frag",targets:[{format:j,blend:{color:B,alpha:B}}]}})]);x.throwIfAborted();const e=new Float32Array(164),L=M=s.createBuffer({size:e.byteLength,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),H=S=s.createBuffer({size:5e4*32,usage:GPUBufferUsage.STORAGE}),J=P(E.getBindGroupLayout(0),1),K=P(F.getBindGroupLayout(0),2);h.configure({device:s,format:j,alphaMode:"premultiplied"});const O=await s.popErrorScope();if(O)throw O;x.throwIfAborted(),i.className="webgpu-storm",i.setAttribute("aria-hidden","true"),i.hidden=!0,u.after(i);const Q=k.projectionMatrix.clone(),T=new ee,b=[];let v=!1,p=0,z=0,W=0,w=0,q=0;return{cast:V,frame:R,dispose:m}}catch(P){throw m(),P}}export{ae as createStorm};
