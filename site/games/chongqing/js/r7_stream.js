// Coordinates cover the extent of the geometry, including the approaches to a stop.
// Several roads share instanced furniture, rolling stock and the same texture atlases.
export const areas = {
  hyd: [100, 345, 446, 505],
  bank: [-600, 850, 430, 650],
  bridge: [364, 423, 125, 464],
  monument: [38, 124, 440, 510],
  theatre: [164, 311, 149, 226],
  liziba: [-92, 57, 24, 110],
  west: [-720,80,-210,156],
  east: [80,700,-210,156],
  north: [-720, 700, -210, 156],
  raffles: [506, 800, 340, 520]
};
export function distanceTo(area, {x,z}) {
  const [a,b,c,d] = areas[area];
  return Math.hypot(Math.max(a-x,0,x-b), Math.max(c-z,0,z-d));
}
export function fileGroup(f) {
  if (/^(r7n_|pc_)/.test(f)) return 'character';
  if (/^lz_in/.test(f)) return 'stationInterior';
  if (/^hyd(in_|_in)/.test(f)) return 'hydInterior';
  if (/^(hyd[23]_|m_hy(front|gate|hall|pav|tower))/.test(f)) return 'facade';
  if (f.startsWith('r6a_station')) return 'station';
  if (f.startsWith('r6a_')) return 'train';
  if (/^r6c_(paving|formwork)/.test(f)) return 'stone';
  if (f.startsWith('r6c_')) return f.slice(4,-4);
  if (f.startsWith('r6d_')) return 'kit';
  if (/^(m_wk|walkers2)/.test(f)) return 'crowd';
  if (/^(car2_|m_(cqtaxi|evsedan|minicar|midsuv|bigsuv|cqsedan|wheel|rider|motoman|cqbus)[._])/.test(f)) return 'cars';
  if (f.startsWith('leafcards')) return 'foliage';
  if (/^m_(trunk1|bench|bin|shelter)[._]/.test(f)) return 'verge';
  if (f.startsWith('m_trunk')) return 'trees';
  if (f.startsWith('shops_')) return 'shops';
  if (f.startsWith('lz_mural')) return 'mural';
  if (/^(m_p_|waiters|posters)/.test(f))return 'staticPeople';
  if (/^(m_lamphead|m_polebase|retwall_nh)/.test(f))return 'lamps';
  if (/^(far_roofs|spiral_park)/.test(f)) return 'bank';
  if (f.startsWith('rf_')) return 'raffles';
  return 'fixtures';
}

export function cityFiles(man, {low, fleet, legacyHyd}) {
  const oldVehicles = /^m_(cqtaxi|evsedan|minicar|midsuv|bigsuv|cqsedan|wheel)[._]/;
  const lowWalkers = /^m_wk(a_[mf]_(idle|phone|look)|_(m10|m02|m09|f05|f12|f03)(\.glb|\.bin|_[bho]\.))/;
  return Object.keys(man).filter(f => {
    if (f.includes('/') || !/\.(bin|glb|json|webp|jpg|png)$/.test(f)) return false;
    const group = fileGroup(f);
    if (['character','stationInterior','hydInterior'].includes(group)) return false;
    if (f.startsWith('car2_')) return fleet && !(low && f.endsWith('_near.bin'));
    if (fleet && oldVehicles.test(f)) return false;
    if (/^m_hy(front|gate|hall|pav|tower)/.test(f)) {
      return legacyHyd && !(low && /^m_hy(front|gate|hall|pav|tower)\.(bin|glb)$/.test(f));
    }
    if (low && (group==='raffles' || group==='cars' || (f.startsWith('m_wk') && !lowWalkers.test(f)))) return false;
    return true;
  });
}

// Requests already on the wire finish. The very next free slot consults the
// current destination again, including prerequisites shared by several areas.
export function streamQueue(concurrency=6, retryFailed=true) {
  const waiting = [], jobs = new Map();
  let active=0, rank=()=>0;
  function pump() {
    while (active<concurrency && waiting.length) {
      waiting.sort((a,b)=>rank(a.group)-rank(b.group));
      if(rank(waiting[0].group)===Infinity)return;
      const job=waiting.shift();
      active++;
      Promise.resolve().then(job.run).then(job.resolve, error=>{
        if(retryFailed)jobs.delete(job.key);
        job.reject(error);
      }).finally(()=>{active--;pump();});
    }
  }
  return {
    priority(fn) {rank=fn;},
    wake:pump,
    add(key, group, run) {
      if(!jobs.has(key)) jobs.set(key,new Promise((resolve,reject)=>{
        waiting.push({key,group,run,resolve,reject});
        queueMicrotask(pump);
      }));
      return jobs.get(key);
    }
  };
}

