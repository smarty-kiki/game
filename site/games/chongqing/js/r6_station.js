import * as THREE from '../lib/three.module.js';
import {finishMaterials, insidePassage} from './r6_train.js?v=540a81c8f0';

export function installFittings(scene, navigation, props, walk) {
  const model = props.A2.r6a_station;
  finishMaterials(model, props.A2.r6a_letters, true);
  const root = new THREE.Group();
  root.name = 'r6a-station';
  const boxes = [];
  // Each authored node covers one platform section or one room. Recentre
  // its LOD pivot only; the metre-space mesh and collision data stay aligned.
  for (const room of [...model.children]) {
    for (const [x,y,z,w,h,d,yaw] of room.userData.boxes || []) {
      boxes.push({x,z,hw:w/2,hd:d/2,y0:y,y1:y+h,yaw});
    }
    const bounds = new THREE.Box3().setFromObject(room);
    const lod = new THREE.LOD();
    bounds.getCenter(lod.position);
    const distance = bounds.getSize(new THREE.Vector3()).length() / 2 + 27;
    room.position.sub(lod.position);
    lod.addLevel(room,0);
    lod.addLevel(new THREE.Group(),distance,.08);
    room.traverse(part => { part.updateMatrix(); part.matrixAutoUpdate = false; });
    // Reject whole rooms hidden by the corridor floor or its solid sidewalls.
    // Test the far side of the bounds to leave a generous cone at the opening.
    if (bounds.min.z > 55) lod.update = function(camera) {
      THREE.LOD.prototype.update.call(this,camera);
      const p = camera.position;
      if (!room.visible || !insidePassage(p)) return;
      const t = (55 - p.z) / (bounds.max.z - p.z);
      if (bounds.max.y < 31.75 || p.x+(bounds.max.x-p.x)*t < -39.5 || p.x+(bounds.min.x-p.x)*t > -32) room.visible = false;
    };
    root.add(lod);
  }
  // Both possible loading orders use registerStation's addBox convention.
  walk?.installStation();
  for (const box of boxes) walk?.nav.addBox(box);
  navigation.boxes.push(...boxes);
  scene.add(root);
}
