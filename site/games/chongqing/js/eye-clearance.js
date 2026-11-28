// Walking uses a world-space sphere for the head. The navigation capsule still
// owns floor selection and wall sliding. Check the rendered triangles as well
// for overhanging signs, beam ends and trim outside a collider's footprint.
import {Box3,Matrix4,Triangle,Vector3} from '../lib/three.module.js';

export function eyeClearance(world){
  const grid=new Map(),seen=new WeakSet();
  const point=new Vector3(),closest=new Vector3(),triangle=new Triangle();
  const chunkCache=new WeakMap();
  const key=(x,y,z)=>[Math.floor(x/4),Math.floor(y/4),Math.floor(z/4)].join(',');
  function blocks(mesh){
    let chunks=chunkCache.get(mesh);
    if(chunks)return chunks;
    const geom=mesh.geometry,indices=geom.index,vertices=geom.attributes.position;
    const total=indices?.count??vertices.count;
    chunks=[];
    for(let i=0;i<total;i+=96){
      const end=Math.min(total,i+96),box=new Box3();
      for(let j=i;j<end;j++)box.expandByPoint(closest.fromBufferAttribute(vertices,indices?indices.getX(j):j).applyMatrix4(mesh.matrixWorld));
      chunks.push({box,i,end});
    }
    chunkCache.set(mesh,chunks);return chunks;
  }
  function indexMesh(mesh){
    if(seen.has(mesh)||!mesh.visible||!mesh.geometry?.attributes.position)return;
    seen.add(mesh);
    for(const chunk of blocks(mesh)){
      const box=chunk.box.clone().expandByScalar(.52),lo=box.min,hi=box.max;
      for(let x=Math.floor(lo.x/4);x<=Math.floor(hi.x/4);x++)
        for(let y=Math.floor(lo.y/4);y<=Math.floor(hi.y/4);y++)
          for(let z=Math.floor(lo.z/4);z<=Math.floor(hi.z/4);z++){
            const k=[x,y,z].join(',');
            if(!grid.has(k))grid.set(k,[]);
            grid.get(k).push({mesh,chunk});
          }
    }
  }
  function meshTouches(mesh,{box,i,end},radius){
    if(box.distanceToPoint(point)>=radius)return false;
    const g=mesh.geometry,idx=g.index,p=g.attributes.position;
    for(let j=i;j<end;j+=3){
      triangle.a.fromBufferAttribute(p,idx?idx.getX(j):j).applyMatrix4(mesh.matrixWorld);
      triangle.b.fromBufferAttribute(p,idx?idx.getX(j+1):j+1).applyMatrix4(mesh.matrixWorld);
      triangle.c.fromBufferAttribute(p,idx?idx.getX(j+2):j+2).applyMatrix4(mesh.matrixWorld);
      if(triangle.closestPointToPoint(point,closest).distanceToSquared(point)<radius*radius)return true;
    }
    return false;
  }
  // Street masonry and vines are merged across many blocks. Index their
  // triangle runs horizontally so checking a pavement needn't scan the city.
  const streetGrid=new Map(),indexedGeometry=new WeakMap(),streetFixtures=new Set();
  function addStreetMesh(mesh){
    if(!mesh?.isMesh || mesh.isInstancedMesh)return;
    streetFixtures.add(mesh);
    if(!mesh.visible || indexedGeometry.get(mesh)===mesh.geometry)return;
    chunkCache.delete(mesh);indexedGeometry.set(mesh,mesh.geometry);mesh.updateWorldMatrix(true,false);
    for(const chunk of blocks(mesh)){
      const {min,max}=chunk.box,entry={mesh,chunk,geometry:mesh.geometry};
      for(let x=Math.floor((min.x-.52)/16);x<=Math.floor((max.x+.52)/16);x++){
        for(let z=Math.floor((min.z-.52)/16);z<=Math.floor((max.z+.52)/16);z++){
          const k=x+','+z;
          if(!streetGrid.has(k))streetGrid.set(k,[]);
          streetGrid.get(k).push(entry);
        }
      }
    }
  }
  const trunkGrid=new Map(),planted=new WeakSet();
  function addTrunks(batch){
    if(!batch?.isInstancedMesh || planted.has(batch))return;
    planted.add(batch);batch.updateWorldMatrix(true,false);
    const geometry=batch.geometry;
    if(!geometry.boundingBox)geometry.computeBoundingBox();
    for(let i=0;i<batch.count;i++){
      const transform=new Matrix4();
      batch.getMatrixAt(i,transform);transform.premultiply(batch.matrixWorld);
      const box=geometry.boundingBox.clone().applyMatrix4(transform);
      const trunk={box,batch,geometry,matrixWorld:transform};
      for(let x=Math.floor((box.min.x-.52)/4);x<=Math.floor((box.max.x+.52)/4);x++)
        for(let z=Math.floor((box.min.z-.52)/4);z<=Math.floor((box.max.z+.52)/4);z++){
          const k=x+','+z;
          if(!trunkGrid.has(k))trunkGrid.set(k,[]);
          trunkGrid.get(k).push(trunk);
        }
    }
  }
  function streets(parts){
    addTrunks(parts.tree_trunk0);addTrunks(parts.tree_trunk1);
    for(const item of [parts.cope,parts.cope?.getObjectByName('coping soffit'),parts.wallBits,parts.wallVines,parts.treeCrown,...(parts.treeCrown3s||[]),
      ...(world.statics||[]).filter(m=>m.name==='lmA_stone'),
      ...(world.hydMeshes||[]).filter(m=>m.name==='hyd_wood')])addStreetMesh(item);
  }
  function blocked(x,y,z,radius=.12,streetMargin=radius){
    // The streamed entrance cuts replace buffers on the existing street meshes.
    // Refresh changed buffers before testing the next walk or teleport.
    for(const mesh of streetFixtures)if(mesh.parent && mesh.visible && indexedGeometry.get(mesh)!==mesh.geometry)addStreetMesh(mesh);
    point.set(x,y,z);
    for(const {mesh,chunk} of grid.get(key(x,y,z))||[]){
      if(meshTouches(mesh,chunk,radius))return true;
    }
    for(const {mesh,chunk,geometry} of streetGrid.get(Math.floor(x/16)+','+Math.floor(z/16))||[]){
      if(mesh.parent && mesh.visible && mesh.geometry===geometry && meshTouches(mesh,chunk,streetMargin))return true;
    }
    for(const trunk of trunkGrid.get(Math.floor(x/4)+','+Math.floor(z/4))||[]){
      if(trunk.batch.visible && trunk.box.distanceToPoint(point)<streetMargin &&
        blocks(trunk).some(chunk=>meshTouches(trunk,chunk,streetMargin)))return true;
    }
    if(z>444 && world.hydCameraMeshes){
      for(const mesh of world.hydCameraMeshes(x,y,z,true)){
        if(mesh.userData.boomBounds.distanceToPoint(point)>=radius)continue;
        for(const chunk of blocks(mesh))if(meshTouches(mesh,chunk,radius))return true;
      }
    }
    return false;
  }
  function stationReady(){
    world.stationMesh.updateWorldMatrix(true,true);
    world.stationMesh.traverse(o=>{if(o.isMesh)indexMesh(o);});
  }
  function streetSigns(scene){
    scene.traverseVisible(o=>{
      if(!o.userData.walkSign)return;
      o.updateWorldMatrix(true,true);o.traverse(child=>{if(child.isMesh)indexMesh(child);});
    });
  }
  return {blocked,stationReady,streetSigns,streets};
}
