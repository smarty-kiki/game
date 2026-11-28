// Attach the station as one transaction. The existing facade stays usable on a failed download.
import * as THREE from '../lib/three.module.js';
import {groundH} from './terrain.js?v=540a81c8f0';
import {lineShell,finishRoadEdges} from './interior-lining.js?v=540a81c8f0';

// Cut the actual triangles so that the colour, shadow and GTAO passes see the same openings.
// These static meshes all use game coordinates in their position buffer.
function subtractBox(poly, box) {
  for (let axis = 0; axis < 3; axis++) {
    if (poly.every(v=>v[axis]<=box[axis]) || poly.every(v=>v[axis]>=box[axis+3])) return [poly];
  }
  const outside = [];
  for (let face = 0; face < 6 && poly.length; face++) {
    const axis = face % 3, sign = face < 3 ? 1 : -1;
    const inner = [], outer = [];
    for (let i=0; i<poly.length; i++) {
      const a = poly[i], b = poly[(i+1) % poly.length];
      const da = (a[axis]-box[face])*sign, db = (b[axis]-box[face])*sign;
      (da >= 0 ? inner : outer).push(a);
      if ((da>0 && db<0) || (da<0 && db>0)) {
        const t = da/(da-db), cross = a.map((v,k)=>v+(b[k]-v)*t);
        inner.push(cross); outer.push(cross);
      } else if (da === 0) outer.push(a);
    }
    if (outer.length>=3) outside.push(outer);
    poly = inner;
  }
  return outside;
}

function cutOpenings(mesh, patched, cuts) {
  if (!mesh?.isMesh || mesh.isInstancedMesh || patched.has(mesh)) return;
  patched.add(mesh);
  const g=mesh.geometry, pos=g.attributes.position, ix=g.index;
  if (!g.boundingBox) g.computeBoundingBox();
  const {min,max}=g.boundingBox;
  const boxes=cuts.filter(b=>min.x<b[3]&&max.x>b[0]&&min.y<b[4]&&max.y>b[1]&&min.z<b[5]&&max.z>b[2]);
  if (!boxes.length) return;
  const indices=[], newVertices=[];
  const n=ix ? ix.count : pos.count;
  let changed=false;
  for(let k=0;k<n;k+=3){
    const a=ix?ix.getX(k):k,b=ix?ix.getX(k+1):k+1,c=ix?ix.getX(k+2):k+2;
    const ax=pos.getX(a),bx=pos.getX(b),cx=pos.getX(c);
    const xmax=Math.max(ax,bx,cx),xmin=Math.min(ax,bx,cx);
    if(xmax < -56.2 || xmin > 22.2) {indices.push(a,b,c);continue;}
    const ay=pos.getY(a),by=pos.getY(b),cy=pos.getY(c),az=pos.getZ(a),bz=pos.getZ(b),cz=pos.getZ(c);
    const ymin=Math.min(ay,by,cy),ymax=Math.max(ay,by,cy),zmin=Math.min(az,bz,cz),zmax=Math.max(az,bz,cz);
    const relevant=boxes.filter(s=>xmin<s[3]&&xmax>s[0]&&ymin<s[4]&&ymax>s[1]&&zmin<s[5]&&zmax>s[2]);
    if(!relevant.length){indices.push(a,b,c);continue;}
    changed=true;
    // Barycentric weights preserve the original UVs, baked lighting, normals and custom shop attributes.
    let pieces=[[[ax,ay,az,1,0,0],[bx,by,bz,0,1,0],[cx,cy,cz,0,0,1]]];
    for(const box of relevant) pieces=pieces.flatMap(poly=>subtractBox(poly,box));
    for(const poly of pieces){
      const ids=poly.map(v=>{
        if(v[3]===1)return a;
        if(v[4]===1)return b;
        if(v[5]===1)return c;
        newVertices.push([a,b,c,v[3],v[4],v[5]]);
        return pos.count+newVertices.length-1;
      });
      for(let j=1;j<ids.length-1;j++)indices.push(ids[0],ids[j],ids[j+1]);
    }
  }
  if(!changed)return;
  const geo=new THREE.BufferGeometry();
  for(const [name,attr] of Object.entries(g.attributes)){
    if(!newVertices.length){geo.setAttribute(name,attr);continue;}
    const width=attr.itemSize, out=new Float32Array((pos.count+newVertices.length)*width);
    for(let i=0;i<attr.count;i++)for(let j=0;j<width;j++)out[i*width+j]=attr.getComponent(i,j);
    newVertices.forEach(([a,b,c,u,v,w],i)=>{
      for(let j=0;j<width;j++)out[(pos.count+i)*width+j]=out[a*width+j]*u+out[b*width+j]*v+out[c*width+j]*w;
    });
    geo.setAttribute(name,new THREE.BufferAttribute(out,width));
  }
  geo.setIndex(indices);
  geo.boundingBox=g.boundingBox.clone();
  mesh.geometry=geo;
}

