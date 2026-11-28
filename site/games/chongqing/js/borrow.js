import * as THREE from '../lib/three.module.js';
import * as T from './terrain.js?v=540a81c8f0';
import {buildCar,upgradeCars} from './actors.js?v=540a81c8f0';
import {makeVoice} from './voice.js?v=540a81c8f0';
import {makeTravel} from './teleport.js?v=540a81c8f0';
import {makeHit,gesture,offer,reachTo,sit} from './hit.js?v=540a81c8f0';

export function installCity(options) {
  const {mode,walk,car,camera,lang,street,press}=options;
  const voice=makeVoice({...options,listener:()=>mode()==='walk' && walk()?(walk().firstPerson?camera.position:walk().group.position):mode()==='drive'?car:camera.position});
  const travel=makeTravel({...options,walk:options.ensureWalk});
  const hit=makeHit({...options,voice}),borrow=makeBorrow({...options,voice});
  street.hit=hit;street.borrow=borrow;street.parked=borrow.all;
  const more=document.createElement('dialog');more.id='more-actions';document.body.append(more);
  function key(code) {
    if(code==='KeyM') return false;
    if(travel.open) return travel.key(code);
    if(borrow.key(code) || travel.key(code)) return true;
    if(code!=='More') return false;
    more.replaceChildren();
    for(const [action,label] of [['KeyL',lang()==='zh'?'English':'中文'],['KeyM',lang()==='zh'?(options.audio.muted?'开声':'静音'):(options.audio.muted?'Unmute':'Mute')],['Escape','×']]) {
      const b=document.createElement('button');b.textContent=label;b.onclick=()=>{more.close();if(action!=='Escape') press(action);};more.append(b);
    }
    more.showModal();return true;
  }
  addEventListener('pointerdown',e=>{if(borrow.active){e.preventDefault();e.stopImmediatePropagation();borrow.skip();}},true);
  return {travel,borrow,voice,hit,key};
}

