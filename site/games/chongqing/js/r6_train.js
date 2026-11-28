import * as THREE from '../lib/three.module.js';
import * as T from './terrain.js?v=540a81c8f0';

// The background loader owns the texture and can sharpen it in place.
// Its WebP rows are flipped for scenery maps. Undo that in UV space for glTF.
export function finishMaterials(model, atlas, indoor, exposure, cabinLight) {
  const configured = new Set();
  if (atlas) {
    atlas.repeat.y = -1;
    atlas.offset.y = 1;
  }
  model.traverse(mesh => {
    if (!mesh.isMesh) return;
    const m = mesh.material;
    if (configured.has(m)) return;
    configured.add(m);
    if (m.name === 'print') m.map = atlas;
    if (m.name === 'windscreen') {
      m.envMapIntensity = .24;
      m.side = THREE.FrontSide;
    }
    if (m.name === 'glass') {
      m.depthWrite = false;
      m.forceSinglePass = true;
      m.envMapIntensity = .75;
    }
    // Keep the authored vertex colours in the light emitted by diffusers and
    // printed signs. A uniform white emissive would wash out the lettering.
    const gain = m.name === 'lamp' ? .62 : m.name === 'print' ? .38 : indoor ? .23 : .24;
    m.onBeforeCompile = shader => {
      if (m.name === 'finish') {
        shader.vertexShader = 'varying vec2 surfaceFinish;\n' + shader.vertexShader.replace('#include <begin_vertex>',
          '#include <begin_vertex>\n surfaceFinish = uv;');
        shader.fragmentShader = 'varying vec2 surfaceFinish;\n' + shader.fragmentShader
          .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n roughnessFactor = surfaceFinish.x;')
          .replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\n metalnessFactor = surfaceFinish.y;');
      }
      if (exposure && m.name !== 'lamp' && m.name !== 'print') {
        // The city already eases the eye exposure towards the platform lights.
        // Preserve that transition where a car passes through the facade.
        shader.uniforms.r6StationLight = exposure;
        shader.vertexShader = 'varying float trackX;\n' + shader.vertexShader.replace('#include <project_vertex>',
          `#include <project_vertex>
          vec4 trackPoint=vec4(transformed,1.);
          #ifdef USE_INSTANCING
            trackPoint=instanceMatrix*trackPoint;
          #endif
          trackX=(modelMatrix*trackPoint).x;`);
        shader.fragmentShader = 'varying float trackX; uniform float r6StationLight;\n' +
          shader.fragmentShader.replace('#include <opaque_fragment>',
            `float depthInStation=min(${T.LZ.x1.toFixed(1)}-trackX,trackX-(${T.LZ.x0.toFixed(1)}));
            outgoingLight=mix(outgoingLight,outgoingLight*(.28+.72*r6StationLight)+.045*diffuseColor.rgb,smoothstep(0.,8.,depthInStation));
            #include <opaque_fragment>`);
      }
      if (m.name === 'windscreen') {
        // The external laminated face writes solid depth so saloon windows
        // cannot sort through the nose. Its back is open to the driver's view.
        shader.vertexShader = 'varying vec3 cabSurface;\n' + shader.vertexShader.replace('#include <begin_vertex>',
          '#include <begin_vertex>\n cabSurface = position;');
        shader.fragmentShader = 'varying vec3 cabSurface;\n' + shader.fragmentShader
          .replace('#include <color_fragment>', `#include <color_fragment>
            vec2 k=abs(vec2(abs(cabSurface.z)-.565,cabSurface.y-.80))-vec2(.435,.496);
            float edge=length(max(k,0.))+min(max(k.x,k.y),0.)-.068;
            float pane=(1.-smoothstep(-.005,.005,edge))*smoothstep(6.65,6.8,cabSurface.x);
            diffuseColor.rgb*=mix(.60,1.74,pane);`)
          .replace('#include <roughnessmap_fragment>',
            '#include <roughnessmap_fragment>\n roughnessFactor=mix(.45,.28,pane);');
      }
      if (cabinLight && (m.name === 'finish' || m.name === 'lamp')) {
        shader.uniforms.saloonLight = cabinLight;
        shader.vertexShader = 'varying float cabinFill;\n' + shader.vertexShader.replace('#include <begin_vertex>',
          `#include <begin_vertex>
          float insideWall=1.-smoothstep(1.27,1.33,abs(position.z));
          float aboveFloor=smoothstep(-.76,-.70,position.y);
          cabinFill=insideWall*aboveFloor*(1.-smoothstep(1.71,1.78,position.y))*
                    (1.-smoothstep(6.96,7.10,abs(position.x)));`);
        shader.fragmentShader = 'varying float cabinFill; uniform float saloonLight;\n' +
          shader.fragmentShader.replace('#include <opaque_fragment>',
            `outgoingLight += diffuseColor.rgb * cabinFill * saloonLight * ${m.name === 'lamp' ? '.10' : '.078'};
             #include <opaque_fragment>`);
      }
      if (m.name === 'tread') {
        shader.vertexShader = 'varying float stepX;\n' + shader.vertexShader.replace('#include <begin_vertex>',
          '#include <begin_vertex>\n stepX = (modelMatrix * vec4(position, 1.)).x;');
        shader.fragmentShader = 'varying float stepX;\n' + shader.fragmentShader.replace('#include <color_fragment>',
          '#include <color_fragment>\n float u=stepX*94.; float ridges=cos(6.28318*u)*exp(-4.*fwidth(u)); diffuseColor.rgb*=.86+.28*ridges;');
      }
      shader.fragmentShader = shader.fragmentShader.replace('#include <emissivemap_fragment>',
        '#include <emissivemap_fragment>\n totalEmissiveRadiance += diffuseColor.rgb * ' + gain.toFixed(2) + ';');
    };
    m.customProgramCacheKey = () => 'r6a-' + m.name + gain + !!exposure + !!cabinLight;
    m.needsUpdate = true;
  });
}

