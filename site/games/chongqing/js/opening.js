// The gate camera looks across the river. Distant textures retain their original colors and UV layout.
import * as THREE from '../lib/three.module.js';
import {previews,skyStats,skyHalf} from './phone-previews.js?v=540a81c8f0';
export {previews,skyStats};
const bytes = text => Uint8Array.from(atob(text), c => c.charCodeAt(0));
export async function thumbnail(name) {
  const pixels = new Uint8ClampedArray(bytes(previews[name]).buffer);
  const bitmap = await createImageBitmap(new ImageData(pixels,8,8));
  const texture = new THREE.Texture(bitmap);
  texture.needsUpdate = true;
  return texture;
}
export function daySky() {
  const t = new THREE.DataTexture(new Uint16Array(bytes(skyHalf).buffer),32,16,THREE.RGBAFormat,THREE.HalfFloatType);
  t.colorSpace=THREE.LinearSRGBColorSpace; t.minFilter=t.magFilter=THREE.LinearFilter; t.flipY=true;
  t.mapping=THREE.EquirectangularReflectionMapping; t.needsUpdate=true;
  return t;
}
export function stationProxy(scene,L) {
  const group=new THREE.Group(), material=new THREE.MeshStandardMaterial({color:0xc3bdac,roughness:0.9});
  function box(x0,y0,z0,x1,y1,z1) {
    const m=new THREE.Mesh(new THREE.BoxGeometry(x1-x0,y1-y0,z1-z0),material);
    m.position.set((x0+x1)/2,(y0+y1)/2,(z0+z1)/2);group.add(m);
  }
  box(L.x0,L.y0,L.z0,L.x1,L.holeLo,L.z1);
  box(L.x0,L.holeLo,L.z0,L.x1,L.holeHi,L.hz0);
  box(L.x0,L.holeLo,L.hz1,L.x1,L.holeHi,L.z1);
  for(let i=0;i<3;i++)box(L.x0+3+i*25,L.holeHi,L.tz0,L.x0+22+i*25,L.top,L.tz1);
  group.name='liziba-opening-proxy';scene.add(group);
  return ()=>{group.removeFromParent();for(const m of group.children)m.geometry.dispose();material.dispose();};
}

// Let the renderer draw the previously installed group, including its first shader/texture uploads,
// before spending more main-thread time on the next part of the city.
export async function buildStreet(tasks) {
  for (const build of tasks) {
    const start=performance.now();
    build();
    await new Promise(done=>requestAnimationFrame(()=>requestAnimationFrame(done)));
    const cost=performance.now()-start;
    await new Promise(done=>setTimeout(done,Math.max(80,Math.min(1200,cost*4))));
  }
}

// Broad phase for the pedestrian probes along Hongyadong. The narrow phase still uses
// Three's original vertices, material side and ray-triangle intersection.
export function pedestrianWallCells(meshes, x0, x1, minY, maxY, nearZ, farZ) {
  const width=16, cells=Array.from({length:Math.floor((x1-x0)/width)+1},()=>[]);
  const cell=x=>Math.max(0,Math.min(cells.length-1,Math.floor((x-x0)/width)));
  const v=new THREE.Vector3(), epsilon=1e-4;
  for(const mesh of meshes) {
    const g=mesh.geometry, pos=g.attributes.position;
    if(mesh.raycast!==THREE.Mesh.prototype.raycast || g.morphAttributes.position?.length || Array.isArray(mesh.material)) {
      for(const group of cells)group.push(mesh);
      continue;
    }
    const points=new Float64Array(pos.count*3);
    for(let i=0;i<pos.count;i++)v.fromBufferAttribute(pos,i).applyMatrix4(mesh.matrixWorld).toArray(points,3*i);
    const indices=cells.map(()=>[]), index=g.index;
    const end=Math.min(index?.count??pos.count,g.drawRange.start+g.drawRange.count);
    for(let i=g.drawRange.start;i+2<end;i+=3) {
      const a=index?index.getX(i):i,b=index?index.getX(i+1):i+1,c=index?index.getX(i+2):i+2;
      const av=a*3,bv=b*3,cv=c*3;
      const lo=Math.min(points[av],points[bv],points[cv])-epsilon,hi=Math.max(points[av],points[bv],points[cv])+epsilon;
      if(hi<x0 || lo>x1 || Math.max(points[av+1],points[bv+1],points[cv+1])<minY-epsilon ||
        Math.min(points[av+1],points[bv+1],points[cv+1])>maxY+epsilon ||
        Math.max(points[av+2],points[bv+2],points[cv+2])<nearZ-epsilon ||
        Math.min(points[av+2],points[bv+2],points[cv+2])>farZ+epsilon)continue;
      for(let k=cell(lo);k<=cell(hi);k++)indices[k].push(a,b,c);
    }
    if(!g.boundingSphere)g.computeBoundingSphere();
    for(const [k,list] of indices.entries())if(list.length) {
      const geo=new THREE.BufferGeometry();geo.setAttribute('position',pos);geo.setIndex(list);
      geo.boundingSphere=g.boundingSphere;geo.boundingBox=g.boundingBox;
      const subset=new THREE.Mesh(geo,mesh.material);subset.matrixWorld.copy(mesh.matrixWorld);subset.layers.mask=mesh.layers.mask;
      cells[k].push(subset);
    }
  }
  return x=>cells[cell(x)];
}
