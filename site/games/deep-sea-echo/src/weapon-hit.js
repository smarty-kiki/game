import {airborneHeight} from './combat-rules.js';
import * as T from 'three';
const nearest=(p,a,b)=>{const d=b.clone().sub(a),t=T.MathUtils.clamp(p.clone().sub(a).dot(d)/Math.max(d.lengthSq(),1e-8),0,1);return a.clone().addScaledVector(d,t).distanceTo(p);};
// Sweep the visible blade to its 1.195m tip; a 0.48m target capsule includes
// a small contact margin for cloth, lateral motion and the narrow spear blade.
// Keep spatial sweeps: targets outside the weapon path still cannot be hit.
export function weaponContact(attacker,target){const w=attacker.weapon;if(!w)return false;w.updateWorldMatrix(true,false);const a=new T.Vector3(0,0,0).applyMatrix4(w.matrixWorld),b=new T.Vector3(0,1.195,0).applyMatrix4(w.matrixWorld);const old=attacker.lastWeapon||{a,b};attacker.lastWeapon={a:a.clone(),b:b.clone()};const m=attacker.move;if(!m||m.family!=='attack'||m.hit||m.t<m.live[0]||m.t>m.live[1])return false;const steps=Math.min(16,Math.max(2,Math.ceil(old.b.distanceTo(b)/.12)));for(let i=0;i<=steps;i++){const t=i/steps,sa=old.a.clone().lerp(a,t),sb=old.b.clone().lerp(b,t);for(const h of [.45,.8,1.15,1.45]){const p=target.root.position.clone();p.y+=h+(target.fsm?airborneHeight(target):0);if(nearest(p,sa,sb)<.48){m.hit=true;return true;}}}return false;}