// Walking casts a short camera ray every frame. The exported mesh is grouped by material,
// so a single draw can contain stairs, the platform and fittings tens of metres apart.
function indexCameraTriangles(mesh) {
  const g=mesh.geometry, index=g.index, vertices=g.attributes.position;
  const stride=3*48;
  if (!index || index.count<=stride || Array.isArray(mesh.material)) return;
  const blocks=[], vertex=new THREE.Vector3();
  for(let first=0;first<index.count;first+=stride){
    const end=Math.min(index.count,first+stride),box=new THREE.Box3();
    for(let j=first;j<end;j++)box.expandByPoint(vertex.fromBufferAttribute(vertices,index.getX(j)));
    blocks.push(box.expandByScalar(.001));
  }
  const trace=mesh.raycast, inverse=new THREE.Matrix4(), segment=new THREE.Box3();
  const start=new THREE.Vector3(),end=new THREE.Vector3();
  mesh.raycast=function(ray,hits){
    const range=g.drawRange;
    if(ray.far>15 || range.start!==0 || range.count!==Infinity) return trace.call(this,ray,hits);
    inverse.copy(this.matrixWorld).invert();
    ray.ray.at(ray.near,start).applyMatrix4(inverse);
    ray.ray.at(ray.far,end).applyMatrix4(inverse);
    segment.makeEmpty().expandByPoint(start).expandByPoint(end);
    // Intersect only consecutive runs of nearby triangles using Three's original face/UV test.
    // The original index stays in place, including faceIndex in returned intersections.
    try {
      let i=0;
      while(i<blocks.length){
        if(!segment.intersectsBox(blocks[i])){i++;continue;}
        const first=i++;
        while(i<blocks.length && segment.intersectsBox(blocks[i]))i++;
        g.setDrawRange(first*stride,Math.min(index.count,i*stride)-first*stride);
        trace.call(this,ray,hits);
      }
    } finally { g.setDrawRange(0,Infinity); }
  };
}

