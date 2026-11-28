// Distances in metres and times in seconds. Navigation remains authoritative for displacement.
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
export const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
export const damp=(dt,tau)=>-Math.expm1(-dt/tau);
const smooth=t=>t*t*(3-2*t);
export function locomotion(defaultFirstPerson=false) {
  let speed,from,goal,elapsed,duration,heading,yawRate,reverseSpeed,full;
  function reset(yaw) {
    speed=from=goal=elapsed=duration=yawRate=reverseSpeed=full=0;
    heading=yaw;
  }
  reset(0);
  return {reset, advance(dt,keys,pad,orbit,yaw,indoor,blocked,firstPerson=defaultFirstPerson) {
    const forward=Number(!!(keys.KeyW||keys.ArrowUp))-Number(!!(keys.KeyS||keys.ArrowDown))+pad.y;
    const right=Number(!!(keys.KeyD||keys.ArrowRight))-Number(!!(keys.KeyA||keys.ArrowLeft))+pad.x;
    const amount=Math.hypot(pad.x,pad.y),moving=!blocked && Math.hypot(forward,right)>.06;
    full=moving && amount>=.98 ? full+dt : 0;
    const walk=keys.AltLeft||keys.AltRight||(amount>0 && amount<=.5);
    const sprint=keys.ShiftLeft||keys.ShiftRight||pad.run||full>=.6-1e-8;
    const backwards=firstPerson && forward<0;
    const target=moving ? backwards ? (walk ? 1.5 : 2.2) : sprint ? (indoor?4.2:5.8) : walk ? 1.5 : 3.4 : 0;
    const wanted=moving?orbit-Math.atan2(right,forward):heading;
    const error=wrap(wanted-yaw);
    if(!moving || Math.abs(error)<Math.PI/2)reverseSpeed=0;
    if(!firstPerson && !reverseSpeed && speed>3 && Math.abs(error)>5*Math.PI/6)reverseSpeed=speed;
    const braking=reverseSpeed && speed>reverseSpeed*.4+.015;
    const turning=reverseSpeed && Math.abs(error)>.35;
    const next=turning ? Math.min(target,reverseSpeed*.4) : target;
    if(next!==goal){
      from=speed;goal=next;elapsed=0;
      // Smoothstep reaches 90% at 80.42% of the interval.
      duration=(!goal || braking) ? .22 : goal<from ? .35 : .30/.8042;
    }
    elapsed+=dt;
    speed=duration ? from+(goal-from)*smooth(clamp(elapsed/duration,0,1)) : goal;
    if(firstPerson) {
      if(moving) heading=wanted;
      const v=backwards ? Math.min(speed,2.2) : speed;
      return {dx:Math.sin(heading)*v*dt,dz:Math.cos(heading)*v*dt,yaw:orbit,rate:0,target};
    }
    const limit=600*Math.PI/180;
    const rate=moving && !braking ? clamp(error*12,-limit,limit) : 0;
    yawRate+=(rate-yawRate)*damp(dt,.047);
    const rotation=Math.sign(yawRate)===Math.sign(error) ? Math.sign(error)*Math.min(Math.abs(error),Math.abs(yawRate*dt)) : 0;
    if(moving && !braking) heading=turning ? yaw+rotation : wanted;
    return {dx:Math.sin(heading)*speed*dt,dz:Math.cos(heading)*speed*dt,
      yaw:yaw+rotation,rate:rotation/dt,forward,right,target};
  }};
}
