import {parkingVerge} from './terrain.js?v=540a81c8f0';
// Shared by the game and the Node simulation. All coordinates are world metres.
export const rect=(x0,z0,x1,z1)=>[[x0,z0],[x1,z0],[x1,z1],[x0,z1]];
// Distances from the existing centreline. The service strip holds poles, trees and stops.
export const GREENWAY = {bike:2.5, run:2, walk:2.5};
export const sidewalkLift = .20; // asphalt is drawn at +.05
export const asphaltEdge = rd => rd.hw - 1.7;
export const isGreenway = (rd,sign) => rd.name==='river' && sign<0;
export const walkingStart = (rd,sign) => asphaltEdge(rd)+(isGreenway(rd,sign)?GREENWAY.bike+GREENWAY.run:0);
export const walkingWidth = (rd,sign) => isGreenway(rd,sign)?GREENWAY.walk:3.5;
export const outerEdge = (rd,sign) => walkingStart(rd,sign)+walkingWidth(rd,sign)+1.35;
export const fixtureOffset = (rd,sign) => outerEdge(rd,sign)-.62;
// At Exit 2 the excavated ramp has solid cheeks starting at z=29.15.
export function stationMouthInset(s,sign){
  if(sign>=0 || s.rd?.name!=='slope' || s.z<20 || s.z>27)return 0;
  return Math.max(0,Math.min(1,(s.x+45)/5,(-26-s.x)/5))*1.5;
}
// The open strip in front of the waterfall and gate runs along the outside
// of the plaza rail. Away from the entrances it opens back into the square.
const frontageBays=[79,114,198,249,330];
function parkingInset(x){
  return Math.max(...frontageBays.map(bay=>Math.max(0,Math.min(1,(9-Math.abs(x-bay))/5))));
}
export function frontageBounds(x){
  const apron=Math.max(0,Math.min(1,(x-165)/6,(249-x)/6));
  const gate=Math.max(0,Math.min(1,(x-210)/6,(237-x)/6));
  const bay=parkingInset(x);
  return [448.5+Math.max(1.55*gate,2.9*bay),Math.max(457-6.05*apron,450.95+3.05*bay)];
}
export function raisedSection(s,sign) {
  if(s.rd.flat) return {inner:6.86,outer:8.86+(sign<0?Math.max(0,Math.min(1.9,(s.z-432)*.38,(452-s.z)*.38)):0),rail:.14};
  const front=s.rd.name==='far' && sign>0 && Math.abs(s.z-441)<1 && s.x>=36 && s.x<=385;
  // The front gate's columns stand 1.3 m behind the road edge.
  // Thread the paving between the columns and the recessed stone jambs.
  const gate=front ? Math.max(0,Math.min(1,(s.x-209)/6,(237-s.x)/6)) : 0;
  // Run behind the existing kerbside parking bays. The car handoff uses
  // their original kerb coordinate to merge into a clear traffic lane.
  const bay=front?parkingInset(s.x):0;
  const inset=Math.max(1.06*gate,3.18*bay);
  // Flare the west abutment into the river crossing where both grades meet.
  const flare=s.rd.name==='far' && s.x< -230 ? 1.25*Math.max(0,Math.min(1,(147-s.z)/7)) : 0;
  // Reserve an extra 30 cm for the railing toe and the chord at curved spans.
  // The west bridge has a straight deck, and the frontage follows the existing building.
  const west=s.rd.name==='far' && s.x< -230;
  const approach=s.rd.name==='ramp' ? Math.max(0,Math.min(1,(s.y-11)/1.5)) : 1;
  const width=front || west ? 2.5 : 2.5+.3*approach;
  return {inner:s.hw+inset,outer:s.hw+width+inset+flare,rail:.32,front};
}
// Read the adjacent pavement at junctions (including the upper level of a
// stacked ramp). Walls stop at the shared landing, not across a walking line.
export function sharedLanding(T,q,off) {
  const [x,,z]=T.P(q,off);
  const ground=T.nearRoad(x,z,1,q.rd),ramp=T.nearRamp(x,z,q.y,1.7,1,q.rd);
  for(const n of [ground,ramp]){
    if(!n || Math.abs(n.s.y-q.y)>1.7)continue;
    const s=n.s,side=Math.sign((x-s.x)*s.tz-(z-s.z)*s.tx);
    const limit=s.rd.ramp?raisedSection(s,side).outer:outerEdge(s.rd,side);
    if(n.d<limit+.5)return true;
  }
  return false;
}
export function sidewalkCrossing(T,rd,q,sg){
  return roadOpening(T,rd,q,sg) || sharedApproach(T,q,sg);
}
function sharedApproach(T,s,sign){
  const edge=s.rd.ramp?raisedSection(s,sign).outer:outerEdge(s.rd,sign);
  for(const offset of [s.hw-1,edge]){
    const [x,,z]=T.P(s,offset*sign);
    for(const other of [T.nearRoad(x,z,1,s.rd),T.nearRamp(x,z,s.y,3.8,1,s.rd)]){
      if(other && Math.abs(other.s.y-s.y)<3.8 && other.d<other.s.hw+8)return true;
    }
  }
  return false;
}
export function crossingPoint(T,q,off){
  const p=T.P(q,off,sidewalkLift),[x,,z]=p;
  const ground=T.nearRoad(x,z), ramp=T.nearRamp(x,z,q.y,3.8);
  // Both branches must interpolate the same junction at a shared XY.
  // The upper road can also carry a pavement over a lower, unrelated level.
  let top=q.y+sidewalkLift;
  if(ground && Math.abs(ground.s.y-q.y)<3.8){
    const h=T.groundH(x,z);
    if(h<q.y+3.8)top=Math.max(top,h+sidewalkLift);
  }
  for(const n of [T.nearRoad(x,z,1,q.rd),T.nearRamp(x,z,q.y,3.8,1,q.rd)]){
    if(!n || Math.abs(n.s.y-q.y)>3.8)continue;
    const s=n.s,side=Math.sign((x-s.x)*s.tz-(z-s.z)*s.tx);
    const outer=s.rd.ramp?raisedSection(s,side).outer:outerEdge(s.rd,side);
    const blend=Math.min(1,Math.max(0,(outer+4-n.d)/4));
    top=Math.max(top,q.y+sidewalkLift+(T.sampleH(s,x,z)-q.y)*blend);
  }
  // End the pavement flush with the neighbouring carriageway where it
  // crosses the painted road edge. Its lower surface stays below the asphalt.
  for(const n of [ground,ramp]){
    if(!n || Math.abs(n.s.y-q.y)>3.8)continue;
    const edge=n.s.rd.ramp?n.s.hw:asphaltEdge(n.s.rd);
    if(n.s.rd===q.rd || n.d>=edge+1.8)continue;
    const blend=Math.min(1,Math.max(0,(n.d-edge)/1.8));
    const h=T.sampleH(n.s,x,z)+.035;
    if(n.d<edge && n.s.rd!==q.rd)top=h;
    else top=Math.max(h,h+(top-h)*blend);
  }
  top=Math.max(top,T.surfH(x,z,q.y)+.04);
  // At these original joins the hillside changes sides within a single
  // two-metre mesh cell. Span the lip with a continuous paved approach.
  if((x>320 && x<344 && z>115 && z<120) || (x> -265 && x< -235 && z>131 && z<139)){
    for(const dx of [-1.5,0,1.5])for(const dz of [-.55,.55])
      top=Math.max(top,T.groundH(x+dx,z+dz)+.16);
  }
  p[1]=top;
  return p;
}
export function crossingFaces(T,a,b,lo,hi){
  const faces=[];
  // A narrow tessellation lets the old road surface show through the dropped kerb.
  const divisions=[lo,hi];
  if(a.rd.name==='river'){
    const kerb=asphaltEdge(a.rd);
    for(const o of [-kerb-GREENWAY.bike,-kerb-GREENWAY.bike-GREENWAY.run]){
      if(o>lo+.001 && o<hi-.001)divisions.push(o);
    }
  }
  divisions.sort((x,y)=>x-y);
  const cuts=[lo];
  for(let j=1;j<divisions.length;j++){
    const start=divisions[j-1],span=divisions[j]-start,n=Math.ceil(span);
    for(let k=1;k<=n;k++)cuts.push(start+span*k/n);
  }
  for(let k=1;k<cuts.length;k++){
    const l=cuts[k-1],h=cuts[k];
    const a0=crossingPoint(T,a,l),a1=crossingPoint(T,a,h),b0=crossingPoint(T,b,l),b1=crossingPoint(T,b,h);
    faces.push([b0,b1,a1,a0]);
  }
  return faces;
}
function crossingFloor(nav,faces){
  for(const [a,b,c,d] of faces)for(const [u,v,w] of [[a,b,c],[a,c,d]]){
    const dx=v[0]-u[0],dz=v[2]-u[2],ex=w[0]-u[0],ez=w[2]-u[2],det=dx*ez-ex*dz;
    if(Math.abs(det)<1e-9)continue;
    const dy=v[1]-u[1],ey=w[1]-u[1];
    nav.addFloor({id:'sidewalk-crossing',poly:[u,v,w].map(p=>[p[0],p[2]]),
      plane:{x:u[0],y:u[1],z:u[2],gx:(dy*ez-ey*dz)/det,gz:(dx*ey-ex*dy)/det}});
  }
}
export function raisedOpen(T,s,sg){
  const e=T.P(s,sg*(s.hw+.5));
  return sharedApproach(T,s,sg) || T.inOtherRoad(s.rd,e[0],e[2],s.y,.3) ||
    (!s.rd.flat && s.z>T.BRIDGE.z0-1 && s.z<T.BRIDGE.z1-2 &&
    Math.abs(s.x-T.BRIDGE.x)<T.BRIDGE.hw-.5 && Math.abs(e[0]-T.BRIDGE.x)<T.BRIDGE.hw-.4);
}
export function roadOpening(T,rd,a,sg) {
  return [.4,-2.2].some(d=>{
    const p=T.P(a,sg*(rd.hw+d));
    return T.inOtherRoad(rd,p[0],p[2],a.y);
  });
}
export function registerCity(nav,T,W,deck=true) {
  W.landmarkNav=nav; W.installLandmarkNav?.(nav);
  W.r6dNav=nav; W.r6d?.navRegistration(nav);
  const deckEnds=T.deckLimits;
  const point=(s,o)=>[s.x+s.tz*o,s.z-s.tx*o];
  function strip(id,a,b,lo,hi,lift,loB=lo,hiB=hi) {
    const dx=b.x-a.x,dz=b.z-a.z,k=(b.y-a.y)/(dx*dx+dz*dz);
    nav.addFloor({id,poly:[point(a,lo),point(b,loB),point(b,hiB),point(a,hi)],
      plane:{x:a.x,z:a.z,y:a.y+lift,gx:dx*k,gz:dz*k}});
  }
  for(const rd of T.ROADS) {
    for(let i=1;i<rd.s.length;i++) for(const sign of [-1,1]) {
      const a=rd.s[i-1],b=rd.s[i];
      const edge=outerEdge(rd,sign), curb=asphaltEdge(rd), pa=parkingVerge(a,sign),pb=parkingVerge(b,sign);
      if(pa || pb)strip('parking-river',a,b,curb,curb+pa,.056,curb,curb+pb);
      if(sidewalkCrossing(T,rd,a,sign)) {
        const offsets=[sign*curb,sign*edge].sort((a,b)=>a-b);
        crossingFloor(nav,crossingFaces(T,a,b,...offsets));
        continue;
      }
      if(isGreenway(rd,sign)){
        strip('cycle-river',a,b,-curb,-curb-GREENWAY.bike,sidewalkLift);
        strip('run-river',a,b,-curb-GREENWAY.bike,-walkingStart(rd,sign),sidewalkLift);
      }
      strip('sidewalk-'+rd.name,a,b,sign*walkingStart(rd,sign)+pa,sign*edge+pa,sidewalkLift,sign*walkingStart(rd,sign)+pb,sign*edge+pb);
      const mid=(a.x+b.x)/2, lowerSlope=rd.name==='slope' && a.z>86 && a.z<104;
      if(lowerSlope && sign===1 && deck && mid>=deckEnds[0] && mid<=deckEnds[1]) continue;
      if(lowerSlope && sign===-1 && mid>T.PLAZA.x0 && mid<T.PLAZA.x1) {
        strip('liziba-plaza',a,b,-rd.hw-0.55-T.PLAZA.d,-edge,sidewalkLift);
        continue;
      }
      if(sharedLanding(T,a,sign*edge)||sharedLanding(T,b,sign*edge))continue;
      const ha=T.groundH(...point(a,sign*(rd.hw+2.7)),null,false), hb=T.groundH(...point(b,sign*(rd.hw+2.7)),null,false);
      const uphill=ha>a.y+0.5 || hb>b.y+0.5, o=sign*(edge+(uphill ? 0 : -.02));
      const approach=rd.name==='slope' && ((lowerSlope && sign===-1 && mid> -26 && mid< -14) ||
        (a.z<35 && mid> -37 && mid< -29));
      nav.addWall({stationShell:approach,a:point(a,o+pa),b:point(b,o+pb),y0:Math.min(a.y,b.y,ha,hb)-0.6,
        y1:uphill ? Math.max(ha,hb)+0.3 : Math.max(a.y,b.y)+1.1});
    }
  }
  if(deck) {
    const rd=T.ROADS[1], outer=rd.hw+.5+T.deckDepth;
    const samples=rd.s.filter(s=>s.x>=deckEnds[0]-0.01 && s.x<=deckEnds[1]+0.01 && s.z>86 && s.z<104);
    for(let i=1;i<samples.length;i++) {
      const a=samples[i-1],b=samples[i]; strip('liziba-deck',a,b,rd.hw,outer,0.235);
      nav.addWall({a:point(a,outer-0.06),b:point(b,outer-0.06),y0:Math.min(a.y,b.y),y1:Math.max(a.y,b.y)+1.4});
    }
    if(T.stationDeck){
      const roadOrder=[...samples].sort((a,b)=>a.x-b.x);
      for(const q of roadOrder.filter((s,i)=>i%7===3 && Math.abs(s.x+20)>4)){
        const [x,z]=point(q,outer-0.55),y=q.y+.235;
        nav.addCyl({x,z,r:.32,y0:y,y1:y+.60});
        nav.addBox({x:x-2,z,hw:1.3,hd:.34,yaw:0,y0:y,y1:y+.64});
      }
    }
    for(const s of [samples[0],samples.at(-1)]) nav.addWall({a:point(s,outerEdge(rd,1)+.2),b:point(s,outer),y0:s.y,y1:s.y+1.4});
  }
  for(const [x0,x1,z] of [[220.4,225.6,451],[178,181.6,457],[264.4,268,457]]) {
    nav.addWall({hydShell:true,a:[x0,z],b:[x1,z],y0:7.4,y1:12.1});
  }
  nav.addFloor({id:'hongyadong-front',poly:rect(36,448.5,420,462),y:7.65});
  for(const rd of T.RAMPS) for(let i=1;i<rd.s.length;i++){
    const a=rd.s[i-1],b=rd.s[i];
    strip(rd.name,a,b,-rd.hw,rd.hw,.05);
    for(const sign of [-1,1]){
      const lo=raisedSection(a,sign),hi=raisedSection(b,sign);
      if(!rd.flat && (raisedOpen(T,a,sign) || raisedOpen(T,b,sign))){
        const offsets=[sign*lo.inner,sign*lo.outer].sort((a,b)=>a-b);
        crossingFloor(nav,crossingFaces(T,a,b,...offsets));continue;
      }
      strip('sidewalk-'+rd.name,a,b,sign*lo.inner,sign*lo.outer,sidewalkLift,
        sign*hi.inner,sign*hi.outer);
    }
  }
  for(const [a,b] of [...(W.guardFaces || W.guards || []), ...(W.bridgeGuards || [])]) nav.addWall({a:[a[0],a[2]],b:[b[0],b[2]],y0:Math.min(a[1],b[1])-0.1,y1:Math.max(a[1],b[1])+1});
}
export function citySolids(list,solids,T) {
  const shapes=list.map(c=>{
    const o=c.rad===undefined ? {poly:c.poly} : {x:c.cx,z:c.cz,r:c.rad};
    // drive treats old footprints as ground-level. Full building heights come from W.solids below.
    let top=c.y1;
    if(c.ground) {
      const pier=!c.rad && Math.abs(c.poly[1][0]-c.poly[0][0]-1.8)<1e-5;
      top=pier ? T.BEAM_TOP-1.5 : T.groundH(c.cx,c.cz)+(c.rad ? 6 : 3);
    }
    const shell=c.ground && c.poly?.[0][0]===T.LZ.x0 && c.poly[0][1]===T.LZ.z0 && c.poly[2][0]===T.LZ.x1;
    const bridgeTree=c.rad && c.cx>=(T.stationDeck?-40:-35.6) && c.cx<=-30.4 && c.cz>=28.5 && c.cz<=60;
    return {...o,y0:c.y0,y1:top,hydShell:c.hydShell || c.ground && c.cx>=65 && c.cx<=380 && c.cz>=451,stationShell:shell || bridgeTree};
  });
  for(const [x0,z0,x1,z1,y1,bottom] of solids) shapes.push({hydShell:x0>=65 && x1<=381 && z0>=450,stationShell:x0>=T.LZ.x0 && x1<=T.LZ.x1 && z0>=T.LZ.z0 && z1<=T.LZ.z1,poly:rect(x0,z0,x1,z1),y0:bottom>1 ? bottom : -Infinity,y1});
  return shapes;
}
// The streamed terrace uses separate mesh and navigation batches. Resolve
// authored street-fixture anchors once for both representations.
export function cangbaiFixture(x,z){
  const near=(a,b)=>Math.abs(a-b)<.002;
  if(near(x,194)&&near(z,501))return {x:298.5,z:489.2};
  if(near(x,197.8)&&near(z,502.55))return {x:300.8,z:485.85};
  if((near(z,489.65)||near(z,502.68)) && [145,168,187,211,242,269,294].some(t=>near(x,t)))
    return {x,z:z<496?489.22:502.78,scale:.29};
  if(near(z,491.65) && [298.7,301.2,303.7,306.2,308.7,311.2,313.5].some(t=>near(x,t)))return {x,z:489.20,scale:.82};
  if(near(x,203)&&near(z,502.62)||near(x,289)&&near(z,489.65))return {x,z:z<496?489.22:502.78,scale:.72};
  if(near(z,502.63)&&[151,204,258,307].includes(Math.round(x)) || near(z,489.65)&&[157,200,255,290].includes(Math.round(x)) || near(z,490.3)&&[140,310].includes(Math.round(x)))return {x,z:z<496?489.16:502.84};
  return null;
}
function terraceShape(o){
  const target=o.y0===54 && cangbaiFixture(o.x,o.z);
  if(!target)return o;
  const k=target.scale||1;
  return {...o,x:target.x,z:target.z,...(o.r?{r:o.r*k}:{hw:o.hw*k,hd:o.hd*k})};
}
export function registerHyd(nav,data) {
  if(nav.r6dTerrace)data=nav.r6dTerrace(data);
  const road=data.floors.find(f=>f.id==='11F-cangbai');
  for(const f of data.floors){
    // Keep the streamed floor registry and the walking surface at the same
    // elevation. Basing it on the road makes repeated installation idempotent.
    if(road && (f.id==='11F-near-walk' || f.id==='11F-far-walk'))f.y=road.y+.15;
    nav.addFloor({...f,hyd:true});
  }
  for(const e of data.elevators) nav.addElevator({...e,stops:e.stops.map(s=>({...s,
    hall:data.floors.find(f=>f.y===s.y && f.id.endsWith('-lift-hall'))?.poly}))});
  registerInteriorShapes(nav,{...data,boxes:data.boxes.map(terraceShape),cyls:data.cyls.map(terraceShape)});
}
export function registerStation(nav,data) {
  for(const f of data.floors) nav.addFloor({...f,station:true});
  registerInteriorShapes(nav,data);
  for(const p of data.portals) nav.addPortal(p);
}
function registerInteriorShapes(nav,data) {
  for(const w of data.walls) nav.addWall(w);
  for(const b of data.boxes) nav.addBox(b);
  for(const c of data.cyls) nav.addCyl(c);
  for(const z of data.zones) nav.addZone(z);
}
// A high, isolated courtyard. The same dimensions describe the drawn blocks and their surfaces.
export const lab={x:100,z:200,y:150};
export function registerLab(nav,draw=()=>{}) {
  const {x,z,y}=lab, room=rect(x-3,z+4,x+3,z+10);
  function block(cx,cz,top,w,d,h,color,angle=0) { draw({x:x+cx,y:y+top-h/2,z:z+cz,w,d,h,color,angle}); }
  function floor(id,x0,z0,x1,z1,h,gx=0) {
    nav.addFloor({id,poly:rect(x+x0,z+z0,x+x1,z+z1),plane:{x:x+x0,z:z+z0,y:y+h,gx,gz:0}});
  }
  function wall(x0,z0,x1,z1,base,top) {
    nav.addWall({a:[x+x0,z+z0],b:[x+x1,z+z1],y0:y+base,y1:y+top});
    block((x0+x1)/2,(z0+z1)/2,top,Math.abs(x1-x0)||0.12,Math.abs(z1-z0)||0.12,top-base,0x587983);
  }
  floor('lab-ground',-8,-8,34,13,0); block(13,2.5,0,42,21,0.35,0xb7ab95);
  floor('stairs',0,-2,6,2,0,0.5);
  for(let i=1;i<=12;i++) block(i*0.5-0.25,0,i/4,0.5,4,i/4,0xd1b68a);
  floor('landing',6,-3,11,3,3); block(8.5,0,3,5,6,0.28,0xc9b489);
  floor('footbridge',11,-1.5,21,1.5,3); block(16,0,3,10,3,0.24,0x8dabab);
  for(const side of [-1.5,1.5]) {
    nav.addWall({a:[x+11,z+side],b:[x+21,z+side],y0:y+3,y1:y+4});
    for(const height of [3.5,4]) block(16,side,height,10,0.08,0.08,0x587983);
    for(let i=11;i<=21;i+=2) block(i,side,4,0.08,0.08,1,0x587983);
  }
  floor('ramp',21,-1.5,30,1.5,3,-1/3);
  block(25.5,0,1.5,Math.hypot(9,3),3,0.12,0xceba97,-Math.atan(1/3));
  wall(-3,4,-1,4,0,2.8); wall(1,4,3,4,0,2.8); wall(-3,4,-3,10,0,2.8); wall(3,4,3,10,0,2.8); wall(-3,10,3,10,0,2.8);
  block(0,7,3,6,6,0.2,0xc9c3b2);
  nav.addZone({id:'lab-room',poly:room,y0:y,y1:y+2.8,indoor:true,ceil:y+2.8});
  const down={x:x-3,z:z-2,y,yaw:Math.PI/2}, up={x:x+8,z:z-2,y:y+3,yaw:Math.PI/2};
  for(const [id,from,to,zh,en] of [['up',down,up,'乘电梯到平台','Lift to platform'],['down',up,down,'乘电梯到地面','Lift to ground']]) {
    nav.addPortal({id,...from,to,r:0.95,zh,en,kind:'elevator'});
    block(from.x-x,from.z-z,from.y-y+0.018,1.7,1.7,0.02,0xcc8e44);
  }
}