function interiorMaterial(original, light, signs) {
  const name = original.name;
  const m = new THREE.MeshBasicMaterial({name, color: original.color, side: THREE.DoubleSide,
    lightMap: light, lightMapIntensity: Math.PI * 2.25, toneMapped: true});
  if (name === 'artwork') m.map = signs;
  if (name === 'print') { m.map = signs; m.lightMap = null; m.color.setScalar(2.4); }
  if (['lamp','go','stop'].includes(name)) { m.lightMap = null; m.color.multiplyScalar(2.6); }
  if (name === 'glass') { m.transparent = true; m.opacity = .21; m.depthWrite = false;
    m.onBeforeCompile = sh => {
      sh.vertexShader='varying vec3 lzToEye; varying vec3 lzGlassNormal;\n'+sh.vertexShader.replace('#include <project_vertex>',
        '#include <project_vertex>\nlzToEye=-mvPosition.xyz; lzGlassNormal=normalMatrix*normal;');
      sh.fragmentShader='varying vec3 lzToEye; varying vec3 lzGlassNormal;\n'+sh.fragmentShader.replace('#include <opaque_fragment>',
        'float edge=pow(1.-abs(dot(normalize(lzToEye),normalize(lzGlassNormal))),3.); outgoingLight+=vec3(.15,.20,.23)*edge; diffuseColor.a+=.17*edge;\n#include <opaque_fragment>');
    }; }
  // UV0 is in metres. Fine grout and strip joints are filtered as the camera recedes.
  const grid = {stone:[.65,.32],streetstone:[.48,.48],concrete:[2.4,1.2],tile:[.65,.65], ceiling:[.115,2.4], wall:[1.2,.6], tread:[.035,3]}[name];
  if (grid) {
    m.onBeforeCompile = shader => {
      shader.vertexShader = 'varying vec2 lzMetres;\n' + shader.vertexShader.replace('#include <uv_vertex>', '#include <uv_vertex>\nlzMetres = uv;');
      shader.fragmentShader = 'varying vec2 lzMetres;\n' + shader.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
        vec2 coord = lzMetres / vec2(${grid[0].toFixed(3)}, ${grid[1].toFixed(3)});
        vec2 widthUV = max(fwidth(coord), vec2(.004));
        vec2 seam = 1. - smoothstep(vec2(.003), vec2(.008) + widthUV, abs(fract(coord + .5) - .5));
        diffuseColor.rgb *= 1. - .22 * max(seam.x / (1. + 10.*widthUV.x), seam.y / (1. + 10.*widthUV.y));`);
    };
    m.customProgramCacheKey = () => 'station-' + name;
  }
  if(name==='tile') {
    const seams=m.onBeforeCompile;
    m.onBeforeCompile=shader=>{
      seams(shader);
      shader.vertexShader='varying vec3 lzPosition;\n'+shader.vertexShader.replace('#include <begin_vertex>',
        '#include <begin_vertex>\nlzPosition=(modelMatrix*vec4(position,1.)).xyz;');
      shader.fragmentShader='varying vec3 lzPosition;\n'+shader.fragmentShader.replace('#include <opaque_fragment>', `
        if(abs(lzPosition.y-26.4)<.05){
          vec3 ray=lzPosition-cameraPosition;
          vec2 ceiling=lzPosition.xz+ray.xz*3.1/max(.3,-ray.y);
          float dx=ceiling.x-(-44.+9.8*clamp(floor((ceiling.x+44.)/9.8+.5),0.,5.));
          float dz=min(min(abs(ceiling.y-68.5),abs(ceiling.y-75.5)),abs(ceiling.y-82.));
          float lit=exp(-6.*(dx*dx+dz*dz));
          float grain=fract(sin(dot(floor(lzPosition.xz*104.),vec2(12.9898,4.1414)))*43758.54);
          outgoingLight*=.98+.04*grain/(1.+100.*length(fwidth(lzPosition.xz)));
          outgoingLight+=vec3(.045,.043,.038)*lit;
        }
        #include <opaque_fragment>`);
    };
  }
  return m;
}

