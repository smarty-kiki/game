// Built after the opening, in world metres. Navigation uses the same outlines as the meshes.
import * as THREE from '../lib/three.module.js';
import {canvasTexture, textureCanvas} from './tex.js?v=540a81c8f0';
import {rng} from './util.js?v=540a81c8f0';
import {raisedSection} from './walk-world.js?v=540a81c8f0';

const v = (x,y,z) => new THREE.Vector3(x,y,z);
const up = v(0,1,0);
const twoPi = Math.PI*2;
const unitBox = new THREE.BoxGeometry();
const tube = new THREE.CylinderGeometry(1,1,1,10);
const bush = new THREE.IcosahedronGeometry(1,1);
const white = 0xffffff;
const rect = (a,b,c,d) => [[a,b],[c,b],[c,d],[a,d]];
const rotation = angle => new THREE.Quaternion().setFromAxisAngle(up,angle);
const mix = (a,b,t) => a.map((n,i)=>n+(b[i]-n)*t);

// One draw per material per section. Permanent silhouettes and close fittings have
// separate bounds. Bridge sections cull independently even from the footway.
class Batch {
  constructor(parent, center, limit=0, model=null, part='') {
    this.center=center; this.data=new Map(); this.casts=limit===0;
    this.structural=!!part;
    this.reflects=this.structural;
    this.receives=this.casts || !parent.userData.mobile;
    this.group=new THREE.Group();this.group.name=part;
    this.model=part && model?.getObjectByName(part);
    if(limit) {
      const lod=new THREE.LOD();
      lod.position.set(...center);
      lod.addLevel(this.group,0);
      lod.addLevel(new THREE.Group(),limit,.12);
      parent.add(lod);
    } else {this.group.position.set(...center);parent.add(this.group);}
  }
  addMesh(geometry,material) {
    const mesh=new THREE.Mesh(geometry,material);
    mesh.castShadow=this.casts && !material.transparent;
    mesh.receiveShadow=this.receives;
    if(this.reflects)mesh.layers.enable(1);
    if(this.structural && !material.transparent)mesh.renderOrder=-2;
    this.group.add(mesh);
  }
  buffer(m) {
    if(!this.data.has(m)) this.data.set(m,{pos:[],nor:[],uv:[],col:[],idx:[]});
    return this.data.get(m);
  }
  vertex(b,m,p,n,uv,c) {
    b.pos.push(p.x-this.center[0],p.y-this.center[1],p.z-this.center[2]);
    b.nor.push(n.x,n.y,n.z); b.col.push(c.r,c.g,c.b);
    if(m.userData.metre) {
      const ax=Math.abs(n.x),ay=Math.abs(n.y),az=Math.abs(n.z),s=m.userData.metre;
      b.uv.push((ay>ax && ay>az?p.x:ax>az?p.z:p.x)/s,(ay>ax && ay>az?p.z:p.y)/s);
    } else b.uv.push(...uv);
  }
  solid(m,g,p,scale=[1,1,1],q=rotation(0),tint=white) {
    const b=this.buffer(m);
    if(this.model)return;
    const base=b.pos.length/3,c=new THREE.Color(tint);
    const matrix=new THREE.Matrix4().compose(v(...p),q,v(...scale)), normal=new THREE.Matrix3().getNormalMatrix(matrix);
    const a=g.attributes,pt=v(),n=v();
    for(let i=0;i<a.position.count;i++) this.vertex(b,m,pt.fromBufferAttribute(a.position,i).applyMatrix4(matrix),n.fromBufferAttribute(a.normal,i).applyNormalMatrix(normal),a.uv?[a.uv.getX(i),a.uv.getY(i)]:[0,0],c);
    for(let i=0;i<(g.index?.count??a.position.count);i++) b.idx.push(base+(g.index?g.index.getX(i):i));
  }
  box(m,x,y,z,w,h,d,tint=white,yaw=0) {this.solid(m,unitBox,[x,y,z],[w,h,d],rotation(yaw),tint);}
  beam(m,a,b,w,d=w,round=false,tint=white) {
    const dir=v(...b).sub(v(...a)),len=dir.length();
    this.solid(m,round?tube:unitBox,mix(a,b,.5),[w,len,d],new THREE.Quaternion().setFromUnitVectors(up,dir.normalize()),tint);
  }
  face(m,a,b,c,d,tint=white,uv=[[0,0],[1,0],[1,1],[0,1]]) {
    const data=this.buffer(m);
    if(this.model)return;
    const start=data.pos.length/3,color=new THREE.Color(tint);
    const normal=v(...b).sub(v(...a)).cross(v(...d).sub(v(...a))).normalize();
    for(const [i,p] of [a,b,c,d].entries()) this.vertex(data,m,v(...p),normal,uv[i],color);
    data.idx.push(start,start+1,start+2,start,start+2,start+3);
  }
  finish() {
    if(this.model){
      const materials=[...this.data.keys()];
      for(const node of this.model.children){
        this.addMesh(node.geometry,materials[node.userData.slot]);
      }
      this.data.clear();return;
    }
    for(const [m,b] of this.data) {
      const g=new THREE.BufferGeometry();
      for(const [key,array,n] of [['position',b.pos,3],['normal',b.nor,3],['color',b.col,3],['uv',b.uv,2]]) g.setAttribute(key,new THREE.Float32BufferAttribute(array,n));
      g.setIndex(b.idx);g.computeBoundingSphere();
      this.addMesh(g,m);
    }
    this.data.clear();
  }
}

function canvas(w,h,draw,linear=false) {
  const c=textureCanvas();c.width=w;c.height=h;draw(c.getContext('2d'),w,h);
  const t=canvasTexture(c);t.colorSpace=linear?THREE.NoColorSpace:THREE.SRGBColorSpace;t.anisotropy=8;return t;
}
const font='"Noto Serif CJK SC","Songti SC","SimSun",serif';
function heightToNormal(g,w,h) {
  const field=g.getImageData(0,0,w,h).data,im=g.createImageData(w,h);
  const at=(x,y)=>field[(Math.max(0,Math.min(h-1,y))*w+Math.max(0,Math.min(w-1,x)))*4];
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=4*(y*w+x),dx=(at(x-1,y)-at(x+1,y))*.065,dy=(at(x,y+1)-at(x,y-1))*.065,n=Math.hypot(dx,dy,1);im.data.set([128+127*dx/n,128+127*dy/n,128+127/n,255],i);}
  g.putImageData(im,0,0);
}
function inscription(carved=false) {
  return canvas(240,1400,(g,w,h)=>{
    if(carved){g.fillStyle='#aaa';g.fillRect(0,0,w,h);}
    const grad=g.createLinearGradient(55,0,180,0);
    grad.addColorStop(0,'#916a2c');grad.addColorStop(.48,'#d0a453');grad.addColorStop(1,'#86642e');
    g.font='bold 168px '+font;g.textAlign='center';g.textBaseline='middle';
    if(carved)g.filter='blur(1.2px)';
    [...'人民解放纪念碑'].forEach((s,i)=>{
      const y=116+i*193;
      if(!carved){g.fillStyle='#f4e4c6';g.fillText(s,121,y+2);}
      g.fillStyle=carved?'#555':grad;g.fillText(s,119,y-1);
    });
    if(carved){g.filter='none';heightToNormal(g,w,h);}
  },carved);
}

function clockFace(hour,minute) {
  const texture=canvas(384,384,(g,w)=>{
    g.translate(w/2,w/2);g.fillStyle='#eeeade';g.fillRect(-192,-192,384,384);
    for(let i=0;i<60;i++){
      g.save();g.rotate(i*Math.PI/30);g.fillStyle=i%5?'#999a90':'#434743';
      g.fillRect(i%5?-1:-4,-153,i%5?2:8,i%5?5:22);g.restore();
    }
    g.fillStyle='#303636';
    for(const [angle,len,width] of [[(hour%12+minute/60)*Math.PI/6,97,7],[minute*Math.PI/30,135,4.5]]){
      g.save();g.rotate(angle);g.beginPath();g.moveTo(-width,18);g.lineTo(-width,-len*.70);
      g.lineTo(0,-len);g.lineTo(width,-len*.70);g.lineTo(width,18);g.closePath();g.fill();g.restore();
    }
    g.beginPath();g.arc(0,0,7,0,twoPi);g.fill();
  });
  texture.name=[hour,minute].map(n=>String(n).padStart(2,'0')).join(':');return texture;
}

// Original low relief of porters, a sampan and the riverside stairs. Convert the
// modelled height field to a tangent-space normal so the light turns with the sun.
function reliefTexture(normal) {
  return canvas(768,384,(g,w,h)=>{
    const shape=(fill,pts)=>{g.fillStyle=fill;g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fill();};
    const stroke=(shade,width,pts)=>{g.strokeStyle=shade;g.lineWidth=width;g.lineCap='round';g.lineJoin='round';g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke();};
    g.fillStyle='#333';g.fillRect(0,0,w,h);g.filter='blur(2px)';
    shape('#575757',[[0,193],[98,122],[153,143],[268,65],[322,112],[432,73],[572,149],[660,83],[768,141],[768,255],[0,255]]);
    for(let i=0;i<14;i++){const x=i*53,y=145+Math.cos(i*1.7)*15;g.fillStyle='#777';g.fillRect(x,y,40,43);shape('#888',[[x-6,y],[x+20,y-16],[x+47,y]]);}
    for(let i=0;i<4;i++)stroke('#777',4,[[5,265+i*14],[149,263+i*14],[262,257+i*15]]);
    shape('#ccc',[[40,235],[79,244],[202,240],[240,225],[204,253],[87,260]]);
    stroke('#bbb',6,[[124,239],[124,118]]);shape('#aaa',[[119,130],[85,221],[120,221]]);shape('#999',[[131,153],[164,214],[132,217]]);
    for(let i=0;i<7;i++)stroke('#999',7,[[271+i*55,313-i*13],[324+i*55,313-i*13],[324+i*55,300-i*13]]);
    for(let i=0;i<4;i++){
      const x=318+i*102,y=235-i*17;g.fillStyle='#ccc';g.beginPath();g.ellipse(x+7,y-50,11,14,-.25,0,Math.PI*2);g.fill();
      stroke('#b8b8b8',22,[[x+3,y-32],[x-7,y-9],[x-12,y+5]]);
      stroke('#ccc',10,[[x+3,y-25],[x+17,y-12],[x+32,y-30]]);
      stroke('#aaa',13,[[x-9,y+2],[x-30,y+29],[x-43,y+44]]);
      stroke('#ccc',13,[[x-10,y+2],[x+10,y+20],[x+8,y+44]]);
      stroke('#ddd',4,[[x-48,y-26],[x+6,y-38],[x+54,y-34]]);
      for(const dx of [-46,48]){stroke('#aaa',3,[[x+dx,y-26],[x+dx,y+5]]);shape('#999',[[x+dx-11,y+5],[x+dx+12,y+5],[x+dx+9,y+21],[x+dx-8,y+21]]);}
    }
    g.filter='none';
    if(normal)heightToNormal(g,w,h);
    else {
      const img=g.getImageData(0,0,w,h),src=new Uint8ClampedArray(img.data);
      for(let y=0;y<h;y++)for(let x=0;x<w;x++){
        const i=(y*w+x)*4,prev=(Math.max(0,y-1)*w+Math.max(0,x-2))*4;
        const k=Math.max(.57,Math.min(1.35,.69+src[i]*.0018+(src[i]-src[prev])*.003));
        img.data[i]=219*k;img.data[i+1]=199*k;img.data[i+2]=162*k;
      }
      g.putImageData(img,0,0);
    }
  },normal);
}

