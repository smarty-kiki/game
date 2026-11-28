import {Box3,Matrix4,Triangle,Vector3,Quaternion,Euler,MathUtils} from '../lib/three.module.js';

const clamp=MathUtils.clamp;
// Trees overhanging a sidewalk have crossed leaf meshes outside their trunk colliders.
// Index the drawn instances again when the streamed district moves the plantings.
export function pavementCanopy(scene){
  const cells=new Map(),matrix=new Matrix4(),bounds=new Box3(),triangle=new Triangle();
  const point=new Vector3(),nearest=new Vector3();
  let batch=scene.getObjectByName('trees'),version=-1;
  const cell=(x,z)=>x+','+z;
  return (x,y,z,margin)=>{
    batch??=scene.getObjectByName('trees');
    if(!batch?.visible || !batch.isInstancedMesh)return false;
    const geometry=batch.geometry;
    if(version!==batch.instanceMatrix.version){
      cells.clear();batch.updateWorldMatrix(true,false);
      if(!geometry.boundingBox)geometry.computeBoundingBox();
      for(let i=0;i<batch.count;i++){
        batch.getMatrixAt(i,matrix);matrix.premultiply(batch.matrixWorld);
        bounds.copy(geometry.boundingBox).applyMatrix4(matrix).expandByScalar(.52);
        if(bounds.max.y<0)continue;
        for(let cx=Math.floor(bounds.min.x/12);cx<=Math.floor(bounds.max.x/12);cx++)
          for(let cz=Math.floor(bounds.min.z/12);cz<=Math.floor(bounds.max.z/12);cz++){
            const key=cell(cx,cz);if(!cells.has(key))cells.set(key,[]);cells.get(key).push(i);
          }
      }
      version=batch.instanceMatrix.version;
    }
    const nearby=cells.get(cell(Math.floor(x/12),Math.floor(z/12)));
    if(!nearby)return false;
    point.set(x,y,z);
    const vertices=geometry.attributes.position,indices=geometry.index;
    for(const i of nearby){
      batch.getMatrixAt(i,matrix);matrix.premultiply(batch.matrixWorld);
      if(bounds.copy(geometry.boundingBox).applyMatrix4(matrix).distanceToPoint(point)>=margin)continue;
      const load=(v,j)=>v.fromBufferAttribute(vertices,indices?indices.getX(j):j).applyMatrix4(matrix);
      for(let j=0;j<(indices?.count??vertices.count);j+=3){
        load(triangle.a,j);load(triangle.b,j+1);load(triangle.c,j+2);
        if(triangle.closestPointToPoint(point,nearest).distanceToSquared(point)<margin*margin)return true;
      }
    }
    return false;
  };
}
export function walkingCamera(nav,geometry,followHeight){
  const pivot=new Vector3(),axis=new Vector3(),probe=new Vector3(),lastPivot=new Vector3(Infinity,0,0);
  const fpRotation=new Quaternion(),aim=new Vector3(),euler=new Euler(0,0,0,'YXZ');
  let boom=0,mix=0,zoom=4.05,oldYaw=NaN,oldPitch=NaN,oldReach=-1,staticLimit=0;
  function reset(third){mix=third?1:0;boom=third?zoom:0;oldYaw=NaN;}
  function step(camera,p,dt,third,yaw,pitch,fpEye,fpPitch,fpFov,fov,revision){
    const previousReach=zoom*mix*mix*(3-2*mix);
    mix=clamp(mix+(third?1:-1)*dt/.4,0,1);
    const t=mix*mix*(3-2*mix);
    pivot.set(p.x,MathUtils.lerp(fpEye,p.y+followHeight,t),p.z);
    axis.set(-Math.sin(yaw)*Math.cos(pitch),Math.sin(pitch),-Math.cos(yaw)*Math.cos(pitch));
    const reach=zoom*t;
    function scan(limit,blocked,interval=.10){
      // Spacing is shorter than the probe diameter, including at thin rails.
      for(let d=0;d<limit+interval;d+=interval){
        const r=Math.min(d,limit);probe.copy(pivot).addScaledVector(axis,r);
        if(blocked(probe.x,probe.y,probe.z))return Math.max(0,r-.14);
        if(r===limit)break;
      }
      return limit;
    }
    if(!lastPivot.equals(pivot)||yaw!==oldYaw||pitch!==oldPitch||reach!==oldReach||revision!==step.revision){
      // Stacked floors select different portions of the masonry shell at
      // the top and bottom of a sphere, especially at platform parapets.
      staticLimit=scan(reach,(x,y,z)=>geometry.blocked(x,y,z,.19)
        || nav.hit(x,z,y-.018,.18,.036,false) || nav.hit(x,z,y+.075,.14,.035,false),.055);
      oldYaw=yaw;oldPitch=pitch;lastPivot.copy(pivot);oldReach=reach;step.revision=revision;
    }
    const limit=scan(staticLimit,(x,y,z)=>nav.cameraBlocked(x,y,z));
    if(third && reach>previousReach && boom>=previousReach-.001)boom=Math.min(limit,reach);
    else boom=Math.min(limit,boom+(limit-boom)*(-Math.expm1(-dt/.12)));
    if(!third)boom=Math.min(boom,reach);
    camera.position.copy(pivot).addScaledVector(axis,boom);
    aim.copy(camera.position).addScaledVector(axis,-1);camera.lookAt(aim);
    fpRotation.setFromEuler(euler.set(fpPitch,yaw+Math.PI,0,'YXZ'));
    camera.quaternion.slerp(fpRotation,1-t);
    camera.near=.06;camera.zoom=1;camera.fov=MathUtils.lerp(fpFov,fov,t);camera.updateProjectionMatrix();
    return MathUtils.smoothstep(boom,.49,1.05)*t;
  }
  return {reset,step,zoomBy(delta){zoom=clamp(zoom+delta,2.0,6.0);},get mix(){return mix;},get boom(){return boom;}};
}
// The moulded seats face the aisle. Keep the lens inside the moving car.
export function seatCamera(car,group,camera,view,offset,profile){
  const side=view?1:-1,seatX=view?1.72:.68;
  car.updateWorldMatrix(true,false);
  const baseY=-.26-profile.seatOffset;
  const local=new Vector3(seatX,baseY,side*.95);
  group.position.copy(car.localToWorld(local));group.rotation.set(0,car.rotation.y+(side>0?Math.PI:0),0);
  const pivot=new Vector3(seatX,baseY+profile.followHeight*.8,side*.90),angle=(side>0?Math.PI:0)+offset[0]+(side>0?-.48:1.64);
  const dir=new Vector3(Math.sin(angle),clamp(.25+offset[1]*.7,-.55,.7),Math.cos(angle)).normalize();
  let length=1.72;
  for(const [component,lo,hi] of [['x',-2.50,2.50],['y',-.54,1.50],['z',-.99,.99]]){
    const d=dir[component];if(Math.abs(d)>.0001)length=Math.min(length,((d>0?hi:lo)-pivot[component])/d);
  }
  camera.position.copy(car.localToWorld(pivot.clone().addScaledVector(dir,length)));
  camera.lookAt(car.localToWorld(pivot));camera.near=.055;camera.updateProjectionMatrix();
  return MathUtils.smoothstep(length,.29,.72);
}
