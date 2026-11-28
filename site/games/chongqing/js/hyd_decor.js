import {buildNearDetails} from './r6_hyd.js?v=540a81c8f0';
// Materials and fittings for the four surveyed floors. All geometry is attached
// to its H1 visibility group. Shop bays keep an open threshold and a recessed back.
// Fade hanging fittings over the last 20 cm before the near-camera clearance.
export function cameraClearance(material,blankBack=false) {
  if(material.userData.hanging)return;
  material.userData.hanging=true;
  const compile=material.onBeforeCompile,key=material.customProgramCacheKey();
  material.onBeforeCompile=function(shader,renderer){
    compile.call(this,shader,renderer);
    shader.vertexShader='varying vec3 hydEye;\n'+shader.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nhydEye=mvPosition.xyz;');
    shader.fragmentShader='varying vec3 hydEye;\n'+shader.fragmentShader.replace('#include <clipping_planes_fragment>',`#include <clipping_planes_fragment>
      float clearance=smoothstep(.61,.81,-hydEye.z);
      if(clearance<=fract(dot(floor(gl_FragCoord.xy),vec2(.7548777,.5698403)))) discard;`);
    if(blankBack)shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',
      'if(!gl_FrontFacing)outgoingLight=vec3(.095,.063,.04);\n#include <opaque_fragment>');
  };
  material.customProgramCacheKey=()=>key+'-clear-'+Number(blankBack);
  material.needsUpdate=true;
}

