"use strict";
// World-space light volume and screen-space scattering, bloom and grading.
V.pipeline=function(gl,compile){
 const full=`out vec2 tc;
 void main(){
  vec2 p=vec2(gl_VertexID==1?2.:0.,gl_VertexID==2?2.:0.);
  gl_Position=vec4(2.*p-1.,0.,1.);tc=p;
 }`;
 const post=`in vec2 tc;out vec4 frag;
 uniform sampler2D source,depthTex,veil,halo;
 uniform vec2 stepUV;
 `;
 const volume=compile(full,post+`
 void main(){
  vec3 ray=basis*vec3((tc*2.-1.)*lens,1.);
  float z=texture(depthTex,tc).r;
  float len=min(92.,length(ray)*.101/max(.0001,1.0004-(2.*z-1.)));
  vec3 dir=normalize(ray);
  float sun=pow(max(dot(dir,L),0.),4.);
  float total=0.;
  int samples=quality==3?17:quality==2?11:7;
  float du=1./float(samples);
  float jitter=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
  vec3 power=vec3(0.);
  for(int i=0;i<17;i++){
    if(i>=samples)break;
    float t=(float(i)+jitter)*du;
    vec3 p=eye+dir*len*t;
    float density=1.-smoothstep(8.,49.,p.y);
    float mist=fb(p.xz*.0007+vec2(time*.00027,p.y*.0005));
    float shafts=sunAt(shadowUV(p));
    total+=(.33+density)*(.22+.78*mist)*shafts*(1.-.75*t);
    power+=local(p)*(1.-t);
  }
  vec3 scattering=mix(vec3(1.,.74,.56),vec3(.46,.87,1.),climate.x);
  frag=vec4((scattering*total*(.0016+.006*sun)+power*.0065)*len*du,1.);
 }`);
 const extract=compile(full,post+`
 void main(){
   vec3 b=vec3(0.);
   for(int i=0;i<4;i++){
    vec4 c=texture(source,tc+vec2(i%2,i/2)*stepUV-.5*stepUV);
    b+=c.rgb*(c.a*.89+max(.0,dot(c.rgb,vec3(.23,.68,.09))-.77));
   }frag=vec4(b*.25,1.);
 }`);
 const blur=compile(full,post+`
 void main(){
   vec3 x=texture(source,tc).rgb*.227;
   x+=.316*(texture(source,tc+1.385*stepUV).rgb+texture(source,tc-1.385*stepUV).rgb);
   x+=.0705*(texture(source,tc+3.231*stepUV).rgb+texture(source,tc-3.231*stepUV).rgb);
   frag=vec4(x,1.);
 }`);
 const finish=compile(full,post+`
 uniform sampler2D wide;
 // Opposed taps reject continuous slopes and darken nearby concave contacts.
 float fetchZ(vec2 p){return .101/max(.0001,2.0004-2.*texture(depthTex,p).r);}
 float pairAO(float z,vec2 offset){
   vec2 h=z-vec2(fetchZ(tc+offset),fetchZ(tc-offset));
   float bias=.035+.001*z;
   vec2 q=smoothstep(vec2(bias),vec2(bias+.28),h)*(1.-smoothstep(vec2(.65),vec2(2.),abs(h)));
   return (q.x+q.y)*smoothstep(bias,.35,h.x+h.y);
 }
 void main(){
   vec3 c=texture(source,tc).rgb;
   if(quality>1){
    float z=fetchZ(tc);
    if(z<63.){
     vec2 r=stepUV*clamp(.26/(lens.y*stepUV.y*z),2.,24.);
     float occ=pairAO(z,r*vec2(.51,.0))+pairAO(z,r*vec2(.0,.51))+pairAO(z,r*.71)+pairAO(z,r*vec2(-.71,.71));
     c*=1.-.047*occ*(1.-smoothstep(30.,63.,z));
    }
   }
   if(quality==3){
    vec3 a=texture(source,tc+stepUV*.48).rgb,b=texture(source,tc-stepUV*.48).rgb;
    vec2 off=vec2(stepUV.x,-stepUV.y)*.48;
    vec3 d=texture(source,tc+off).rgb,e=texture(source,tc-off).rgb;
    c=mix(c,(a+b+d+e)*.25,smoothstep(.16,.68,length(a-b)+length(d-e))*.74);
   }
   if(quality>0){
    c+=.25*(texture(veil,tc+stepUV*1.8).rgb+texture(veil,tc-stepUV*1.8).rgb+texture(veil,tc+vec2(stepUV.x,-stepUV.y)*1.8).rgb+texture(veil,tc-vec2(stepUV.x,-stepUV.y)*1.8).rgb);
    c+=texture(halo,tc).rgb*.215+texture(wide,tc).rgb*.206;
   }
   // Soft highlight rolloff, violet shadows and a slight lens falloff.
   c*=1.015;
   vec3 h=max(c-.69,0.);
   c=min(c,.69)+.324*(1.-exp(-3.39*h));
   c=mix(vec3(dot(c,vec3(.22,.7,.08))),c,1.032);
   c=(c-.39)*1.108+.39+vec3(.014,.012,.029)*(1.-c);
   c*=1.-.33*dot(tc-.5,tc-.5);
   c+=(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))))-.5)/255.;
   frag=vec4(c,1.);
 }`);
 let scene,mirror,thin,horizontal,vertical,broad,scratch,shadow,res='',buffers=[];
 const bind=(n,t,target=gl.TEXTURE_2D)=>{gl.activeTexture(gl.TEXTURE0+n);gl.bindTexture(target,t)};
 function tex(unit,target=gl.TEXTURE_2D,filter=gl.LINEAR){
   const t=gl.createTexture();bind(unit,t,target);
   gl.texParameteri(target,gl.TEXTURE_MIN_FILTER,filter);gl.texParameteri(target,gl.TEXTURE_MAG_FILTER,filter);
   gl.texParameteri(target,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(target,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
   return t;
 }
 const noise=tex(2),random=new Uint8Array(65536);
 for(let i=0;i<65536;i++)random[i]=V.hash(i,214)*256;
 gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,256,256,0,gl.RED,gl.UNSIGNED_BYTE,random);
 for(let key of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,key,gl.REPEAT);
 const volumeTex=tex(3,gl.TEXTURE_3D);
 gl.texParameteri(gl.TEXTURE_3D,gl.TEXTURE_WRAP_R,gl.CLAMP_TO_EDGE);
 gl.texStorage3D(gl.TEXTURE_3D,1,gl.RGBA8,160,60,160);
 const field=new Uint8ClampedArray(160*60*160*4);
 const color={5:[3,27,43],7:[30,13,3],12:[42,7,18],18:[13,3,8],19:[1,13,17],25:[31,13,4],26:[5,1,13],28:[138,67,12],34:[22,6,42]};
 function irradiance(){
   field.fill(0);
   for(let [x,y,z,id] of V.lights.values()){
    let col=color[id];if(!col)continue;
    let radius=id===26?4:id===28?3.6:id===18||id===19?1.46:2.43;
    let a=(x+240)/3-.5,b=(y+60)/3-.5,c=(z+240)/3-.5;
    for(let k=Math.max(0,Math.ceil(c-radius));k<=Math.min(c+radius,159);k++)
    for(let j=Math.max(0,Math.ceil(b-radius));j<=Math.min(b+radius,59);j++)
    for(let i=Math.max(0,Math.ceil(a-radius));i<=Math.min(a+radius,159);i++){
      let l=1-((i-a)**2+(j-b)**2+(k-c)**2)/(radius*radius);
      if(l<=0)continue;
      let o=(i+j*160+k*9600)*4;
      for(let channel=0;channel<3;channel++)field[o+channel]+=col[channel]*l*l*(1-field[o+channel]/185);
    }
   }
   bind(3,volumeTex,gl.TEXTURE_3D);
   gl.texSubImage3D(gl.TEXTURE_3D,0,0,0,0,160,60,160,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(field.buffer));
 }
 function buffer(w,h,depth=false,map=false){
   w=Math.max(1,Math.round(w));h=Math.max(1,Math.round(h));
   let f=gl.createFramebuffer(),rgb=null,z=null;
   gl.bindFramebuffer(gl.FRAMEBUFFER,f);
   if(!map){
     rgb=tex(5);gl.texStorage2D(gl.TEXTURE_2D,1,gl.RGBA8,w,h);
     gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,rgb,0);
   }else {gl.drawBuffers([gl.NONE]);gl.readBuffer(gl.NONE)}
   if(depth){
     z=tex(map?4:6,gl.TEXTURE_2D,map?gl.LINEAR:gl.NEAREST);
     gl.texStorage2D(gl.TEXTURE_2D,1,gl.DEPTH_COMPONENT24,w,h);
     if(map)gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_COMPARE_MODE,gl.COMPARE_REF_TO_TEXTURE);
     gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.TEXTURE_2D,z,0);
   }
   if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)!==gl.FRAMEBUFFER_COMPLETE)throw Error('Unsupported render target');
   const item={w,h,f,rgb,z};buffers.push(item);return item;
 }
 function output(buf){
   gl.bindFramebuffer(gl.FRAMEBUFFER,buf?.f||null);gl.viewport(0,0,buf?.w||gl.canvas.width,buf?.h||gl.canvas.height);
 }
 function prepare(q){
   let w=gl.canvas.width,h=gl.canvas.height,key=w+'-'+h+'-'+q;if(key===res)return false;
   res=key;
   for(let b of buffers){gl.deleteTexture(b.rgb);gl.deleteTexture(b.z);gl.deleteFramebuffer(b.f)}
   buffers=[];
   let size=Math.min([1024,2048,3072,4096][q],gl.getParameter(gl.MAX_TEXTURE_SIZE));
   shadow=buffer(size,size,true,true);scene=buffer(w,h,true);
   mirror=buffer(w/(q===3?2:3),h/(q===3?2:3),true);
   const scale=[8,4,3,2][q];
   thin=buffer(w/scale,h/scale);horizontal=buffer(w/4,h/4);vertical=buffer(w/4,h/4);
   broad=buffer(w/10,h/10);scratch=buffer(w/10,h/10);
   return true;
 }
 function compose(q,use){
   gl.disable(gl.DEPTH_TEST);gl.disable(gl.BLEND);
   gl.disableVertexAttribArray(0);
   function pass(prog,src,dest,x=0,y=0){
     output(dest);use(prog);bind(5,src.rgb);
     gl.uniform2f(prog.stepUV,x/src.w,y/src.h);
     gl.drawArrays(gl.TRIANGLES,0,3);
   }
   if(q){
     bind(6,scene.z);
     pass(volume,scene,thin);pass(extract,scene,horizontal,2,2);
     pass(blur,horizontal,vertical,1,0);pass(blur,vertical,horizontal,0,1);
     pass(blur,horizontal,scratch,3,0);pass(blur,scratch,broad,0,1.25);
     bind(7,thin.rgb);bind(8,horizontal.rgb);bind(9,broad.rgb);
   }else{bind(7,thin.rgb);bind(8,horizontal.rgb);bind(9,broad.rgb)}
   pass(finish,scene,null,1,1);
 }
 return {prepare,irradiance,compose,reflect:()=>{bind(10,thin.rgb);output(mirror)},reflection:()=>bind(10,mirror.rgb),startShadow:()=>output(shadow),start:()=>output(scene)};
};