export function landmarks(scene,W,A2,lit,low,streamed=false) {
  // A long facade can reach the player while its centre is still in the
  // distance LOD's hysteresis band. Choose the detailed geometry before
  // crossing the 60 m perimeter, including an arrival from across the river.
  function guardNearby(root) {
    if(!streamed)return;
    root.updateWorldMatrix(true,true);
    root.traverse(lod=>{
      if(!lod.isLOD || lod.levels.length!==2 || lod.update!==THREE.LOD.prototype.update)return;
      const [near,far]=lod.levels;
      const bounds=new THREE.Box3().setFromObject(near.object);
      if(bounds.isEmpty())return;
      const eye=new THREE.Vector3(), update=lod.update;
      lod.update=function(camera){
        if(camera.layers.mask===2 || bounds.distanceToPoint(eye.setFromMatrixPosition(camera.matrixWorld))>(near.object.visible?85:75)){
          update.call(this,camera);return;
        }
        // Use Three's own level switch, including its current-level bookkeeping.
        const limit=far.distance;
        far.distance=Infinity;
        try{update.call(this,camera);}finally{far.distance=limit;}
      };
    });
  }
  const entries=[];
  W.installLandmarkNav=nav=>{for(const [method,obj] of entries) nav[method](obj);};
  function register(method,obj){entries.push([method,obj]);W.landmarkNav?.[method](obj);}
  const floor=(id,poly,y)=>register('addFloor',{id,poly,y});
  const wall=(a,b,y0,y1)=>register('addWall',{a,b,y0,y1});
  const obstacle=(x,z,r,y,h)=>register('addCyl',{x,z,r,y0:y,y1:y+h});
  const block=(x,z,w,d,y,h,yaw=0)=>register('addBox',{x,z,hw:w/2,hd:d/2,yaw,y0:y,y1:y+h});
  function mat(color,roughness,metalness=0,night=.05,opt={}) {
    const m=new THREE.MeshStandardMaterial({color,roughness,metalness,vertexColors:true,emissive:color,emissiveIntensity:.035,...opt});
    if(m.map && !m.emissiveMap)m.emissiveMap=m.map;
    lit.push([m,night,'emissiveIntensity',m.emissiveIntensity]);return m;
  }
  let palette,dialMaterial;
  const dials=new Map();
  function setClock(night,dusk) {
    if(!dialMaterial)return;
    const hour=night?(dusk?18:21):15,minute=night?(dusk?35:10):20;
    if(!dials.has(hour))dials.set(hour,clockFace(hour,minute));
    dialMaterial.map=dialMaterial.emissiveMap=dials.get(hour);
  }
  function materials() {
    if(palette)return palette;
    const tex=k=>{const t=A2[k];if(t){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.needsUpdate=true;}return t??null;};
    const pave=mat(0xfff9ee,.91,0,.065,{map:tex('r6c_paving')});pave.userData.metre=2;
    const concrete=mat(0xe8e5da,.82,0,.12,{map:tex('r6c_formwork')});concrete.userData.metre=2;
    const glowMap=canvas(96,96,(g,w,h)=>{
      const light=g.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);
      light.addColorStop(0,'rgba(255,217,163,.88)');light.addColorStop(.4,'rgba(255,200,137,.43)');light.addColorStop(1,'rgba(255,204,144,0)');
      g.fillStyle=light;g.fillRect(0,0,w,h);
    });
    const pool=new THREE.MeshBasicMaterial({map:glowMap,transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending,vertexColors:true});
    lit.push([pool,.48,'opacity',0]);
    palette={pave,concrete,pool,stone:mat(0xb3ada1,.86),granite:mat(0x737877,.78),steel:mat(0x636f72,.37,.56),
      trim:mat(0xaab8b7,.35,.55),dark:mat(0x293b3d,.65,.22),lamp:mat(0xffdfa0,.34,.05,2.15),
      green:mat(0x547143,.91),wood:mat(0x855a39,.78),copper:mat(0xad683f,.48,.32)};
    return palette;
  }
  function rail(b,a,end,y,p,height=1.075) {
    const n=Math.ceil(Math.hypot(end[0]-a[0],end[1]-a[1])/2);
    for(let i=0;i<=n;i++){const [x,z]=mix(a,end,i/n);b.box(p.steel,x,y+.525,z,.065,1.05,.065);b.box(p.trim,x,y+.035,z,.15,.07,.15);}
    for(const [h,r] of [[height-.038,.038],[.68,.021],[.33,.021]]) b.beam(p.trim,[a[0],y+h,a[1]],[end[0],y+h,end[1]],r,r,true);
    wall(a,end,y,y+height);
  }
  function lamp(b,p,x,y,z) {
    b.beam(p.steel,[x,y,z],[x,y+4.25,z],.075,.075,true);
    b.box(p.granite,x,y+.14,z,.38,.28,.38);
    b.box(p.dark,x,y+4.18,z,.3,.78,.3);b.box(p.lamp,x,y+4.21,z,.315,.57,.315);
    b.box(p.steel,x,y+4.55,z,.41,.09,.41);
    b.face(p.pool,[x-2,y+.014,z+2],[x+2,y+.014,z+2],[x+2,y+.014,z-2],[x-2,y+.014,z-2]);
    obstacle(x,z,.18,y,4.55);
  }
  function bench(b,p,x,y,z,yaw) {
    const at=(dx,dz)=>[x+dx*Math.cos(yaw)+dz*Math.sin(yaw),z-dx*Math.sin(yaw)+dz*Math.cos(yaw)];
    const slat=(dx,h,dz,w,t,d,m)=>{const [a,c]=at(dx,dz);b.box(m,a,y+h,c,w,t,d,white,yaw);};
    for(const dx of [-.78,.78]){slat(dx,.2,0,.10,.4,.44,p.steel);slat(dx,.52,.23,.055,.61,.055,p.steel);}
    for(let i=0;i<5;i++) slat(0,.417,-.22+i*.11,2.1,.066,.095,p.wood);
    for(const h of [.65,.8])slat(0,h,.24,2.1,.11,.055,p.wood);
    block(x,z,2.1,.55,y,.86,yaw);
  }
  function tiers(name,center,limit){
    const lod=new THREE.LOD(),near=new THREE.Group(),far=new THREE.Group();
    lod.position.set(...center);lod.name='r6c-'+name;lod.layers.enable(1);
    for(const child of [near,far]){child.position.copy(lod.position).multiplyScalar(-1);child.userData.mobile=low;}
    lod.addLevel(near,0);lod.addLevel(far,limit,.09);scene.add(lod);return [lod,near,far];
  }
  function monument(){
    const p=materials(),X=80,Z=470,Y=7.9,center=[X,Y+9,Z];
    const [lod,root,far]=tiers('monument',center,low?78:138);
    const silhouette=new Batch(far,center,0,null,'monumentSilhouette');silhouette.casts=false;
    const core=new Batch(root,center,0,A2.r6c_monument,'monumentStonework'),fine=new Batch(root,center,low?72:105);
    const ivory=mat(0xeee1c8,.76,0,.41,{emissiveIntensity:.17}), ribs=mat(0xbf9a82,.80,0,.26);
    const bronze=mat(0xb79f75,.63,.20,.27,{map:reliefTexture(false),normalMap:reliefTexture(true),normalScale:new THREE.Vector2(1.4,1.4)});
    const text=mat(white,.58,.15,.43,{map:inscription(),alphaTest:.15,normalMap:inscription(true),normalScale:new THREE.Vector2(.77,.77),emissiveIntensity:.16});
    const clock=dialMaterial=mat(white,.48,0,.84);clock.name='jfb-clock';setClock(false,false);
    const oct=(r,c)=>[[-r+c,r],[r-c,r],[r,r-c],[r,-r+c],[r-c,-r],[-r+c,-r],[-r,-r+c],[-r,r-c]];
    const outline=(r,c)=>oct(r,c).map(([x,z])=>[X+x,Z+z]);
    function ring(b,m,bottom,top,r,R,cut=.52){
      const a=outline(r,cut*r),c=outline(R,cut*R);
      for(let i=0;i<8;i++){const j=(i+1)%8,u=a[i],v=a[j],s=c[i],t=c[j];
        b.face(m,[u[0],Y+bottom,u[1]],[v[0],Y+bottom,v[1]],[t[0],Y+top,t[1]],[s[0],Y+top,s[1]]);
        b.face(m,[s[0],Y+top,s[1]],[t[0],Y+top,t[1]],[X,Y+top,Z],[X,Y+top,Z]);
        b.face(m,[v[0],Y+bottom,v[1]],[u[0],Y+bottom,u[1]],[X,Y+bottom,Z],[X,Y+bottom,Z]);
      }
    }
    const shaft=[[3.76,2.40],[7.7,2.30],[12.05,2.21],[16.35,2.12],[20.44,2.04]];
    const crown=[[20.44,20.69,2.04,2.17],[20.69,22.46,2.17,2.17],[22.46,22.72,2.17,2.36],
      [22.72,22.87,2.38,2.38],[24.44,24.58,1.86,2.00],[24.58,24.72,2.00,1.92],
      [24.72,25.04,1.90,1.67],[25.04,25.34,1.67,1.19],[25.34,25.56,1.19,.64],[25.56,25.68,.64,.34]];
    const glazing=mat(0x596974,.32,.27,.22),gilt=mat(0xcfaa63,.37,.47,.50);
    const darkGlass=mat(0x35424a,.28,.38,.21),dialSize=1.38;
    silhouette.box(p.stone,71.5,Y-2.045,469,63,4.09,34);
    for(const [a,b,r,R] of [[0,.6,4.85,4.1],[.6,3.24,3.48,3.25],[3.24,3.76,3.29,2.4],
      [3.76,20.44,2.4,2.04],...crown])ring(silhouette,a<3.76?p.stone:ivory,a,b,r,R,.40);
    core.box(p.stone,71.5,Y-2.06,469,63,4,34);
    core.box(p.pave,71.5,Y-.045,469,63,.09,34);
    floor('jfb-square',rect(40,452,103,486),Y);
    core.box(p.stone,71.5,Y-.188,451.82,63,.126,.36);
    floor('jfb-entry',rect(40,451.64,103,452),Y-.125);
    for(let i=0;i<4;i++){
      const r=4.85-i*.31;ring(core,p.stone,.15*i,.15*(i+1),r,r-.023);
      floor('jfb-step-'+i,outline(r,r*.52),Y+.15*(i+1));
    }
    ring(core,p.granite,.6,1.05,3.62,3.55);
    ring(core,p.concrete,1.05,3.20,3.26,3.25);
    ring(core,p.stone,3.20,3.43,3.43,3.47);ring(core,p.granite,3.43,3.76,3.32,2.40,.40);
    register('addWall',{poly:outline(3.28,3.28*.52),y0:Y+.59,y1:Y+20.44});
    for(const [lo,hi,r,R] of crown)ring(core,lo===22.72?p.stone:ivory,lo,hi,r,R,.40);
    ring(core,ivory,3.75,20.44,2.16,1.80,.40);
    const capPoints=outline(1.76,1.76*(2-Math.SQRT2));
    for(let k=0;k<8;k++){
      const a=k*Math.PI/4,co=Math.cos(a),si=Math.sin(a),diagonal=k%2===1,front=k===6;
      const pt=(s,h,d)=>[X+s*co+d*si,Y+h,Z-s*si+d*co];
      const part=(b,m,s,h,d,w,t,depth)=>b.box(m,...pt(s,h,d),w,t,depth,white,a);
      const panel=(b,m,s,w,lo,hi,d,D=d)=>b.face(m,pt(s-w/2,lo,d),pt(s+w/2,lo,d),pt(s+w/2,hi,D),pt(s-w/2,hi,D));
      const depth=r=>diagonal?r*1.6/Math.SQRT2:r;
      const half=r=>diagonal?r*.4/Math.SQRT2:r*.6;
      const openings=front?[[-.70,-.47],[.47,.70]]:[[-.30,.30]];
      for(let i=1;i<shaft.length;i++){
        const [lo,r]=shaft[i-1],[hi,R]=shaft[i],d=depth(r),D=depth(R);
        const edge=(u,h,offset=0)=>{const t=(h-lo)/(hi-lo),radius=r+(R-r)*t;return pt(u*half(radius),h,depth(radius)+offset);};
        const strip=(u,v,bot,top,inset,m)=>core.face(m,edge(u,bot,inset),edge(v,bot,inset),edge(v,top,inset),edge(u,top,inset));
        let left=-1;
        for(const [u,v] of openings){
          strip(left,u,lo,hi,0,ivory);
          for(const side of [u,v]){const n=side===u?.047:-.047;
            core.face(ribs,edge(side,lo),edge(side+n,lo,-.14),edge(side+n,hi,-.14),edge(side,hi));}
          strip(u+.037,v-.037,lo,hi,-.15,glazing);
          // Recesses stay aligned through the limestone spandrels of all four storeys.
          strip(u+.023,v-.023,lo,lo+.94,-.085,p.stone);
          for(let y=lo+1.16;y<hi-.05;y+=.58)strip(u+.035,v-.035,y,y+.055,-.12,p.trim);
          strip((u+v)/2-.018,(u+v)/2+.018,lo+.95,hi,-.115,p.dark);left=v;
        }
        strip(left,1,lo,hi,0,ivory);
        for(const side of [-1,1]){
          const u=side*(diagonal?.76:.89),v0=u-.105,v1=u+.105;
          strip(v0,v1,lo,hi,.095,ribs);
          for(const v of [v0,v1])core.face(ribs,edge(v,lo),edge(v,lo,.095),edge(v,hi,.095),edge(v,hi));
          for(let h=lo+.43;h<hi-.07;h+=.48)strip(v0,v1,h,h+.022,.098,p.granite);
        }
        if(i<shaft.length-1){
          if(front)for(const side of [-1,1])strip(side<0?-1:.5,side<0?-.5:1,hi-.078,hi,.028,p.stone);
          else panel(core,p.stone,0,half(R)*2,hi-.078,hi,D+.028);
        }
      }
      if(front)panel(fine,text,0,1.24,6.10,19.48,2.358,2.071);
      const bd=diagonal?3.25*1.48/Math.SQRT2:3.25;
      const bw=diagonal?1.64:2.55;
      panel(fine,bronze,0,bw,1.36,2.90,bd+.034);
      for(const side of [-1,1])part(core,p.stone,side*(bw/2+.12),2.19,bd+.065,.25,2.25,.19);
      part(core,p.granite,0,1.26,bd+.09,bw+.2,.14,.22);
      if(!diagonal){
        for(const b of [fine,silhouette]){
          part(b,gilt,0,21.55,2.185,dialSize+.16,dialSize+.16,.10);
          panel(b,clock,0,dialSize,21.55-dialSize/2,21.55+dialSize/2,2.246);
        }
        for(const sx of [-.74,.74])for(const sy of [-.73,.73])fine.solid(gilt,bush,pt(sx,21.55+sy,2.257),[.092,.089,.035],rotation(a));
      }
      const c=capPoints[k],next=capPoints[(k+1)%8];
      for(const b of [core,silhouette]){
        b.box(ivory,c[0],Y+23.66,c[1],.31,1.60,.34,white,a);
        b.box(p.stone,c[0],Y+22.99,c[1],.44,.23,.46,white,a);
        b.box(ivory,c[0],Y+24.40,c[1],.43,.17,.46,white,a);
        b.beam(p.trim,[c[0],Y+23.39,c[1]],[next[0],Y+23.39,next[1]],.05,.05,true);
      }
      for(let j=1;j<4;j++){const [x,z]=mix(c,next,j/4);fine.beam(gilt,[x,Y+22.90,z],[x,Y+23.39,z],.03,.03,true);}
      // The stair drum is recessed so daylight is visible between the pavilion columns.
      if(k===0)ring(core,darkGlass,22.87,24.43,.61,.61,.52);
      const base=pt(0,26.67,0),end=pt(0,26.67,.69);
      if(!diagonal){
        for(const b of [core,silhouette]){b.beam(p.steel,base,end,.031,.031,true);b.solid(p.copper,bush,end,[.12,.13,.08],rotation(a));}
      }
    }
    for(const b of [core,silhouette]){
      b.beam(p.steel,[X,Y+25.65,Z],[X,Y+27.5,Z],.048,.048,true);
      b.box(p.granite,X,Y+25.75,Z,.50,.18,.50);
      b.beam(gilt,[X-.85,Y+27.13,Z-.08],[X+.86,Y+27.27,Z+.08],.036,.036,true);
      b.face(p.copper,[X-.8,Y+27.04,Z],[X-.23,Y+27.13,Z],[X-.23,Y+27.33,Z],[X-.80,Y+27.23,Z]);
    }
    const directions=mat(white,.50,.17,.34,{alphaTest:.35,side:THREE.DoubleSide,map:canvas(512,128,(g)=>{
      g.font='bold 106px '+font;g.textAlign='center';g.textBaseline='middle';
      [...'南东西北'].forEach((ch,i)=>{g.strokeStyle='#6c392a';g.lineWidth=8;g.strokeText(ch,64+i*128,65);g.fillStyle='#c85c47';g.fillText(ch,64+i*128,65);});
    })});
    for(const [i,k] of [0,1,3,2].entries()){
      const a=k*Math.PI/2,dx=Math.sin(a),dz=Math.cos(a),cx=X+.69*dx,cz=Z+.69*dz;
      const edge=(u,h)=>[cx+u*dz,Y+h,cz-u*dx];
      fine.beam(p.steel,[cx,Y+26.67,cz],[cx,Y+26.94,cz],.028,.028,true);
      fine.face(directions,edge(-.16,26.87),edge(.16,26.87),edge(.16,27.19),edge(-.16,27.19),white,
        [[i/4,0],[(i+1)/4,0],[(i+1)/4,1],[i/4,1]]);
    }
    silhouette.finish();
    const rnd=rng(8104),petals=rng(187),foliage=rng(216),flowers=mat(0xffca42,.80,0,.14),scarlet=mat(0xee4435,.84,0,.14);
    const leaf=A2.leafcards && mat(0xcad7a7,.93,0,.09,{map:A2.leafcards,alphaTest:.44,side:THREE.DoubleSide});
    for(let i=0;i<8;i++){
      const a=(i+.5)*Math.PI/4,x=X+6.55*Math.sin(a),z=Z+6.55*Math.cos(a);
      core.box(p.stone,x,Y+.20,z,3.45,.4,1.15,white,a);
      block(x,z,3.45,1.15,Y,.64,a);
      for(let j=0;j<13;j++){const dx=(rnd()-.5)*3,dz=(rnd()-.5)*.72;
        fine.solid(j%3?p.green:(i%3?flowers:scarlet),bush,[x+dx*Math.cos(a)+dz*Math.sin(a),Y+.49+rnd()*.12,z-dx*Math.sin(a)+dz*Math.cos(a)],[.28,.20,.27],rotation(rnd()*5),j%2?0xe2d6c1:white);}
      // Short sections leave generous gaps at the four approach axes.
      for(let j=0;j<(low?34:48);j++){
        const dx=(petals()-.5)*3,dz=(petals()-.5)*.7,cx=x+dx*Math.cos(a)+dz*Math.sin(a),cz=z-dx*Math.sin(a)+dz*Math.cos(a);
        fine.solid(i%3?flowers:scarlet,bush,[cx,Y+.67+petals()*.055,cz],[.097,.058,.091],rotation(petals()*twoPi));
      }
      const ends=[-.24,.24].map(d=>[X+5.46*Math.sin(a+d),Z+5.46*Math.cos(a+d)]);
      rail(fine,...ends,Y,p);
    }
    for(const [x,z] of [[56,455],[61,480],[95,481],[98,456]]){
      core.box(p.granite,x,Y+.05,z,1.55,.1,1.55);
      core.beam(p.wood,[x,Y,z],[x,Y+4.4,z],.16,.16,true);obstacle(x,z,.23,Y,5);
      for(let j=0;j<8;j++){const a=j*2.4,r=j*.26,h=4.6+rnd()*1.6,dx=r*Math.sin(a),dz=r*Math.cos(a);
        fine.beam(p.wood,[x,Y+2.6,z],[x+dx,Y+h,z+dz],.072,.072,true);
        core.solid(p.green,bush,[x+dx,Y+h,z+dz],[.96,.73,.9],rotation(a),j%3?0xdbe5cb:0xacc898);
        if(leaf)for(let n=0;n<(low?12:20);n++){
          const b=n*2.4,fx=x+dx+.95*Math.sin(b),fz=z+dz+.95*Math.cos(b),fy=Y+h+.8*(foliage()-.35),r=.44;
          const ux=r*Math.cos(b),uz=-r*Math.sin(b),u=(n%2)/2+.01,v=(Math.floor(n/2)%2)/2+.01;
          fine.face(leaf,[fx-ux,fy-.45,fz-uz],[fx+ux,fy-.45,fz+uz],[fx+ux+.18,fy+.51,fz+uz],[fx-ux+.18,fy+.51,fz-uz],white,[[u,v],[u+.48,v],[u+.48,v+.48],[u,v+.48]]);
        }}
    }
    for(const [x,z] of [[63,455],[96,459],[59,476],[94,480]])lamp(fine,p,x,Y,z);
    bench(fine,p,68,Y,455,0);bench(fine,p,88,Y,483,0);bench(fine,p,56,Y,475,-Math.PI/2);
    const sign=mat(white,.59,0,.28,{map:canvas(768,160,(g,w,h)=>{g.fillStyle='#305055';g.fillRect(0,0,w,h);g.fillStyle='#f6ebd6';g.font='54px sans-serif';g.fillText('← 洪崖洞     解放碑 →',48,78);g.font='27px sans-serif';g.fillText('Hongyadong             Jiefangbei',52,125);})});
    fine.beam(p.steel,[61,Y,458],[61,Y+2.83,458],.075,.075,true);obstacle(61,458,.12,Y,2.83);
    fine.box(p.steel,61,Y+2.57,458,2.2,.46,.09);
    fine.face(sign,[59.9,Y+2.34,458.051],[62.1,Y+2.34,458.051],[62.1,Y+2.80,458.051],[59.9,Y+2.80,458.051]);
    // The rear arcade follows the old retaining wall. Its two returns leave
    // the riverside street open, including the route east towards Hongyadong.
    const shops=new Batch(root,[76,Y+5,475]);shops.casts=false;
    const arcade=mat(0xe9dcca,.82,0,.19), mullion=mat(0x546469,.43,.36,.16);
    const shopGlass=mat(0x94b6be,.19,.25,.18,{transparent:true,opacity:.35,depthWrite:false});
    const display=mat(0xffe6b9,.76,0,.67,{emissiveIntensity:.27}),upperGlass=mat(0x91abb3,.32,.31,.32,{emissiveIntensity:.15});
    const names=['山城纸局','江声茶室','雾桥书屋','半坡花房','拾阶钟表','两江画室','石街灯铺','南岸绸庄'];
    const ink=['#15504c','#693d32','#323f52','#4b5034','#665340','#345768','#663e3d','#4a4b62'];
    const shopSigns=mat(white,.48,.12,.80,{map:canvas(768,1024,(g,w)=>{
      names.forEach((name,i)=>{
        const h=i*128;g.fillStyle=ink[i];g.fillRect(0,h,w,128);
        g.strokeStyle='#c6b893';g.lineWidth=3;g.strokeRect(10,h+7,w-20,114);
        g.fillStyle='#f6e7c8';g.textAlign='center';g.font='bold 78px '+font;g.fillText(name,w/2,h+86);
        g.font='16px serif';g.fillText(['STATIONERY','TEA HOUSE','BOOKSELLERS','FLORIST','WATCHMAKERS','GALLERY','LIGHTING','SILKS'][i],w/2,h+111);
      });
    })});
    const storePalette=[0xcbbda4,0xdbd0be,0xb5bfc1,0xd1bfb0],items=[0x64756d,0xc6a478,0x805c48,0xe9d5ad];
    function shopRow(x,z,yaw,count,offset,passage=-1){
      const co=Math.cos(yaw),si=Math.sin(yaw),width=8;
      for(let j=0;j<count;j++){
        const center=(j+.5)*width,id=(j+offset)%names.length;
        const pt=(u,h,d)=>[x+(center+u)*co+d*si,Y+h,z-(center+u)*si+d*co];
        const box=(m,u,h,d,w,t,depth,color=white)=>shops.box(m,...pt(u,h,d),w,t,depth,color,yaw);
        const pane=(m,u,lo,hi,d,w,uv)=>shops.face(m,pt(u-w/2,lo,d),pt(u+w/2,lo,d),pt(u+w/2,hi,d),pt(u-w/2,hi,d),white,uv);
        const height=9.3+((id+1)%3)*1.12;
        box(arcade,0,(4.4+height)/2,-1.38,width,height-4.4,2.76,storePalette[id%4]);
        for(const level of [5.0,7.7]){
          const top=Math.min(level+2.12,height-.35);
          box(upperGlass,0,(level+top)/2,.045,7.08,top-level,.085);
          for(let f=-3;f<=3;f++)box(mullion,f,(level+top)/2,.12,.064,top-level,.09);
          box(arcade,0,level-.06,.16,7.36,.16,.46);
          box(mullion,0,top-.42,.12,7.08,.055,.06);
        }
        box(arcade,0,height+.08,-.94,width+.04,.21,3.08);
        box(arcade,0,4.39,-1.0,width,.26,3.35);
        for(const u of [-3.85,3.85])box(arcade,u,2.13,.02,.30,4.26,.44);
        if(j===passage){
          for(const u of [-3.85,3.85]){const c=pt(u,0,.02);block(c[0],c[2],.30,.44,Y,4.26,yaw);}
          continue;
        }
        box(display,0,1.84,-2.24,7.75,3.60,.16,storePalette[(id+1)%4]);
        box(arcade,0,.07,-1.17,7.74,.14,2.32);
        for(const u of [-3.71,3.71])box(arcade,u,1.9,-1.08,.20,3.8,2.21);
        for(const side of [-1,1]){
          const u=side*2.34;box(mullion,u,.50,-1.17,2.15,.09,.72);
          for(let k=0;k<3;k++){
            const h=.4+((id+k)%4)*.19;
            box(display,u-.68+k*.65,.56+h/2,-1.21,.36,h,.34,items[(id+k)%4]);
          }
          box(display,u,3.14,-.93,1.69,.075,.19);
        }
        if(id%3===0 || id%3===2){
          for(const shelf of [.92,1.50,2.08]){
            box(mullion,2.25,shelf,-1.47,2.65,.055,.42);
            for(let k=0;k<9;k++)box(display,1.09+k*.28,shelf+.19,-1.45,.17,.32+(k%3)*.036,.18,items[(id+k)%4]);
          }
        }else{
          for(const u of [-2.35,2.35]){
            box(display,u,1.17,-1.08,.22,1.26,.21);
            const top=pt(u,1.93,-1.08);
            shops.solid(id%2?gilt:p.green,bush,top,[.35,.50,.25],rotation(yaw+.25));
          }
        }
        if(id%2){
          box(mullion,0,3.46,.35,7.55,.11,.92,id===3?0x78917b:0xa1aba3);
          box(display,0,3.39,.77,6.94,.052,.047);
        }
        pane(shopGlass,0,.16,3.48,-.075,7.40);
        for(const u of [-3.67,-1.47,-.72,.72,1.47,3.67])box(mullion,u,1.79,-.03,.055,3.34,.10);
        for(const h of [.23,2.37,3.46])box(mullion,0,h,-.03,7.38,.065,.10);
        for(const u of [-.13,.13])box(gilt,u,1.13,.038,.035,.41,.052);
        box(arcade,0,3.84,.13,7.63,.76,.38,storePalette[id%4]);
        const v0=1-(id+1)/8,v1=1-id/8;
        pane(shopSigns,0,3.54,4.13,.335,6.1,[[0,v0],[1,v0],[1,v1],[0,v1]]);
        const c=pt(0,0,-1.16);block(c[0],c[2],7.72,2.27,Y,4.28,yaw);
      }
    }
    shopRow(110,485.45,Math.PI,9,0);
    shopRow(102.85,452.6,-Math.PI/2,4,4,0);
    shopRow(39.90,484.7,Math.PI/2,4,2,3);
    // The bluff behind the street is taller than its shopfronts. Set back the
    // upper buildings on the existing podium so the first-person skyline reads
    // as city blocks while the shop eaves stay at two to three storeys.
    const cityGlass=mat(white,.38,.22,.42,{emissiveIntensity:.21,map:canvas(512,512,(g,w,h)=>{
      const r=rng(11254);
      for(let j=0;j<4;j++)for(let i=0;i<6;i++){
        const x=i*w/6,y=j*h/4,ww=w/6,hh=h/4,v=85+r()*39|0;
        const glass=g.createLinearGradient(x,y,x+ww,y+hh);
        glass.addColorStop(0,'rgb('+v+','+(v+22)+','+(v+33)+')');
        glass.addColorStop(1,'rgb('+(v-20)+','+(v+3)+','+(v+9)+')');
        g.fillStyle=glass;g.fillRect(x,y,ww,hh);
        if(r()<.33){g.fillStyle=r()<.55?'#b4b2a2':'#8d9ea0';g.fillRect(x+3,y+3,ww-6,hh*(.2+r()*.49));}
        g.fillStyle='#374b50';g.fillRect(x,y,3.2,hh);g.fillRect(x,y+hh*.72,ww,3);
        g.fillStyle='#b5bcb6';g.fillRect(x,y,ww,3.5);g.fillRect(x+ww*.5,y,2.4,hh);
      }
    })});
    cityGlass.map.wrapS=cityGlass.map.wrapT=THREE.RepeatWrapping;
    const skylineShops=new Batch(far,center);skylineShops.casts=false;
    function upperBlock(x,z,yaw,width,levels,start){
      const co=Math.cos(yaw),si=Math.sin(yaw),height=levels*2.85;
      const pt=(u,h,d)=>[x+u*co+d*si,Y+h,z-u*si+d*co];
      const box=(batch,m,u,h,d,w,t,depth)=>batch.box(m,...pt(u,h,d),w,t,depth,white,yaw);
      for(const b of [shops,skylineShops]){
        box(b,arcade,0,start+height/2,-1.55,width,height,3.1);
        for(const side of [-1,1])box(b,p.stone,side*(width/2-.22),start+height/2,.055,.42,height,.18);
        b.face(cityGlass,pt(-width/2+.45,start+.25,.105),pt(width/2-.45,start+.25,.105),
          pt(width/2-.45,start+height-.35,.105),pt(-width/2+.45,start+height-.35,.105),white,
          [[0,0],[width/12,0],[width/12,levels/4],[0,levels/4]]);
        box(b,arcade,0,start+height-.11,-1.37,width+.37,.42,3.65);
      }
      for(let j=1;j<levels;j++)box(shops,mullion,0,start+j*2.85,.16,width-.79,.12,.23);
      box(shops,mullion,width*.17,start+height+.48,-1.9,width*.38,.83,1.35);
    }
    upperBlock(103.6,474.3,-Math.PI/2,17.4,8,9.0);
    upperBlock(103.9,487.0,-Math.PI/2,7.8,10,9.2);
    upperBlock(89,487.25,Math.PI,19.4,11,9.8);
    upperBlock(63.7,488.15,Math.PI,13.5,6,10.0);
    skylineShops.finish();
    shops.finish();
    core.finish();fine.finish();guardNearby(lod);return [lod];
  }
  function theatre(){
    const p=materials(),Y=6.4,desk=Y+1.2;
    const [lod,root,far]=tiers('theatre',[246,16,185],low?101:164);
    const silhouette=new Batch(far,[246,16,185],0,null,'theatreSilhouette');silhouette.casts=false;
    const core=new Batch(root,[246,16,185],0,A2.r6c_theatre,'theatreEnvelope'),fine=new Batch(root,[246,10,185],low?87:135);
    core.box(p.concrete,238,Y-4.09,187.5,138,8,71);
    core.box(p.pave,238,Y-.045,187.5,138,.09,71);
    core.box(p.granite,238,.34,223.04,138,1.1,.18);
    core.box(p.stone,238,Y-.26,223.055,138,.28,.21);
    for(let x=170;x<307;x+=4.1)fine.box(p.granite,x,3.46,223.016,.045,5.03,.06);
    floor('theatre-quay',rect(169,152,307,223),Y);
    // Connect the terrace to the existing shared pavement west of the elevated ramp.
    const route=[[151,139.8],[154,143.6],[164,147.7],[176,152]];
    const edges=route.map(([x,z],i)=>{
      if(i===route.length-1)return [[173,Y,152],[179,Y,152]]; // Share the quay edge.
      const prev=route[Math.max(0,i-1)],next=route[i+1];
      const length=Math.hypot(next[0]-prev[0],next[1]-prev[1]);
      const dx=-(next[1]-prev[1])*1.9/length,dz=(next[0]-prev[0])*1.9/length;
      return [[x+dx,Y,z+dz],[x-dx,Y,z-dz]];
    });
    for(let i=1;i<edges.length;i++){
      const [a,d]=edges[i-1],[b,c]=edges[i],corners=[a,b,c,d];
      core.face(p.pave,a,b,c,d);
      for(const [u,v] of [[a,b],[c,d]]){
        core.face(p.stone,[u[0],Y-3,u[2]],[v[0],Y-3,v[2]],v,u);
        if(i>1)rail(fine,[u[0],u[2]],[v[0],v[2]],Y,p);
      }
      floor('theatre-approach',corners.map(q=>[q[0],q[2]]),Y);
    }
    for(const [a,b] of [[[173,152],[169,152]],[[169,152],[169,223]],[[169,223],[307,223]],[[307,223],[307,152]],[[307,152],[179,152]]])rail(fine,a,b,Y,p);
    for(let i=0;i<8;i++){
      const z0=157+.32*i,z1=204-.32*i,x0=201+.32*i,x1=296-.32*i,h=Y+(i+1)*.15;
      core.box(i===7?p.pave:p.stone,(x0+x1)/2,h-.075,(z0+z1)/2,x1-x0,.15,z1-z0);
      floor('theatre-stair-'+i,rect(x0,z0,x1,z1),h);
    }
    const glassPattern=canvas(512,512,(g,w,h)=>{
      const r=rng(883);for(let row=0;row<4;row++)for(let col=0;col<4;col++){
        const dx=col*128,dy=row*128,k=Math.floor(r()*15),grad=g.createLinearGradient(dx,dy,dx+90,dy+140);
        grad.addColorStop(0,'rgb('+(187+k)+','+(216+k)+','+(204+k)+')');grad.addColorStop(.6,'#adcfc7');grad.addColorStop(1,'#91bab2');
        g.fillStyle=grad;g.fillRect(dx,dy,128,128);g.fillStyle='#789b94';g.fillRect(dx,dy,2,128);g.fillRect(dx,dy,128,2);
        g.fillStyle='rgba(241,255,251,.42)';g.fillRect(dx+2,dy+2,2,124);
      }
    });glassPattern.wrapS=glassPattern.wrapT=THREE.RepeatWrapping;
    const glow=canvas(256,256,(g,w,h)=>{
      const r=rng(2708);
      for(let y=0;y<2;y++)for(let x=0;x<4;x++){
        const t=Math.round(182+12*r()),row=y*128,grad=g.createLinearGradient(0,row,0,row+128);
        grad.addColorStop(0,'rgb(151,170,157)');grad.addColorStop(.09,'rgb(208,226,214)');
        grad.addColorStop(.62,'rgb('+t+','+(t+10)+','+(t+3)+')');grad.addColorStop(1,'rgb(161,184,169)');
        g.fillStyle=grad;g.fillRect(x*64,row,64,128);g.fillStyle='rgba(50,82,69,.22)';g.fillRect(x*64,row,1.5,128);
      }
    });glow.wrapS=glow.wrapT=THREE.RepeatWrapping;
    const skin=mat(0x9cc9bd,.23,.25,.72,{map:glassPattern,emissive:0xa2e7bd,emissiveMap:glow,emissiveIntensity:.14,envMapIntensity:1.1,side:THREE.DoubleSide,transparent:true,opacity:.86});
    skin.forceSinglePass=true;
    const endGlass=mat(0x83afa4,.31,.23,.34,{map:glassPattern,emissive:0x82c8ae,emissiveMap:glassPattern,emissiveIntensity:.22,side:THREE.DoubleSide});
    const distantGlass=mat(0x9cc9bd,.43,.15,.72,{map:glassPattern,emissive:0xa2e7bd,emissiveMap:glow,side:THREE.DoubleSide});
    const reveal=mat(0x344f4e,.68,.18,.09),edge=mat(0x809e94,.41,.43,.23),roof=mat(0xa1baaf,.57,.25,.24);
    const clear=mat(0xc1d6d2,.14,.13,.055,{transparent:true,opacity:.21,depthWrite:false});
    const inside=mat(0xc09765,.63,0,.40);
    // Straight through the lower foyer to the glass doors on the river terrace.
    const left=215,right=279,front=162.9,back=197.4;
    core.box(p.pave,247,desk+.026,180.15,64,.052,back-front);
    core.box(reveal,247,desk+4.62,180.15,64,.38,back-front);
    core.box(inside,247,desk+1.78,178,42,3.56,.33);
    for(const x of [left,right]){
      const width=(back-front)/12,side=x===left?-1:1;
      for(const [a,b] of (side<0?[[front,front+3*width],[front+7*width,back]]:[[front,back]]))
        core.box(p.stone,x,desk+.12,(a+b)/2,.34,.24,b-a);
      core.box(p.concrete,x,desk+4.32,180.15,.38,.43,back-front);
      block(x,180.15,.34,back-front,desk,4.4);
      for(let j=0;j<12;j++){
        const z=front+(j+.5)*width;
        fine.box(p.trim,x,desk+2.12,z-width/2,.16,4.15,.094);
        if(side===-1 && j>=3 && j<=6){
          for(const dz of [-width/4,width/4]){
            fine.box(clear,x,desk+1.14,z+dz,.053,2.24,width/2-.075);
            fine.box(p.trim,x,desk+.10,z+dz,.12,.16,width/2-.04);
            fine.beam(p.trim,[x-.125,desk+.83,z+dz+.34],[x-.125,desk+1.38,z+dz+.34],.024,.024,true);
          }
          fine.box(p.steel,x,desk+2.28,z,.18,.13,width);
          fine.box(clear,x,desk+3.22,z,.075,1.72,width-.10);
        }else{
          fine.box(clear,x,desk+2.16,z,.075,3.94,width-.10);
          fine.box(p.steel,x,desk+2.52,z,.12,.068,width);
        }
      }
    }
    const westEntry=front+5*(back-front)/12;
    core.box(edge,left-1.95,desk+3.68,westEntry,4.4,.24,16.8);
    for(const z of [westEntry-7.3,westEntry+7.3]){
      fine.beam(p.trim,[left-.07,desk+4.45,z],[left-3.95,desk+3.82,z],.057,.057,true);
      fine.box(p.lamp,left-2.6,desk+3.54,z,.11,.045,2.2);
    }
    for(const z of [front,back]){
      const dir=z===front?-1:1;
      const counterZ=z-dir*6.3;
      fine.box(p.wood,247,desk+.52,counterZ,8.5,1.04,1.12);
      fine.box(p.stone,247,desk+1.08,counterZ,8.72,.11,1.28);
      fine.box(p.dark,247,desk+.095,counterZ+dir*.57,8.44,.12,.04);
      for(const cx of [244.8,247.4,249.7]){
        fine.box(p.steel,cx,desk+1.29,counterZ,.13,.31,.15);
        fine.box(p.dark,cx,desk+1.47,counterZ,.58,.35,.085);
        fine.box(inside,cx,desk+1.47,counterZ+dir*.048,.49,.28,.023);
      }
      for(let cx=235;cx<261;cx+=4.0){
        fine.box(p.wood,cx,desk+2.15,178+dir*.22,.18,4.3,.23);
        fine.box(p.lamp,cx+1,desk+3.06,178+dir*.27,1.62,.065,.12);
      }
      wall([left,z],[right,z],desk,desk+4.62);
      for(let x=left;x<right;x+=4){
        fine.box(p.trim,x,desk+2.12,z,.10,4.24,.15);
        if(x>=239 && x<255){
          fine.box(p.dark,x+2,desk+2.36,z,4,.15,.19);
          for(let i=0;i<4;i++){
            const cx=x+(i+.5);fine.box(clear,cx,desk+1.13,z, .94,2.24,.047);
            fine.box(p.steel,cx-.48,desk+1.13,z,.045,2.27,.11);
            fine.box(p.steel,cx,desk+.09,z,1,.13,.10);
            fine.beam(p.trim,[cx+.32,desk+.77,z+dir*.11],[cx+.32,desk+1.36,z+dir*.11],.022,.022,true);
          }
          fine.box(clear,x+2,desk+3.32,z,3.89,1.74,.05);
        } else {
          fine.box(clear,x+2,desk+2.12,z,3.90,4.18,.05);
          fine.box(edge,x+2,desk+2.54,z,4,.065,.13);
        }
      }
      core.box(p.steel,247,desk+3.74,z+dir*1.94,24,.24,4.36);
      core.box(edge,247,desk+3.90,z+dir*1.94,24.25,.12,4.52);
      for(const x of [237,242,252,257]){
        fine.beam(p.trim,[x,desk+4.49,z],[x,desk+3.91,z+dir*3.86],.043,.043,true);
        fine.box(p.lamp,x,desk+3.596,z+dir*2.52,2.2,.045,.14);
      }
      for(let x=218;x<279;x+=7){
        core.beam(p.stone,[x,desk,z-dir*2.5],[x,desk+4.45,z-dir*2.5],.23,.23,true);
        fine.box(p.lamp,x+1.8,desk+4.37,z-dir*2.5,2.8,.1,.20);
      }
    }
    const title=mat(0xfff4cc,.55,.10,.77,{map:canvas(1024,128,(g,w,h)=>{g.fillStyle='#314a48';g.fillRect(0,0,w,h);g.textAlign='center';g.fillStyle='#f5e8cc';g.font='bold 100px '+font;g.fillText('重 庆 大 剧 院',w/2,102);})});
    const westSign=(s,h)=>[left-4.18,desk+h,westEntry+s];
    core.box(p.dark,left-4.11,desk+3.86,westEntry,.12,.61,8.2);
    fine.face(title,westSign(-4.1,3.56),westSign(4.1,3.56),westSign(4.1,4.16),westSign(-4.1,4.16));
    for(const z of [front-4.23,back+4.23]){
      const sg=z<170?-1:1,q=(dx,h)=>[247+sg*dx,desk+h,z];
      fine.face(title,q(-5.7,3.53),q(5.7,3.53),q(5.7,4.52),q(-5.7,4.52));
    }
    // Each auditorium section has a kinked roof ridge, a sloping prow and a
    // recessed, louvred end. The roof and side glazing follow the actual pitch.
    const bays=[
      [163,6.4,218,274,11,4],[169.6,6.2,210,286,16,7],
      [176.1,7.0,204,294,22,10],[183.5,6.7,207,289,24,9],
      [190.6,6.4,212,283,18,7],[197.3,4.5,221,276,12,4],
    ];
    silhouette.box(p.concrete,238,Y-4.00,187.5,138,8,71);
    silhouette.box(p.stone,248.5,Y+.56,180.5,95,1.12,47);
    silhouette.box(endGlass,247,desk+2.27,180.15,64,4.54,34.5);
    for(const [row,[z,d,x0,x1,h,lean]] of bays.entries()){
      const base=desk+4.57;
      for(const x of [x0+lean+1,x1-lean-1]){
        const foot=x+(x<248?1:-1);
        core.beam(p.concrete,[foot,desk,z+d/2],[x,base+.05,z+d/2],.64,.82);
        obstacle(foot,z+d/2,.55,desk,4.54);
      }
      const profile=[[x0+lean,base],[x1-lean*.52,base],[x1,base+h*.58],[x1-6,base+h*.62],[x1-18,base+h*.92],[x0+16,base+h],[x0,base+h*.80]];
      const pt=(i,side)=>[profile[i][0],profile[i][1]+(side?0.22:0),z+side*d];
      for(const side of [0,1]){
        const ps=profile.map((_,i)=>pt(i,side)),uv=P=>[P[0]/6.4,P[1]/5.2];
        for(let i=1;i<ps.length-1;i++){
          const a=ps[0],b=ps[i],c=ps[i+1],tex=[uv(a),uv(b),uv(c),uv(c)],color=row%2?0xd0e5d5:0xffffff;
          core.face(skin,a,b,c,c,color,tex);silhouette.face(distantGlass,a,b,c,c,color,tex);
        }
        // Intersect a family of inclined mullions with the convex faces.
        const coord=P=>P[0]+.29*(P[1]-base);
        for(let mark=Math.floor(x0/2)*2;mark<x1+h;mark+=2.8){
          const hits=[];for(let i=0;i<ps.length;i++){const a=ps[i],b=ps[(i+1)%ps.length],u=coord(a),v=coord(b);if((u<mark)!==(v<mark))hits.push(mix(a,b,(mark-u)/(v-u)));}
          if(hits.length===2){for(const p of hits)p[2]+=side?.05:-.05;fine.beam(edge,hits[0],hits[1],.07,.09);}
        }
      }
      core.face(reveal,pt(0,0),pt(1,0),pt(1,1),pt(0,1));
      for(let y=base+1.9;y<base+h*.67;y+=3.3){
        const w=x1-x0-2*lean-4;
        fine.box(edge,(x1+x0)/2,y,z+d*.5,w,.19,d-.32);
      }
      for(let i=1;i<profile.length;i++){
        const j=(i+1)%profile.length,a=pt(j,0),b=pt(j,1),c=pt(i,1),d2=pt(i,0),l=Math.hypot(c[0]-b[0],c[1]-b[1]);
        const end=i===1||i===6,tex=[[0,0],[d/5,0],[d/5,l/5],[0,l/5]];
        for(const bch of [core,silhouette])bch.face(end?endGlass:roof,a,b,c,d2,white,tex);
        core.beam(edge,a,d2,.12,.15);core.beam(edge,b,c,.12,.15);
        if(end){for(let s=.1;s<.95;s+=1.15/l){
          const f=mix(a,d2,s),g=mix(b,c,s);f[2]+=.35;g[2]-=.35;
          fine.beam(reveal,f,g,.34,.41);f[1]+=.17;g[1]+=.17;fine.beam(edge,f,g,.10,.46);
        }}
      }
    }
    // Low turf banks rise towards the water, behind a stone retaining kerb.
    const grassMap=canvas(256,256,(g,w,h)=>{
      const random=rng(688);g.fillStyle='#74835b';g.fillRect(0,0,w,h);
      for(let i=0;i<9400;i++){
        g.fillStyle=['#526744','#879367','#626e4a','#a1a477'][i%4];
        g.fillRect(random()*w,random()*h,.65+random()*.8,1.2+random()*3.7);
      }
    });
    grassMap.wrapS=grassMap.wrapT=THREE.RepeatWrapping;
    const turf=mat(0xe0e1bc,.96,0,.06,{map:grassMap});turf.userData.metre=.9;
    for(const x of [199,285]){
      core.box(p.stone,x,Y+.19,212,19,.38,4.2);
      const a=[x-9.31,Y+.40,210.08],b=[x-9.31,Y+.87,213.92],c=[x+9.31,Y+.87,213.92],d=[x+9.31,Y+.40,210.08];
      core.face(turf,a,b,c,d);
      for(const [u,v] of [[a,b],[b,c],[c,d]])core.face(turf,[u[0],Y+.38,u[2]],[v[0],Y+.38,v[2]],v,u);
      block(x,212,19,4.2,Y,.87);
    }
    for(const x of [195,217,272,299]){lamp(fine,p,x,Y,219);lamp(fine,p,x,Y,154);}
    for(const x of [205,288])bench(fine,p,x,Y,216,Math.PI);
    for(let i=0;i<3;i++){
      const x=193+i*2.4,z=182;
      core.beam(p.trim,[x,Y,z],[x,Y+9-i*.38,z],.063,.063,true);
      fine.box(p.granite,x,Y+.11,z,.4,.22,.4);obstacle(x,z,.14,Y,9);
      const y=Y+8.6-i*.38;
      fine.face(i===1?edge:p.copper,[x,y-1.18,z],[x+1.75,y-1.32,z+.25],[x+1.75,y-.17,z+.25],[x,y,z]);
    }
    core.finish();fine.finish();silhouette.finish();guardNearby(lod);return [lod];
  }
  function bridge(){
    if(new URLSearchParams(location.search).get('bridge2')==='1')return;
    const p=materials(),X=395,Z=318,deck=26.25;
    const lod=new THREE.LOD(),root=new THREE.Group(),distant=new THREE.Group();
    // Both children author vertices in world coordinates. Give the LOD an
    // eye-distance origin midway along the river crossing.
    lod.name='r6c-bridge';lod.position.set(X,deck,294);lod.layers.enable(1);
    for(const child of [root,distant]){child.position.copy(lod.position).multiplyScalar(-1);child.userData.mobile=low;}
    lod.addLevel(root,0);lod.addLevel(distant,low?205:217,.07);scene.add(lod);
    // Distance to the crossing, including both bridgeheads. A viewer across
    // the river sees its outline, a walker at either end sees local fittings.
    const viewer=v();
    lod.update=camera=>{
      camera.getWorldPosition(viewer);
      const dz=Math.max(0,112-viewer.z,viewer.z-466),dy=Math.max(0,-8-viewer.y,viewer.y-128);
      const limit=(low?59:82)+(root.visible?9:0);
      root.visible=camera.layers.mask!==2 && Math.hypot(viewer.x-X,dz,dy)<limit;distant.visible=!root.visible;
    };
    const trussOn=new URLSearchParams(location.search).get('truss')!=='0';
    const skyline=new Batch(distant,[X,deck,Z],0,trussOn?A2.r6c_bridge:null,'bridgeSkyline');
    skyline.casts=false;
    const core=new Batch(root,[X,60,Z],0,A2.r6c_bridge,'bridgeTower'),detail=new Batch(root,[X,63,Z],low?90:150);
    const red=mat(0xf27843,.52,.19,.77,{emissive:0xed6d32,emissiveIntensity:.33});
    const oxide=mat(0xb45634,.67,.18,.41,{emissive:0xd96934,emissiveIntensity:.14});
    const edgeLight=mat(0xbd7c60,.48,.15,.9,{emissive:0xff9350});
    const sheath=mat(0xb97058,.45,.26,.65,{emissive:0xffac80}),aviation=mat(0xff4e2b,.27,.14,2.9);
    const towerLight=mat(0xe8e5da,.82,0,.72,{map:p.concrete.map,emissive:0xf3dbb0});towerLight.userData.metre=2;
    const towerEdge=mat(0xe8e5da,.82,0,.34,{map:p.concrete.map,emissive:0xe7ccb3});towerEdge.userData.metre=2;
    const towerSide=i=>i%4===0?towerLight:i%2?towerEdge:p.concrete;
    const levels=[[-6,4.8,5.25,6.1],[3,6.4,5.35,6.85],[11.5,10.7,4.85,7.52],[25.6,15.85,4.62,7.88],
      [35,15.43,3.80,6.84],[49,12.63,2.88,5.36],[66,8.65,2.02,3.95],[84,4.4,1.72,2.89],
      [96,1.86,1.53,2.53],[107,1.19,1.15,2.08],[118,.77,.79,1.58],[127,.44,.45,.81]];
    const section=(y,sg)=>{
      let i=1;while(i<levels.length-1 && levels[i][0]<y)i++;
      const l=levels[i-1],r=levels[i],t=(y-l[0])/(r[0]-l[0]);
      const [,cx,rx,rz]=mix(l,r,t);
      return [[-.66,1],[.66,1],[1,.66],[1,-.66],[.66,-1],[-.66,-1],[-1,-.66],[-1,.66]].map(([x,z])=>[X+sg*cx+x*rx,y,Z+z*rz]);
    };
    for(const sg of [-1,1]){
      for(let k=1;k<levels.length;k++){
        const a=section(levels[k-1][0],sg),b=section(levels[k][0],sg);
        for(let i=0;i<8;i++)skyline.face(towerSide(i),a[i],a[(i+1)%8],b[(i+1)%8],b[i]);
      }
      for(let y=-6;y<127;y+=2.5){
        const top=Math.min(127,y+2.5),a=section(y,sg),b=section(top,sg);
        for(let i=0;i<8;i++){
          const j=(i+1)%8;core.face(towerSide(i),a[i],a[j],b[j],b[i]);
          if(y>3 && y<110)detail.beam(p.granite,a[i],a[j],.027,.026);
        }
      }
      const x=X+sg*15.8,z=Z+7.88;
      detail.box(p.granite,x,deck+1.07,z,1.02,2.16,.14);
      detail.box(p.steel,x,deck+1.045,z+.085,.84,1.99,.063);
      for(let j=0;j<7;j++)detail.box(p.dark,x,deck+1.51+j*.052,z+.124,.52,.019,.024);
      detail.box(p.trim,x+.29,deck+1.02,z+.15,.12,.036,.075);
      detail.box(p.lamp,x,deck+2.35,z,.26,.12,.18);
      core.beam(p.steel,[X+sg*.45,126.85,Z],[X+sg*.45,127.45,Z],.11,.11,true);
      core.solid(aviation,bush,[X+sg*.45,127.6,Z],[.17,.21,.17]);
    }
    // Elliptical waterline caisson and the solid web where the two legs join.
    const pier=[[-8,14.4,9.55],[.65,15.40,10.40],[1.05,16.10,10.85],[4.68,16.10,10.85],
      [4.96,15.85,10.60],[5.10,11.65,7.25],[8.82,12.48,7.36],[10.05,12.55,7.37]];
    const ellipse=([h,rx,rz],i)=>[X+rx*Math.sin(twoPi*i/40),h,Z+rz*Math.cos(twoPi*i/40)];
    for(const batch of [core,skyline]){
      for(let k=1;k<pier.length;k++)for(let i=0;i<40;i++){
        const a=ellipse(pier[k-1],i),b=ellipse(pier[k-1],i+1),c=ellipse(pier[k],i+1),d=ellipse(pier[k],i);
        batch.face(k===3?p.stone:towerEdge,a,b,c,d);
        if(k===pier.length-1)batch.face(p.concrete,d,c,[X,pier[k][0],Z],[X,pier[k][0],Z]);
      }
      for(const z of [143,428]){
        batch.box(p.concrete,X,9.6,z,21.55,.92,6.45);
        for(const side of [-1,1])batch.box(p.steel,X+side*9.75,10.34,z,1.86,.60,2.5);
      }
    }
    // The anchorage chamber closes the needle eye; the stays bear on its two noses.
    const nose=(y,r,d)=>[[-r,y,Z+d],[r,y,Z+d],[r,y,Z-d],[-r,y,Z-d]].map(([x,y,z])=>[X+x,y,z]);
    const spine=[[84,.08,1.2],[89,3.5,2.42],[96,2.8,2.42],[110,1.63,2.12],[124,.62,1.12]];
    for(let i=1;i<spine.length;i++){
      const a=nose(...spine[i-1]),b=nose(...spine[i]);
      for(let j=0;j<4;j++)for(const batch of [core,skyline])batch.face(j%2?p.concrete:towerLight,a[j],a[(j+1)%4],b[(j+1)%4],b[j]);
    }
    let fittings;
    for(const sg of [-1,1]) for(let k=0;k<9;k++){
      const z=Z+sg*(17+k*(sg<0?17.6:12.2)),a=[X,26.54,z],b=[X,88+k*4.30,Z+sg*(2.38-Math.max(0,k-3)*.21)];
      core.beam(sheath,a,b,.108,.108,true);
      skyline.beam(sheath,a,b,.19,.19);
      core.beam(p.steel,mix(a,b,.959),b,.193,.193,true);
      if(k%3===0)fittings=new Batch(root,[X,deck,z+sg*(sg<0?17.6:12.2)],low?57:89);
      fittings.box(oxide,X,26.40,z,.55,.56,1.7);
      fittings.beam(p.steel,a,mix(a,b,.050),.218,.218,true);
      for(const t of [.012,.040,.064])fittings.beam(p.trim,mix(a,b,t),mix(a,b,t+.0026),.236,.236,true);
      fittings.beam(p.steel,[X,26.55,z-sg*.90],mix(a,b,.061),.052,.052,true);
      fittings.box(p.lamp,X,26.73,z+sg*.49,.23,.07,.16);
      for(const s of [-1,1])for(const r of [-.52,.52])fittings.beam(p.trim,[X+s*.2,26.67,z+r],[X+s*.2,26.74,z+r],.047,.047,true);
      if(k%3===2)fittings.finish();block(X,z,.55,1.72,26.08,.86);
    }
    core.finish();detail.finish();
    const start=132,bays=34,span=(430-start)/bays,bottom=11.42,top=24.82;
    const frame=new Batch(root,[X,18,Z]);frame.casts=false;
    for(let first=0;first<bays;first+=5){
      const last=Math.min(bays,first+5),z0=start+first*span,z1=start+last*span;
      const center=[X,22,(z0+z1)/2],near=new Batch(root,center,low?54:88);
      if(trussOn){
        for(const side of [-1,1]){
          const x=X+side*9.75;
          skyline.box(edgeLight,x+side*.86,top+.85,(z0+z1)/2,.075,.105,z1-z0);
          for(const h of [bottom,top]){
            frame.box(red,x,h,(z0+z1)/2,1.55,1.67,z1-z0);
            skyline.box(red,x,h,(z0+z1)/2,1.70,1.83,z1-z0);
            for(const f of [-1,1])frame.box(red,x,h+f*.84,(z0+z1)/2,1.76,.15,z1-z0);
          }
          for(let j=first;j<last;j++){
            const z=start+j*span,zb=z+span,H=j%2?top:bottom,K=j%2?bottom:top;
            frame.beam(red,[x,H,z],[x,K,zb],1.21,1.51);
            skyline.beam(red,[x,H,z],[x,K,zb],1.31,1.58);
            if(j%2===0)frame.beam(oxide,[x,top,z],[x,bottom,z],.46,.61);
            frame.box(oxide,x-side*.34,bottom+2.02,z+span/2,.12,.18,span);
            if(j%2===0)frame.box(edgeLight,x+side*.825,bottom+.72,z,.13,.20,.46);
            for(const h of [bottom,top]){
              const plateX=x+side*.85,direction=h===bottom?1:-1;
              near.box(red,plateX,h,z,.15,1.70,2.24);
              const ends=[-1,1].map(s=>[plateX+side*.079,h+direction*.71,z+s*1.36]);
              const tip=[plateX+side*.079,h+direction*1.92,z];
              near.face(red,ends[0],ends[1],tip,tip);near.face(red,ends[1],ends[0],tip,tip);
              for(const dy of [-.46,.46])for(const dz of [-.62,-.30,.30,.62]){
                near.beam(p.copper,[plateX+side*.07,h+dy,z+dz],[plateX+side*.13,h+dy,z+dz],.052,.052,true);
              }
            }
          }
        }
        for(let j=first;j<last;j++){
          const z=start+j*span;frame.box(oxide,X,bottom,z,19.6,1.04,.88);
          frame.beam(oxide,[X-9.6,bottom+.2,z],[X+9.6,bottom+.2,z+span],.24,.32);
        }
        // Lower rail deck, transverse floor girders and its inspection parapets
        // are visible between the diagonals even in the opposite-bank LOD.
        for(const batch of [frame,skyline]){
          batch.box(oxide,X,bottom+.12,(z0+z1)/2,18.86,.54,z1-z0);
          for(const side of [-1,1])batch.box(red,X+side*8.72,bottom+1.68,(z0+z1)/2,.16,.50,z1-z0);
        }
        for(const dx of [-4.3,4.3]){
          frame.box(p.granite,X+dx,bottom+.55,(z0+z1)/2,3.1,.70,z1-z0);
          for(const rail of [-.718,.718])frame.box(p.steel,X+dx+rail,bottom+.99,(z0+z1)/2,.105,.16,z1-z0);
          for(let z=z0+.44;z<z1;z+=1.42)near.box(p.stone,X+dx,bottom+.93,z,2.22,.09,.22);
        }
      }
      near.finish();
    }
    frame.finish();
    const zinc=mat(0xc8cece,.48,.48,.18,{map:canvas(192,192,(g,w,h)=>{
      const r=rng(4302);g.fillStyle='#d4d8d8';g.fillRect(0,0,w,h);
      for(let k=0;k<2300;k++){const n=172+(r()*70|0);g.fillStyle='rgba('+n+','+n+','+n+',.42)';g.fillRect(r()*w,r()*h,r()*2.3+.4,.8);}
    })});zinc.map.wrapS=zinc.map.wrapT=THREE.RepeatWrapping;zinc.userData.metre=.74;
    const reflector=mat(0xffad56,.34,.16,.72,{emissive:0xff832c,emissiveIntensity:.12});
    const abutment=mat(white,.59,.31,.24,{map:canvas(1024,220,(g,w,h)=>{g.fillStyle='#3c4441';g.fillRect(0,0,w,h);g.fillStyle='#d9c391';g.textAlign='center';g.font='bold 94px '+font;g.fillText('千厮门嘉陵江大桥',512,113);g.font='35px serif';g.fillText('QIANSIMEN JIALING RIVER BRIDGE',512,180);})});
    const spans=new Map([[-1,[]],[1,[]]]);
    for(const [a,b] of W.bridgeGuards||[]){
      const runs=spans.get(Math.sign(a[0]-X)),last=runs.at(-1),lo=Math.min(a[2],b[2]),hi=Math.max(a[2],b[2]);
      if(last && Math.abs(last[1]-lo)<.12)last[1]=hi;else runs.push([lo,hi]);
    }
    if(!W.bridgeGuards)for(const runs of spans.values())runs.push([122,462]);
    for(const [side,runs] of spans)for(const [lo,hi] of runs)for(let start=lo;start<hi-.01;start+=34){
      const end=Math.min(start+34,hi),section=new Batch(root,[X,deck,(start+end)/2],low?59:103);
      {
        const outside=z=>X+side*(raisedSection({rd:{flat:true},z},side).outer+.06);
        const inner=X+side*6.80;
        for(let z=start;z<end;z+=2.0){
          const x=outside(z);
          section.box(p.steel,x,deck+.50,z,.078,.99,.10);
          section.box(p.trim,x,deck+.076,z,.18,.12,.21);
          for(const d of [.45,.88,1.32,1.75])if(z+d<end)section.box(p.steel,outside(z+d),deck+.49,z+d,.028,.82,.032);
          for(const dz of [-.065,.065])section.box(p.steel,x-side*.07,deck+.14,z+dz,.04,.025,.035);
        }
        const joints=[start,...[432,437,447,452].filter(z=>side<0 && z>start && z<end),end];
        for(let i=1;i<joints.length;i++){
          const a=joints[i-1],b=joints[i],x=outside(a),to=outside(b);
          for(const [h,r] of [[1.033,.042],[.88,.032],[.18,.031]])section.beam(p.trim,[x,deck+h,a],[to,deck+h,b],r,r,true);
          section.beam(p.lamp,[x+side*.042,deck+.91,a],[to+side*.042,deck+.91,b],.018,.018);
        }
        // A pressed-steel W-beam separates the traffic side. Leave the old
        // crossing openings at the ends and at intermediate pedestrian gates.
        for(const [ga,gb] of [[134,209],[212,284],[287,376],[379,437],[439,448]]){
          const a=Math.max(start,ga),b=Math.min(end,gb);if(b-a<.02)continue;
          const wave=[[.44,-.045],[.48,.048],[.55,.10],[.63,0],[.72,.10],[.78,.05],[.81,-.045]];
          for(let i=1;i<wave.length;i++){
            const [h,u]=wave[i-1],[H,U]=wave[i],x=inner+side*u,xx=inner+side*U;
            const face=[[x,deck+h,a],[x,deck+h,b],[xx,deck+H,b],[xx,deck+H,a]];
            section.face(zinc,...(side<0?face:[...face].reverse()));
            section.face(p.steel,...(side<0?[...face].reverse():face));
          }
          for(let z=a+.25;z<b-.04;z+=2.25){
            section.box(p.steel,inner-side*.11,deck+.40,z,.12,.79,.13);
            section.box(p.granite,inner-side*.11,deck+.04,z,.24,.08,.26);
            section.box(p.dark,inner-side*.02,deck+.62,z,.16,.22,.18);
            for(const h of [.55,.72])section.beam(p.steel,[inner+side*.096,deck+h,z],[inner+side*.12,deck+h,z],.036,.036,true);
            section.box(p.dark,inner+side*.105,deck+.73,z+.13,.03,.095,.14);
            section.box(reflector,inner+side*.125,deck+.73,z+.13,.020,.063,.102);
            for(const dz of [-.078,.078])section.box(p.trim,inner-side*.185,deck+.093,z+dz,.044,.028,.044);
          }
          wall([inner,a],[inner,b],deck-.12,deck+.81);
        }
        // The road lamps already sit on the outer parapet. Fit inspection boxes
        // around the existing poles so the promenade retains its clear width.
        for(const [sample,sign] of W.rampLamps||[]){
          if(!sample.rd.flat || sign!==side || sample.z<start || sample.z>=end)continue;
          const pole=X+side*9.15;
          section.box(p.steel,pole,deck+.58,sample.z,.25,.63,.24);
          section.box(p.granite,pole-side*.131,deck+.58,sample.z,.018,.44,.16);
          section.box(p.lamp,pole-side*.14,deck+.74,sample.z,.019,.035,.052);
        }
      }
      section.finish();
    }
    const head=new Batch(root,[X,deck,450]);
    for(const side of [-1,1]){
      const x=X+side*9.46,z=451;
      head.box(p.granite,x,deck-.26,z,1.25,.56,4.9);
      head.box(p.concrete,x,deck+.52,z,.94,1.07,4.6);
      head.box(p.stone,x,deck+1.12,z,1.12,.16,4.84);
      const sideX=x-side*.476,at=(s,h)=>[sideX,deck+h,z+side*s];
      head.face(abutment,at(-1.73,.25),at(1.73,.25),at(1.73,.96),at(-1.73,.96));
      block(x,z,.95,4.6,deck-.1,1.28);
      for(const zz of [147,427,453]){
        const cx=X+side*7.85;
        head.box(p.dark,cx,deck+.014,zz,1.91,.025,.22);
        for(let j=0;j<13;j++){const xx=cx-.91+j*.15;
          head.box(p.trim,xx,deck+.033,zz-.035*(j%2?1:-1),.070,.015,.143);}
      }
    }
    // Anchor the widened head pavement with a cantilever and visible edge beam.
    for(const [a,b] of [[432,437],[437,447],[447,452]]){
      const outer=z=>X-raisedSection({rd:{flat:true},z},-1).outer-.16;
      head.face(p.concrete,[outer(a),26.03,a],[outer(b),26.03,b],[outer(b),25.48,b],[outer(a),25.48,a]);
      head.face(p.concrete,[outer(a),25.48,a],[outer(b),25.48,b],[X-8.81,25.44,b],[X-8.81,25.44,a]);
    }
    for(const z of [438,442,446])head.beam(p.steel,[X-8.65,24.46,z],[X-10.55,25.52,z],.28,.24);
    head.finish();skyline.finish();guardNearby(lod);
    for(const mesh of scene.userData.openingBridge||[]){mesh.removeFromParent();mesh.geometry?.dispose();}
    delete scene.userData.openingBridge;
  }
  return {theatre,monument,bridge,setClock};
}
