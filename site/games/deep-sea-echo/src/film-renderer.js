import * as T from 'three';
import { Mirror } from './reference/water_mirror.js';
import { noiseTexture } from './fx-noise.js?v=13';
import { VERT, AIR_FRAG, AIR_BLUR_FRAG, COMPOSITE_FRAG, DOF_FRAG, BLOOM_PRE_FRAG, BLOOM_DOWN_FRAG, BLOOM_UP_FRAG, GRADE_FRAG, OUTPUT_FRAG } from './post-shaders.js?v=13';

// The picture: scene in linear HDR -> shafts marched through the sun's shadow map (half size) -> mist -> an
// optional depth of field -> bloom -> grade (AgX, split tone, vignette, hurt, impact, flash, fade, letterbox)
// -> antialiasing and grain. `look` is the whole interface: the game writes numbers, the film draws them.
const LEVELS = [
  { pixels: 3.0e6, samples: 4, steps: 14, mirror: 'medium', shadow: 4096 },
  { pixels: 2.1e6, samples: 2, steps: 10, mirror: 'low', shadow: 2048 },
  { pixels: 1.4e6, samples: 0, steps: 8, mirror: 'low', shadow: 2048 },
];
const BLOOM_MIPS = 5;

export class FilmRenderer {
  constructor(renderer, scene, camera) {
    this.r = renderer; this.scene = scene; this.camera = camera;
    // Explicit native-resolution recording mode; normal play keeps adaptive quality.
    this.capture2k = new URLSearchParams(location.search).get('capture') === '2k';
    renderer.toneMapping = T.NoToneMapping;
    this.floor = null; this.sun = null; this.time = 0;
    this.mirror = new Mirror(renderer, { y: 0.012 });
    this.reflect = { tReflect: { value: null }, reflectVP: { value: this.mirror.vp }, wetTime: { value: 0 }, reflectOn: { value: 0 } };

    this.look = {
      exposure: 1, bloom: 0.55, contrast: 1.12, saturation: 1.08, vignette: 0.42, hurt: 0, impact: 0, flash: 0, grey: 0, fade: 0, letterbox: 0,
      shafts: 1, mist: 1, caustic: 0, dof: 0, focus: 5, aperture: 1.6, grain: this.capture2k ? 0.008 : 0.035,
      shadowTint: new T.Color(0.84, 0.97, 1.1), lightTint: new T.Color(1.05, 1.0, 0.93),
      shaftColor: new T.Color(0.55, 0.86, 1.0), mistColor: new T.Color(0.02, 0.06, 0.085), flashColor: new T.Color(1, 0.96, 0.88),
    };

    this.level = 0; this.width = 1; this.height = 1; this.canvas = new T.Vector2(1, 1);
    this.frames = 0; this.spent = 0; this.settle = 3; this.last = 0;
    this.onLevel = null;

    this.post = new T.Scene(); this.ortho = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.quad = new T.Mesh(new T.PlaneGeometry(2, 2)); this.quad.frustumCulled = false; this.post.add(this.quad);
    const pass = (fragmentShader, uniforms) => new T.ShaderMaterial({ vertexShader: VERT, fragmentShader, uniforms, depthTest: false, depthWrite: false, toneMapped: false });
    const nearFar = { value: new T.Vector2(0.1, 100) }, invViewProj = { value: new T.Matrix4() }, camPos = { value: new T.Vector3() }, tDepth = { value: null };
    this.shared = { nearFar, invViewProj, camPos, tDepth };
    this.pAir = pass(AIR_FRAG, {
      tDepth, uNearFar: nearFar, tShadow: { value: null }, tNoise: { value: noiseTexture() }, uInvViewProj: invViewProj, uShadowMatrix: { value: new T.Matrix4() },
      uCamPos: camPos, uSunDir: { value: new T.Vector3(0, -0.5, 0.85) }, uAir: { value: new T.Vector4(14, 0, 0, 46) },
    });
    this.pBlur = pass(AIR_BLUR_FRAG, { tDepth, uNearFar: nearFar, tIn: { value: null }, uStep: { value: new T.Vector2() } });
    this.pComposite = pass(COMPOSITE_FRAG, {
      tDepth, uNearFar: nearFar, tScene: { value: null }, tAir: { value: null }, uInvViewProj: invViewProj, uCamPos: camPos,
      uShaftColor: { value: new T.Color() }, uMist: { value: new T.Vector4() }, uMistShape: { value: new T.Vector2(1.5, 0) },
    });
    this.pDof = pass(DOF_FRAG, { tDepth, uNearFar: nearFar, tIn: { value: null }, uTexel: { value: new T.Vector2() }, uFocus: { value: new T.Vector3(5, 1, 10) } });
    this.pPre = pass(BLOOM_PRE_FRAG, { tIn: { value: null }, uTexel: { value: new T.Vector2() }, uKnee: { value: new T.Vector2(1.0, 0.6) } });
    this.pDown = pass(BLOOM_DOWN_FRAG, { tIn: { value: null }, uTexel: { value: new T.Vector2() } });
    this.pUp = pass(BLOOM_UP_FRAG, { tLow: { value: null }, tHigh: { value: null }, uTexel: { value: new T.Vector2() }, uSpread: { value: 0.85 } });
    this.pGrade = pass(GRADE_FRAG, {
      tIn: { value: null }, tBloom: { value: null }, uTone: { value: new T.Vector4(1, 0.5, 1.1, 1.05) },
      uShadowTint: { value: this.look.shadowTint }, uLightTint: { value: this.look.lightTint },
      uFrame: { value: new T.Vector4() }, uPulse: { value: new T.Vector4() }, uFlashColor: { value: this.look.flashColor },
    });
    this.pOut = pass(OUTPUT_FRAG, { tIn: { value: null }, uTexel: { value: new T.Vector2() }, uGrain: { value: new T.Vector3(0.035, 0, 1080) } });
    this.targets = null;
    this.applyLevel();
  }

