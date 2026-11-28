import * as T from 'three';

// A ribbon drawn by a weapon's head: a bright line where the tip went, a thin wash behind it.
const MAX = 26, LIFE = 0.2;
const _tip = new T.Vector3(), _base = new T.Vector3();

export class Trail {
  constructor(scene, color) {
    this.samples = []; this.time = 0; this.want = false;
    const geo = this.geometry = new T.BufferGeometry();
    this.pos = new T.BufferAttribute(new Float32Array(MAX * 2 * 3), 3); this.pos.setUsage(T.DynamicDrawUsage);
    this.info = new T.BufferAttribute(new Float32Array(MAX * 2 * 2), 2); this.info.setUsage(T.DynamicDrawUsage);
    geo.setAttribute('position', this.pos); geo.setAttribute('aI', this.info);
    const idx = [];
    for (let i = 0; i < MAX - 1; i++) { const a = i * 2; idx.push(a, a + 1, a + 3, a, a + 3, a + 2); }
    geo.setIndex(idx); geo.setDrawRange(0, 0);
    this.material = new T.ShaderMaterial({
      uniforms: { uColor: { value: new T.Color(color) } },
      vertexShader: 'attribute vec2 aI;varying vec2 vI;void main(){vI=aI;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}',
      fragmentShader: 'uniform vec3 uColor;varying vec2 vI;void main(){float a=1.-vI.x;float edge=smoothstep(.72,1.,vI.y);float body=vI.y*vI.y*.3;gl_FragColor=vec4(uColor*(edge*3.2+body)*a*a*smoothstep(0.,.08,vI.x+.04),1.);}',
      transparent: true, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide, toneMapped: false,
    });
    this.mesh = new T.Mesh(geo, this.material); this.mesh.frustumCulled = false; this.mesh.renderOrder = 11; this.mesh.visible = false;
    scene.add(this.mesh);
  }
  update(dt, weapon) {
    this.time += dt;
    const s = this.samples;
    while (s.length && this.time - s[0].t > LIFE) s.shift();
    if (this.want && weapon && dt > 0) {
      weapon.updateWorldMatrix(true, false);
      _tip.set(0, 1.08, 0).applyMatrix4(weapon.matrixWorld); _base.set(0, 0.5, 0).applyMatrix4(weapon.matrixWorld);
      const last = s[s.length - 1];
      if (last && last.tip.distanceTo(_tip) > 2.5) s.length = 0;
      s.push({ tip: _tip.clone(), base: _base.clone(), t: this.time });
      if (s.length > MAX) s.shift();
    }
    if (s.length < 2) { this.mesh.visible = false; return; }
    const P = this.pos.array, I = this.info.array;
    for (let i = 0; i < s.length; i++) {
      const q = s[i], age = (this.time - q.t) / LIFE, o = i * 6, k = i * 4;
      P[o] = q.base.x; P[o + 1] = q.base.y; P[o + 2] = q.base.z; P[o + 3] = q.tip.x; P[o + 4] = q.tip.y; P[o + 5] = q.tip.z;
      I[k] = age; I[k + 1] = 0; I[k + 2] = age; I[k + 3] = 1;
    }
    this.pos.needsUpdate = true; this.info.needsUpdate = true;
    this.geometry.setDrawRange(0, (s.length - 1) * 6); this.mesh.visible = true;
  }
}
