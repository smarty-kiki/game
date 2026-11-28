// Background street furniture. All distances are metres, +Z is the local street-facing side.
import * as G from '../lib/three.module.js';
import * as land from './terrain.js?v=540a81c8f0';
import {walkingStart} from './walk-world.js?v=540a81c8f0';

const up=new G.Vector3(0,1,0), vector=p=>new G.Vector3(...p);
const neutral='#ffffff', zinc='#aeb6b4', dark='#464946', timber='#b09570';
function transform(x,y,z,yaw=0,scale=1) {
  return new G.Matrix4().compose(new G.Vector3(x,y,z),new G.Quaternion().setFromAxisAngle(up,yaw),
    Array.isArray(scale)?vector(scale):new G.Vector3().setScalar(scale));
}
function eachMatrix(mesh) {
  return Array.from({length:mesh.count},(_,i)=>{const m=new G.Matrix4();mesh.getMatrixAt(i,m);return m;});
}
function tileUv(g,tile,range=[0,0,1,1]){
  const uv=g.attributes.uv;
  for(let i=0;i<uv.count;i++){
    const u=range[0]+uv.getX(i)*(range[2]-range[0]),v=range[1]+uv.getY(i)*(range[3]-range[1]);
    uv.setXY(i,(tile%4+.008+.984*u)/4,(3-Math.floor(tile/4)+.008+.984*v)/4);
  }
  return g;
}
// Batch custom fittings by material and street section. The far silhouette is supplied by
// the underlying boards, masonry and building. Bolt heads / hardware disappear at distance.
class Fittings {
  constructor(materials,low){this.materials=materials;this.low=low;this.groups=new Map();this.offsetX=0;}
  add(g,color,tile=0,finish='body'){
    tileUv(g,tile);const key=finish;
    if(!this.groups.has(key))this.groups.set(key,{p:[],n:[],uv:[],c:[],ix:[]});
    const a=this.groups.get(key),offset=a.p.length/3,{position:p,normal:n,uv}=g.attributes,col=new G.Color(color);
    for(let i=0;i<p.count;i++){a.p.push(p.getX(i)+this.offsetX,p.getY(i),p.getZ(i));a.n.push(n.getX(i),n.getY(i),n.getZ(i));a.uv.push(uv.getX(i),uv.getY(i));a.c.push(col.r,col.g,col.b);}
    for(let i=0;i<(g.index?.count??p.count);i++)a.ix.push(offset+(g.index?g.index.getX(i):i));
  }
  box(x,y,z,w,h,d,c,t=0,finish){this.add(new G.BoxGeometry(w,h,d).translate(x,y,z),c,t,finish);}
  rod(a,b,r,c,t=0){
    const dir=vector(b).sub(vector(a)),q=new G.Quaternion().setFromUnitVectors(up,dir.clone().normalize()),mid=vector(a).lerp(vector(b),.5);
    this.add(new G.CylinderGeometry(r,r,dir.length(),8).applyQuaternion(q).translate(...mid.toArray()),c,t);
  }
  face(x,y,z,w,h,t,ry=0,rx=0,finish='body'){this.add(new G.PlaneGeometry(w,h).rotateX(rx).rotateY(ry).translate(x,y,z),neutral,t,finish);}
  finish(parent,matrix=new G.Matrix4(),distance=90){
    if(!this.groups.size)return;
    const root=new G.LOD(), near=new G.Group();
    for(const [finish,b] of this.groups){
      const g=new G.BufferGeometry();
      for(const [key,a,n] of [['position',b.p,3],['normal',b.n,3],['uv',b.uv,2],['color',b.c,3]])g.setAttribute(key,new G.Float32BufferAttribute(a,n));
      g.setIndex(b.ix);const m=new G.Mesh(g,this.materials[finish]);m.receiveShadow=true;m.castShadow=finish==='body';near.add(m);
    }
    matrix.decompose(root.position,root.quaternion,root.scale);root.name='Street fittings';root.addLevel(near,0);root.addLevel(new G.Group(),distance*(this.low?.75:1),.1);parent.add(root);return near;
  }
}
function normalFromHeight(texture){
  const img=texture?.image;if(!img)return null;
  const canvas=document.createElement('canvas');canvas.width=img.width;canvas.height=img.height;
  const ctx=canvas.getContext('2d',{willReadFrequently:true});ctx.drawImage(img,0,0);
  const data=ctx.getImageData(0,0,canvas.width,canvas.height),raw=data.data.slice(),w=canvas.width,h=canvas.height;
  function height(x,y){return raw[(Math.min(h-1,Math.max(0,y))*w+Math.min(w-1,Math.max(0,x)))*4];}
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const idx=(y*w+x)*4;
    const dx=(height(x-1,y)-height(x+1,y))/100,dy=(height(x,y+1)-height(x,y-1))/100,len=Math.hypot(dx,dy,1);
    data.data.set([128+126*dx/len,128+126*dy/len,128+126/len,255],idx);
  }
  ctx.putImageData(data,0,0);const t=new G.CanvasTexture(canvas);
  t.wrapS=texture.wrapS;t.wrapT=texture.wrapT;t.anisotropy=texture.anisotropy;return t;
}
// Split the exposed top edge of each existing kerbstone into a 12 mm bevel. Both
// street layouts use pairs of (top, riser) quads, with different vertex orders.
function bevelKerb(geometry){
  const {position,normal,uv,aNL}=geometry.attributes;
  if(!aNL || position.count%8 || !geometry.index)return;
  const p=Array.from(position.array),n=Array.from(normal.array),u=Array.from(uv.array),nl=Array.from(aNL.array),ix=Array.from(geometry.index.array);
  for(let i=0;i<position.count;i+=8){
    const face=new G.Vector3().fromBufferAttribute(normal,i+4),edge=[],topNormal=new G.Vector3().fromBufferAttribute(normal,i);
    if(Math.abs(face.y)>.10 || topNormal.y<.75)continue;
    const slope=face.clone().add(topNormal).normalize();
    for(let j=0;j<4;j++){
      const a=i+j,top=new G.Vector3().fromBufferAttribute(position,a);
      for(let k=i+4;k<i+8;k++){
        const riser=new G.Vector3().fromBufferAttribute(position,k);
        if(top.distanceToSquared(riser)>1e-8)continue;
        top.addScaledVector(face,-.012);riser.y-=.012;
        p.splice(a*3,3,...top.toArray());p[k*3+1]=riser.y;
        edge.push({a,k,top,riser});break;
      }
    }
    if(edge.length!==2)continue;
    const [a,b]=edge,base=nl.length;
    const clockwise=b.top.clone().sub(a.top).cross(a.riser.clone().sub(a.top)).dot(slope)>0;
    for(const [v,id] of [[a.top,a.a],[b.top,b.a],[b.riser,b.k],[a.riser,a.k]]){
      p.push(...v.toArray());n.push(...slope.toArray());nl.push(aNL.getX(id));u.push(uv.getX(id),uv.getY(id));
    }
    ix.push(...(clockwise?[0,1,2,0,2,3]:[0,2,1,0,3,2]).map(k=>base+k));
  }
  for(const [name,list,size] of [['position',p,3],['normal',n,3],['uv',u,2],['aNL',nl,1]])geometry.setAttribute(name,new G.Float32BufferAttribute(list,size));
  geometry.setIndex(ix);
}
function hardwareMaterials(atlas,normalMap,lit,U){
  const body=new G.MeshStandardMaterial({map:atlas,normalMap:normalMap||null,color:0xffffff,vertexColors:true,roughness:.64,metalness:.13,alphaTest:.34});
  body.onBeforeCompile=sh=>{
    sh.uniforms.uStreetNight=U.uPN;
    sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nuniform float uStreetNight;')
      .replace('#include <roughnessmap_fragment>',`#include <roughnessmap_fragment>
        vec2 cell=floor(vMapUv*4.0);
        float tile=cell.x+4.*(3.-cell.y);
        if(tile<.5)roughnessFactor=.38;
        if(tile>1.5 && tile<3.5)roughnessFactor=.94;
        if(tile>3.5 && tile<5.5)roughnessFactor=.36;`)
      .replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nmetalnessFactor=tile<.5?.56:tile<1.5?.13:.025;')
      .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
        float printRim=smoothstep(.96,.985,fract(vMapUv.y*4.));
        float illuminated=tile>3.5 && tile<5.5 ? .13+.26*printRim : tile>7.5 && tile<8.5 ? .27 : .09;
        totalEmissiveRadiance+=diffuseColor.rgb*(.10 + uStreetNight*illuminated)*vec3(1.,.91,.78);`);
  };
  const glass=new G.MeshStandardMaterial({transparent:true,opacity:.23,color:0xb1ceca,side:G.FrontSide,depthWrite:false,roughness:.13,metalness:.23});
  glass.onBeforeCompile=sh=>{sh.fragmentShader=sh.fragmentShader.replace('#include <opaque_fragment>',
    'float rim=pow(1.-abs(dot(normalize(vViewPosition),normal)),3.);outgoingLight+=vec3(.14,.21,.23)*rim;diffuseColor.a+=.20*rim;\n#include <opaque_fragment>');};
  const led=new G.MeshStandardMaterial({color:0xffedca,emissive:0xffdb9e,emissiveIntensity:0,roughness:.30,side:G.DoubleSide});
  lit.push([led,3.2]);return {body,glass,led};
}
// Metric UVs unwrap each limb along its centreline. Repeat only the bark cell
// and preserve unwrapped derivatives at tile seams for both colour and relief.
function barkMaterial(atlas,normalMap,U,far=false){
  const m=far?new G.MeshLambertMaterial({map:atlas}):
    new G.MeshStandardMaterial({map:atlas,normalMap:normalMap||null,roughness:.99,metalness:0});
  m.normalScale?.set(.9,.9);
  m.onBeforeCompile=sh=>{
    sh.uniforms.streetNight=U.uPN;
    const decl='varying float barkHeight; varying float washed;';
    sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\n'+decl)
      .replace('#include <begin_vertex>',`#include <begin_vertex>
        barkHeight=position.y*length(instanceMatrix[1].xyz);
        washed=instanceColor.r;`);
    sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nuniform float streetNight;\n'+decl)
      .replace('#include <color_fragment>','')
      .replace('#include <map_fragment>',`
        vec2 barkUV=vec2(.75,.75)+(.004+.992*fract(vMapUv))*.25;
        vec4 bark=textureGrad(map,barkUV,dFdx(vMapUv)*.248,dFdy(vMapUv)*.248);
        float grain=dot(bark.rgb,vec3(.28,.58,.14));
        float edge=1.185+.014*sin(vMapUv.x*6.283)+.019*clamp(grain-.25,-.4,.4);
        float paint=washed*(1.-smoothstep(edge-.017,edge+.005,barkHeight));
        vec3 chalk=vec3(.67,.66,.605)*(.49+.80*smoothstep(.035,.43,grain));
        diffuseColor.rgb=mix(bark.rgb,chalk,paint*mix(.61,.96,smoothstep(.02,.18,grain)));`)
      .replace('#include <normal_fragment_maps>',G.ShaderChunk.normal_fragment_maps.replaceAll(
        'texture2D( normalMap, vNormalMapUv )','textureGrad(normalMap,barkUV,dFdx(vMapUv)*.248,dFdy(vMapUv)*.248)'))
      .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*(.075+.075*streetNight);');
  };
  return m;
}
// Stock geometry is shared within a bay. A bottle, bowl or piece of fruit is
// one instance, including the printed surface. The surrounding joinery stays independent.
function windowStock(parent,matrix,width,k,atlas,night,low,recess,shopArt,noAO){
  if(!atlas || k===11)return;
  const geometries=new Map(),items=[],half=width/2,cream='#fff6e2',metal='#bcbdac',wood='#aa8765',black='#39362f';
  function geometry(kind,tile){
    const key=kind+tile;if(geometries.has(key))return key;
    const profile=(pts,n=18)=>new G.LatheGeometry(pts.map(p=>new G.Vector2(...p)),n);
    const profiles={
      bottle:[[0,-.5],[.37,-.50],[.42,-.46],[.42,.13],[.38,.19],[.17,.31],[.16,.45],[.185,.46],[.185,.50],[0,.50]],
      jar:[[0,-.5],[.41,-.5],[.49,-.4],[.5,.21],[.43,.29],[.45,.40],[.48,.42],[.48,.5],[0,.5]],
      bowl:[[0,-.5],[.23,-.5],[.24,-.39],[.30,-.35],[.44,.08],[.5,.46],[.49,.5],[.46,.48],[.39,.09],[.22,-.26],[0,-.3]],
      pot:[[0,-.5],[.44,-.5],[.49,-.41],[.49,.35],[.51,.39],[.5,.45],[.47,.45],[.45,.36],[.43,-.34],[0,-.34]],
      lid:[[0,-.5],[.50,-.5],[.51,-.17],[.46,0],[.30,.25],[.09,.38],[.085,.5],[0,.5]]
    };
    let g;
    if(profiles[kind]){g=profile(profiles[kind],kind==='bottle'||kind==='jar'?12:18);const {uv,position}=g.attributes;for(let i=0;i<uv.count;i++)uv.setY(i,position.getY(i)+.5);}
    else if(kind==='pad'){
      g=new G.BoxGeometry(1,1,1,6,4,6);const p=g.attributes.position,n=g.attributes.normal,v=new G.Vector3(),core=new G.Vector3();
      for(let i=0;i<p.count;i++){
        v.fromBufferAttribute(p,i);core.copy(v).clampScalar(-.32,.32);v.sub(core).normalize();
        n.setXYZ(i,v.x,v.y,v.z);core.addScaledVector(v,.18);p.setXYZ(i,core.x,core.y,core.z);
      }
    }else if(kind.startsWith('price'))g=new G.PlaneGeometry(1,1);
    else if(kind==='ring')g=new G.TorusGeometry(.42,.08,6,24);
    else if(kind==='sphere')g=new G.SphereGeometry(.5,12,8);
    else if(kind==='packet'){
      const p=[],uv=[],ix=[];for(let j=0;j<5;j++)for(let i=0;i<4;i++){
        const u=i/3,v=j/4,belly=Math.sin(Math.PI*v);
        p.push((u-.5)*(1-.13*(1-belly)),v-.5,.22*belly*(.58+Math.sin(Math.PI*u))+.025*Math.sin(12*i+3*j));uv.push(u,v);
        if(i&&j){const n=j*4+i;ix.push(n-5,n-4,n,n-5,n,n-1);}
      }
      g=new G.BufferGeometry();g.setIndex(ix);g.setAttribute('position',new G.Float32BufferAttribute(p,3));g.setAttribute('uv',new G.Float32BufferAttribute(uv,2));g.computeVertexNormals();
    }else if(kind==='cyl')g=new G.CylinderGeometry(.5,.5,1,16);
    else g=new G.BoxGeometry(1,1,1);
    const uv=g.attributes.uv;
    for(let i=0;i<uv.count;i++){
      let u=uv.getX(i),v=uv.getY(i);
      if(kind.startsWith('price')){u=(Number(kind.slice(-1))+.06+.88*u)/3;v=.035+.169*v;}else if(tile===12)v=.24+.75*v;
      uv.setXY(i,(tile%4+.009+.982*u)/4,(3-Math.floor(tile/4)+.009+.982*v)/6);
    }
    geometries.set(key,g);return key;
  }
  function put(kind,x,y,z,w,h,d,tile=0,color='#ffffff',rx=0,ry=0,rz=0){
    const q=new G.Quaternion().setFromEuler(new G.Euler(rx,ry,rz));
    items.push([geometry(kind,tile),new G.Matrix4().compose(new G.Vector3(x,y,z),q,new G.Vector3(w,h,d)),new G.Color(color)]);
  }
  const box=(...a)=>put('box',...a), cyl=(...a)=>put('cyl',...a);
  function shelves(){
    for(const x of [-half+.09,half-.09])box(x,1.05,-.77,.045,2.10,.51,8,metal);
    for(let i=0;i<3;i++)box(0,.58+.44*i,-.77,width-.10,.045,.50,8,metal);
  }
  function bottle(x,base,z,ht,tile){
    put('bottle',x,base+ht/2,z,ht*.34,ht,ht*.34,0,tile===14?'#77523a':tile===4?'#62855c':'#a3623c');
    // The printed wrap sits on the cylindrical body, below the shoulder.
    cyl(x,base+.44*ht,z,ht*.293,.40*ht,ht*.293,tile,'#fff8e9',0,Math.PI);
    cyl(x,base+.965*ht,z,ht*.14,.07*ht,ht*.14,0,'#b49b63');
  }
  function food(){
    const potX=-width*.23,bowlX=width*.18;
    // Worktop with tiled upstand, steel doors, an inset burner and pot handles.
    box(0,.49,-.38,width-.13,.92,.65,15,'#d1c8b3');
    box(0,.035,-.39,width-.22,.07,.56,8,black);
    box(0,.96,-.37,width-.08,.065,.73,8,'#96a5a3');
    for(const side of [-1,1]){
      box(side*width*.242,.635,-.047,width*.455,.49,.012,8,'#98a49b');
      box(side*width*.09,.79,-.032,.15,.024,.027,8,black);
    }
    const diameter=Math.min(.59,width*.30);
    cyl(potX,1.016,-.34,diameter+.08,.065,diameter+.08,8,black);
    put('pot',potX,1.19,-.34,diameter,.33,diameter,8,'#8e9999');
    put('lid',potX,1.38,-.34,diameter,.060,diameter,8,'#c1c9c6');
    cyl(potX,1.435,-.34,.086,.058,.086,8,black);
    for(const sign of [-1,1])put('ring',potX+sign*diameter*.51,1.27,-.34,.13,.079,.1,8,black);
    for(let stack=0;stack<3;stack++){
      const x=bowlX+(stack-1)*.276;
      for(let j=0;j<5+stack;j++)put('bowl',x,1.044+j*.031,-.26-.07*(stack%2),.25,.11,.25,1);
    }
    box(0,1.47,-1.03,width-.12,.04,.32,12,wood);
    for(let j=0;j<6;j++){
      const x=-half+.22+j*.198;put('jar',x,1.61,-.99,.167,.24,.165,2+j%2,'#ffffff',0,Math.PI-.16*j);
      cyl(x,1.748,-.99,.164,.034,.164,8,'#9c8164');
    }
    box(width*.20,1.83,-1.21,.68,.70,.035,k===6?7:6);
    if(k===2){
      cyl(potX,1.42,-.34,diameter*.85,.016,diameter*.85,0,'#9d4b2b');
      box(potX,1.44,-.34,.018,.025,diameter*.79,8,metal);
      for(let j=0;j<6;j++)put('sphere',potX+.15*Math.sin(j*2),1.44,-.34+.15*Math.cos(j*2),.052,.036,.050,0,j%2?'#bd783c':'#856347');
    }else if(k===8){
      for(let j=0;j<2;j++)cyl(potX,1.41+.07*j,-.34,diameter*.86,.066,diameter*.86,12,'#bd9362');
      for(let j=0;j<7;j++)put('sphere',potX+.15*Math.cos(j),1.54,-.34+.15*Math.sin(j),.087,.055,.072,1,'#ecd8b1');
    }else if(k===4){
      put('sphere',potX,1.53,-.34,.35,.28,.28,2,'#967351');
      put('ring',potX+.19,1.54,-.34,.10,.12,.05,0,wood);
    }
    for(const dx of [-.32,0,.32])cyl(dx,.73,-.040,.058,.062,.058,8,black,Math.PI/2);
  }
  function retail(){
    shelves();
    for(let row=0;row<3;row++)for(let j=0;j<Math.floor((width-.25)/.17);j++){
      const x=-half+.18+.17*j,base=.604+row*.44;
      if(k===3 || k===7){box(x,base+.115,-.65,.141,.224,.095,k===3?13:8,k===7?'#536565':'#f7f4db');continue;}
      if(k===1 && row<2 && (j+row)%4<2){
        const h=.168+.042*(j%2);put('jar',x,base+h/2,-.65,.137,h,.137,2+(j%2),'#fff6e6',0,Math.PI+.26*(j%3));
        cyl(x,base+h+.01,-.65,.134,.024,.134,8,j%2?'#ac7345':'#a89c74');
      }else bottle(x,base,-.65,.27+.043*((j+row)%3),k===9?14:2+(j+row)%3);
    }
    if(k===1){
      box(-half+.76,2.105,-.34,1.34,.023,.022,8,metal);
      for(let j=0;j<7;j++){
        const x=-half+.19+.19*j;box(x,2.078,-.35,.021,.047,.025,8,metal);
        put('packet',x,1.94,-.34,.167,.25,.13,5,'#fff8df',0,0,.1*Math.sin(j));
      }
      box(width*.26,.466,-.15,.77,.866,.55,0,'#e2e5d7');
      box(width*.26,.028,-.15,.71,.056,.48,8,black);
      for(let i=0;i<5;i++)box(width*.26+.19,.128+.021*i,.129,.235,.009,.008,8,'#677471');
      for(const side of [-1,1])box(width*.26+side*.184,.93,-.15,.354,.035,.48,8,'#94b8af');
      box(width*.26,.825,.13,.65,.044,.017,0,'#729287');
    }
  }
  function tools(){
    box(0,1.31,-.88,width-.1,1.62,.055,9);
    for(const side of [-1,1]){
      box(side*(half-.12),1.02,-.93,.055,2.04,.06,8,metal);
      box(side*(half-.14),.286,-.25,.052,.57,.054,8,metal);
    }
    for(let j=0;j<8;j++){
      const x=-half+.20+j*(width-.40)/7,h=1.63+.065*Math.sin(j);
      box(x,h-.17,-.80,.035,.32,.038,8,metal,0,0,.09*j-.28);
      if(j%3===0){box(x,h+.015,-.80,.19,.076,.068,8,metal);box(x,h-.27,-.80,.063,.22,.052,10,'#c99367');}
      else if(j%3===1){for(const s of [-1,1])box(x+s*.035,h,-.80,.048,.098,.039,8,metal,0,0,-s*.48);}
      else {put('ring',x,h,-.80,.115,.115,.084,8,metal);box(x,h-.27,-.80,.049,.15,.05,0,'#8f5840');}
    }
    for(let j=0;j<6;j++){
      const x=-half+.23+j*(width-.46)/5,h=1.17-.035*(j%2);
      if(j%2){for(const side of [-1,1]){box(x+side*.023,h+.079,-.79,.023,.165,.034,8,metal,0,0,side*.34);box(x+side*.044,h-.058,-.79,.035,.16,.041,0,'#955944',0,0,-side*.28);}}
      else {box(x,h+.05,-.79,.018,.15,.022,8,metal);box(x,h-.09,-.79,.052,.16,.048,0,'#a68052');}
    }
    box(0,.58,-.49,width-.15,.068,.59,12,wood);
    for(let j=0;j<3;j++)for(let i=0;i<4;i++)put('ring',(j-1)*width*.285,.87,-.42+i*.026,.53-i*.045,.53-i*.045,.23,0,['#597f6c','#565751','#ad7552'][j]);
  }
  function barber(){
    box(0,1.45,-1.04,width*.68,1.22,.07,8,wood);
    box(0,1.46,-.99,width*.63,1.13,.018,8,'#adc2bd');
    for(const side of [-1,1])box(side*width*.32,1.46,-.96,.036,1.12,.04,0,cream);
    box(0,.83,-.80,width*.85,.065,.42,12,wood);
    const chairStart=items.length;
    cyl(0,.032,-.44,.67,.064,.67,8,metal);cyl(0,.269,-.44,.118,.42,.118,8,metal);
    put('pad',0,.489,-.44,.62,.073,.50,8,metal);
    put('pad',0,.566,-.43,.62,.16,.55,10,'#d2b6a0');
    put('pad',0,.846,-.65,.57,.49,.13,10,'#bd9a86',-.14);
    for(const side of [-1,1]){
      cyl(side*.108,1.113,-.688,.022,.14,.022,8,metal);
      for(const z of [-.58,-.27])cyl(side*.326,.660,z,.032,.20,.032,8,metal);
      put('pad',side*.326,.775,-.421,.089,.072,.42,10,'#b99681');
      cyl(side*.226,.351,-.17,.026,.32,.026,8,metal,-.59);
    }
    put('pad',0,1.216,-.70,.312,.162,.114,10,'#c9a891',-.11);
    put('pad',0,.200,-.063,.52,.038,.18,8,metal);
    for(let i=0;i<6;i++)box((i-2.5)*.067,.223,-.064,.038,.009,.14,10,black);
    const swivel=transform(0,0,-.44,-.29).multiply(new G.Matrix4().makeTranslation(0,0,.44));
    for(const item of items.slice(chairStart))item[1].premultiply(swivel);
    cyl(half-.16,1.50,-.25,.22,.77,.22,11);
    for(const y of [1.08,1.92])put('sphere',half-.16,y,-.25,.25,.14,.25,8,metal);
  }
  function fruit(){
    for(let bin=0;bin<3;bin++){
      const wide=(width-.19)/3,x=(bin-1)*wide;
      for(const side of [-1,1]){
        box(x+side*wide*.36,.314,-.22,.050,.628,.056,12,wood);
        box(x+side*wide*.36,.356,-.64,.050,.712,.056,12,wood);
      }
      box(x,.21,-.43,wide*.76,.07,.47,12,wood);
      box(x,.67,-.39,wide-.03,.13,.68,12,wood,-.21);
      for(const side of [-1,1])box(x+side*(wide-.05)/2,.77,-.39,.035,.18,.69,12,wood,-.21);
      box(x,.72,-.045,wide-.02,.16,.047,12);
      for(let row=0;row<3;row++)for(let j=0;j<4;j++){
        const px=x+(j-1.5)*(wide-.12)/4+.021*Math.sin(j+row);
        const y=.84+.037*row,z=-.18-.16*row;
        const shades=[['#db902f','#eea443','#c97f26'],['#a6b45b','#bec363','#94a455'],['#ae4632','#b9583c','#9d4430']];
        put('sphere',px,y,z,.167,.158+(bin===1?.049:0),.16,0,shades[bin][(j+row)%3]);
        if((row+j)%4===0)put('sphere',px+.026,y+.043,z+.059,.040,.018,.015,13);
        cyl(px,y+.087,z,.015,.042,.015,12,black,.19);
      }
      // A staggered second and third course rests in the hollows of the layer below.
      for(let tier=1;tier<=2;tier++)for(let j=0;j<4-tier;j++)for(let r=0;r<3-tier;r++){
        const px=x+(j-(3-tier)/2)*(wide-.12)/4+.014*Math.sin(j*4+bin),z=-.27-r*.15-tier*.020;
        const y=.84+tier*.121+.032*r;
        put('sphere',px,y,z,.162,.160+(bin===1?.032:0),.157,0,['#ec9d3d','#b2be62','#b54c37'][bin]);
      }
      put('price'+bin,x,.725,-.016,Math.min(wide*.70,.31),.115,.01,12);
    }
  }
  function repair(){
    box(0,.82,-.43,width-.16,.092,.70,12);box(0,1.46,-1.03,width*.7,.85,.035,9);
    for(let i=0;i<5;i++){
      const x=-half+.28+i*(width-.58)/4;box(x,.913,-.28,.165,.031,.295,10,'#747f86',-.23,0,.07*i);
      box(x,.934,-.28,.14,.015,.235,8,'#558897',-.23,0,.07*i);
      box(x,1.49,-.99,.021,.27,.022,8,metal);box(x,1.34,-.99,.045,.12,.043,0,'#b86c3e');
    }
  }
  if([0,2,4,6,8].includes(k))food();else if(k===7)repair();else if(k===5)tools();else if(k===10)barber();else if(k===12)fruit();else retail();
  // A warm under-eave tube and diffuse bounce are visible in the daytime shade.
  box(0,2.16,-.55,width*.71,.038,.060,0,'#ffdf98');
  const material=new G.MeshStandardMaterial({map:atlas,roughness:.68,side:G.DoubleSide}),turn={value:0};
  material.onBeforeCompile=sh=>{
    sh.uniforms.shopNight=night;sh.uniforms.halfWindow={value:half};sh.uniforms.barberTurn=turn;if(k===10 && shopArt)sh.uniforms.salonRoom={value:shopArt};
    sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 stockPoint; varying vec3 stockEye;')
      .replace('#include <project_vertex>',`#include <project_vertex>
        stockPoint=(batchingMatrix*vec4(transformed,1.)).xyz;
        stockEye=(cameraPosition-modelMatrix[3].xyz)*mat3(modelMatrix);
        ${recess?`if(stockEye.z>.211){
          float layer=.187-.10*clamp((.21-stockPoint.z)/1.7,0.,1.);
          vec3 facade=mix(stockEye,stockPoint,(layer-stockEye.z)/min(-.0001,stockPoint.z-stockEye.z));
          vec4 depth=projectionMatrix*modelViewMatrix*vec4(facade,1.);
          gl_Position.z=depth.z/depth.w*gl_Position.w;
        }`:''}`);
    sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nuniform float shopNight; uniform float halfWindow; uniform float barberTurn; varying vec3 stockPoint; varying vec3 stockEye;')
      .replace('#include <map_fragment>',`vec2 stockUv=vMapUv;
        float stockTile=floor(stockUv.x*4.)+4.*(3.-floor(stockUv.y*6.));
        if(stockTile==11.)stockUv.x=(3.+.009+.982*fract((stockUv.x*4.-3.009)/.982+barberTurn))*.25;
        diffuseColor*=texture2D(map,stockUv);
        ${recess?`vec3 aperture=mix(stockEye,stockPoint,(.211-stockEye.z)/min(-.0001,stockPoint.z-stockEye.z));
        if(stockEye.z<=.211 || abs(aperture.x)>halfWindow || aperture.y<.345 || aperture.y>2.265)discard;`:''}`)
      .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nif(stockTile==8.)roughnessFactor=.32;')
      .replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nif(stockTile==8.)metalnessFactor=.64;')
      .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
        float lamp=stockPoint.y>2.13 && stockPoint.y<2.19 ? 1.55 : .32+.17*max(0.,normal.y);
        totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,.81,.59)*(lamp+.14*shopNight);`);
    if(k===10 && shopArt){
      sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nuniform sampler2D salonRoom;')
        .replace('#include <opaque_fragment>',`
          if(abs(stockPoint.z+.981)<.003 && stockPoint.y>.894 && stockPoint.y<2.026 && abs(stockPoint.x)<halfWindow*.632){
            vec3 ray=reflect(normalize(stockPoint-stockEye),vec3(0.,0.,1.));
            vec2 hit=stockPoint.xy+ray.xy*1.6/max(.18,ray.z);
            vec2 reflected=clamp(vec2(.52-hit.x*.19,(hit.y+.25)*.32),.035,.965);
            vec3 room=texture2D(salonRoom,vec2(.50+.248*reflected.x,.006+.232*reflected.y)).rgb;
            outgoingLight=room*vec3(.85,.91,.88)*mix(1.16,.55,shopNight)+vec3(.048,.060,.061);
          }
          #include <opaque_fragment>`);
    }
  };
  material.customProgramCacheKey=()=>(recess?'market-inset':'market-open')+(k===10 && shopArt?' mirror':'');
  let vertices=0,indices=0;for(const g of geometries.values()){vertices+=g.attributes.position.count;indices+=g.index.count;}
  const batch=new G.BatchedMesh(items.length,vertices,indices,material),ids=new Map();
  for(const [key,g] of geometries)ids.set(key,batch.addGeometry(g));
  for(const [key,m,color] of items){const id=batch.addInstance(ids.get(key));batch.setMatrixAt(id,m);batch.setColorAt(id,color);}
  if(k===10){
    const prepare=batch.onBeforeRender;
    batch.onBeforeRender=function(...args){turn.value=(performance.now()*.00008)%1;prepare.apply(this,args);};
  }
  batch.name='Window stock '+k;batch.perObjectFrustumCulled=false;batch.sortObjects=false;
  const lod=new G.LOD();matrix.decompose(lod.position,lod.quaternion,lod.scale);
  lod.addLevel(batch,0);lod.addLevel(new G.Group(),low?14:19,.12);
  // The old bays project their interiors through a glazed aperture. Its joinery
  // already supplies the AO depth. A solid depth override cannot reproduce it.
  if(recess){
    noAO?.push(lod);
    const eye=new G.Vector3(),front=new G.Vector3(0,0,1).transformDirection(matrix);
    lod.update=function(camera){
      eye.setFromMatrixPosition((globalThis.window?.__camera||camera).matrixWorld).sub(this.position);
      if(eye.dot(front)<=.211){batch.visible=false;return;}
      G.LOD.prototype.update.call(this,camera);
    };
  }
  parent.add(lod);
}