export async function dressInterior(T,W,props,scene,design,batch) {
  const {parts,rooms,fixtures,shops,signs}=design, A=props.A2, night={value:0};
  const maps={}, names=['old1','old2','street','street_open','signs','floor','ceil'];
  const files=['cliff','planks','graffiti','lettering','food1','food2','menus',...names.flatMap(n=>['floor','ceil'].includes(n)?[n]:[n,n+'_e'])];
  await Promise.all(files.map(async n=>{
    const t=await props.interiorTexture('hydin_'+n+'.webp',true);
    t.colorSpace=T.SRGBColorSpace;t.anisotropy=W.A.low?2:8;t.needsUpdate=true;maps[n]=t;
  }));
  const materials={}, photoMaterials={}, brightness=[];
  function surface(name,color,map,metres=3) {
    if(map){map=map.clone();map.wrapS=map.wrapT=T.RepeatWrapping;map.needsUpdate=true;}
    const m=new T.MeshLambertMaterial({color,map:map||null});
    // Use world metres on scaled instances. Pools coincide with the lantern
    // positions; daylight decays into the covered passage from the gate.
    m.onBeforeCompile=s=>{
      s.uniforms.hydNight=night;
      s.vertexShader='varying vec3 hPos; varying vec3 hNormal;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
        vec4 hp=vec4(position,1.); vec3 hn=normal;
        #ifdef USE_INSTANCING
          hp=instanceMatrix*hp; hn=normalize(mat3(instanceMatrix)*hn);
        #endif
        hPos=(modelMatrix*hp).xyz; hNormal=normalize(mat3(modelMatrix)*hn);`);
      s.fragmentShader='varying vec3 hPos; varying vec3 hNormal;uniform float hydNight;\n'+s.fragmentShader;
      if(map)s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`vec3 an=abs(hNormal);
        vec2 coord=an.y>.62?hPos.xz:(an.x>an.z?hPos.zy:hPos.xy);
        ${name==='postwood'?'coord=vec2(hPos.y*.45,coord.x*1.5);':''}
        vec3 grain=texture2D(map,coord/${metres.toFixed(2)}).rgb;
        ${['postwood','wood','dark'].includes(name)?'grain=mix(vec3(.55),vec3(1.15),clamp(dot(grain,vec3(.30,.59,.11))*2.8,0.,1.));':
          name==='planks'?'grain=vec3(.64+.75*sqrt(dot(grain,vec3(.30,.59,.11))));':
          name==='steelstep'||name==='wetstone'?'grain=vec3(.48+.76*sqrt(dot(grain,vec3(.30,.59,.11))));':
          name==='cliff'?'grain=vec3(.13)+sqrt(grain)*.88;':
          name==='stone'?'grain=vec3(.14+.48*sqrt(dot(grain,vec3(.30,.59,.11))));':
          ['masonry','archstone'].includes(name)?'grain=vec3(.22+.55*sqrt(dot(grain,vec3(.30,.59,.11))));':''}
        ${name==='masonry'?`vec2 courses=coord/vec2(.88,.38);courses.x+=.5*mod(floor(courses.y),2.);
          vec2 mortar=min(fract(courses),1.-fract(courses))*vec2(.88,.38);
          grain*=mix(.60,1.,smoothstep(.005,.022,min(mortar.x,mortar.y)));`:''}
        diffuseColor.rgb*=grain;
        ${name==='floor'?'if(hNormal.y<-.65 && hPos.z>=484. && hPos.z<=488.8 && hPos.x>=227. && hPos.x<=237.6)diffuseColor.rgb=vec3(.76,.75,.71);':''}`);
      // In the western forecourt the nearest shop light is over 20 m away.
      // Its contribution is below one display level. Keep the outdoor ambient
      // and gate spill while avoiding the indoor light calculations on mobile.
      s.fragmentShader=s.fragmentShader.replace('#include <opaque_fragment>',`
        ${W.A.low?`if(hPos.x<192. && hPos.z<458.) {
          float warm=.15+.68*exp(-.12*distance(hPos.xz,vec2(223.,461.)));
          outgoingLight+=diffuseColor.rgb*(vec3(1.,.90,.76)*mix(.83,.32,hydNight)+vec3(1.,.51,.19)*warm);
        }else{`:''}
        float food=step(15.,hPos.y)*step(hPos.y,27.);
        float period=mix(4.,2.5,food), start=mix(180.,189.,food);
        float dx=(fract((hPos.x-start)/period+.5)-.5)*period;
        float mid=mix(473.5,465.25,food);
        float lamp=exp(-.74*dx*dx-.48*pow(abs(hPos.z-mid)-1.64,2.));
        float entrance=exp(-.085*max(0.,hPos.z-451.))*exp(-.043*pow(hPos.x-223.,2.));
        float door=food*exp(-.21*max(hPos.z-455.,0.))*(exp(-.045*pow(hPos.x-212.,2.))+exp(-.045*pow(hPos.x-248.,2.)));
        float inner=(1.-smoothstep(4.,8.,abs(hPos.z-mid)))*step(hPos.y,27.);
        float warm=.15+lamp*inner*4.2+.68*exp(-.12*distance(hPos.xz,vec2(223.,461.)));
        float ambient=mix(.83,.32,hydNight)+2.3*(1.-hydNight)*(entrance+door);
        outgoingLight+=diffuseColor.rgb*(vec3(1.,.90,.76)*ambient+vec3(1.,.51,.19)*warm);
        ${W.A.low?'}':''}
        bool outsideSteps=(hPos.x>169. && hPos.x<194. && hPos.z<459.) ||
          (hPos.x>257.5 && hPos.x<269. && hPos.z<468.5 && hPos.y>19.) ||
          (hPos.x>297. && hPos.x<309. && hPos.z<477.5 && hPos.y>42.) ||
          (hPos.x>218. && hPos.x<298. && hPos.z<474.2 && hPos.y>=42.);
        if(outsideSteps)outgoingLight+=(diffuseColor.rgb*2.5+vec3(.052,.060,.065))*(1.-hydNight);
        ${['masonry','archstone','floor'].includes(name)?'float hydLuma=dot(outgoingLight,vec3(.2126,.7152,.0722));outgoingLight=mix(vec3(.96,1.,1.04)*hydLuma,outgoingLight,.32+.28*hydNight);':''}
        ${['stone','plaster','white'].includes(name)?`
          if(hPos.z>479. && hPos.z<489.){
            float lower=hPos.y<20.9?7.65:(hPos.y<44.?19.5:42.5);
            float rise=lower==7.65?2.9625:2.875;
            float west=step(hPos.x,232.);
            float bulbY=lower+2.+(1.-west)*rise;
            float dy=mod(hPos.y-bulbY+rise,2.*rise)-rise;
            vec3 delta=vec3(hPos.x-mix(237.48,227.15,west),dy,hPos.z-487.8);
            outgoingLight+=diffuseColor.rgb*vec3(1.,.63,.33)*2.6/(1.+dot(delta,delta)*1.8);
          }`:''}
        #include <opaque_fragment>`);
    };
    m.customProgramCacheKey=()=>'hyd-interior-metric-'+metres+'-'+name;
    return materials[name]=m;
  }
  const oldMap=name=>W.hydMeshes.find(m=>m.name.endsWith('_'+name))?.material.map;
  surface('floor',0xe3edf1,maps.floor,2.2);surface('ceiling',0x9b8070,maps.ceil);
  surface('postwood',0x4a3226,oldMap('wood'),1.65);surface('wood',0x4a3226,oldMap('wood'),1.65);surface('dark',0x3b2a20,oldMap('wood'),1.65);
  surface('wall',0xdfc9a9,W.A.hero.conc,4);surface('stone',0xbdbab1,oldMap('stone')||W.A.hero.retwall,3);
  surface('walk',0xd3d1c4,W.A.hero.walk,3);surface('road',0xc6c5b9,W.A.hero.road,7);
  surface('paint',0xffe7ac);surface('vermilion',0x6e1f1a);surface('red',0xbc3223);surface('blue',0x2c688b);
  surface('plaster',0xddd9c9);surface('white',0xeae8dc);surface('foliage',0x414d31);surface('flower',0xa75c47);
  surface('masonry',0xc8c3bb,oldMap('stone'),6.75);surface('archstone',0xd8d3ca,oldMap('stone'),6.75).color.multiplyScalar(1.32);surface('pot',0x6e4932);surface('brass',0xcf9c49);
  surface('planks',0x806a5c,maps.planks,2.7);
  surface('cliff',0xbcb6a2,maps.cliff,3.5);surface('wetstone',0x849996,maps.cliff,2.2);
  surface('steelstep',0x657272,maps.floor,1.2);
  surface('tiles',0x696861,oldMap('roof')||maps.ceil,1.2);
  surface('bottle',0x347661);surface('wine',0x742b34);surface('soot',0x393737);
  const tile=materials.tile=new T.MeshStandardMaterial({color:0x5b5752,roughness:.28,metalness:.15,
    map:maps.floor,emissive:0x1b1512,emissiveIntensity:.7});
  tile.map=tile.map.clone();tile.map.wrapS=tile.map.wrapT=T.RepeatWrapping;tile.map.needsUpdate=true;
  tile.onBeforeCompile=s=>{
    s.uniforms.hydNight=night;
    s.vertexShader='varying vec3 tilePos;\n'+s.vertexShader.replace('#include <uv_vertex>',
      '#include <uv_vertex>\n#ifdef USE_INSTANCING\ntilePos=(instanceMatrix*vec4(position,1.)).xyz;vMapUv=tilePos.xz/1.85;\n#endif');
    s.fragmentShader='varying vec3 tilePos;uniform float hydNight;\n'+s.fragmentShader.replace('#include <opaque_fragment>',`
      vec2 grout=abs(fract(tilePos.xz/vec2(.70,.49))-.5);
      outgoingLight*=1.-.37*smoothstep(.47,.50,max(grout.x,grout.y));
      float dx=(fract((tilePos.x-179.)/2.8+.5)-.5)*2.8;
      float dz=abs(tilePos.z-473.5)-1.46;
      outgoingLight+=vec3(.16,.079,.027)*exp(-dx*dx*2.7-dz*dz*1.32)*(.64+.36*hydNight);
      #include <opaque_fragment>`);
  };
  materials.glass=new T.MeshStandardMaterial({color:0xdde9e6,transparent:true,opacity:.20,roughness:.16,depthWrite:false});
  // Use the apartment row's metre-scaled facade and matching lit windows.
  const apartment=W.M.photo[2];
  const residential=materials.residential=new T.MeshStandardMaterial({
    map:apartment.map,emissiveMap:apartment.emissiveMap,emissive:0xffffff,
    roughnessMap:apartment.roughnessMap,roughness:1
  });
  residential.onBeforeCompile=shader=>{
    shader.vertexShader=shader.vertexShader.replace('#include <uv_vertex>',`
      #include <uv_vertex>
      #ifdef USE_INSTANCING
        vec3 facade=(instanceMatrix*vec4(position,1.)).xyz;
        vec2 metres=abs(normal.x)>.5?facade.zy:(abs(normal.y)>.5?facade.xz:facade.xy);
        vMapUv=(mapTransform*vec3(metres,1.)).xy;
        vEmissiveMapUv=(emissiveMapTransform*vec3(metres,1.)).xy;
        #ifdef USE_ROUGHNESSMAP
          vRoughnessMapUv=(roughnessMapTransform*vec3(metres,1.)).xy;
        #endif
      #endif`);
  };
  brightness.push([residential,0,1]);
  materials.steel=new T.MeshStandardMaterial({color:0xb3b7b3,metalness:.66,roughness:.32,emissive:0x585447,emissiveIntensity:.65});
  function luminous(name,color,day,dark,map=null) {
    const m=new T.MeshStandardMaterial({color:map?0xffffff:color,map,roughness:.78,emissive:color,emissiveMap:map,emissiveIntensity:day});
    materials[name]=m;brightness.push([m,day,dark]);return m;
  }
  const silk=W.nightMats.find(m=>m.emissiveMap && m.userData.n===1.7)?.emissiveMap;
  luminous('silk',0xff5834,2.6,2.0,silk||null);
  luminous('amber',0xffae45,1.0,2.4);luminous('lamp',0xffce86,.9,.64);
  const strip=materials.strip=new T.MeshStandardMaterial({color:0x685335,emissive:0xffb64a,emissiveIntensity:0});
  materials['terrace-strip']=strip.clone();
  brightness.push([strip,0,1.75],[materials['terrace-strip'],0,.875]);
  function photograph(name) {
    if(!photoMaterials[name]){
      const m=new T.MeshStandardMaterial({map:maps[name],emissiveMap:maps[name+'_e'],emissive:0xffffff,emissiveIntensity:2.35,roughness:.92,side:T.DoubleSide});
      // Shop signs and merchandise remain visible in shade. Emission is
      // independent of the ambient term so dark joinery retains its contrast.
      m.onBeforeCompile=s=>{s.uniforms.hydNight=night;s.fragmentShader='uniform float hydNight;\n'+s.fragmentShader.replace('#include <opaque_fragment>',
        'outgoingLight+=diffuseColor.rgb*mix(.82,.22,hydNight);\n#include <opaque_fragment>');};
      brightness.push([m,name.startsWith('street')?.85:2.35,name==='street_open'?.78:name==='street'?.40:.72]);photoMaterials[name]=m;
    }
    return photoMaterials[name];
  }
  const geos={box:new T.BoxGeometry(1,1,1),post:new T.CylinderGeometry(.5,.5,1,8),pot:new T.LatheGeometry(
    [[.18,0],[.37,.11],[.47,.48],[.42,.77],[.28,.93],[.32,1]].map(v=>new T.Vector2(...v)),10),
    lantern:new T.LatheGeometry([[.18,-.5],[.39,-.33],[.5,0],[.39,.33],[.18,.5]].map(v=>new T.Vector2(...v)),8),
    ball:new T.SphereGeometry(.5,6,4),roof:new T.ConeGeometry(.70,1,4)};
  const object=new T.Object3D(),lists=new Map();
  // These untextured Lambert fittings share lighting and differ only in tint.
  // Store that tint per instance so a draw can include timber trim, flags and food.
  const tints=new Set(['paint','vermilion','red','blue','foliage','flower','pot','brass','bottle','wine','soot']);
  surface('tinted',0xffffff);
  for(const name of ['wood','dark','brass']){
    const source=materials[name],hanger=source.clone();
    hanger.onBeforeCompile=source.onBeforeCompile;hanger.customProgramCacheKey=source.customProgramCacheKey;
    cameraClearance(hanger);materials['hanger-'+name]=hanger;
  }
  function put(group,geo,material,x,y,z,w,h,d,rx=0,ry=0,rz=0) {
    // The far bank needs the silhouette. Hairline fixings, lamp tassels and
    // labels below the viewing distance of a single pixel stay out of its passes.
    if(group==='outside' && Math.max(w,h,d)<.95 && x!==0)group='outDetails';
    const tint=tints.has(material)?materials[material].color:null;
    if(tint)material='tinted';
    // Separate the distant stair and balcony runs from the waterfall. A single
    // world-length instancing sphere intersects the camera even facing away.
    const outdoor=group==='outside'||group==='outDetails';
    const district=outdoor?(x<195&&y<26?'west':y<28?'street':'upper'):'';
    const key=group+'/'+geo+'/'+material+'/'+district;
    if(!lists.has(key))lists.set(key,{group,geo,material,matrices:[]});
    if(tint)(lists.get(key).colors??=[]).push(tint);
    object.position.set(x,y,z);object.scale.set(w,h,d);object.rotation.set(rx,ry,rz);object.updateMatrix();
    lists.get(key).matrices.push(object.matrix.clone());
    return lists.get(key);
  }
  const box=(group,material,x,y,z,w,h,d,rx=0,ry=0,rz=0)=>put(group,'box',material,x,y,z,w,h,d,rx,ry,rz);
  function lantern(group,x,y,z,size=1) {
    put(group,'lantern','silk',x,y,z,size*.59,size*.68,size*.59);
    box(group,'hanger-brass',x,y-size*.45,z,size*.06,size*.32,size*.06);
    box(group,'hanger-dark',x,y+size*.51,z,.025,size*.42,.025);
  }
  for(const p of parts){
    const w=p.b-p.a,d=p.d-p.c,h=p.hi-p.lo,x=(p.a+p.b)/2,y=(p.lo+p.hi)/2,z=(p.c+p.d)/2;
    let material=p.material;
    if(p.batch==='inside1' && material==='ceiling')material='soot';
    if(material==='wall' && (z<455.3 || p.lo<2))material=z<455.3 && x>220 && x<226 ? 'masonry' : 'stone';
    if(material==='wall' && p.batch.startsWith('inside') && h>1 && z<478)material='wood';
    if(p.batch==='upper' && z<489 && z>=476.8 && x>297.8 && ['wood','dark'].includes(material))material='stone';
    const stairHall=p.batch==='shaft' || (p.batch.startsWith('inside') && z>=479.9);
    if(stairHall && material==='ceiling' || p.batch==='shaft' && w>8 && d>4 && h<.3) material='white';
    if(stairHall && material==='wall') {
      material='plaster';
      if(h>1.3 && h<8) {
        box(p.batch,'stone',x,p.lo+.6,z,w,1.2,d);
        box(p.batch,material,x,p.lo+1.2+(h-1.2)/2,z,w,h-1.2,d);continue;
      }
    }
    if(material==='wood' && h>2*w && h>2*d) material='postwood';
    const instances=box(p.batch,material,x,y,z,w,h,d);
    if(p.support)(instances.supports??=[]).push([instances.matrices.length-1,p.support]);
  }
  const quads=new Map();
  // sx=+1 faces +z, sx=-1 faces -z. Double-sided projecting signs have
  // separate faces so their Chinese lettering reads correctly from either end.
  function panel(group,tex,x,y,z,w,h,angle,u0=0,u1=1,v0=0,v1=1) {
    const key=group+'/'+tex;if(!quads.has(key))quads.set(key,{group,tex,pos:[],uv:[]});
    const q=quads.get(key),c=Math.cos(angle),s=Math.sin(angle);
    for(const [dx,dy] of [[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){
      q.pos.push(x+(dx-.5)*w*c,y+(dy-.5)*h,z-(dx-.5)*w*s);
      q.uv.push(u0+dx*(u1-u0),v0+dy*(v1-v0));
    }
  }
  for(const s of shops){
    const {x,y,z,side,width,index,group}=s;
    if(s.level===11){
      const u=index%5/5;
      const h=s.height??(x>290?3.5:width*1152/(2688/5));
      const tex=index%3===2?'street':'street_open';
      panel(group,tex,x,y+h/2,z,width,h,s.angle??Math.PI,u+.0003,u+.2-.0003);
      continue;
    }
    if(s.level===4)continue;
    const tex='old'+(Math.floor(index%8/4)+1),u=(index%4)/4,angle=side<0?0:Math.PI;
    const h=3.22,w=h*(2688/4)/1152,split=2.65/h;
    panel(group,tex,x,y+2.65+(h-2.65)/2,z-side*.088,w,h-2.65,angle,u+.0003,u+.25-.0003,split,1);
    panel(group,tex,x,y+1.325,z+side*2.36,w,2.65,angle,u+.0003,u+.25-.0003,0,split);
    // Timber lattice fills the difference between the photographed elevation
    // and the wider surveyed bay. Its transom and jambs stay on the street face.
    for(const sign of [-1,1]){
      const wing=(width-w)*.5,cx=x+sign*(w+wing)*.5;
      box(group,'wood',cx,y+h/2,z-side*.045,wing-.025,h,.12);
      const offset=sign<0?.022:.146;
      // Shallow display cabinets in the jambs and merchandise on the inner
      // returns remain visible as the player looks along, rather than into, a bay.
      panel(group,tex,cx,y+1.37,z-side*.132,wing*.89,2.14,angle,u+offset,u+offset+wing*.89/h*1152/2688,.10,.10+2.14/h);
      panel(group,tex,x+sign*(width/2-.21),y+1.33,z+side*1.44,1.96,2.65,-sign*Math.PI/2,u+.022,u+.222,.035,.035+2.65/h);
      panel(group,tex,x+sign*1.10,y+1.33,z+side*.22,.40,2.65,-sign*Math.PI/2,u+.073,u+.114,.035,.035+2.65/h);
      for(const j of [-1,1])box(group,'wood',cx+j*wing*.46,y+1.37,z-side*.15,.04,2.22,.045);
      for(const yy of [.29,2.45])box(group,'wood',cx,y+yy,z-side*.135,wing,.05,.045);
    }
  }
  for(const [level,y,a,b,mid,half] of [[1,7.65,178,268,473.5,2],[4,19.5,188,258,465.25,2.25]]){
    const g='inside'+level;
    if(level===1){
      for(const z of [472.12,474.86])box(g,'soot',223,y+3.02,z,90,.21,.22);
      for(let x=179;x<268;x+=2.8){
        box(g,'steel',x,y+3.15,mid,.06,.06,3.78);
        for(const side of [-1,1]){
          const z=mid+side*1.68;
          box(g,'dark',x,y+3.04,z,.29,.19,.25);
          box(g,'lamp',x,y+2.93,z,.21,.035,.19);
        }
      }
    }
    const spacing=level===1?7.1:5.8;
    for(let i=0,x=a+2.8;x<b;x+=spacing,i++){
      const side=i%2?1:-1,z=mid+side*(half-.48),cy=y+(level===1?2.97:3.54)+(i%3)*.04;
      box(g,'hanger-wood',x,cy+(level===1?.26:.86),z+side*.16,.10,.09,.95);
      box(g,'hanger-wood',x,cy,z,.09,level===1?.48:1.62,.63);
      for(const facing of [-1,1])panel(g,'signs',x+facing*.055,cy,z,.61,level===1?.46:1.57,facing*Math.PI/2,(i%8+.07)/8,(i%8+.93)/8,.08,.94);
    }
  }
  const addSign=(text,x,y,z,angle,w,h,group)=>signs.push({text,x,y,z,angle,w,h,group});
  // A four-row gilt directory faces the gate, above the open back of the foyer.
  const foyer='inside1';
  box(foyer,'wood',225.98,9.65,470.82,2.46,3.35,.19);
  for(const [i,t] of ['11 楼　城市阳台 · 沧白路','9 楼　观景廊','4 楼　巴渝民俗美食街','1 楼　巴渝老街 · 嘉滨路'].entries())
    addSign(t,225.98,10.86-i*.78,470.70,Math.PI,2.30,.47,foyer);
  for(const x of [217.79,228.2])put(foyer,'post','vermilion',x,9.73,458,.43,4.12,.43);
  put(foyer,'post','lamp',223,10.48,462,1.38,.93,1.38);
  for(const dy of [-.51,.51])put(foyer,'post','wood',223,10.48+dy,462,1.51,.13,1.51);
  for(let i=0;i<8;i++)box(foyer,'brass',223+.68*Math.sin(i*Math.PI/4),10.48,462+.68*Math.cos(i*Math.PI/4),.05,.95,.05);
  for(let i=0;i<8;i++){
    const a=i*Math.PI/4,dx=Math.sin(a)*.68,dz=Math.cos(a)*.68;
    box(foyer,'dark',223+dx,10.48,462+dz,.072,.98,.072);
    if(i%2===0)box(foyer,'red',223+dx,9.77,462+dz,.065,.45,.065);
  }
  put(foyer,'roof','wood',223,11.14,462,1.57,.43,1.57,0,Math.PI/4);
  box(foyer,'brass',223,11.53,462,.055,.52,.055);
  const out='outside',upper='upper';
  for(const r of rooms.filter(r=>/^4F-balcony-|^9F-gallery(?:-link)?$/.test(r.f.id))){
    const {a,b,c,d}=r,y=r.f.y;
    box(out,'tiles',(a+b)/2,y+3.65,c+1.0,b-a+.3,.17,2.68,-.15);
    box(out,'wood',(a+b)/2,y+3.28,c+.17,b-a,.21,.19);
    box(out,'strip',(a+b)/2,y+3.43,c-.24,b-a,.04,.05);
    for(let x=a+.38;x<b-.34;x+=1.1){
      box(out,'wood',x,y+3.03,c+.17,.12,.44,.09,0,0,.55);
      box(out,'wood',x+.26,y+3.03,c+.17,.12,.44,.09,0,0,-.55);
    }
    for(let x=a+3.32;x<b-.45;x+=4.8){
      box(out,'archstone',x,y+.54,c+.035,.78,.57,.14);
      box(out,'stone',x,y+.96,c+.035,.91,.08,.19);
    }
    for(let x=a+1;x<b-.25;x+=4.8)for(const j of [0,1])lantern(out,x,y+2.82-j*.42,c+.26,.56);
  }
  for(const z of [451.9,454.15])lantern(out,223,11.10,z,.67);
  // The original facade is at z=451. Keep the long barrel behind it;
  // only the individual stones and the jambs project 5 cm onto the street.
  const radius=2.5,outer=radius+.45,spring=7.65+2.1,step=Math.PI/19;
  function ring(inner,outerRadius,start,end,segments,depth) {
    const profile=new T.Shape();
    for(let k=0;k<=segments;k++){
      const a=start+(end-start)*k/segments;
      profile[k?'lineTo':'moveTo'](outerRadius*Math.cos(a),outerRadius*Math.sin(a));
    }
    for(let k=segments;k>=0;k--){
      const a=start+(end-start)*k/segments;
      profile.lineTo(inner*Math.cos(a),inner*Math.sin(a));
    }
    profile.closePath();
    return new T.ExtrudeGeometry(profile,{depth,bevelEnabled:false});
  }
  geos.voussoir=ring(radius,outer,.003,step-.003,4,.07);
  for(let i=0;i<19;i++)put(out,'voussoir','archstone',223,spring,450.95,1,1,1,0,0,i*step);
  geos.barrel=ring(radius,outer,0,Math.PI,76,4.22);
  put(out,'barrel','masonry',223,spring,450.98,1,1,1);
  for(const x of [223-radius-.225,223+radius+.225]){
    box(out,'masonry',x,8.70,453.09,.45,2.10,4.22);
    for(let i=0;i<5;i++)box(out,'archstone',x,7.65+(i+.5)*.42,450.985,.45,.406,.07);
  }
  box(out,'archstone',223,13.12,450.98,1.6,.56,.10);
  signs.push({text:'洪崖洞',x:223,y:13.12,z:450.925,angle:Math.PI,w:1.42,h:.46,group:out,carved:true});
  const trees=fixtures.filter(f=>f.kind==='tree'),visitors=design.nav.people;
  for(const {kind,group:g,x,y,z,variant:i} of fixtures){
    if(kind==='post'||kind==='gallery-post'||kind==='arch-post'){
      const arch=kind==='arch-post',h=arch?4.8:kind==='post'?3.24:3.35;
      put(g,g==='inside1'||kind==='gallery-post'?'box':'post',g==='inside1'?'masonry':'postwood',x,y+h/2,z,arch?.40:.30,h,arch?.40:.30);
      put(g,'post','stone',x,y+.15,z,arch?.52:.42,.30,arch?.52:.42);
    }else if(['bench','backrest','stone-bench'].includes(kind)){
      const stone=kind==='stone-bench',m=stone?'stone':'wood',w=kind==='backrest'?2.40:2.03;
      box(g,m,x,y+.45,z,w,.14,.49);
      for(const sx of [-1,1])box(g,m,x+sx*w*.36,y+.20,z,.15,.40,.40);
      if(kind==='backrest'){
        for(const sx of [-1,1])box(g,m,x+sx*w*.42,y+.68,z-.16,.09,.63,.10,-.33);
        box(g,m,x,y+.90,z-.25,w,.22,.11,-.32);
      }
    }else if(kind==='table'||kind==='stool'){
      const stool=kind==='stool',m=stool?(i?'red':'blue'):'wood',w=stool?.40:.85,h=stool?.44:.76;
      box(g,m,x,y+h-.035,z,w,.07,w);
      for(const sx of [-1,1])for(const sz of [-1,1])box(g,m,x+sx*w*.36,y+h*.48,z+sz*w*.36,.067,h-.06,.067);
      if(!stool){
        put(g,'post','brass',x,y+.88,z,.075,.23,.075);
        put(g,'ball','bottle',x,y+1.05,z,.34,.22,.26);
        put(g,'post','white',x+.24,y+.80,z+.18,.13,.085,.13);
      }else{
        for(const sx of [-1,1])box(g,'wood',x+sx*.15,y+.62,z+.17,.052,.56,.052,-.13);
        box(g,'wood',x,y+.82,z+.20,.38,.14,.05,-.13);
      }
    }else if(kind==='vat'||kind==='jars'){
      for(let j=0;j<(kind==='vat'?1:3);j++){
        const dx=kind==='vat'?0:(j-1)*.35,dz=kind==='vat'?0:(j%2)*.27;
        put(g,'pot','pot',x+dx,y,z+dz,kind==='vat'?.96:.53,kind==='vat'?.85:.56,kind==='vat'?.96:.53);
        put(g,'post',kind==='vat'?'dark':'red',x+dx,y+(kind==='vat'?.79:.55),z+dz,kind==='vat'?.55:.31,.06,kind==='vat'?.55:.31);
      }
    }else if(kind==='mill'){
      for(const [dy,w,h] of [[.16,.76,.32],[.43,.86,.22],[.65,.75,.19]])put(g,'post','stone',x,y+dy,z,w,h,w);
      box(g,'wood',x+.24,y+.82,z,.44,.09,.09);
    }else if(kind==='hawthorn'){
      put(g,'post','wood',x,y+.76,z,.12,1.52,.12);put(g,'pot','brass',x,y+1.08,z,.53,.55,.53);
      for(let k=0;k<9;k++){
        const a=k*Math.PI*2/9,dx=.29*Math.cos(a),dz=.29*Math.sin(a);
        box(g,'wood',x+dx,y+1.63,z+dz,.025,.47,.025);
        for(let j=0;j<3;j++)put(g,'ball','red',x+dx,y+1.54+j*.095,z+dz,.095,.107,.095);
      }
    }else if(kind==='street-sign'){
      put(g,'post','steel',x,y+1.56,z,.11,3.12,.11);
      addSign('沧白路  CANGBAI Rd',x,y+2.86,z,x<200?Math.PI/2:-Math.PI/2,2.14,.54,g);
    }else if(kind==='shelter'){
      let geo;A.m_shelter?.traverse(o=>{if(!geo&&o.isMesh)geo=o.geometry;});
      if(geo){
        const m=new T.MeshStandardMaterial({map:A.t_shelter,emissiveMap:A.t_shelter,emissive:0xffffff,emissiveIntensity:.50,roughness:.76});
        const shelter=new T.Mesh(geo,m);shelter.scale.set(1,.8,.70);shelter.rotation.y=Math.PI;shelter.position.set(x,y,z);batch(g).add(shelter);
      }
    }else if(kind==='bin'){
      let source;A.m_bin?.traverse(o=>{if(!source && o.isMesh)source=o;});
      if(source){
        geos.bin=source.geometry;
        materials.bin??=new T.MeshStandardMaterial({map:A.t_bin,roughness:.7,metalness:.25});
        put(g,'bin','bin',x,y,z,.78,.78,.78,0,z<496?0:Math.PI);
      }
    }else if(kind==='lamp-post'){
      for(const piece of ['pole','arm','head']){
        const original=W.lampParts?.[piece];if(!original)continue;
        geos['street-'+piece]=original.geometry;materials['street-'+piece]=original.material;
        put(g,'street-'+piece,'street-'+piece,x,y,z,.72,.72,.72,0,z<496?0:Math.PI);
      }
    }
  }
  for(const name of ['lettering','graffiti']){
    const m=materials[name]=new T.MeshStandardMaterial({map:maps[name],emissiveMap:maps[name],emissive:0xffffff,
      emissiveIntensity:.46,roughness:.82,side:T.DoubleSide});

    brightness.push([m,.46,name==='graffiti'?.26:.63]);
  }
  function atlas(g,x,y,z,w,h,angle,left,top,right,bottom){
    const u=(left+1)/2048,v=(right-1)/2048,lo=1-(bottom-1)/1024,hi=1-(top+1)/1024;
    panel(g,'lettering',x,y,z,w,h,angle,u,v,lo,hi);
    panel(g,'lettering',x-.012*Math.sin(angle),y,z-.012*Math.cos(angle),w,h,angle+Math.PI,u,v,lo,hi);
  }
  function plaque(g,index,x,y,z,w,h,angle=Math.PI){
    const u=640+index%2*704,v=512+Math.floor(index/2)*128;
    atlas(g,x,y,z,w,h,angle,u,v,u+704,v+128);
  }
  function directory(g,level,x,y,z,angle,floorY=({1:7.65,4:19.5,9:42.5,11:54})[level]){
    y=Math.max(y,floorY+3.30);
    const u=[1,4,9,11].indexOf(level)*512,w=1.47;
    atlas(g,x,y,z,w,1.15,angle,u,0,u+512,512);
    for(const side of [-1,1])box(g,'hanger-dark',x+side*.46*Math.cos(angle),y+.75,z-side*.46*Math.sin(angle),.03,.36,.03);
  }
  function roof(g,x,y,z,width,depth,pitch=.34){
    const rise=Math.tan(pitch)*depth/2;
    for(const side of [-1,1]){
      box(g,'tiles',x,y+rise/2,z+side*depth/4,width,.13,depth/(2*Math.cos(pitch)),side*pitch);
      box(g,'strip',x,y-.03,z+side*depth/2,width,.034,.06);
    }
    box(g,'tiles',x,y+rise+.09,z,width+.18,.17,.17);
  }
  function truss(g,x,y,z,span){
    box(g,'wood',x,y,z,.19,.20,span);
    for(const side of [-1,1])box(g,'wood',x,y+.46,z+side*span/4,.16,.18,Math.hypot(span/2,.92),side*Math.atan2(.92,span/2));
    box(g,'wood',x,y+.47,z,.13,.95,.13);
  }
  // Only the twelve-metre dining bay and two bridges cross above the high street.
  const street='inside4',facade='front4';
  roof(facade,223,24.12,465.25,12,5.7);
  for(let x=217.2;x<229;x+=2.85)truss(facade,x,24.06,465.25,5.50);
  for(const x of [204.8,244.8]){
    box(facade,'planks',x,24.40,465.25,2.6,.32,6.5);
    for(const side of [-1,1]){
      const xx=x+side*1.18;
      box(facade,'wood',xx,25.38,465.25,.12,.14,6.4);
      for(let z=462.2;z<=468.4;z+=.50)box(facade,'wood',xx,24.97,z,.09,.82,.08);
      for(const z of [462.26,465.25,468.24])box(facade,'postwood',xx,25.42,z,.17,2.1,.17);
    }
    roof(facade,x,26.57,465.25,3.23,7.05,.24);
  }
  for(const s of shops.filter(s=>s.level===4)){
    const {x,y,z,width:w,side,index}=s;
    if(side<0){roof(facade,x,y+3.22,z-1.18,w+.06,2.85);continue;}
    for(let k=0;k<3;k++){
      const base=y+3.3+k*2.88;
      box(facade,'planks',x,base,z+.64,w+.06,.18,2.34);
      box(facade,'plaster',x,base+1.39,z+1.65,w,2.78,.18);
      box(facade,'dark',x,base+1.49,z+1.53,w*.71,1.62,.07);
      for(let j=0;j<7;j++)box(facade,'wood',x+(j-3)*w*.105,base+1.49,z+1.46,.065,1.6,.08);
      for(const dy of [.94,1.48,2.08])box(facade,'wood',x,base+dy,z+1.43,w*.72,.055,.09);
      box(facade,'wood',x,base+.87,z-.35,w,.13,.12);
      for(let j=0;j<6;j++)box(facade,'wood',x+(j-2.5)*w/6,base+.44,z-.34,.07,.82,.07);
      box(facade,'postwood',x-w*.48,base+1.40,z-.31,.21,2.83,.21);
      box(facade,'tiles',x,base+2.72,z+.48,w+.06,.16,2.27,-.19);
      box(facade,'strip',x,base+2.48,z-.65,w,.045,.07);
    }
    for(let j=0;j<5;j++)lantern(facade,x-w*.44,y+7.28-j*.54,z-.51,.66);
    if(index%3===1){
      box(facade,'white',x+.91,y+4.64,z+.83,.86,.57,.37);
      for(let j=0;j<5;j++)box(facade,'steel',x+.91,y+4.46+j*.075,z+.62,.70,.022,.025);
      box(facade,'steel',x-.93,y+4.5,z+1.05,.38,2.27,.37);
      box(facade,'steel',x-.63,y+5.61,z+1.05,.94,.34,.37);
    }
  }
  for(const [i,x] of [225.4,232.6,239.8,247,254.2].entries()){
    panel(out,'street_open',x,44.04,473.93,6.95,3.08,Math.PI,i/5+.002,(i+1)/5-.002,.06,.85);
    roof(out,x,45.78,474.5,7.13,2.1);
    lantern(out,x-2.76,45.13,473.2,.72);
  }
  for(const x of [220,222.94])box('inside9','steel',x,45.46,477,.17,.2,6);
  for(const r of rooms.filter(r=>r.f.id.endsWith('F-lift'))){
    const y=r.f.y,g=r.group;
    for(const x of [219.29,223.26])for(let k=0;k<7;k++)
      box(g,'archstone',x,y+.24+k*.36,483.98,.32+(k%2)*.12,.31,.15);
    directory(g,r.story,225.22,y+3.02,480.22,Math.PI);
  }
  for(const [g,level,x,y,z,angle] of [
    ['inside1',1,223,10.88,456.2,Math.PI],[street,4,188.6,22.64,464.8,Math.PI/2],
    [street,4,257.65,22.64,465.48,-Math.PI/2],[out,1,184.75,10.63,454,Math.PI/2],
    ...[212,231,248].map(x=>[street,4,x,22.72,462.97,0]),
    [out,9,222.8,45.45,473.66,Math.PI],[upper,11,301,57.08,478.24,0]
  ])directory(g,level,x,y,z,angle);
  for(const r of rooms.filter(r=>r.f.id.includes('-rest-'))){
    const y=r.f.y,x=(r.a+r.b)/2,z=(r.c+r.d)/2;
    const end=r.f.id.includes('cliff')?r.b>265:r.f.id.includes('timber')?r.b>305:r.b>190;
    const side=end?1:-1,xx=end?r.b-.12:r.a+.12;
    box(out,'wood',xx,y+1.63,r.c+.10,.11,3.26,.12);
    box(out,'wood',xx,y+3.20,z,.12,.14,r.d-r.c);
    directory(out,r.story,xx-side*.10,y+3.30,z,side*Math.PI/-2,y);
    lantern(out,x,y+2.76,r.c+.16,.64);
    if(r.f.id.includes('cliff')){
      const n=4+Number(r.f.id.split('-').at(-1))%4;
      // Hang the turn marker above the passage between the last landing and the gallery.
      panel(out,'signs',x,y+3.02,r.d-.12,.48,1.46,Math.PI,(n+.02)/8,(n+.98)/8,.03,.97);
    }
  }
  // The blue passage passes under a brick lintel and an occupied crossing.
  for(const x of [229.94,232.06]){
    box(out,'masonry',x,22.55,460.51,.28,5.8,5.3);
    put(out,'ball','wood',x<231?230.17:231.83,22.88,460.4,.19,.24,.19);
  }
  panel(out,'graffiti',231.90,22.53,460.36,4.17,2.15,-Math.PI/2);
  box(out,'masonry',231,24.68,458.65,2.44,.69,.64);
  box(out,'planks',231,25.10,458.75,3.3,.21,2.30);
  box(out,'masonry',231,26.32,458.20,2.70,2.3,.34);
  put(out,'post','wood',231,26.58,458.41,.94,.12,.94,Math.PI/2);
  put(out,'post','dark',231,26.58,458.49,.71,.05,.71,Math.PI/2);
  for(const dx of [-.20,0,.20])box(out,'wood',231+dx,26.58,458.53,.043,.59,.05);
  for(const dx of [-1.18,1.18])box(out,'wood',231+dx,25.65,459.64,.11,1.04,.1);
  box(out,'wood',231,26.07,459.64,2.43,.09,.10);
  box(out,'white',232.49,25.51,459.09,.70,.49,.35);

  // Cliff overhang shelters four metres of the middle flight. Clearance follows its slope.
  const shellPos=[],shellIndex=[];
  const arch=[[-1.14,.12],[-1.07,1.52],[-.81,2.12],[-.43,2.36],[.04,2.48],[.51,2.33],[.88,2.13],[1.06,1.52],[1.12,.14]];
  for(let i=0;i<10;i++)for(let k=0;k<arch.length;k++){
    const [dz,h]=arch[k],x=187.2+4.1*i/9;
    shellPos.push(x+.05*Math.sin(i*2+k),12.39+(x-187)*2.37/4.5+h+.095*Math.cos(i+k*1.7),
      454+dz+.06*Math.sin(i*2.3+k*.7));
    if(i<9 && k<arch.length-1){const a=i*arch.length+k,b=a+arch.length;shellIndex.push(a,a+1,b,b,a+1,b+1);}
  }
  const cavern=geos.cavern=new T.BufferGeometry();
  cavern.setAttribute('position',new T.Float32BufferAttribute(shellPos,3));
  cavern.setIndex(shellIndex);cavern.computeVertexNormals();
  materials.cave=materials.cliff.clone();materials.cave.onBeforeCompile=materials.cliff.onBeforeCompile;
  materials.cave.customProgramCacheKey=materials.cliff.customProgramCacheKey;materials.cave.side=T.DoubleSide;
  put(out,'cavern','cave',0,0,0,1,1,1);
  box(out,'cliff',263.25,30.8,467.83,10.6,22.7,.57);
  for(const r of rooms.filter(r=>r.f.plane)){
    const p=r.f.plane,alongX=!!p.gx,grade=p.gx||p.gz,low=alongX?r.a:r.c,high=alongX?r.b:r.d;
    const stone=r.f.id.includes('stone-run'),wood=r.f.id.includes('timber')||!alongX;
    const mat=wood?'postwood':stone?'dark':'steel';
    for(const side of [-1,1]){
      const edge=alongX?(side<0?r.c+.03:r.d-.03):(side<0?r.a+.03:r.b-.03);
      const at=t=>alongX?[t,edge]:[edge,t];
      const height=t=>{const [x,z]=at(t);return p.y+(x-p.x)*p.gx+(z-p.z)*p.gz;};
      const middle=(low+high)/2,[cx,cz]=at(middle),length=Math.hypot(high-low,(high-low)*grade);
      if(!stone){
        for(const dy of [.55,1.04])
          box(out,mat,cx,height(middle)+dy,cz,alongX?length:.075,.085,alongX?.075:length,
            alongX?0:-Math.atan(grade),0,alongX?Math.atan(grade):0);
        if(wood)box(out,'strip',cx,height(middle)+.99,cz,alongX?length:.032,.03,alongX?.032:length,
          alongX?0:-Math.atan(grade),0,alongX?Math.atan(grade):0);
      }
      const bays=Math.ceil((high-low)/(wood?.64:1.42));
      for(let i=0;i<=bays;i++){
        const t=low+.055+(high-low-.11)*i/bays,[x,z]=at(t),y=height(t);
        box(out,mat,x,y+.54,z,.07,1.08,.07);
        if(!alongX && (i===0||i===bays)){
          put(out,'ball','wood',x,y+1.12,z,.18,.17,.18);put(out,'ball','wood',x,y+1.24,z,.12,.14,.12);
        }
      }
      if(stone)for(let j=0;j<12;j++){
        const x=low+(j+.5)*(high-low)/12,h=height(x),sag=.09*Math.sin((j%4+.5)*Math.PI/4);
        box(out,'dark',x,h+.98-sag,edge,.43,.04,.045,0,0,Math.atan(grade)+(j%4<2?-.12:.12));
        box(out,j%3?'red':'wine',x,h+.81-sag,edge,.071,.29,.042,0,0,(j%3-1)*.23);
        if(j%2===0)box(out,'brass',x+.094,h+.76-sag,edge,.12,.19,.031);
      }
    }
  }
  // Single instanced lantern-body batch over the entrance. Ribs are in the silk map.
  geos.canopyLamp=new T.LatheGeometry([[.025,-.66],[.04,-.49],[.13,-.41],[.31,-.31],[.49,-.09],[.50,.09],[.33,.31],[.13,.40],[.015,.44],[.015,.73]].map(v=>new T.Vector2(...v)),8);
  for(let row=0;row<16;row++)for(let col=0;col<9;col++){
    const x=218.73+col*1.05+(row%2)*.18,z=455.91+row*.94;
    put(foyer,'canopyLamp','silk',x,11.24+(col%2)*.08,z,.71,.70,.71);
  }
  for(const [x,w,h] of [[218.48,3.58,4.18],[223,5.87,5.10],[227.51,3.58,4.18]]){
    roof(out,x,7.65+h,449.5,w+.56,2.25,.45);
    box(out,'wood',x,7.65+h-.32,449.5,w,.45,.6);
    for(const sx of [-1,1])for(const sz of [-1,1]){
      box(out,'tiles',x+sx*(w/2+.22),7.65+h+.1,449.5+sz*1.02,.85,.16,.32,0,0,sx*.31);
      box(out,'wood',x+sx*w*.41,7.65+h-.56,449.5,.69,.15,.40,0,0,sx*.42);
    }
    for(let n=0;n<3;n++)lantern(out,x-w*.36,7.65+h-.74-n*.53,449.26,.69);
  }
  plaque(out,3,223,12.14,449.14,5.23,.85);
  for(const [i,x] of [293,297,301,305,309,313].entries()){
    roof(upper,x,57.40,503.65,4.12,2.17);
    plaque(upper,i%3,x,56.96,502.83,3.28,.58);
    lantern(upper,x-1.53,56.55,502.67,.57);
  }
  for(const {kind,group:g,x,y,z,variant:i} of fixtures){
    if(kind==='foyer-stall'){
      const turned=kind==='foyer-stall',w=turned?2.74:shops.find(s=>s.x===x&&s.level===4&&s.side>0)?.width-.18;
      const facing=turned?(x<223?1:-1):0;
      const item=(geo,mat,dx,dy,dz,width,height,depth,rx=0)=>put(g,geo,mat,x+(turned?dz*facing:dx),y+dy,z+(turned?dx:dz),width,height,depth,rx,turned?Math.PI/2:0);
      item('box','planks',0,.42,0,w,.84,.68);
      item('box','steel',0,.87,0,w+.04,.07,.70);
      for(let k=0;k<4;k++){
        item('box','steel',-.36*w+(k%2)*.29,.93,-.14+Math.floor(k/2)*.26,.27,.11,.22);
        item('box',k%2?'red':'brass',-.36*w+(k%2)*.29,.99,-.14+Math.floor(k/2)*.26,.21,.018,.17);
      }
      for(let k=0;k<3;k++){
        item('post','pot',w*.31,1.00+k*.145,0,.44,.14,.44);
        item('post','brass',w*.31,1.065+k*.145,0,.45,.02,.45);
      }
      item('pot','white',0,.91,.02,.6,.22,.53);
      for(let k=0;k<8;k++)item('ball','red',.16*Math.sin(k*2.4),1.12+.10*(1-k/8),.10*Math.cos(k*2.4),.21,.18,.14);
      item('box','glass',-.26*w,1.19,-.22,.84,.49,.032);
      item('box','glass',-.26*w,1.43,-.02,.84,.035,.43);
    }else if(kind==='drum'){
      put(g,'post','wine',x,y+.98,z,1.24,.82,1.24,Math.PI/2);
      for(const dz of [-.42,.42])put(g,'post','brass',x,y+.98,z+dz,1.30,.055,1.30,Math.PI/2);
      put(g,'post','white',x,y+.98,z-.455,1.15,.032,1.15,Math.PI/2);
      signs.push({text:i?'庆':'重',x,y:y+.99,z:z-.476,angle:Math.PI,w:.68,h:.68,group:g,carved:true});
      for(const dx of [-.45,.45])box(g,'wood',x+dx,y+.3,z,.12,.6,.76);
    }else if(kind==='pavilion'){
      for(const dx of [-1.13,1.13])for(const dz of [-1.13,1.13])put(g,'post','vermilion',x+dx,y+1.35,z+dz,.18,2.7,.18);
      put(g,'roof','tiles',x,y+3.19,z,3.59,1.07,3.59,0,Math.PI/4);
      lantern(g,x,y+2.35,z,.70);
    }else if(kind==='gate-post'){
      put(g,'post','vermilion',x,y+2.21,z,.40,4.42,.40);
      put(g,'post','stone',x,y+.20,z,.50,.39,.50);
    }else if(kind==='barrier'){
      for(const dx of [-.94,.94]){
        box(g,'steel',x+dx,y+.49,z,.055,.97,.055);
        box(g,'steel',x+dx,y+.045,z,.11,.09,.35);
      }
      for(const dy of [.23,.94])box(g,'steel',x,y+dy,z,1.94,.045,.045);
      for(let k=-3;k<=3;k++)box(g,'steel',x+k*.22,y+.59,z,.023,.68,.03);
    }else if(kind==='bollard'){
      geos.bollard??=new T.SphereGeometry(.5,14,9);
      put(g,'bollard','stone',x,y+.34,z,.54,.54,.54);
      put(g,'post','stone',x,y+.065,z,.42,.13,.42);
    }else if(kind==='kiosk'){
      box(g,'planks',x,y+.57,z,1.68,1.14,1.06);
      for(const dx of [-.77,.77])for(const dz of [-.46,.46])box(g,'wood',x+dx,y+1.65,z+dz,.10,1.09,.10);
      roof(g,x,y+2.26,z,2.10,1.46);
      plaque(g,7,x,y+1.99,z+.52,1.61,.36,0);
    }
  }
  // Four cylindrical columns and three stepped roof spans, with the centre
  // span raised above the two side gates.
  for(const [x,w,h] of [[300.9,4.15,4.15],[305.5,6.22,4.85],[310.1,4.15,4.15]]){
    box(upper,'wood',x,54+h-.44,488.35,w,.34,.51);
    for(const sz of [-1,1]){
      box(upper,'ceiling',x,54+h+.14,488.35+sz*.37,w+.38,.15,.95,sz*.32);
      for(const sx of [-1,1])box(upper,'wood',x+sx*w*.46,54+h-.68,488.35,.68,.14,.48,0,0,sx*.43);
    }
  }
  plaque(upper,4,305.5,58.25,488.00,4.42,.72);
  addSign('洪 崖 洞',305.5,58.25,488.70,0,2.58,.72,upper);
  for(const z of [492.01,499.99])box(upper,'stone',224,54.012,z,180,.035,.16);
  for(const e of design.guardEdges.filter(e=>e.id==='11F-terrace')){
    const [x,z]=e.a,[xx,zz]=e.b,len=Math.hypot(xx-x,zz-z),n=Math.ceil(len/1.85);
    for(let i=0;i<n;i++){
      const t=(i+.5)/n,cx=x+(xx-x)*t,cz=z+(zz-z)*t;
      box(upper,'stone',cx,54.51,cz,xx===x?.14:len/n-.18,.58,zz===z?.14:len/n-.18);
      const px=x+(xx-x)*i/n,pz=z+(zz-z)*i/n;
      box(upper,'stone',px,54.56,pz,.22,1.12,.22);
      put(upper,'ball','stone',px,55.16,pz,.25,.18,.25);
    }
    box(upper,'terrace-strip',(x+xx)/2,54.94,(z+zz)/2,Math.max(.04,Math.abs(xx-x)),.04,Math.max(.04,Math.abs(zz-z)));
  }
  // Build a small LOD of the existing 9,000-triangle banyan trunk. Cluster
  // nearby vertices in model space and keep a source bark UV for each cell.
  let trunkSource;
  A.m_trunk1?.traverse(o=>{if(o.isMesh && !trunkSource)trunkSource=o.geometry;});
  if(trunkSource){
    const src=trunkSource.attributes.position,srcUV=trunkSource.attributes.uv,ids=[],cells=new Map(),verts=[],uvs=[];
    for(let i=0;i<src.count;i++){
      const point=[src.getX(i),src.getY(i),src.getZ(i)],key=point.map(v=>Math.round(v/.56)).join(',');
      if(!cells.has(key)){
        cells.set(key,{id:verts.length/3,count:0});verts.push(0,0,0);uvs.push(srcUV.getX(i),srcUV.getY(i));
      }
      const cell=cells.get(key);ids.push(cell.id);cell.count++;
      for(let k=0;k<3;k++)verts[cell.id*3+k]+=point[k];
    }
    for(const {id,count} of cells.values())for(let k=0;k<3;k++)verts[id*3+k]/=count;
    const indices=[],seen=new Set(),ix=trunkSource.index;
    for(let i=0;i<(ix?.count||src.count);i+=3){
      const tri=[0,1,2].map(j=>ids[ix?ix.getX(i+j):i+j]);
      if(new Set(tri).size!==3)continue;
      const key=tri.slice().sort((a,b)=>a-b).join(',');
      if(!seen.has(key)){seen.add(key);indices.push(...tri);}
    }
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(verts,3));g.setAttribute('uv',new T.Float32BufferAttribute(uvs,2));g.setIndex(indices);g.computeVertexNormals();geos.banyan=g;
    materials.bark=new T.MeshStandardMaterial({map:A.t_trunk1,emissiveMap:A.t_trunk1,emissive:0xffffff,emissiveIntensity:.44,roughness:.95,side:T.DoubleSide});
  }
  const leaf=new T.MeshBasicMaterial({map:W.A.veg.trees,alphaTest:.45,side:T.DoubleSide});
  const crown=new T.PlaneGeometry(1,1),uv=crown.attributes.uv,nSpecies=W.A.trees.order.length;
  for(let i=0;i<uv.count;i++)uv.setXY(i,.004+uv.getX(i)*(1/nSpecies-.008),2/3+(.32+.67*uv.getY(i))/3);
  geos.crown=crown;materials.leaf=leaf;
  for(const {x,y,z,variant} of trees){
    if(geos.banyan)put(upper,'banyan','bark',x,y,z,.36,.66,.36,0,variant*.84);
    else put(upper,'post','wood',x,y+1.65,z,.46,3.30,.46);
    for(let i=0;i<5;i++)put(upper,'crown','leaf',x,y+4.42,z,5.28,3.68,1,0,i*.63+variant*.31);
  }
  for(const {group,tex,pos,uv} of quads.values()){
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.computeVertexNormals();
    const material=materials[tex]||photograph(tex);
    cameraClearance(material,material.side===T.DoubleSide);
    const panel=new T.Mesh(g,material);panel.name='hyd-panel-'+tex;batch(group).add(panel);
  }
  for(const {group,geo,material,matrices,supports,colors} of lists.values()){
    if(geo==='pot' || geo==='bluff')materials[material].side=T.DoubleSide;
    const im=new T.InstancedMesh(geos[geo],materials[material],matrices.length);
    im.name='hyd-'+geo+'-'+material;
    if(supports)im.userData.walkable=supports;
    if(colors)colors.forEach((color,i)=>im.setColorAt(i,color));
    matrices.forEach((m,i)=>im.setMatrixAt(i,m));im.computeBoundingSphere();batch(group).add(im);
  }
  materials.silk.side=T.DoubleSide;cameraClearance(materials.silk);
  const details=buildNearDetails(T,design,batch,W.A.low,materials.cliff.map,materials.floor.map,maps);
  let last=-1,placed=false;
  return {update(signMat){
    const n=props.night?(props.dusk?.73:1):0;
    details.update(window.__camera,n);
    if(last!==n){
      last=n;night.value=n;signMat.color.setScalar(T.MathUtils.lerp(2.5,.88,n));
      for(const [m,day,dark] of brightness)m.emissiveIntensity=T.MathUtils.lerp(day,dark,n);
      leaf.color.setScalar(n?.66:1.10);
    }
    const p=window.__game?.peds3d;
    if(!placed && p?.spots?.length){
      placed=true;
      W.hydPeople=[];
      for(const [i,v] of visitors.entries()){
        if(W.A.low && v.thin)continue;
        const spot={x:v.x,y:v.y,z:v.z,yaw:v.yaw,h:1,t0:5+i*4,k:p.spots.length,want:v.film?'phone':'idle',
          film:v.film,terrace:v.group==='upper',hydVisitor:true,thinOnLowDensity:W.A.low?W.hydPeople.length%2===1:v.thin};
        p.spots.push(spot);W.hydPeople.push(spot);
      }
    }
  }};
}