  /** The share of the picture's height one letterbox bar takes when fully in: 2.39:1 wherever the screen allows it. */
  get bar() { return T.MathUtils.clamp((1 - this.canvas.x / Math.max(1, this.canvas.y) / 2.39) / 2, 0.085, 0.15); }

  attach({ sun, floor }) {
    this.sun = sun; this.floor = floor;
    if (sun) sun.shadow.mapSize.setScalar(LEVELS[this.level].shadow);
  }

  applyLevel() {
    const q = LEVELS[this.level];
    this.mirror.setQuality(q.mirror);
    if (this.sun && this.sun.shadow.mapSize.x !== q.shadow) {
      this.sun.shadow.mapSize.setScalar(q.shadow);
      if (this.sun.shadow.map) { this.sun.shadow.map.dispose(); this.sun.shadow.map = null; }
    }
    this.width = 0;                                       // forces the targets to be rebuilt
    if (this.onLevel) this.onLevel(this.level);
  }

  resize() {
    this.r.getDrawingBufferSize(this.canvas);
    const q = LEVELS[this.level], scale = this.capture2k ? 1 : Math.min(1, Math.sqrt(q.pixels / Math.max(1, this.canvas.x * this.canvas.y)));
    const w = Math.max(2, Math.round(this.canvas.x * scale / 2) * 2), h = Math.max(2, Math.round(this.canvas.y * scale / 2) * 2);
    if (w === this.width && h === this.height && this.targets) return;
    this.width = w; this.height = h;
    if (this.targets) for (const t of this.targets.all) { if (t.depthTexture) t.depthTexture.dispose(); t.dispose(); }
    const hdr = (tw, th, o = {}) => new T.WebGLRenderTarget(tw, th, { type: T.HalfFloatType, format: T.RGBAFormat, minFilter: T.LinearFilter, magFilter: T.LinearFilter, depthBuffer: false, stencilBuffer: false, ...o });
    const depth = new T.DepthTexture(w, h); depth.minFilter = depth.magFilter = T.NearestFilter;
    const scene = hdr(w, h, { depthBuffer: true, depthTexture: depth, samples: q.samples });
    const hw = Math.max(2, w >> 1), hh = Math.max(2, h >> 1);
    const airA = hdr(hw, hh), airB = hdr(hw, hh), comp = hdr(w, h), dof = hdr(w, h);
    const down = [], up = [];
    let bw = hw, bh = hh;
    for (let i = 0; i <= BLOOM_MIPS; i++) { down.push(hdr(bw, bh)); if (i < BLOOM_MIPS) up.push(hdr(bw, bh)); bw = Math.max(2, bw >> 1); bh = Math.max(2, bh >> 1); }
    const ldr = new T.WebGLRenderTarget(w, h, { type: T.UnsignedByteType, format: T.RGBAFormat, minFilter: T.LinearFilter, magFilter: T.LinearFilter, depthBuffer: false, stencilBuffer: false });
    this.targets = { scene, depth, airA, airB, comp, dof, down, up, ldr, all: [scene, airA, airB, comp, dof, ...down, ...up, ldr] };
    this.shared.tDepth.value = depth;
    this.size = new T.Vector2(w, h);
  }

  draw(material, target) { this.quad.material = material; this.r.setRenderTarget(target); this.r.render(this.post, this.ortho); }

  /** Watch the frame time; step the quality down (never back up: a picture that breathes is worse than a soft one). */
  measure() {
    if (this.capture2k) return;
    const now = performance.now(), ms = now - this.last; this.last = now;
    if (document.hidden || ms > 250) { this.frames = 0; this.spent = 0; return; }
    if (this.settle > 0) { this.settle -= ms / 1000; return; }
    this.frames++; this.spent += ms;
    if (this.frames < 90) return;
    const avg = this.spent / this.frames; this.frames = 0; this.spent = 0;
    if (avg > 23 && this.level < LEVELS.length - 1) { this.level++; this.settle = 2; this.applyLevel(); }
  }