export function createStreet(scene,W,A2,parts,lit,U,low){
  const pack=A2.r6d_street,atlas=A2.r6d_surfaces;
  if(!pack||!atlas)return null;
  const mats=hardwareMaterials(atlas,A2.r6d_surfaces_n,lit,U), models=new Map(), pendingNav=[], exitBoxes=[], installed=new WeakSet();
  const delta=new G.Vector3(), geoCache=new Map();
  mats.bark=barkMaterial(atlas,A2.r6d_surfaces_n,U);
  const distantBark=barkMaterial(atlas,null,U,true);
  pack.updateMatrixWorld(true);
  pack.traverse(o=>{if(!o.isMesh)return;
    const m=/^(.*)_(near|far)_(body|glass|led)$/.exec(o.name);if(!m)return;
    const key=m[1]+'_'+m[2];if(!models.has(key))models.set(key,[]);
    models.get(key).push([o.geometry,m[1].startsWith('trunk')?mats.bark:mats[m[3]],o.matrixWorld.clone()]);
  });
  if(!models.has('shelter_near'))return null;
  // One pair of instance buffers per fixture type and parent. Pack only the fixtures
  // within walking distance of the camera. The depth and colour passes reuse the result.
  const finishes=new Map(),eye=new G.Vector3(),origin=new G.Vector3();
  const silhouette=new Set(['footrail','shelter','lamp','trunk0','trunk1','shade','planter']);
  function distanceMaterial(kind,level,material){
    if(level==='far' && material===mats.bark)return distantBark;
    if(material!==mats.body)return material;
    const wheel=['cycle','ebike','moto'].includes(kind),key=level+(wheel?'wheel':'opaque');
    if(!finishes.has(key)){
      let m;
      if(level==='far'){
        m=new G.MeshLambertMaterial({map:atlas,vertexColors:true});
        m.onBeforeCompile=shader=>{
          shader.uniforms.uStreetNight=U.uPN;
          shader.fragmentShader=shader.fragmentShader.replace('#include <common>','#include <common>\nuniform float uStreetNight;')
            .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=diffuseColor.rgb*(.10+.12*uStreetNight);');
        };
      }else{
        m=material.clone();m.onBeforeCompile=material.onBeforeCompile;
        if(wheel)m.normalMap=null; // Spokes and paint markings use the colour atlas. Tyres and fairings have modelled curvature.
      }
      m.alphaTest=wheel?.34:0;m.customProgramCacheKey=()=>key;finishes.set(key,m);
    }
    return finishes.get(key);
  }
  function draw(kind,list,parent=scene){
    if(!list.length)return;
    const root=new G.LOD(), anchor=new G.Vector3().setFromMatrixPosition(list[0]);
    root.position.copy(anchor);root.name='r6d_'+kind;
    const inverse=new G.Matrix4().makeTranslation(-anchor.x,-anchor.y,-anchor.z), locations=list.map(m=>new G.Vector3().setFromMatrixPosition(m).sub(anchor));
    const meshes=[],paint=kind.startsWith('trunk')?list.map((m,i)=>new G.Color().setScalar((m.washIndex??i)%3===2?0:1)):[];
    for(const [index,level] of ['near','far'].entries()){
      const group=new G.Group(),buffers=[];
      for(const [g,material,node] of models.get(kind+'_'+level)){
        const im=new G.InstancedMesh(g,distanceMaterial(kind,level,material),list.length);
        im.castShadow=index===0 && silhouette.has(kind) && (material===mats.body || material===mats.bark);im.receiveShadow=true;
        const source=list.map(m=>new G.Matrix4().multiplyMatrices(inverse,m).multiply(node));
        source.forEach((m,i)=>{im.setMatrixAt(i,m);if(material===mats.bark)im.setColorAt(i,paint[i]);});im.instanceMatrix.setUsage(G.DynamicDrawUsage);
        im.computeBoundingSphere();buffers.push({im,source});group.add(im);
      }
      root.addLevel(group,index?40:0);meshes.push(buffers);
    }
    root.addLevel(new G.Group(),220);
    const lastEye=new G.Vector3(Infinity,Infinity,Infinity), levels=new Int8Array(list.length).fill(-1);
    const canopy=kind==='leafspray';
    const near=canopy?(low?9:12):kind.startsWith('trunk')?(low?12:16):kind==='contact'?14:(low?17:24);
    const far=canopy?(low?17:24):kind==='footrail'?(low?270:440):(low?155:230);
    const metres=(p,q)=>p.distanceToSquared(q);
    root.update=function(camera){
      const player=globalThis.window?.__camera||camera;
      eye.setFromMatrixPosition(player.matrixWorld);
      origin.setFromMatrixPosition(root.matrixWorld);eye.sub(origin);
      if(metres(eye,lastEye)<2.25)return;
      lastEye.copy(eye);let changed=false;
      for(let i=0;i<list.length;i++){
        const d=metres(eye,locations[i]),a=near+(levels[i]===0?3:0),b=far+(levels[i]===1?6:0);
        const next=d<a*a?0:d<b*b?1:2;
        if(next!==levels[i]){levels[i]=next;changed=true;}
      }
      if(!changed)return;
      for(const [level,buffers] of meshes.entries()){
        const group=root.levels[level].object;
        let count=0;
        for(let i=0;i<list.length;i++)if(levels[i]===level){
          for(const {im,source} of buffers){im.setMatrixAt(count,source[i]);if(im.instanceColor)im.setColorAt(count,paint[i]);}count++;
        }
        group.visible=!!count;
        for(const {im} of buffers){im.count=count;im.instanceMatrix.needsUpdate=true;if(im.instanceColor)im.instanceColor.needsUpdate=true;if(count)im.computeBoundingSphere();}
      }
    };
    if(canopy || kind==='uppercrown' || kind==='exitfoliage')W.noAO?.push(root);
    parent.add(root);
  }
  const cityContacts=[];
  function contactShadows(kind,matrices,parent=scene){
    const dims={scooter:[.65,1.70],shelter:[3.86,1.22],bin:[1.16,.53],ebox:[1.30,.66],hydrant:[.36,.31],
      bench:[1.52,.49],barrier:[1.43,.42],stools:[.40,.37],crates:[.93,.42],planter:[2.53,.64],shade:[.46,.46]};
    const size=dims[kind];if(!size)return;
    if(!models.has('contact_near')){
      const pixels=new Uint8Array(32*32*4);
      for(let y=0;y<32;y++)for(let x=0;x<32;x++){
        const dx=(x-15.5)/16,dz=(y-15.5)/16,edge=Math.max(0,1-Math.pow(dx**4+dz**4,.25));
        pixels.set([255,255,255,Math.round(255*(1-Math.exp(-5*edge*edge)))],4*(x+32*y));
      }
      const map=new G.DataTexture(pixels,32,32);map.magFilter=G.LinearFilter;map.minFilter=G.LinearFilter;map.needsUpdate=true;
      const mat=new G.MeshBasicMaterial({map,color:0x433d35,opacity:.31,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
      const plane=new G.PlaneGeometry(1,1).rotateX(-Math.PI/2);
      models.set('contact_near',[[plane,mat,new G.Matrix4()]]);models.set('contact_far',[]);
    }
    const scale=new G.Matrix4().makeScale(size[0],1,size[1]);
    const stamps=matrices.map(m=>{
      const a=m.clone().multiply(scale),e=a.elements,x=e[12],y=e[13],z=e[14],s=land.nearRoad(x,z)?.s;
      if(s && Math.abs(y-land.sampleH(s,x,z)-.20)<.16){
        e[1]=s.sl*(e[0]*s.tx+e[2]*s.tz);e[9]=s.sl*(e[8]*s.tx+e[10]*s.tz);
      }
      e[13]+=.008;return a;
    });
    if(parent===scene)cityContacts.push(...stamps);else draw('contact',stamps,parent);
  }
  const colliderMaterial=new G.MeshBasicMaterial();
  function proxy(geometry,list,type='box',parent=scene){
    // Read by drive.rescan and citySolids even with visibility off.
    const m=new G.InstancedMesh(geometry,colliderMaterial,list.length);
    list.forEach((p,i)=>m.setMatrixAt(i,p));m.visible=false;m.userData.solid=type;parent.add(m);return m;
  }
  function modelCollider(name,matrices){
    if(!matrices.length)return;
    if(!geoCache.has(name)){
      const box=new G.Box3();
      for(const [g,,local] of models.get(name+'_near')){
        if(!g.boundingBox)g.computeBoundingBox();
        box.union(g.boundingBox.clone().applyMatrix4(local));
      }
      const size=box.getSize(new G.Vector3()),c=box.getCenter(new G.Vector3());
      geoCache.set(name,new G.BoxGeometry(size.x,size.y,size.z).translate(c.x,c.y,c.z));
    }
    proxy(geoCache.get(name),matrices);
  }
  function colliderBox(mat,x,y,z,w,h,d){
    const key=[w,h,d].join('/');
    if(!geoCache.has(key))geoCache.set(key,new G.BoxGeometry(w,h,d));
    return proxy(geoCache.get(key),[mat.clone().multiply(new G.Matrix4().makeTranslation(x,y,z))]);
  }
  function busCollisions(mat){
    for(const [x,y,z,w,h,d] of [[0,1.35,-.64,3.89,2.7,.15],[-.82,.23,-.31,1.62,.46,.44],[1.8,.36,.20,.46,.72,.39],
      [-1.12,1.47,-.08,1.18,1.64,.11],[1.08,1.48,-.08,1.26,1.52,.11]])colliderBox(mat,x,y,z,w,h,d);
  }
  function tactile(m,span){
    const f=new Fittings(mats,low);
    for(let j=0;j<span/.30;j++){const z=.18+j*.30;f.box(.26,.006,z,.30,.010,.296,'#c2ad78',1);
      for(let k=-1;k<=1;k++)f.box(.26+k*.086,.015,z,.034,.009,.239,'#d3bf8e',1);}
    f.finish(scene,m,53);
  }
  function fixture(name,list,old,waiters){
    if(!['scooter','shelter','bin','ebox','hydrant','bench','barrier','stools','crates'].includes(name))return false;
    const matrices=list.map(p=>transform(...p));
    contactShadows(name,matrices);
    if(name==='scooter'){
      const bikes={ebike:[],moto:[],cycle:[]};
      list.forEach(([x,,z],i)=>bikes[['ebike','moto','cycle'][Math.abs(Math.round(x*.71+z*.39))%3]].push(matrices[i]));
      for(const [type,instances] of Object.entries(bikes)){draw(type,instances);modelCollider(type,instances);}
    }else draw(name,matrices);
    if(name==='shelter'){
      matrices.forEach((m,i)=>{busCollisions(m);const [x,,z]=list[i],road=land.nearRoad(x,z);
        if(road){const s=road.s,off=(x-s.x)*s.tz-(z-s.z)*s.tx,side=Math.sign(off);
          const span=Math.abs(off)-walkingStart(s.rd,side)-.77-land.parkingVerge(s,side);tactile(m,Math.max(.6,span));}});
      waiters?.(list);
    }else if(name==='stools' || name==='crates')modelCollider(name,matrices);
    else if(name!=='scooter')proxy(old,matrices,name==='hydrant'?'cyl':'box');
    return true;
  }
  function lamps(){
    const old=W.lampParts;if(!old)return false;
    const matrices=eachMatrix(old.pole);
    draw('lamp',matrices);old.pole.visible=false;old.arm.visible=false;old.head.visible=false;
    lampHalos(matrices,scene);
    return true;
  }
  let haloMaterial;
  function lampHalos(matrices,parent){
    if(!haloMaterial){
      const c=document.createElement('canvas');c.width=c.height=64;const ctx=c.getContext('2d');
      const falloff=ctx.createRadialGradient(32,32,0,32,32,32);
      for(const [stop,alpha] of [[0,.81],[.18,.32],[.48,.085],[1,0]])falloff.addColorStop(stop,'rgba(255,222,172,'+alpha+')');
      ctx.fillStyle=falloff;ctx.fillRect(0,0,64,64);
      haloMaterial=new G.PointsMaterial({map:new G.CanvasTexture(c),size:1.1,opacity:0,transparent:true,depthWrite:false,blending:G.AdditiveBlending});
      lit.push([haloMaterial,.58,'opacity'],[haloMaterial,1,'visible']);
    }
    const geo=new G.BufferGeometry(),p=[];
    for(const m of matrices)p.push(...new G.Vector3(0,8.90,2.68).applyMatrix4(m).toArray());
    geo.setAttribute('position',new G.Float32BufferAttribute(p,3));
    const halos=new G.Points(geo,haloMaterial);halos.name='Street lamp halos';parent.add(halos);
  }
  // Bowed, double-sided leaf sprays cover the branch junctions visible looking straight up.
  // The existing crowns still draw their outer silhouettes from the far bank.
  function underLeaves(){
    const pos=[],colors=[],uv=[],indices=[];
    // Pinnate-looking sprays are made of individual folded blades. Both faces
    // have a midrib and a pointed silhouette, including the view from the roots.
    for(let j=0;j<78;j++){
      const a=j*2.399963,ring=(j%13)/12,r=.22+1.76*Math.sqrt(ring),y=4.26+.67*ring+.33*Math.sin(a*3);
      for(let k=0;k<11;k++){
        const side=k%2?1:-1,t=k/10,h=a+(1.02+.56*Math.sin(j+k))*side;
        const x=(r+t*.74)*Math.cos(a),z=(r+t*.74)*Math.sin(a);
        const len=.125+.077*Math.sin(k*1.7+j)**2,w=.215*len,base=pos.length/3;
        const green=new G.Color().setHSL(.211+.031*Math.sin(j),.26+.10*Math.sin(k),.245+.18*Math.sin(a+2*t)**2,G.SRGBColorSpace);
        for(const [along,across,dy,light] of [[0,0,0,.62],[.37,-1,-.013,.81],[.75,-.76,-.025,.88],[1,0,-.068,.9],[.73,.73,-.030,1],[.35,1,-.018,.92],[.53,0,.016,1.18]]){
          pos.push(x+along*len*Math.cos(h)-across*w*Math.sin(h),y-.22*t+.032*Math.sin(k*3+j)+dy+.11*along*Math.sin(k*2.1+j)+across*w*Math.sin(h),z+along*len*Math.sin(h)+across*w*Math.cos(h));
          colors.push(green.r*light,green.g*light,green.b*light);uv.push(across*.48+.5,along);
        }
        for(let q=0;q<6;q++)indices.push(base+q,base+(q+1)%6,base+6);
      }
    }
    const g=new G.BufferGeometry();g.setIndex(indices);g.setAttribute('position',new G.Float32BufferAttribute(pos,3));g.setAttribute('color',new G.Float32BufferAttribute(colors,3));g.computeVertexNormals();
    g.setAttribute('uv',new G.Float32BufferAttribute(uv,2));
    const veins=new Uint8Array(64*96*4);
    for(let y=0;y<96;y++)for(let x=0;x<64;x++){
      const u=Math.abs(x-31.5)/32,spine=Math.exp(-u*37);
      const side=Math.pow(Math.max(0,Math.cos(y*.46-u*5.5)),12)*(1-u);
      const v=183+39*spine+20*side+7*Math.sin(x+y*1.93);
      veins.set([v,v+4,v*.84,255],4*(x+y*64));
    }
    const map=new G.DataTexture(veins,64,96);map.magFilter=G.LinearFilter;map.needsUpdate=true;
    const m=new G.MeshBasicMaterial({map,vertexColors:true,side:G.DoubleSide});
    m.onBeforeCompile=sh=>{sh.uniforms.leafNight=U.uPN;sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nuniform float leafNight;').replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.rgb*=mix(1.2,.24,leafNight);');};
    return [g,m,new G.Matrix4()];
  }
  function fillCanopy(matrices,parent){
    if(!A2.leafcards || !matrices.length)return;
    if(!models.has('leafspray_near')){
      const p=[],uv=[],ix=[],colors=[];
      for(let i=0;i<18;i++){
        const a=i*2.39996,rad=.54+(i%6)*.177,x=rad*Math.cos(a),z=rad*Math.sin(a);
        const y=4.57+.29*Math.sin(a*3),scale=.61+.09*(i%3),base=p.length/3;
        const u=.5*(i%2),v=.5*(Math.floor(i/2)%2);
        for(const [dx,dz,h] of [[-1,-1,.22],[1,-1,.10],[1,1,.18],[-1,1,.31],[0,0,-.11]]){
          p.push(x+scale*(dx*Math.cos(a)-dz*Math.sin(a)),y+h+dx*.17,z+scale*(dx*Math.sin(a)+dz*Math.cos(a)));
          uv.push(u+.25+.238*dx,v+.25+.238*dz);
          const shade=.44+.09*Math.cos(a)+.14*h;colors.push(shade,shade*.97,shade*.90);
        }
        for(let k=0;k<4;k++)ix.push(base+k,base+(k+1)%4,base+4);
      }
      const g=new G.BufferGeometry();g.setIndex(ix);
      for(const [name,data,n] of [['position',p,3],['uv',uv,2],['color',colors,3]])g.setAttribute(name,new G.Float32BufferAttribute(data,n));
      g.computeVertexNormals();
      const leaf=new G.MeshLambertMaterial({map:A2.leafcards,alphaTest:.48,side:G.DoubleSide,vertexColors:true,emissive:0xffffff,emissiveMap:A2.leafcards,emissiveIntensity:.14});
      lit.push([leaf,.055,'emissiveIntensity',.14]);
      const sprays=[g,leaf,new G.Matrix4()];
      models.set('leafspray_near',[sprays,underLeaves()]);models.set('leafspray_far',[sprays]);
    }
    draw('leafspray',matrices,parent);
  }
  // The original outer crowns are unique clusters of indexed four-vertex leaf cards,
  // already split into spatial cells. Keep every card near the walker. At distance,
  // retain one card per small neighbourhood and widen it about its own stem cluster.
  function crownNeighbourhoods(root,near,medium){
    if(near.geometry.index.count<6*256)return;
    // A source cell is 90 m wide. Looking up at one tree must not promote every
    // tree in that cell. Both streams share existing vertex attributes; only
    // the two index buffers change when the walker crosses a detail boundary.
    const cells=new Map(),cellSize=10;
    const streams=[near.geometry,medium].map((source,level)=>{
      const geo=new G.BufferGeometry(),indices=source.index,p=source.attributes.position;
      for(const [key,attr] of Object.entries(source.attributes))geo.setAttribute(key,attr);
      const packed=new indices.array.constructor(indices.count);
      geo.setIndex(new G.BufferAttribute(packed,1).setUsage(G.DynamicDrawUsage));
      geo.boundingSphere=source.boundingSphere;geo.setDrawRange(0,0);
      for(let q=0;q<indices.count;q+=6){
        const a=indices.getX(q),b=indices.getX(q+2);
        const i=Math.floor((p.getX(a)+p.getX(b))/(2*cellSize)),j=Math.floor((p.getZ(a)+p.getZ(b))/(2*cellSize)),key=i+','+j;
        let cell=cells.get(key);
        if(!cell){cell={x:(i+.5)*cellSize,z:(j+.5)*cellSize,level:-1,lists:[[],[]]};cells.set(key,cell);}
        for(let k=0;k<6;k++)cell.lists[level].push(indices.getX(q+k));
      }
      return geo;
    });
    for(const c of cells.values())c.lists=c.lists.map(a=>Uint32Array.from(a));
    near.geometry=streams[0];
    const outer=new G.Mesh(streams[1],near.material);outer.castShadow=near.castShadow;near.add(outer);
    const eye=new G.Vector3(),last=new G.Vector3(Infinity,Infinity,Infinity);
    let lastRadius;
    root.update=function(camera){
      G.LOD.prototype.update.call(this,camera);
      if(!near.visible)return;
      eye.setFromMatrixPosition((globalThis.window?.__camera||camera).matrixWorld);
      const radius=(root.userData.railView?60:low?11:14)+cellSize*Math.SQRT1_2;
      if(radius===lastRadius && eye.distanceToSquared(last)<2.25)return;
      lastRadius=radius;
      last.copy(eye);let changed=false;
      for(const c of cells.values()){
        const distance=radius+(c.level===0?2:0);
        const level=(eye.x-c.x)**2+(eye.z-c.z)**2<distance*distance?0:1;
        if(level!==c.level){c.level=level;changed=true;}
      }
      if(!changed)return;
      for(const [level,g] of streams.entries()){
        let count=0;const index=g.index;
        for(const c of cells.values())if(c.level===level){
          const a=c.lists[level];index.array.set(a,count);count+=a.length;
        }
        index.clearUpdateRanges();if(count)index.addUpdateRange(0,count);
        index.needsUpdate=true;g.setDrawRange(0,count);
      }
    };
  }
  function crownDetail(){
    for(const near of parts.treeCrown3s||[]){
      const source=near.geometry,p=source.attributes.position,original=source.index;
      if(!original || original.count/6!==p.count/4)continue;
      if(!source.boundingSphere)source.computeBoundingSphere();
      const {center,radius}=source.boundingSphere,root=new G.LOD();
      root.name='Street tree foliage';root.position.copy(center);scene.add(root);
      root.addLevel(near,0);near.position.copy(center).negate();
      let medium;
      for(const [stride,scale,range] of [[4,1.32,22],[12,1.77,71]]){
        const g=new G.BufferGeometry(),buffers={},indices=[];
        for(const name of Object.keys(source.attributes))buffers[name]=[];
        const cards=original.count/6;
        for(let start=0;start<cards;start+=stride){
          const count=Math.min(stride,cards-start),mix=Math.imul(start/stride+3721,1597334677)>>>0;
          const input=original.getX(6*(start+mix%count)),base=buffers.position.length/3;
          let x=0,y=0,z=0;
          for(let j=0;j<4;j++){x+=p.getX(input+j)*.25;y+=p.getY(input+j)*.25;z+=p.getZ(input+j)*.25;}
          for(let j=0;j<4;j++){
            const i=input+j;
            buffers.position.push(x+(p.getX(i)-x)*scale,y+(p.getY(i)-y)*scale,z+(p.getZ(i)-z)*scale);
            for(const [name,attr] of Object.entries(source.attributes))if(name!=='position'){
              for(let k=0;k<attr.itemSize;k++)buffers[name].push(attr.getComponent(i,k));
            }
          }
          indices.push(base,base+1,base+2,base,base+2,base+3);
        }
        for(const [name,values] of Object.entries(buffers))g.setAttribute(name,new G.Float32BufferAttribute(values,source.attributes[name].itemSize));
        g.setIndex(indices);g.computeBoundingSphere();const mesh=new G.Mesh(g,near.material);
        mesh.position.copy(near.position);mesh.castShadow=stride===4;root.addLevel(mesh,radius+range,.10);
        if(stride===4)medium=g;
      }
      crownNeighbourhoods(root,near,medium);
      if(W.A?.afterStart){
        const update=root.update,normalRange=root.levels[1].distance;
        root.update=function(camera){
          const main=globalThis.window?.__camera;
          const riding=!!main && window.__game?.mode==='ride';
          // The train moves during boarding and the water renders a second eye.
          // Keep the actual train window's 60 m crowns ready in both passes.
          this.userData.railView=riding;
          this.levels[1].distance=riding?radius+70:normalRange;
          update.call(this,riding?main:camera);
        };
      }
      W.noAO?.push(root);
    }
  }
  function trees(trees){
    crownDetail();
    fillCanopy(trees.map(([x,y,z,,scale,a])=>transform(x,y,z,a,scale)),scene);
    for(const k of [0,1]){
      if(!parts['tree_trunk'+k])continue;
      const list=trees.filter(t=>t[3]===k);draw('trunk'+k,list.map(t=>{const [x,y,z,,s,a]=t,m=transform(x,y-.015,z,a,s);m.washIndex=trees.indexOf(t);return m;}));
      // Walking indexes these two batches for eye-level branch contacts. Use the
      // new near triangles here as well and draw only the cell-based LOD instances.
      const headQuery=parts['tree_trunk'+k],body=models.get('trunk'+k+'_near')[0];
      headQuery.geometry=body[0];headQuery.layers.disableAll();headQuery.castShadow=false;
      list.forEach(([x,y,z,,scale,yaw],i)=>headQuery.setMatrixAt(i,transform(x,y-.015,z,yaw,scale).multiply(body[2])));
    }
    if(parts.treePit){draw('pit',eachMatrix(parts.treePit));parts.treePit.visible=false;}
  }
  function navRegistration(nav){
    if(installed.has(nav))return;installed.add(nav);
    for(const floor of pendingNav)nav.addFloor(floor);
    for(const b of exitBoxes)nav.addBox(b);
    // This model has separate seats, backs and pillars. Their actual boxes are picked up by citySolids.
    nav.r6dTerrace=data=>({...data,boxes:data.boxes.filter(b=>!(b.x===197.8 && b.z===502.55 && b.y0===54))});
  }
  function floor(id,x0,x1,z0,z1,y){
    const f={id,station:true,poly:[[x0,z0],[x1,z0],[x1,z1],[x0,z1]],...(typeof y==='number'?{y}:{plane:y})};pendingNav.push(f);
    if(W.r6dNav && installed.has(W.r6dNav))W.r6dNav.addFloor(f);
  }
  function shops(bays){
    if(!bays?.length)return;
    const bayWidth=bays[1].x-bays[0].x;
    // Bounce the narrow display tubes onto the old parallax-room finish, keeping
    // the sign band and closed shutters on their existing day/night treatment.
    const backing=parts.shops.material,original=backing.onBeforeCompile,oldKey=backing.customProgramCacheKey();
    backing.onBeforeCompile=(sh,renderer)=>{
      original.call(backing,sh,renderer);if(!sh.fragmentShader.includes('varying vec4 vShop;'))return;
      sh.fragmentShader=sh.fragmentShader.replace('#include <opaque_fragment>',`
        if(vShop.z>.5){
          vec2 f=(vMapUv-vec2(vCell.x,vCell.z))/vec2(vCell.y-vCell.x,vCell.w-vCell.z);
          vec2 offset=(f-vec2(.52,.67))*vec2(1.55,1.25);
          float pool=exp(-3.7*dot(offset,offset));
          outgoingLight+=pool*(diffuseColor.rgb*vec3(.46,.25,.095)+vec3(.026,.013,.004));
        }
        #include <opaque_fragment>`);
    };
    backing.customProgramCacheKey=()=>oldKey+' warm window';backing.needsUpdate=true;
    // If the station streamed first, its thin reverse-facing terrain shell was copied
    // from the old hillside. Lower that copy together with the existing paved forecourt.
    const terrain=scene.getObjectByName('lmG_terrain');
    function lowerLining(mesh){
      if(mesh?.name!=='lmG_terrain lining')return;
      const pos=mesh.geometry.attributes.position,L=land.LZ;
      for(let i=0;i<pos.count;i++){
        const x=pos.getX(i),z=pos.getZ(i);
        if(x>L.x0-3.5 && x<L.x1+3.5 && z>L.z1-3 && z<L.z1+8)pos.setY(i,Math.min(pos.getY(i),L.y0-.525));
      }
      pos.needsUpdate=true;mesh.geometry.computeBoundingBox();mesh.geometry.computeBoundingSphere();
    }
    terrain?.children.forEach(lowerLining);
    terrain?.addEventListener('childadded',({child})=>lowerLining(child));
    const cuts=W.lzNav?.cuts || [[-34,16.39,84.051,-10.37,18.97,89.82],[-23.81,13.94,83.65,-16.19,17.27,91.2]];
    const shopGroups=new Map();
    for(const {x,y,z,k} of bays){
      const left=x-bayWidth/2,right=x+bayWidth/2;
      if(cuts.some(b=>b[0]<right && b[3]>left && b[2]<z+.85 && b[5]>z && b[1]<y+2.5 && b[4]>y))continue;
      const cell=Math.floor((x-land.LZ.x0)/28);
      if(!shopGroups.has(cell))shopGroups.set(cell,{x,y,z,front:new Fittings(mats,low),ends:new Fittings(mats,low)});
      const batch=shopGroups.get(cell),f=batch.front;
      f.offsetX=x-batch.x;batch.ends.offsetX=f.offsetX;
      const m=transform(x,y,z),w=bayWidth-.075,h=2.29,front=.52,signZ=.73;
      const tones=['#d9c9ad','#93aaa6','#b4a28d','#c4c2b4'];
      for(const s of [-1,1]){f.box(s*w/2,1.21,.285,.13,2.42,.47,tones[k%4],1);f.box(s*(w/2-.10),1.20,front,.046,2.39,.052,zinc);}
      f.box(0,2.365,.32,w,.14,.46,'#6f736c');
      f.box(0,2.59,.55,w,.27,.35,'#757972');f.box(0,2.445,.505,w,.066,.46,zinc);
      // The day and night artwork on the existing sign is moved forward on its original atlas.
      const sx=(k===0 || (k%2 && k!==11))?1:-1,door=sx*(w/2-.78), mull=door-sx*.59, win=(mull-sx*w/2)*.5,ww=Math.abs(mull+sx*w/2)-.12;
      f.box(door,.075,.555,1.20,.15,.30,'#b0a89a',1);
      f.box(door,.075,.254,1.16,.15,.299,'#9a968a',1);
      f.box(door,.156,.47,.90,.012,.30,'#63564a',2);
      f.box(door,h+.038,.31,1.22,.079,.43,zinc);f.box(mull,h/2,.33,.065,h,.40,zinc);
      f.box(win,.16,.35,ww,.31,.32,tones[(k+1)%4],1);f.box(win,.32,.41,ww+.04,.05,.20,zinc);
      if(k!==11){
        f.box(win,1.31,.211,ww,1.91,.012,'#accac3',0,'glass');
        f.box(win,1.98,.223,ww,.035,.029,zinc);f.box(win,1.28,.223,.035,1.91,.032,zinc);
        f.box(door,1.24,.112,1.06,2.12,.015,'#a0bbb9',0,'glass');f.rod([door+.34,.89,.153],[door+.34,1.18,.153],.014,zinc);
        windowStock(scene,transform(x+win,y,z),ww,k,A2.r6d_iron,U.uPN,low,true,A2.shops_d,W.noAO);
      }else{for(let j=0;j<24;j++)f.box(0,.18+j*.089,.215,w-.18,.076,.036,'#a1a295');}
      if(k%4===0){f.box(door-sx*.83,.47,.57,.42,.84,.09,dark,2);f.face(door-sx*.83,.47,.621,.382,.745,10);}
      if(k%4===1){for(let j=0;j<2;j++){f.box(door-sx*.86,.16+j*.29,.54,.42,.283,.28,'#b68f67',2);f.box(door-sx*.86,.16+j*.29,.688,.056,.28,.012,'#cec19b',1);}}
      if(k%4===2){const px=door-sx*.85;f.add(new G.CylinderGeometry(.142,.108,.253,12).translate(px,.129,.53),'#92705a',1);
        for(let j=0;j<8;j++)f.add(new G.SphereGeometry(1,7,4).scale(.062,.145,.038).rotateZ(Math.sin(j)*.8).rotateY(j).translate(px+.064*Math.cos(j),.34+.055*Math.sin(j),.53+.051*Math.sin(j)),'#9caa78',15);}
      if(k%4===3){const px=door-sx*.86;f.add(new G.CylinderGeometry(.144,.109,.246,14).translate(px,.126,.54),'#9dbbb8',1);
        f.add(new G.TorusGeometry(.139,.009,4,16,Math.PI).translate(px,.235,.54),zinc);}
      colliderBox(m,win,1.18,.334,ww+.06,2.29,.19);
      colliderBox(m,door,1.20,.103,1.13,2.11,.035);
      for(const s of [-1,1])colliderBox(m,s*w/2,1.21,.285,.13,2.42,.47);
      colliderBox(m,door-sx*.85,.28,.54,.39,.56,.28);
      floor('shop-threshold',x+door-.60,x+door+.60,z+.105,z+.705,y+.15);
      const panel=parts.shops.geometry.attributes.position;
      // Only the projecting band (z=.42); preserve the cladding and station cuts.
      for(let i=0;i<panel.count;i++)if(panel.getX(i)>=left-.001 && panel.getX(i)<=right+.001 && Math.abs(panel.getZ(i)-z-.42)<.001)panel.setZ(i,z+signZ);
      panel.needsUpdate=true;
      // End returns support the projecting sign even when adjacent shops use another finish.
      const end=batch.ends;
      for(const s of [-1,1])end.box(s*(w/2-.012),2.875,.56,.028,.83,.34,'#84847b');
      end.box(0,3.295,.56,w,.04,.34,'#8e9088');
    }
    for(const batch of shopGroups.values()){
      const matrix=transform(batch.x,batch.y,batch.z);
      batch.front.finish(scene,matrix,94);batch.ends.finish(scene,matrix,105);
    }
    if(parts.shopDeck){
      const p=parts.shopDeck.geometry.attributes.position;
      for(let i=0;i<p.count;i+=4){
        const poly=Array.from({length:4},(_,j)=>[p.getX(i+j),p.getZ(i+j)]);
        if(Math.min(...poly.map(p=>p[0]))< -16.15 && Math.max(...poly.map(p=>p[0]))> -23.85)continue;
        const f={id:'shop-court',station:true,poly,y:p.getY(i)};pendingNav.push(f);W.r6dNav?.addFloor(f);
      }
    }
  }
  function deck(line,S,OUT,point,paving){
    if(!land.stationDeck)return false;
    const stone=paving.material,nightFloor=lit.find(entry=>entry[0]===stone);
    if(nightFloor)nightFloor[1]=.15;
    stone.onBeforeCompile=sh=>{
      sh.vertexShader=sh.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 pavingMetres;')
        .replace('#include <begin_vertex>','#include <begin_vertex>\npavingMetres=position.xz;');
      sh.fragmentShader=sh.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 pavingMetres;')
        .replace('#include <map_fragment>',`#include <map_fragment>
          vec2 p=pavingMetres/vec2(.72,.36);p.x+=.5*mod(floor(p.y),2.);
          vec2 edge=min(fract(p),1.-fract(p));
          vec2 line=1.-smoothstep(vec2(.003),vec2(.009)+fwidth(p),edge);
          float grain=dot(diffuseColor.rgb,vec3(.24,.66,.1));
          float cut=fract(sin(dot(floor(p),vec2(37.11,71.2)))*19573.);
          diffuseColor.rgb=grain*vec3(.92,.94,.93)*(.89+.17*cut)*(1.-.30*max(line.x,line.y));`);
    };
    stone.customProgramCacheKey=()=>'r6d-granite';stone.needsUpdate=true;
    const t=vector(point(S[Math.floor(S.length/2)],OUT,.235)),m=transform(...t.toArray()),f=new Fittings(mats,low);
    const pt=(q,o,height)=>vector(point(q,o,.235+height)).sub(t);
    for(let i=0;i<line.length;i++){
      const [q,o]=line[i],a=pt(q,o,0);
      f.rod(a.toArray(),pt(q,o,1.072).toArray(),.025,zinc);
      f.box(a.x,a.y+.020,a.z,.102,.04,.103,zinc);
      if(!i)continue;
      const [last,prev]=line[i-1],b=pt(last,prev,0),d=a.clone().sub(b),len=d.length(),yaw=-Math.atan2(d.z,d.x),mid=a.clone().lerp(b,.5);
      f.rod(pt(q,o,1.06).toArray(),pt(last,prev,1.06).toArray(),.026,zinc);
      if(len>.13){
        const pane=new G.BoxGeometry(len-.06,.84,.012).rotateZ(Math.asin(d.y/len)).rotateY(yaw).translate(mid.x,mid.y+.55,mid.z);
        f.add(pane,'#b5d0ca',0,'glass');
        for(const h of [.25,.82])for(const s of [-1,1]){
          const p=mid.clone().addScaledVector(d,s*(.5-.06/len));f.box(p.x,p.y+h,p.z,.089,.038,.035,zinc);}
      }
    }
    f.finish(scene,m,400);
    const beds=S.filter((q,i)=>i%7===3 && Math.abs(q.x+20)>4);
    const furniture={shade:[],bench:[],planter:[]};
    for(const [i,q] of beds.entries()){
      const [x,y,z]=point(q,OUT-.55,.235),mat=transform(x,y,z);
      const item=i%3===0?'bench':'planter',seat=transform(x-2,y,z,0,i%3===0?[1.59,1,1]:1);
      furniture[item].push(seat);furniture.shade.push(mat);
      const floorMark=new Fittings(mats,low);floorMark.face(0,.007,-1.30,.73,.57,9,Math.PI,-Math.PI/2);floorMark.finish(scene,mat,49);
    }
    for(const [kind,instances] of Object.entries(furniture)){draw(kind,instances);contactShadows(kind,instances);}
    // Retain the two legs of the existing platform marker and its road-facing orientation.
    const board=scene.children.filter(g=>g.userData.walkSign).flatMap(g=>g.children).find(o=>o.geometry?.parameters?.width===3.4);
    if(board){
      const c=document.createElement('canvas');c.width=1200;c.height=384;const ctx=c.getContext('2d');
      ctx.fillStyle='#354e48';ctx.fillRect(0,0,1200,384);ctx.strokeStyle='#c7b98f';ctx.lineWidth=4;ctx.strokeRect(18,17,1164,351);
      ctx.textAlign='center';ctx.fillStyle='#f1e6c6';ctx.font='bold 82px sans-serif';ctx.fillText('李子坝轻轨穿楼观景平台',600,130);
      ctx.font='32px sans-serif';ctx.fillText('LIZIBA STATION   /   VIEWING DECK',600,198);ctx.font='40px sans-serif';ctx.fillText('请在平台内拍照，过街请走斑马线',600,307);
      const map=new G.CanvasTexture(c);map.colorSpace=G.SRGBColorSpace;map.anisotropy=8;
      board.material[4].map=map;board.material[4].emissiveMap=map;board.material[4].emissive.set(0xffffff);lit.push([board.material[4],.33]);board.material[4].needsUpdate=true;
      const f=new Fittings(mats,low);f.box(0,1.36,0,1.26,.80,.084,zinc);
      f.face(0,1.36,.044,1.21,.76,8);f.face(0,1.36,-.044,1.21,.76,8,Math.PI);
      for(const x of [-1.5,1.5])f.rod([x,1.50,0],[0,1.50,0],.023,zinc);
      f.finish(board.parent,new G.Matrix4(),75);
    }
    return true;
  }
  function sidewalkRails(){
    const spans=W.streetRails||[],wall=scene.getObjectByName('lmA_conc');
    if(!spans.length||!wall)return;
    const verts=wall.geometry.attributes.position, anchors=new Map(), placements=[];
    const cell=(x,z)=>Math.floor(x)+','+Math.floor(z);
    function mark(v){
      const key=cell(v[0],v[2]);if(!anchors.has(key))anchors.set(key,[]);
      anchors.get(key).push(v);
    }
    for(const {a,b,start,end} of spans){
      const dx=b[0]-a[0],dz=b[2]-a[2],dy=b[1]-a[1],len=Math.hypot(dx,dz);
      if(len<.2)continue;
      for(let i=start;i<end;i++){
        const ground=(Math.hypot(verts.getX(i)-a[0],verts.getZ(i)-a[2])<len/2?a:b)[1];
        if(verts.getY(i)>ground+.6)verts.setY(i,verts.getY(i)-.78);
      }
      mark(a);mark(b);
      // Local X spans precisely one chord. Local Y remains vertical, including on the switchback.
      placements.push(new G.Matrix4().set(dx,0,-dz/len,(a[0]+b[0])/2, dy,1,0,(a[1]+b[1])/2+.20, dz,0,dx/len,(a[2]+b[2])/2, 0,0,0,1));
    }
    verts.needsUpdate=true;
    const cap=parts.cope?.geometry.attributes.position;
    if(cap){
      for(let i=0;i<cap.count;i++){
        const x=cap.getX(i),z=cap.getZ(i),y=cap.getY(i);
        let found=false;
        for(let dx=-1;dx<=1 && !found;dx++)for(let dz=-1;dz<=1 && !found;dz++){
          found=(anchors.get(cell(x+dx,z+dz))||[]).some(a=>Math.hypot(a[0]-x,a[2]-z)<.23 && y-a[1]>.98 && y-a[1]<1.24);
        }
        if(found)cap.setY(i,y-.78);
      }
      cap.needsUpdate=true;
    }
    draw('footrail',placements);
  }
  function facadeHardware(){
    const units=parts.facade?.find(mesh=>mesh.geometry.parameters?.width===.8 && mesh.geometry.parameters.height===.56);
    if(!units)return;
    const fittings=new Fittings(mats,low),centre=land.LZ.x0+39;
    for(const matrix of eachMatrix(units)){
      const p=delta.setFromMatrixPosition(matrix),x=p.x-centre,y=p.y-land.LZ.y0,z=p.z-land.LZ.z1;
      const fx=x-.122;
      for(const r of [.087,.146,.192])fittings.add(new G.TorusGeometry(r,.006,4,24).translate(fx,y,z+.159),zinc);
      for(const a of [0,1.047,2.094])fittings.rod([fx-.19*Math.cos(a),y-.19*Math.sin(a),z+.168],[fx+.19*Math.cos(a),y+.19*Math.sin(a),z+.168],.006,zinc);
      for(let i=0;i<6;i++)fittings.box(x+.246,y-.16+i*.061,z+.144,.213,.016,.043,'#91988e');
      fittings.rod([x+.39,y-.14,z],[x+.47,y-.26,z-.11],.023,'#c9c5b5');
    }
    const cages=parts.facade.find(mesh=>mesh.geometry.parameters?.width===1 && mesh.material.alphaTest>0);
    if(cages)for(const matrix of eachMatrix(cages)){
      const pos=new G.Vector3(),q=new G.Quaternion(),sz=new G.Vector3();matrix.decompose(pos,q,sz);
      for(const side of [-1,1])fittings.box(pos.x-centre+side*(sz.x/2-.018),pos.y-land.LZ.y0,pos.z-land.LZ.z1+sz.z/2,.033,sz.y,.035,zinc);
      for(const edge of [-1,1])fittings.box(pos.x-centre,pos.y-land.LZ.y0+edge*sz.y/2,pos.z-land.LZ.z1+sz.z/2,sz.x,.028,.037,zinc);
    }
    fittings.finish(scene,transform(centre,land.LZ.y0,land.LZ.z1),85);
  }
  function finishContacts(){
    if(cityContacts.length){draw('contact',cityContacts);cityContacts.length=0;}
  }
  function prepareKerb(){
    const kerb=parts.curb?.material;
    if(kerb?.map && !kerb.normalMap){bevelKerb(parts.curb.geometry);kerb.normalMap=normalFromHeight(kerb.map);kerb.normalScale.setScalar(.55);kerb.needsUpdate=true;}
  }
  function roadDetails(){
    if(exitCuts)excavateShops(exitCuts,[parts.wallBits,parts.wallVines].filter(Boolean));
    sidewalkRails();
    const iron=A2.r6d_iron,normal=A2.r6d_iron_n;
    const ironMaterial=iron && new G.MeshStandardMaterial({map:iron,normalMap:normal||null,alphaTest:.44,roughness:.79,metalness:.33,
      emissive:0xffffff,emissiveMap:iron,emissiveIntensity:.13,polygonOffset:true,polygonOffsetFactor:-6,polygonOffsetUnits:-6});
    if(ironMaterial){ironMaterial.onBeforeCompile=sh=>{sh.vertexShader=sh.vertexShader.replace('#include <uv_vertex>',
      '#include <uv_vertex>\nvMapUv.y=(2.+vMapUv.y)/3.; vEmissiveMapUv.y=(2.+vEmissiveMapUv.y)/3.;');};lit.push([ironMaterial,.24,'emissiveIntensity',.13]);mats.iron=ironMaterial;}
    function half(g,cell){const uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setX(i,(cell+uv.getX(i))*.5);uv.needsUpdate=true;}
    if(ironMaterial && parts.drain){half(parts.drain.geometry,1);parts.drain.material=ironMaterial;}
    if(ironMaterial && parts.roadDecals){
      const old=parts.roadDecals.geometry,{position,uv}=old.attributes,positionList=[],uvList=[],indices=[],keep=[];
      for(let i=0;i<position.count;i+=4){
        const u=uv.getX(i),v=uv.getY(i);
        if(u>=.5 || v<.49){for(let k=0;k<6;k++)keep.push(old.index.getX(i/4*6+k));continue;}
        const base=positionList.length/3;
        for(let j=0;j<4;j++){
          positionList.push(position.getX(i+j),position.getY(i+j),position.getZ(i+j));
          uvList.push(uv.getX(i+j)*2,uv.getY(i+j)*2-1);
        }
        indices.push(base,base+1,base+2,base,base+2,base+3);
      }
      old.setIndex(keep);
      const geo=new G.BufferGeometry();
      geo.setAttribute('position',new G.Float32BufferAttribute(positionList,3));geo.setAttribute('uv',new G.Float32BufferAttribute(uvList,2));geo.setIndex(indices);geo.computeVertexNormals();
      const mesh=new G.Mesh(geo,ironMaterial);mesh.renderOrder=2;mesh.receiveShadow=true;scene.add(mesh);
    }
    for(const g of [...(parts.signs||[]),...scene.children.filter(o=>o.userData.walkSign && o.children.some(c=>c.position.y===5.42))]){
      const face=g.children.find(o=>o.geometry?.type==='PlaneGeometry');
      if(!face)continue;const {width:w,height:h}=face.geometry.parameters;
      const f=new Fittings(mats,low),z=face.rotation.y===0?-.093:-.135;
      for(const s of [-1,1])f.box(0,s*h*.30,z,w*.91,.036,.037,'#92968f');
      for(const s of [-1,1]){f.box(s*w*.27,0,z-.025,.04,h*.76,.038,zinc);
        for(const y of [-h*.27,h*.27])f.box(s*w*.27,y,z-.050,.079,.069,.021,dark);}
      if(w<1.25 && h<.50)f.box(0,0,-.021,w-.009,h-.009,.040,'#9ea49d');
      face.updateMatrix();f.finish(g,face.matrix,78);face.material.roughness=.39;face.material.metalness=.16;
    }
    const heads=scene.children.filter(g=>g.children.some(o=>o.isGroup && o.position.y===5.93));
    if(heads.length){
      const c=document.createElement('canvas');c.width=96;c.height=72;
      const ctx=c.getContext('2d'),tex=new G.CanvasTexture(c);tex.colorSpace=G.SRGBColorSpace;
      const digits=new G.MeshBasicMaterial({map:tex});let last=-1;
      for(const g of heads){
        const f=new Fittings(mats,low);f.box(.14,5.94,-4.58,.17,.51,.49,dark);const near=f.finish(g,new G.Matrix4(),110);
        const mesh=new G.Mesh(new G.PlaneGeometry(.43,.43),digits);mesh.rotation.y=Math.PI/2;mesh.position.set(.231,5.94,-4.58);
        mesh.onBeforeRender=()=>{
          const sec=Math.floor(window.__game?.simT||0)%27;if(sec===last)return;last=sec;
          ctx.fillStyle='#1b211d';ctx.fillRect(0,0,96,72);ctx.fillStyle=['#ff6041','#60e7a3','#ffd460'][Math.floor(sec/9)];
          ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold 63px monospace';ctx.fillText(String(9-sec%9).padStart(2,'0'),48,38);tex.needsUpdate=true;
        };near.add(mesh);
      }
    }
    // Other road-surface authoring pass uses an instanced four-cell atlas. Replace its iron cell only.
    for(const im of scene.children.filter(o=>o.isInstancedMesh && o.geometry.attributes.aCell && o.geometry.type==='PlaneGeometry')){
      const cell=im.geometry.attributes.aCell,matrices=eachMatrix(im),rings=[];
      const image=im.material.map?.image;
      if(!im.material.isMeshBasicMaterial || !image || image.width/image.height!==4)continue;
      if(!ironMaterial)continue;
      for(let i=0;i<im.count;i++)if(cell.getX(i)===0){rings.push(matrices[i]);im.setMatrixAt(i,new G.Matrix4().makeScale(0,0,0));}
      if(!rings.length)continue;
      im.instanceMatrix.needsUpdate=true;const g=new G.PlaneGeometry(1,1).rotateX(-Math.PI/2);half(g,0);
      const shell=new G.InstancedMesh(g,ironMaterial,rings.length);
      rings.forEach((m,i)=>shell.setMatrixAt(i,m));shell.receiveShadow=true;shell.renderOrder=2;scene.add(shell);
    }
  }
  // These copies share a material and always change LOD together. Keep one
  // draw per cell instead of submitting every leaf spray as its own instance set.
  function joinedCopies(pieces){
    const positions=[],normals=[],uvs=[],colors=[],indices=[];
    for(const [source,,matrix] of pieces){
      const g=source.clone().applyMatrix4(matrix),p=g.attributes.position,base=positions.length/3;
      for(let i=0;i<p.count;i++){
        positions.push(p.getX(i),p.getY(i),p.getZ(i));
        const n=g.attributes.normal;normals.push(n.getX(i),n.getY(i),n.getZ(i));
        const u=g.attributes.uv;uvs.push(u.getX(i),u.getY(i));
        const c=g.attributes.color;if(c)colors.push(c.getX(i),c.getY(i),c.getZ(i));
      }
      for(let i=0;i<(g.index?.count??p.count);i++)indices.push(base+(g.index?g.index.getX(i):i));
    }
    const g=new G.BufferGeometry();g.setIndex(indices);
    for(const [name,data,n] of [['position',positions,3],['normal',normals,3],['uv',uvs,2],['color',colors,3]])if(data.length)g.setAttribute(name,new G.Float32BufferAttribute(data,n));
    return [[g,pieces[0][1],new G.Matrix4()]];
  }
  function upperCrown(parent,old){
    if(!A2.leafcards || !models.has('leafspray_near'))return false;
    const near=models.get('leafspray_near')[0],centres=new Map();
    for(const m of eachMatrix(old)){
      const p=new G.Vector3().setFromMatrixPosition(m),key=p.x+','+p.z;
      if(!centres.has(key))centres.set(key,new G.Matrix4().makeTranslation(p.x,p.y,p.z));
    }
    const far=[],nearPieces=[];
    for(let k=0;k<5;k++){
      const t=transform(0,0,0,k*Math.PI/5,[5.28,3.68,1]);
      far.push([old.geometry,old.material,t]);
    }
    // Tilt overlapping sprays around a central spray. Their outer hull follows
    // the 5.28 x 3.68 metre crown formerly drawn on five vertical billboards.
    for(let k=0;k<7;k++){
      const a=k*2.39996,central=k===0,r=central?0:1.12;
      const node=new G.Matrix4().makeTranslation(r*Math.cos(a),central?.24:.10+.38*Math.sin(a),r*Math.sin(a))
        .multiply(new G.Matrix4().makeRotationY(a)).multiply(new G.Matrix4().makeRotationZ(central?.27:.73*Math.cos(a)))
        .multiply(new G.Matrix4().makeScale(.73,.90,.73)).multiply(new G.Matrix4().makeTranslation(0,-4.57,0));
      nearPieces.push([near[0],near[1],node]);
    }
    models.set('uppercrown_near',joinedCopies(nearPieces));models.set('uppercrown_far',joinedCopies(far));
    parent.remove(old);draw('uppercrown',[...centres.values()],parent);return true;
  }
  function upperBarriers(parent,batch){
    // This steel batch also contains railings for the upper street. Select the
    // removable barrier pieces by their original centreline and assembly heights.
    const keep=[],found=new Map(),matrices=eachMatrix(batch);
    for(const [i,m] of matrices.entries()){
      const [x,y,z]=delta.setFromMatrixPosition(m).toArray(),centre=[300,311].find(c=>Math.abs(c-x)<1);
      if(centre && Math.abs(z-488.7)<.006 && [.045,.23,.49,.59,.94].some(h=>Math.abs(y-54-h)<.002))found.set(centre,true);
      else keep.push(i);
    }
    if(!found.size)return;
    const color=new G.Color(),indexMap=new Map();
    keep.forEach((i,j)=>{indexMap.set(i,j);batch.setMatrixAt(j,matrices[i]);if(batch.instanceColor){batch.getColorAt(i,color);batch.setColorAt(j,color);}});
    if(batch.userData.walkable)batch.userData.walkable=batch.userData.walkable.filter(([i])=>indexMap.has(i)).map(([i,s])=>[indexMap.get(i),s]);
    batch.count=keep.length;batch.instanceMatrix.needsUpdate=true;batch.computeBoundingSphere();
    draw('barrier',[...found.keys()].map(x=>transform(x,54,488.7,0,[1.30,1.2,.73])),parent);
  }
  function upper(parent){
    let source;A2.m_shelter?.traverse(o=>{if(o.isMesh && !source)source=o.geometry;});
    parent.addEventListener('childadded',({child})=>{
      if(child.name==='wayfinding'){
        // The surrounding terrace can have several sign batches. Locate the two relocated
        // 2.14 m street-name panels by their four vertices, following the terrace adapter.
        const p=child.geometry.attributes.position;
        for(const x of [140,310]){
          let corners=0;
          for(let i=0;i<p.count;i++)if(Math.abs(p.getX(i)-x)<.05 && Math.abs(p.getY(i)-57.01)<.30 && Math.abs(p.getZ(i)-489.16)<1.1)corners++;
          if(corners<4)continue;
          const f=new Fittings(mats,low);
          f.box(0,0,-.027,2.13,.533,.044,'#859794');
          for(const y of [-.15,.15])f.box(0,y,-.066,2.02,.029,.037,zinc);
          for(const y of [-.15,.15])f.box(0,y,-.096,.175,.058,.049,dark);
          f.finish(parent,transform(x,57.01,489.16,x<200?Math.PI/2:-Math.PI/2),76);
        }
        return;
      }
      if(child.isInstancedMesh){
        if(child.name==='hyd-box-steel')upperBarriers(parent,child);
        if(child.name==='hyd-crown-leaf' && upperCrown(parent,child))return;
        const type={'hyd-bin-bin':'bin','hyd-street-pole-street-pole':'lamp','hyd-banyan-bark':'trunk0'}[child.name];
        if(type){const matrices=eachMatrix(child);parent.remove(child);
          const tree=type==='trunk0';
          draw(type,tree?matrices.map(m=>m.clone().multiply(new G.Matrix4().makeScale(1.55,1,1.55))):matrices,parent);
          if(type==='bin')contactShadows(type,matrices,parent);
          if(type==='lamp')lampHalos(matrices,parent);
          if(tree){
            draw('pit',matrices.map(m=>{const v=new G.Vector3().setFromMatrixPosition(m);return transform(v.x,v.y+.002,v.z,0,[.42,1,.42]);}),parent);
            const foliage=matrices.map(m=>{const p=new G.Vector3(),q=new G.Quaternion(),sc=new G.Vector3();m.decompose(p,q,sc);
              return new G.Matrix4().compose(p,q,new G.Vector3(1,.85,1));});
            fillCanopy(foliage,parent);
          }
          return;
        }
        if(['hyd-street-arm-street-arm','hyd-street-head-street-head'].includes(child.name))parent.remove(child);
        return;
      }
      const top=child.geometry?.attributes.position;
      if(top && child.material?.map?.image && child.material.map.image===parts.curb?.material.map?.image && parts.curb?.material.normalMap){
        bevelKerb(child.geometry);child.material.normalMap=parts.curb.material.normalMap;child.material.normalScale.setScalar(.55);child.material.needsUpdate=true;
      }
      if(top?.count===48 && Math.abs(top.getY(0)-54.012)<.001 && mats.iron){
        const uv=child.geometry.attributes.uv;
        for(let i=0;i<uv.count;i++)uv.setX(i,(1+uv.getX(i))*.5);
        uv.needsUpdate=true;child.material=mats.iron;
      }
      if(child.geometry!==source || !source)return;
      // The existing terrace adapter places the shelter before this listener runs.
      const mat=transform(child.position.x,child.position.y,child.position.z,child.rotation.y,[.98,1,.69]);
      parent.remove(child);draw('shelter',[mat],parent);contactShadows('shelter',[mat],parent);busCollisions(mat);
      const f=new Fittings(mats,low);
      // The street is behind this stop. Route the flat guidance strip around its
      // east end, then step onto the existing 0.15 m-high pavement at z=489.
      const cornerX=2.56,frontZ=-1.10,nearX=-.26,sidewalkZ=489-child.position.z;
      function tile(x,z,h,alongZ){
        f.box(x,h+.006,z,.292,.010,.292,'#c2ad78',1);
        for(let k=-1;k<=1;k++)f.box(x+(alongZ?k*.083:0),h+.014,z+(alongZ?0:k*.083),alongZ?.031:.229,.009,alongZ?.229:.031,'#d3bf8e',1);
      }
      for(let x=nearX;x<cornerX-.12;x+=.30)tile(x,frontZ,0,false);
      for(let z=frontZ;z<sidewalkZ+.96;z+=.30)tile(cornerX,z,z>=sidewalkZ?.15:0,true);
      f.finish(parent,transform(child.position.x,child.position.y,child.position.z),55);
    });
  }
  // Cut two bays into the retaining wall at the uphill pavement. New vertices
  // carry the source triangle's interpolated lightmap, UVs and shading normals.
  let exitCuts;
  const excavated=new WeakSet();
  function excavateShops(boxes,late){
    const surfaces=late||[parts.wallBits,parts.wallVines].filter(Boolean);
    if(!late)for(const mesh of W.statics||[])if(/^lm[AG]_(stone|conc|rock|terrain|photo\d+)$/.test(mesh.name)){
      surfaces.push(mesh,...mesh.children.filter(child=>child.name.endsWith(' lining')));
    }
    for(const mesh of surfaces){
      if(excavated.has(mesh))continue;excavated.add(mesh);
      const g=mesh.geometry,p=g.attributes.position,ix=g.index,indices=[],extra=[];
      const id=i=>ix?ix.getX(i):i,xyz=(i,k)=>p.getComponent(i,k);
      for(let i=0;i<(ix?.count||p.count);i+=3){
        const ids=[id(i),id(i+1),id(i+2)];
        const near=boxes.filter(b=>[0,1,2].every(k=>ids.some(n=>xyz(n,k)>b[k]) && ids.some(n=>xyz(n,k)<b[k+3])));
        if(!near.length){indices.push(...ids);continue;}
        let polys=[ids.map((n,j)=>[xyz(n,0),xyz(n,1),xyz(n,2),+(j===0),+(j===1),+(j===2)])];
        for(const b of near){
          const outside=[];
          for(let poly of polys){
            for(let face=0;face<6 && poly.length;face++){
              const k=face%3,sign=face<3?1:-1,inside=[],away=[];
              for(let j=0;j<poly.length;j++){
                const a=poly[j],c=poly[(j+1)%poly.length],u=(a[k]-b[face])*sign,v=(c[k]-b[face])*sign;
                (u>=0?inside:away).push(a);
                if(u*v<0){const f=u/(u-v),n=a.map((x,m)=>x+f*(c[m]-x));inside.push(n);away.push(n);}
                if(u===0)away.push(a);
              }
              if(away.length>2)outside.push(away);poly=inside;
            }
          }
          polys=outside;
        }
        for(const poly of polys){
          const order=poly.map(v=>{const j=v.slice(3).indexOf(1);if(j>=0)return ids[j];extra.push([ids,v.slice(3)]);return p.count+extra.length-1;});
          for(let j=1;j<order.length-1;j++)indices.push(order[0],order[j],order[j+1]);
        }
      }
      if(!extra.length && indices.length===(ix?.count||p.count))continue;
      const next=new G.BufferGeometry();
      for(const [name,attr] of Object.entries(g.attributes)){
        const w=attr.itemSize,a=new Float32Array((p.count+extra.length)*w);
        for(let j=0;j<p.count;j++)for(let k=0;k<w;k++)a[j*w+k]=attr.getComponent(j,k);
        extra.forEach(([ids,weights],j)=>{for(let k=0;k<w;k++)a[(p.count+j)*w+k]=ids.reduce((sum,n,t)=>sum+a[n*w+k]*weights[t],0);});
        next.setAttribute(name,new G.BufferAttribute(a,w));
      }
      next.setIndex(indices);next.computeBoundingSphere();mesh.geometry=next;
    }
  }
  function exitTwo(station){
    if(station.userData.streetExitReady)return;
    const trees=W.lzNav?.cyls?.filter(c=>Math.abs(c.x+38.22)<.02 && c.z>32 && c.z<45);
    if(trees?.length!==2)return;
    station.userData.streetExitReady=true;
    station.traverse(o=>{
      if(!o.isMesh)return;
      if(['leaf','leaflight'].includes(o.material?.name)){o.visible=false;o.layers.disableAll();}
      if(o.material?.name!=='wood')return;
      const g=o.geometry,p=g.attributes.position,ix=g.index;
      // Keep the triangle numbers used by the station's camera-ray index.
      for(let i=0;i<ix.count;i+=3){const n=ix.getX(i);
        if(trees.some(t=>Math.abs(p.getX(n)-t.x)<1.1 && Math.abs(p.getZ(n)-t.z)<1.1 && p.getY(n)>t.y0-.07)){
          ix.setX(i+1,n);ix.setX(i+2,n);
        }
      }
      ix.needsUpdate=true;
    });
    // The approach, its kerbs and storefronts remain in the city geometry.
    // Keep small fixtures together so distant views across the river can skip
    // the entire group, including the shadow and depth passes.
    const streetLOD=new G.LOD(),group=new G.Group(),shells=new G.Group();
    streetLOD.position.set(-35.4,32,38);group.position.copy(streetLOD.position).negate();
    group.name='Guihuayuan street';shells.name='Guihuayuan storefronts';
    streetLOD.addLevel(group,0);streetLOD.addLevel(new G.Group(),low?50:60,.12);
    scene.add(streetLOD,shells);
    const stems=trees.map((t,i)=>{const m=transform(t.x,t.y0,t.z,i*2.1,[.53,.75,.53]);m.washIndex=i+2;return m;});
    draw('trunk1',stems,group);
    const crowns=trees.map((t,i)=>transform(t.x,t.y0,t.z,i*2.1,[.95,.76,.95]));
    fillCanopy(crowns,group);
    // The outer foliage is also the far silhouette at this isolated entrance.
    const spray=models.get('leafspray_near')?.[0];
    if(spray){
      const pieces=[];
      for(let j=0;j<6;j++){
        const a=j*2.399,r=j?.68:0;
        const mat=transform(r*Math.cos(a),4.55+.49*Math.sin(a),r*Math.sin(a),a,[.71,.72,.71])
          .multiply(new G.Matrix4().makeRotationZ(.42*Math.cos(a))).multiply(new G.Matrix4().makeTranslation(0,-4.57,0));
        pieces.push([spray[0],spray[1],mat]);
      }
      const blades=models.get('leafspray_near')[1];
      const twigs=pieces.map(([,,m])=>[blades[0],blades[1],m]);
      models.set('exitfoliage_near',[...joinedCopies(pieces),...joinedCopies(twigs.slice(1,4))]);models.set('exitfoliage_far',joinedCopies(pieces.slice(0,3)));draw('exitfoliage',crowns,group);
    }
    function solid(x,y,z,w,h,d,yaw=0){
      const b={x,z,y0:y,y1:y+h,hw:w/2,hd:d/2,yaw};exitBoxes.push(b);if(W.r6dNav && installed.has(W.r6dNav))W.r6dNav.addBox(b);
    }
    // Both rail centrelines are on the existing retaining caps, outside the 6.60 m ramp.
    const rails=[];
    for(const x of [-39.20,-32.20])for(const [start,end] of [[31.75,34.47],[34.47,37.19],[37.19,39.91]]){
      const z=(start+end)/2,y=31.8+(40.25-z)*2.49/11.1+.13;
      const m=transform(x,y,z,-Math.PI/2,[end-start,1,1]);
      m.elements[1]=-(end-start)*2.49/11.1;rails.push(m);
      solid(x,y-.40,z,.104,1.65,end-start);
    }
    draw('footrail',rails,group);
    const apron=new Fittings(mats,low);
    apron.box(-30.24,31.27,41.92,4.24,1.27,6.01,'#b2ad9e',1);
    apron.box(-30.24,32.52,38.92,4.24,1.24,.13,'#aaa697',1);
    apron.box(-30.24,33.15,38.92,4.28,.08,.17,zinc);
    for(let j=0;j<5;j++)apron.box(-30.24,31.909,39.25+j*1.28,4.22,.007,.013,'#756f61',1);
    // Carry the 1.2 m-wide access strip over the station's existing 14 cm
    // perimeter kerb. Its crown clears the kerb before the player's shoulder.
    const access=[[-34.34,31.802],[-32.77,31.956],[-32.03,31.956],[-31.55,31.905]];
    for(let j=1;j<access.length;j++){
      const [x0,y0]=access[j-1],[x1,y1]=access[j],grade=(y1-y0)/(x1-x0);
      const g=new G.BoxGeometry(x1-x0,.10,1.20).translate((x0+x1)/2,-.05,41.73);
      const p=g.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,p.getY(i)+y0+(p.getX(i)-x0)*grade);
      g.computeVertexNormals();apron.add(g,'#b6b0a1',1);
      floor('guihuayuan-shop-access',x0,x1,41.13,42.33,{x:x0,z:41.13,y:y0,gx:grade,gz:0});
    }
    apron.finish(shells);
    floor('guihuayuan-verge',-32.36,-28.12,38.915,44.925,31.905);
    for(const [i,type] of ['cycle','ebike','moto'].entries()){
      const x=-31.69+i*1.00,z=43.63+.09*(i%2),yaw=.20,scale=.82;
      const m=transform(x,31.91,z,yaw,scale);
      draw(type,[m],group);solid(x,31.91,z,.91*scale,1.18,1.77*scale,yaw);
    }
    const lx=-39.62,lz=38.1,ly=Math.max(land.groundH(lx,lz),31.8+(40.25-lz)*2.49/11.1+.15);
    const lamp=transform(lx,ly,lz,Math.PI/2,.78);
    draw('lamp',[lamp],group);lampHalos([lamp],group);solid(lx,ly,lz,.23,5.40,.23);
    const bx=-39.80,bz=40.83,by=Math.max(31.81,land.groundH(bx,bz)+.02),bm=transform(bx,by,bz,Math.PI/2,.82);
    const pad=new Fittings(mats,low);pad.box(bx,by-.22,bz,.72,.44,1.21,'#9c9b8b',1);
    draw('bin',[bm],group);solid(bx,by,bz,.48,.87,1.02);
    const stopX=-31.91,stopZ=35.67,stopY=Math.max(land.groundH(stopX,stopZ),32.53);
    const board=new Fittings(mats,low);
    board.box(0,1.17,0,.074,2.34,.079,zinc);board.box(0,1.63,0,.86,1.30,.085,'#6d7d78');
    board.face(0,1.63,.046,.81,1.24,4);board.face(0,1.63,-.046,.81,1.24,4,Math.PI);
    board.finish(group,transform(stopX,stopY,stopZ,-.56),110);solid(stopX,stopY,stopZ,.86,2.35,.10,-.56);
    pad.finish(group);
    const shops=[[-38.08,33.99,15.04,0,1,'桂园副食'],[-34.40,34.21,15.04,0,5,'顺发五金'],[-29.63,31.9,40.84,-Math.PI/2,12,'桂园鲜果']];
    const width=3.63;
    const cuts=shops.slice(0,2).map(([x,y,z])=>[x-width/2-.015,y-.15,z-1.95,x+width/2+.015,y+3.45,16.12]);
    cuts.push([-32.37,31.88,38.915,-28.08,34.75,44.925]);
    exitCuts=cuts;excavateShops(cuts);
    for(const [x,y,z,yaw,k,title] of shops){
      const m=transform(x,y,z,yaw),f=new Fittings(mats,low),win=.54,ww=2.32;
      f.box(0,1.26,-1.49,width,2.57,.09,'#ceb99b',1);
      f.box(0,-.071,-.71,width,.15,1.56,'#a49c8b',1);
      for(const side of [-1,1]){
        f.box(side*(width/2-.075),1.23,-.72,.15,2.49,1.55,'#b7aa90',1);
        f.box(side*(width/2-.15),1.27,-.027,.046,2.51,.075,zinc);
      }
      f.box(win,.18,-.27,ww,.36,.34,'#a09885',1);
      f.box(win,1.40,-.23,ww,2.10,.014,'#acbab5',0,'glass');
      for(const xx of [-.67,.66])f.box(xx,1.32,-.20,.048,2.26,.059,zinc);
      f.box(-1.16,1.18,-.47,.92,2.30,.022,'#aec6bf',0,'glass');
      f.rod([-1.51,.95,-.44],[-1.51,1.20,-.44],.015,zinc);
      f.box(-1.20,.066,-.16,1.05,.13,.31,'#9c998b',1);
      f.box(0,2.46,-.72,width,.13,1.56,'#ccc0a4',1);
      f.box(0,2.80,-.14,width,.61,.32,'#69716a');
      for(const side of [-1,1])f.box(side*(width/2-.1),2.61,.03,.075,.22,.20,zinc);
      if(k===12){f.box(0,2.495,.14,width+.04,.08,.55,'#8e614c',2);
        for(let q=0;q<9;q++)f.box(-width*.46+q*width*.115,2.44,.403,.115,.09,.035,'#d4c1a1',1);}f.box(0,3.17,-.08,width+.07,.08,.32,zinc);
      f.finish(shells,m,110);
      const c=document.createElement('canvas');c.width=960;c.height=152;
      const ctx=c.getContext('2d');ctx.fillStyle=['#35695b','#345e79','#8c4130'][[1,5,12].indexOf(k)];ctx.fillRect(0,0,960,152);
      ctx.strokeStyle='#d2b77f';ctx.lineWidth=3;ctx.strokeRect(6,6,948,140);
      ctx.fillStyle='#fff0cd';ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold 85px sans-serif';ctx.fillText(title,480,77);
      const tex=new G.CanvasTexture(c);tex.colorSpace=G.SRGBColorSpace;tex.anisotropy=4;
      const sign=new G.MeshStandardMaterial({map:tex,emissive:0xffffff,emissiveMap:tex,emissiveIntensity:.16,roughness:.49});
      lit.push([sign,.84,'emissiveIntensity',.16]);
      const signMesh=new G.Mesh(new G.PlaneGeometry(width-.08,.53),sign);signMesh.rotation.y=yaw;
      signMesh.position.copy(new G.Vector3(0,2.80,.024).applyMatrix4(m));shells.add(signMesh);
      const merch=m.clone().multiply(new G.Matrix4().makeTranslation(win,0,-.18));
      windowStock(group,merch,ww,k,A2.r6d_iron,U.uPN,low,false);
      const center=new G.Vector3(0,0,yaw?-.83:-.90).applyMatrix4(m);solid(center.x,y-.12,center.z,width,3.31,yaw?1.31:1.20,yaw);
    }
  }
  if(W.stationMesh)exitTwo(W.stationMesh);
  scene.addEventListener('childadded',({child})=>{if(child.name==='lz-interior')exitTwo(child);});
  prepareKerb();
  const kit={fixture,lamps,trees,shops,deck,roadDetails,facadeHardware,finishContacts,upper,navRegistration};
  W.r6d=kit;if(W.r6dNav)navRegistration(W.r6dNav);return kit;
}