// Between the two straight walls of Exit 2, the sightline to the track first
// passes through the opening beside the security gate.
export function insidePassage(p) {
  return p.x > -38.9 && p.x < -32.5 && p.z > 45.6 && p.z < 53 && p.y > 31.85 && p.y < 34.85;
}

function guideway(scene, model) {
  for (const name of ['beamJoint', 'bearing']) {
    const parts = [];
    model.getObjectByName(name).traverse(mesh => { if (mesh.isMesh) parts.push(mesh); });
    const matrices = [];
    for (let x = T.TRACK_X0 + 14; x < T.TRACK_X1; x += 26) {
      if (name === 'bearing') {
        const road = T.nearRoad(x,T.trackZ(x));
        if (x > T.LZ.x0 - 6 && x < T.LZ.x1 + 6 || road && road.d < road.s.hw + 3.5 || T.rampMinY(x,T.trackZ(x),3) !== null) continue;
      }
      const yaw = T.trackYaw(x);
      for (const offset of [-T.TRACK_HALF,T.TRACK_HALF]) {
        const mat = new THREE.Matrix4().makeRotationY(-yaw);
        mat.setPosition(x - Math.sin(yaw)*offset,T.BEAM_TOP,T.trackZ(x) + Math.cos(yaw)*offset);
        matrices.push(mat);
      }
    }
    for (const part of parts) {
      const batch = new THREE.InstancedMesh(part.geometry,part.material,matrices.length);
      batch.name = 'r6a-' + name;
      matrices.forEach((matrix,i) => batch.setMatrixAt(i,matrix.clone().multiply(part.matrixWorld)));
      batch.computeBoundingSphere();
      scene.add(batch);
    }
  }
}

export function installTrains(scene, trains, props, camera, exposure, windowGlow) {
  const model = props.A2.r6a_train;
  const cabinLight = {value: 0};
  finishMaterials(model, props.A2.r6a_letters, false, exposure, cabinLight);
  model.updateMatrixWorld(true);
  guideway(scene, model);
  function markers(level) {
    const head = model.getObjectByName('markers' + level);
    const tail = head.clone();
    tail.traverse(mesh => {
      if (mesh.isMesh && mesh.material.name === 'lamp') {
        mesh.material = mesh.material.clone();
        mesh.material.color.setHex(0xdc342a);
        mesh.material.emissive.setHex(0xb21910);
      }
    });
    return {head, tail};
  }
  const closeLights = markers('Near'), distantLights = markers('Far');
  const rows = [];
  for (const train of trains) {
    train.cars.forEach((car, i) => {
      const first = i === 0, last = i === train.cars.length - 1;
      const kind = first || last ? 'cab' : 'trailer';
      const close = model.getObjectByName(kind + 'Near').clone();
      const distant = model.getObjectByName(kind + 'Far').clone();
      if (kind === 'cab') {
        const end = last === (train.dir > 0) ? 'head' : 'tail';
        // A one-material cab can itself be a mesh. Attach lights at the
        // authored car origin (positions are packed as floating point).
        close.add(closeLights[end].clone());
        distant.add(distantLights[end].clone());
      }
      if (first) close.rotation.y = distant.rotation.y = Math.PI;
      for (const shell of [close, distant]) shell.traverse(part => {
        part.updateMatrix();
        part.matrixAutoUpdate = false;
      });
      car.clear();
      car.add(close, distant);
      rows.push({car, close, distant});
    });
  }
  const low = window.__boot?.low || new URLSearchParams(location.search).get('q') === 'low';
  const radius = low ? 24 : 32;
  return () => {
    // From the enclosed far end of Exit 2, only a distant slice of a car
    // is visible through two doorways. Keep the exterior silhouette there.
    cabinLight.value = Math.min(1,(windowGlow?.opacity || 0) * 6.5);
    const p = camera.position;
    const lateral = Math.abs(p.z - T.trackZ(p.x));
    const overRail = Math.abs(lateral - T.TRACK_HALF) < 1.55 && Math.abs(p.y - (T.BEAM_TOP + 1.67)) < 1;
    const range = insidePassage(p) ? 15 : overRail ? 19 : radius;
    for (const {car,close,distant} of rows) {
      const limit = range + (close.visible ? 3 : 0);
      close.visible = car.position.distanceToSquared(camera.position) < limit * limit;
      distant.visible = !close.visible;
    }
  };
}
