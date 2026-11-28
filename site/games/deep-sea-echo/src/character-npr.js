import * as T from 'three';
// Character-only toon pipeline. Environment materials keep their PBR response; characters keep their painted
// colours, but now answer the hall: the key comes from the real sun, a figure outside the beam sinks into cool
// shadow with a rim of backlight, a blow flashes the body, and death eats it from the limbs toward the heart.
export const nprShared = { nprKey: { value: new T.Vector3(0, 0.53, -0.85) }, nprSun: { value: new T.Color(0.8, 0.95, 1) }, nprAmbient: { value: 0.8 } };

const _v = new T.Vector3();
export function applyCharacterNPR(root, accent = 0x8bc9ee) {
  const gradient = new T.DataTexture(new Uint8Array([110, 110, 110, 255, 180, 180, 180, 255, 255, 255, 255, 255]), 3, 1);
  gradient.minFilter = gradient.magFilter = T.NearestFilter; gradient.needsUpdate = true;
  const look = { nprLit: { value: 1 }, nprFlash: { value: 0 }, nprGone: { value: 0 }, nprEdge: { value: new T.Color(accent).multiplyScalar(5) }, animeRim: { value: new T.Color(accent) }, ...nprShared };
  const bodies = []; root.traverse((o) => { if (o.isSkinnedMesh) bodies.push(o); });
  look.bodies = bodies;
  for (const mesh of bodies) {
    // how late each vertex goes when the body dissolves: 0 at the fingertips and hem, 1 at the heart
    const pos = mesh.geometry.attributes.position, field = new Float32Array(pos.count);
    let far = 0;
    for (let i = 0; i < pos.count; i++) { _v.fromBufferAttribute(pos, i); const d = Math.hypot(_v.x, (_v.y - 1.12) * 0.8, _v.z); field[i] = d; if (d > far) far = d; }
    for (let i = 0; i < pos.count; i++) { _v.fromBufferAttribute(pos, i); field[i] = 1 - field[i] / far + 0.07 * Math.sin(_v.x * 23 + _v.y * 17) * Math.cos(_v.z * 19 - _v.y * 11); }
    mesh.geometry.setAttribute('aDissolve', new T.BufferAttribute(field, 1));
    const originals = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
    const materials = originals.map((src) => {
      const m = new T.MeshToonMaterial({ map: src.map, color: 0xffffff, gradientMap: gradient, side: T.DoubleSide, alphaTest: src.alphaTest, transparent: src.transparent, opacity: src.opacity });
      m.name = 'NPR · ' + src.name;
      m.onBeforeCompile = (shader) => {
        Object.assign(shader.uniforms, look); delete shader.uniforms.bodies;
        shader.vertexShader = shader.vertexShader.replace('#include <common>', '#include <common>\nattribute float aDissolve;varying float vDissolve;varying vec3 vRest;')
          .replace('#include <begin_vertex>', '#include <begin_vertex>\nvDissolve=aDissolve;vRest=position;');
        shader.fragmentShader = shader.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 animeRim;uniform vec3 nprKey;uniform vec3 nprSun;uniform vec3 nprEdge;uniform float nprAmbient;uniform float nprLit;uniform float nprFlash;uniform float nprGone;varying float vDissolve;varying vec3 vRest;\nfloat nprHash(vec3 p){p=fract(p*0.3183099+0.1);p*=17.0;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}');
        shader.fragmentShader = shader.fragmentShader.replace('#include <clipping_planes_fragment>', `#include <clipping_planes_fragment>
float goneAt=nprGone*1.25-0.12;
float goneD=vDissolve+0.06*nprHash(floor(vRest*70.0))-goneAt;
if(nprGone>0.001&&goneD<0.0)discard;`);
        shader.fragmentShader = shader.fragmentShader.replace('#include <opaque_fragment>', `
vec3 keyDirection=normalize((viewMatrix*vec4(nprKey,0.)).xyz);
vec3 viewDir=normalize(vViewPosition);
float nl=dot(normal,keyDirection);
float litBand=smoothstep(-0.06,0.06,nl)*mix(0.3,1.0,nprLit);
float highlightBand=smoothstep(.68,.76,nl)*nprLit;
vec3 shadowTint=vec3(.60,.63,.78)*nprAmbient;
vec3 lightTint=mix(vec3(1.02,1.01,1.0),vec3(0.85)+nprSun*0.07,0.5);
vec3 painted=diffuseColor.rgb;
float skinMask=smoothstep(.015,.08,painted.r-painted.b)*smoothstep(.22,.48,painted.r);
shadowTint=mix(shadowTint,vec3(.83,.69,.69)*nprAmbient,skinMask*.65);
vec3 ramp=mix(shadowTint,lightTint,litBand)+highlightBand*.05;
float ndv=max(0.,dot(normal,viewDir));
float rim=pow(1.-ndv,4.);
float back=pow(1.-ndv,2.6)*smoothstep(-0.25,0.55,nl)*nprLit;
float ink=1.-smoothstep(.025,.12,abs(dot(normal,viewDir)));
outgoingLight=painted*ramp*1.2+animeRim*rim*.14+nprSun*back*.22+totalEmissiveRadiance;
outgoingLight=mix(outgoingLight,outgoingLight*vec3(.55,.50,.65),ink*.45);
outgoingLight+=vec3(1.5,1.45,1.35)*nprFlash*(0.35+0.65*rim);
if(nprGone>0.001){float lip=1.0-smoothstep(0.0,0.07,goneD);outgoingLight=mix(outgoingLight*(1.0+nprGone*0.8),nprEdge,lip)+nprEdge*0.05*nprGone;}
#include <opaque_fragment>`);
      };
      m.customProgramCacheKey = () => 'character-anime-v3'; return m;
    });
    mesh.material = Array.isArray(mesh.material) ? materials : materials[0];
  }
  return look;
}
