// Metres in world coordinates. The host supplies terrain height and water/bounds.
export const BODY = { radius: 0.3, height: 1.7 };
const cell = v => Math.floor(v / 8);
const empty = [];
function grid() {
  const cells = new Map();
  return {
    add(item, poly, margin = 0.6) {
      const xs = poly.map(p => p[0]), zs = poly.map(p => p[1]);
      for (let i = cell(Math.min(...xs) - margin); i <= cell(Math.max(...xs) + margin); i++)
        for (let j = cell(Math.min(...zs) - margin); j <= cell(Math.max(...zs) + margin); j++) {
          const k = i + ',' + j;
          if (!cells.has(k)) cells.set(k, []);
          cells.get(k).push(item);
        }
    },
    at(x,z) { return cells.get(cell(x) + ',' + cell(z)) || empty; },
  };
}
function nearest(x,z,a,b) {
  const dx = b[0]-a[0], dz = b[1]-a[1];
  const t = Math.max(0, Math.min(1, ((x-a[0])*dx+(z-a[1])*dz)/(dx*dx+dz*dz || 1)));
  return [x-a[0]-t*dx,z-a[1]-t*dz];
}
export function inside(x,z,poly) {
  let hit = false;
  for (let i=0,j=poly.length-1;i<poly.length;j=i++) {
    const [ax,az] = poly[j], [bx,bz] = poly[i];
    if ((az>z)!==(bz>z) && x < ax+(bx-ax)*(z-az)/(bz-az)) hit=!hit;
    if (Math.abs((x-ax)*(bz-az)-(z-az)*(bx-ax)) < 1e-8 && (x-ax)*(x-bx)+(z-az)*(z-bz)<=1e-9) return true;
  }
  return hit;
}
export function corners({x,z,hw,hd,yaw=0}) {
  const s=Math.sin(yaw), c=Math.cos(yaw);
  return [[-hw,-hd],[hw,-hd],[hw,hd],[-hw,hd]].map(([u,v])=>[x+c*u+s*v,z-s*u+c*v]);
}
function contact(o,x,z,r) {
  let dx,dz,depth;
  if (o.r !== undefined) {
    dx=x-o.x; dz=z-o.z; depth=r+o.r-Math.hypot(dx,dz);
  } else {
    const poly=o.poly || [o.a,o.b];
    let best=Infinity;
    for(let i=0;i<(o.poly ? poly.length : 1);i++) {
      const [u,v]=nearest(x,z,poly[i],poly[(i+1)%poly.length]), d=u*u+v*v;
      if(d<best) { best=d; dx=u; dz=v; }
    }
    const within=o.poly && inside(x,z,poly);
    depth=r+(within ? 1 : -1)*Math.sqrt(best);
    if(within) { dx=-dx; dz=-dz; }
  }
  if(depth<=1e-7) return null;
  const d=Math.hypot(dx,dz);
  return { nx:d ? dx/d : 1, nz:d ? dz/d : 0, depth };
}
export function createNav({surfH=()=>-Infinity, height=BODY.height, headClear, bounds=[-600,600,-340,535], waterY=-Infinity}={}) {
  const floors=grid(), solids=grid(), zones=[], floorZones=new Map(), portals=[], elevators=[];
  let external=grid(), moving=[];
  const floorY=(f,x,z)=> f.plane ? f.plane.y+(x-f.plane.x)*f.plane.gx+(z-f.plane.z)*f.plane.gz : f.y;
  // Streamed floors replace terrain and their own shell within the walkable volume.
  function interiorFloor(x,z,yRef) {
    let best=null,height=-Infinity;
    for(const f of floors.at(x,z)) {
      if(!(f.station || f.hyd) || !inside(x,z,f.poly)) continue;
      const h=floorY(f,x,z);
      if(h<=yRef+.500001 && h>yRef-4 && h>height) { best=f; height=h; }
    }
    return best;
  }
  function ground(x,z,yRef) {
    const raw=surfH(x,z,yRef);
    const interior=interiorFloor(x,z,yRef);
    if(interior) return {y:floorY(interior,x,z),id:interior.id,raw};
    let y=raw<=yRef+0.500001 ? raw : -Infinity, id=Number.isFinite(y) ? 'terrain' : null;
    for(const f of floors.at(x,z)) {
      const h=floorY(f,x,z);
      if(h>=y && h<=yRef+0.500001 && inside(x,z,f.poly)) { y=h; id=f.id; }
    }
    return {y,id,raw};
  }
  function index(g,o) {
    g.add(o,o.poly || (o.a ? [o.a,o.b] : [[o.x-o.r,o.z-o.r],[o.x+o.r,o.z+o.r]]));
  }
  function hit(x,z,y,r=BODY.radius,h=height,includeMoving=true) {
    let interior;
    for(const list of [solids.at(x,z),external.at(x,z),includeMoving?moving:[]]) for(const o of list) {
      if(y+h<=o.y0+1e-5 || y>=o.y1-1e-5) continue;
      if(o.thinOnLowDensity && globalThis.window?.__adapt?.density<1)continue;
      if(o.stationShell || o.hydShell) {
        if(interior===undefined) interior=interiorFloor(x,z,y);
        if((o.stationShell && interior?.station) || (o.hydShell && interior?.hyd)) continue;
      }
      // Rounded feet and crown. Only shrink the horizontal section when the
      // obstacle's whole height lies inside an end cap.
      const cap=Math.min(r,h/2);
      const gap=Math.max(0, y+cap-o.y1, o.y0-(y+h-cap));
      const radius=r-cap+Math.sqrt(Math.max(0,cap*cap-gap*gap));
      const c=contact(o,x,z,radius); if(c) return c;
    }
    return null;
  }
  const dry=g=>Number.isFinite(g.y) && (g.id!=='terrain' || g.y>waterY);
  const inBounds=(x,z)=>x>=bounds[0]+0.3 && x<=bounds[1]-0.3 && z>=bounds[2]+0.3 && z<=bounds[3]-0.3;
  function tooSteep(x,z,y) {
    const d=0.12, gx=surfH(x+d,z,y)-surfH(x-d,z,y), gz=surfH(x,z+d,y)-surfH(x,z-d,y);
    return Math.hypot(gx,gz)>2*d*Math.tan(50*Math.PI/180);
  }
  function headFits(x,z,y,floor){
    if(!headClear)return true;
    if(!headClear(x,y,z,floor))return false;
    const interior=interiorFloor(x,z,y);
    return !floors.at(x,z).some(f=>{
      if(interior && !f.hyd && !f.station)return false;
      const above=floorY(f,x,z)-y;
      return above>.500001 && above<height && inside(x,z,f.poly);
    });
  }
  function stand(x,z,ref) {
    const g=ground(x,z,ref);
    return inBounds(x,z) && dry(g) && (g.id!=='terrain' || !tooSteep(x,z,g.y)) && !hit(x,z,g.y) && headFits(x,z,g.y,g.id) ? g : null;
  }
  function reset(p) {
    if(!p.safe) throw new Error('A walker needs a valid spawn before moving');
    Object.assign(p,p.safe,{vy:0,fall:0,grounded:true,rescues:(p.rescues||0)+1});
  }
  function move(p,dx,dz,dt) {
    if(![p.x,p.y,p.z,dx,dz,dt].every(Number.isFinite)) { reset(p); return p; }
    const curr=ground(p.x,p.z,p.y);
    const lostFloor=p.grounded && p.safe && p.safe.y-p.y>1 && ground(p.x,p.z,p.safe.y).y>p.y+1;
    if(lostFloor || (!curr.id && curr.raw>p.y+1) || (p.fall||0)>=3) { reset(p); return p; }
    if(!p.safe && stand(p.x,p.z,p.y)) p.safe={x:p.x,z:p.z,y:curr.y};
    const steps=Math.max(1,Math.ceil(Math.hypot(dx,dz)/0.14),Math.ceil(dt/0.05));
    const t=dt/steps;
    for(let i=0;i<steps;i++) {
      let x=p.x+dx/steps, z=p.z+dz/steps;
      let g;
      // Project the capsule out along the contact normal. Recheck adjoining walls at corners.
      for(let k=0;k<5;k++) {
        g=ground(x,z,p.y);
        const c=hit(x,z,Math.max(p.y,g.y)); if(!c) break;
        x+=c.nx*(c.depth+0.00001); z+=c.nz*(c.depth+0.00001);
      }
      function accessible(x,z,g) {
        if(!inBounds(x,z) || !dry(g) || (g.id==='terrain' && g.raw>p.y+0.5) || hit(x,z,Math.max(p.y,g.y))) return false;
        if(g.id==='terrain' && g.y-p.y>1e-5 &&
          (g.y-p.y>Math.hypot(x-p.x,z-p.z)*1.191754+1e-5 || tooSteep(x,z,g.y))) return false;
        if(!headFits(x,z,Math.max(p.y,g.y),g.id))return false;
        for(const f of floors.at(x,z)) {
          const h=floorY(f,x,z);
          if(!f.station && !f.hyd && interiorFloor(x,z,p.y)) continue;
          if(h>p.y+0.500001 && h<p.y+height && inside(x,z,f.poly) && !inside(p.x,p.z,f.poly)) return false;
        }
        return true;
      }
      g=ground(x,z,p.y);
      if(!accessible(x,z,g)) {
        const gx=ground(x,p.z,p.y), gz=ground(p.x,z,p.y);
        if(accessible(x,p.z,gx)) { z=p.z; g=gx; }
        else if(accessible(p.x,z,gz)) { x=p.x; g=gz; }
        else { x=p.x; z=p.z; g=ground(x,z,p.y); }
      }
      const followSlope=p.grounded && p.y-g.y<=Math.hypot(x-p.x,z-p.z)*1.2+0.005;
      p.x=x; p.z=z;
      p.vy=(p.vy||0)-20*t;
      const next=p.y+p.vy*t;
      p.grounded=followSlope || next<=g.y+1e-5;
      if(p.grounded) {
        p.y=g.y; p.vy=0; p.fall=0;
        if(dry(g) && !hit(x,z,g.y) && (g.id!=='terrain' || !tooSteep(x,z,g.y))) p.safe={x,z,y:g.y};
      } else { p.y=next; p.fall=(p.fall||0)+t; }
      if(p.fall>=3 || (g.id==='terrain' && p.y<=waterY) || !Number.isFinite(p.y)) { reset(p); break; }
    }
    return p;
  }
  return {
    addFloor(f) { floors.add(f,f.poly); }, addWall(o) { index(solids,o); },
    addBox(o) { index(solids,{...o,poly:corners(o)}); }, addCyl(o) { index(solids,o); },
    addPortal(o) { portals.push(o); }, addZone(o) { zones.push(o); floorZones.set(o.id,o); },
    zone(p) {
      const f=interiorFloor(p.x,p.z,p.y);
      if(f?.hyd) return floorZones.get(f.id);
      return zones.find(o=>p.y>=o.y0-0.015 && p.y<o.y1 && inside(p.x,p.z,o.poly)); },
    addElevator(e) { elevators.push(e); },
    elevator(p) {
      for(const lift of elevators) {
        const current=lift.stops.find(s=>Math.abs(s.y-p.y)<.7 && (Math.hypot(s.x-p.x,s.z-p.z)<=lift.r || s.hall && inside(p.x,p.z,s.hall)));
        if(current) return {lift,current};
      }
    },
    portal(p) { return portals.find(o=>Math.abs(p.y-o.y)<0.7 && Math.hypot(p.x-o.x,p.z-o.z)<=o.r); },
    setStatics(list) { external=grid(); for(const o of list) index(external,o); },
    setMoving(list) { moving=list; }, ground, move, stand, hit, inBounds,
    cameraBlocked(x,y,z) {
      if(hit(x,z,y-0.08,0.13,0.16)) return true;
      const interior=interiorFloor(x,z,y);
      if(!interior && surfH(x,z,y)>y-0.12) return true;
      return floors.at(x,z).some(f=>(f.station || f.hyd || !interior) && Math.abs(floorY(f,x,z)-y)<0.22 && inside(x,z,f.poly));
    }
  };
}