const kinds=['cqtaxi','evsedan','midsuv','minicar','bigsuv','cqsedan'];
const paints=[0xdfb127,0x4d647a,0x963c35,0xb5c8bb,0x353941,0xe4dfd2];
const personas=['uncle','auntie','guy','girl'];
const upper=(x,z,y)=>y>52 && x>130 && x<318 && z>488 && z<505;
const near=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y,a.z-b.z);
const pos=(x,y,z)=>new THREE.Vector3(x,y,z);
const savedKey='cq.borrow.v1';
// Rocketbox exposes a wrist but no articulated fingers. Bend only positively
// weighted hand vertices in bind space, on a private copy for this one actor.
function thumbPose(root){
  const parts=[];
  root.traverse(mesh=>{
    if(!mesh.isSkinnedMesh)return;
    const {skeleton,geometry}=mesh,indices=geometry.attributes.skinIndex,weights=geometry.attributes.skinWeight;
    const joint=name=>skeleton.bones.findIndex(b=>b.name==='Bip01_'+name);
    const hand=joint('R_Hand'),fore=joint('R_Forearm'),toe=joint('R_Toe0'),foot=joint('R_Foot');
    if(Math.min(hand,fore,toe,foot)<0)return;
    const toBindLocal=mesh.bindMatrix.clone().invert();
    const bind=name=>new THREE.Vector3().setFromMatrixPosition(skeleton.boneInverses[name].clone().invert()).applyMatrix4(toBindLocal);
    const wrist=bind(hand),axis=wrist.clone().sub(bind(fore)).normalize(),front=bind(toe).sub(bind(foot));
    front.y=0;front.addScaledVector(axis,-front.dot(axis)).normalize();
    const verts=[],attribute=geometry.attributes.position;
    let extent=0,span=0;
    for(let i=0;i<attribute.count;i++){
      let weight=0;
      for(let j=0;j<4;j++)if(indices.getComponent(i,j)===hand)weight+=weights.getComponent(i,j);
      if(weight<.4)continue;
      const point=new THREE.Vector3().fromBufferAttribute(attribute,i),delta=point.clone().sub(wrist);
      const along=delta.dot(axis),across=delta.dot(front);
      extent=Math.max(extent,along);span=Math.max(span,across);verts.push({i,point,along,across,weight});
    }
    if(!verts.length || extent<=0 || span<=0)return;
    const copy=geometry.clone();mesh.geometry=copy;
    for(const v of verts){
      const thumb=THREE.MathUtils.smoothstep(v.across/span,.50,.88);
      const curl=THREE.MathUtils.smoothstep(v.along/extent,.32,1)*(1-thumb);
      v.offset=axis.clone().multiplyScalar(-extent*(.45*curl+.09*thumb));
      v.offset.y+=extent*(.48*thumb-.19*curl);v.offset.multiplyScalar(v.weight);
    }
    parts.push({mesh,geometry,copy,verts});
  });
  return {set(k){for(const {copy,verts} of parts){
    const a=copy.attributes.position;
    for(const {i,point,offset} of verts)a.setXYZ(i,point.x+k*offset.x,point.y+k*offset.y,point.z+k*offset.z);
    a.needsUpdate=true;
  }},close(){for(const {mesh,geometry,copy} of parts){mesh.geometry=geometry;copy.dispose();}}};
}
function bays() {
  const river=T.ROADS[0],slope=T.ROADS[1],far=T.RAMPS[2],bridge=T.RAMPS[1];
  const locations=[[slope,T.deckX(6),95,1],[slope,T.deckX(38),95,1],[slope,T.deckX(21),95,1],[slope,T.deckX(49),95,1],
    [far,202,441,-1],[far,244,441,-1],[far,114,441,-1],[far,330,441,-1],
    [bridge,395,450,-1],[bridge,395,158,1],[river,237,126,-1],[river,260,126,-1],[far,79,441,-1]];
  return locations.map(([rd,x,z,side])=>{
    if(rd===far) return {x,y:7.65,z:449.95,yaw:Math.PI/2,frontage:true};
    const s=rd.s.reduce((a,b)=>Math.hypot(b.x-x,b.z-z)<Math.hypot(a.x-x,a.z-z)?b:a);
    const off=side*(rd.hw-(rd.ramp?1.05:1.0));
    return {x:s.x+s.tz*off,z:s.z-s.tx*off,y:s.y+(rd.ramp?.05:.22),yaw:Math.atan2(s.tx,s.tz)+(side<0?0:Math.PI)};
  }).concat([162,172,182].map(x=>({x,y:54.05,z:499,yaw:Math.PI/2})));
}
export function makeBorrow({toast,canvas,scene,camera,car,drive,walk,mode,setMode,voice,peds,lang,race,audio,vehicle,swap,props,low,W,traffic,jam,street}) {
  let saved;
  try {saved=JSON.parse(localStorage.getItem(savedKey));}catch {}
  const used=new Set((Array.isArray(saved)?saved:[]).filter(i=>Number.isInteger(i)&&i>=0&&i<16));
  const en=()=>lang()==='en';
  const fleet=bays().map((q,i)=>{
    const group=new THREE.Group(), kind=i>=13?0:i%kinds.length;
    const V=buildCar(group,paints[kind],{model:['car_a_lo','car_b_lo','car_c_lo'][kind%3],taxi:!kind,borrowKind:kinds[kind]});
    group.position.set(q.x,q.y,q.z);group.rotation.y=q.yaw;scene.add(group);
    const forward=pos(Math.sin(q.yaw),0,Math.cos(q.yaw)),side=pos(-Math.cos(q.yaw),0,Math.sin(q.yaw));
    // Face the play area. Each pose has its own place around the same vehicle.
    const owner=group.position.clone().addScaledVector(side,1.45).addScaledVector(forward,[.35,1.7,.25,-1.8][i%4]);
    return {i,V,group,frontage:q.frontage,kind:kinds[kind],who:personas[i%4],owner,forward,side,yaw:q.yaw,home:group.position.clone(),claimed:used.has(i),parked:true};
  });
  props.ready.then(()=>{if(!low) upgradeCars(props.A2);});
  const original={i:-1,V:vehicle(),group:car.grp,claimed:true,parked:false}, all=[...fleet,original];
  let current=original,nearest=null,exchange=null,cut=null,bye=null,t=0,frame=0,upperReady=false;
  const counter=document.createElement('div'), stamp=document.createElement('div'), btn=document.createElement('button');
  counter.id='borrow-count';stamp.id='borrow-stamp';btn.id='borrow-action';btn.type='button';btn.hidden=true;
  counter.setAttribute('role','button');
  const guide=document.createElement('div');guide.id='borrow-guide';guide.hidden=true;
  guide.append(document.createElement('i'),document.createElement('span'));
  document.body.append(counter,stamp,btn,guide);
  let target=null,targetD=0,askedAt=-99,tipped=false,walkT=0;
  const head=new THREE.Vector3();
  // 找车主：走路时屏幕上一直有一个钥匙牌，车主在画面里就浮在他头顶，不在画面里就贴着屏幕边指方向。
  function point(){
    const w=walk(),on=target && mode()==='walk' && !cut && !race.racing() && !nearest && !exchange && !document.querySelector('dialog[open]');
    if(guide.hidden!==!on) guide.hidden=!on;
    if(!on) return;
    head.set(target.owner.x,target.owner.y+2.15,target.owner.z).project(camera);
    const W2=innerWidth/2,H2=innerHeight/2,behind=head.z>1;
    let x=head.x*(behind?-1:1),y=head.y*(behind?-1:1);
    const mx=1-64/W2,my=1-96/H2,off=behind || Math.abs(x)>mx || Math.abs(y)>my;
    if(off){ if(behind) y=Math.min(y,-.2); const k=Math.max(Math.abs(x)/mx,Math.abs(y)/my,1e-3);x/=k;y/=k; }
    guide.style.transform='translate('+Math.round(W2+x*W2)+'px,'+Math.round(H2-y*H2)+'px) translate(-50%,-50%)';
    guide.classList.toggle('edge',off);
    guide.firstChild.style.transform=off?'rotate('+Math.atan2(x*W2,y*H2)+'rad)':'';
    const text='🔑 '+(en()?'Borrow · ':'借车 · ')+Math.round(targetD)+(en()?' m':' 米');
    if(guide.lastChild.textContent!==text) guide.lastChild.textContent=text;
  }
  // 按 G（或点左上角）时离车主还远：第一次告诉他怎么走，再按一次直接送到车主跟前。
  function seek(){
    if(cut || race.racing()) return false;
    if(mode()==='drive'){toast?.(en()?'Press F to get out, then find someone with a 🔑':'先下车（按 F 或点「下车」），再找头上有 🔑 的人借车');return true;}
    if(mode()!=='walk'){if(mode()!=='tour') return false;setMode('walk');toast?.(en()?'On foot now — press G again to find the nearest car owner':'已下来走路，再按一次 G 找最近的车主');return true;}
    if(!target){toast?.(en()?'All 16 cars borrowed':'16 辆车都借过了，走到车旁按 F 就能开');return true;}
    if(t-askedAt>8){askedAt=t;toast?.(en()?'Nearest owner is '+Math.round(targetD)+' m away — follow the 🔑, or press G again to go there':'最近的车主在 '+Math.round(targetD)+' 米外，跟着 🔑 走；再按一次 G 直接过去');return true;}
    askedAt=-99;const w=walk(),c=target;
    for(const r of [1.9,2.5,3.2,4,5]) for(let j=0;j<12;j++){
      const a=c.yaw+Math.PI*.5+j*Math.PI/6,q={x:c.owner.x+Math.sin(a)*r,y:c.owner.y,z:c.owner.z+Math.cos(a)*r};
      w.inspect(q);const g=w.nav.stand(q.x,q.z,q.y);
      if(!g || Math.abs(g.y-c.owner.y)>.6 || w.nav.hit(q.x,q.z,g.y+.1,.3,1.6)) continue;
      q.y=g.y;q.yaw=Math.atan2(c.owner.x-q.x,c.owner.z-q.z);
      if(w.place(q)){document.getElementById('travel-fade')?.animate([{opacity:1},{opacity:0}],420);return true;}
    }
    toast?.(en()?'Follow the 🔑':'跟着 🔑 走过去');return true;
  }
  counter.onclick=()=>{if(nearest) begin();else seek();};
  const insert=new THREE.Scene();
  const keyIcon=new THREE.Group(), gold=new THREE.MeshBasicMaterial({color:0xffd257,toneMapped:false});
  const ring=new THREE.Mesh(new THREE.TorusGeometry(.060,.014,10,28),gold);keyIcon.add(ring);
  for(const [x,y,w,h] of [[.13,0,.17,.035],[.18,-.024,.035,.074],[.13,-.022,.026,.064]]) {
    const part=new THREE.Mesh(new THREE.BoxGeometry(w,h,.03),gold);part.position.set(x,y,0);keyIcon.add(part);
  }
  const glow=document.createElement('canvas');glow.width=glow.height=64;
  const brush=glow.getContext('2d'),gradient=brush.createRadialGradient(32,32,2,32,32,32);
  gradient.addColorStop(0,'rgba(255,228,120,.8)');gradient.addColorStop(1,'rgba(255,185,40,0)');
  brush.fillStyle=gradient;brush.fillRect(0,0,64,64);
  const halo=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(glow),depthWrite:false,blending:THREE.AdditiveBlending}));
  halo.scale.set(.54,.54,1);keyIcon.add(halo);keyIcon.scale.setScalar(.40);
  const cord=new THREE.MeshBasicMaterial({color:0xdc2420});
  for(const side of [-1,1]){
    const loop=new THREE.Mesh(new THREE.TorusGeometry(.036,.011,6,16),cord);
    loop.position.set(-.084,side*.027,.014);loop.scale.y=.56;loop.rotation.z=side*.6;keyIcon.add(loop);
    const tail=new THREE.Mesh(new THREE.CylinderGeometry(.007,.004,.08,6),cord);
    tail.position.set(-.124,side*.041,.012);tail.rotation.z=side*1.13;keyIcon.add(tail);
  }
  const flash=new THREE.Mesh(new THREE.RingGeometry(.095,.105,40),new THREE.MeshBasicMaterial({color:0xffda81,transparent:true,depthWrite:false}));
  scene.add(flash);flash.visible=false;
  const subtitle=document.createElement('div');subtitle.id='borrow-subtitle';document.body.append(subtitle);
  function caption(line){
    subtitle.replaceChildren();
    if(!line)return;
    subtitle.append(document.createTextNode(en()?line.en:line.zh));
    if(en()){const sub=document.createElement('small');sub.textContent=line.zh;subtitle.append(sub);}
  }
  keyIcon.name='borrow-key';scene.add(keyIcon);keyIcon.visible=false;
  function showStamp(cert=false) {
    stamp.replaceChildren(document.createElement('b'),document.createElement('small'));
    stamp.firstChild.textContent=cert?(en()?'Certified':'重庆耿直认证'):(en()?'Borrowed!':'借到了！');
    stamp.lastChild.textContent=(cert?16:used.size+1)+' / 16';
    stamp.getAnimations().forEach(a=>a.cancel());
    stamp.animate([{opacity:0,transform:'translate(-50%,-170%) scale(2.2) rotate(-38deg)'},
      {opacity:1,transform:'translate(-50%,-50%) scale(.94) rotate(12deg)',offset:.19},
      {opacity:1,transform:'translate(-50%,-50%) scale(1) rotate(-6deg)',offset:.31},
      {opacity:1,offset:.95},{opacity:0}],{duration:cert?1700:1160,fill:'none'});
  }
  const anchor=c=>()=>({x:c.owner.x,y:c.owner.y+1.85,z:c.owner.z});
  function occupiedLane(x,z) {
    return jam.cars.some(k=>Math.abs(k.x-x)<5 && Math.abs(k.z-z)<2.1) ||
      traffic.list.some(c=>Math.abs(c.grp.position.x-x)<5 && Math.abs(c.grp.position.z-z)<2.1 && Math.abs(c.grp.position.y-7.65)<2);
  }
  function take(c,depart=false) {
    current.parked=true;current.group.position.set(car.x,car.y,car.z);current.group.rotation.set(0,car.th,0,'YXZ');
    current=c;c.parked=false;
    const q=c.group.position;if(!c.group.parent)scene.add(c.group);swap(c.V);
    // The curb bays at Hongyadong sit beyond the parapet. Fade into the nearest clear lane.
    let exitX=q.x,exitZ=q.z;
    if(c.frontage && Math.abs(q.z-449.95)<.2) {
      const lanes=[444.3,442.2,439.4,437.5];
      exitZ=lanes.find(z=>!occupiedLane(q.x,z))??442.2;
    }
    if(depart && !c.frontage) {
      const w=walk(),yaw=c.group.rotation.y,sn=Math.sin(yaw),cs=Math.cos(yaw);
      // Include the next parked bay when choosing the lane for the farewell.
      const scan={x:q.x+sn*7.8,z:q.z+cs*7.8};w.inspect(scan,false);
      let best=-Infinity;
      for(const inset of [0,.65,1.3,1.95,2.6,3.25,3.9,4.55]) {
        const x=q.x-c.side.x*inset,z=q.z-c.side.z*inset;
        let clearUntil=-3;
        for(let forward=-2.2;forward<=18;forward+=1.05){
          const clear=[-.95,0,.95].every(side=>{
            const px=x+sn*forward+cs*side,pz=z+cs*forward-sn*side;
            const floor=w.nav.ground(px,pz,q.y).y;
            return Math.abs(floor-q.y)<.8 && !w.nav.hit(px,pz,floor+.2,.43,1.3);
          });
          if(!clear)break;
          clearUntil=forward;
        }
        if(clearUntil>=2 && clearUntil>best){best=clearUntil;exitX=x;exitZ=z;}
        if(clearUntil>17)break;
      }
    }
    drive.place(exitX,exitZ,c.group.rotation.y,q.y);
    setMode('drive');btn.hidden=true;
  }
  function finish() {
    if(!cut) return;
    const c=cut.c;cut.restoreCabin?.();cut.door?.close();cut.thumb?.close();walk().group.visible=!walk().firstPerson;camera.near=cut.near;camera.updateProjectionMatrix();caption(null);flash.visible=false;
    for(const animation of stamp.getAnimations())animation.cancel();
    cut=null;keyIcon.visible=false;
    delete document.body.dataset.borrowShot;document.body.classList.remove('borrowing','borrow-seat');c.claimed=true;
    if(c.i<2 || c.frontage || c.i>=13) c.owner.addScaledVector(c.side,.65);
    else c.owner.addScaledVector(c.forward,-2.2);
    take(c,true);used.add(c.i);
    try {localStorage.setItem(savedKey,JSON.stringify([...used]));}catch {}
    counter.animate([{color:'#ffcc50',scale:'1.18'},{color:'white',scale:'1'}],700);
    if(used.size===16) showStamp(true);
    bye={c,until:t+3};
    const fade=document.getElementById('travel-fade');fade?.animate([{opacity:1},{opacity:0}],380);
  }
  // The detailed car is a single textured mesh. Reuse its painted side for
  // the hinged panel and roll down the window in that patch during the insert.
  function driverDoor(c){
    if(c.V.loft) {
      c.V.focusDoor();
      const door=c.V.driverDoor;
      if(door)return {open(k){door.rotation.y=k*55*Math.PI/180;},close(){door.rotation.y=0;}};
    }
    const width=(c.V.wid||1.84)/2,body=c.group.children.find(o=>o.isMesh && o.material===c.V.mats.i3d);
    const hinge=new THREE.Group();hinge.position.set(-width,.15,.82);c.group.add(hinge);
    const restore=[];
    const cabin=new THREE.Group(),trim=new THREE.MeshStandardMaterial({color:0x353331,roughness:.92});
    for(const [x,y,z,w,h,d] of [[0,.36,.03,1.46,.14,1.6],[-.40,.73,-.29,.46,.52,.16],[.40,.73,-.29,.46,.52,.16],[.40,1.03,-.31,.27,.20,.13],[0,.85,.57,1.44,.14,.25]]){
      const seat=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),trim);seat.position.set(x,y,z);cabin.add(seat);
    }
    c.group.add(cabin);
    restore.push(()=>{cabin.removeFromParent();for(const item of cabin.children)item.geometry.dispose();trim.dispose();});
    if(body){
      const original=body.material;
      const material=panel=>{
        const m=original.clone();m.onBeforeCompile=shader=>{
          original.onBeforeCompile(shader);
          shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vPanel;')
            .replace('#include <begin_vertex>','#include <begin_vertex>\n vPanel=position;');
          const part='vPanel.x < -0.49 && vPanel.y > .26 && vPanel.y < 1.46 && vPanel.z > -.46 && vPanel.z < .80';
          shader.fragmentShader=shader.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vPanel;')
            .replace('#include <clipping_planes_fragment>','#include <clipping_planes_fragment>\n bool inPanel='+part+'; if('+(panel?'!inPanel || vPanel.y > .94':'inPanel')+')discard;');
        };m.customProgramCacheKey=()=>original.customProgramCacheKey()+'-borrow-'+Number(panel);return m;
      };
      body.material=material(false);
      const panel=new THREE.Mesh(body.geometry,material(true));
      panel.position.copy(body.position).sub(hinge.position);panel.rotation.copy(body.rotation);panel.scale.copy(body.scale);hinge.add(panel);
      restore.push(()=>{body.material.dispose();body.material=original;panel.material.dispose();});
    }else{
      const panel=new THREE.Mesh(new THREE.BoxGeometry(.045,.58,1.14),c.V.mats.paint);
      panel.position.set(0,.51,-.57);hinge.add(panel);restore.push(()=>panel.geometry.dispose());
    }
    return {open(k){hinge.rotation.y=k*55*Math.PI/180;},close(){hinge.removeFromParent();restore.forEach(f=>f());}};
  }
  function begin() {
    if(!nearest || cut || !nearest.body || !(walk()?.firstPerson || walk()?.actor) || mode()!=='walk' || race.racing()) return false;
    const c=nearest,w=walk(),nav=w.nav;
    w.inspect(c.home,false);
    // Search adjacent pairs on the same strip. Fixed geometry and parked cars
    // matter for staging; the surrounding pedestrians fade out independently.
    const valid=q=>{const g=nav.ground(q.x,q.z,c.home.y);q.y=g.y;
      return Math.abs(q.y-c.home.y)<.75 && !nav.hit(q.x,q.z,q.y+.08,.25,1.68,false);};
    // Reserve the door sweep as well as the standing marks. Slide a seated
    // owner's bay a short distance along its kerb if a bollard fills the door.
    if(c.i%4===2){
      const original=c.home.clone(),navY=c.home.y;
      for(const moved of [0,1.5,-1.5,3,-3,4.5,-4.5,6,-6,7.5,-7.5]){
        const spot=original.clone().addScaledVector(c.forward,moved);
        const floor=nav.ground(spot.x,spot.z,navY);
        if(Math.abs(floor.y-navY)>.75)continue;
        spot.y=floor.y+.04;
        if(fleet.some(other=>other!==c && other.parked && near(other.home,spot)<5.4))continue;
        let clear=true;
        for(const lateral of [-.9,0,.65,1.05,1.35,1.65,2,2.4]){
          for(const f of (lateral<1?[-2,-1,0,1,2]:[-1.3,-.6,.12,.75,1.4])){
            const q=spot.clone().addScaledVector(c.side,lateral).addScaledVector(c.forward,f);
            if(nav.hit(q.x,q.z,q.y+.10,.34,1.64,false)){clear=false;break;}
          }
          if(!clear)break;
        }
        if(!clear)continue;
        const delta=spot.clone().sub(original);c.home.copy(spot);c.group.position.copy(spot);
        c.owner.add(delta);c.body.grp.position.add(delta);break;
      }
    }
    // Sign faces can overhang a thin collision post by more than a metre.
    // Keep their actual render geometry out of the camera-to-face rays.
    const signFaces=[],ray=new THREE.Raycaster(),centre=new THREE.Vector3();
    scene.traverseVisible(o=>{
      if(!o.isMesh || o.isInstancedMesh || o.geometry.type!=='BoxGeometry')return;
      const size=o.geometry.parameters,edges=[size.width,size.height,size.depth].sort((a,b)=>a-b);
      if(edges[0]>.22 || edges[1]<.40 || edges[2]>6)return;
      o.getWorldPosition(centre);
      if(centre.distanceTo(c.home)<11 && centre.y>c.home.y+.60)signFaces.push(o);
    });
    let pair,best=-Infinity;
    const obstacles=drive.statics.filter(o=>o.rad!==undefined && o.y1>c.home.y+.75 && o.y0<c.home.y+1.8 && Math.hypot(o.cx-c.home.x,o.cz-c.home.z)<12);
    for(const lateral of [1.68,2.15,2.65,3.15,-1.75,-2.25]) {
      for(const along of [.45,-.45,1.25,-1.25,2.35,-2.35,2.95,-2.95]){
        const side=c.side.clone().multiplyScalar(Math.sign(lateral));
        const owner=c.home.clone().addScaledVector(c.side,lateral).addScaledVector(c.forward,along);
        const player=owner.clone().addScaledVector(c.forward,w.firstPerson?-.85:-1.17).addScaledVector(side,w.firstPerson?Math.sqrt(1.9**2-.85**2):.46);
        const middle=owner.clone().lerp(player,.5);
        if(![owner,player,middle].every(valid))continue;
        // Give the curb-side view priority, keeping trees, bollards and their
        // low branches outside the shoulder shot and the driver's sightline.
        const points=[owner,player,middle,owner.clone().lerp(c.home,.4),middle.clone().addScaledVector(side,1.5),middle.clone().addScaledVector(side,3.2)];
        const clearance=Math.min(4,...obstacles.flatMap(o=>points.map(q=>Math.hypot(q.x-o.cx,q.z-o.cz)-o.rad)));
        const dir=player.clone().sub(owner).setY(0).normalize(),view=side.clone().addScaledVector(c.forward,-.12).normalize();
        const eye=(base,d,r,h)=>base.clone().addScaledVector(d,r).add(pos(0,h,0));
        const seat=eye(c.home,c.side,.36,1.22).addScaledVector(c.forward,.35);
        // A valid foot position can still be beyond a parapet. Include the
        // driver's actual window, the shoulder and both exterior camera paths.
        const blocked=(a,b)=>{const length=a.distanceTo(b),n=Math.ceil(length/.18);
          ray.set(a,b.clone().sub(a).normalize());ray.near=.04;ray.far=length-.16;
          if(ray.intersectObjects(signFaces,false).length)return true;
          for(let j=1;j<=n;j++){const q=a.clone().lerp(b,j/n);
            if(nav.hit(q.x,q.z,q.y-.10,.14,.20,false) || T.surfH(q.x,q.z,q.y)>q.y-.1)return true;
          }return false;};
        const head=eye(owner,side,0,1.56),midChest=eye(middle,side,0,1.22);
        const front=side.clone().multiplyScalar(.86).addScaledVector(dir,.52).normalize();
        const bad=Number(blocked(seat,head))+Number(blocked(eye(player,dir,1.1,1.56).addScaledVector(view,.65),head))
          +Number(blocked(eye(middle,view,3.2,1.46),midChest))+Number(blocked(eye(owner,front,2.2,1.5),head))+Number(blocked(eye(owner,front,2.2,1.5),eye(owner,side,0,1.18)));
        let blockedExit=0;
        if(c.i%4===2){
          const outside=eye(c.home,c.side,1.33,0).addScaledVector(c.forward,.12);
          for(let k=0;k<=10;k++){const q=outside.clone().lerp(owner,k/10);
            if(nav.hit(q.x,q.z,q.y+.08,.29,1.7,false)){blockedExit=1;break;}}
        }
        let approachCost=0;
        if(w.firstPerson){
          const start=pos(w.p.x,w.p.y,w.p.z),length=start.distanceTo(player);
          approachCost=Math.abs(length-1.45);
          for(let step=1;step<=8;step++){
            const q=start.clone().lerp(player,step/8),bay=q.clone().sub(c.home);
            if(!valid(q) || Math.abs(bay.dot(c.side))<1.14 && Math.abs(bay.dot(c.forward))<2.5){
              approachCost+=18;break;
            }
          }
        }
        const score=clearance-approachCost-12*bad-30*blockedExit-(c.i%4===2 && lateral<0?15:0)-.70*Math.max(0,Math.abs(along)-1)-.45*Math.abs(Math.abs(lateral)-1.68)-.13*Math.abs(along)-(lateral<0?3:0);
        if(score>best){best=score;pair={owner,player,side};}
      }

    }
    if(!pair)return false;
    const seated=c.i%4===2,previous=c.body.grp.position.clone();
    c.owner.copy(pair.owner);
    cut={c,target:pair.player,side:pair.side,seated,previous,elapsed:0,stage:0,near:camera.near,
      eye:camera.position.clone(),orientation:camera.quaternion.clone(),yaw:c.body.grp.rotation.y,door:null,lines:[],caught:false,taps:0};
    const s=cut;
    const offset=c.owner.clone().sub(c.home),halfWidth=(c.V.wid||1.84)*.43;
    const roof=c.home.clone().addScaledVector(c.forward,Math.max(-.72,Math.min(.72,offset.dot(c.forward))))
      .addScaledVector(c.side,Math.sign(offset.dot(c.side))*halfWidth);
    roof.y+=3.2;c.group.updateWorldMatrix(true,true);
    const top=new THREE.Raycaster(roof,pos(0,-1,0),0,2.5).intersectObject(c.group,true)[0];
    s.roof=top?top.point:roof.setY(c.home.y+1.48);
    for(const n of [1,2,3])voice.dialogue('borrow_'+c.who+'_'+n).then(line=>{s.lines[n]=line;if(cut===s && s.speaking===n)caption(line);});
    if(seated){
      const greet=c.home.clone().addScaledVector(c.side,1.66).addScaledVector(c.forward,-.50);
      s.greet=valid(greet)?greet:s.target;
      s.door=driverDoor(c);
    } else if(c.V.loft) s.door=driverDoor(c);
    const address={auntie:'嬢嬢',girl:'妹儿',guy:'兄弟'}[c.who]||'师傅';
    voice.clear();caption({zh:address+'，车能借我开一圈不？',en:'Mind if I borrow your car for a spin?'});
    document.getElementById('travel-fade')?.animate([{opacity:1},{opacity:0}],325);
    if(document.pointerLockElement)document.exitPointerLock();
    document.body.classList.toggle('borrow-fp',w.firstPerson);
    btn.hidden=true;document.body.classList.add('borrowing');return true;
  }
  btn.onclick=()=>exchange?(take(exchange),true):begin();
  function key(code) {
    if(cut) {if(code==='Space' && cut.elapsed>=1.5) finish();return true;}
    if(code==='KeyF' && exchange && mode()==='walk') {take(exchange);return true;}
    if(code==='KeyG') return begin() || seek();
    return false;
  }
  function actors(dt) {
    t+=dt;frame++;const w=walk(),p=w?.p;
    nearest=exchange=null;target=null;targetD=1e9;
    // The interior batch owns the three original taxi meshes. Their replacements
    // live here so a borrowed cab is independent of the interior visibility pass.
    if(!upperReady && W.cangbaiCars?.[0]?.parent) {
      const batch=W.cangbaiCars[0].parent;for(const g of batch.children.slice(6)) g.removeFromParent();
      upperReady=true;
    }
    for(const c of all) {
      if(c.parked && p && mode()==='walk' && !race.racing()) {
        const d=near(c.group.position,p);
        if(d<=3.5 && c.claimed && (!exchange || d<near(exchange.group.position,p))) exchange=c;
        if(d<=5.5 && !c.claimed && (!nearest || d<near(nearest.group.position,p))) nearest=c;
        if(!c.claimed && (c.i<13 || upperReady)){const far=near(c.owner,p)+Math.abs(c.owner.y-p.y)*3;if(far<targetD){targetD=far;target=c;}}
      }
      if(c.parked) {
        const visible=(c.i<13 || upperReady) && near(c.group.position,camera.position)<220;
        c.group.visible=visible;
        if(visible && !c.group.parent) scene.add(c.group);
        else if(!visible && c.group.parent) c.group.removeFromParent();
      }
      if(c===original) continue;
      const range=near(c.owner,camera.position),show=(c.i<13 || upperReady) && range<65;
      if(range>100 && c.body && cut?.c!==c) {peds()?.releaseActor?.(c.body);c.body=null;}
      if(show && !c.body) c.body=peds()?.actor?.(c.i%2?'f':'m',c.i,c.i%4===0?'phone':'idle');
      if(!c.body) continue;
      const b=c.body;const alpha=cut?.c===c?1:obscures(c.owner)?0:1;
      if(b.alpha!==alpha)peds().actorFade(b,b.alpha+Math.sign(alpha-b.alpha)*Math.min(Math.abs(alpha-b.alpha),dt/.3));
      b.grp.visible=show && b.alpha>0;if(!show || (range>20 && (frame+c.i)%4 && cut?.c!==c)) continue;
      peds().actorPose(b,t);b.grp.position.copy(c.owner);b.grp.rotation.set(0,c.yaw+Math.PI*.55,0,'YXZ');
      if(b.phone) b.phone.visible=false;
      if(!c.claimed && cut?.c!==c) {
        if(c.i%4===0) {b.grp.rotation.z=.065;peds()?.actorPhone?.(b,t);}
        if(c.i%4===1 || c.i%4===2) {const seated=c.i%4===2;b.grp.position.y-=seated?.14:.59;
          if(seated){b.grp.position.copy(c.home).addScaledVector(c.side,.42).addScaledVector(c.forward,.12);
            b.grp.position.y-=.40;b.grp.rotation.y=c.yaw;}
          sit(b.root,b.grp.rotation.y,.85);}
        if(c.i%4===3) b.grp.rotation.x=.25;
      }
      if(c.claimed && bye?.c===c && bye.until>t) gesture(b.root,b.grp.rotation.y,t);
      if(c.claimed && p && mode()==='walk' && near(c.owner,p)<3) {
        const dx=p.x-c.owner.x,dz=p.z-c.owner.z,yaw=b.grp.rotation.y;
        if(dx*Math.sin(yaw)+dz*Math.cos(yaw)>Math.hypot(dx,dz)*.45) voice.chat(c.who,anchor(c),!!c.frontage);
      }
    }
    if(bye && near(bye.c.home,car)>15) {const c=bye.c;voice.say('borrow_bye',c.who,anchor(c));bye=null;}
    if(target) targetD=near(target.owner,p);
    if(nearest && !nearest.body) nearest=null;
    point();
    if(mode()==='walk' && !cut){walkT+=dt;if(!tipped && walkT>3 && !used.size && target){tipped=true;toast?.(en()?'Want a car? Find someone with a 🔑 and press G':'想开车？找头上有 🔑 的人，走近按 G 借车');}}
    btn.hidden=!!cut || !(nearest?.body && (w?.firstPerson || w?.actor) || exchange);
    const label=exchange?(en()?'F Get in':'F 上车'):en()?'G Borrow this car':'G 借车';
    const buttonText=document.body.classList.contains('pad')?label.replace(/^[FG] /,'').replace('Borrow this car','Borrow'):label;
    if(btn.textContent!==buttonText) btn.textContent=buttonText;
    const count='🔑 '+(en()?'Borrow ':'借车 ')+used.size+' / 16';if(counter.textContent!==count) counter.textContent=count;
  }
  function obscures(q){
    if(!cut || Math.abs(q.y-cut.target.y)>2.4)return false;
    const mid=cut.c.owner.clone().lerp(cut.target,.5);
    if(Math.min(near(q,cut.c.owner),near(q,cut.target))<5)return true;
    const line=camera.position.clone().sub(mid),offset=pos(q.x-mid.x,0,q.z-mid.z);
    line.y=0;const along=offset.dot(line)/Math.max(.01,line.lengthSq());
    return along>0 && along<1.1 && offset.addScaledVector(line,-along).length()<1.5;
  }
  function brakeTraffic(dt){
    if(!cut)return;
    const q=cut.c.home;
    const hold=(k,x,y,z)=>{
      if(Math.abs(y-q.y)<3 && Math.hypot(x-q.x,z-q.z)<10)k.off=(k.off||0)-k.v*dt;
    };
    for(const k of [...traffic.list,...street.buses])hold(k,k.grp.position.x,k.grp.position.y,k.grp.position.z);
    for(const k of jam.cars)hold(k,k.x,jam.y,k.z);
  }
  // The phone idle looks down. Recover the neutral gaze from the bind pose,
  // then aim the animated head in its parent's coordinates.
  function lookAtVisitor(s,root,amount){
    const head=root.getObjectByName('Bip01_Head');
    if(!head || amount<=0)return;
    if(!s.gaze){
      const skeleton=root.getObjectByProperty('isSkinnedMesh',true)?.skeleton;
      const rest=name=>{
        const i=skeleton?.bones.indexOf(root.getObjectByName('Bip01_'+name));
        return skeleton?.boneInverses[i]?.clone().invert();
      };
      const matrices=['L_UpperArm','R_UpperArm','Head','Spine2'].map(rest);
      if(matrices.some(m=>!m))return;
      const [l,r,h,spine]=matrices.map(m=>new THREE.Vector3().setFromMatrixPosition(m));
      const basis=new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().extractRotation(matrices[2]));
      s.gaze=l.sub(r).cross(h.sub(spine)).normalize().applyQuaternion(basis.invert());
    }
    const parent=head.parent.getWorldQuaternion(new THREE.Quaternion());
    const world=head.getWorldQuaternion(new THREE.Quaternion());
    const direction=camera.position.clone().sub(head.getWorldPosition(pos(0,0,0))).normalize();
    direction.y+=.035*Math.sin(s.elapsed*7);
    const aim=new THREE.Quaternion().setFromUnitVectors(s.gaze.clone().applyQuaternion(world),direction.normalize());
    head.quaternion.slerp(parent.invert().multiply(aim).multiply(world),amount);
  }
  // Exterior car assets use opaque windows. At the cut through the door render
  // the interior surface of the door, dash and window frame from the seat.
  function enterCabin(c){
    if(c.V.loft){c.V.focusDoor();return ()=>{};}
    const hidden=c.group.children.filter(child=>child.visible);
    for(const child of hidden)child.visible=false;
    const cabin=new THREE.Group(),width=(c.V.wid||1.84)/2;
    const trim=new THREE.MeshStandardMaterial({color:0x353737,roughness:.91});
    const lining=new THREE.MeshStandardMaterial({color:0x7c7770,roughness:.8});
    const part=(x,y,z,w,h,d,mat)=>{
      const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);
      m.position.set(x,y,z);cabin.add(m);return m;
    };
    for(const side of [-1,1]){
      part(side*width,.51,.02,.12,.85,2.2,trim);
      part(side*(width-.024),.947,.02,.10,.045,2.15,lining);
      part(side*(width-.06),1.72,.03,.12,.085,1.97,lining);
      part(side*(width-.05),1.34,-.83,.095,.79,.10,trim);
      part(side*(width-.10),1.34,.89,.085,.85,.095,lining).rotation.x=-.24;
    }
    part(0,1.765,0,2*width,.065,2.65,lining);
    part(0,.76,.77,2*width-.12,.38,.48,trim);
    const wheel=new THREE.Mesh(new THREE.TorusGeometry(.17,.021,8,24),trim);
    wheel.position.set(-.36,.99,.66);wheel.rotation.x=-.36;cabin.add(wheel);
    c.group.add(cabin);
    return ()=>{
      cabin.removeFromParent();for(const obj of cabin.children)obj.geometry.dispose();
      trim.dispose();lining.dispose();for(const child of hidden)child.visible=true;
    };
  }
  function eyeShot(dt) {
    const s=cut,c=s.c,b=c.body,w=walk();
    s.elapsed+=dt;
    const t=s.elapsed,stage=t<1.4?1:t<4?2:t<5.6?3:t<6.8?4:5;
    const ease=(a,b)=>THREE.MathUtils.smoothstep(t,a,b);
    const forward=s.target.clone().sub(c.owner).setY(0).normalize();
    const eye=s.target.clone();eye.y+=1.62;
    const seat=c.V.seatEye?.() ?? c.home.clone().addScaledVector(c.side,.36).addScaledVector(c.forward,.35).add(pos(0,1.22,0));
    const door=c.home.clone().addScaledVector(c.side,1.55).addScaledVector(c.forward,.12);door.y+=1.52;
    camera.position.lerpVectors(s.eye,eye,ease(0,1.4));
    if(stage===5){
      camera.position.lerp(door,ease(6.8,7.72)).lerp(seat,ease(7.64,8.08));
      if(!s.entering && t>=7.64){
        s.entering=true;
        document.getElementById('travel-fade')?.animate([{opacity:0},{opacity:.95},{opacity:0}],440);
      }
    }
    const rise=ease(1.4,2.05);
    b.grp.position.copy(c.owner);
    if(s.seated && t<2.05){
      const sill=c.home.clone().addScaledVector(c.side,1.33).addScaledVector(c.forward,.12);
      b.grp.position.copy(s.previous).lerp(sill,Math.min(1,rise*2)).lerp(c.owner,Math.max(0,rise*2-1));
    }
    const direct=c.who==='auntie'||c.who==='girl';
    if(c.who==='auntie')b.grp.position.addScaledVector(forward,.38*ease(4,4.68)*(1-ease(5.25,5.8)));
    const yaw=Math.atan2(camera.position.x-b.grp.position.x,camera.position.z-b.grp.position.z);
    const blend=s.seated?rise:ease(0,.75);
    b.grp.rotation.set(0,s.yaw+Math.atan2(Math.sin(yaw-s.yaw),Math.cos(yaw-s.yaw))*blend,0,'YXZ');
    if(s.seated && rise<1)sit(b.root,b.grp.rotation.y,1-rise);
    if(s.door)s.door.open((s.seated?ease(1.4,1.72)*(1-ease(2.0,2.36)):0)+ease(7.0,7.55)*(1-ease(7.88,8.25)));
    if(stage===2 || stage===5)gesture(b.root,b.grp.rotation.y,t,.76*(s.seated?rise:1));
    lookAtVisitor(s,b.root,blend);
    b.root.getObjectByName('Bip01_Spine2')?.rotateX(.035*Math.sin(t*4.1));
    document.body.classList.toggle('borrow-seat',stage===5 && t>=7.86);
    if(t>=7.86 && !s.restoreCabin)s.restoreCabin=enterCabin(c);
    camera.near=.06;
    camera.fov=stage===5?66:62;camera.updateProjectionMatrix();
    const face=b.root.getObjectByName('Bip01_Head')?.getWorldPosition(pos(0,0,0))||b.grp.position.clone().add(pos(0,1.56,0));
    const aim=face.clone();aim.y-=.52;
    const stampRoom=ease(5.19,5.6)*(1-ease(6.8,7.12));
    aim.addScaledVector(pos(forward.z,0,-forward.x),stampRoom*.64*camera.aspect*1.9*Math.tan(camera.fov*Math.PI/360));
    if(stage===5){
      aim.lerp(door.clone().addScaledVector(c.forward,.3).add(pos(0,-.35,0)),ease(6.8,7.5)*(1-ease(7.70,8.12)));
      aim.y+=.40*ease(7.75,8.16);
      if(c.V.loft)aim.lerp(seat.clone().addScaledVector(c.forward,5).add(pos(0,-1.02,0)),ease(7.96,8.42));
    }
    camera.lookAt(aim);camera.quaternion.slerp(s.orientation,1-ease(0,1.2));camera.updateMatrixWorld();
    const grip=pos(.16,-.43+.016*Math.sin(6*t),0).unproject(camera).sub(camera.position).normalize().multiplyScalar(.62).add(camera.position);
    const pass=ease(4.40,5.03);
    if(stage===3){
      const reach=ease(4,4.46)*(1-ease(5.08,5.56));
      reachTo(b.root,'R',grip,reach);
      if(c.who==='girl')reachTo(b.root,'L',grip.clone().addScaledVector(c.forward,.08),reach);
    }
    if(stage===4){
      if(c.who==='girl'||c.who==='uncle'){
        gesture(b.root,yaw,t,.73);s.thumb??=thumbPose(b.root);s.thumb.set(ease(5.6,5.86));
      }else{
        const tap=s.roof.clone();tap.y+=.04+.16*Math.abs(Math.cos((t-5.6)*6));
        reachTo(b.root,'R',tap,.9);
      }
    }
    keyIcon.visible=stage===3 || stage===4;
    if(keyIcon.visible){
      const hand=b.root.getObjectByName('Bip01_R_Hand')?.getWorldPosition(pos(0,0,0))||face;
      if(t>=4.40 && !s.release)s.release=hand.clone();
      keyIcon.position.lerpVectors(direct?hand:s.release||hand,grip,pass);
      if(!direct)keyIcon.position.y+=4*pass*(1-pass)*.22;
      keyIcon.quaternion.copy(camera.quaternion);keyIcon.rotateZ(-.34+.04*Math.sin(t*4));
      keyIcon.scale.setScalar(.6);
    }
    flash.visible=pass===1 && t<5.36;
    if(flash.visible){
      flash.position.copy(grip);flash.quaternion.copy(camera.quaternion);
      flash.scale.setScalar(.55+(t-5.03)*2.5);flash.material.opacity=1-ease(5.03,5.36);
    }
    if(pass===1 && !s.caught){s.caught=true;audio.chime(true);}
    w.group.position.copy(camera.position);w.group.position.y-=1.62;
    Object.assign(w.p,{x:w.group.position.x,y:w.group.position.y,z:w.group.position.z});
    if(stage!==s.stage){
      s.stage=stage;document.body.dataset.borrowShot=String(stage);
      const line={2:1,3:2,5:3}[stage];
      if(line){s.speaking=line;caption(s.lines[line]);voice.play('borrow_'+c.who+'_'+line,anchor(c),[0,2.6,1.6,2][line]);}
      if(stage===4){caption(null);showStamp();audio.thunk(1);}
    }
    if(t>=8.8)finish();
  }
  function shot(dt) {
    if(!cut)return;
    if(walk().firstPerson){eyeShot(dt);return;}
    const s=cut,c=s.c,b=c.body,w=walk(),p=w.p;
    s.elapsed+=dt;const e=s.elapsed,stage=e<1.6?1:e<4.2?2:e<5.8?3:e<7?4:5;
    const sat=n=>Math.min(1,Math.max(0,n)),ease=n=>{n=sat(n);return n*n*(3-2*n);};
    const greeting=s.seated && stage===1,hero=greeting?s.greet:s.target;
    const direction=hero.clone().sub(greeting?s.previous:c.owner).setY(0).normalize();
    const view=s.side.clone().addScaledVector(c.forward,-.12).normalize();
    const point=(origin,d,range,height)=>origin.clone().addScaledVector(d,range).add(pos(0,height,0));
    const compose=(at,look,fov)=>{
      camera.position.copy(at);camera.lookAt(look);camera.fov=fov;
      camera.updateProjectionMatrix();camera.updateMatrixWorld();
    };
    const play=(n,seconds)=>{s.speaking=n;caption(s.lines[n]);voice.play('borrow_'+c.who+'_'+n,anchor(c),seconds);};
    w.group.position.copy(hero);Object.assign(p,{x:hero.x,y:hero.y,z:hero.z});
    w.group.rotation.set(0,p.th=Math.atan2(-direction.x,-direction.z),0,'YXZ');if(stage!==5)w.perform(0,0,dt,{receive:stage===3||stage===4});
    const actor=w.actor||w.group, hand=w.rightHand;
    const handOf=(root,fallback)=>root.getObjectByName('Bip01_R_Hand')?.getWorldPosition(pos(0,0,0))||fallback;
    const ownerYaw=Math.atan2(direction.x,direction.z);
    b.grp.rotation.set(0,ownerYaw,0,'YXZ');b.grp.position.copy(c.owner);
    const rise=ease((e-1.6)/.5);
    if(s.seated && e<2.1){
      const outside=c.home.clone().addScaledVector(c.side,1.33).addScaledVector(c.forward,.12);
      b.grp.position.copy(rise<.48?s.previous:outside).lerp(rise<.48?outside:c.owner,rise<.48?rise/.48:(rise-.48)/.52);
      b.grp.rotation.y=c.yaw+Math.atan2(Math.sin(ownerYaw-c.yaw),Math.cos(ownerYaw-c.yaw))*rise;
      sit(b.root,b.grp.rotation.y,1-rise);
      const turn=Math.atan2(Math.sin(ownerYaw-c.yaw),Math.cos(ownerYaw-c.yaw))*(1-rise);
      for(const [name,limit] of [['Spine2',.24],['Head',.68]]){
        const bone=b.root.getObjectByName('Bip01_'+name);
        if(bone){
          const localUp=pos(0,1,0).applyQuaternion(bone.getWorldQuaternion(new THREE.Quaternion()).invert());
          bone.rotateOnAxis(localUp,Math.min(limit,Math.max(-limit,turn*.68)));
        }
      }
    }
    if(s.door && c.V.loft){s.door.open((s.seated?rise*(1-ease((e-2.12)/.35)):0)+ease((e-6.70)/.40)*(1-ease((e-7.25)/.48)));}
    else if(s.door){s.door.open(rise*(1-ease((e-2.12)/.35)));if(e>2.48){s.door.close();s.door=null;}}
    const pass=ease((e-4.22)/.5),reach=ease((e-3.98)/.42);
    const direct=c.who==='auntie'||c.who==='girl';
    if(direct)b.grp.position.addScaledVector(direction,.35*reach*(1-ease((e-4.78)/.42)));
    if(stage===3 && e>4.78){
      const toward=s.roof.clone().sub(b.grp.position).setY(0);
      const next=b.grp.position.clone().addScaledVector(toward.normalize(),.23*ease((e-4.78)/.38));
      if(!w.nav.hit(next.x,next.z,next.y+.08,.30,1.7,false))b.grp.position.copy(next);
    }
    if(stage===1){
      const chest=hero.clone().addScaledVector(direction,-.21).addScaledVector(pos(-direction.z,0,direction.x),.19);
      chest.y+=1.22;
      reachTo(actor,'R',chest,.85*ease(e/.34)*(1-ease((e-1.10)/.50)));
    }
    const front=s.side.clone().multiplyScalar(.86).addScaledVector(direction,.52).normalize();
    if(stage===2)b.grp.rotation.y=Math.atan2(front.x,front.z);
    if(stage===5)b.grp.rotation.y=Math.atan2(c.home.x-b.grp.position.x,c.home.z-b.grp.position.z);
    if(stage===2 || stage===5)gesture(b.root,b.grp.rotation.y,e,.80*(stage===5?1:ease((e-1.6)/.38))*(!s.seated||stage===5?1:rise));
    if(stage>=3 && stage<=4){
      offer(actor,'R',p.th,reach);offer(b.root,'R',ownerYaw,1-ease((e-4.80)/.56));
      if(c.who==='girl')offer(b.root,'L',ownerYaw,1-ease((e-4.85)/.6));
    }
    if(stage>=2){
      const head=b.root.getObjectByName('Bip01_Head'),spine=b.root.getObjectByName('Bip01_Spine2');
      if(head)head.rotateX(.047*Math.sin(e*7.5));if(spine)spine.rotateX(.035*Math.sin(e*4.1));
    }
    if(stage===3 && e>4.72){
      const pat=Math.sin(Math.PI*sat((e-4.72)/.85)*2)**2;
      const tap=s.roof.clone();tap.y+=.04+.18*(1-pat);
      reachTo(b.root,'L',tap,ease((e-4.72)/.15));
      if(s.taps<2 && e>4.91+s.taps*.43){audio.thunk(c.who==='uncle'?.9:.25);s.taps++;}
    }
    if(c.who==='uncle' && stage===4){offer(b.root,'L',ownerYaw,.5);b.root.getObjectByName('Bip01_L_Forearm')?.rotateX(-.85);}
    if(c.who==='girl' && stage>=4){
      const sign=ease((e-5.8)/.25)*(1-ease((e-7.78)/.30));
      s.thumb??=thumbPose(b.root);s.thumb.set(sign);
      if(stage===4)gesture(b.root,ownerYaw,e,.60);
      b.root.getObjectByName('Bip01_R_Hand')?.rotateZ(.7*sign);
    }
    const palm=hand?.getWorldPosition(pos(0,0,0)) || point(s.target,direction,-.45,.78);
    if(hand)palm.addScaledVector(direction,-.042);
    if(direct && stage===3){
      const hold=1-ease((e-4.8)/.22);
      reachTo(b.root,'R',palm,ease((e-4.18)/.5)*hold);
      if(c.who==='girl')reachTo(b.root,'L',palm.clone().addScaledVector(c.forward,.05),ease((e-4.18)/.5)*hold);
    }
    const giver=handOf(b.root,point(c.owner,direction,.43,1.12));
    const closeInsert=stage===4 && !hand;
    const keyScene=closeInsert?insert:scene;
    if(keyIcon.parent!==keyScene)keyScene.add(keyIcon);
    keyIcon.visible=e>=4.2 && stage<=4;
    if(keyIcon.visible){
      keyIcon.position.lerpVectors(giver,palm,pass);
      if(!direct)keyIcon.position.y+=4*pass*(1-pass)*(c.who==='guy'?.82:.42);
    }
    if(stage===3 || stage===4)w.grip?.(ease((e-4.67)/.18)*.9);
    if(pass===1 && !s.caught){s.caught=true;w.react('happy');audio.chime(true);}
    flash.visible=e>=4.72 && e<5.05;
    if(flash.visible){flash.position.copy(palm);flash.scale.setScalar(1+4*(e-4.72));flash.material.opacity=1-(e-4.72)/.33;}
    const owner=b.grp.position,mid=hero.clone().lerp(owner,.5);
    const portrait=camera.aspect<1;
    camera.near=s.near;
    if(stage===1){
      const shoulder=point(hero,direction,1.6,1.70).addScaledVector(pos(direction.z,0,-direction.x),-.56);
      compose(shoulder,point(owner.clone().lerp(c.home,.40),view,0,greeting?1.17:1.19),portrait?60:48);
    }else if(stage===2 && s.seated && e<2.1){
      compose(point(c.owner,view,1.85,1.16).addScaledVector(c.forward,.73),point(owner,c.forward,.05,.98),45);
    }else if(stage===2){

      const rise=2.2*Math.tan(3*Math.PI/180);
      compose(point(owner,front,2.2,1.5),point(owner,front,0,1.5+rise),portrait?31:29);
      // Shift the optical centre to keep the eyes on the upper third.
      camera.projectionMatrix.elements[9]-=(rise+.07)/2.2/Math.tan(camera.fov*Math.PI/360);
      camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
    }else if(stage===3){
      const aim=point(mid,view,0,1.17),wanted=point(mid,view,3.2,1.46);
      if(s.handoffRange===undefined){
        const offset=wanted.clone().sub(aim),length=offset.length();
        const walls=W.hydCameraMeshes?.(aim.x,aim.y,aim.z)??[];
        const ray=new THREE.Raycaster(aim,offset.normalize(),.08,length+.20);
        const hit=ray.intersectObjects(walls,false)[0];
        s.handoffRange=hit?Math.min(1,Math.max(.25,(hit.distance-.30)/length)):1;
      }
      const fov=2*Math.atan(Math.tan((portrait?57:36)*Math.PI/360)/s.handoffRange)*180/Math.PI;
      compose(wanted.lerp(aim,1-s.handoffRange),aim,fov);
    }else if(stage===4 && hand){
      const focus=palm.clone().add(pos(0,.15,0));
      const close=point(hero,direction,-1.16,1.02).addScaledVector(s.side,.65);
      compose(close,focus,portrait?43:38);
      keyIcon.position.copy(palm);
    }else if(stage===4){
      const focus=point(c.home,c.side,2.8,1.02).addScaledVector(c.forward,-.82);
      const close=point(focus,c.side,.62,.12);
      compose(close,focus,portrait?49:37);
      keyIcon.position.copy(focus);
      w.group.visible=false;b.grp.visible=false;
    }else{
      const seat=c.V.seatEye?.() ?? point(c.home,c.side,.36,1.22).addScaledVector(c.forward,.35);
      const entry=ease((e-7)/.67),seatBase=seat.clone().add(pos(0,-.84,0));
      const door=point(c.home,c.side,1.20,0).addScaledVector(c.forward,.12);
      w.group.position.copy(entry<.48?hero:door).lerp(entry<.48?door:seatBase,entry<.48?entry/.48:(entry-.48)/.52);
      w.group.rotation.y=c.yaw;
      w.perform(entry<.90?dt*2:0,entry<.90?2:0,dt,{sit:entry>.62});
      const exterior=point(c.home,c.side,3.75,1.69).addScaledVector(c.forward,1.5);
      compose(exterior,w.group.position.clone().add(pos(0,.72,0)),portrait?57:46);
    }
    keyIcon.quaternion.copy(camera.quaternion);keyIcon.scale.setScalar(closeInsert?(portrait?.69:1.04):.40);
    keyIcon.rotateZ(stage===4?-.52:pass*2.3);
    keyIcon.rotateY(stage===4?2*Math.PI*sat((e-5.8)/1.2):.38);
    if(stage===4)keyIcon.position.addScaledVector(pos(1,0,0).applyQuaternion(keyIcon.quaternion),-.048*keyIcon.scale.x);
    flash.quaternion.copy(camera.quaternion);
    if(stage!==s.stage){
      s.stage=stage;document.body.dataset.borrowShot=String(stage);
      if(stage===2 && !s.seated)play(1,2.58);
      if(stage===3)play(2,2.76);
      if(stage===4){caption(null);showStamp();}
      if(stage===5)play(3,2);
    }
    if(stage===4 && !s.stamped && e>=5.8+1.16*.19){
      s.stamped=true;audio.thunk(1);audio.footstep(2);
      canvas.animate([{transform:'translateY(3px)'},{transform:'translateY(-2px)'},{transform:'none'}],100);
    }
    if(stage===2 && s.seated && e>=2.1 && s.speaking!==1)play(1,2.1);
    if(e>=9)finish();
  }
  return {fleet,all,key,actors,shot,obscures,brakeTraffic,get insertScene(){return cut?.stage===4 && !walk()?.firstPerson && !walk()?.rightHand?insert:null;},get active(){return !!cut;},get current(){return current;},get nearest(){return nearest;},
    upper:(x,z,y)=>upper(x,z,y), skip:()=>{if(cut?.elapsed>=1.5)finish();}};
}