// The three city tree layers share one set of hillside locations.
function clearExitTrees(scene, mural) {
  const canopy = scene.getObjectByName('trees');
  if (!canopy?.isInstancedMesh) return;
  const layers = [canopy, scene.getObjectByName('tree_tops'), scene.getObjectByName('tree_imp')].filter(Boolean);
  const m = new THREE.Matrix4(),crown=new THREE.Box3(),piece=new THREE.Box3();
  // Headroom of the low riverside pavement and the upper return of the
  // switchback. Keep the wild planting on the verge of each walk.
  const verges=[
    new THREE.Box3(new THREE.Vector3(351,7.1,116.8),new THREE.Vector3(371,8.6,120.7)),
    new THREE.Box3(new THREE.Vector3(144,45.75,17.5),new THREE.Vector3(167,48.5,23))
  ];
  for(const layer of layers)if(!layer.geometry.boundingBox)layer.geometry.computeBoundingBox();
  for (let i = 0; i < canopy.count; i++) {
    canopy.getMatrixAt(i, m);
    const a = m.elements, x = a[12], z = a[14];
    const radius = .45 * Math.hypot(a[0], a[2]);
    const exitDistance=Math.hypot(Math.max(-39-x,0,x+32.4),Math.max(29-z,0,z-60));
    const muralDistance=mural ? Math.hypot(Math.max(-83-x,0,x+65),Math.max(88-z,0,z-89)) : Infinity;
    // One riverside crown clipped the western end of the observation deck.
    // Relocate this planting along the embankment, keeping all LODs together.
    const deckCorner=Math.hypot(Math.max(-89-x,0,x+83),Math.max(103-z,0,z-109));
    const moveAlong=deckCorner<=radius && a[13]<19.6 && a[13]+Math.hypot(a[4],a[5],a[6])>18;
    const remove=Math.min(exitDistance,muralDistance)<=radius;
    // Plant the riverside stand behind the pavement's uphill edge. Include
    // the impostor as well as both leaf meshes in the crown envelope.
    let bankShift=0;
    const verge=verges.find(v=>x>v.min.x-26 && x<v.max.x+26 && z>v.min.z-26 && z<v.max.z+26);
    if(verge){
      crown.makeEmpty();
      for(const layer of layers){
        layer.getMatrixAt(i,m);crown.union(piece.copy(layer.geometry.boundingBox).applyMatrix4(m));
      }
      if(crown.intersectsBox(verge))bankShift=verge.min.z-.6-crown.max.z;
    }
    if(!remove && !moveAlong && !bankShift)continue;
    for (const layer of layers) {
      layer.getMatrixAt(i,m);
      if(remove)m.elements[13]-=1000;
      else if(moveAlong)m.elements[12]-=Math.max(0,x+radius+90);
      else {m.elements[14]+=bankShift;m.elements[13]+=groundH(x,z+bankShift)-groundH(x,z);}
      layer.setMatrixAt(i,m);
      layer.instanceMatrix.needsUpdate = true;
    }
  }
}

// Face the sides of the excavation where Exit 2 meets the old hillside.
// The station model has an apron below the ramp. The ground outside the cut
// climbs above the ramp between the street and the forecourt.
function finishExitRamp(root,world){
  const positions=[],uvs=[];
  function quad(a,b,c,d){
    for(const v of [a,b,c,a,c,d]){
      positions.push(...v);uvs.push((v[0]+v[2])/2.4,v[1]/1.2);
    }
  }
  const start=29.15,end=45.65;
  function section(x,outer,z){
    const y=31.8+Math.max(0,40.25-z)*2.49/11.1;
    const top=Math.max(y+.14,groundH(outer,z)+.08);
    return [[x,y-.22,z],[x,top,z],[outer,top,z],[outer,groundH(outer,z)-.50,z]];
  }
  for(const [x,outer] of [[-39,-39.30],[-32.4,-32.10]]){
    let prior=section(x,outer,start);
    for(let z=start+.5;z<end+.01;z+=.5){
      const next=section(x,outer,z);
      for(let side=0;side<3;side++)quad(prior[side],prior[side+1],next[side+1],next[side]);
      prior=next;
    }
  }
  // Bring the toe of the excavated pavement back onto the uncut street.
  for(let x=-39;x< -32.4;x+=.6){
    const far=Math.min(-32.4,x+.6),z=28.84;
    quad([x,34.29,start],[far,34.29,start],[far,groundH(far,z)+.02,z],[x,groundH(x,z)+.02,z]);
  }
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  geometry.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2));
  geometry.computeVertexNormals();
  const material=new THREE.MeshStandardMaterial({map:world.M.stone.map,
    color:0xbab3a4,roughness:.95,side:THREE.DoubleSide});
  const sides=new THREE.Mesh(geometry,material);
  sides.name='桂花园路出口挡墙';sides.receiveShadow=true;
  root.add(sides);
}

export async function installInterior(scene, world, props, low, getWalk) {
  const url = file => window.__assetUrl('assets2/' + file);
  const read = async file => {
    const r = await (window.__grabRes || fetch)(url(file));
    if (!r?.ok) throw new Error(file + ' ' + r?.status);
    return r;
  };
  const texture = async file => {
    const t = await props.interiorTexture(file,false);
    t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = low ? 2 : 8;
    return t;
  };
  const [model, light, signs, navigation, fittings] = await Promise.all([
    world.A.regionalResponse('assets2/lz_in.bin').then(r => r.arrayBuffer()).then(world.A.parseModel),
    texture('lz_in_lm.webp'), texture('lz_in_signs.webp'), read('lz_in.json').then(r => r.json()), import('./r6_station.js?v=540a81c8f0'), props.when('station'), props.when('walls'), props.when('shops'), props.when('roads')
  ]);
  return props.installInterior('station',()=>assembleStation(scene,world,props,low,getWalk,model,light,signs,navigation,fittings));
}

