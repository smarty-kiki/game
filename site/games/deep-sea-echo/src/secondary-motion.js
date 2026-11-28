import * as T from 'three';
// Existing garment mesh: collision projection after skinning, rather than replacing its UVs with a cloth grid.
export class SecondaryMotion {
 constructor(root){this.root=root;this.base=new Map();this.time=0;this.springs=new Map();this.driverLast=new Map();this.meshes=[];this.bones={};root.traverse(o=>{if(o.isBone){this.bones[o.name]=o;if(/(arm|hand|thigh|shin|foot|hair)[LR]$/.test(o.name))this.bones[o.name.slice(0,-1)+'.'+o.name.slice(-1)]=o;}});this.last=root.position.clone();this.velocity=new T.Vector3();this.p=new T.Vector3();this.inv=new T.Matrix4();
 root.traverse(mesh=>{if(!mesh.isSkinnedMesh||mesh.name.endsWith('_InkOutline'))return;const geo=mesh.geometry,indices=geo.getAttribute('skinIndex'),weights=geo.getAttribute('skinWeight'),pos=geo.getAttribute('position'),mask=new Float32Array(pos.count*2);for(let i=0;i<pos.count;i++){for(let k=0;k<4;k++){const n=mesh.skeleton.bones[indices.getComponent(i,k)]?.name||'',w=weights.getComponent(i,k);if(n.startsWith('skirt'))mask[i*2]+=w;if(n.startsWith('hair'))mask[i*2+1]+=w;}mask[i*2]*=T.MathUtils.smoothstep(1.04-pos.getY(i),0,.2);mask[i*2+1]*=T.MathUtils.smoothstep(1.53-pos.getY(i),0,.3);}geo.setAttribute('garmentMask',new T.BufferAttribute(mask,2));const u={capsA:{value:Array.from({length:7},()=>new T.Vector4())},capsB:{value:Array.from({length:7},()=>new T.Vector4())}};const mats=Array.isArray(mesh.material)?mesh.material:[mesh.material];for(const m of mats){const before=m.onBeforeCompile;m.onBeforeCompile=shader=>{before(shader);Object.assign(shader.uniforms,u);shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nattribute vec2 garmentMask; uniform vec4 capsA[7]; uniform vec4 capsB[7];');shader.vertexShader=shader.vertexShader.replace('#include <skinning_vertex>',`#include <skinning_vertex>
float clothK=max(garmentMask.x,garmentMask.y);
vec3 clothStart=transformed;
if(clothK>0.01){for(int i=0;i<7;i++){vec3 ab=capsB[i].xyz-capsA[i].xyz;float h=clamp(dot(transformed-capsA[i].xyz,ab)/max(dot(ab,ab),0.00001),0.0,1.0);vec3 q=capsA[i].xyz+h*ab;vec3 delta=transformed-q;float len=length(delta);float radius=capsA[i].w;if(len<radius&&len>0.0001)transformed+=delta/len*min(radius-len,0.02)*clothK;}}
vec3 correction=transformed-clothStart;if(garmentMask.x>garmentMask.y)correction.y=0.;transformed=clothStart+correction*min(1.,0.035/max(length(correction),0.0001));
vec3 clothWorld=(modelMatrix*vec4(transformed,1.)).xyz;
if(clothK>.25&&clothWorld.y<.018)transformed.y+=(.018-clothWorld.y)*smoothstep(.25,.7,clothK);
`);};m.customProgramCacheKey=()=> 'anime-garment-springs-v4';m.needsUpdate=true;}this.meshes.push({mesh,u});});
 }
 restore(){for(const [bone,q] of this.base)bone.quaternion.copy(q);this.base.clear();}
 update(dt,state='idle'){
 if(dt>0){this.time+=dt;
 const delta=this.root.position.clone().sub(this.last).multiplyScalar(1/dt);this.last.copy(this.root.position);
 this.velocity.lerp(delta,1-Math.exp(-dt*8));this.root.updateMatrixWorld(true);
 const localVelocity=this.velocity.clone().applyQuaternion(this.root.quaternion.clone().invert());
 const angular={};
 for(const name of ['head','hips']){const bone=this.bones[name];if(!bone)continue;const q=bone.getWorldQuaternion(new T.Quaternion()),last=this.driverLast.get(name)||q;const d=last.clone().invert().multiply(q);if(d.w<0)d.set(-d.x,-d.y,-d.z,-d.w);angular[name]=new T.Vector3(d.x,d.y,d.z).multiplyScalar(2/dt).clampScalar(-10,10);this.driverLast.set(name,q.clone());}
 for(const [name,bone] of Object.entries(this.bones).filter(([n,b])=>n===b.name)){
  if(!/^(hair|skirt|tail)/.test(name))continue;
  this.base.set(bone,bone.quaternion.clone());
  let spring=this.springs.get(name);if(!spring){spring={angle:new T.Vector3(),velocity:new T.Vector3()};this.springs.set(name,spring);}
  const hair=name.startsWith('hair'),a=angular[hair?'head':'hips']||new T.Vector3(),limit=hair?.18:.10,scale=state.startsWith('death')?.35:state==='dodge'?.55:1;
  const target=new T.Vector3(-localVelocity.z*(hair?.035:.016)-a.x*.018, -a.y*.015, localVelocity.x*(hair?.025:.015)-a.z*.016).multiplyScalar(scale).clampScalar(-limit,limit);
  const steps=Math.max(1,Math.ceil(dt*120)),h=dt/steps,stiffness=hair?65:95,damping=hair?11:15;
  for(let i=0;i<steps;i++){spring.velocity.addScaledVector(target.clone().sub(spring.angle),stiffness*h).multiplyScalar(Math.exp(-damping*h));spring.angle.addScaledVector(spring.velocity,h).clampScalar(-limit,limit);}
  bone.quaternion.multiply(new T.Quaternion().setFromEuler(new T.Euler(spring.angle.x,spring.angle.y,spring.angle.z,'XYZ')));
 }
 }
 this.root.updateMatrixWorld(true);const pairs=[['hips','chest',.15],['chest','head',.14],['thigh.L','shin.L',.105],['thigh.R','shin.R',.105],['upper_arm.L','forearm.L',.075],['upper_arm.R','forearm.R',.075],['head','head',.15]];
 for(const {mesh,u}of this.meshes){this.inv.copy(mesh.matrixWorld).invert();for(let i=0;i<pairs.length;i++){const [a,b,r]=pairs[i];for(const [name,arr]of [[a,u.capsA.value],[b,u.capsB.value]]){const bone=this.bones[name];if(bone){bone.getWorldPosition(this.p).applyMatrix4(this.inv);if(i===6)this.p.y+=.16;arr[i].set(this.p.x,this.p.y,this.p.z,r);}}}}
 }
}
