// Give the exposed underside of an exterior shell a finished surface. Keep the
// original floor/road geometry, height field, lighting material and UV layout.
import {BufferAttribute,BufferGeometry,DoubleSide,Mesh,Vector3} from '../lib/three.module.js';

export function lineShell(mesh,bounds){
  if(!mesh?.isMesh || mesh.isInstancedMesh || mesh.getObjectByName(mesh.name+' lining'))return;
  const src=mesh.geometry,p=src.attributes.position,idx=src.index;
  const a=new Vector3(),b=new Vector3(),c=new Vector3(),normal=new Vector3();
  const rows=Object.fromEntries(Object.keys(src.attributes).map(k=>[k,[]]));
  const areas=Array.isArray(bounds[0])?bounds:[bounds];
  const border=new Map(),zero=new Vector3(),faceNormal=new Vector3();
  const vertexKey=i=>[p.getX(i),p.getY(i),p.getZ(i)].map(n=>Math.round(n*1e5)).join(',');
  function vertex(i,offset,n,uv){
    for(const [name,attribute] of Object.entries(src.attributes)){
      const row=rows[name];
      if(name==='position')row.push(p.getX(i)+offset.x,p.getY(i)+offset.y,p.getZ(i)+offset.z);
      else if(name==='normal' && n)row.push(n.x,n.y,n.z);
      else if(name==='uv' && uv)row.push(...uv);
      else for(let k=0;k<attribute.itemSize;k++)row.push((name==='normal'?-1:1)*attribute.getComponent(i,k));
    }
  }
  function join(i,j,outer,inner){
    a.fromBufferAttribute(p,i).add(outer);b.fromBufferAttribute(p,j).add(outer);c.fromBufferAttribute(p,i).add(inner);
    const length=a.distanceTo(b),width=a.distanceTo(c);
    faceNormal.crossVectors(b.sub(a),c.sub(a));
    if(faceNormal.lengthSq()<1e-16)return;
    faceNormal.normalize();
    for(const [v,offset,uv] of [[i,outer,[0,0]],[j,outer,[length,0]],[i,inner,[0,width]],
      [i,inner,[0,width]],[j,outer,[length,0]],[j,inner,[length,width]]])vertex(v,offset,faceNormal,uv);
  }
  for(let j=0;j+2<(idx?.count??p.count);j+=3){
    const ids=[0,1,2].map(k=>idx?idx.getX(j+k):j+k);
    a.fromBufferAttribute(p,ids[0]);b.fromBufferAttribute(p,ids[1]);c.fromBufferAttribute(p,ids[2]);
    if(!areas.some(([xmin,xmax,ymin,ymax,zmin,zmax])=>
      Math.min(a.x,b.x,c.x)<=xmax && Math.max(a.x,b.x,c.x)>=xmin &&
      Math.min(a.y,b.y,c.y)<=ymax && Math.max(a.y,b.y,c.y)>=ymin &&
      Math.min(a.z,b.z,c.z)<=zmax && Math.max(a.z,b.z,c.z)>=zmin))continue;
    normal.crossVectors(b.sub(a),c.sub(a)).normalize().multiplyScalar(-.025);
    for(const i of [ids[2],ids[1],ids[0]])vertex(i,normal);
    // Return the 25 mm lining into the reveal. At a corner the two adjacent
    // panels end on different planes and need a narrow bevel between them.
    const keys=ids.map(vertexKey);
    for(let k=0;k<3;k++){
      const next=(k+1)%3,key=[keys[k],keys[next]].sort().join('/');
      const prior=border.get(key);
      if(!prior){border.set(key,{i:ids[k],j:ids[next],offset:normal.clone()});continue;}
      if(prior.offset.distanceToSquared(normal)>1e-10)join(ids[k],ids[next],prior.offset,normal);
      border.delete(key);
    }
  }
  for(const edge of border.values())join(edge.i,edge.j,zero,edge.offset);
  if(!rows.position.length)return;
  const geo=new BufferGeometry();
  for(const [k,v] of Object.entries(rows))geo.setAttribute(k,new BufferAttribute(new Float32Array(v),src.attributes[k].itemSize));
  // Retaining walls meet at shallow angles around the open cut. Both sides of
  // the thin lining can be seen at the joints. Follow the exterior's live
  // day/night atlas and shader hooks while keeping this finish local to the cut.
  const source=mesh.material,finish=source.clone();
  finish.side=DoubleSide;
  if(source.userData.wr){
    // The cut face is plain stone. The exterior's parallax shader projects a
    // façade height field and has no tangent frame on a narrow bevel.
    finish.normalMap=null;finish.bumpMap=null;
  }else{
    finish.onBeforeCompile=(shader,renderer)=>source.onBeforeCompile(shader,renderer);
    finish.customProgramCacheKey=()=>source.customProgramCacheKey();
  }
  finish.color=source.color;finish.emissive=source.emissive;
  const inner=new Mesh(geo,finish);
  inner.onBeforeRender=()=>{
    if(finish.lightMap!==source.lightMap){finish.lightMap=source.lightMap;finish.needsUpdate=true;}
    finish.lightMapIntensity=source.lightMapIntensity;finish.emissiveIntensity=source.emissiveIntensity;
  };
  inner.name=mesh.name+' lining';inner.receiveShadow=mesh.receiveShadow;mesh.add(inner);
}