function assembleStation(scene,world,props,low,getWalk,model,light,signs,navigation,fittings) {
  light.channel = 1;
  const root = model.scene;
  root.name = 'lz-interior';
  const surfaces = [];
  // Both stair landings turn along a row of columns. Move posts, signs and
  // collars together to match the setback in the public navigation layout.
  const rows=[{old:78.65,z:79.31},{old:65.6,z:64.94}];
  for(const row of rows){
    const posts=navigation.boxes.filter(b=>Math.min(Math.abs(b.z-row.z),Math.abs(b.z-row.old))<.01 &&
      Math.abs(b.hw-.47)<.01 && Math.abs(b.y0-31.8)<.01);
    row.xs=posts.map(b=>b.x);
    for(const b of posts)b.z=row.z; // Preserve alignment with older cached layouts.
  }
  root.updateMatrixWorld(true);
  root.traverse(o => {
    if (!o.isMesh) return;
    // Older cached models may omit normals used by desktop GTAO.
    if (!low && !o.geometry.hasAttribute('normal')) o.geometry.computeVertexNormals();
    if(['red','seam','print'].includes(o.material.name)){
      const pos=o.geometry.attributes.position,v=new THREE.Vector3(),inv=o.matrixWorld.clone().invert();
      let shifted;
      for(let i=0;i<pos.count;i++){
        v.fromBufferAttribute(pos,i).applyMatrix4(o.matrixWorld);
        if(v.y<31.79 || v.y>35.56)continue;
        const row=rows.find(r=>Math.abs(v.z-r.old)<.50 && r.xs.some(x=>Math.abs(v.x-x)<.50));
        if(!row)continue;
        shifted??=pos.clone();v.z+=row.z-row.old;v.applyMatrix4(inv);shifted.setXYZ(i,v.x,v.y,v.z);
      }
      if(shifted){o.geometry.setAttribute('position',shifted);o.geometry.computeBoundingBox();o.geometry.computeBoundingSphere();}
    }
    if(o.material.name==='glass'){
      // Recess the inner ends of the two entrance windbreaks. The approach
      // turns across their tips before the first bank of escalators.
      const pos=o.geometry.attributes.position,v=new THREE.Vector3();
      const inverse=o.matrixWorld.clone().invert();let adjusted;
      for(let i=0;i<pos.count;i++){
        v.fromBufferAttribute(pos,i).applyMatrix4(o.matrixWorld);
        if(Math.abs(v.z-82.78)>.015 || v.y<14 || v.y>17.2 ||
          Math.min(Math.abs(v.x+22.425),Math.abs(v.x+17.575))>.04)continue;
        adjusted??=pos.clone();v.z=83.16;v.applyMatrix4(inverse);
        adjusted.setXYZ(i,v.x,v.y,v.z);
      }
      if(adjusted){o.geometry.setAttribute('position',adjusted);o.geometry.computeBoundingBox();o.geometry.computeBoundingSphere();}
    }
    o.material = interiorMaterial(o.material, light, signs);
    // Draw the opaque shell first so the depth buffer rejects city pixels behind it.
    if (!low && ['wall','ceiling','tile','concrete','stone','streetstone'].includes(o.material.name)) o.renderOrder = -20;
    indexCameraTriangles(o);
    surfaces.push([o.material, o.material.color.clone()]);
  });
  world.setStationNight = night => {
    for (const [m, dayColor] of surfaces) {
      // The night bloom threshold is .5. Only signs and fixtures should glow.
      m.lightMapIntensity = Math.PI * (night ? .46 : 2.25);
      const dim = m.name === 'print' ? .23 : .30;
      m.color.copy(dayColor).multiplyScalar(night && !m.lightMap ? dim : 1);
    }
  };
  world.setStationNight(props.night);
  const patched = new WeakSet();
  const rebuilt = Array.isArray(navigation.windows);
  clearExitTrees(scene,rebuilt);
  if (rebuilt) for (const fixture of world.legacyPlatformSigns || []) fixture.visible=false;
  const cuts = rebuilt ? [...navigation.cuts, ...navigation.windows] : [
    [-23,13.86,83.5,-17,18.73,86],[-23,13.86,86,-17,17.4,91],[-23,13.86,78.24,4.51,29.45,83.96],
    [-32.801,26.35,61.149,-21.999,34.1,63.551],[-32.801,26.35,80.349,-21.999,34.1,82.751],
    [-35,31.77,59.3,-31,34.6,60.75],[-34,34.1,29.1,-32,37.5,32.1]
  ];
  if(!rebuilt) for(const [x,X] of [[-56.2,-52.98],[18.98,22.2]])
    for(const [z,Z] of [[64.7,71.89],[72.61,80.5]]) cuts.push([x,31.77,z,X,36.7,Z]);
  const lined=new WeakSet();
  world.cutStationFacade = () => {
    for (const m of world.heroMeshes) {
      // From below the track the underside of the deck and platform shell is visible.
      if (!lined.has(m) && /^lmH_(trackbed|podium|roof|inwall|floor|yellow|end)$/.test(m.name)) {
        m.material.side=THREE.DoubleSide;m.material.needsUpdate=true;
        lined.add(m);
      }
      if (/^lmH_(gate|gatepost|steel)$/.test(m.name) || rebuilt && /^lmH_(ceil|column|light|tactile)$/.test(m.name)) m.visible = false;
      else if (/^lmH_(podium|inwall|floor|trackbed|awning|end|reveal)$|^hero_portalin$/.test(m.name)) {
        const front=rebuilt && m.name==='lmH_podium' && !patched.has(m);
        cutOpenings(m, patched, cuts);
        if(m.name==='hero_portalin')lineShell(m,[-60,23,24,42,57,84]);
        if(front){
          // The interior skirting ends at z=84.052 and the shop fronts start at 84.07.
          // Keep the original exterior cladding between them, including its cut windows.
          const g=m.geometry,p=g.attributes.position;
          for(let i=0;i<p.count;i++)if(Math.abs(p.getZ(i)-84)<.0001)p.setZ(i,84.061);
          p.needsUpdate=true;g.computeBoundingBox();g.computeBoundingSphere();
        }
      }
    }
  };
  world.cutStationFacade();
  for (const m of world.statics) {
    if (m.name === 'lmG_terrain' || [world.M.conc,world.M.stone,world.M.rock].includes(m.material)) cutOpenings(m, patched, cuts);
    const stationCut=[-61,26,11,45,25,102];
    if(m.name==='lmA_stone')lineShell(m,[stationCut,[5,92,12,71,-93,94],[138,225,4,11,127,152],[226,285,4,12,112,123]]);
    if(m.name==='lmA_deck')lineShell(m,[354,412,16,34,128,157]);
    if(/^lmG_terrain$|^lmA_(conc|rock)$/.test(m.name))lineShell(m,stationCut);
  }
  // These two unbaked meshes sit outside the lightmapped statics collection.
  const concourse=[-61,26,25,40,57,84];
  for(const mesh of scene.children){
    if(mesh.name==='dark')lineShell(mesh,[concourse,[-5,52,188,201,-158,-109],[-355,-319,148,164,-48,-20]]);
    if(mesh.name==='beam_bits')lineShell(mesh,concourse);
  }
  const dress = () => {
    for (const mesh of props.parts.nameplate || []) cutOpenings(mesh, patched, cuts);
    for (const key of ['shops','shopBox','shopCanopy','shopBrace','shopWall','shopDeck','shopGlow','cope','wallBits','wallVines']) cutOpenings(props.parts[key], patched, cuts);
  };
  dress(); finishRoadEdges(props.parts,scene);
  if(rebuilt)finishExitRamp(root,world);
  world.lzNav = navigation;
  scene.add(root);
  world.stationMesh=root;
  if (props.A2.r6a_station) fittings.installFittings(scene, navigation, props, getWalk?.());
}