// Each member is pinned to the original source hash so merging a newer asset
// can never serve an obsolete member from an otherwise valid, cached bundle.
export function packedAssets(catalog, hashes, fetchPack) {
  const buffers=new Map(), remaining=new Map(), ahead=streamQueue(3);
  let wantedPacks=new Map();
  ahead.priority(path=>wantedPacks.get(path)??Infinity);
  for(const [key,[path]] of Object.entries(catalog)){
    if(!remaining.has(path))remaining.set(path,new Set());
    remaining.get(path).add(key);
  }
  function load(path) {
    if(!buffers.has(path))buffers.set(path,(async()=>{
      const response=await fetchPack(path);
      return new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).blob();
    })().catch(()=>null));
    return buffers.get(path);
  }
  function valid(key,source) {
    const entry=catalog[key];
    return entry && hashes[source]===entry[3] && typeof DecompressionStream==='function' && remaining.has(entry[0]);
  }
  async function member(key, source=key, mime='application/octet-stream') {
    if(!valid(key,source))return null;
    const [path,start,size]=catalog[key], blob=await load(path);
    const members=remaining.get(path);
    members?.delete(key);
    if(!members?.size){remaining.delete(path);buffers.delete(path);}
    if (!blob || start+size>blob.size) return null;
    return new Response(blob.slice(start,start+size,mime),{headers:{'Content-Length':String(size)}});
  }
  return {member, prefetch(key) {if(valid(key,key))void load(catalog[key][0]);}, stage(keys) {
    wantedPacks=new Map();
    for(const key of keys)if(valid(key,key)){
      const path=catalog[key][0];
      if(!wantedPacks.has(path))wantedPacks.set(path,wantedPacks.size);
    }
    for(const path of wantedPacks.keys()) ahead.add(path,path,async()=>{if(remaining.has(path))await load(path);});
    ahead.wake();
  }, releaseOpening() {
    for(const path of buffers.keys())if(path.startsWith('assets_min/')){buffers.delete(path);remaining.delete(path);}
  }};
}

// Use the authored pavement colour for a non-finite lit edge fragment.
// A single invalid HDR sample would otherwise contaminate every bloom mip.
export function preparePavement(material) {
  const previous=material.onBeforeCompile, key=material.customProgramCacheKey();
  material.onBeforeCompile=function(shader,renderer){
    previous.call(this,shader,renderer);
    shader.fragmentShader=shader.fragmentShader.replace('#include <fog_fragment>',
      `#include <fog_fragment>
       if (any(isnan(gl_FragColor.rgb)) || any(isinf(gl_FragColor.rgb))) gl_FragColor.rgb = diffuse;`);
  };
  material.customProgramCacheKey=()=>key+'-finite-pavement';
  material.needsUpdate=true;
}

// Compile only the visible material/object combinations in the landing view.
// The real scene supplies lights, fog and environment. Borrow geometry and
// materials without reparenting any of the live objects.
export async function warmView(T,renderer,scene,camera,includeHidden=false) {
  const view=new T.Frustum().setFromProjectionMatrix(new T.Matrix4().multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
  // These tiers last rendered from the departure camera. Select the target's
  // facade and fittings before collecting their shader variants under the mask.
  for(const name of ['r6c-theatre','r6c-monument','r6c-bridge']){
    scene.getObjectByName(name)?.traverseVisible(o=>{if(o.isLOD)o.update(camera);});
  }
  const batch=new T.Group(), sphere=new T.Sphere(), compiling=new Map();
  scene[includeHidden?'traverse':'traverseVisible'](o=>{
    if(!o.isMesh || !o.layers.test(camera.layers) || !o.material)return;
    const materials=Array.isArray(o.material)?o.material:[o.material];
    if(materials.every(m=>renderer.properties.get(m).currentProgram))return;
    if(o.isInstancedMesh || o.isBatchedMesh) {
      if(!o.boundingSphere)o.computeBoundingSphere();
      sphere.copy(o.boundingSphere);
    }else{
      if(!o.geometry.boundingSphere)o.geometry.computeBoundingSphere();
      sphere.copy(o.geometry.boundingSphere);
    }
    sphere.applyMatrix4(o.matrixWorld);
    if(!view.intersectsSphere(sphere) || sphere.distanceToPoint(camera.position)>100)return;
    const g=o.geometry, morph=g.morphAttributes;
    const variant=[o.type,!!o.instanceColor,!!o.morphTexture,!!g.attributes.tangent,g.attributes.color?.itemSize,
      morph.position?.length,morph.normal?.length,morph.color?.length].join('/');
    for(const m of materials){
      if(renderer.properties.get(m).currentProgram)continue;
      const variants=compiling.get(m)||new Set();
      if(variants.has(variant))continue;
      variants.add(variant);compiling.set(m,variants);
      const sample=Object.create(o);sample.children=[];sample.material=m;batch.children.push(sample);
    }
  });
  if(!batch.children.length)return false;
  await renderer.compileAsync(batch,camera,scene);
  return true;
}
