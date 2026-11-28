import * as T from 'three';
// Floor clearance is corrected at the wrist: the shaft never detaches from its
// palm socket. Similar to Evensong's carried-weapon guard, bounded per pose.
export class WeaponCarry {
 constructor(root,weapon){this.root=root;this.weapon=weapon;this.hand=root.getObjectByName('handR')||root.getObjectByName('hand.R');this.base=null;}
 restore(){if(this.base){this.hand.quaternion.copy(this.base);this.base=null;}}
 update(state){if(!this.hand||!this.weapon||this.weapon.userData.loose||!(state==='dodge'||state==='heal'||state.startsWith('death')))return;this.base=this.hand.quaternion.clone();
  for(let i=0;i<3;i++){
   this.root.updateMatrixWorld(true);const q=this.weapon.getWorldQuaternion(new T.Quaternion()),p=this.weapon.getWorldPosition(new T.Vector3()),axis=new T.Vector3(0,1,0).applyQuaternion(q);
   const lo=T.MathUtils.clamp((.055-p.y)/1.16,-.98,.98),hi=T.MathUtils.clamp((p.y-.055)/.43,-.98,.98),y=T.MathUtils.clamp(axis.y,Math.min(lo,hi),Math.max(lo,hi));
   if(Math.abs(y-axis.y)<.001)break;
   const desired=new T.Vector3(axis.x,0,axis.z);if(desired.lengthSq()<.001)desired.set(0,0,1);desired.normalize().multiplyScalar(Math.sqrt(1-y*y));desired.y=y;
   const turn=new T.Quaternion().setFromUnitVectors(axis,desired),world=this.hand.getWorldQuaternion(new T.Quaternion()).premultiply(turn),parent=this.hand.parent.getWorldQuaternion(new T.Quaternion());
   this.hand.quaternion.copy(parent.invert().multiply(world));
  }this.root.updateMatrixWorld(true);
 }
}
