// Full-resolution lettering stays in CPU memory. Stream its highest needed mip to WebGL.
import * as THREE from '../lib/three.module.js';
export const signSources=new WeakSet();
export function signMipStreaming(scene,camera,renderer,enabled){
  if(!enabled)return ()=>{};
  const variants=new WeakMap(), records=new Map(), spans=new WeakMap();
  const center=new THREE.Vector3(),last=new THREE.Vector3(Infinity,0,0);
  let scanned=-Infinity, checked=-Infinity, children=-1, lastFocal=0;
  const root=t=>variants.get(t)||t;
  function collect(){
    for(const r of records.values()){r.bindings=[];r.uses=[];}
    scene.traverse(o=>{
      if(!o.isMesh)return;
      const mats=Array.isArray(o.material)?o.material:[o.material];
      for(const [slot,m] of mats.entries())for(const field of ['map','emissiveMap']){
        const t=root(m[field]);if(!t || !signSources.has(t.source))continue;
        let r=records.get(t);
        if(!r){r={texture:t,active:t,level:0,bindings:[],uses:[]};records.set(t,r);}
        r.bindings.push([m,field]);r.uses.push([o,slot]);
      }
    });
  }
  // Bound world units per original texel using the actual UV gradients of every face.
  function texelSpan(o,slot,t){
    const g=o.geometry;if(o.isInstancedMesh || !g.attributes.uv || g.attributes.position.count>5000 || t.repeat.x!==1 || t.repeat.y!==1)return Infinity;
    let cached=spans.get(g);if(!cached){cached=new Map();spans.set(g,cached);}
    const key=slot+'/'+t.image.width+'/'+t.image.height;
    if(cached.has(key))return cached.get(key);
    const pos=g.attributes.position,uv=g.attributes.uv,idx=g.index;
    const groups=Array.isArray(o.material)?g.groups.filter(x=>x.materialIndex===slot):[{start:0,count:idx?.count||pos.count}];
    let limit=0;
    for(const group of groups)for(let i=group.start;i+2<group.start+group.count;i+=3){
      const a=idx?idx.getX(i):i,b=idx?idx.getX(i+1):i+1,c=idx?idx.getX(i+2):i+2;
      const u=uv.getX(b)-uv.getX(a),v=uv.getY(b)-uv.getY(a),s=uv.getX(c)-uv.getX(a),q=uv.getY(c)-uv.getY(a),det=u*q-v*s;
      if(Math.abs(det)<1e-9)continue;
      let du=0,dv=0;
      for(const read of ['getX','getY','getZ']){
        const ab=pos[read](b)-pos[read](a),ac=pos[read](c)-pos[read](a);
        du+=((ab*q-ac*v)/det)**2;dv+=((ac*u-ab*s)/det)**2;
      }
      limit=Math.max(limit,Math.sqrt(du)/t.image.width,Math.sqrt(dv)/t.image.height);
    }
    cached.set(key,limit||Infinity);return limit||Infinity;
  }
  function select(r,level){
    if(r.level===level)return;
    let next=r.texture;
    if(level>0){
      const src=next.image,mip=document.createElement('canvas');
      mip.width=Math.max(1,Math.ceil(src.width/2**level));mip.height=Math.max(1,Math.ceil(src.height/2**level));
      const ctx=mip.getContext('2d');ctx.imageSmoothingQuality='high';ctx.drawImage(src,0,0,mip.width,mip.height);
      next=next.clone();next.source=new THREE.Source(mip);next.needsUpdate=true;variants.set(next,r.texture);
    }
    for(const [m,f] of r.bindings)if(root(m[f])===r.texture)m[f]=next;
    r.active.dispose();r.active=next;r.level=level;
  }
  return function update(){
    const now=performance.now(),focal=renderer.domElement.height/(2*Math.tan(camera.fov*Math.PI/360));
    const moved=last.distanceToSquared(camera.position), zoomed=Math.abs(lastFocal-focal)>=1;
    // Check immediately after a camera cut. During motion a 150 ms interval stays inside the 24 m safety margin.
    if(now-checked<150 && moved<100 && !zoomed)return;
    checked=now;
    const scan=scene.children.length!==children || now-scanned>2000;
    if(!scan && moved<1 && !zoomed)return;
    if(scan){collect();children=scene.children.length;scanned=now;}
    last.copy(camera.position);lastFocal=focal;
    for(const [texture,r] of records){
      if(!r.bindings.length){r.active.dispose();records.delete(texture);continue;}
      let level=5;
      for(const [o,slot] of r.uses){
        if(!o.visible)continue;
        o.updateWorldMatrix(true,false);const g=o.geometry;if(!g.boundingSphere)g.computeBoundingSphere();
        center.copy(g.boundingSphere.center).applyMatrix4(o.matrixWorld);
        const scale=o.matrixWorld.getMaxScaleOnAxis(),near=center.distanceTo(camera.position)-g.boundingSphere.radius*scale;
        if(near<24){level=0;break;}
        const pixels=texelSpan(o,slot,texture)*scale*focal/near;
        // Keep at least two source samples per projected pixel and one full 16px dimension.
        level=Math.min(level,Math.max(0,Math.floor(Math.log2(1/(2.5*pixels)))),Math.max(0,Math.floor(Math.log2(Math.min(texture.image.width,texture.image.height)/16))));
        if(!level)break;
      }
      select(r,level);
      // A newly added material may start using the same full-resolution source.
      if(scan)for(const [m,f] of r.bindings)if(root(m[f])===texture)m[f]=r.active;
    }
  };
}
