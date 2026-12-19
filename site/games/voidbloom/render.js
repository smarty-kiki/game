"use strict";
(() => {
const {blocks,solid,soft,get,chunks,dirty,lights,rand,hash}=V;
const header=`#version 300 es
precision highp float;
uniform mat3 basis;
uniform vec3 eye;
uniform vec2 lens;
uniform float time, dawn;
vec4 project(vec3 p){
  vec3 v=(p-eye)*basis;
  return vec4(v.xy/lens, v.z*1.0004-.101, v.z);
}
`;
const skyVS=`out vec3 ray;
void main(){
  vec2 p=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);
  gl_Position=vec4(p,1.,1.);ray=basis*vec3(p*lens,1.);
}`;
const {sky:skyFS,worldVS,worldFS,shadowVS,shadowFS}=V.shaders;
const spriteVS=`layout(location=0)in vec4 pos;
layout(location=1)in vec4 rgba;
out vec4 color;
uniform float scale;
void main(){
 gl_Position=project(pos.xyz);
 gl_PointSize=clamp(scale*abs(pos.w)/max(.15,gl_Position.w),1.,512.);
 color=rgba;
}`;
const spriteFS=`in vec4 color;out vec4 frag;
void main(){
 vec2 v=gl_PointCoord-.5;
 float a=max(0.,1.-2.*length(v));
 frag=vec4(color.rgb*(color.a<0.?-color.a:color.a*a*a*a),.0);
}`;
const lineVS=`layout(location=0)in vec3 pos;
uniform vec3 target;
void main(){gl_Position=project(target+.5+pos*1.006);}`;
const lineFS=`out vec4 frag;void main(){frag=vec4(.99,.94,1.,.0);}`;
// Origin, texture axes and outward normal for each face. Axis order gives CCW winding.
const faces=[
 [[1,0,1],[0,0,-1],[0,1,0],[1,0,0]],
 [[0,0,0],[0,0,1],[0,1,0],[-1,0,0]],
 [[0,1,1],[1,0,0],[0,0,-1],[0,1,0]],
 [[0,0,0],[1,0,0],[0,0,1],[0,-1,0]],
 [[0,0,1],[1,0,0],[0,1,0],[0,0,1]],
 [[1,0,0],[-1,0,0],[0,1,0],[0,0,-1]]
];
const cross=[
 [[.04,0,.04],[.92,0,.92],[0,1,0],[0,0,0]],
 [[.96,0,.04],[-.92,0,.92],[0,1,0],[0,0,0]]
];
const dirs=[[0,0],[1,0],[1,1],[0,1]];
let pipeline,shadowPass,foliage;
let gl,world,sky,sprite,line,spriteBuffer,lineBuffer,indexBuffer,rayBuffer;
// Each terrain vertex uses 16 bytes. Coordinates use six fractional bits.
let bytes=new Uint8Array(16*4*10000),coords=new Int16Array(bytes.buffer);
function attributes(){
  gl.vertexAttribPointer(0,3,gl.SHORT,false,16,0);
  gl.vertexAttribPointer(1,4,gl.UNSIGNED_BYTE,false,16,6);
  gl.vertexAttribPointer(2,3,gl.UNSIGNED_BYTE,false,16,10);
}
function mesh(c){
  let k=0;
  for(let pass=0;pass<2;pass++){
  if(pass)c.opaque=k/64*6;
  for(let x=c.x;x<c.x+16;x++)for(let z=c.z;z<c.z+16;z++){
    let ptr=((x&15)*16+(z&15))*160+64;
    for(let y=c.lo;y<=c.hi;y++){
      const id=c.data[ptr+y];if(!id)continue;
      const cut=soft(id)&&id!==26&&id!==27,fs=cut?cross:faces;
      if(+cut!==pass)continue;
      const glow=blocks[id].glow;
      
      for(let j=0;j<fs.length;j++){
        const [o,u,v,n]=fs[j];
        const a=x+n[0],b=y+n[1],d=z+n[2];
        if(!cut){
          let next=get(a,b,d);
          if(solid(next)||next===id)continue;
        }
        let layer=id*3+(!cut&&j===2?1:!cut&&j===3?2:0);
        if(hash(x+z*17,y-z)>.5)layer+=blocks.length*3;
        if(k+64>=bytes.length){let big=new Uint8Array(bytes.length*2);big.set(bytes);bytes=big;coords=new Int16Array(bytes.buffer)}
        for(let r=0;r<4;r++){
          const [s,t]=dirs[r],du=s*2-1,dv=t*2-1;
          let ao=1;
          if(!cut&&glow<.7){
            let x1=a+du*u[0],y1=b+du*u[1],z1=d+du*u[2];
            let x2=a+dv*v[0],y2=b+dv*v[1],z2=d+dv*v[2];
            let h=+solid(get(x1,y1,z1)),l=+solid(get(x2,y2,z2));
            ao=1-.164*(h&&l?3:h+l+solid(get(x1+x2-a,y1+y2-b,z1+z2-d)));
          }
          let light=ao*(.922+.15*hash(x+y,z));
          coords[k>>1]=Math.round((x+o[0]+s*u[0]+t*v[0])*64);
          coords[(k>>1)+1]=Math.round((y+o[1]+s*u[1]+t*v[1])*64);
          coords[(k>>1)+2]=Math.round((z+o[2]+s*u[2]+t*v[2])*64);
          bytes[k+6]=s;bytes[k+7]=t;
          bytes[k+8]=layer;bytes[k+9]=id;bytes[k+10]=Math.round(light*200);
          bytes[k+11]=cut?6:j;bytes[k+12]=Math.round(glow*255);k+=16;
        }
      }
    }
  }
  }
  c.count=k/64*6;
  c.buf??=gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER,c.buf);
  gl.bufferData(gl.ARRAY_BUFFER,bytes.subarray(0,k),gl.STATIC_DRAW);
}
function program(v,f){
  let p=gl.createProgram();
  for(let [src,type] of [[v,gl.VERTEX_SHADER],[f,gl.FRAGMENT_SHADER]]){
    let s=gl.createShader(type);gl.shaderSource(s,header+V.shaders.common+src);gl.compileShader(s);
    if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));
    gl.attachShader(p,s);gl.deleteShader(s);
  }
  gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));
  const u={p};
  for(let name of ['eye','basis','lens','time','scale','target','atlas','sky','dawn','quality','stepUV','climate','waterLevel','mirrored','viewport'])u[name]=gl.getUniformLocation(p,name);
  gl.useProgram(p);
  ['atlas','sky','grain','radiance','sunMap','source','depthTex','veil','halo','wide','pool'].forEach((name,i)=>gl.uniform1i(gl.getUniformLocation(p,name),i));
  return u;
}
function init(canvas){
  gl=canvas.getContext('webgl2',{antialias:false,alpha:false,powerPreference:'high-performance'});
  if(!gl)throw Error('WebGL 2 is unavailable. Enable hardware acceleration or try another desktop browser.');
  foliage=program(worldVS,worldFS);world=program(worldVS,worldFS.replace("if(s.a<.49)discard;","").replace("if(mirrored&&wp.y<=waterLevel+.005)discard;",""));sky=program(skyVS,skyFS);sprite=program(spriteVS,spriteFS);line=program(lineVS,lineFS);
  let tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D_ARRAY,tex);
  gl.texStorage3D(gl.TEXTURE_2D_ARRAY,5,gl.RGBA8,16,16,blocks.length*6);
  V.tiles.forEach((data,i)=>gl.texSubImage3D(gl.TEXTURE_2D_ARRAY,0,0,0,i,16,16,1,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(data.buffer)));
  gl.generateMipmap(gl.TEXTURE_2D_ARRAY);
  gl.texParameteri(gl.TEXTURE_2D_ARRAY,gl.TEXTURE_MAG_FILTER,gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D_ARRAY,gl.TEXTURE_MIN_FILTER,gl.NEAREST_MIPMAP_LINEAR);
  gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,V.firmament());
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
  gl.useProgram(sky.p);gl.uniform1i(sky.sky,1);
  shadowPass=program(shadowVS,shadowFS);pipeline=V.pipeline(gl,program);
  let indices=new Uint32Array(6*65536);
  for(let i=0;i<65536;i++){let a=i*4;indices.set([a,a+1,a+2,a,a+2,a+3],6*i)}
  indexBuffer=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,indexBuffer);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,indices,gl.STATIC_DRAW);
  rayBuffer=gl.createBuffer();spriteBuffer=gl.createBuffer();lineBuffer=gl.createBuffer();
  const edges=[];
  for(let i=0;i<8;i++)for(let j=1;j<=4;j*=2)if(!(i&j))for(let p of [i,i+j])edges.push((p&1)-.5,((p>>1)&1)-.5,(p>>2)-.5);
  gl.bindBuffer(gl.ARRAY_BUFFER,lineBuffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(edges),gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  for(let c of chunks.values())mesh(c);
  dirty.clear();
}
const dust=Array.from({length:650},()=>[rand()*54,rand()*30,rand()*54,rand(),rand()]);
const sparks=[],points=new Float32Array(80000);
let count=0;
function point(x,y,z,r,red,green,blue,a){
  if(count+8>points.length)return;
  points[count++]=x;points[count++]=y;points[count++]=z;points[count++]=r;
  points[count++]=red;points[count++]=green;points[count++]=blue;points[count++]=a;
}
function burst(x,y,z,t,n=16){
  for(let i=0;i<n;i++)sparks.push({x,y,z,t,dx:rand()*4-2,dy:rand()*5,dz:rand()*4-2});
}
const wrap=(x,w)=>x-w*Math.floor(x/w+.5);
function particles(eye,t,quality){
  count=0;
  for(let g of V.cores){
    let {x,y,z}=g;
    for(let i=0;i<24;i++)point(x+Math.cos(i*1.3+t)*1.25,y+Math.sin(t+i)*.3+(i*.15+t*.44)%3.5-1,z+Math.sin(i*1.3+t)*1.25,.058,1,.75,.25,-.87);
  }
  for(let [x,y,z] of V.spray||[]){
    if(Math.abs(eye[0]-x)+Math.abs(eye[2]-z)>100)continue;
    for(let i=0;i<65;i++){
      let age=(hash(i,7)+t*.57)%1,angle=hash(i,99)*6.28,radius=.5+age*2.7;
      point(x+Math.sin(angle)*radius,y+age*(2+hash(i,42)*3)-age*age*4,z+Math.cos(angle)*radius,.17+age*2,.32,.68,.89,(1-age)*.32);
    }
  }
  for(let i=0;i<(quality===0?220:650);i++){
    let [a,b,c,r,h]=dust[i],x=wrap(a+.42*t-eye[0],54),y=wrap(b+t*.43-eye[1],30),z=wrap(c+.3*Math.sin(t+a)-eye[2],54);
    let f=Math.min(1,(27-Math.abs(x))*.3,(27-Math.abs(z))*.3,(15-Math.abs(y))*.3)*(.68+.32*Math.sin(t*2+a));
    if(x*x+y*y+z*z<2)continue;
    point(eye[0]+x,eye[1]+y,eye[2]+z,r*.046+.016,1,h>.5?.55:.78,h>.5?.47:1,-f);
    if(r>.55)point(eye[0]+x,eye[1]+y,eye[2]+z,.51,1,.37,.67,.31*f);
  }
  for(let i=sparks.length-1;i>=0;i--){
    let p=sparks[i],u=t-p.t;if(u>.76){sparks.splice(i,1);continue}
    point(p.x+u*p.dx,p.y+p.dy*u-5*u*u,p.z+p.dz*u,.13-u*.14,.77,.71,1,-1);
  }
  gl.bindBuffer(gl.ARRAY_BUFFER,spriteBuffer);
  gl.bufferData(gl.ARRAY_BUFFER,points.subarray(0,count),gl.DYNAMIC_DRAW);
  gl.vertexAttribPointer(0,4,gl.FLOAT,false,32,0);gl.vertexAttribPointer(1,4,gl.FLOAT,false,32,16);
  gl.drawArrays(gl.POINTS,0,count/8);
}
function render(eye,yaw,pitch,time,quality,target,dawn,fov=1.16){
  const sy=Math.sin(yaw),cy=Math.cos(yaw),sp=Math.sin(pitch),cp=Math.cos(pitch);
  const basis=[cy,0,sy,-sp*sy,cp,sp*cy,sy*cp,sp,-cy*cp];
  const ly=Math.tan(fov/2),lx=ly*gl.canvas.width/gl.canvas.height;
  const near=(x,z,r)=>V.clamp(1-(Math.hypot(eye[0]-x,eye[2]-z)-r)*.038,0,1);
  const climate=[Math.max(near(-39,-22,18),near(104,-101,30),near(62,40,17)),
    Math.max(near(73,-19,21),near(6,132,22),near(-91,-76,19)),
    Math.max(near(-21,-113,25),near(-114,0,20))];
  const waterLevel=Math.hypot(eye[0]+62,eye[2]-50)<46?20:
    Math.hypot(eye[0]-104,eye[2]+99)<49?7:
    Math.hypot(eye[0]+21,eye[2]+111)<23&&eye[1]<12?-3:-100;
  const reflect=quality>0&&waterLevel>-100&&eye[1]>waterLevel;
  let mirrored=false;
  function use(u){
    gl.useProgram(u.p);gl.uniformMatrix3fv(u.basis,false,basis);gl.uniform3fv(u.eye,eye);
    gl.uniform2f(u.lens,lx,ly);gl.uniform1f(u.time,time);gl.uniform1f(u.dawn,dawn);
    gl.uniform1i(u.mirrored,+mirrored);gl.uniform2f(u.viewport,gl.canvas.width,gl.canvas.height);
    gl.uniform1f(u.waterLevel,reflect?waterLevel:-100);gl.uniform3fv(u.climate,climate);gl.uniform1i(u.quality,quality);
  }
  const fresh=pipeline.prepare(quality);
  gl.disable(gl.BLEND);
  if(fresh||dirty.size){
    for(let c of dirty)mesh(c);
    dirty.clear();
    if(fresh||V.lightDirty){pipeline.irradiance();V.lightDirty=false}
    pipeline.startShadow();use(shadowPass);gl.enable(gl.DEPTH_TEST);gl.clear(gl.DEPTH_BUFFER_BIT);
    gl.enableVertexAttribArray(0);gl.enableVertexAttribArray(1);
    for(let c of chunks.values())if(c.count){
      gl.bindBuffer(gl.ARRAY_BUFFER,c.buf);
      attributes();
      gl.drawElements(gl.TRIANGLES,c.count,gl.UNSIGNED_INT,0);
    }
    gl.disableVertexAttribArray(1);
  }
  function drawWorld(){
  gl.clear(gl.DEPTH_BUFFER_BIT);
  gl.enable(gl.DEPTH_TEST);gl.enableVertexAttribArray(0);gl.enableVertexAttribArray(1);gl.enableVertexAttribArray(2);
  use(world);
  const range=mirrored?63:[102,145,176,220][quality],visible=[];
  for(let c of chunks.values()){
    if(!c.count)continue;
    let dx=c.x+8-eye[0],dy=(c.hi+c.lo)*.5-eye[1],dz=c.z+8-eye[2];
    if(dx*dx+dz*dz>range*range)continue;
    let forward=dx*sy-dz*cy,depth=forward*cp+(mirrored?-dy:dy)*sp,rad=12+(c.hi-c.lo)*.5;
    if(depth< -rad||Math.abs(dx*cy+dz*sy)>depth*lx+rad*(1+lx)||Math.abs((mirrored?-dy:dy)*cp-forward*sp)>depth*ly+rad*(1+ly))continue;
    c.order=dx*dx+dy*dy+dz*dz;
    visible.push(c);
  }
  visible.sort((a,b)=>a.order-b.order);
  for(let pass=0;pass<2;pass++){
    if(!pass)gl.enable(gl.CULL_FACE);else gl.disable(gl.CULL_FACE);
    use(pass||mirrored?foliage:world);
    for(let c of visible){
      const count=pass?c.count-c.opaque:c.opaque;
      if(!count)continue;
      gl.bindBuffer(gl.ARRAY_BUFFER,c.buf);attributes();
      gl.drawElements(gl.TRIANGLES,count,gl.UNSIGNED_INT,pass?c.opaque*4:0);
    }
  }
  gl.disableVertexAttribArray(0);gl.disableVertexAttribArray(1);gl.disableVertexAttribArray(2);
  gl.depthFunc(gl.LEQUAL);use(sky);gl.drawArrays(gl.TRIANGLES,0,3);gl.depthFunc(gl.LESS);
  gl.enableVertexAttribArray(0);gl.enableVertexAttribArray(1);gl.enableVertexAttribArray(2);
  }
  if(reflect){
    const original=eye;
    mirrored=true;pipeline.reflect();
    eye=[eye[0],2*waterLevel-eye[1],eye[2]];basis[4]*=-1;basis[7]*=-1;
    gl.frontFace(gl.CW);drawWorld();gl.frontFace(gl.CCW);
    gl.disableVertexAttribArray(1);gl.disableVertexAttribArray(2);
    mirrored=false;eye=original;basis[4]*=-1;basis[7]*=-1;
  }
  pipeline.reflection();pipeline.start();drawWorld();
  use(world);V.fauna(gl,rayBuffer,eye,time,quality);
  gl.disableVertexAttribArray(2);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE);gl.depthMask(false);
  use(sprite);gl.uniform1f(sprite.scale,gl.canvas.height/(ly*2));particles(eye,time,quality);
  gl.disableVertexAttribArray(1);
  if(target){
    use(line);gl.uniform3fv(line.target,target);gl.bindBuffer(gl.ARRAY_BUFFER,lineBuffer);
    gl.vertexAttribPointer(0,3,gl.FLOAT,false,0,0);gl.drawArrays(gl.LINES,0,24);
  }
  gl.depthMask(true);pipeline.compose(quality,use);
}
Object.assign(V,{init,render,burst});
})();
