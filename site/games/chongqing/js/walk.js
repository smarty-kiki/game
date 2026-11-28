import * as THREE from '../lib/three.module.js';
import * as T from './terrain.js?v=540a81c8f0';
import {eyeClearance} from './eye-clearance.js?v=540a81c8f0';
import {createNav,corners} from './nav.js?v=540a81c8f0';
import {registerCity,registerStation,registerHyd,citySolids,registerLab,lab} from './walk-world.js?v=540a81c8f0';
import {FROG,makeFrog,prepareCharacter} from './r7_frog.js?v=540a81c8f0';
import {pavementCanopy,walkingCamera,seatCamera} from './r7_camera.js?v=540a81c8f0';
import {locomotion,damp,wrap} from './walk-motion.js?v=540a81c8f0';

const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
const roadPoint=(s,off)=>({x:s.x+s.tz*off,z:s.z-s.tx*off,y:s.y,yaw:Math.atan2(s.tx,s.tz)});
const dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z,a.y-b.y);
export function makeWalk({canvas,graphics,touch,sunny,isNight=()=>false,skinLight=()=>.09,scene,camera,W,traffic,street,jam,drive,car,props,audio,lang,toast,navtest,deck,peds,board}) {
  const query=new URLSearchParams(location.search);
  let firstPerson=true;
  /* 11/27 Gary：「第三人称先不开吧，下一版再说」。入口先收起来，代码和模型都留着；网址带 tpv=1 才开（测试用） */
  const viewSwitch=new URLSearchParams(location.search).get('tpv')==='1';
  try {firstPerson=!viewSwitch || localStorage.getItem('cq-walk-view')!=='third';} catch {}
  if(query.has('tpv'))firstPerson=query.get('tpv')!=='1';
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let sensitivity=1, bob=0, zoomBlend=0;
  try {sensitivity=clamp(Number(localStorage.getItem('cq-look-gain'))||1,.25,3);} catch {}
  const clearance=eyeClearance(W);
  const canopy=pavementCanopy(scene);
  clearance?.streetSigns(scene);
  if(clearance)props.ready.then(()=>clearance.streets(props.parts));
  function headClear(x,y,z,floor){
    // Shelves, shop fascias and lift lining project into these corridors beyond
    // their rectangular floor footprints. Keep the walking line off the fittings.
    const furnished=/^\d+F-(old-street|food-street|shop-\d+|lift(?:-hall)?|far-walk|gallery-door|stone-run-\d+|gallery)$/.test(floor);
    const stationEdge=/^(hill-platform-|river-platform-|entry-vestibule$|hall-|bank1-stair-exit$|sidewalk-entry$|exit2-passage$|guihuayuan-)/.test(floor);
    const radius=furnished || stationEdge ? .505 : .13;
    const pavement=/^(hongyadong-front|sidewalk|guihuayuan|liziba-deck)/.test(floor);
    // The near view of a sidewalk needs the same clearance from overhanging leaves and street fixtures.
    return !clearance.blocked(x,y+1.62,z,radius,pavement ? .505 : radius)
      && !(pavement && canopy(x,y+1.62,z,.505));
  }
  const nav=createNav({headClear,height:1.75,surfH:T.surfH,waterY:0});
  registerCity(nav,T,W,deck);
  let stationReady=false;
  function installStation() {
    if(W.lzNav && !stationReady) { registerStation(nav,W.lzNav); clearance?.stationReady(); clearance?.streets(props.parts); stationReady=true; refreshDistrictSolids(); }
  }
  let hydReady=false;
  function installHyd() {
    if(W.hydNav && !hydReady) { registerHyd(nav,W.hydNav); clearance?.streets(props.parts); hydReady=true; refreshDistrictSolids(); }
  }
  if(navtest) registerLab(nav,({x,y,z,w,d,h,color,angle})=>{
    const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshStandardMaterial({color}));
    m.position.set(x,y,z); m.rotation.z=angle; m.receiveShadow=true; scene.add(m);
  });
  const p={x:0,z:0,y:0,th:0,vy:0,solid:true,grounded:true,rescues:0};
  const group=new THREE.Group(); group.visible=false; scene.add(group);
  let doorTrip=null,viewChangedAt=-Infinity;
  let frog,lastStatics,solidCount=-1,collisionVersion=0,active=false;
  const follow=walkingCamera(nav,clearance,FROG.followHeight);
  function avatar(){if(!frog){frog=makeFrog(props,root=>prepareCharacter(root,graphics,camera,scene));group.add(frog.root);}return frog;}
  // Warm only the procedural silhouette while the walking UI is idle.
  if(window.requestIdleCallback)window.requestIdleCallback(avatar,{timeout:1800});
  else setTimeout(avatar,250);
  let distance=0,orbit=0,pitch=0,fade=null,heldForward=false,travelOrbit=null;
  let bank=0,lean=0,phase=0,sprintBlend=0,lookAge=0,wasJump=false;
  const motion=locomotion(),anchor=new THREE.Vector3();
  const pad={x:0,y:0,run:false}, ui=id=>document.getElementById(id);
  const text=(zh,en)=>lang()==='zh' ? zh : en;
  if(touch){
    const bar=ui('bar');
    new ResizeObserver(()=>{
      document.body.style.setProperty('--walk-toolbar',bar.offsetHeight+'px');
    }).observe(bar);
    const stick=ui('walk-stick'), knobWalk=stick.firstElementChild;
    let finger=null, ox=0, oz=0;
    canvas.addEventListener('pointerdown',e=>{
      if(!active || ui('lift-panel').open || e.pointerType==='mouse' && query.get('pad')!=='1' || e.clientX>=innerWidth/2 || e.clientY<innerHeight/2 || finger!==null) return;
      finger=e.pointerId; ox=e.clientX; oz=e.clientY; canvas.setPointerCapture(finger);
      e.stopPropagation(); stick.hidden=false; stick.style.left=ox+'px'; stick.style.top=oz+'px'; knobWalk.style.transform='';
    });
    canvas.addEventListener('pointermove',e=>{
      if(e.pointerId!==finger || !active) return;
      const x=(e.clientX-ox)/42,y=(oz-e.clientY)/42,k=Math.max(1,Math.hypot(x,y));
      pad.x=x/k; pad.y=y/k; knobWalk.style.transform='translate('+x/k*32+'px,'+(-y/k*32)+'px)';
    });
    for(const ev of ['pointerup','pointercancel','lostpointercapture']) canvas.addEventListener(ev,e=>{
      if(e.pointerId===finger) { finger=null; stick.hidden=true; pad.x=pad.y=0; }
    });
  }
  function refresh(dt) {
    drive.refreshStatics(dt);
    if(lastStatics!==drive.statics || solidCount!==W.solids.length) {
      lastStatics=drive.statics; solidCount=W.solids.length;
      nav.setStatics(citySolids(lastStatics,W.solids,T));collisionVersion++;
    }
  }
  function refreshDistrictSolids(){
    // Streamed shelters and railings have just inserted their collision proxies.
    // Make them available to walking and to the camera on the same frame.
    drive.rescan();refresh(0);
  }
  installStation();installHyd();
  function moving(ref,includeCar=true) {
    const list=[];
    const near=(x,z)=>Math.abs(x-ref.x)<14 && Math.abs(z-ref.z)<14;
    function box(x,y,z,yaw,hw,hd,height) {
      if(near(x,z)) list.push({poly:corners({x,z,yaw,hw,hd}),y0:y-0.18,y1:y+height});
    }
    if(includeCar) box(car.x,car.y,car.z,car.th,0.92,2.3,1.55);
    for(const c of street.parked || []) if(c.parked) {const q=c.group.position; box(q.x,q.y,q.z,c.group.rotation.y,1,2.35,1.65);}
    for(const c of traffic.list) { const o=c.grp; box(o.position.x,o.position.y,o.position.z,o.rotation.y,(c.V.wid||1.84)/2,(c.V.len||4.6)*o.scale.z/2,1.8); }
    for(const c of street.buses) { const o=c.grp; box(o.position.x,o.position.y,o.position.z,o.rotation.y,1.27,5.8,3.3); }
    for(const g of W.cangbaiCars || []) if(g.visible) box(g.position.x,54,g.position.z,g.rotation.y,.94,2.35,1.65);
    for(const c of jam.cars) box(c.x,jam.y,c.z,c.yaw,c.hw||0.92,c.hl||2.3,1.8);
    const person=(x,z,y)=>{ if(near(x,z)) list.push({x,z,r:0.26,y0:y,y1:y+1.7}); };
    const reduced=window.__adapt?.density<1;
    for(const [x,z,y,thin] of street.extraPeople || []) if(!(reduced && thin)) person(x,z,y);
    for(const s of W.hydPeople || []) if(!(reduced && s.thinOnLowDensity)) person(s.x,s.z,s.y);
    const live=peds()?._live;
    if(live) for(const body of live.values()) {
      const {x,y,z}=body.grp.position; person(x,z,y);
    }
    else for(const w of street.walkers) person(w.x,w.z,w.py);
    for(const w of street.standers) person(w[2],w[3],w[4]);

    for(const c of street.borrow?.fleet||[]) if(c.body?.grp.visible){const q=c.body.grp.position;person(q.x,q.z,q.y);}
    nav.setMoving(list);
  }
  function place(q,initialPitch) {
    refresh(0); moving(q);
    const g=nav.stand(q.x,q.z,q.y); if(!g) return false;
    const safe={x:q.x,z:q.z,y:g.y};
    Object.assign(p,safe,{safe,th:q.yaw??p.th,vy:0,fall:0,grounded:true});
    group.position.set(p.x,p.y,p.z);
    group.rotation.set(0,p.th,0,'YXZ'); anchor.copy(group.position);
    motion.reset(p.th); orbit=p.th; travelOrbit=null; heldForward=false;
    p.speed=bank=lean=sprintBlend=lookAge=0;
    pitch=firstPerson?0:Math.atan2(0.9,4.2); follow.reset(!firstPerson); bob=zoomBlend=0;
    if(firstPerson && initialPitch!==undefined) pitch=initialPitch;
    return true;
  }
  function roadSpots(ref,parking) {
    const options=[];
    if(!parking) {
      const q={x:clamp(ref.x,36,420),y:7.65,z:clamp(ref.z,449,455),yaw:0};
      options.push({...q,range:dist(q,ref)});
      // The closest point can be occupied by a shop or a group of visitors.
      for(let x=36;x<=420;x+=2) for(const z of [449.2,451.7,454.2,456.7]) {
        const spot={x,z,y:7.65,yaw:0};
        options.push({...spot,range:dist(spot,ref)});
      }
    }
    for(const rd of parking ? [...T.ROADS,...T.RAMPS] : T.ROADS) {
      for(const s of rd.s) {
        for(const sign of [-1,1]) {
          const off=rd.hw-(parking ? (rd.ramp ? 1.35 : 2.95) : 0.6);
          const q=roadPoint(s,off*sign);
          if(parking && sign>0) q.yaw+=Math.PI;
          options.push({...q,range:dist(q,ref),rd});
        }
      }
    }
    return options.sort((a,b)=>a.range-b.range);
  }
  function toggleView(){
    if(!viewSwitch) return;
    if(!active || menu.open || fade)return;
    firstPerson=!firstPerson;viewChangedAt=performance.now();
    if(document.pointerLockElement===canvas)document.exitPointerLock();
    pitch=firstPerson?clamp(.20-pitch,-1.39,1.39):clamp(-pitch+.20,-.26,1.05);
    if(firstPerson)p.th=orbit;else avatar().load();
    group.visible=true;
    try {localStorage.setItem('cq-walk-view',firstPerson?'first':'third');}catch{}
    feedback();
  }
  function updateAvatar(ds,v,dt,options={}){
    const old=phase;
    phase=avatar().update(ds,v,dt,{grounded:p.grounded,night:isNight(),light:skinLight(p.x,p.z),far:camera.position.distanceToSquared(group.position)>FROG.lodDistance**2,...options});
    if(ds && p.grounded && Math.floor(phase*2)>Math.floor(old*2))
      audio.footstep(v<2.15?0:v<4?1:2);
  }
  function aboveCangbai(q) {
    return q.y>=53.5 && q.x>=134 && q.x<=314 && q.z>=(q.x>=298?477:488) && q.z<=503;
  }
  function upperLanding(ref) {
    const spots=[];
    for(const z of [490.6,501.5,...(ref.x>=298?[478.9,481.5,485.4]:[])]) {
      for(const dx of [0,1,-1,2,-2,4,-4]) {
        const x=clamp(ref.x+dx,z<489?298.6:134.6,313.4);
        spots.push({x,z,y:54,yaw:Math.PI,d:Math.hypot(x-ref.x,z-ref.z)});
      }
    }
    return spots.sort((a,b)=>a.d-b.d).some(q=>place(q));
  }
  function exitAtDoor(){
    const sin=Math.sin(car.th),cos=Math.cos(car.th),spots=[];
    // An empty patch beside a door can still be in the path of an oncoming car.
    // Check a few seconds of approach before choosing between the two doors.
    const trafficLanes=[];
    function lane(group,halfWidth){
      const {x,y,z}=group.position;
      if(Math.abs(y-car.y)<2.2 && Math.hypot(x-car.x,z-car.z)<26){
        trafficLanes.push({x,z,sin:Math.sin(group.rotation.y),cos:Math.cos(group.rotation.y),halfWidth});
      }
    }
    for(const group of W.cangbaiCars||[])if(group.visible)lane(group,.94);
    for(const c of traffic.list)lane(c.grp,(c.V.wid||1.84)/2);
    for(const bus of street.buses)lane(bus.grp,1.27);
    for(const offset of [0,.48,-.48])for(const side of [1,-1]){
      const x=car.x+offset*sin,z=car.z+offset*cos;
      const q={x:x+cos*1.55*side,z:z-sin*1.55*side,y:car.y,yaw:car.th};
      const exposed=trafficLanes.some(v=>{
        const dx=q.x-v.x,dz=q.z-v.z,along=dx*v.sin+dz*v.cos;
        return along>=-2.6 && along<23 && Math.abs(dx*v.cos-dz*v.sin)<v.halfWidth+.42;
      });
      spots.push({q,x,z,side,exposed});
    }
    // Stable order retains the driver's door and the original standing point when clear.
    for(const {q,x,z,side} of spots.sort((a,b)=>Number(a.exposed)-Number(b.exposed))){
      moving(car,false);
      const clear=[1.0,1.22,1.44].every(d=>!nav.hit(x+cos*d*side,z-sin*d*side,car.y));
      if(clear && Math.abs(nav.ground(q.x,q.z,q.y).y-q.y)<.65 && place(q))return true;
    }
    return false;
  }
  function enter(from,racing,platform,at) {
    refresh(0);
    if(platform) {
      const offsets=[0,.55,-.55,1.1,-1.1,1.65,-1.65];
      if(!offsets.some(dx=>place({...platform,x:platform.x+dx,yaw:platform.id==='board-river' ? Math.PI : 0}))) return false;
    } else if(from==='drive') {
      if(racing) { toast(text('计时赛里不能下车','Finish the race first')); return false; }
      if(Math.max(Math.abs(car.v),Math.hypot(car.vx,car.vz))>=2) { toast(text('先把车停稳','Stop the car first')); return false; }
      // With the bonnet along +Z the driver's left is local +X.
      if(!exitAtDoor()) { toast(text('车门旁没有落脚处','No room beside the doors')); return false; }
      drive.reset();
    } else {
      // putCar chooses the initial lane before drive has ever advanced a frame.
      if(car.y<T.groundH(car.x,car.z)-0.5) drive.place(car.x,car.z,car.th);
      const ref=from ? camera.position : car;
      let ok=false;
      if(!from && at==='lzb'){
        // This sidewalk exists before the streamed station installs its forecourt.
        ok=[-20,-19.2,-20.8,-18.5,-21.5].some(x=>place({x,z:91.8,y:15.25,yaw:Math.atan2(-20-x,83.9-91.8)}));
      }
      if(!from && at==='cbl' && hydReady) ok=upperLanding({x:304,z:485});
      if(!from && (at==='hyd' || at==='cbl') && !ok) ok=[223,222,224,221].some(x=>place({x,z:448.85,y:7.65,yaw:0}));
      if(from==='fly' && aboveCangbai(ref) && hydReady) ok=upperLanding(ref);
      if(!ok && from==='fly') {
        const dir=camera.getWorldDirection(new THREE.Vector3());
        const floor=nav.ground(ref.x,ref.z,ref.y);
        const room=nav.zone({x:ref.x,z:ref.z,y:floor.y});
        if(!room?.indoor || ref.y<=room.ceil)
          ok=place({x:ref.x,z:ref.z,y:ref.y,yaw:Math.atan2(dir.x,dir.z)});
      }
      if(!ok && navtest && !from) ok=place({x:lab.x-3,y:lab.y,z:lab.z,yaw:Math.PI/2});
      if(!ok) ok=roadSpots(ref,false).some(q=>{
        const id=nav.ground(q.x,q.z,q.y).id;
        return (id?.startsWith('sidewalk-') || id==='hongyadong-front') && place(q);
      });
      if(!ok) return false;
    }
    doorTrip=null;active=true; group.visible=!firstPerson;
    if(!firstPerson)avatar().load();
    feedback(); return true;
  }
  function doorStep(dt){
    if(!doorTrip)return;
    doorTrip.t=Math.min(1,doorTrip.t+dt/.48);
    const {from,to,t}=doorTrip;
    group.position.lerpVectors(from,to,t*t*(3-2*t));group.visible=t<1;
    avatar().update(from.distanceTo(to)*dt/.48,1.5,dt,{sit:t>.68});frog.fade(1-THREE.MathUtils.smoothstep(t,.63,1));
    if(t===1)doorTrip=null;
  }
  function leave(mode) {
    doorTrip=null;
    if(!firstPerson && mode==='drive' && dist(p,car)<3.1 && Math.hypot(group.position.x-p.x,group.position.z-p.z)<.55 && !document.body.classList.contains('borrowing')){
      const delta=(p.x-car.x)*Math.cos(car.th)-(p.z-car.z)*Math.sin(car.th);
      const side=Math.sign(delta)||1;
      const to=new THREE.Vector3(car.x+Math.cos(car.th)*side*.55,car.y+.14,car.z-Math.sin(car.th)*side*.55);
      doorTrip={from:group.position.clone(),to,t:0};group.rotation.set(0,Math.atan2(to.x-p.x,to.z-p.z),0);
    }
    if(document.pointerLockElement===canvas)document.exitPointerLock();
    camera.near=.3;camera.updateProjectionMatrix();shadow.visible=false;
    active=group.visible=false; motion.reset(p.th); pad.x=pad.y=0; pad.run=false;
    closeMenu(); lastLabel=null; ui('walk-place').classList.remove('on'); fade=null; ui('walk-fade').style.opacity='0'; ui('walk-stick').hidden=true;
  }
  function callCar() {
    if(onUpperStreet()) {
      toast(text('这条路车开不上来，坐电梯下到 1 楼再叫',"Cars can't reach this road. Take the elevator down to 1F")); return false;
    }
    if(dist(p,car)<15) return true;
    for(const q of roadSpots(p,true)) {
      moving(q);
      const foot=corners({...q,hw:0.98,hd:2.35});
      if(!nav.stand(q.x,q.z,q.y) || foot.some(([x,z])=>!nav.stand(x,z,q.y) || Math.abs(nav.ground(x,z,q.y).y-q.y)>0.5)) continue;
      if(Math.hypot(p.x-q.x,p.z-q.z)<3) continue;
      // Cover the interior too. A pole between the four corners still occupies the bay.
      let occupied=false;
      for(let u=-0.7;u<=0.71;u+=0.35) for(let v=-2.1;v<=2.11;v+=0.35) {
        const x=q.x+u*Math.cos(q.yaw)+v*Math.sin(q.yaw),z=q.z-u*Math.sin(q.yaw)+v*Math.cos(q.yaw);
        if(nav.hit(x,z,q.y,0.26,1.55)) occupied=true;
      }
      if(occupied) continue;
      drive.place(q.x,q.z,q.yaw,q.y); toast(text('车到了','Your car is here')); moving(p); feedback(); return true;
    }
    moving(p); return false;
  }
  const menu=ui('lift-panel'),buttons=ui('lift-stops');
  function closeMenu() { if(menu.open) menu.close(); }
  menu.querySelector('.lift-close').onclick=closeMenu;
  function showMenu({lift,current}) {
    if(document.pointerLockElement)document.exitPointerLock();
    motion.reset(p.th); pad.x=pad.y=0; pad.run=false;
    menu.querySelector('h2').textContent=text('电梯','Elevator');
    buttons.replaceChildren(...[...lift.stops].sort((a,b)=>b.y-a.y).map((stop,i)=>{
      const b=document.createElement('button'); b.textContent=stop[lang()]; b.disabled=stop===current;
      b.setAttribute('aria-keyshortcuts',String(i+1));
      b.onclick=()=>{closeMenu();fade={portal:{to:stop},lift:true,t:0,moved:false};};return b;
    }));
    menu.showModal(); buttons.querySelector(':enabled')?.focus();
  }
  function menuKey(code) {
    if(!menu.open) return false;
    const all=Array.from(buttons.children), enabled=all.filter(b=>!b.disabled);
    if(code==='Escape') closeMenu();
    else if(/^(Digit|Numpad)[1-4]$/.test(code)) all[Number(code.at(-1))-1]?.click();
    else if(code==='Enter' || code==='Space') document.activeElement?.click();
    else if(code==='ArrowDown' || code==='ArrowUp') {
      const i=enabled.indexOf(document.activeElement);
      enabled[(i+(code==='ArrowDown'?1:-1)+enabled.length)%enabled.length].focus();
    } else if(code==='Tab') return false;
    return true;
  }
  let lastLabel=null,labelTimer;
  function updateLabel() {
    const floor=hydReady && p.z>=449 && nav.ground(p.x,p.z,p.y).id;
    const label=floor && W.hydNav.labels.find(l=>l.floors.includes(floor));
    if(lastLabel===label && (!label || ui('walk-place').textContent===label[lang()])) return;
    lastLabel=label;
    const el=ui('walk-place'); clearTimeout(labelTimer);
    el.classList.toggle('on',!!label);
    if(label) { el.textContent=label[lang()]; labelTimer=setTimeout(()=>el.classList.remove('on'),3000); }
  }
  function crowdFloor() {
    if (!hydReady || !lastLabel) return null;
    const floor = lastLabel.floors[0];
    if (floor === '11F-cangbai' || (p.z > 462 && (floor === '1F-old-street' || floor === '4F-food-street'))) return p.y;
    return null;
  }
  const onUpperStreet=()=>hydReady && aboveCangbai(p);
  function interact() {
    if(fade || menu.open) return;
    const lift=nav.elevator(p); if(lift) {showMenu(lift);return;}
    const portal=nav.portal(p); if(!portal || fade) return;
    if(portal.kind==='board') { board(portal); return; }
    fade={portal,t:0,moved:false};
  }
  function feedback() {
    const d=dist(p,car), portal=nav.portal(p);
    ui('walk-in').hidden=d>3; ui('walk-call').disabled=d<15 && !onUpperStreet();
    const lift=nav.elevator(p); ui('walk-use').hidden=!portal && !lift;
    const msg=lift ? text('坐电梯','Elevator') : portal ? portal[lang()] : '';
    const action=lift ? text('电梯','Elevator') : portal?.kind==='board' ? text('上车','Board') : msg;
    if(ui('walk-use').textContent!==action) ui('walk-use').textContent=action;
    if(ui('walk-view').getAttribute('aria-pressed')!==String(!firstPerson))ui('walk-view').setAttribute('aria-pressed',String(!firstPerson));
    const hint=[firstPerson && !touch ? (document.pointerLockElement ? text('鼠标已锁定 · 点一下或按 Esc 放开','Mouse locked · click or press Esc to release') : text('按住鼠标拖动转头 · 双击画面可锁定鼠标','Hold and drag to look · double-click to lock the mouse')) : '', d<=3 ? text('F 上车','F Get in') : '',(portal || lift) ? 'E '+msg : ''].filter(Boolean).join(' · ');
    if(ui('walk-hint').textContent!==hint) ui('walk-hint').textContent=hint;
    updateLabel();
  }
  function step(dt,keys,canRecenter) {
    if(dt<=0){feedback();return;}
    refresh(dt); moving(p);
    if(fade) {
      const duration=fade.lift ? .3 : .25;
      fade.t+=dt;
      ui('walk-fade').style.opacity=String(clamp(1-Math.abs(1-fade.t/duration),0,1));
      if(!fade.moved && fade.t>=duration) { if(place(fade.portal.to) && fade.lift) audio.chime(true); fade.moved=true; }
      if(fade.t>=2*duration) fade=null;
    }
    lookAge+=dt;
    const indoors=!!nav.zone(p)?.indoor;
    heldForward=!!(keys.KeyW||keys.ArrowUp||pad.y>.1) &&
      !(keys.KeyA||keys.KeyD||keys.ArrowLeft||keys.ArrowRight||keys.KeyS||keys.ArrowDown||Math.abs(pad.x)>.1);
    if(!heldForward)travelOrbit=null;
    const m=motion.advance(dt,keys,pad,travelOrbit??orbit,p.th,indoors,!!fade||menu.open,firstPerson);
    if(!firstPerson && keys.Space && !wasJump && !fade && !menu.open && p.grounded && !nav.cameraBlocked(p.x,p.y+1.85,p.z)){
      p.grounded=false;p.vy=3.6;
    }
    wasJump=!!keys.Space;
    const x=p.x,z=p.z,y=p.y;
    nav.move(p,m.dx,m.dz,dt);
    const ds=Math.hypot(p.x-x,p.z-z),v=ds/Math.max(1e-6,dt);
    p.running=v>2; distance+=ds; p.th=m.yaw;
    if(!firstPerson && canRecenter && lookAge>=1.5 && heldForward && v>.15) {
      orbit+=wrap(p.th-orbit)*damp(dt,2/3);
      if(Math.abs(wrap(orbit-p.th))<.002)travelOrbit=null;
    }
    const sprint=clamp((v-3.4)/((indoors?4.2:5.8)-3.4),0,1);
    sprintBlend+=(sprint-sprintBlend)*damp(dt,.4/3);
    const slope=p.grounded && ds>.0001 ? clamp(Math.atan2(p.y-y,ds),-.43,.43) : 0;
    lean+=((sprintBlend*6+slope/.43*5)*Math.PI/180-lean)*damp(dt,.10);
    bank+=(clamp(-m.rate*v*.012,-8*Math.PI/180,8*Math.PI/180)-bank)*damp(dt,.09);
    const smoothedY=group.position.y+(p.y-group.position.y)*damp(dt,.08);
    group.position.set(p.x,!firstPerson && p.grounded?clamp(smoothedY,p.y-.015,p.y+.03):smoothedY,p.z);
    group.rotation.set(lean,p.th,bank,'YXZ');
    if(firstPerson){
      const gait=m.target>3.4?2:m.target>1.5?1:0;
      const prev=phase;
      phase+=ds/[1.55,2.2,2.85][gait];
      if(p.grounded && Math.floor(phase*2)>Math.floor(prev*2)) audio.footstep(gait);
      const intensity=m.target && p.grounded ? Math.min(1,v/m.target) : 0;
      bob+=([.008,.016,.024][gait]*intensity-bob)*damp(dt,.05);
      zoomBlend=clamp(zoomBlend+(m.target>3.4 && ds>1e-9?dt/.35:-dt/.4),0,1);
    }else updateAvatar(ds,v,dt);
    p.speed=v; feedback();
  }
  const shadow=new THREE.Mesh(new THREE.CircleGeometry(1,24),new THREE.MeshBasicMaterial({
    color:0x352e27,transparent:true,opacity:.18,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1
  }));
  shadow.rotation.x=-Math.PI/2;shadow.scale.set(.20,.40,1);shadow.visible=false;scene.add(shadow);
  function cameraStep(dt,fov) {
    const zone=nav.zone(p);
    if(firstPerson && follow.mix===0){
      group.visible=false;
      anchor.y+=(group.position.y-anchor.y)*damp(dt,.10);
      const offset=query.get('bob')==='0'||reduced.matches?0:-bob*Math.cos(phase*Math.PI*4);
      const resting=p.y+1.62, wanted=Math.min(anchor.y+1.62+offset,(zone?.ceil??Infinity)-.12);
      let eye=wanted;
      if(clearance.blocked(p.x,wanted,p.z)){
        // Preserve the eye margin during downhill smoothing as well as at rest.
        let lo=0,hi=1;
        for(let i=0;i<7;i++){const k=(lo+hi)/2;
          if(clearance.blocked(p.x,resting+(wanted-resting)*k,p.z))hi=k;else lo=k;}
        eye=resting+(wanted-resting)*lo;
      }
      camera.position.set(p.x,eye,p.z);
      camera.rotation.set(pitch,orbit+Math.PI,0,'YXZ');
      camera.near=.06; camera.zoom=1;camera.fov=70+6*zoomBlend-(zone?.indoor?4:0);
      camera.updateProjectionMatrix();
      shadow.scale.set(.20,.40,1);shadow.position.set(p.x,p.y+.016,p.z);shadow.rotation.z=orbit;
      shadow.visible=active && sunny() && !zone?.indoor && !document.body.classList.contains('borrowing');
      return;
    }
    const fpEye=Math.min(p.y+1.62,(zone?.ceil??Infinity)-.12);
    const amount=follow.step(camera,p,dt,!firstPerson,orbit,firstPerson?.20-pitch:pitch,fpEye,
      firstPerson?pitch:-pitch+.20,70+6*zoomBlend-(zone?.indoor?4:0),fov+7*sprintBlend,collisionVersion);
    group.visible=amount>.006;frog?.fade(amount);
    shadow.scale.set(.33,.35,1);shadow.position.set(p.x,p.y+.016,p.z);
    shadow.visible=active && p.grounded && amount>.2;
    if(firstPerson && follow.mix===0){anchor.y=p.y;shadow.scale.set(.20,.40,1);}
  }
  function blendCamera(b,dt){
    b.t=Math.min(1,b.t+dt/(firstPerson?.5:.6));
    const k=b.t*b.t*(3-2*b.t);
    camera.position.lerp(b.p,1-k);camera.quaternion.slerp(b.q,1-k);
    camera.fov=b.fov+(camera.fov-b.fov)*k;
    camera.zoom=b.zoom+(b.toZoom-b.zoom)*k;camera.updateProjectionMatrix();
    return b.t===1;
  }
  function adjustGain(sign){
    sensitivity=clamp(sensitivity+sign*.1,.25,3);
    try {localStorage.setItem('cq-look-gain',String(sensitivity));} catch {}
    toast(text('鼠标灵敏度 ','Mouse sensitivity ')+sensitivity.toFixed(2)+'×');
  }
  let clickStart=null;
  {
    /* 第四轮（Gary 11/25：「传送第一次成功了，后面都无法传送，点击没反应」）：原来点一下画面就锁定鼠标，锁定以后光标没了，
       底栏的按钮（传送、借车这些）怎么点都没反应。改成：默认按住拖动转头，按钮永远点得到；双击画面才锁定鼠标，
       锁定时点一下鼠标或按 Esc、Tab 就放开。lock=1 回到「点一下就锁定」。 */
    const clickLock=new URLSearchParams(location.search).get('lock')==='1';
    const lockNow=()=>{ if(firstPerson && active && !document.querySelector('dialog[open],body.borrowing,body.photo')) canvas.requestPointerLock?.()?.catch(()=>{}); };
    canvas.addEventListener('pointerdown',e=>{
      if(document.pointerLockElement===canvas){ if(e.pointerType==='mouse') document.exitPointerLock(); clickStart=null; return; }
      clickStart=active && e.button===0 && e.pointerType==='mouse'?[e.clientX,e.clientY]:null;
    });
    canvas.addEventListener('pointerup',e=>{
      if(clickLock && clickStart && Math.hypot(e.clientX-clickStart[0],e.clientY-clickStart[1])<4) lockNow();
      clickStart=null;
    });
    canvas.addEventListener('dblclick',e=>{ if(!document.pointerLockElement) lockNow(); });
    document.addEventListener('mousedown',e=>{ if(document.pointerLockElement===canvas && e.target!==canvas) document.exitPointerLock(); },true);
    document.addEventListener('mousemove',e=>{
      if(document.pointerLockElement===canvas && active) controls.look(e.movementX,e.movementY,true);
    });
    document.addEventListener('pointerlockchange',()=>{
      document.body.classList.toggle('walk-locked',document.pointerLockElement===canvas);
      if(active)feedback();
    });
  }
  canvas.addEventListener('wheel',e=>{
    if(active && !firstPerson){follow.zoomBy(clamp(e.deltaY*.002,-.45,.45));e.preventDefault();}
  },{passive:false});
  const controls={p,nav,group,pad,doorStep,get firstPerson(){return firstPerson;},adjustGain,blendCamera,inspect:(q,include=true)=>{refresh(0);moving(q,include);},roadSpots,
    perform:(ds,v,dt,options)=>{group.visible=true;avatar().fade(1);updateAvatar(ds,v,dt,options);},
    react:name=>{if(!firstPerson)avatar().react(name);},get rightHand(){return frog?.hand;},
    get reuseShadow(){return active&&(performance.now()-viewChangedAt<420||frog?.settling);},
    get actor(){return firstPerson?undefined:avatar().root;},get avatarReady(){return !!frog?.ready;},
    get avatarState(){return frog?.state;},get expression(){return frog?.expression;},get boom(){return follow.boom;},toggleView,
    ride(carriage,view,offset,dt){
      if(firstPerson)return false;
      const a=seatCamera(carriage,group,camera,view,offset,FROG);
      group.visible=a>.006;avatar().update(0,0,dt,{sit:true,night:isNight(),light:skinLight(group.position.x,group.position.z)});frog.fade(a);return true;
    },
    unseat(){if(!active)group.visible=false;},
    get phase(){return phase;},aboveCangbai,crowdFloor,menuKey,get label(){return lastLabel;},installHyd,installStation,enter,leave,callCar,interact,place,step,cameraStep,
    get active(){return active;},get orbit(){return orbit;}, get distance(){return distance;},
    carDistance:()=>dist(p,car), look(dx,dy,drag=false,touchInput=false){
      if(firstPerson){
        const gain=touchInput ? 110*Math.PI/180/(innerWidth/2) : .005*sensitivity;
        orbit-=dx*gain; pitch=clamp(pitch-dy*(touchInput?gain:.004*sensitivity),-80*Math.PI/180,80*Math.PI/180);
        p.th=orbit;return;
      }
      if(drag && heldForward)travelOrbit??=orbit; else travelOrbit=null;
      lookAge=0; orbit-=dx*0.005; pitch=clamp(pitch+dy*0.004,-Math.PI/12,Math.PI/3);}
  };
  return controls;
}