  render(dt) {
    this.measure();
    this.resize();
    const r = this.r, t = this.targets, cam = this.camera, look = this.look, q = LEVELS[this.level];
    this.time += dt; this.reflect.wetTime.value = this.time;
    cam.updateMatrixWorld();
    const s = this.shared;
    s.nearFar.value.set(cam.near, cam.far); s.camPos.value.setFromMatrixPosition(cam.matrixWorld);
    s.invViewProj.value.multiplyMatrices(cam.matrixWorld, cam.projectionMatrixInverse);

    // the floor's mirror
    if (this.floor) {
      this.floor.visible = false;
      const ok = this.mirror.render(this.scene, cam, this.size);
      this.floor.visible = true;
      this.reflect.tReflect.value = this.mirror.texture; this.reflect.reflectOn.value = this.mirror.ready ? 1 : 0;
      if (ok === false && !this.mirror.ready) this.reflect.reflectOn.value = 0;
    }
    r.setRenderTarget(t.scene); r.render(this.scene, cam);

    // air
    const sun = this.sun, map = sun && sun.shadow.map;
    const shafts = map ? look.shafts : 0;
    if (shafts > 0.001 || look.caustic > 0.001) {
      const u = this.pAir.uniforms;
      u.tShadow.value = map.depthTexture || null; u.uShadowMatrix.value.copy(sun.shadow.matrix);
      u.uSunDir.value.copy(sun.target.position).sub(sun.position).normalize();
      u.uAir.value.set(q.steps, this.time, look.caustic, 46);
      this.draw(this.pAir, t.airA);
      const b = this.pBlur.uniforms;
      b.tIn.value = t.airA.texture; b.uStep.value.set(1.4 / t.airA.width, 0); this.draw(this.pBlur, t.airB);
      b.tIn.value = t.airB.texture; b.uStep.value.set(0, 1.4 / t.airA.height); this.draw(this.pBlur, t.airA);
    } else { r.setRenderTarget(t.airA); r.setClearColor(0x000000, 1); r.clear(); }

    const c = this.pComposite.uniforms;
    c.tScene.value = t.scene.texture; c.tAir.value = t.airA.texture;
    c.uShaftColor.value.copy(look.shaftColor).multiplyScalar(0.034 * shafts);
    c.uMist.value.set(look.mistColor.r, look.mistColor.g, look.mistColor.b, 0.05 * look.mist);
    c.uMistShape.value.set(1.6, 1.4 * look.caustic);
    this.draw(this.pComposite, t.comp);

    let picture = t.comp;
    if (look.dof > 0.01) {
      const d = this.pDof.uniforms;
      d.tIn.value = t.comp.texture; d.uTexel.value.set(1 / this.width, 1 / this.height);
      d.uFocus.value.set(look.focus, look.aperture * look.dof * (this.capture2k ? 0.4 : 1), Math.max(2, 11 * this.height / 1080));
      this.draw(this.pDof, t.dof); picture = t.dof;
    }

    // bloom
    const pre = this.pPre.uniforms; pre.tIn.value = picture.texture; pre.uTexel.value.set(1 / this.width, 1 / this.height);
    this.draw(this.pPre, t.down[0]);
    for (let i = 1; i <= BLOOM_MIPS; i++) {
      const d = this.pDown.uniforms; d.tIn.value = t.down[i - 1].texture; d.uTexel.value.set(1 / t.down[i - 1].width, 1 / t.down[i - 1].height);
      this.draw(this.pDown, t.down[i]);
    }
    let low = t.down[BLOOM_MIPS];
    for (let i = BLOOM_MIPS - 1; i >= 0; i--) {
      const u = this.pUp.uniforms; u.tLow.value = low.texture; u.tHigh.value = t.down[i].texture; u.uTexel.value.set(1 / low.width, 1 / low.height);
      this.draw(this.pUp, t.up[i]); low = t.up[i];
    }

    const g = this.pGrade.uniforms;
    g.tIn.value = picture.texture; g.tBloom.value = low.texture;
    g.uTone.value.set(look.exposure, look.bloom / BLOOM_MIPS, look.contrast, look.saturation);
    g.uFrame.value.set(look.vignette, T.MathUtils.clamp(look.hurt, 0, 1), this.bar * T.MathUtils.clamp(look.letterbox, 0, 1), T.MathUtils.clamp(look.fade, 0, 1));
    g.uPulse.value.set(this.canvas.x / this.canvas.y, look.impact, T.MathUtils.clamp(look.flash, 0, 1), T.MathUtils.clamp(look.grey, 0, 1));
    this.draw(this.pGrade, t.ldr);

    const o = this.pOut.uniforms;
    o.tIn.value = t.ldr.texture; o.uTexel.value.set(1 / this.width, 1 / this.height); o.uGrain.value.set(look.grain, this.time, this.canvas.y);
    this.draw(this.pOut, null);
  }
}
