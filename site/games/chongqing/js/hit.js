import {Vector3,Quaternion} from '../lib/three.module.js';

const clamp=n=>Math.min(1,Math.max(0,n));
const smooth=n=>{n=clamp(n);return n*n*(3-2*n);};
const from=new Vector3(),to=new Vector3(),parentQ=new Quaternion(),turn=new Quaternion();
const rigs=new WeakMap();
function boneNamed(root,name) {
  if(!rigs.has(root)){const bones=new Map();root.traverse(o=>{if(o.isBone) bones.set(o.name,o);});rigs.set(root,bones);}
  return rigs.get(root).get(name);
}
function aim(root,side,bone,child,direction,weight) {
  const a=boneNamed(root,'Bip01_'+side+'_'+bone), b=boneNamed(root,'Bip01_'+side+'_'+child);
  if(!a || !b || weight<=0) return;
  a.getWorldPosition(from);b.getWorldPosition(to).sub(from).normalize();
  turn.setFromUnitVectors(to,from.copy(direction).normalize());
  a.parent.getWorldQuaternion(parentQ);
  turn.premultiply(parentQ.clone().invert()).multiply(parentQ);
  a.quaternion.premultiply(new Quaternion().slerp(turn,weight));
}
const dir=new Vector3();
export function gesture(root,yaw,t,amount=1) {
  const fx=Math.sin(yaw),fz=Math.cos(yaw);
  const shoulder=boneNamed(root,'Bip01_R_UpperArm'),other=boneNamed(root,'Bip01_L_UpperArm');
  if(!shoulder || !other)return;
  const side=shoulder.getWorldPosition(new Vector3()).sub(other.getWorldPosition(new Vector3()));side.y=0;side.normalize();
  aim(root,'R','UpperArm','Forearm',dir.set(fx*.43+side.x*.88,.24,fz*.43+side.z*.88),amount);
  const wave=.13+.30*Math.sin(t*8);
  aim(root,'R','Forearm','Hand',dir.set(side.x*wave+fx*.09,.98,side.z*wave+fz*.09),amount);
}
export function offer(root,side,yaw,weight) {
  const x=Math.sin(yaw),z=Math.cos(yaw);
  aim(root,side,'UpperArm','Forearm',dir.set(x*.85,-.48,z*.85),weight);
  aim(root,side,'Forearm','Hand',dir.set(x,.28,z),weight);
}
// Place a wrist on a prop using the actor's own segment lengths and elbow plane.
export function reachTo(root,side,target,weight=1){
  if(weight<=0)return;
  const joint=name=>boneNamed(root,'Bip01_'+side+'_'+name);
  const shoulder=joint('UpperArm'),elbow=joint('Forearm'),wrist=joint('Hand');
  if(!shoulder || !elbow || !wrist)return;
  const a=shoulder.getWorldPosition(new Vector3()),b=elbow.getWorldPosition(new Vector3()),c=wrist.getWorldPosition(new Vector3());
  const upper=a.distanceTo(b),lower=b.distanceTo(c),line=target.clone().sub(a);
  const distance=Math.max(.002,Math.min(upper+lower-.001,Math.max(Math.abs(upper-lower)+.001,line.length())));
  line.normalize();const bend=b.clone().sub(a);bend.addScaledVector(line,-bend.dot(line));
  if(bend.lengthSq()<.0001)bend.set(0,-1,0).addScaledVector(line,line.y);
  const along=(upper*upper-lower*lower+distance*distance)/(2*distance);
  const end=a.clone().addScaledVector(line,distance);
  const mid=a.clone().addScaledVector(line,along).addScaledVector(bend.normalize(),Math.sqrt(Math.max(0,upper*upper-along*along)));
  aim(root,side,'UpperArm','Forearm',mid.sub(a),weight);
  aim(root,side,'Forearm','Hand',end.sub(elbow.getWorldPosition(new Vector3())),weight);
}
export function sit(root,yaw,k) {
  const fx=Math.sin(yaw),fz=Math.cos(yaw);
  for(const [side,s] of [['R',1],['L',-1]]) {
    aim(root,side,'Thigh','Calf',dir.set(fx+s*fz*.22,.26,fz-s*fx*.22),k);
    aim(root,side,'Calf','Foot',dir.set(fx*.86,-.48,fz*.86),k);
    aim(root,side,'UpperArm','Forearm',dir.set(-fx*.45+s*fz*.35,-.82,-fz*.45-s*fx*.35),k);
    aim(root,side,'Forearm','Hand',dir.set(-fx*.48,-.78,-fz*.48),k);
  }
}
// A two-bone aim can choose a different elbow plane near a straight arm.
// Follow the solved pose over time, including the handoff back to locomotion.
function rememberPose(b){
  const joints=[];
  b.root.traverse(bone=>{
    if(!bone.isBone)return;
    const rate=/UpperArm/.test(bone.name)?3.2:/Spine|Clavicle|Neck/.test(bone.name)?2.8:5.4;
    joints.push({bone,previous:bone.quaternion.clone(),rate});
  });
  return joints;
}
function followPose(b,state,dt,release=0){
  if(state.posedBody!==b){state.posedBody=b;state.joints=rememberPose(b);}
  const damping=1-Math.exp(-dt/(.060*(1-release)+.004));
  for(const {bone,previous,rate} of state.joints){
    const angle=previous.angleTo(bone.quaternion);
    previous.slerp(bone.quaternion,Math.min(damping,(rate+8*release)*dt/Math.max(angle,1e-6)));
    bone.quaternion.copy(previous);
  }
}
export function makeHit({car,traffic,street,voice,audio,race,peds,walk,mode,W}) {
  const states=new Map(), bumpCooldown=new WeakMap(), dodges=new WeakMap();
  let clock=0;
  const touching=new WeakSet();
  const bodyFor=(p,index)=>peds()?._live?.get(index??p.actorIndex??street.walkers.indexOf(p));
  function allowed(p) {return !!p && !(states.has(p));}
  function contact(p,x,z,walker,index) {
    const source=walker||car;
    const v=walker?walker.speed:Math.hypot(car.vx,car.vz);
    if(v<=2 || !allowed(p)) return false;
    const fx=walker?Math.sin(walker.th):car.vx/v,fz=walker?Math.cos(walker.th):car.vz/v;
    const s=(x-source.x)*fz-(z-source.z)*fx<0?-1:1;
    const b=bodyFor(p,index), rider=!!p.V;
    const pos={x,y:rider?p.grp.position.y:(p.py??p.wy??(walker?p.y:undefined)??source.y)+.17,z};
    const state={p,pos,x,z,index,dx:s*fz*1.55+fx*.18,dz:-s*fx*1.55+fz*.18,start:clock,stumbling:true,yaw:Math.atan2(fx,fz),rider};
    if(b && !rider){state.posedBody=b;state.joints=rememberPose(b);state.facing=b.grp.rotation.y;}
    states.set(p,state);p.reaction=state;
    if(rider) {
      state.body=peds()?.actor?.('m',0);p.hitT=5;
      // The source asset combines rider and bike. Keep the lower frame and
      // wheels for the grounded bike while the separate skinned actor sits.
      const mesh=p.grp.children.find(o=>o.material===p.V.mats.i3d);
      if(mesh && state.body) {
        const geo=mesh.geometry,verts=geo.attributes.position,idx=geo.index,keep=[];
        for(let i=0;i<(idx?.count??verts.count);i+=3) {
          const face=[0,1,2].map(j=>idx?idx.getX(i+j):i+j);
          if(face.every(j=>verts.getY(j)<.93)) keep.push(...face);
        }
        state.mesh=mesh;state.geometry=geo;mesh.geometry=geo.clone();mesh.geometry.setIndex(keep);
      }
    }
    if(!walker){car.vx*=.4;car.vz*=.4;car.bobV+=.7;race.penalize();}
    audio.thunk(1);
    const who=voice.who(p,b?.kd.g||'m');
    voice.say('hit',who,()=>({...pos,y:pos.y+(state.height??1.75)}),()=>p.reaction===state && clock-state.start<1.6);
    return true;
  }
  function dodge(p,tgt) {
    if(!tgt || !p.body || states.has(p) || clock<(dodges.get(p)??0)) return;
    dodges.set(p,clock+12);if(Math.random()<.22) voice.say('dodge',voice.who(p,bodyFor(p)?.kd.g),()=>({x:p.wx+(p.dx||0),y:p.py+1.9,z:p.wz+(p.dz||0)}));
  }
  let nextSurprise=0,nextStumble=0;
  function tick(dt) {
    clock+=dt;
    for(const [p,s] of states) {
      const t=clock-s.start, k=smooth((t-.45)/.48)*(1-smooth((t-3.43)/1.02));
      const b=s.rider?s.body:bodyFor(p,s.index);
      s.stumbling=t<.65;
      if(t<5) {
        const u=.48*smooth(t/.26)+.52*smooth((t-.23)/.39);
        s.pos.x=s.x+s.dx*u;s.pos.z=s.z+s.dz*u;
        if(!s.rider) {
          const back=smooth((t-4.4)/.6);
          if(b) {s.pos.x+=(b.grp.position.x-s.pos.x)*back;s.pos.z+=(b.grp.position.z-s.pos.z)*back;p.dx=s.pos.x-(p.x??p.wx);p.dz=s.pos.z-(p.z??p.wz);}
        } else {
          p.hitT=Math.max(.2,5-t);p.grp.position.set(s.x-s.dx*.22,s.pos.y+.2*k,s.z-s.dz*.22);p.grp.rotation.z=1.26*k;
        }
        s.height=1.82-.77*k;
        if(b) {
          peds()?.reactionPose(b,s,clock,smooth(t/.4)*(1-smooth((t-4.35)/.58)));
          peds()?.saveOverlay(b);
          b.grp.position.set(s.pos.x,s.pos.y-.77*k+.045*Math.sin(u*Math.PI*4)*(1-k),s.pos.z);
          const weight=smooth(t/.45)*(1-smooth((t-4.2)/.72));
          const base=p.wyaw??s.yaw,angle=Math.atan2(Math.sin(s.yaw-base),Math.cos(s.yaw-base));
          const target=base+angle*weight;
          if(s.facing===undefined)s.facing=b.grp.rotation.y;
          const turn=Math.atan2(Math.sin(target-s.facing),Math.cos(target-s.facing));
          s.facing+=Math.sign(turn)*Math.min(Math.abs(turn),Math.PI*dt);
          b.grp.rotation.set(-.22*k,s.facing,0,'YXZ');sit(b.root,b.grp.rotation.y,k);
          if(t>4.4) gesture(b.root,s.yaw,t,.35*Math.sin((t-4.4)/.6*Math.PI));
          if(!s.rider)followPose(b,s,dt);
        }
      } else {
        if(p.reaction) {delete p.reaction;if(b){b.grp.rotation.x=0;peds()?.reactionPose(b,s,clock,0);}if(s.rider){p.grp.rotation.z=0;p.hitT=0;if(s.mesh){s.mesh.geometry.dispose();s.mesh.geometry=s.geometry;}peds()?.releaseActor?.(b);}}
        if(!s.rider && b && t<5.55){peds()?.saveOverlay(b);followPose(b,s,dt,smooth((t-5)/.55));}
        if(t>=8) states.delete(p);
      }
    }
    const crowd=peds(),w=walk();
    for(const e of crowd?.extra||[]) if(e.bump) e.bump*=Math.exp(-2*dt);
    for(const [i,b] of crowd?._live||[]) if(i>=10000) {
      const p=crowd.spots[i-10000],q=b.grp.position;
      const dx=p.x-car.x,dz=p.z-car.z,f=Math.sin(car.th),c=Math.cos(car.th);
      const lateral=dx*c-dz*f,forward=dx*f+dz*c;
      const avoid=mode()==='drive' && Math.abs(p.y-car.y)<2 && Math.abs(forward)<6 && Math.abs(lateral)<1.9;
      const shift=avoid?(lateral<0?-1:1)*.66:0;
      p.stepX=(p.stepX||0)+(c*shift-(p.stepX||0))*Math.min(1,dt*4);
      p.stepZ=(p.stepZ||0)+(-f*shift-(p.stepZ||0))*Math.min(1,dt*4);
      q.x=p.x+p.stepX;q.z=p.z+p.stepZ;
      if(p.drivePoint===undefined) p.drivePoint=street.extraPeople?.find(e=>e[0]===p.x && e[1]===p.z && e[2]===p.y) || null;
      if(p.drivePoint){p.drivePoint[0]=q.x;p.drivePoint[1]=q.z;}
    }
    if(mode()!=='walk' || !w || street.borrow?.active) return;
    const player=w.p;
    if(!w.firstPerson && (clock>=nextSurprise || clock>=nextStumble)){
      let nearMiss=false;
      for(const vehicle of traffic.list){
        const q=vehicle.grp.position,dx=player.x-q.x,dz=player.z-q.z;
        if(Math.abs(q.y-player.y)>1.4 || dx*dx+dz*dz>15 || Math.abs(vehicle.v||0)<.35)continue;
        const yaw=vehicle.grp.rotation.y;
        const side=Math.abs(dx*Math.cos(yaw)-dz*Math.sin(yaw));
        const front=dx*Math.sin(yaw)+dz*Math.cos(yaw);
        if(side>(vehicle.V.wid||1.84)*.5+.68 || front<-.8 || front>(vehicle.V.len||4.6)*.5+1.3)continue;
        nearMiss=true;
        if(clock>=nextStumble && side<(vehicle.V.wid||1.84)*.5+.34 && front<(vehicle.V.len||4.6)*.5+.38){
          w.react('stumble');nextStumble=clock+1.8;break;
        }
      }
      if(nearMiss && clock>=nextSurprise){w.react('surprised');nextSurprise=clock+1.1;}
    }
    let speaker;
    function near(person,anchor,yaw,gender,move,index) {
      const q=anchor(),dx=player.x-q.x,dz=player.z-q.z,d=Math.hypot(dx,dz);
      if(d>1.2) touching.delete(person);
      if(d>3 || Math.abs(player.y+1.8-q.y)>1.2) return;
      const who=voice.who(person,gender);
      if(d<1.1 && (player.running || person.hydVisitor && player.speed>.25) && !touching.has(person)) {
        touching.add(person);
        if(!w.firstPerson && player.speed>2 && contact(person,q.x,q.z,player,index)){w.react('stumble');return;}
        if(move) person.bump=(dx*Math.cos(yaw)-dz*Math.sin(yaw)>0?-1:1)*.7;
        else {person.stepX=-dx*.55;person.stepZ=-dz*.55;}
        if(clock>=(bumpCooldown.get(person)??0) && (person.hydVisitor || Math.random()<.3)) {bumpCooldown.set(person,clock+20);voice.say('bump',who,anchor);}
      } else if(person.hydVisitor || dx*Math.sin(yaw)+dz*Math.cos(yaw)>d*.45) {
        const hyd=person.hydVisitor || player.z>447,rank=d-(hyd&&who==='auntie'?4:0);
        if(!speaker || rank<speaker.rank)speaker={who,anchor,hyd,rank};
      }
    }
    for(const [i,b] of peds()?._live||[]) {
      const p=(i>=10000?crowd.spots[i-10000]:street.walkers[i]||crowd.extra?.[i-street.walkers.length])||b;
      if(states.has(p)) continue;
      near(p,()=>({x:b.grp.position.x,y:b.grp.position.y+1.86,z:b.grp.position.z}),b.grp.rotation.y,b.kd.g,i<10000,i);
    }
    if(speaker)voice.chat(speaker.who,speaker.anchor,speaker.hyd);
  }
  return {allowed,contact,dodge,tick,states};
}