// The old roadside coping has a top, two vertical edges and two narrow lips.
// Its underside is visible from the lower pavement and the station entrance.
const copingMeshes=new WeakMap(),openTunnels=new WeakSet();
export function finishRoadEdges(parts,scene){
  // The riverside tunnel is lined with the inward faces of a box. Remove its
  // entrance lid: from the opposite pavement it cuts across the tunnel mouth.
  for(const portal of scene.children.filter(o=>o.name==='portal')){
    if(openTunnels.has(portal))continue;
    openTunnels.add(portal);
    for(const mesh of portal.children){
      const geometry=mesh.geometry,material=mesh.material;
      if(!material?.isMeshBasicMaterial)continue;
      if(geometry.type==='PlaneGeometry'){
        // These translucent planes are the haze inside the bore.
        material.side=DoubleSide;material.needsUpdate=true;
        continue;
      }
      if(geometry.type!=='BoxGeometry' || geometry.parameters.width!==60)continue;
      const normals=geometry.attributes.normal,index=geometry.index,kept=[];
      for(let i=0;i<index.count;i+=3){
        const a=index.getX(i);
        if(normals.getX(a)*Math.sign(mesh.position.x)<-.99)continue;
        kept.push(a,index.getX(i+1),index.getX(i+2));
      }
      geometry.setIndex(kept);
      geometry.clearGroups();
      // At the river bend the outer flank of the bore is exposed below the
      // embankment. Give it the cast concrete of the portal surround.
      const surround=portal.children.find(o=>o.geometry?.type==='ExtrudeGeometry');
      if(surround){
        const skin=new Mesh(geometry,surround.material);
        skin.position.copy(mesh.position);skin.scale.set(1,1.02,1.02);
        skin.name='Tunnel exterior';skin.receiveShadow=true;portal.add(skin);
      }
    }
  }
  // The kerb, drainage channel and stone cladding are thin strips.
  // An observer on a lower terrace or inside the station sees their reverse.
  for(const strip of [parts.curb,parts.wallBits,parts.gut]){
    if(strip && strip.material.side!==DoubleSide){strip.material.side=DoubleSide;strip.material.needsUpdate=true;}
  }
  const mesh=parts.cope;
  if(!mesh)return;
  const previous=copingMeshes.get(mesh);
  if(previous?.source===mesh.geometry)return;
  if(previous){previous.soffit.removeFromParent();previous.soffit.geometry.dispose();}
  const g=mesh.geometry,p=g.attributes.position,uv=g.attributes.uv,n=g.attributes.normal,idx=g.index;
  const attrs=Object.fromEntries(Object.keys(g.attributes).map(k=>[k,[]]));
  for(let j=0;j+2<(idx?.count??p.count);j+=3){
    const ids=[0,1,2].map(k=>idx?idx.getX(j+k):j+k),us=ids.map(i=>uv.getX(i));
    // Only the full-width upper paving strip spans the texture. The two
    // lower bevels use narrow strips from its left and right edges.
    if(Math.abs(n.getY(ids[0]))<.85 || Math.max(...us)-Math.min(...us)<.75)continue;
    for(const i of ids.reverse())for(const [name,attribute] of Object.entries(g.attributes)){
      for(let k=0;k<attribute.itemSize;k++){
        const value=attribute.getComponent(i,k);
        attrs[name].push(name==='position' && k===1 ? value-.08 : name==='normal' ? -value : value);
      }
    }
  }
  if(!attrs.position.length)return;
  const geo=new BufferGeometry();
  for(const [name,values] of Object.entries(attrs))geo.setAttribute(name,new BufferAttribute(new Float32Array(values),g.attributes[name].itemSize));
  mesh.material.side=DoubleSide;mesh.material.needsUpdate=true;
  const soffit=new Mesh(geo,mesh.material);
  soffit.name='coping soffit';soffit.receiveShadow=mesh.receiveShadow;mesh.add(soffit);copingMeshes.set(mesh,{source:g,soffit});
}
