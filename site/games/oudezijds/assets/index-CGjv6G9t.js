const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/street-Dj0k9zSq.js","assets/batch-DzHM0L1Z.js","assets/tex-zmt4Okb1.js","assets/mats-C9Ljfd7K.js","assets/canal-k8LT2HSQ.js","assets/bikes-WN-ogoly.js","assets/furniture-BFOX9lGj.js","assets/people-BGg5GDHk.js","assets/vehicles-CrPk74KA.js"])))=>i.map(i=>d[i]);
import{$ as e,A as t,At as n,B as r,C as i,D as a,Dt as o,E as s,Et as c,F as l,G as u,I as d,K as f,L as p,M as m,Mt as h,N as g,Nt as _,O as v,Ot as y,P as b,Pt as x,Q as S,R as C,S as w,St as T,T as E,Tt as D,U as O,V as k,Y as ee,Z as A,a as te,at as ne,b as j,bt as M,c as N,ct as re,dt as P,et as F,f as I,gt as L,h as R,ht as ie,i as z,it as B,j as ae,jt as oe,k as se,kt as V,lt as ce,m as H,mt as U,n as W,nt as le,o as ue,ot as de,p as fe,pt as pe,q as me,r as he,rt as ge,s as _e,t as ve,tt as ye,ut as be,v as xe,w as Se,wt as Ce,x as G,xt as we,z as Te}from"./batch-DzHM0L1Z.js";import{c as K,d as Ee,f as De,l as Oe,m as ke,p as Ae,s as je,t as Me,u as Ne}from"./tex-zmt4Okb1.js";import{i as Pe,n as Fe,r as Ie,t as q}from"./mats-C9Ljfd7K.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var Le={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},Re=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},ze=new e(-1,1,1,-1,0,1),Be=new class extends H{constructor(){super(),this.setAttribute(`position`,new m([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new m([0,2,0,0,2,0],2))}},Ve=class{constructor(e){this._mesh=new f(Be,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ze)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},He=class extends Re{constructor(e,t){super(),this.textureID=t===void 0?`tDiffuse`:t,e instanceof U?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=D.clone(e.uniforms),this.material=new U({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Ve(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}},Ue=class extends Re{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,4294967295),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},We=class extends Re{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},Ge=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new y);this._width=n.width,this._height=n.height,t=new h(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:l}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new He(Le),this.copyPass.material.blending=0,this.clock=new j}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,4294967295)}this.swapBuffers()}Ue!==void 0&&(r instanceof Ue?n=!0:r instanceof We&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new y);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},Ke=class extends Re{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new G}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},qe={name:`GTAOShader`,defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:`x`,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new y},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new u},cameraProjectionMatrixInverse:{value:new u},cameraWorldMatrix:{value:new u},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new V(-1,-1,-1)},sceneBoxMax:{value:new V(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;		
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif
		
		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {  
			return textureLod(tDepth, uv.xy, 0.0).DEPTH_SWIZZLING;
		}

		float fetchDepth(const ivec2 uv) {   
			return texelFetch(tDepth, uv.xy, 0).DEPTH_SWIZZLING;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}
		
		void main() {
			float depth = getDepth(vUv.xy);
			if (depth >= 1.0) {
				discard;
				return;
			}
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif
			
			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {
				
				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w); 
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				vec3 viewDir = normalize(-viewPos.xyz);
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));
				
				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));
				
				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);	

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}		

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);		
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},Je={name:`GTAODepthShader`,defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},Ye={name:`GTAOBlendShader`,uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function Xe(e=5){let t=Math.floor(e)%2==0?Math.floor(e)+1:Math.floor(e),n=Ze(t),r=n.length,i=new Uint8Array(r*4);for(let e=0;e<r;++e){let t=n[e],a=2*Math.PI*t/r,o=new V(Math.cos(a),Math.sin(a),0).normalize();i[e*4]=(o.x*.5+.5)*255,i[e*4+1]=(o.y*.5+.5)*255,i[e*4+2]=127,i[e*4+3]=255}let a=new s(i,t,t);return a.wrapS=be,a.wrapT=be,a.needsUpdate=!0,a}function Ze(e){let t=Math.floor(e)%2==0?Math.floor(e)+1:Math.floor(e),n=t*t,r=Array(n).fill(0),i=Math.floor(t/2),a=t-1;for(let e=1;e<=n;)i===-1&&a===t?(a=t-2,i=0):(a===t&&(a=0),i<0&&(i=t-1)),r[i*t+a]===0?(r[i*t+a]=e++,a++,i--):(a-=2,i++);return r}var Qe={name:`PoissonDenoiseShader`,defines:{SAMPLES:16,SAMPLE_VECTORS:$e(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new y},cameraProjectionMatrixInverse:{value:new u},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;
		
		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}
		
		float getDepth(const vec2 uv) {
		#if DEPTH_VALUE_SOURCE == 1    
			return textureLod(tDepth, uv.xy, 0.0).a;
		#else
			return textureLod(tDepth, uv.xy, 0.0).r;
		#endif
		}

		float fetchDepth(const ivec2 uv) {
			#if DEPTH_VALUE_SOURCE == 1    
				return texelFetch(tDepth, uv.xy, 0).a;
			#else
				return texelFetch(tDepth, uv.xy, 0).r;
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);
			
			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;
		
			denoised += w * neighborColor;
			totalWeight += w;
		}
		
		void main() {
			float depth = getDepth(vUv.xy);	
			vec3 viewNormal = getViewNormal(vUv);	
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);
		
			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}
		
			if (totalWeight > 0.) { 
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function $e(e,t,n){let r=et(e,t,n),i=`vec3[SAMPLES](`;for(let t=0;t<e;t++){let n=r[t];i+=`vec3(${n.x}, ${n.y}, ${n.z})${t<e-1?`,`:`)`}`}return i}function et(e,t,n){let r=[];for(let i=0;i<e;i++){let a=2*Math.PI*t*i/e,o=(i/(e-1))**n;r.push(new V(Math.cos(a),Math.sin(a),o))}return r}var tt=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(e,t,n){return e[0]*t+e[1]*n}dot3(e,t,n,r){return e[0]*t+e[1]*n+e[2]*r}dot4(e,t,n,r,i){return e[0]*t+e[1]*n+e[2]*r+e[3]*i}noise(e,t){let n,r,i,a=.5*(Math.sqrt(3)-1),o=(e+t)*a,s=Math.floor(e+o),c=Math.floor(t+o),l=(3-Math.sqrt(3))/6,u=(s+c)*l,d=s-u,f=c-u,p=e-d,m=t-f,h,g;p>m?(h=1,g=0):(h=0,g=1);let _=p-h+l,v=m-g+l,y=p-1+2*l,b=m-1+2*l,x=s&255,S=c&255,C=this.perm[x+this.perm[S]]%12,w=this.perm[x+h+this.perm[S+g]]%12,T=this.perm[x+1+this.perm[S+1]]%12,E=.5-p*p-m*m;E<0?n=0:(E*=E,n=E*E*this.dot(this.grad3[C],p,m));let D=.5-_*_-v*v;D<0?r=0:(D*=D,r=D*D*this.dot(this.grad3[w],_,v));let O=.5-y*y-b*b;return O<0?i=0:(O*=O,i=O*O*this.dot(this.grad3[T],y,b)),70*(n+r+i)}noise3d(e,t,n){let r,i,a,o,s=(e+t+n)*(1/3),c=Math.floor(e+s),l=Math.floor(t+s),u=Math.floor(n+s),d=1/6,f=(c+l+u)*d,p=c-f,m=l-f,h=u-f,g=e-p,_=t-m,v=n-h,y,b,x,S,C,w;g>=_?_>=v?(y=1,b=0,x=0,S=1,C=1,w=0):g>=v?(y=1,b=0,x=0,S=1,C=0,w=1):(y=0,b=0,x=1,S=1,C=0,w=1):_<v?(y=0,b=0,x=1,S=0,C=1,w=1):g<v?(y=0,b=1,x=0,S=0,C=1,w=1):(y=0,b=1,x=0,S=1,C=1,w=0);let T=g-y+d,E=_-b+d,D=v-x+d,O=g-S+2*d,k=_-C+2*d,ee=v-w+2*d,A=g-1+3*d,te=_-1+3*d,ne=v-1+3*d,j=c&255,M=l&255,N=u&255,re=this.perm[j+this.perm[M+this.perm[N]]]%12,P=this.perm[j+y+this.perm[M+b+this.perm[N+x]]]%12,F=this.perm[j+S+this.perm[M+C+this.perm[N+w]]]%12,I=this.perm[j+1+this.perm[M+1+this.perm[N+1]]]%12,L=.6-g*g-_*_-v*v;L<0?r=0:(L*=L,r=L*L*this.dot3(this.grad3[re],g,_,v));let R=.6-T*T-E*E-D*D;R<0?i=0:(R*=R,i=R*R*this.dot3(this.grad3[P],T,E,D));let ie=.6-O*O-k*k-ee*ee;ie<0?a=0:(ie*=ie,a=ie*ie*this.dot3(this.grad3[F],O,k,ee));let z=.6-A*A-te*te-ne*ne;return z<0?o=0:(z*=z,o=z*z*this.dot3(this.grad3[I],A,te,ne)),32*(r+i+a+o)}noise4d(e,t,n,r){let i=this.grad4,a=this.simplex,o=this.perm,s=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,l,u,d,f,p,m=(e+t+n+r)*s,h=Math.floor(e+m),g=Math.floor(t+m),_=Math.floor(n+m),v=Math.floor(r+m),y=(h+g+_+v)*c,b=h-y,x=g-y,S=_-y,C=v-y,w=e-b,T=t-x,E=n-S,D=r-C,O=w>T?32:0,k=w>E?16:0,ee=T>E?8:0,A=w>D?4:0,te=T>D?2:0,ne=+(E>D),j=O+k+ee+A+te+ne,M=+(a[j][0]>=3),N=+(a[j][1]>=3),re=+(a[j][2]>=3),P=+(a[j][3]>=3),F=+(a[j][0]>=2),I=+(a[j][1]>=2),L=+(a[j][2]>=2),R=+(a[j][3]>=2),ie=+(a[j][0]>=1),z=+(a[j][1]>=1),B=+(a[j][2]>=1),ae=+(a[j][3]>=1),oe=w-M+c,se=T-N+c,V=E-re+c,ce=D-P+c,H=w-F+2*c,U=T-I+2*c,W=E-L+2*c,le=D-R+2*c,ue=w-ie+3*c,de=T-z+3*c,fe=E-B+3*c,pe=D-ae+3*c,me=w-1+4*c,he=T-1+4*c,ge=E-1+4*c,_e=D-1+4*c,ve=h&255,ye=g&255,be=_&255,xe=v&255,Se=o[ve+o[ye+o[be+o[xe]]]]%32,Ce=o[ve+M+o[ye+N+o[be+re+o[xe+P]]]]%32,G=o[ve+F+o[ye+I+o[be+L+o[xe+R]]]]%32,we=o[ve+ie+o[ye+z+o[be+B+o[xe+ae]]]]%32,Te=o[ve+1+o[ye+1+o[be+1+o[xe+1]]]]%32,K=.6-w*w-T*T-E*E-D*D;K<0?l=0:(K*=K,l=K*K*this.dot4(i[Se],w,T,E,D));let Ee=.6-oe*oe-se*se-V*V-ce*ce;Ee<0?u=0:(Ee*=Ee,u=Ee*Ee*this.dot4(i[Ce],oe,se,V,ce));let De=.6-H*H-U*U-W*W-le*le;De<0?d=0:(De*=De,d=De*De*this.dot4(i[G],H,U,W,le));let Oe=.6-ue*ue-de*de-fe*fe-pe*pe;Oe<0?f=0:(Oe*=Oe,f=Oe*Oe*this.dot4(i[we],ue,de,fe,pe));let ke=.6-me*me-he*he-ge*ge-_e*_e;return ke<0?p=0:(ke*=ke,p=ke*ke*this.dot4(i[Te],me,he,ge,_e)),27*(l+u+d+f+p)}},nt=class e extends Re{constructor(e,t,n,r,i,a,o){super(),this.width=n===void 0?512:n,this.height=r===void 0?512:r,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=new Map,this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Xe(),this.pdNoiseTexture=this.generateNoise(),this.gtaoRenderTarget=new h(this.width,this.height,{type:l}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new U({defines:Object.assign({},qe.defines),uniforms:D.clone(qe.uniforms),vertexShader:qe.vertexShader,fragmentShader:qe.fragmentShader,blending:0,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=+!!this.camera.isPerspectiveCamera,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new ee,this.normalMaterial.blending=0,this.pdMaterial=new U({defines:Object.assign({},Qe.defines),uniforms:D.clone(Qe.uniforms),vertexShader:Qe.vertexShader,fragmentShader:Qe.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new U({defines:Object.assign({},Je.defines),uniforms:D.clone(Je.uniforms),vertexShader:Je.vertexShader,fragmentShader:Je.fragmentShader,blending:0}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new U({uniforms:D.clone(Le.uniforms),vertexShader:Le.vertexShader,fragmentShader:Le.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:208,blendDst:200,blendEquation:100,blendSrcAlpha:206,blendDstAlpha:200,blendEquationAlpha:100}),this.blendMaterial=new U({uniforms:D.clone(Ye.uniforms),vertexShader:Ye.vertexShader,fragmentShader:Ye.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:208,blendDst:200,blendEquation:100,blendSrcAlpha:206,blendDstAlpha:200,blendEquationAlpha:100}),this.fsQuad=new Ve(null),this.originalClearColor=new G,this.setGBuffer(i?i.depthTexture:void 0,i?i.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e===void 0?(this.depthTexture=new v,this.depthTexture.format=a,this.depthTexture.type=o,this.normalRenderTarget=new h(this.width,this.height,{minFilter:S,magFilter:S,type:l,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0):(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1);let n=+!!this.normalTexture,r=this.depthTexture===this.normalTexture?`w`:`x`;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=r,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=r,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&+!!e.screenSpaceRadius!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=+!!e.screenSpaceRadius,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=$e(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,n,r){switch(this._renderGBuffer&&(this.overrideVisibility(),this.renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this.renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case e.OUTPUT.Off:break;case e.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=r.texture,this.copyMaterial.blending=0,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=0,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=0,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=0,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=r.texture,this.copyMaterial.blending=0,this.renderPass(t,this.copyMaterial,this.renderToScreen?null:n),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.renderPass(t,this.blendMaterial,this.renderToScreen?null:n);break;default:console.warn(`THREE.GTAOPass: Unknown output type.`)}}renderPass(e,t,n,r,i){e.getClearColor(this.originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r!=null&&(e.setClearColor(r),e.setClearAlpha(i||0),e.clear()),this.fsQuad.material=t,this.fsQuad.render(e),e.autoClear=o,e.setClearColor(this.originalClearColor),e.setClearAlpha(a)}renderOverride(e,t,n,r,i){e.getClearColor(this.originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r=t.clearColor||r,i=t.clearAlpha||i,r!=null&&(e.setClearColor(r),e.setClearAlpha(i||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this.originalClearColor),e.setClearAlpha(a)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(e){t.set(e,e.visible),(e.isPoints||e.isLine)&&(e.visible=!1)})}restoreVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(e){e.visible=t.get(e)}),t.clear()}generateNoise(e=64){let t=new tt,n=e*e*4,r=new Uint8Array(n);for(let n=0;n<e;n++)for(let i=0;i<e;i++){let a=n,o=i;r[(n*e+i)*4]=(t.noise(a,o)*.5+.5)*255,r[(n*e+i)*4+1]=(t.noise(a+e,o)*.5+.5)*255,r[(n*e+i)*4+2]=(t.noise(a,o+e)*.5+.5)*255,r[(n*e+i)*4+3]=(t.noise(a+e,o+e)*.5+.5)*255}let i=new s(r,e,e,re,c);return i.wrapS=be,i.wrapT=be,i.needsUpdate=!0,i}};nt.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var rt={name:`LuminosityHighPassShader`,shaderID:`luminosityHighPass`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new G(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},it=class e extends Re{constructor(e,t,n,r){super(),this.strength=t===void 0?1:t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new y(256,256):new y(e.x,e.y),this.clearColor=new G(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new h(i,a,{type:l}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new h(i,a,{type:l});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new h(i,a,{type:l});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=rt;this.highPassUniforms=D.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new U({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[3,5,7,9,11];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new y(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1),new V(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let u=Le;this.copyUniforms=D.clone(u.uniforms),this.blendMaterial=new U({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new G,this.oldClearAlpha=1,this.basic=new me,this.fsQuad=new Ve(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new y(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=r.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this.fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this.fsQuad.render(t),s=this.renderTargetsVertical[n];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(r),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=o}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new U({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new y(.5,.5)},direction:{value:new y(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new U({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};it.BlurDirectionX=new y(1,0),it.BlurDirectionY=new y(0,1);var at={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},ot=class extends Re{constructor(){super();let e=at;this.uniforms=D.clone(e.uniforms),this.material=new ce({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Ve(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},w.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7&&(this.material.defines.NEUTRAL_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}},st={name:`SMAAEdgesShader`,defines:{SMAA_THRESHOLD:`0.1`},uniforms:{tDiffuse:{value:null},resolution:{value:new y(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];

		void SMAAEdgeDetectionVS( vec2 texcoord ) {
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -1.0, 0.0, 0.0,  1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4(  1.0, 0.0, 0.0, -1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 2 ] = texcoord.xyxy + resolution.xyxy * vec4( -2.0, 0.0, 0.0,  2.0 ); // WebGL port note: Changed sign in W component
		}

		void main() {

			vUv = uv;

			SMAAEdgeDetectionVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];

		vec4 SMAAColorEdgeDetectionPS( vec2 texcoord, vec4 offset[3], sampler2D colorTex ) {
			vec2 threshold = vec2( SMAA_THRESHOLD, SMAA_THRESHOLD );

			// Calculate color deltas:
			vec4 delta;
			vec3 C = texture2D( colorTex, texcoord ).rgb;

			vec3 Cleft = texture2D( colorTex, offset[0].xy ).rgb;
			vec3 t = abs( C - Cleft );
			delta.x = max( max( t.r, t.g ), t.b );

			vec3 Ctop = texture2D( colorTex, offset[0].zw ).rgb;
			t = abs( C - Ctop );
			delta.y = max( max( t.r, t.g ), t.b );

			// We do the usual threshold:
			vec2 edges = step( threshold, delta.xy );

			// Then discard if there is no edge:
			if ( dot( edges, vec2( 1.0, 1.0 ) ) == 0.0 )
				discard;

			// Calculate right and bottom deltas:
			vec3 Cright = texture2D( colorTex, offset[1].xy ).rgb;
			t = abs( C - Cright );
			delta.z = max( max( t.r, t.g ), t.b );

			vec3 Cbottom  = texture2D( colorTex, offset[1].zw ).rgb;
			t = abs( C - Cbottom );
			delta.w = max( max( t.r, t.g ), t.b );

			// Calculate the maximum delta in the direct neighborhood:
			float maxDelta = max( max( max( delta.x, delta.y ), delta.z ), delta.w );

			// Calculate left-left and top-top deltas:
			vec3 Cleftleft  = texture2D( colorTex, offset[2].xy ).rgb;
			t = abs( C - Cleftleft );
			delta.z = max( max( t.r, t.g ), t.b );

			vec3 Ctoptop = texture2D( colorTex, offset[2].zw ).rgb;
			t = abs( C - Ctoptop );
			delta.w = max( max( t.r, t.g ), t.b );

			// Calculate the final maximum delta:
			maxDelta = max( max( maxDelta, delta.z ), delta.w );

			// Local contrast adaptation in action:
			edges.xy *= step( 0.5 * maxDelta, delta.xy );

			return vec4( edges, 0.0, 0.0 );
		}

		void main() {

			gl_FragColor = SMAAColorEdgeDetectionPS( vUv, vOffset, tDiffuse );

		}`},ct={name:`SMAAWeightsShader`,defines:{SMAA_MAX_SEARCH_STEPS:`8`,SMAA_AREATEX_MAX_DISTANCE:`16`,SMAA_AREATEX_PIXEL_SIZE:`( 1.0 / vec2( 160.0, 560.0 ) )`,SMAA_AREATEX_SUBTEX_SIZE:`( 1.0 / 7.0 )`},uniforms:{tDiffuse:{value:null},tArea:{value:null},tSearch:{value:null},resolution:{value:new y(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];
		varying vec2 vPixcoord;

		void SMAABlendingWeightCalculationVS( vec2 texcoord ) {
			vPixcoord = texcoord / resolution;

			// We will use these offsets for the searches later on (see @PSEUDO_GATHER4):
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -0.25, 0.125, 1.25, 0.125 ); // WebGL port note: Changed sign in Y and W components
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4( -0.125, 0.25, -0.125, -1.25 ); // WebGL port note: Changed sign in Y and W components

			// And these for the searches, they indicate the ends of the loops:
			vOffset[ 2 ] = vec4( vOffset[ 0 ].xz, vOffset[ 1 ].yw ) + vec4( -2.0, 2.0, -2.0, 2.0 ) * resolution.xxyy * float( SMAA_MAX_SEARCH_STEPS );

		}

		void main() {

			vUv = uv;

			SMAABlendingWeightCalculationVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		#define SMAASampleLevelZeroOffset( tex, coord, offset ) texture2D( tex, coord + float( offset ) * resolution, 0.0 )

		uniform sampler2D tDiffuse;
		uniform sampler2D tArea;
		uniform sampler2D tSearch;
		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[3];
		varying vec2 vPixcoord;

		#if __VERSION__ == 100
		vec2 round( vec2 x ) {
			return sign( x ) * floor( abs( x ) + 0.5 );
		}
		#endif

		float SMAASearchLength( sampler2D searchTex, vec2 e, float bias, float scale ) {
			// Not required if searchTex accesses are set to point:
			// float2 SEARCH_TEX_PIXEL_SIZE = 1.0 / float2(66.0, 33.0);
			// e = float2(bias, 0.0) + 0.5 * SEARCH_TEX_PIXEL_SIZE +
			//     e * float2(scale, 1.0) * float2(64.0, 32.0) * SEARCH_TEX_PIXEL_SIZE;
			e.r = bias + e.r * scale;
			return 255.0 * texture2D( searchTex, e, 0.0 ).r;
		}

		float SMAASearchXLeft( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			/**
				* @PSEUDO_GATHER4
				* This texcoord has been offset by (-0.25, -0.125) in the vertex shader to
				* sample between edge, thus fetching four edges in a row.
				* Sampling with different offsets in each direction allows to disambiguate
				* which edges are active from the four fetched ones.
				*/
			vec2 e = vec2( 0.0, 1.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord -= vec2( 2.0, 0.0 ) * resolution;
				if ( ! ( texcoord.x > end && e.g > 0.8281 && e.r == 0.0 ) ) break;
			}

			// We correct the previous (-0.25, -0.125) offset we applied:
			texcoord.x += 0.25 * resolution.x;

			// The searches are bias by 1, so adjust the coords accordingly:
			texcoord.x += resolution.x;

			// Disambiguate the length added by the last step:
			texcoord.x += 2.0 * resolution.x; // Undo last step
			texcoord.x -= resolution.x * SMAASearchLength(searchTex, e, 0.0, 0.5);

			return texcoord.x;
		}

		float SMAASearchXRight( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 0.0, 1.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord += vec2( 2.0, 0.0 ) * resolution;
				if ( ! ( texcoord.x < end && e.g > 0.8281 && e.r == 0.0 ) ) break;
			}

			texcoord.x -= 0.25 * resolution.x;
			texcoord.x -= resolution.x;
			texcoord.x -= 2.0 * resolution.x;
			texcoord.x += resolution.x * SMAASearchLength( searchTex, e, 0.5, 0.5 );

			return texcoord.x;
		}

		float SMAASearchYUp( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 1.0, 0.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord += vec2( 0.0, 2.0 ) * resolution; // WebGL port note: Changed sign
				if ( ! ( texcoord.y > end && e.r > 0.8281 && e.g == 0.0 ) ) break;
			}

			texcoord.y -= 0.25 * resolution.y; // WebGL port note: Changed sign
			texcoord.y -= resolution.y; // WebGL port note: Changed sign
			texcoord.y -= 2.0 * resolution.y; // WebGL port note: Changed sign
			texcoord.y += resolution.y * SMAASearchLength( searchTex, e.gr, 0.0, 0.5 ); // WebGL port note: Changed sign

			return texcoord.y;
		}

		float SMAASearchYDown( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 1.0, 0.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord -= vec2( 0.0, 2.0 ) * resolution; // WebGL port note: Changed sign
				if ( ! ( texcoord.y < end && e.r > 0.8281 && e.g == 0.0 ) ) break;
			}

			texcoord.y += 0.25 * resolution.y; // WebGL port note: Changed sign
			texcoord.y += resolution.y; // WebGL port note: Changed sign
			texcoord.y += 2.0 * resolution.y; // WebGL port note: Changed sign
			texcoord.y -= resolution.y * SMAASearchLength( searchTex, e.gr, 0.5, 0.5 ); // WebGL port note: Changed sign

			return texcoord.y;
		}

		vec2 SMAAArea( sampler2D areaTex, vec2 dist, float e1, float e2, float offset ) {
			// Rounding prevents precision errors of bilinear filtering:
			vec2 texcoord = float( SMAA_AREATEX_MAX_DISTANCE ) * round( 4.0 * vec2( e1, e2 ) ) + dist;

			// We do a scale and bias for mapping to texel space:
			texcoord = SMAA_AREATEX_PIXEL_SIZE * texcoord + ( 0.5 * SMAA_AREATEX_PIXEL_SIZE );

			// Move to proper place, according to the subpixel offset:
			texcoord.y += SMAA_AREATEX_SUBTEX_SIZE * offset;

			return texture2D( areaTex, texcoord, 0.0 ).rg;
		}

		vec4 SMAABlendingWeightCalculationPS( vec2 texcoord, vec2 pixcoord, vec4 offset[ 3 ], sampler2D edgesTex, sampler2D areaTex, sampler2D searchTex, ivec4 subsampleIndices ) {
			vec4 weights = vec4( 0.0, 0.0, 0.0, 0.0 );

			vec2 e = texture2D( edgesTex, texcoord ).rg;

			if ( e.g > 0.0 ) { // Edge at north
				vec2 d;

				// Find the distance to the left:
				vec2 coords;
				coords.x = SMAASearchXLeft( edgesTex, searchTex, offset[ 0 ].xy, offset[ 2 ].x );
				coords.y = offset[ 1 ].y; // offset[1].y = texcoord.y - 0.25 * resolution.y (@CROSSING_OFFSET)
				d.x = coords.x;

				// Now fetch the left crossing edges, two at a time using bilinear
				// filtering. Sampling at -0.25 (see @CROSSING_OFFSET) enables to
				// discern what value each edge has:
				float e1 = texture2D( edgesTex, coords, 0.0 ).r;

				// Find the distance to the right:
				coords.x = SMAASearchXRight( edgesTex, searchTex, offset[ 0 ].zw, offset[ 2 ].y );
				d.y = coords.x;

				// We want the distances to be in pixel units (doing this here allow to
				// better interleave arithmetic and memory accesses):
				d = d / resolution.x - pixcoord.x;

				// SMAAArea below needs a sqrt, as the areas texture is compressed
				// quadratically:
				vec2 sqrt_d = sqrt( abs( d ) );

				// Fetch the right crossing edges:
				coords.y -= 1.0 * resolution.y; // WebGL port note: Added
				float e2 = SMAASampleLevelZeroOffset( edgesTex, coords, ivec2( 1, 0 ) ).r;

				// Ok, we know how this pattern looks like, now it is time for getting
				// the actual area:
				weights.rg = SMAAArea( areaTex, sqrt_d, e1, e2, float( subsampleIndices.y ) );
			}

			if ( e.r > 0.0 ) { // Edge at west
				vec2 d;

				// Find the distance to the top:
				vec2 coords;

				coords.y = SMAASearchYUp( edgesTex, searchTex, offset[ 1 ].xy, offset[ 2 ].z );
				coords.x = offset[ 0 ].x; // offset[1].x = texcoord.x - 0.25 * resolution.x;
				d.x = coords.y;

				// Fetch the top crossing edges:
				float e1 = texture2D( edgesTex, coords, 0.0 ).g;

				// Find the distance to the bottom:
				coords.y = SMAASearchYDown( edgesTex, searchTex, offset[ 1 ].zw, offset[ 2 ].w );
				d.y = coords.y;

				// We want the distances to be in pixel units:
				d = d / resolution.y - pixcoord.y;

				// SMAAArea below needs a sqrt, as the areas texture is compressed
				// quadratically:
				vec2 sqrt_d = sqrt( abs( d ) );

				// Fetch the bottom crossing edges:
				coords.y -= 1.0 * resolution.y; // WebGL port note: Added
				float e2 = SMAASampleLevelZeroOffset( edgesTex, coords, ivec2( 0, 1 ) ).g;

				// Get the area for this direction:
				weights.ba = SMAAArea( areaTex, sqrt_d, e1, e2, float( subsampleIndices.x ) );
			}

			return weights;
		}

		void main() {

			gl_FragColor = SMAABlendingWeightCalculationPS( vUv, vPixcoord, vOffset, tDiffuse, tArea, tSearch, ivec4( 0.0 ) );

		}`},lt={name:`SMAABlendShader`,uniforms:{tDiffuse:{value:null},tColor:{value:null},resolution:{value:new y(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 2 ];

		void SMAANeighborhoodBlendingVS( vec2 texcoord ) {
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -1.0, 0.0, 0.0, 1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4( 1.0, 0.0, 0.0, -1.0 ); // WebGL port note: Changed sign in W component
		}

		void main() {

			vUv = uv;

			SMAANeighborhoodBlendingVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform sampler2D tColor;
		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 2 ];

		vec4 SMAANeighborhoodBlendingPS( vec2 texcoord, vec4 offset[ 2 ], sampler2D colorTex, sampler2D blendTex ) {
			// Fetch the blending weights for current pixel:
			vec4 a;
			a.xz = texture2D( blendTex, texcoord ).xz;
			a.y = texture2D( blendTex, offset[ 1 ].zw ).g;
			a.w = texture2D( blendTex, offset[ 1 ].xy ).a;

			// Is there any blending weight with a value greater than 0.0?
			if ( dot(a, vec4( 1.0, 1.0, 1.0, 1.0 )) < 1e-5 ) {
				return texture2D( colorTex, texcoord, 0.0 );
			} else {
				// Up to 4 lines can be crossing a pixel (one through each edge). We
				// favor blending by choosing the line with the maximum weight for each
				// direction:
				vec2 offset;
				offset.x = a.a > a.b ? a.a : -a.b; // left vs. right
				offset.y = a.g > a.r ? -a.g : a.r; // top vs. bottom // WebGL port note: Changed signs

				// Then we go in the direction that has the maximum weight:
				if ( abs( offset.x ) > abs( offset.y )) { // horizontal vs. vertical
					offset.y = 0.0;
				} else {
					offset.x = 0.0;
				}

				// Fetch the opposite color and lerp by hand:
				vec4 C = texture2D( colorTex, texcoord, 0.0 );
				texcoord += sign( offset ) * resolution;
				vec4 Cop = texture2D( colorTex, texcoord, 0.0 );
				float s = abs( offset.x ) > abs( offset.y ) ? abs( offset.x ) : abs( offset.y );

				// WebGL port note: Added gamma correction
				C.xyz = pow(C.xyz, vec3(2.2));
				Cop.xyz = pow(Cop.xyz, vec3(2.2));
				vec4 mixed = mix(C, Cop, s);
				mixed.xyz = pow(mixed.xyz, vec3(1.0 / 2.2));

				return mixed;
			}
		}

		void main() {

			gl_FragColor = SMAANeighborhoodBlendingPS( vUv, vOffset, tColor, tDiffuse );

		}`},ut=class extends Re{constructor(e,t){super(),this.edgesRT=new h(e,t,{depthBuffer:!1,type:l}),this.edgesRT.texture.name=`SMAAPass.edges`,this.weightsRT=new h(e,t,{depthBuffer:!1,type:l}),this.weightsRT.texture.name=`SMAAPass.weights`;let n=this,r=new Image;r.src=this.getAreaTexture(),r.onload=function(){n.areaTexture.needsUpdate=!0},this.areaTexture=new we,this.areaTexture.name=`SMAAPass.area`,this.areaTexture.image=r,this.areaTexture.minFilter=k,this.areaTexture.generateMipmaps=!1,this.areaTexture.flipY=!1;let i=new Image;i.src=this.getSearchTexture(),i.onload=function(){n.searchTexture.needsUpdate=!0},this.searchTexture=new we,this.searchTexture.name=`SMAAPass.search`,this.searchTexture.image=i,this.searchTexture.magFilter=S,this.searchTexture.minFilter=S,this.searchTexture.generateMipmaps=!1,this.searchTexture.flipY=!1,this.uniformsEdges=D.clone(st.uniforms),this.uniformsEdges.resolution.value.set(1/e,1/t),this.materialEdges=new U({defines:Object.assign({},st.defines),uniforms:this.uniformsEdges,vertexShader:st.vertexShader,fragmentShader:st.fragmentShader}),this.uniformsWeights=D.clone(ct.uniforms),this.uniformsWeights.resolution.value.set(1/e,1/t),this.uniformsWeights.tDiffuse.value=this.edgesRT.texture,this.uniformsWeights.tArea.value=this.areaTexture,this.uniformsWeights.tSearch.value=this.searchTexture,this.materialWeights=new U({defines:Object.assign({},ct.defines),uniforms:this.uniformsWeights,vertexShader:ct.vertexShader,fragmentShader:ct.fragmentShader}),this.uniformsBlend=D.clone(lt.uniforms),this.uniformsBlend.resolution.value.set(1/e,1/t),this.uniformsBlend.tDiffuse.value=this.weightsRT.texture,this.materialBlend=new U({uniforms:this.uniformsBlend,vertexShader:lt.vertexShader,fragmentShader:lt.fragmentShader}),this.fsQuad=new Ve(null)}render(e,t,n){this.uniformsEdges.tDiffuse.value=n.texture,this.fsQuad.material=this.materialEdges,e.setRenderTarget(this.edgesRT),this.clear&&e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.materialWeights,e.setRenderTarget(this.weightsRT),this.clear&&e.clear(),this.fsQuad.render(e),this.uniformsBlend.tColor.value=n.texture,this.fsQuad.material=this.materialBlend,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(),this.fsQuad.render(e))}setSize(e,t){this.edgesRT.setSize(e,t),this.weightsRT.setSize(e,t),this.materialEdges.uniforms.resolution.value.set(1/e,1/t),this.materialWeights.uniforms.resolution.value.set(1/e,1/t),this.materialBlend.uniforms.resolution.value.set(1/e,1/t)}getAreaTexture(){return`data:image/png;base64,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`}getSearchTexture(){return`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEIAAAAhCAAAAABIXyLAAAAAOElEQVRIx2NgGAWjYBSMglEwEICREYRgFBZBqDCSLA2MGPUIVQETE9iNUAqLR5gIeoQKRgwXjwAAGn4AtaFeYLEAAAAASUVORK5CYII=`}dispose(){this.edgesRT.dispose(),this.weightsRT.dispose(),this.areaTexture.dispose(),this.searchTexture.dispose(),this.materialEdges.dispose(),this.materialWeights.dispose(),this.materialBlend.dispose(),this.fsQuad.dispose()}},dt=class e extends f{constructor(){let t=e.SkyShader,n=new U({name:t.name,uniforms:D.clone(t.uniforms),vertexShader:t.vertexShader,fragmentShader:t.fragmentShader,side:1,depthWrite:!1});super(new I(1,1,1),n),this.isSky=!0}};dt.SkyShader={name:`SkyShader`,uniforms:{turbidity:{value:2},rayleigh:{value:1},mieCoefficient:{value:.005},mieDirectionalG:{value:.8},sunPosition:{value:new V},up:{value:new V(0,1,0)}},vertexShader:`
		uniform vec3 sunPosition;
		uniform float rayleigh;
		uniform float turbidity;
		uniform float mieCoefficient;
		uniform vec3 up;

		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		// constants for atmospheric scattering
		const float e = 2.71828182845904523536028747135266249775724709369995957;
		const float pi = 3.141592653589793238462643383279502884197169;

		// wavelength of used primaries, according to preetham
		const vec3 lambda = vec3( 680E-9, 550E-9, 450E-9 );
		// this pre-calcuation replaces older TotalRayleigh(vec3 lambda) function:
		// (8.0 * pow(pi, 3.0) * pow(pow(n, 2.0) - 1.0, 2.0) * (6.0 + 3.0 * pn)) / (3.0 * N * pow(lambda, vec3(4.0)) * (6.0 - 7.0 * pn))
		const vec3 totalRayleigh = vec3( 5.804542996261093E-6, 1.3562911419845635E-5, 3.0265902468824876E-5 );

		// mie stuff
		// K coefficient for the primaries
		const float v = 4.0;
		const vec3 K = vec3( 0.686, 0.678, 0.666 );
		// MieConst = pi * pow( ( 2.0 * pi ) / lambda, vec3( v - 2.0 ) ) * K
		const vec3 MieConst = vec3( 1.8399918514433978E14, 2.7798023919660528E14, 4.0790479543861094E14 );

		// earth shadow hack
		// cutoffAngle = pi / 1.95;
		const float cutoffAngle = 1.6110731556870734;
		const float steepness = 1.5;
		const float EE = 1000.0;

		float sunIntensity( float zenithAngleCos ) {
			zenithAngleCos = clamp( zenithAngleCos, -1.0, 1.0 );
			return EE * max( 0.0, 1.0 - pow( e, -( ( cutoffAngle - acos( zenithAngleCos ) ) / steepness ) ) );
		}

		vec3 totalMie( float T ) {
			float c = ( 0.2 * T ) * 10E-18;
			return 0.434 * c * MieConst;
		}

		void main() {

			vec4 worldPosition = modelMatrix * vec4( position, 1.0 );
			vWorldPosition = worldPosition.xyz;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			gl_Position.z = gl_Position.w; // set z to camera.far

			vSunDirection = normalize( sunPosition );

			vSunE = sunIntensity( dot( vSunDirection, up ) );

			vSunfade = 1.0 - clamp( 1.0 - exp( ( sunPosition.y / 450000.0 ) ), 0.0, 1.0 );

			float rayleighCoefficient = rayleigh - ( 1.0 * ( 1.0 - vSunfade ) );

			// extinction (absorbtion + out scattering)
			// rayleigh coefficients
			vBetaR = totalRayleigh * rayleighCoefficient;

			// mie coefficients
			vBetaM = totalMie( turbidity ) * mieCoefficient;

		}`,fragmentShader:`
		varying vec3 vWorldPosition;
		varying vec3 vSunDirection;
		varying float vSunfade;
		varying vec3 vBetaR;
		varying vec3 vBetaM;
		varying float vSunE;

		uniform float mieDirectionalG;
		uniform vec3 up;

		// constants for atmospheric scattering
		const float pi = 3.141592653589793238462643383279502884197169;

		const float n = 1.0003; // refractive index of air
		const float N = 2.545E25; // number of molecules per unit volume for air at 288.15K and 1013mb (sea level -45 celsius)

		// optical length at zenith for molecules
		const float rayleighZenithLength = 8.4E3;
		const float mieZenithLength = 1.25E3;
		// 66 arc seconds -> degrees, and the cosine of that
		const float sunAngularDiameterCos = 0.999956676946448443553574619906976478926848692873900859324;

		// 3.0 / ( 16.0 * pi )
		const float THREE_OVER_SIXTEENPI = 0.05968310365946075;
		// 1.0 / ( 4.0 * pi )
		const float ONE_OVER_FOURPI = 0.07957747154594767;

		float rayleighPhase( float cosTheta ) {
			return THREE_OVER_SIXTEENPI * ( 1.0 + pow( cosTheta, 2.0 ) );
		}

		float hgPhase( float cosTheta, float g ) {
			float g2 = pow( g, 2.0 );
			float inverse = 1.0 / pow( 1.0 - 2.0 * g * cosTheta + g2, 1.5 );
			return ONE_OVER_FOURPI * ( ( 1.0 - g2 ) * inverse );
		}

		void main() {

			vec3 direction = normalize( vWorldPosition - cameraPosition );

			// optical length
			// cutoff angle at 90 to avoid singularity in next formula.
			float zenithAngle = acos( max( 0.0, dot( up, direction ) ) );
			float inverse = 1.0 / ( cos( zenithAngle ) + 0.15 * pow( 93.885 - ( ( zenithAngle * 180.0 ) / pi ), -1.253 ) );
			float sR = rayleighZenithLength * inverse;
			float sM = mieZenithLength * inverse;

			// combined extinction factor
			vec3 Fex = exp( -( vBetaR * sR + vBetaM * sM ) );

			// in scattering
			float cosTheta = dot( direction, vSunDirection );

			float rPhase = rayleighPhase( cosTheta * 0.5 + 0.5 );
			vec3 betaRTheta = vBetaR * rPhase;

			float mPhase = hgPhase( cosTheta, mieDirectionalG );
			vec3 betaMTheta = vBetaM * mPhase;

			vec3 Lin = pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * ( 1.0 - Fex ), vec3( 1.5 ) );
			Lin *= mix( vec3( 1.0 ), pow( vSunE * ( ( betaRTheta + betaMTheta ) / ( vBetaR + vBetaM ) ) * Fex, vec3( 1.0 / 2.0 ) ), clamp( pow( 1.0 - dot( up, vSunDirection ), 5.0 ), 0.0, 1.0 ) );

			// nightsky
			float theta = acos( direction.y ); // elevation --> y-axis, [-pi/2, pi/2]
			float phi = atan( direction.z, direction.x ); // azimuth --> x-axis [-pi/2, pi/2]
			vec2 uv = vec2( phi, theta ) / vec2( 2.0 * pi, pi ) + vec2( 0.5, 0.0 );
			vec3 L0 = vec3( 0.1 ) * Fex;

			// composition + solar disc
			float sundisk = smoothstep( sunAngularDiameterCos, sunAngularDiameterCos + 0.00002, cosTheta );
			L0 += ( vSunE * 19000.0 * Fex ) * sundisk;

			vec3 texColor = ( Lin + L0 ) * 0.04 + vec3( 0.0, 0.0003, 0.00075 );

			vec3 retColor = pow( texColor, vec3( 1.0 / ( 1.2 + ( 1.2 * vSunfade ) ) ) );

			gl_FragColor = vec4( retColor, 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var ft=new V(.55,.52,.66).normalize();function pt(e,t,{shadowExtent:n=60,shadowCenter:r=new V(0,0,10)}={}){let i=new dt;i.scale.setScalar(4e3);let a=i.material.uniforms;a.turbidity.value=2.4,a.rayleigh.value=1.05,a.mieCoefficient.value=.004,a.mieDirectionalG.value=.82,a.sunPosition.value.copy(ft),t.add(i);{let e=K(512,404,4,7),n=je(512),r=n.getContext(`2d`),a=r.createImageData(512,512);for(let t=0;t<262144;t++){let n=e[t]*255;a.data[t*4]=n,a.data[t*4+1]=n,a.data[t*4+2]=n,a.data[t*4+3]=255}r.putImageData(a,0,0);let o=new R(n);o.wrapS=o.wrapT=be;let s=new f(new M(1200,48,24),new U({side:1,transparent:!0,depthWrite:!1,fog:!1,uniforms:{map:{value:o},sunDir:{value:ft},time:{value:0},cover:{value:0},dark:{value:0},flash:{value:0},horizon:{value:new G(11846351)}},vertexShader:`varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform sampler2D map; uniform vec3 sunDir, horizon; uniform float time, cover, dark, flash; varying vec3 vDir;
        void main(){
          vec3 d = normalize(vDir); if (d.y < 0.0) discard;
          vec2 p = d.xz / (d.y + 0.1) * 0.3 + vec2(time * 0.003 * (1.0 + cover * 2.0), 0.0);
          float a = texture2D(map, p).r, b2 = texture2D(map, p * 2.7 + 0.3).r;
          float th = mix(0.49, 0.2, cover);
          float dens = smoothstep(th, th + mix(0.11, 0.32, cover), a * 0.75 + b2 * 0.25);
          dens = mix(dens, 1.0, smoothstep(0.7, 1.0, cover) * 0.92);
          float lit = texture2D(map, p + sunDir.xz * 0.012).r * 0.72 + b2 * 0.28;
          float shade = clamp(1.0 - (lit - 0.5) * 2.2, 0.0, 1.0);
          float sunAmt = pow(max(dot(d, sunDir), 0.0), 6.0) * (1.0 - cover);
          vec3 hi = mix(vec3(2.6, 2.5, 2.35), vec3(1.25, 1.28, 1.32), cover) * (1.0 - dark * 0.6);
          vec3 lo = mix(vec3(0.5, 0.55, 0.64), vec3(0.62, 0.66, 0.71), cover) * (1.0 - dark * 0.62);
          vec3 col = mix(lo, hi, mix(shade, 0.5 + (shade - 0.5) * 0.6, cover)) + vec3(1.2, 0.9, 0.6) * sunAmt * 0.5;
          col += flash * vec3(1.7, 1.8, 2.2) * (0.35 + 0.65 * (1.0 - shade));
          col = mix(horizon, col, mix(1.0, smoothstep(0.0, 0.3, d.y), cover));   // overcast sky dissolves into haze
          gl_FragColor = vec4(col, dens * mix(smoothstep(0.01, 0.16, d.y), 1.0, cover) * mix(0.95, 1.0, cover));
        }`}));s.renderOrder=-1,s.frustumCulled=!1,s.name=`clouds`,t.add(s),i.userData.clouds=s}let o=new F(e),s=new pe,c=i.clone();s.add(c),t.environment=o.fromScene(s,.02).texture,t.environmentIntensity=.55,t.fog=new g(11846351,.0042);let l=new se(16773340,3.6);l.position.copy(r).addScaledVector(ft,120),l.target.position.copy(r),l.castShadow=!0,l.shadow.mapSize.set(4096,4096);let u=l.shadow.camera;u.left=-n,u.right=n,u.top=n,u.bottom=-n,u.near=10,u.far=260,l.shadow.bias=-2e-4,l.shadow.normalBias=.04,l.shadow.radius=2.5,t.add(l,l.target);let p=new d(12572402,7035464,.55);t.add(p);let m=new se(16763296,.5);return m.position.set(-ft.x,-.35,-ft.z).multiplyScalar(100),m.castShadow=!1,t.add(m),{sky:i,sun:l,hemi:p,bounce:m,pmrem:o,sunDir:ft,clouds:i.userData.clouds}}var mt=class extends f{constructor(e,t={}){super(e),this.isWater=!0;let r=this,i=t.textureWidth===void 0?512:t.textureWidth,a=t.textureHeight===void 0?512:t.textureHeight,o=t.clipBias===void 0?0:t.clipBias,s=t.alpha===void 0?1:t.alpha,c=t.time===void 0?0:t.time,l=t.waterNormals===void 0?null:t.waterNormals,d=t.sunDirection===void 0?new V(.70707,.70707,0):t.sunDirection,f=new G(t.sunColor===void 0?16777215:t.sunColor),p=new G(t.waterColor===void 0?8355711:t.waterColor),m=t.eye===void 0?new V(0,0,0):t.eye,g=t.distortionScale===void 0?20:t.distortionScale,_=t.side===void 0?0:t.side,v=t.fog!==void 0&&t.fog,y=new ge,b=new V,x=new V,S=new V,C=new u,w=new V(0,0,-1),T=new n,E=new V,O=new V,k=new n,ee=new u,A=new le,te=new h(i,a),ne={name:`MirrorShader`,uniforms:D.merge([Ce.fog,Ce.lights,{normalSampler:{value:null},mirrorSampler:{value:null},alpha:{value:1},time:{value:0},size:{value:1},distortionScale:{value:20},textureMatrix:{value:new u},sunColor:{value:new G(8355711)},sunDirection:{value:new V(.70707,.70707,0)},eye:{value:new V},waterColor:{value:new G(5592405)}}]),vertexShader:`
				uniform mat4 textureMatrix;
				uniform float time;

				varying vec4 mirrorCoord;
				varying vec4 worldPosition;

				#include <common>
				#include <fog_pars_vertex>
				#include <shadowmap_pars_vertex>
				#include <logdepthbuf_pars_vertex>

				void main() {
					mirrorCoord = modelMatrix * vec4( position, 1.0 );
					worldPosition = mirrorCoord.xyzw;
					mirrorCoord = textureMatrix * mirrorCoord;
					vec4 mvPosition =  modelViewMatrix * vec4( position, 1.0 );
					gl_Position = projectionMatrix * mvPosition;

				#include <beginnormal_vertex>
				#include <defaultnormal_vertex>
				#include <logdepthbuf_vertex>
				#include <fog_vertex>
				#include <shadowmap_vertex>
			}`,fragmentShader:`
				uniform sampler2D mirrorSampler;
				uniform float alpha;
				uniform float time;
				uniform float size;
				uniform float distortionScale;
				uniform sampler2D normalSampler;
				uniform vec3 sunColor;
				uniform vec3 sunDirection;
				uniform vec3 eye;
				uniform vec3 waterColor;

				varying vec4 mirrorCoord;
				varying vec4 worldPosition;

				vec4 getNoise( vec2 uv ) {
					vec2 uv0 = ( uv / 103.0 ) + vec2(time / 17.0, time / 29.0);
					vec2 uv1 = uv / 107.0-vec2( time / -19.0, time / 31.0 );
					vec2 uv2 = uv / vec2( 8907.0, 9803.0 ) + vec2( time / 101.0, time / 97.0 );
					vec2 uv3 = uv / vec2( 1091.0, 1027.0 ) - vec2( time / 109.0, time / -113.0 );
					vec4 noise = texture2D( normalSampler, uv0 ) +
						texture2D( normalSampler, uv1 ) +
						texture2D( normalSampler, uv2 ) +
						texture2D( normalSampler, uv3 );
					return noise * 0.5 - 1.0;
				}

				void sunLight( const vec3 surfaceNormal, const vec3 eyeDirection, float shiny, float spec, float diffuse, inout vec3 diffuseColor, inout vec3 specularColor ) {
					vec3 reflection = normalize( reflect( -sunDirection, surfaceNormal ) );
					float direction = max( 0.0, dot( eyeDirection, reflection ) );
					specularColor += pow( direction, shiny ) * sunColor * spec;
					diffuseColor += max( dot( sunDirection, surfaceNormal ), 0.0 ) * sunColor * diffuse;
				}

				#include <common>
				#include <packing>
				#include <bsdfs>
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <lights_pars_begin>
				#include <shadowmap_pars_fragment>
				#include <shadowmask_pars_fragment>

				void main() {

					#include <logdepthbuf_fragment>
					vec4 noise = getNoise( worldPosition.xz * size );
					vec3 surfaceNormal = normalize( noise.xzy * vec3( 1.5, 1.0, 1.5 ) );

					vec3 diffuseLight = vec3(0.0);
					vec3 specularLight = vec3(0.0);

					vec3 worldToEye = eye-worldPosition.xyz;
					vec3 eyeDirection = normalize( worldToEye );
					sunLight( surfaceNormal, eyeDirection, 100.0, 2.0, 0.5, diffuseLight, specularLight );

					float distance = length(worldToEye);

					vec2 distortion = surfaceNormal.xz * ( 0.001 + 1.0 / distance ) * distortionScale;
					vec3 reflectionSample = vec3( texture2D( mirrorSampler, mirrorCoord.xy / mirrorCoord.w + distortion ) );

					float theta = max( dot( eyeDirection, surfaceNormal ), 0.0 );
					float rf0 = 0.3;
					float reflectance = rf0 + ( 1.0 - rf0 ) * pow( ( 1.0 - theta ), 5.0 );
					vec3 scatter = max( 0.0, dot( surfaceNormal, eyeDirection ) ) * waterColor;
					vec3 albedo = mix( ( sunColor * diffuseLight * 0.3 + scatter ) * getShadowMask(), ( vec3( 0.1 ) + reflectionSample * 0.9 + reflectionSample * specularLight ), reflectance);
					vec3 outgoingLight = albedo;
					gl_FragColor = vec4( outgoingLight, alpha );

					#include <tonemapping_fragment>
					#include <colorspace_fragment>
					#include <fog_fragment>	
				}`},j=new U({name:ne.name,uniforms:D.clone(ne.uniforms),vertexShader:ne.vertexShader,fragmentShader:ne.fragmentShader,lights:!0,side:_,fog:v});j.uniforms.mirrorSampler.value=te.texture,j.uniforms.textureMatrix.value=ee,j.uniforms.alpha.value=s,j.uniforms.time.value=c,j.uniforms.normalSampler.value=l,j.uniforms.sunColor.value=f,j.uniforms.waterColor.value=p,j.uniforms.sunDirection.value=d,j.uniforms.distortionScale.value=g,j.uniforms.eye.value=m,r.material=j,r.onBeforeRender=function(e,t,n){if(x.setFromMatrixPosition(r.matrixWorld),S.setFromMatrixPosition(n.matrixWorld),C.extractRotation(r.matrixWorld),b.set(0,0,1),b.applyMatrix4(C),E.subVectors(x,S),E.dot(b)>0)return;E.reflect(b).negate(),E.add(x),C.extractRotation(n.matrixWorld),w.set(0,0,-1),w.applyMatrix4(C),w.add(S),O.subVectors(x,w),O.reflect(b).negate(),O.add(x),A.position.copy(E),A.up.set(0,1,0),A.up.applyMatrix4(C),A.up.reflect(b),A.lookAt(O),A.far=n.far,A.updateMatrixWorld(),A.projectionMatrix.copy(n.projectionMatrix),ee.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),ee.multiply(A.projectionMatrix),ee.multiply(A.matrixWorldInverse),y.setFromNormalAndCoplanarPoint(b,x),y.applyMatrix4(A.matrixWorldInverse),T.set(y.normal.x,y.normal.y,y.normal.z,y.constant);let i=A.projectionMatrix;k.x=(Math.sign(T.x)+i.elements[8])/i.elements[0],k.y=(Math.sign(T.y)+i.elements[9])/i.elements[5],k.z=-1,k.w=(1+i.elements[10])/i.elements[14],T.multiplyScalar(2/T.dot(k)),i.elements[2]=T.x,i.elements[6]=T.y,i.elements[10]=T.z+1-o,i.elements[14]=T.w,m.setFromMatrixPosition(n.matrixWorld);let a=e.getRenderTarget(),s=e.xr.enabled,c=e.shadowMap.autoUpdate;r.visible=!1,e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,e.setRenderTarget(te),e.state.buffers.depth.setMask(!0),e.autoClear===!1&&e.clear(),e.render(t,A),r.visible=!0,e.xr.enabled=s,e.shadowMap.autoUpdate=c,e.setRenderTarget(a);let l=n.viewport;l!==void 0&&e.state.viewport(l)}}},ht=new Map;function gt({kind:e=`home`,lit:t=!1,tint:n=16767400}={}){let r=e+t+n;if(ht.has(r))return ht.get(r);let i=e===`shop`,a=new U({fog:!0,uniforms:D.merge([Ce.fog,{uPad:{value:i?.35:1.6},uDrop:{value:i?.5:.85},uRise:{value:i?.55:.45},uDepth:{value:i?6.5:4.2},uLit:{value:+!!t},uShop:{value:+!!i},uTint:{value:new G(n)}}]),vertexShader:`
      varying vec3 vWPos; varying vec3 vN; varying vec2 vUv;
      #include <fog_pars_vertex>
      void main(){
        vUv = uv; vN = normalize(mat3(modelMatrix) * normal);
        vec4 wp = modelMatrix * vec4(position, 1.0); vWPos = wp.xyz;
        vec4 mvPosition = viewMatrix * wp; gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }`,fragmentShader:`
      uniform float uPad, uDrop, uRise, uDepth, uLit, uShop; uniform vec3 uTint;
      varying vec3 vWPos; varying vec3 vN; varying vec2 vUv;
      #include <common>
      #include <fog_pars_fragment>
      float h1(float n){ return fract(sin(n * 127.1) * 43758.5453); }
      float h2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      vec3 pal(float t){ return 0.55 + 0.45 * cos(6.2831 * (t + vec3(0.0, 0.33, 0.67))); }
      void main(){
        vec3 N = normalize(vN);
        if (abs(N.y) > 0.5) { gl_FragColor = vec4(vec3(0.004), 1.0); return; }
        vec3 T = normalize(cross(vec3(0.0, 1.0, 0.0), N)), B = vec3(0.0, 1.0, 0.0);
        vec3 dPx = dFdx(vWPos), dPy = dFdy(vWPos); vec2 dUx = dFdx(vUv), dUy = dFdy(vUv);
        float W = abs(dUx.x) > abs(dUy.x) ? dot(dPx, T) / dUx.x : dot(dPy, T) / (dUy.x + 1e-9);
        float H = abs(dUx.y) > abs(dUy.y) ? dot(dPx, B) / dUx.y : dot(dPy, B) / (dUy.y + 1e-9);
        float px = (W > 0.0 ? vUv.x : 1.0 - vUv.x) * abs(W), py = (H > 0.0 ? vUv.y : 1.0 - vUv.y) * abs(H);
        W = clamp(abs(W), 0.2, 60.0); H = clamp(abs(H), 0.2, 12.0);
        vec3 O = vWPos - T * px - B * py;                       // pane corner: constant per window
        float id = h2(floor(O.xz * 2.0 + 0.5) + floor(O.y * 2.0 + 0.5) * 17.0);
        // wide shopfronts are split into bays
        float bays = uShop > 0.5 ? max(1.0, floor(W / 5.5 + 0.5)) : 1.0, bw = W / bays, bay = floor(px / bw);
        px -= bay * bw; id = fract(id + bay * 0.37);
        vec3 V = normalize(vWPos - cameraPosition);
        vec3 o = vec3(px, py, 0.0), d = vec3(dot(V, T), dot(V, B), max(1e-4, -dot(V, N)));
        float x0 = -uPad, x1 = bw + uPad, y0 = -uDrop, y1 = H + uRise, D = uDepth * (0.8 + id * 0.5);
        float tx = d.x > 0.0 ? (x1 - o.x) / d.x : (x0 - o.x) / min(d.x, -1e-5);
        float ty = d.y > 0.0 ? (y1 - o.y) / d.y : (y0 - o.y) / min(d.y, -1e-5);
        float tz = D / d.z, t = min(tx, min(ty, tz));
        vec3 p = o + d * t;
        vec3 wallC = mix(vec3(0.72, 0.7, 0.65), pal(id * 3.7) * 0.4 + 0.3, step(0.6, h1(id * 9.1)) * 0.45);
        vec3 col; float ao = 1.0;
        if (t == tz) {                                           // back wall
          col = wallC;
          vec2 q = vec2(p.x - x0, p.y - y0);
          if (uShop > 0.5) {                                     // shelving full of stock
            float sh = 0.44, row = floor(q.y / sh), fy = fract(q.y / sh);
            float cw = 0.16 + 0.2 * h1(row + id * 31.0), cell = floor(q.x / cw), fx = fract(q.x / cw);
            float hgt = 0.45 + 0.45 * h2(vec2(cell, row) + id * 13.0);
            vec3 item = pal(h2(vec2(cell, row * 7.0) + id * 5.0)) * (0.35 + 0.5 * h2(vec2(cell * 3.0, row)));
            item = mix(item, vec3(0.52, 0.4, 0.28), 0.5);
            item = mix(item, vec3(0.75, 0.72, 0.66), step(0.72, h2(vec2(cell, row) + 3.3)));
            float isItem = step(0.12, fy) * step(fy, 0.12 + hgt * 0.8) * step(0.08, fx) * step(fx, 0.92) * step(q.y, y1 - y0 - 0.5) * step(0.3, q.y);
            col = mix(vec3(0.16, 0.12, 0.09), item, isItem);
            col = mix(col, vec3(0.3, 0.22, 0.15), step(fy, 0.07));   // shelf boards
          } else {
            float kindR = h1(id * 5.3), cx = (x1 - x0) * (0.3 + 0.4 * h1(id * 2.1));
            if (kindR < 0.4) {                                   // bookcase
              vec2 bq = q - vec2(cx - 0.6, 0.0);
              if (bq.x > 0.0 && bq.x < 1.2 && bq.y < 2.05) {
                float row = floor(bq.y / 0.34), fy = fract(bq.y / 0.34), cell = floor(bq.x / 0.045), hh = 0.6 + 0.35 * h2(vec2(cell, row));
                col = mix(vec3(0.2, 0.14, 0.09), pal(h2(vec2(cell, row + id))) * 0.5, step(0.1, fy) * step(fy, hh) * step(0.15, h2(vec2(cell * 1.7, row))));
              }
            } else if (kindR < 0.75) {                           // framed picture
              vec2 fq = abs(q - vec2(cx, 1.55 + uDrop * 0.3)) - vec2(0.42, 0.3);
              float fr = max(fq.x, fq.y);
              if (fr < 0.0) col = fr > -0.04 ? vec3(0.12, 0.09, 0.06) : pal(id * 7.0 + q.y * 0.4) * 0.45 + 0.1 * h2(floor(q * 14.0));
            } else {                                             // doorway to a darker hall
              vec2 dq = q - vec2(cx, 0.0);
              if (abs(dq.x) < 0.42 && dq.y < 2.1) col = vec3(0.05, 0.045, 0.04) + 0.04 * step(abs(dq.x), 0.38);
            }
            col = mix(col, vec3(0.85), step(q.y, 0.1) * 0.5);    // skirting
          }
          ao *= smoothstep(0.0, 0.5, min(min(p.x - x0, x1 - p.x), min(p.y - y0, y1 - p.y)));
        } else if (t == ty && d.y < 0.0) {                       // floor: planks or tiles
          vec2 f = vec2(p.x - x0, p.z);
          if (uShop > 0.5 && h1(id * 4.4) > 0.5) { vec2 c = floor(f / 0.45); col = mix(vec3(0.42, 0.4, 0.37), vec3(0.2, 0.2, 0.2), mod(c.x + c.y, 2.0)); }
          else { float pl = floor(f.x / 0.14); col = vec3(0.34, 0.23, 0.14) * (0.75 + 0.4 * h1(pl + id * 3.0)) * (0.92 + 0.08 * step(0.04, fract(f.y / 1.3 + h1(pl)))); }
          ao *= smoothstep(0.0, 0.6, min(min(p.x - x0, x1 - p.x), D - p.z));
        } else if (t == ty) {                                    // ceiling with downlights
          col = vec3(0.8, 0.79, 0.76);
          vec2 c = fract(vec2(p.x - x0, p.z) / 1.4) - 0.5;
          col += uLit * smoothstep(0.12, 0.05, length(c)) * 3.0;
          ao *= smoothstep(0.0, 0.5, min(min(p.x - x0, x1 - p.x), D - p.z));
        } else {                                                 // side walls
          col = wallC * 0.92;
          if (uShop > 0.5 && p.y - y0 < y1 - y0 - 0.6 && p.z > 0.5) {
            float sh = 0.44, row = floor((p.y - y0) / sh), fy = fract((p.y - y0) / sh), cell = floor(p.z / 0.22), fx = fract(p.z / 0.22);
            float side = step(0.0, d.x);
            vec3 item = pal(h2(vec2(cell + side * 40.0, row * 3.0) + id * 9.0)) * 0.5;
            item = mix(item, vec3(0.52, 0.4, 0.28), 0.5);
            item = mix(item, vec3(0.7, 0.68, 0.62), step(0.6, h2(vec2(cell, row + side) + 1.7)));
            float hgt = 0.4 + 0.45 * h2(vec2(cell + side * 9.0, row) + id);
            col = mix(vec3(0.16, 0.12, 0.09), item, step(0.12, fy) * step(fy, 0.12 + hgt * 0.8) * step(0.1, fx) * step(fx, 0.9));
            col = mix(col, vec3(0.3, 0.22, 0.15), step(fy, 0.07));
          }
          col = mix(col, vec3(0.85), step(p.y - y0, 0.1) * 0.5);
          ao *= smoothstep(0.0, 0.5, min(min(p.y - y0, y1 - p.y), D - p.z));
        }
        // one furniture block: shop counter or a sofa/table
        vec3 bmin = vec3(x0 + (x1 - x0) * (0.12 + 0.3 * h1(id * 6.6)), y0, 1.3 + 1.2 * h1(id * 8.8));
        vec3 bmax = bmin + (uShop > 0.5 ? vec3(1.9, 1.0, 0.7) : vec3(1.7, 0.72, 0.85));
        vec3 ta = (bmin - o) / d, tb = (bmax - o) / d, tmn = min(ta, tb), tmx = max(ta, tb);
        float tn = max(max(tmn.x, tmn.y), tmn.z), tf = min(min(tmx.x, tmx.y), tmx.z);
        if (tn < tf && tn > 0.0 && tn < t) {
          t = tn; p = o + d * t;
          bool top = tmn.y > tmn.x && tmn.y > tmn.z;
          vec3 fc = uShop > 0.5 ? vec3(0.3, 0.2, 0.12) : pal(id * 5.5) * 0.3 + 0.12;
          col = fc * (top ? 1.25 : 0.75); ao = 1.0;
        }
        // lighting: daylight falls off from the window; lit rooms glow warm
        float day = (0.42 * exp(-p.z * 0.55) + 0.05) * (0.6 + 0.4 * ao) * (uShop > 0.5 ? 0.8 : 0.3); // by day, rooms read dark behind the glass
        float lamp = uLit * (uShop > 0.5 ? 0.42 : 0.5) * (0.5 + 0.5 * ao) * (0.75 + 0.25 * exp(-p.z * 0.2));
        vec3 warm = mix(vec3(1.0, 0.9, 0.76), uTint, 0.22);
        vec3 c = col * (vec3(0.8, 0.88, 1.0) * day + warm * lamp);
        gl_FragColor = vec4(c, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        #include <fog_fragment>
      }`});return ht.set(r,a),a}function _t(e,t,n,r,i,a,o=[],{depth:s=.3,zFront:c=0,outline:l=null}={}){let u=new ie;if(l){u.moveTo(l[0][0],l[0][1]);for(let e=1;e<l.length;e++)u.lineTo(l[e][0],l[e][1]);u.closePath()}else u.moveTo(n,i),u.lineTo(r,i),u.lineTo(r,a),u.lineTo(n,a),u.closePath();for(let e of o)u.holes.push(vt(e));let d=new ae(u,{depth:s,bevelEnabled:!1,curveSegments:10});e.add(d,t,W(0,0,c-s))}function vt({x:e,y:t,w:n,h:r,arch:i=0}){let a=new ye,o=e-n/2,s=e+n/2;if(a.moveTo(o,t),a.lineTo(s,t),i>0){let c=t+r-i;a.lineTo(s,c);let l=(n*n/4+i*i)/(2*i),u=t+r-l,d=Math.atan2(c-u,s-e),f=Math.atan2(c-u,o-e);a.absarc(e,u,l,d,f,!1)}else a.lineTo(s,t+r),a.lineTo(o,t+r);return a.closePath(),a}function yt(e,{x:t,y:n,w:r,h:i,z:a=0,recess:o=.1,frame:s=q.paintCream,style:c={},sill:l=!0,sillMat:u=null,curtains:d=0,lit:f=!1,arch:p=0}){let m=a-o,h=.075,g=.11,_={transom:.28,mullion:!0,mullionTop:!1,bars:[],...c};if(e.box(s,t-r/2+h/2,n+i/2,m-g/2,h,i,g),e.box(s,t+r/2-h/2,n+i/2,m-g/2,h,i,g),e.box(s,t,n+h/2,m-g/2,r-2*h,h,g),p>0){let a=(r*r/4+p*p)/(2*p),o=n+i-a,c=Math.atan2(n+i-p-o,r/2),l=Math.PI-c;for(let n=0;n<10;n++){let r=c+(n+.5)/10*(l-c),i=a*(l-c)/10+.01;e.add(new I(i,h,g),s,W(t+Math.cos(r)*(a-h/2),o+Math.sin(r)*(a-h/2),m-g/2,0,0,r-Math.PI/2))}}else e.box(s,t,n+i-h/2,m-g/2,r-2*h,h,g);let v=r-2*h,y=i-2*h-p,b=n+h,x=.05,S=.06,C=m-.035,w=y;if(_.transom>0&&(w=y*(1-_.transom),e.box(s,t,b+w,m-g/2+.01,v,h*.9,.13),_.mullionTop&&e.box(s,t,b+w+(y-w)/2,C-S/2,x,y-w,S)),_.cols){for(let n=1;n<_.cols;n++)e.box(s,t-v/2+v*n/_.cols,b+w/2,C-S/2,.03,w,S*.7);for(let n=1;n<(_.rows||1);n++)e.box(s,t,b+w*n/_.rows,C-S/2,v,.03,S*.7)}if(_.mullion){e.box(s,t,b+w/2,C-S/2,x*1.4,w,S);for(let n of[-1,1]){let r=t+n*v/4;e.box(s,r-n*(v/4-x/2-.035),b+w/2,C-S/2,x,w,S*.8)}}e.box(s,t,b+x/2,C-S/2,v,x,S*.8);for(let n of _.bars)e.box(s,t,b+w*n,C-S/2+.005,v,.035,S*.7);let T=C-S*.6;e.add(new B(v,y+p),q.glass,W(t,b+(y+p)/2,T),{worldUV:!1});let E=T-.22;if(e.add(new B(r,i),gt({kind:`home`,lit:f}),W(t,n+i/2,E),{worldUV:!1}),d===1)for(let n of[-1,1])e.add(bt(v*.2,y*.98),q.curtain,W(t+n*v*.39,b+y*.5,T-.1),{worldUV:!1});else if(d===2)e.add(bt(v,w*.55),q.curtain,W(t,b+w*.28,T-.08),{worldUV:!1});else if(d===3)e.add(bt(v,y),q.curtain,W(t,b+y/2,T-.1),{worldUV:!1});else if(d===4)for(let n of[-1,1])e.add(bt(v*.16,y*.98),q.curtainOchre,W(t+n*v*.41,b+y*.5,T-.1),{worldUV:!1});if(l){let i=u||s;e.box(i,t,n-.035,a-o/2+.05,r+.12,.07,o+.14)}}function bt(e,t){let n=Math.max(4,Math.round(e/.05)),r=new B(e,t,n,1),i=r.attributes.position;for(let e=0;e<i.count;e++)i.setZ(e,Math.sin(i.getX(e)/.05*Math.PI)*.012);return r.computeVertexNormals(),r}function xt(e,t,n,r,i=0,a=.24,o=q.brickSoldier){e.box(o,t,n+a/2,i+.004,r+.16,a,.02)}function St(e,t,n,r=0){e.box(q.iron,t,n,r+.02,.035,.36,.035),e.box(q.iron,t,n+.02,r+.035,.07,.07,.03)}function Ct(e,t,n,r,i,a,o,{ends:s=!0}={}){let c=i;for(let[i,l]of o){let o=s?l:0;e.box(t,(n+r)/2,c+i/2,a+l/2-.05,r-n+2*o*.6,i,l+.1),c+=i}return c}function wt(e,t,n,r,i,a,{size:o=.05,gap:s=.05,h:c=.06,proj:l=.05}={}){let u=Math.floor((r-n+s)/(o+s)),d=(n+r)/2-(u-1)*(o+s)/2;for(let n=0;n<u;n++)e.box(t,d+n*(o+s),i+c/2,a+l/2,o,c,l)}function Tt(e,t,n,r,i=.02,a=8){let o=new V(...n),s=new V(...r),c=o.distanceTo(s),l=new E(i,i,c,a,1),d=new u,f=new de().setFromUnitVectors(new V(0,1,0),s.clone().sub(o).normalize());d.compose(o.clone().add(s).multiplyScalar(.5),f,new V(1,1,1)),e.add(l,t,d,{worldUV:!1})}function Et(e,t,n,r,i,a,o,s){let c=r-n,l=(n+r)/2,u=a-i,d=Math.hypot(c/2,u),f=Math.atan2(u,c/2),p=o-s;for(let n of[-1,1])e.add(new I(d+.1,.08,p),t,W(l+n*c/4,i+u/2,(o+s)/2,0,0,-n*f))}function Dt(e,t,n,r,i,a,o,s,c=(r-n)*.75){let l=(n+r)/2,u=[n,i,o],d=[r,i,o],f=[n,i,s],p=[r,i,s],h=[l,a,Math.max(o-c,s+.5)],g=[l,a,s],_=[[u,h,g],[u,g,f],[d,g,h],[d,p,g],[u,d,h]],v=[],y=new V,b=new V,x=new V;for(let[e,t,n]of _)y.set(...e),b.set(...t),x.set(...n),b.clone().sub(y).cross(x.clone().sub(y)).y<0?v.push(...e,...n,...t):v.push(...e,...t,...n);let S=new H;S.setAttribute(`position`,new m(v,3)),S.computeVertexNormals(),e.add(S,t,null)}var J={W:4.6,H:14.1,depth:13,yP:1.4,door:{x:-1.35,w:1.2,h:2.65},stoop:{x0:-1.95,x1:-.75,landing:.5,tread:.27,riser:.2,n:6},well:{x0:-.45,x1:2.25,z0:0,z1:1.25,floor:-1.15}},Ot=e=>new A(e),kt;function At(){if(kt)return kt;let e=je(256,200),t=e.getContext(`2d`);t.fillStyle=`#f4f2ea`,t.fillRect(0,0,256,200),t.fillStyle=`#16245c`,t.beginPath(),t.roundRect(10,10,236,180,14),t.fill(),t.strokeStyle=`#f4f2ea`,t.lineWidth=5,t.beginPath(),t.roundRect(22,22,212,156,8),t.stroke(),t.fillStyle=`#f7f5ee`,t.font=`bold 118px Georgia, "Times New Roman", serif`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(`171`,128,106);let n=new R(e);n.colorSpace=P,n.anisotropy=8;let r=je(512,300),i=r.getContext(`2d`);i.fillStyle=`#0b0b0c`,i.fillRect(0,0,512,300),i.strokeStyle=`#c9b458`,i.lineWidth=9,i.beginPath(),i.ellipse(270,140,170,40,-.06,.25*Math.PI,1.9*Math.PI),i.stroke(),i.fillStyle=`#e4d36a`,i.save(),i.translate(250,132),i.rotate(.6),i.fillRect(-20,-20,40,40),i.restore(),i.fillStyle=`#8f8a70`;for(let e=0;e<13;e++)i.fillRect(120+e*22,222,15,12);let a=new R(r);a.colorSpace=P,a.anisotropy=8;let o=je(128,180),s=o.getContext(`2d`);s.fillStyle=`#9da2a6`,s.fillRect(0,0,128,180),s.fillStyle=`#1b1d20`,s.fillRect(14,12,100,44),s.fillStyle=`#5d6165`;for(let e=0;e<4;e++)for(let t=0;t<3;t++)s.beginPath(),s.roundRect(18+t*33,68+e*27,26,20,3),s.fill();let c=new R(o);return c.colorSpace=P,kt={plate:Ot({map:n,roughness:.2}),plaque:Ot({map:a,roughness:.35}),intercom:Ot({map:c,roughness:.4,metalness:.7}),transomPanel:Ot({color:9345180,roughness:.5}),lamp:Ot({color:16773584,emissive:16763264,emissiveIntensity:3}),runner:Ot({color:5643803,roughness:.95})},kt}var jt=(e,t,n=24)=>new E(e,e,t,n).rotateX(Math.PI/2);function Mt(e,t,n,r,i,a=.085){e.add(jt(a,.02),t,W(n,r,i+.01),{worldUV:!1});for(let o=0;o<8;o++){let s=o/8*Math.PI*2;e.add(new M(a*.3,8,6),t,W(n+Math.cos(s)*a*.55,r+Math.sin(s)*a*.55,i+.02,0,0,0,1,1,.5),{worldUV:!1})}e.add(new M(a*.3,10,8),t,W(n,r,i+.025,0,0,0,1,1,.7),{worldUV:!1})}function Nt(e,t,n,r,i,a,o=.2,s=4){e.box(t,n,(r+i)/2,a+.015,o,i-r,.03);let c=o/(s*2-1)*.9;for(let l=0;l<s;l++){let u=n-o/2+c/2+.01+l*((o-c-.02)/(s-1));e.add(new E(c/2,c/2,i-r-.08,8,1,!1,-Math.PI/2,Math.PI).rotateY(Math.PI/2),t,W(u,(r+i)/2,a+.03),{worldUV:!1})}}function Pt(){At();let e=new ve,t=q.paintDoorGreen,n=1.14,r=2.6;e.box(t,n/2,r/2,-.06/2,n,r,.06,{worldUV:!1});let i=(n,r,i,a,o=.045,s=.03)=>{e.box(t,(n+r)/2,i+o/2,s/2,r-n,o,s,{worldUV:!1}),e.box(t,(n+r)/2,a-o/2,s/2,r-n,o,s,{worldUV:!1}),e.box(t,n+o/2,(i+a)/2,s/2,o,a-i,s,{worldUV:!1}),e.box(t,r-o/2,(i+a)/2,s/2,o,a-i,s,{worldUV:!1})};for(let t of[.31,.83]){let n=t-.21,r=t+.21;i(n-.035,r+.035,.945,2.5050000000000003,.03,.022),i(n,r,.98,2.47,.04,.04),e.add(new B(r-n-.06,1.4300000000000002),q.lattice,W(t,3.45/2,.008));let a=3.45/2+.05;e.add(jt(.085,.02,20),q.iron,W(t,a,.02,0,0,0,.8,1.45,1),{worldUV:!1}),e.add(new T(.085,.012,6,20),q.iron,W(t,a,.03,0,0,0,.8,1.45,1),{worldUV:!1}),e.add(new M(.04,10,8),q.iron,W(t,a,.03,0,0,0,.8,1.3,.6),{worldUV:!1});for(let n of[-1,1])e.add(new M(.022,8,6),q.iron,W(t,a+n*.15,.025,0,0,0,1,1.4,.6),{worldUV:!1})}i(.1,1.04,.66,.9,.03,.025),e.box(q.brass,.57,.78,.03,.36,.085,.012,{worldUV:!1}),e.box(q.paintBlack,.57,.775,.037,.28,.035,.008,{worldUV:!1});for(let t of[-1,1])e.add(new M(.02,8,6),q.brass,W(.57+t*.2,.78,.035),{worldUV:!1});i(.08,1.06,.08,.6,.05,.04),i(.17,.97,.16,.52,.035,.03),e.box(t,.57,.34,.012,.66,.24,.024,{worldUV:!1});for(let n of[-1,1])for(let r of[-1,1])e.add(new M(.02,8,6),t,W(.57+n*.28,.34+r*.08,.026,0,0,0,1,1,.6),{worldUV:!1});e.box(q.paintWhite,1.09,2.02,.006,.04,.09,.012,{worldUV:!1}),e.box(q.steel,1.09,.5,.006,.04,.09,.012,{worldUV:!1}),e.add(jt(.03,.03,16),q.steel,W(1.09,1.3,.02),{worldUV:!1}),e.box(q.paintBlack,1.09,1.62,.02,.035,.2,.04,{worldUV:!1});let a=e.build();return a.name=`door171`,a}function Ft(e){let t=At(),{W:n,yP:r}=J,i=n/2,a=q.plasterWhite,o=q.paintCream,s=q.paintWhite,c=J.door.x,l=J.door.w,u=J.door.h,d=.975,f=1.5,p=2.25,m=2.8,h=5.95;_t(e,a,-i,i,J.well.floor-.1,h,[{x:c,y:r,w:l,h:u},{x:c,y:4.36,w:l,h:.9},{x:d,y:p,w:f,h:m},{x:d,y:-1.05,w:f,h:1.95}],{depth:.36}),yt(e,{x:d,y:p,w:f,h:m,recess:.12,frame:o,style:{transom:.27,mullion:!0,bars:[.24]},sillMat:s});{let t=2.13,n=0;for(;t<5.04;){let r=Math.min(.42,5.05-t),i=n%2==0?.36:.25;for(let n of[-1,1])e.box(a,d+n*(f/2+i/2),t+r/2,.025,i,r-.012,.05);t+=r,n++}for(let t=0;t<5;t++){let n=t-2,r=n===0;e.add(new I(.388,r?.5:.42,r?.07:.05),a,W(d+n*.4*1.03,5.05+(r?.25:.21)+Math.abs(n)*.004,r?.035:.025,0,0,-n*.045))}}e.box(s,d,2.09,.04,2,.07,.08);for(let[t,n,r,i]of[[d,1.36,1.44,.045],[d,2,1.44,.045],[.255,3.3600000000000003/2,.045,.6399999999999999],[1.6949999999999998,3.3600000000000003/2,.045,.6399999999999999]])e.box(a,t,n,.015,r,i,.03);e.add(jt(.13,.03),a,W(d,1.68,.015),{worldUV:!1}),e.add(new T(.13,.014,6,24),a,W(d,1.68,.03),{worldUV:!1}),e.add(new M(.06,12,8),a,W(d,1.68,.03,0,0,0,1,1,.4),{worldUV:!1}),e.box(a,(-.42+i)/2,1.2,.035,i+.42,.11,.07),Ct(e,a,-.4,i,5.72,0,[[.09,.04],[.07,.09],[.07,.13]],{ends:!1});{let t=1.95,n=-.2,r=q.paintBlack;for(let i of[-1,1])e.box(r,d+i*(f/2-.04),-.07500000000000007,n,.08,t,.1);e.box(r,d,.8599999999999999,n,f,.08,.1),e.box(r,d,.4799999999999999,n,f,.06,.1);for(let t of[-1,1]){let n=d+t*(f/4-.02),i=f/2-.1,a=1.47;for(let t of[-1,1])e.box(r,n+t*(i/2-.035),-.31500000000000006,-.21000000000000002,.07,a,.06);e.box(r,n,-.91,-.21000000000000002,i,.28,.06),e.box(r,n,.3849999999999999,-.21000000000000002,i,.07,.06),e.box(r,n,-.31500000000000006,-.21000000000000002,.03,a,.05);for(let t=1;t<4;t++)e.box(r,n,-.77+1.12*t/4,-.21000000000000002,i,.03,.05);e.box(q.steel,d+t*.07,-.10000000000000009,-.16,.025,.14,.04,{worldUV:!1})}e.add(new B(1.4,t),q.glass,W(d,-.07500000000000007,-.23),{worldUV:!1}),e.add(new B(f,t),gt({kind:`home`}),W(d,-.07500000000000007,-.5),{worldUV:!1})}e.box(a,d,.95,.02,1.74,.12,.04);let g=c-l/2-.17,_=c+l/2+.17,v=.28;for(let t of[g,_])e.box(o,t,(r+4.06)/2,.02,v,4.06-r,.04),e.box(o,t,r+.34,.045,v,.68,.09),e.box(o,t,r+.34,.095,.18000000000000002,.5,.012),e.box(o,t,r+.95,.05,.24000000000000002,.3,.1),Mt(e,o,t,r+.95,.1),e.box(o,t,r+1.4,.04,.22000000000000003,.22,.08),e.add(new I(.11,.11,.03),o,W(t,r+1.4,.085,0,0,Math.PI/4));Nt(e,o,_,r+1.6,4,.04,.2,4),Nt(e,o,g,r+2.05,4,.04,.2,4),e.add(new B(.15,.21),t.intercom,W(g,r+1.8,.062),{worldUV:!1}),e.box(q.steel,g,r+1.8,.05,.17,.23,.02),e.add(new B(.15,.117),t.plate,W(g,r+1.2,.052),{worldUV:!1}),e.box(s,g,r+1.2,.044,.16,.127,.012);let y=g-v/2,x=_+v/2;e.box(o,c,4.085,.04,x-y,.05,.08),wt(e,o,y+.02,x-.02,4.11,.02,{size:.045,gap:.04,h:.06,proj:.07}),Ct(e,o,y,x,4.17,0,[[.05,.1],[.06,.15],[.05,.19]]),wt(e,o,y,x,4.33,0,{size:.02,gap:.02,h:.03,proj:.17});for(let t of[g,_])Nt(e,o,t,4.4,5.26,.02,.22,4);{let n=.9;for(let t of[-1,1])e.box(o,c+t*(l/2-.035),4.8100000000000005,-.1,.07,n,.1);e.box(o,c,5.2250000000000005,-.1,l,.07,.1),e.box(o,c,4.390000000000001,-.1,l,.06,.1),e.box(t.transomPanel,c,4.8100000000000005,-.17,l,n,.03,{worldUV:!1}),e.add(new B(.5,.29),t.plaque,W(c,4.86,-.15),{worldUV:!1})}e.box(o,c,5.3,.03,x-y+.04,.08,.06),Ct(e,s,y-.03,x+.02,5.34,0,[[.24,.04],[.05,.07],[.07,.12],[.05,.19],[.07,.23],[.04,.25]]),e.box(q.lead,c,5.87,.1,x-y+.3,.015,.34);for(let t of[-1,1])e.box(o,c+t*(l/2-.015),r+u/2,-.14,.03,u,.28);e.box(o,c,r+u-.015,-.14,l,.03,.28),e.box(q.bluestone,c,r-.04,-.14,l,.08,.34);let S=J.stoop,C=S.x1-S.x0,w=(S.x0+S.x1)/2;e.box(q.bluestone,w,r/2,S.landing/2,C,r,S.landing);for(let t=1;t<=S.n;t++){let n=r-S.riser*t,i=S.landing+S.tread*(t-1);e.box(q.bluestone,w,n/2,i+S.tread/2,C,n,S.tread),e.box(q.bluestone,w,n-.02,i+S.tread/2+.012,C,.04,S.tread+.025)}let E=S.landing+S.tread*S.n;for(let t of[S.x0-.11,S.x1+.11]){let n=new ie;n.moveTo(0,J.well.floor),n.lineTo(E+.16,J.well.floor),n.lineTo(E+.16,.3),n.lineTo(S.landing+.05,r+.22),n.lineTo(0,r+.22),n.closePath();let i=new ae(n,{depth:.22,bevelEnabled:!1});i.rotateY(-Math.PI/2),e.add(i,q.plasterDark,W(t+.11,0,0));let a=E+.05;e.box(q.iron,t,.8,a,.045,1,.045),e.add(new M(.04,10,8),q.iron,W(t,1.33,a),{worldUV:!1});for(let n of[.95,.5])Tt(e,q.iron,[t,.3+n,a],[t,r+.22+n,S.landing+.05],.018),Tt(e,q.iron,[t,r+.22+n,S.landing+.05],[t,r+.22+n,0],.018),e.box(q.iron,t,r+.22+n,.012,.09,.11,.02)}let D=J.well,O=-D.floor;e.box(q.bluestone,(D.x0+D.x1)/2,D.floor-.05,D.z1/2,D.x1-D.x0,.1,D.z1),e.box(q.plasterDark,(D.x0+D.x1)/2,-O/2,D.z1+.075,D.x1-D.x0+.3,O,.15),e.box(q.plasterDark,D.x1+.075,-O/2,D.z1/2,.15,O,D.z1),e.box(q.bluestone,(D.x0+D.x1)/2,.03,D.z1+.075,D.x1-D.x0+.3,.06,.2),e.box(q.bluestone,D.x1+.075,.03,D.z1/2,.2,.06,D.z1);for(let t=1;t<=4;t++){let n=-.23*t,r=D.z1-.25*(t-.5);e.box(q.bluestone,(D.x0+D.x1)/2,(n+D.floor)/2,r,D.x1-D.x0,n-D.floor,.25)}{let t=D.z1+.075,n=D.x1+.02,r=D.x0+.12;e.box(q.iron,r,.55,t,.07,1.04,.07),e.add(new M(.05,10,8),q.iron,W(r,1.1,t),{worldUV:!1});for(let i of[.98,.5])Tt(e,q.iron,[r,i,t],[n,i,t],.022),Tt(e,q.iron,[n,i,t],[n,i,0],.022),e.add(new M(.03,8,6),q.iron,W(n,i,t),{worldUV:!1}),e.add(jt(.045,.02,12),q.iron,W(n,i,.012),{worldUV:!1})}let k=q.brickHero,ee=12.45,A=[{y:6.55,h:2.75,style:{transom:.23,mullion:!0,bars:[.24]}},{y:9.9,h:1.95,style:{transom:.33,mullion:!0,bars:[.3]}}],te=[-1.06,1.06],j=1.36,N=[];A.forEach(e=>te.forEach(t=>N.push({x:t,y:e.y,w:j,h:e.h}))),_t(e,k,-i,i,h,ee,N,{depth:.3});let re=[[4,4],[3,3]];A.forEach((t,n)=>te.forEach((r,i)=>{yt(e,{x:r,y:t.y,w:j,h:t.h,recess:.07,frame:o,style:t.style,sillMat:s,curtains:re[n][i]}),xt(e,r,t.y+t.h,j,0,.27)})),e.box(s,.95,6,.03,2.7,.1,.06);for(let t of[9.58,12.12])for(let n of[-2.08,0,2.08])St(e,n,t);St(e,-2.08,6.6),St(e,2.08,6.6);{let t=ee,r=13.62,a=new ie;a.moveTo(-i,t),a.lineTo(i,t),a.lineTo(i,r),a.lineTo(-i,r),a.closePath();let o=new ye;o.absellipse(0,13.08,.3,.2,0,Math.PI*2,!0),a.holes.push(o),e.add(new ae(a,{depth:.2,bevelEnabled:!1,curveSegments:24}),s,W(0,0,-.17),{worldUV:!1}),e.add(new T(1,.1,8,32),s,W(0,13.08,.035,0,0,0,.33,.23,.25),{worldUV:!1}),e.add(new B(.7,.5),q.glass,W(0,13.08,-.08),{worldUV:!1}),e.add(new B(.8,.6),q.interior,W(0,13.08,-.16),{worldUV:!1}),Ct(e,s,-i,i,t,0,[[.07,.06],[.06,.1],[.05,.05]],{ends:!1});for(let t of[-1,1])for(let[n,r,i,a]of[[t*1.35,12.82,1.3,.03],[t*1.35,13.36,1.3,.03],[t*.7,13.09,.03,.57],[t*2,13.09,.03,.57]])e.box(s,n,r,.04,i,a,.02);let c=Ct(e,s,-i,i,13.58,0,[[.08,.07],[.05,.12],[.1,.2],[.06,.3],[.1,.42],[.06,.47]]);e.box(q.lead,0,c+.01,.18,n+.6,.02,.6),e.add(new I(.13,.17,1.6),q.paintOxide,W(.62,13.42,.6,-.05,0,0)),e.add(new T(.05,.012,6,12,Math.PI*1.5),q.iron,W(.62,13.33,1.3,0,Math.PI/2,0),{worldUV:!1})}let P=J.depth;for(let t of[-1,1])e.box(q.plasterGrey,t*(i-.06),7,-P/2-.15,.1,14,P-.3);e.box(q.plasterGrey,0,7,-P,n,14,.2),Dt(e,q.roofDark,-i,i,13.85,15.5,-.25,-P);let F=4.95,L=new ve;L.box(q.wood,-2.75/2,r-.05,-7.86/2,1.6500000000000001,.1,7.14),L.box(t.runner,-2.75/2,r+.005,-2.93,.8,.012,4.2,{worldUV:!1}),L.box(a,-2.75/2,5,-7.86/2,1.6500000000000001,.1,7.14);for(let[e,t]of[[-2.2,1],[-.55,-1]])L.box(a,e-t*.05,(r+F)/2,-7.86/2,.1,F-r,7.14),L.box(q.paintCream,e+t*.012,r+.55,-7.86/2,.025,1.1,7.12),L.box(q.woodDark,e+t*.02,r+1.12,-7.86/2,.04,.05,7.12);L.box(a,-2.75/2,(r+F)/2,-7.55,1.6500000000000001,F-r,.1);for(let e=0;e<14;e++)L.box(q.woodDark,-1.7500000000000002,r+.11+e*.22,-4.3-e*.2,.9,.04,.24);for(let e=0;e<14;e++)L.box(q.paintCream,-1.7500000000000002,r+e*.22,-4.41-e*.2,.9,.22,.02);L.box(q.woodDark,-1.2800000000000002,r+2,-5.7,.05,.07,3.6,{worldUV:!1}),L.box(q.woodDark,-.5800000000000001,r+1.7,-2.2,.03,.9,.6,{worldUV:!1}),L.box(q.steel,-.6000000000000001,r+1.7,-2.2,.012,.8,.5,{worldUV:!1}),L.box(q.woodDark,-.75,r+.4,-3.3,.36,.8,.9,{worldUV:!1}),L.box(q.plasterDark,c,r+.012,-.8,.9,.02,.5,{worldUV:!1}),Tt(L,q.iron,[c,F,-2.4],[c,4.25,-2.4],.008,6),L.add(new M(.14,16,12),t.lamp,W(c,4.13,-2.4),{worldUV:!1});let R=L.build({castShadow:!1}),z=new ne(16763274,14,9,1.8);z.position.set(c,4.05,-2.4),R.add(z);let oe=new b;return oe.position.set(c-.57,r,-.2),oe.add(Pt()),{door:oe,hall:R,lamp:z}}var It;function Lt(){if(It)return It;let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`);t.fillStyle=`#b0623f`,t.fillRect(0,0,128,128);for(let e=0;e<900;e++)t.fillStyle=`rgba(${Math.random()<.5?`70,35,20`:`230,200,170`},${.04+Math.random()*.07})`,t.fillRect(Math.random()*128,Math.random()*128,1+Math.random()*5,1+Math.random()*2);for(let e=0;e<6;e++){let e=t.createLinearGradient(0,0,0,128),n=Math.random()*128;e.addColorStop(0,`rgba(235,225,205,0.0)`),e.addColorStop(.6,`rgba(235,225,205,0.22)`),e.addColorStop(1,`rgba(60,70,40,0.3)`),t.fillStyle=e,t.fillRect(n,0,6+Math.random()*16,128)}let n=new R(e);return n.colorSpace=P,n.wrapS=be,It={terracotta:new A({map:n,roughness:.92}),glazed:new A({color:2304043,roughness:.28}),zinc:new A({color:9278358,roughness:.5,metalness:.8}),soil:new A({color:2760471,roughness:1}),leaf:new A({vertexColors:!0,roughness:.62,side:2}),stem:new A({color:4864552,roughness:.9})},It}function Rt(e){let n=[],r=[],i=[],a=[],o=[],s=new G,c=new de,l=new V;return new t,{leaf:(t,u,d,f,p,m,h=.35)=>{c.setFromUnitVectors(new V(0,1,0),l.copy(u).normalize());let g=new de().setFromAxisAngle(new V(0,1,0),e()*6.28);c.multiply(g);let _=[[0,0,0],[-f/2,d*.45,f*h],[0,d*.5,0],[f/2,d*.45,f*h],[0,d,f*.15]],v=n.length/3;s.set(p);let y=.75+e()*.5;for(let[e,o,u]of _){l.set(e,o,u).applyQuaternion(c).add(t),n.push(l.x,l.y,l.z);let f=new V(l.x-m.x,l.y-m.y+.15,l.z-m.z).normalize();r.push(f.x,f.y,f.z);let p=o/d;i.push(s.r*y*(.75+p*.35),s.g*y*(.75+p*.35),s.b*y*(.8+p*.2)),a.push(0,0)}o.push(v,v+1,v+2,v,v+2,v+3,v+1,v+4,v+2,v+2,v+4,v+3)},blob:(t,c,l)=>{let u=new p(c,1),d=u.attributes.position,f=u.index,m=n.length/3;s.set(l);for(let o=0;o<d.count;o++){n.push(d.getX(o)+t.x,d.getY(o)*.7+t.y,d.getZ(o)+t.z);let l=new V(d.getX(o),d.getY(o)+c*.6,d.getZ(o)).normalize();r.push(l.x,l.y,l.z);let u=.8+e()*.3;i.push(s.r*u,s.g*u,s.b*u),a.push(0,0)}if(f)for(let e=0;e<f.count;e++)o.push(m+f.getX(e));else for(let e=0;e<d.count;e++)o.push(m+e)},build:()=>{let e=new H;return e.setAttribute(`position`,new m(n,3)),e.setAttribute(`normal`,new m(r,3)),e.setAttribute(`uv`,new m(a,2)),e.setAttribute(`color`,new m(i,3)),e.setIndex(o),e}}}var zt=[3104042,3959598,2576171,4880949,5599290,2906684],Bt=[13116204,14701178,15921126,9064384,15043103,14233439];function Vt(e,t,n,r,i,a=1){let o=Lt(),s={worldUV:!1},c=t(),l=(.15+t()*.06)*a,u=l*(1.5+t()*.5),d=c<.62?o.terracotta:c<.82?o.glazed:o.zinc,f=l*(d===o.zinc?.82:.66),p=l*.09,m=d===o.terracotta?[[0,0],[f,0],[f+.004,.012],[l*.93,u*.8],[l,u*.81],[l*1.02,u*.83],[l*1.02,u*.98],[l,u],[l-p,u],[l-p-.004,u*.9]]:[[0,0],[f,0],[f+.006,.015],[l*.98,u*.96],[l,u*.985],[l*.99,u],[l-p,u],[l-p-.004,u*.9]];e.add(new Te(m.map(([e,t])=>new y(e,t)),20),d,W(n,r,i,0,t()*6.28,0),s),e.add(new xe(l-p,16).rotateX(-Math.PI/2),o.soil,W(n,r+u*.9,i),s),d===o.terracotta&&t()<.5&&e.add(new E(l*.95,l*.8,.025,18),o.terracotta,W(n,r+.0125,i),s);let h=Rt(t),g=new V(0,u*.9,0),_=t(),v=zt[t()*zt.length|0],b=()=>{let e=t()*2-1,n=t()*6.283,r=Math.sqrt(1-e*e);return new V(r*Math.cos(n),e,r*Math.sin(n))},x=(e,n,r,i,a=1)=>{h.blob(e,n*.74,new G(v).multiplyScalar(.45).getHex());for(let o=0;o<r;o++){let r=b();r.y<-.55&&(r.y=-r.y);let o=new V(r.x,r.y*a,r.z).multiplyScalar(n*(.72+t()*.3)).add(e),s=r.clone().add(b().multiplyScalar(.7));s.y+=.25,h.leaf(o,s,i*(.7+t()*.6),i*.5,v,e)}};if(_<.3){let e=l*(1.25+t()*.5);x(g.clone().add(new V(0,e*.8,0)),e,700,.05)}else if(_<.55){let e=l*(1.3+t()*.4),n=g.clone().add(new V(0,e*.45,0)),r=Bt[t()*Bt.length|0];x(n,e,300,.085,.7);for(let i=0;i<16;i++){let i=b();i.y=Math.abs(i.y)*.8+.25,h.blob(n.clone().add(i.normalize().multiplyScalar(e*(.95+t()*.2))),.025+t()*.02,r)}}else if(_<.78){let e=l*(3.2+t()*2);for(let n=0;n<70;n++){let n=t()*6.283,r=.15+t()*1,i=e*(.5+t()*.5),a=g.clone().add(new V(Math.cos(n)*l*.4*t(),0,Math.sin(n)*l*.4*t()));for(let e=0;e<5;e++){let t=r*(.35+e/5*1.5),o=new V(Math.cos(n)*Math.sin(t),Math.cos(t),Math.sin(n)*Math.sin(t));h.leaf(a,o,i/5*1.25,.022*(1-e/6)+.006,v,new V(0,u,0),.2),a=a.clone().addScaledVector(o,i/5)}}}else{let c=.45*a+t()*.35,d=l*(1.2+t()*.4);e.add(new E(.012,.018,c,6),o.stem,W(n,r+u*.9+c/2,i,(t()-.5)*.08,0,(t()-.5)*.08),s),x(g.clone().add(new V(0,c+d*.6,0)),d,620,.055)}e.add(h.build(),o.leaf,W(n,r,i),{worldUV:!1,keepColor:!0})}var Ht=new Map;function Ut(e,t=4){let n=JSON.stringify(e)+t;return Ht.has(n)||Ht.set(n,new A({map:Ae(e.text,{...e,w:Math.round(256*t),h:256}),roughness:.5,emissive:e.glow?new G(e.glow):new G(0),emissiveIntensity:e.glow?.6:0,emissiveMap:null})),Ht.get(n)}function Wt(e,t=1.2){let n=`glow`+e+t;if(!Ht.has(n)){let r=De(`#`+new G(e).getHexString(),e&255);Ht.set(n,new A({map:r,emissiveMap:r,emissive:16777215,emissiveIntensity:t*1.1,roughness:1}))}return Ht.get(n)}function Gt(e,t=.5){let n=`flat`+e+t;return Ht.has(n)||Ht.set(n,new A({color:e,roughness:t})),Ht.get(n)}function Kt(e,t,n){let r=[],i=(e,t,n,i=8)=>{for(let a=1;a<=i;a++){let o=a/i,s=(1-o)*(1-o),c=2*o*(1-o),l=o*o;r.push([s*e[0]+c*t[0]+l*n[0],s*e[1]+c*t[1]+l*n[1]])}};if(r.push([t,0]),e===`step`){let e=t*.82/5,i=n*.86/5;for(let n=0;n<5;n++)r.push([t-n*e,(n+1)*i]),r.push([t-(n+1)*e,(n+1)*i]);r.push([t*.18,n]),r.push([0,n])}else e===`spout`?(r.push([t,n*.08]),r.push([t*.3,n*.8]),r.push([t*.3,n*.93]),r.push([t*.22,n]),r.push([0,n])):e===`neck`?(r.push([t,n*.1]),i([t,n*.1],[t*.95,n*.36],[t*.52,n*.38]),r.push([t*.52,n*.8]),r.push([t*.6,n*.8]),r.push([t*.6,n*.86]),i([t*.6,n*.86],[t*.3,n*1],[0,n])):e===`curved`?(r.push([t,n*.42]),r.push([t*.9,n*.42]),i([t*.9,n*.42],[t*.8,n*.95],[0,n],12)):(r.push([t,n*.08]),i([t,n*.08],[t*.55,n*.2],[t*.55,n*.5]),i([t*.55,n*.5],[t*.56,n*.82],[t*.3,n*.86]),r.push([t*.36,n*.9]),i([t*.36,n*.9],[t*.2,n],[0,n]));return r}var qt=[`CAFÉ DE WAL`,`BAKKERIJ`,`TULIP SOUVENIRS`,`VLAAMSE FRITES`,`BOEKHANDEL`,`KAASHUIS`,`FIETSEN`,`BRUIN CAFÉ`,`PIZZA · PASTA`,`GALERIE`,`HOTEL`,`TABAK · LOTTO`,`WAFELS & IJS`,`ANTIEK`,`DELFTS BLAUW`,`KOFFIE`,`STROOPWAFELS`,`VINTAGE`,`BAR`,`BLOEMEN`],Jt=[{bg:`#16301f`,color:`#e8dfc0`,font:`bold 150px Georgia, serif`},{bg:`#101214`,color:`#e9c46a`,font:`bold 140px Georgia, serif`},{bg:`#ece7d8`,color:`#7a1712`,font:`bold 150px Helvetica, Arial, sans-serif`},{bg:`#7a1712`,color:`#f3ead2`,font:`italic bold 150px Georgia, serif`},{bg:`#1c2a4a`,color:`#f1f1f1`,font:`bold 140px Helvetica, Arial, sans-serif`},{bg:`#e8e2cf`,color:`#1b1b1b`,font:`bold 150px Georgia, serif`}],Yt=[`brickRed`,`brickBrown`,`brickGrey`,`brickDark`,`brickOrange`,`brickPurple`,`brickHero`,`brickBrown`,`brickDark`],Xt=[{transom:.28,mullion:!0},{transom:0,mullion:!1,cols:2,rows:3,bars:[]},{transom:.3,mullion:!0,bars:[.3]},{transom:0,mullion:!1,bars:[.5]},{transom:.25,mullion:!0,mullionTop:!0}];function Zt(e,{wMin:t=4.4,wMax:n=7.2,tall:r=0}={}){let i=t+e()*(n-t),a=i<5.2?2:i<6.9?3:4,o=2+(e()*2.4|0)+r,s=[],c=3.5+e()*.6;for(let e=0;e<o;e++)s.push({h:c,n:a}),c*=.9;let l=e(),u=l<.42?`cornice`:l<.6?`neck`:l<.76?`bell`:l<.9?`spout`:`step`,d=e()<.55,f=Yt[e()*Yt.length|0];return{w:i,brick:e()<.06?`brickBlack`:e()<.05?`brickWhite`:f,groundH:3.4+e()*1,ground:d?{type:`shop`,sign:{text:qt[e()*qt.length|0],...Jt[e()*Jt.length|0]},awning:e()<.25?[`#8a1c16`,`#1d3d2a`,`#22304f`,`#c9b072`][e()*4|0]:null,glow:e()<.5?16756832:0}:{type:`house`,plaster:e()<.3},floors:s,top:{type:u,h:u===`cornice`?1.1+e()*.5:2.8+e()*1.4,dormer:e()<.35},style:Xt[e()*Xt.length|0],frame:e()<.75?`paintCream`:`paintWhite`,seed:e()*1e9|0,depth:11+e()*4,bands:e()<.2}}function Qt(e,t){let n=he(t.seed||1),r=t.w,i=r/2,a=q[t.brick]||q.brickBrown,o=q[t.frame||`paintCream`],s=t.ground||{type:`house`},c=he((t.seed||1)+7919),l=s.type===`house`?s.stoop??(c()<.72?3+(c()*4|0):0):0,u=l*.18,d=(t.groundH||3.8)+u,f=t.style||Xt[0];if(s.type===`shop`){let t=s.pierMat?q[s.pierMat]:s.brickPiers?a:q.plasterWhite,o=s.fasciaH||.62,c=.32,l=.5,u=s.doorSide??(n()<.5?-1:1),f=-i+c,p=i-c,m=d-o;e.box(t,-i+c/2,d/2,-.12,c,d,.3),e.box(t,i-c/2,d/2,-.12,c,d,.3),e.box(q.bluestone,-i+c/2,.3,0,.34,.6,.34),e.box(q.bluestone,i-c/2,.3,0,.34,.6,.34);let h=s.fasciaMat?q[s.fasciaMat]:q.paintWhite;if(e.box(h,0,d-o/2,-.06,r,o,.3),Ct(e,h,-i,i,d-.02,.09,[[.05,.05],[.06,.12],[.04,.16]],{ends:!1}),s.sign){let t=Math.min(r-.9,s.sign.width||3.2),n=s.sign.height||o*.78,i=s.sign.y??d-o/2-.02;e.add(new B(t,n),Ut(s.sign,t/n),W(s.sign.x||0,i,.1+(s.sign.proj||0)),{worldUV:!1}),s.sign.proj&&e.box(q.paintBlack,s.sign.x||0,i,.09+s.sign.proj/2,t+.04,n+.04,s.sign.proj)}let g=u*(i-c-1/2-.05),_=s.frameMat?q[s.frameMat]:q.paintBlack;e.box(_,g,1.1,-.2,.9,2.2,.05),e.box(q.bluestone,g,.04,-.12,1.12,.08,.34),e.box(q.glass,g,1.3,-.17,.64,1.3,.01,{worldUV:!1}),e.box(q.brass,g-u*(1/2-.16),1.1,-.15,.03,.3,.04,{worldUV:!1}),e.box(_,g,2.24,-.16,1,.08,.12),e.add(new B(.9,m-2.3),q.glass,W(g,(m+2.28)/2,-.17),{worldUV:!1}),e.box(_,g-u*.51,m/2,-.14,.09,m,.16);let v=u<0?g+1/2+.05:f,y=u<0?p:g-1/2-.05,b=y-v,x=(v+y)/2;e.box(s.plinthMat?q[s.plinthMat]:q.bluestone,x,l/2,-.08,b,l,.24);let S=Math.max(1,Math.round(b/1.5));for(let t=0;t<=S;t++)e.box(_,v+b*t/S,(l+m)/2,-.14,.07,m-l,.14);if(e.box(_,x,.535,-.14,b,.07,.14),e.box(_,x,m-.035,-.14,b,.07,.14),s.transom!==!1&&e.box(_,x,m-.7,-.14,b,.05,.12),s.grid)for(let t=1;t<s.grid;t++)e.box(_,x,l+(m-l)*t/s.grid,-.15,b,.03,.08);e.add(new B(b,m-l),q.glass,W(x,(l+m)/2,-.17),{worldUV:!1}),e.add(new B(b,m-l),gt({kind:`shop`,lit:!!s.glow,tint:s.glow||16767400}),W(x,(l+m)/2,-.21),{worldUV:!1}),e.add(new B(1,m),q.interior,W(g,m/2,-.3),{worldUV:!1});for(let e=0;e<20;e++)n();if(s.awning){let t=Gt(s.awning,.9);e.add(new I(b+.2,.04,1.5),t,W(x,m-.38,.68,.42,0,0),{worldUV:!1}),e.box(t,x,m-.78,1.36,b+.2,.2,.02,{worldUV:!1})}}else{let p=s.plaster?q.plasterWhite:a,m=Math.max(2,t.floors[0]?.n||2),h=(r-.5)/m,g=s.doorBay??(n()<.5?0:m-1),_=[],v=[],y=Math.min(2.5,d-u-1.2),b=1.05;for(let e=0;e<m;e++){let t=-i+.25+h*(e+.5);if(e===g)_.push({x:t,y:.16+u,w:b,h:y-.16}),_.push({x:t,y:u+y+.28,w:b,h:Math.min(.6,d-u-y-.6)});else{let e=Math.min(h-.5,1.5),n=1.05+u,r=d-n-.55;_.push({x:t,y:n,w:e,h:r}),v.push({x:t,y:n,w:e,h:r})}}_t(e,p,-i,i,0,d,_,{depth:.3}),e.box(u?q.plasterDark:q.bluestone,0,(.6+u)/2,.02,r,.6+u,.06);for(let t of v)yt(e,{...t,recess:.08,frame:o,style:f,curtains:n()*4|0,lit:n()<.08,sillMat:q.paintWhite}),s.plaster||xt(e,t.x,t.y+t.h,t.w);let x=-i+.25+h*(g+.5),S=[q.paintDoorGreen,q.paintBlack,q.paintGreen,q.paintRed,q.woodDark][n()*5|0];e.box(S,x,u+.16+y/2,-.2,b,y,.06);for(let[t,n]of[[.16+y*.72,y*.4],[.16+y*.25,y*.32]])for(let r of[-1,1])e.box(S,x+r*b*.23,u+t,-.165,b*.34,n,.02);e.box(q.brass,x,u+.16+y*.47,-.16,.26,.05,.015,{worldUV:!1}),e.box(o,x,u+y+.22,-.14,b,.1,.18);for(let t of[-1,1])e.box(o,x+t*.5650000000000001,u+(y+1)/2,-.03,.1,y+.9,.12);e.box(o,x,u+y+.95,0,1.35,.1,.16),e.add(new B(b,.6),q.glass,W(x,u+y+.58,-.17),{worldUV:!1}),e.add(new B(b,.7),q.interior,W(x,u+y+.58,-.3),{worldUV:!1}),e.box(q.bluestone,x,u+.08,.16,1.4500000000000002,.16,.36);let C=(t,n,r,i=1)=>Vt(e,c,t,n,r,i);if(u){let n=x<0?1:-1,r=1.05,i=1.55,a=.29,o=q.bluestone,s=x-i/2,d=x+i/2,f=n>0?d:s;e.box(q.plasterDark,x,u/2-.03,r/2,i,u-.06,r),e.box(o,x,u-.03,.54,1.58,.07,1.08);for(let t=1;t<l;t++){let i=u-t*.18,s=f+n*(t-.5)*a;e.box(q.plasterDark,s,i/2-.03,r/2,a,Math.max(.02,i-.06),r),e.box(o,s+n*.012,i-.03,.54,.314,.07,1.08)}let p=f+n*(l-1)*a,m=n>0?s+.04:d-.04,h=[[m,u+.92,.06],[m,u+.92,1],[f,u+.92,1],[p,1.1,1]];for(let t=0;t<3;t++)Tt(e,q.iron,h[t],h[t+1],.02,6);for(let[t,n]of[[m,u],[f,u],[p,.18],[(f+p)/2,(u+.18)/2]])Tt(e,q.iron,[t,n-.05,1],[t,n+.92,1],.016,6);Tt(e,q.iron,[m,u-.05,.06],[m,u+.92,.06],.016,6);for(let[t,n]of[[m,u],[p,.18]])e.add(new M(.035,8,6),q.iron,W(t,n+.95,1),{worldUV:!1});t._stoop={x0:Math.min(m,p)-.05,x1:Math.max(m,p)+.05,z1:1.1},c()<.6&&C(m+(n>0?.2:-.2),u,.55+c()*.25,1),c()<.45&&C(f+n*.5*a,u-.18,.16,.8),c()<.4&&C(f+n*2.5*a,u-.54<0?0:u-.54,.16,.8),c()<.35&&C(p+n*.35,0,.3,1.25)}else c()<.4&&(C(x+(c()<.5?-1:1)*.875,0,.25,1.2),c()<.5&&C(x-1.275,0,.22,.9));s.plaster&&Ct(e,q.plasterWhite,-i,i,d-.2,0,[[.08,.04],[.07,.09],[.05,.13]],{ends:!1})}let p=d,m=[],h=[],g=d+t.floors.reduce((e,t)=>e+t.h,0);for(let n of t.floors){let a=n.n,o=t.margin??.3,s=(r-2*o)/a,c=n.ww||Math.min(s-.42,1.45),l=n.wh||n.h*.62,u=n.sill??n.h*.2;for(let e=0;e<a;e++){let t={x:-i+o+s*(e+.5),y:p+u,w:c,h:l,arch:n.arch||0};m.push(t),h.push({...t,style:n.style||f,balcony:n.balcony&&e===((a-1)/2|0)})}n.anchors!==!1&&(St(e,-i+.16,p+.1),St(e,i-.16,p+.1)),t.bands&&(e.box(q.sandstone,0,p+u-.05,.015,r,.1,.03),e.box(q.sandstone,0,p+u+l+.05,.015,r,.1,.03)),p+=n.h}let _=t.top||{type:`cornice`,h:1.2},v,y=_.type!==`cornice`;y||_t(e,a,-i,i,d,g,m,{depth:.3});for(let r of h)if(yt(e,{x:r.x,y:r.y,w:r.w,h:r.h,arch:r.arch,recess:.08,frame:o,style:r.style,curtains:n()*5|0,lit:n()<.07,sillMat:t.stoneSills?q.sandstone:q.paintWhite}),t.lintels===`stone`?(e.box(q.paintWhite,r.x,r.y+r.h+.11,.015,r.w+.2,.22,.03),e.box(q.paintWhite,r.x,r.y+r.h+.14,.03,.16,.3,.05)):r.arch||xt(e,r.x,r.y+r.h,r.w),r.balcony){e.box(q.sandstone,r.x,r.y-.06,.3,r.w+.5,.1,.6);for(let t=0;t<=10;t++)e.box(q.iron,r.x-(r.w+.4)/2+(r.w+.4)*t/10,r.y+.45,.57,.02,.9,.02);e.box(q.iron,r.x,r.y+.9,.57,r.w+.44,.04,.04)}let b=t.depth||12;if(y){let s=_.h,c=Kt(_.type,i,s),l=[[-i,d],[i,d],...c.map(([e,t])=>[e,g+t]),...c.slice(0,-1).reverse().map(([e,t])=>[-e,g+t])],u=l.filter((e,t)=>t===0||Math.hypot(e[0]-l[t-1][0],e[1]-l[t-1][1])>1e-4),f=Math.min(.95,r*.2),p=Math.min(1.5,s*.42),h={x:0,y:g+s*.14,w:f,h:p,arch:_.archAttic?f*.35:0};if(_.type,m.push(h),_t(e,a,0,0,0,0,m,{depth:.3,outline:u}),yt(e,{...h,recess:.08,frame:o,style:{transom:0,mullion:!1,cols:2,rows:3},sillMat:q.sandstone}),!_.noShutters&&!h.arch)for(let n of[-1,1])e.box([q.paintGreen,q.paintRed,q.paintOxide][(t.seed||0)%3],h.x+n*(f/2+f*.26),h.y+p/2,.02,f*.5,p,.035);e.add(new I(.11,.14,1.2),q.woodDark,W(0,h.y+p+.35,.5)),e.add(new T(.045,.011,6,10,Math.PI*1.5),q.iron,W(0,h.y+p+.25,1.02,0,Math.PI/2,0),{worldUV:!1});let y=_.trim?q[_.trim]:n()<.6?q.sandstone:q.paintWhite,x=[...c.map(([e,t])=>[e,g+t]),...c.slice(0,-1).reverse().map(([e,t])=>[-e,g+t])];for(let t=0;t<x.length-1;t++){let[n,r]=x[t],[i,a]=x[t+1],o=Math.hypot(i-n,a-r);o<.001||e.add(new I(o+.1,.13,.42),y,W((n+i)/2,(r+a)/2,-.11,0,0,Math.atan2(a-r,i-n)))}if(_.type===`neck`||_.type===`bell`){for(let t of[-1,1])e.add(new E(.2,.2,.36,14).rotateX(Math.PI/2),y,W(t*i*.8,g+s*.2,-.1),{worldUV:!1});e.add(new M(.16,12,10),y,W(0,g+s+.12,-.1),{worldUV:!1})}e.box(y,0,g,.01,r,.12,.05);let S=Math.min(s*.72,r*.55);Et(e,n()<.55?q.roofOrange:q.roofDark,-i+.1,i-.1,g-.1,g-.1+S,-.3,-b),v=g+s}else{let t=_.h,a=_.mat?q[_.mat]:q.paintWhite;if(e.box(a,0,g+t*.36,0,r,t*.72,.36),Ct(e,a,-i,i,g,.16,[[.07,.04],[.05,.07]],{ends:!1}),_.brackets!==!1){let n=_.brackets||Math.max(3,Math.round(r/1.3));for(let o=0;o<n;o++){let s=-i+.22+(r-.44)*o/(n-1);e.box(a,s,g+t*.42,.24,.14,t*.5,.14),e.box(a,s,g+t*.62,.3,.14,t*.16,.26)}for(let o=0;o<n-1;o++){let s=-i+.22+(r-.44)*o/(n-1)+.2,c=-i+.22+(r-.44)*(o+1)/(n-1)-.2;if(c-s>.3)for(let[n,r,i,o]of[[(s+c)/2,g+t*.2,c-s,.025],[(s+c)/2,g+t*.58,c-s,.025],[s,g+t*.39,.025,t*.38],[c,g+t*.39,.025,t*.38]])e.box(a,n,r,.19,i,o,.02)}}let o=Ct(e,a,-i,i,g+t*.7,.16,[[t*.08,.1],[t*.1,.24],[t*.07,.36],[t*.05,.42]]);if(e.box(q.lead,0,o+.01,.3,r+.5,.02,.7),v=o,_.dormer){let t=1.5,n=1.7;e.box(a,0,o+n/2,-.25,t,n,.5),yt(e,{x:0,y:o+.3,w:.8,h:.95,z:0,recess:0,frame:a,style:{transom:0,mullion:!1,cols:2,rows:2},sill:!1}),Ct(e,a,-1.5/2,t/2,o+n-.12,-.04,[[.07,.08],[.07,.16],[.05,.2]]),e.add(new I(.1,.13,1),q.paintWhite,W(0,o+n-.2,.45)),v=o+n+.1}if(_.flat)e.box(q.lead,0,o-.2,-b/2,r,.1,b);else{let t=Math.min(2.2,r*.3);Dt(e,_.roof?q[_.roof]:n()<.5?q.roofDark:q.roofOrange,-i,i,o-.25,o-.25+t,-.3,-b)}}let x=g+(y?0:_.h*.6),S=t.sideMat?q[t.sideMat]:q.brickDark;for(let n of[-1,1])t.skipSide!==n&&e.box(S,n*(i-.07),x/2,-b/2-.15,.1,x,b-.3);return e.box(S,0,x/2,-b,r-.1,x,.2),v}var Y={g:4.2,f1:8.1,f2:12.1,band:12.7,f3:16.4,top:17.25},$t;function en(){return $t??={green:new A({color:1912871,roughness:.4}),tile:new A({color:2059077,roughness:.25,metalness:.1}),awning:new A({color:10690586,roughness:.85,side:2}),sign:new A({map:Ae(`ORIENTAL CITY`,{w:1024,h:256,bg:`#e9b21c`,color:`#b3201a`,font:`bold 150px Georgia, serif`,border:`#b3201a`}),roughness:.5}),sign2:new A({map:Ae(`RESTAURANT`,{w:1024,h:200,bg:`#1d5a3a`,color:`#f0d77a`,font:`bold 130px Georgia, serif`,border:`#f0d77a`}),roughness:.5}),lantern:new A({color:13117470,emissive:16734768,emissiveIntensity:.9,roughness:.6})}}function tn(e,t,n={}){let r=en(),i=t/2,a=q.plasterCream,o=q.brickPurple,s=q.paintCream,c=n.narrow?.13:.24,l=t-2*c;for(let t of[-1,1])e.box(a,t*(i-c/2),Y.g/2,-.08,c,Y.g,.44),e.box(q.bluestone,t*(i-c/2),.32,-.06,c+.03,.64,.48),e.box(a,t*(i-c/2),3.42,.04,c+.04,.26,.5);e.box(a,0,Y.g-.27,-.05,t,.54,.42),Ct(e,a,-i,i,Y.g-.06,.16,[[.05,.05],[.07,.12],[.05,.18]],{ends:!1});let u=r.green,d=n.door?.05:.55,f=Y.g-.54;n.door||e.box(q.bluestone,0,.275,-.14,l,.55,.3),e.box(u,0,d+.035,-.2,l,.07,.12),e.box(u,0,f-.035,-.2,l,.07,.12),e.box(u,0,2.85,-.2,l,.08,.14);let p=n.narrow?+!!n.door:2;for(let t=1;t<=p;t++)e.box(u,-l/2+l*t/(p+1),(d+f)/2,-.2,.07,f-d,.12);for(let t=1;t<5&&!n.narrow;t++)e.box(u,-l/2+l*t/5,(2.85+f)/2,-.21,.03,f-2.85,.06);if(e.add(new B(l,f-d),q.glass,W(0,(d+f)/2,-.22),{worldUV:!1}),n.narrow)e.add(new B(t,Y.g),q.interior,W(0,Y.g/2,-.6),{worldUV:!1});else{e.add(new B(t,Y.g),Wt(16758888,.8),W(0,Y.g/2,-3.2),{worldUV:!1});for(let t of[-l*.25,l*.25])e.add(new M(.17,12,10),r.lantern,W(t,3.05,-.75,0,0,0,1,1.25,1),{worldUV:!1}),e.box(q.brass,t,3.3,-.75,.12,.05,.12,{worldUV:!1});for(let t of[-l*.22,l*.24])e.box(q.curtain,t,.78,-1.4,.8,.04,.8,{worldUV:!1}),e.box(q.woodDark,t,.4,-1.4,.08,.76,.08,{worldUV:!1})}e.box(q.interior,0,.02,-1.7,t,.04,3,{worldUV:!1}),n.awning&&(e.add(new I(t-.12,.03,1.55),r.awning,W(0,3.02,.82,.38,0,0),{worldUV:!1}),e.box(r.awning,0,2.62,1.54,t-.12,.22,.02,{worldUV:!1}));for(let t of[-1,1])e.box(a,t*(i-c/2),(Y.g+Y.f1)/2,-.06,c,Y.f1-Y.g,.42),e.box(a,t*(i-c/2),7.42,.03,c+.05,.2,.5);e.box(r.green,0,4.72,-.1,l,.62,.2),e.box(a,0,5.07,-.04,l,.09,.3);{e.box(s,0,7.51,-.14,l,.08,.12),e.box(s,0,6.95,-.14,l,.07,.12);let i=n.narrow?0:2;for(let t of[-1,1])e.box(s,t*(l/2-.03),12.66/2,-.14,.06,2.4399999999999995,.12);for(let t=1;t<=i;t++)e.box(s,(t===1?-1:1)*l*.24,12.66/2,-.14,.09,2.4399999999999995,.14);for(let t=1;t<8&&!n.narrow;t++)e.box(s,-l/2+l*t/8,14.5/2,-.16,.025,.5999999999999996,.05);e.add(new B(l,2.4399999999999995),q.glass,W(0,12.66/2,-.17),{worldUV:!1}),e.add(new B(t,Y.f1-Y.g),n.lit?q.interiorWarm:q.interior,W(0,(Y.g+Y.f1)/2,-.75),{worldUV:!1}),n.lit&&e.add(new M(.16,10,8),r.lantern,W(0,7.1,-.5,0,0,0,1,1.25,1),{worldUV:!1})}e.box(a,0,7.83,-.05,t,.56,.42),Ct(e,a,-i,i,Y.f1-.1,.16,[[.06,.06],[.07,.14],[.05,.2]],{ends:!1});let m=n.narrow?.2:.46,h=t-2*m,g={x:0,y:8.85,w:h,h:2.75,arch:Math.min(.5,h*.3)};_t(e,o,-i,i,Y.f1,Y.f2,[g],{depth:.3}),yt(e,{...g,recess:.1,frame:s,style:n.narrow?{transom:.3,mullion:!1}:{transom:.3,mullion:!1,cols:3,rows:1},sillMat:a,curtains:+(n.seed%4==1)}),e.box(a,0,8.72,.02,t,.14,.06),e.box(a,0,g.y+g.h+.12,.03,.2,.42,.08);for(let t of[-1,1])e.box(a,t*(i-m/2),g.y+g.h-g.arch,.02,m,.2,.06),e.box(a,t*(i-m/2),10,.02,m,.16,.05),n.narrow||e.add(new I(.18,.3,.07),a,W(t*h*.3,g.y+g.h-g.arch*.35+.1,.03,0,0,-t*.5));e.box(r.green,0,(Y.f2+Y.band)/2,-.02,t,Y.band-Y.f2,.3),e.box(a,0,Y.f2+.04,.03,t,.08,.1),e.box(a,0,Y.band-.04,.03,t,.08,.1);let _=n.narrow?.18:.42,v=t-2*_,y={x:0,y:13.1,w:v,h:2.85,arch:Math.min(.8,v*.36)};_t(e,o,-i,i,Y.band,Y.f3,[y],{depth:.3}),yt(e,{...y,recess:.1,frame:s,style:n.narrow?{transom:.34,mullion:!1}:{transom:.34,mullion:!1,cols:3,rows:1},sillMat:a}),e.box(a,0,12.98,.02,t,.12,.06),e.box(a,0,y.y+y.h+.1,.03,.2,.4,.08);for(let t of[-1,1]){for(let n=13.45;n<16.2;n+=.62)e.box(a,t*(i-_/2),n,.02,_,.2,.05);n.narrow||e.add(new I(.18,.3,.07),a,W(t*v*.3,y.y+y.h-y.arch*.3+.08,.03,0,0,-t*.55))}e.box(o,0,(Y.f3+Y.top)/2,-.15,t,Y.top-Y.f3,.3),e.box(a,0,Y.f3+.05,.04,t,.1,.12);let b=Math.max(1,Math.round(t/.55));for(let n=0;n<b;n++)e.box(a,-i+t*(n+.5)/b,Y.f3+.42,.03,.17,.17,.08);e.box(a,0,Y.top-.05,0,t,.12,.44)}function nn(e,{x0:t=11.2,cx:n=21.2,zEnd:r=-22,R:i=2.2}={}){let a=en(),o=(t,n,r)=>{let i=new ve;tn(i,t,n),e.addBatch(i,r)},s=n-i-t,c=Math.max(2,Math.round(s/2.7)),l=s/c;for(let e=0;e<c;e++)o(l,{seed:e,lit:e===1},W(t+l*(e+.5),0,0));let u=Math.PI/2/3,d=2*i*Math.sin(u/2),f=i*Math.cos(u/2);for(let e=0;e<3;e++){let t=u*(e+.5);o(d,{narrow:!0,door:e===1,seed:7+e},W(n-i+Math.sin(t)*f,0,-i+Math.cos(t)*f,0,t,0))}for(let t=0;t<=3;t++){let r=u*t,a=n-i+Math.sin(r)*i,o=-i+Math.cos(r)*i;e.add(new E(.15,.15,Y.f1,12),q.plasterCream,W(a,Y.f1/2,o),{worldUV:!1}),e.add(new E(.13,.13,Y.top-Y.f1,12),q.brickPurple,W(a,(Y.f1+Y.top)/2,o));for(let t of[Y.g-.04,Y.f1-.03,Y.band,Y.f3+.05,Y.top-.05])e.add(new E(.21,.21,.12,12),q.plasterCream,W(a,t,o),{worldUV:!1})}let p=-i-r,m=Math.max(2,Math.round(p/2.8)),h=p/m;for(let e=0;e<m;e++)o(h,{seed:20+e,awning:e<m-1,lit:e%3==1},W(n,0,-i-h*(e+.5),0,Math.PI/2,0));{let t=Math.PI/4,r=n-i+Math.sin(t)*(i+.55),o=-i+Math.cos(t)*(i+.55);e.add(new I(2.7,.07,1.25),a.tile,W(r,3,o,.36,t,0,1,1,1),{worldUV:!1});for(let n=-4;n<=4;n++)e.add(new E(.05,.05,1.25,8).rotateX(Math.PI/2),a.tile,W(r+Math.cos(t)*n*.3,3.03,o-Math.sin(t)*n*.3,.36,t,0),{worldUV:!1});e.add(new B(1.9,.42),a.sign2,W(n-i+Math.sin(t)*(i+.08),3.62,-i+Math.cos(t)*(i+.08),0,t,0),{worldUV:!1})}for(let[r,o,s]of[[n+.5,-i-h*1,0],[t+l*1,.5,Math.PI/2]]){e.add(new I(.9,.62,.08),q.paintBlack,W(r,4.05,o,0,s,0),{worldUV:!1});for(let t of[-1,1])e.add(new B(.86,.58).rotateY(t>0?0:Math.PI),a.sign,W(r+Math.sin(s)*.045*t,4.05,o+Math.cos(s)*.045*t,0,s,0),{worldUV:!1})}let g=new ie;g.moveTo(t,.3),g.lineTo(n-i,.3),g.absarc(n-i,i,i-.3,-Math.PI/2,0,!1),g.lineTo(n-.3,-r),g.lineTo(t,-r),g.closePath(),e.add(new L(g,8).rotateX(-Math.PI/2),q.lead,W(0,Y.f3+.35,0)),e.box(q.brickDark,t+.06,Y.top/2,r/2,.1,Y.top,-r-.4),e.box(q.brickDark,(t+n)/2,Y.top/2,r+.06,n-t-.3,Y.top,.1),e.box(q.plasterGrey,(t+n)/2-1,Y.top+.9,r/2-2,4.5,2.2,6)}var rn=e=>new A(e),an=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function on(e,t,n,r,i){let a=je(e),o=a.getContext(`2d`),s=o.createImageData(e,e),c=s.data;for(let n=0;n<e*e;n++)c[n*4]=Math.min(255,Math.max(0,t[n*3])),c[n*4+1]=Math.min(255,Math.max(0,t[n*3+1])),c[n*4+2]=Math.min(255,Math.max(0,t[n*3+2])),c[n*4+3]=255;o.putImageData(s,0,0);let l=(e,t)=>{let n=new R(e);return n.wrapS=n.wrapT=be,Array.isArray(r)?n.repeat.set(1/r[0],1/r[1]):n.repeat.set(1/r,1/r),t&&(n.colorSpace=P),n.anisotropy=8,n};return{map:l(a,!0),normalMap:l(Oe(n,e,i),!1)}}function sn(e){let t=1024,n=he(e),r=4.2,i=new Float32Array(t*t*3),a=new Float32Array(t*t),o=K(t,e+1,128,3),s=K(t,e+2,512,1),c=K(t,e+3,32,3),l=[150,142,131];for(let e=0;e<t*t;e++){let t=.78+o[e]*.3+(s[e]-.5)*.25;i[e*3]=l[0]*t,i[e*3+1]=l[1]*t,i[e*3+2]=l[2]*t,a[e]=.12+s[e]*.1}let u=[[130,72,58,.4],[120,66,55,.22],[140,82,63,.13],[106,60,54,.12],[92,54,48,.07],[128,86,72,.06]],d=()=>{let e=n();for(let t of u)if((e-=t[3])<=0)return t;return u[0]};for(let e=0;e<32;e++){let l=e%2==1,u=l?18:9,f=t/u,p=l?f*.5:(e>>1)%2*f*.5;for(let m=-1;m<=u;m++){let u=d(),h=.9+n()*.2,g=(n()-.5)*16,_=[u[0]*h+g,u[1]*h+g*.35,u[2]*h],v=l&&n()<.35?.72+n()*.12:1,y=n()<.025?.12+n()*.18:0,b=(n()-.5)*.12,x=n()*.08,S=p+m*f+r/2+(n()-.5)*1.2,C=f-r,w=e*32+r/2,T=27.8,E=n()<.3?[n()<.5?0:1,n()<.5?0:1,3+n()*5]:null;for(let e=Math.floor(w);e<w+T;e++){let n=(e%t+t)%t,r=Math.min(e-w,w+T-e);for(let l=Math.floor(S);l<S+C;l++){let u=(l%t+t)%t,d=n*t+u,f=Math.min(l-S,S+C-l),p=Math.min(f,r);if(E){let t=E[0]?S+C:S,n=E[1]?w+T:w;if(Math.abs(l-t)+Math.abs(e-n)<E[2])continue}let m=an(0,2.6,p),h=(l-S)/C,g=(.86+o[d]*.22+(c[d]-.5)*.12)*v*(1+b*(h-.5))*(.9+.1*m);s[d]>.8?g*=.82:s[d]<.18&&(g*=1.1);let D=_[0]*g,O=_[1]*g,k=_[2]*g;if(y){let e=y*an(.4,.8,c[d]);D+=(205-D)*e,O+=(196-O)*e,k+=(182-k)*e}i[d*3]=D,i[d*3+1]=O,i[d*3+2]=k,a[d]=.5+.32*m-x*h+o[d]*.1+(s[d]>.85?-.06:0)}}}}return on(t,i,a,2,3.2)}function cn(e,t,n=1.5){let r=new Float32Array(786432),i=new Float32Array(262144),a=K(512,e,4,5),o=K(512,e+1,160,2),s=K(512,e+2,256,1),c=K(512,e+3,8,3);for(let e=0;e<512;e++)for(let n=0;n<512;n++){let l=e*512+n,u=Math.sin(e/512*Math.PI*18+c[l]*6)*.5+.5,d=.86+a[l]*.2+(o[l]-.5)*.12-u*.03,f=+(s[l]>.82);f&&(d*=.78),r[l*3]=t[0]*d,r[l*3+1]=t[1]*d,r[l*3+2]=t[2]*d,i[l]=o[l]*.35+a[l]*.1-f*.25}return on(512,r,i,n,1.6)}function ln(e){let t=he(e),n=new Float32Array(786432),r=new Float32Array(262144),i=K(512,e,4,5),a=K(512,e+1,200,2),o=K(512,e+2,256,1),s=Array.from({length:64},()=>t()*6.28);for(let e=0;e<512;e++)for(let t=0;t<512;t++){let c=e*512+t,l=Math.sin(t*1.9+s[e>>3&63])*.5+.5,u=.82+i[c]*.26+(a[c]-.5)*.14-l*.05,d=104*u,f=107*u,p=110*u;o[c]>.86&&(d+=45,f+=45,p+=44),n[c*3]=d,n[c*3+1]=f,n[c*3+2]=p,r[c]=l*.25+a[c]*.3}return on(512,n,r,1,1.8)}function un(e,t){let n=new Float32Array(196608),r=new Float32Array(65536),i=K(256,e,64,2),a=K(256,e+1,4,4),o=K(256,e+2,16,3);for(let e=0;e<256;e++)for(let s=0;s<256;s++){let c=e*256+s,l=Math.sin(s*.9+a[c]*18+i[c]*3)*.5+.5,u=.9+l*.08+(i[c]-.5)*.08,d=an(.72,.8,o[c]);n[c*3]=t[0]*u+d*18,n[c*3+1]=t[1]*u+d*10,n[c*3+2]=t[2]*u+d*6,r[c]=l*.3+i[c]*.15-d*.2}return on(256,n,r,1,1.2)}var dn;function fn(){if(dn)return dn;let e=sn(71),t=Ee({base:[150,133,116],seed:73}),n=pn(),r=cn(74,[186,181,170]),i=Ne({base:[234,231,222],seed:76,amount:.05,streaks:.06,rough:.3}),a=ln(75),o=un(77,[26,54,40]);return dn={brick:Pe(rn({map:e.map,normalMap:e.normalMap,roughness:.9}),`wall`,.8),rings:[6698538,6041636,7223853,5647394].map(e=>rn({color:e,roughness:.88,normalMap:r.normalMap})),tile:rn({map:n,roughness:.8}),tileFlat:rn({map:n,normalMap:t.normalMap,normalScale:new y(.7,.7),roughness:.8}),pale:Pe(rn({map:r.map,normalMap:r.normalMap,roughness:.82}),`wall`,.5),frieze:Pe(rn({map:i.map,normalMap:i.normalMap,roughness:.7}),`wall`,.3),grey:Pe(rn({map:a.map,normalMap:a.normalMap,roughness:.72}),`wall`,.4),zinc:rn({color:6974571,roughness:.75}),frame:rn({color:1909800,roughness:.38}),door:rn({map:o.map,normalMap:o.normalMap,normalScale:new y(.6,.6),roughness:.32,metalness:.05}),panel:rn({color:3500622,roughness:.45}),lampGlass:rn({color:9075290,emissive:16760944,emissiveIntensity:.35,roughness:.15}),glow:rn({color:2760210,emissive:16758888,emissiveIntensity:.6,roughness:1}),bulb:rn({color:16773584,emissive:16767392,emissiveIntensity:2.5}),leaf:rn({vertexColors:!0,roughness:.5,side:2}),leafCore:rn({color:1715220,roughness:.9}),stem:rn({color:4864554,roughness:.9}),cane:rn({color:8226112,roughness:.5}),planter:rn({color:3027504,roughness:.6,metalness:.2}),soil:rn({color:2760471,roughness:1}),terracotta:rn({color:10113590,roughness:.9})},dn}var X={worldUV:!1};function pn(){let e=je(512),t=e.getContext(`2d`),n=he(731),r=512/6;for(let e=0;e<6;e++)for(let i=0;i<8;i++){let a=.92+n()*.14,o=(n()-.5)*14,s=n()<.1?[124,116,106]:[136,122,108];t.fillStyle=`rgb(${s[0]*a+o|0},${s[1]*a+o*.4|0},${s[2]*a|0})`,t.fillRect(i*64,e*r,64,r);let c=t.createLinearGradient(0,e*r,0,e*r+r*.35);c.addColorStop(0,`rgba(30,26,22,0.35)`),c.addColorStop(1,`rgba(30,26,22,0)`),t.fillStyle=c,t.fillRect(i*64,e*r,64,r*.35);for(let a=0;a<9;a++)t.fillStyle=n()<.5?`rgba(96,100,66,0.3)`:n()<.5?`rgba(60,55,50,0.22)`:`rgba(190,186,160,0.25)`,t.beginPath(),t.arc(i*64+n()*64,e*r+n()*r,1+n()*4,0,Math.PI*2),t.fill()}let i=K(512,733,6,4),a=K(512,734,128,2),o=t.getImageData(0,0,512,512),s=o.data;for(let e=0;e<i.length;e++){let t=.88+i[e]*.2+(a[e]-.5)*.12;s[e*4]*=t,s[e*4+1]*=t,s[e*4+2]*=t}t.putImageData(o,0,0);let c=new R(e);return c.wrapS=c.wrapT=be,c.repeat.set(.5,.5),c.colorSpace=P,c.anisotropy=8,c}function mn(e){let t=[],n=[],r=[],i=[],a=new G,o=new V,s=new V,c=new V,l=new V;return{leaf:(u,d,f,p,m,h,g,_=.3,v=1)=>{o.copy(d).normalize(),s.crossVectors(f,o),s.lengthSq()<1e-6&&s.set(1,0,0),s.normalize(),c.crossVectors(o,s).normalize();let y=[[0,0,0],[-m/2,p*.42,m*_],[0,p,m*.1],[m/2,p*.42,m*_]],b=t.length/3,x=(.8+e()*.4)*v;a.set(h);for(let[e,i,d]of y){l.copy(u).addScaledVector(s,e).addScaledVector(o,i).addScaledVector(c,d),t.push(l.x,l.y,l.z),n.push(g.x,g.y,g.z);let f=i/p;r.push(a.r*x*(.8+f*.3),a.g*x*(.82+f*.28),a.b*x*(.85+f*.2))}i.push(b,b+1,b+2,b,b+2,b+3)},build:()=>{let e=new H;return e.setAttribute(`position`,new m(t,3)),e.setAttribute(`normal`,new m(n,3)),e.setAttribute(`uv`,new m(new Float32Array(t.length/3*2),2)),e.setAttribute(`color`,new m(r,3)),e.setIndex(i),e},count:()=>i.length/3}}var hn=e=>{let t=e()*2-1,n=e()*6.283,r=Math.sqrt(1-t*t);return new V(r*Math.cos(n),t,r*Math.sin(n))};function gn(e,t,n,r,i,a=3){let o=new V(...n),s=new V(...r),c=o.distanceTo(s);if(c<.001)return;let l=new de().setFromUnitVectors(new V(0,1,0),s.clone().sub(o).normalize()),d=new u().compose(o.clone().add(s).multiplyScalar(.5),l,new V(1,1,1));e.add(new E(i*.8,i,c,a,1,!0),t,d,X)}function _n(e,t,n,r,i,a,{leafLen:o=.09,leafW:s=.085,density:c=520,droop:l=.8,wallZ:u=null,fold:d=.2}={}){i>.16&&t.push([r.clone(),i]);let f=Math.max(22,Math.round(i*i*c));for(let t=0;t<f;t++){let t=hn(n);u!==null&&r.z+t.z*i<u+.03&&(t.z=Math.abs(t.z)*.6+.1),t.normalize();let c=r.clone().addScaledVector(t,i*(.78+n()*.32)),f=t.clone().multiplyScalar(.7).add(new V((n()-.5)*.6,-l*(.4+n()*.6),(n()-.5)*.3)),p=t.clone().add(new V(0,.35,.25)).normalize(),m=.62+.38*an(-.6,.7,t.y*.5+t.z*.5),h=o*(.75+n()*.5);e.leaf(c,f,t,h,h/o*s,a[n()*a.length|0],p,d,m)}}function vn(e,t,n,r=1){for(let[i,a]of t)e.add(new p(a*.52,0),n,W(i.x,i.y,i.z,0,0,0,1,.9,r),X)}var yn=[2837026,3364138,4022832,2375453,5009974,3100966];function bn(e,t,n,r,i,{avoid:a=()=>!1,maxClumps:o=150}={}){let s=fn(),c=mn(t),l=[],u=[],d=(o,c,l,f,p)=>{let m=o,h=c,g=.03,_=o,v=c,y=.03;for(let o=0;o<f;o++){let c=m+l*.11+(t()-.5)*.08,f=Math.min(r,h+.1+t()*.05-Math.abs(l)*.05),b=i*(.18+.82*an(.5,r*.85,h))*(.75+.5*Math.sin(h*2.3+n));if(Math.abs(c-n)>b||a(c,f))l=-l*.7+(t()-.5)*.2;else{if(m=c,h=f,g=.025+t()*.02,o%3==2&&p<2&&(gn(e,s.stem,[_,v,y],[m,h,g],Math.max(.007,.024-p*.008-h*.002),4),_=m,v=h,y=g),o%3==1&&h>.7){let e=an(.7,3,h),n=(.14+t()*.13)*(.6+.75*e);u.push([new V(m+(t()-.5)*.15,h+(t()-.5)*.12,.06+n*(.55+t()*.6)),n,.9])}if(h>=r-.01)break;p<3&&t()<.12&&h>1.2&&d(m,h,(t()<.5?-1:1)*(.6+t()*.6),6+(t()*16|0),p+1)}}};for(let e=0;e<5;e++)d(n+(t()-.5)*.3,0,(t()-.5)*.8,72,0);for(let e=0;e<7;e++){let e=new V(n+(t()-.5)*i*1.4,r-.3-t()*1.6,.1+t()*.2);a(e.x,e.y)||u.push([e,.12+t()*.1,1.2])}for(let e=u.length-1;e>0;e--){let n=t()*(e+1)|0;[u[e],u[n]]=[u[n],u[e]]}let f=u.slice(0,o),p=u.length>o?Math.min(1.35,Math.sqrt(u.length/o)):1;for(let[e,n,r]of f){let i=n*p;e.z=Math.max(e.z,.05+i*.6),_n(c,l,t,e,i,yn,{wallZ:0,droop:r,density:800,leafLen:.1,leafW:.095})}e.add(c.build(),s.leaf,null,{worldUV:!1,keepColor:!0})}var xn=[5208620,6195764,4155942,7049018,8816970,4550442];function Sn(e,t,n,r,i=1.3){let a=fn(),o=mn(t),s=.55;e.box(a.planter,n,s/2,r,i,s,.5,X),e.box(a.planter,n,.535,r,i+.04,.03,.54,X),e.box(a.soil,n,.5,r,i-.06,.02,.44,X);let c=Math.round(i*13);for(let l=0;l<c;l++){let c=n+(t()-.5)*(i-.15),l=r+(t()-.5)*.35,u=2+t()*1.2,d=new V((c-n)*.45+(t()-.5)*.25,1,(l-r)*.6+.1+t()*.12).normalize(),f=new V(c,s,l).addScaledVector(d,u);gn(e,a.cane,[c,.5,l],[f.x,f.y,f.z],.012+t()*.006,5);for(let i=u*(.22+t()*.12);i<u;i+=.19+t()*.08){let f=new V(c,s,l).addScaledVector(d,i),p=t()*Math.PI*2,m=i/u,h=.14+.16*Math.sin(Math.PI*Math.min(1,m*1.05)),g=f.clone().add(new V(Math.cos(p)*h*.8,.02,Math.sin(p)*h*.8));gn(e,a.cane,[f.x,f.y,f.z],[g.x,g.y,g.z],.004,3);let _=12+(t()*6|0);for(let e=0;e<_;e++){let e=p+(t()-.5)*2.4,i=new V(Math.cos(e),0,Math.sin(e)),a=i.clone().multiplyScalar(.75).add(new V(0,-.25-t()*.6,0)),s=g.clone().sub(new V(n,g.y,r)).normalize().add(new V(0,.7,0)).normalize(),c=.7+.3*m;o.leaf(g.clone().addScaledVector(i,t()*.1).add(new V(0,(t()-.5)*.12,0)),a,new V(0,1,0),.17+t()*.12,.034+t()*.014,xn[t()*xn.length|0],s,.14,c)}}}e.add(o.build(),a.leaf,null,{worldUV:!1,keepColor:!0})}function Cn(e,t,n,r,i,a=.8){let o=fn(),s=mn(t),c=[];e.box(o.terracotta,n,r+.08,i,a,.16,.18,X);for(let e=0;e<4;e++)_n(s,c,t,new V(n+(e-1.5)*a*.24,r+.24+t()*.06,i+.02),.13+t()*.04,yn.slice(3),{leafLen:.07,leafW:.07,density:1300,droop:.3});for(let o=0;o<22;o++){let o=new V(n+(t()-.5)*a*.9,r+.36+t()*.1,i+(t()-.5)*.2);e.add(new p(.03,0),t()<.8?q.paintRed:q.paintWhite,W(o.x,o.y,o.z),X)}vn(e,c,o.leafCore,1),e.add(s.build(),o.leaf,null,{worldUV:!1,keepColor:!0})}function wn(e,t,n,r,i,a,o,s,c,l,u=4){let d=new ie;d.moveTo(n+Math.cos(o)*a,r+Math.sin(o)*a),d.absarc(n,r,a,o,s,!1),d.lineTo(n+Math.cos(s)*i,r+Math.sin(s)*i),d.absarc(n,r,i,s,o,!0),d.closePath(),e.add(new ae(d,{depth:l-c,bevelEnabled:!1,curveSegments:u}),t,W(0,0,c))}function Tn(e,t,n,r,i){let a=(n*n/4+i*i)/(2*i),o=t+r-a,s=Math.atan2(t+r-i-o,n/2);return{cx:e,cy:o,R:a,a0:s,a1:Math.PI-s}}function En(e,t,{cx:n,cy:r,R:i,a0:a,a1:o},s=.22,c=0){let l=fn(),u=i+s/2,d=Math.max(5,Math.round(u*(o-a)/.074)),f=(o-a)/d;for(let i=0;i<d;i++){let o=a+(i+.5)*f,d=u*f-.011;e.add(new I(d,s,.05),l.rings[t()*4|0],W(n+Math.cos(o)*u,r+Math.sin(o)*u,c+(t()-.5)*.006,0,0,o-Math.PI/2))}}function Dn(e,t,n,r,i,a,o){let s=new V(r[0]-n[0],r[1]-n[1],r[2]-n[2]),c=s.length(),l=new de().setFromUnitVectors(new V(0,0,1),s.normalize()),d=new u().compose(new V((n[0]+r[0])/2,(n[1]+r[1])/2,(n[2]+r[2])/2),l,new V(1,1,1));e.add(new I(i,a,c),t,d,o)}function On(e,t,n,r,i,a,o,s,c){let l=Math.hypot(i-n,a-r);e.add(new I(l,s,c),t,W((n+i)/2,(r+a)/2,o,0,0,Math.atan2(a-r,i-n)))}function kn(e,t,n,r){let i=new H;i.setAttribute(`position`,new m([...n[0],...n[1],...n[2],...n[0],...n[2],...n[3]],3)),i.setAttribute(`uv`,new m([...r[0],...r[1],...r[2],...r[0],...r[2],...r[3]],2)),i.computeVertexNormals(),e.add(i,t,null,X)}function An(e,t,n,r,i,a,o,s,c,l=q.interior){let u=r-n,d=.06;for(let o of[-1,1])e.box(c,t+o*(i/2-d/2),(n+r)/2,a-.04,d,u,.08);e.box(c,t,n+d/2,a-.04,i,d,.08),e.box(c,t,r-d/2,a-.04,i,d,.08);for(let s=1;s<o;s++)e.box(c,t-i/2+i*s/o,(n+r)/2,a-.045,s===o/2?.06:.03,u,.06);for(let r=1;r<s;r++)e.box(c,t,n+u*r/s,a-.045,i,.03,.06);e.add(new B(i-.04,u-.04),q.glass,W(t,(n+r)/2,a-.07),X),e.add(new B(i+.6,u+.3),l,W(t,(n+r)/2,a-.15),X)}function jn(e,t,n,r,i,a,o,s){wn(e,o,t,n,r-.07,r+.01,0,Math.PI,i-.1,i,6),wn(e,o,t,n,r*.3,r*.3+.045,0,Math.PI,i-.09,i-.02,5);for(let s=1;s<a;s++){let c=s/a*Math.PI,l=r*.3+.03,u=r-.06,d=(l+u)/2;e.add(new I(.03,u-l,.06),o,W(t+Math.cos(c)*d,n+Math.sin(c)*d,i-.055,0,0,c-Math.PI/2))}e.box(o,t,n-.02,i-.06,2*r+.02,.16,.14),e.add(new xe(r-.04,20,0,Math.PI),q.glass,W(t,n+.06,i-.075),X),e.add(new xe(r,20,0,Math.PI),q.interior,W(t,n+.05,s+.02),X)}function Mn(e,t,n,r,i,a,o,{glazedFrom:s=0}={}){let c=r-n,l=(n+r)/2,u=a-i;e.box(t,l,(i+a)/2,o-.035,c,u,.07);let d=(n,r,i,a,s,c)=>{e.box(t,(n+r)/2,i+s/2,o+c/2,r-n,s,c),e.box(t,(n+r)/2,a-s/2,o+c/2,r-n,s,c),e.box(t,n+s/2,(i+a)/2,o+c/2,s,a-i-2*s,c),e.box(t,r-s/2,(i+a)/2,o+c/2,s,a-i-2*s,c)},f=n+.13,p=r-.13;if(d(f,p,i+.18,i+u*.27,.05,.035),e.box(t,l,i+.18+(u*.27-.18)/2,o+.012,p-f-.2,u*.27-.38,.025),s){let n=i+s,r=a-.16;d(f,p,n,r,.05,.04),e.box(t,l,(n+r)/2,o+.01,.03,r-n,.03);for(let i=1;i<3;i++)e.box(t,l,n+(r-n)*i/3,o+.01,p-f,.03,.03);e.add(new B(p-f,r-n),q.glass,W(l,(n+r)/2,o+.002),X)}else{let n=i+u*.33,r=a-.18;d(f,p,n,r,.05,.035),e.box(t,l,(n+r)/2,o+.012,p-f-.2,r-n-.2,.025);let s=(n+r)/2+.1,c=Math.min(.32,(p-f)*.3);e.add(new T(c,.022,6,22),t,W(l,s,o+.03,0,0,0,1,1.6,1),X),e.add(new T(c*.45,.018,6,16),t,W(l,s,o+.03,0,0,0,1,1.5,1),X)}}function Nn(e,t,n){let r=fn(),a=q.iron,o=.5;e.box(a,t,n-.35,.02,.1,.5,.04),Tt(e,a,[t,n-.25,.02],[t,n-.25,.54],.022,6),Tt(e,a,[t,n-.55,.02],[t,n-.27,o*.65],.016,6),e.add(new T(.11,.012,5,12,Math.PI),a,W(t,n-.36,o*.4,0,Math.PI/2,0),X),e.add(new E(.06,.04,.1,6),a,W(t,n-.2,o),X),e.add(new E(.17,.115,.44,6),r.lampGlass,W(t,n+.07,o),X),e.add(new E(.135,.135,.035,6),a,W(t,n-.15,o),X),e.add(new E(.19,.19,.035,6),a,W(t,n+.3,o),X);for(let r=0;r<6;r++){let i=r/6*Math.PI*2+Math.PI/6;Tt(e,a,[t+Math.sin(i)*.12,n-.15,o+Math.cos(i)*.12],[t+Math.sin(i)*.175,n+.3,o+Math.cos(i)*.175],.008,4)}e.add(new i(.23,.2,6),a,W(t,n+.42,o),X),e.add(new E(.035,.05,.1,6),a,W(t,n+.56,o),X),e.add(new M(.035,8,6),a,W(t,n+.64,o),X)}function Pn(e,t,n){let r=new ie;r.moveTo(0,0),r.lineTo(.06,0),r.bezierCurveTo(.2,0,.09,e*.55,t*.55,e*.8),r.quadraticCurveTo(t*.85,e*.9,t,e*.92),r.lineTo(t,e),r.lineTo(0,e),r.closePath();let i=new ae(r,{depth:n,bevelEnabled:!1,curveSegments:6});return i.translate(0,0,-n/2),i.rotateY(-Math.PI/2),i}function Fn(e,t,n,r,i,a,{lambda:o=.25,A:s=.028,lip:c=.032,Lc:l=1/3,seg:u=3,s0:d=-.08}={}){let f=Math.max(2,Math.round((r-n)/o*u)),p=[],h=[],g=[],_=e=>s*(Math.sin(2*Math.PI*e/o)+.22*Math.sin(4*Math.PI*e/o));for(let e=d;e<i-.02;e+=l){let t=Math.min(e+l+.07,i+.03),o=p.length/3,s=[[t,0,0],[e,c,0]];for(let[e,t,i]of s)for(let o=0;o<=f;o++){let s=n+(r-n)*o/f,c=_(s),l=a(e,t+c);p.push(s,l[0],l[1]),h.push(s,(i?e+t+c:e)-d)}let u=e=>o+e*(f+1);for(let e=0;e<f;e++){let t=u(1)+e,n=u(1)+e+1,r=u(0)+e+1,i=u(0)+e;g.push(t,n,r,t,r,i)}}let v=new H;v.setAttribute(`position`,new m(p,3)),v.setAttribute(`uv`,new m(h,2)),v.setIndex(g),v.computeVertexNormals(),e.add(v,t,null,X)}var Z={imp:3.6,band0:5.62,band1:6.5,f1:7.15,f1h:2.7,f1a:.3,sc0:10.3,sc1:10.97,f2:11.35,f2h:2.4,f3:15.05,f3h:1.95,ua:.4,pairTop:16.75,panel0:13.65,panel1:14.2,frz0:17.45,frz1:19.5},In=.5,Ln=[[`sd`,1.65],[`L`,4.9],[`sw`,8.2],[`L`,11.3],[`sw`,14.5],[`sg`,17.1],[`Lp`,20.5],[`sw`,23.9]],Rn=[[`S`,1.65],[`P`,4.9],[`S`,8.2],[`P`,11.3],[`S`,14.5],[`S`,17.1],[`P`,20.5],[`S`,23.9]];function zn(e,{w:t=26,depth:n=15}={}){let r=fn(),i=he(1907),a=t/2,o=t/26,s=e=>-a+e*o,c=r.brick,l=r.pale,u=r.grey,d=r.frame,f=q.paintWhite,p=.78*Math.min(1,o),m=Ln.map(([e,t])=>{let n=e[0]===`L`,r=n?1.35:.78,i=e===`sw`?1.3:0;return{t:e,x:s(t),R:r,y:i,big:n,door:e!==`sw`,bw:n?.36:.3}});_t(e,c,-a,a,-.2,Z.band0,m.map(e=>({x:e.x,y:e.y,w:2*e.R,h:Z.imp+e.R-e.y,arch:e.R})),{depth:In});{let t=-a,n=[];for(let e of m)e.door&&(n.push([t,e.x-e.R]),t=e.x+e.R);n.push([t,a]);for(let[t,r]of n)r-t>.01&&(e.box(q.bluestone,(t+r)/2,.24,-.04,r-t,.48,.16),e.box(q.bluestone,(t+r)/2,.5,-.03,r-t,.05,.12))}for(let t of m){let n=t.big?11:9,r=t.R,i=t.R+t.bw;for(let a=0;a<n;a++){let o=a/n*Math.PI+.004,s=(a+1)/n*Math.PI-.004;a!==(n-1)/2&&(wn(e,l,t.x,Z.imp,r,i-.06,o,s,-.02,.055,3),wn(e,l,t.x,Z.imp,i-.065,i,o,s,-.02,.085,3),wn(e,l,t.x,Z.imp,r,r+.05,o,s,-.02,.07,3))}let a=.24,o=t.big?.42:.34,s=Z.imp+r-.02,c=Z.imp+i+.16,u=new ie;u.moveTo(t.x-a/2,s),u.lineTo(t.x+a/2,s),u.lineTo(t.x+o/2,c),u.lineTo(t.x-o/2,c),u.closePath(),e.add(new ae(u,{depth:.14,bevelEnabled:!1}),l,W(0,0,-.02)),e.box(l,t.x,c-.03,.13,o+.04,.06,.04),t.t===`sw`&&(e.box(l,t.x,t.y-.06,-.08,2*t.R+.24,.12,.34),e.box(l,t.x,t.y-.15,0,2*t.R+.1,.06,.12))}{let t=[[-a+.02,m[0].x-m[0].R]];for(let e=0;e<m.length-1;e++)t.push([m[e].x+m[e].R,m[e+1].x-m[e+1].R]);t.push([m[m.length-1].x+m[m.length-1].R,a-.02]),t.forEach(([n,r],i)=>{let a=n,o=r;i===0&&(a=Math.max(n,r-m[0].bw-.32)),i===t.length-1&&(o=Math.min(r,n+m[m.length-1].bw+.32)),e.box(l,(a+o)/2,Z.imp-.14,-.02,o-a,.24,.14),e.box(l,(a+o)/2,Z.imp-.035,0,o-a+.03,.07,.2),e.box(l,(a+o)/2,Z.imp-.27,.02,o-a,.03,.08)})}for(let t of m){let i=t.x,a=t.R,o=-.3;for(let n of[-1,1])e.box(r.door,i+n*(a-.055),(t.y+Z.imp)/2,-.37,.11,Z.imp-t.y,.14);if(jn(e,i,Z.imp,a,-.27999999999999997,t.big?9:6,r.door,-.5),t.door&&e.box(q.bluestone,i,.03,-.16,2*a,.06,.36),t.t===`L`){Mn(e,r.door,i-a+.11,i-.005,.06,Z.imp-.1,o),Mn(e,r.door,i+.005,i+a-.11,.06,Z.imp-.1,o),e.box(r.door,i,(Z.imp-.04)/2,-.27999999999999997,.05,Z.imp-.16,.04);for(let t of[-1,1])e.box(q.iron,i+t*.09,1.25,-.26,.03,.22,.03)}else if(t.t===`sw`)An(e,i,t.y,Z.imp-.1,2*a-.22,-.27999999999999997,2,3,r.door);else if(t.t===`sd`){Mn(e,r.door,i-a+.11,i+a-.11,.06,2.35,o);for(let t=0;t<3;t++)e.box(q.brass,i-.28+t*.28,1.95,-.26,.18,.06,.02,X);e.box(r.door,i,2.4,-.32,2*a-.22,.12,.12),An(e,i,2.46,Z.imp-.1,2*a-.22,-.27999999999999997,2,1,r.door)}else if(t.t===`sg`)Mn(e,r.door,i-a+.11,i+a-.11,.06,Z.imp-.1,o,{glazedFrom:1.15}),e.add(new B(2*a+.3,Z.imp),q.interior,W(i,Z.imp/2,-.48),X),e.box(q.brass,i+a-.3,1.1,-.26,.03,.2,.03,X);else if(t.t===`Lp`){let t=Math.min(8,n-3),o=2*a;e.box(q.bluestone,i,-.04,-t/2,o,.08,t),e.box(q.klinker,i,-.02,-t/2-.2,o-.6,.06,t-.6);for(let n of[-1,1]){e.box(q.plasterCream,i+n*(a+.05),Z.imp/2,-.5-(t-In)/2,.1,Z.imp,t-In),e.box(q.plasterDark,i+n*(a-.01),.45,-.5-(t-In)/2,.02,.9,t-In);let o=a-.12;e.box(r.door,i+n*(a-.08),(.06+Z.imp-.1)/2,-.5-o/2,.07,Z.imp-.16,o)}e.box(q.plasterCream,i,Z.imp-.02,-.5-(t-In)/2,o+.2,.1,t-In);let s=-t;_t(e,q.plasterCream,i-a-.1,i+a+.1,-.05,Z.imp,[{x:i,y:.05,w:1.8,h:2.95}],{depth:.15,zFront:s}),An(e,i,.05,3,1.8,s-.01,4,3,d,r.glow),e.add(new M(.13,12,8),r.bulb,W(i,Z.imp-.35,-t*.45),X),Tt(e,q.iron,[i,Z.imp-.05,-t*.45],[i,Z.imp-.25,-t*.45],.01,5),e.box(q.iron,i,Z.imp-.26,-t*.45,.22,.04,.22,X),e.box(q.plasterDark,i-a+.35,.55,-t*.7,.55,1.1,.6,X),e.box(q.paintGreen,i-a+.35,1.12,-t*.7,.58,.05,.64,X)}}let h=e=>(m[e].x+m[e].R+m[e].bw+m[e+1].x-m[e+1].R-m[e+1].bw)/2;for(let t of[0,2,5])Nn(e,h(t),4.75);{let t=he(4242);bn(e,t,h(1),6.9,1.7,{avoid:(e,t)=>m.some(n=>{let r=Math.abs(e-n.x);return r>n.R-.04||t<n.y?!1:t<Z.imp+Math.sqrt(Math.max(0,n.R*n.R-r*r))})}),Sn(e,t,s(8.2)+.15,.42,1.3),Sn(e,t,s(14.5)+.35,.42,1.2),Cn(e,t,s(8.2),Z.f2,0,.9),Cn(e,t,s(14.5),Z.f1,0,.9)}e.box(u,0,(Z.band0+6.32)/2,-.23,t,6.32-Z.band0,.54),e.box(u,0,Z.band0+.04,-.215,t,.08,.5700000000000001),e.box(u,0,6.38,-.19,t+.06,.12,.62),e.box(u,0,6.46,-.21,t+.03,.06,.58);for(let n=1;n<13;n++)e.box(q.plasterDark,-a+t*n/13,(Z.band0+6.32)/2,.041,.01,6.32-Z.band0-.1,.004,X);let g=[];for(let[e,t]of Rn)if(e===`S`)g.push({x:s(t),w:1.45});else for(let e of[-1,1])g.push({x:s(t)+e*p,w:1.2});_t(e,c,-a,a,Z.band1,Z.sc0,g.map(e=>({x:e.x,y:Z.f1,w:e.w,h:Z.f1h,arch:Z.f1a})),{depth:In});let _={transom:.3,mullion:!0,mullionTop:!0,bars:[.5]},v=()=>{let e=i();return e<.12?1:e<.22?3:0};for(let t of g)yt(e,{x:t.x,y:Z.f1,w:t.w,h:Z.f1h,arch:Z.f1a,z:0,recess:.14,frame:d,style:_,sill:!1,curtains:v(),lit:i()<.06}),En(e,i,Tn(t.x,Z.f1,t.w,Z.f1h,Z.f1a)),e.box(l,t.x,Z.f1-.07,-.06,t.w+.26,.14,.3),e.box(l,t.x,Z.f1-.005,-.1,t.w,.02,.2);e.box(u,0,(Z.sc0+10.86)/2,-.23,t,10.86-Z.sc0,.54),e.box(u,0,Z.sc0+.04,-.215,t,.08,.5700000000000001),e.box(u,0,10.9,-.19,t+.05,.1,.62),e.box(u,0,10.96,-.215,t+.02,.04,.5700000000000001);let y=[],b=[],x=[];for(let[e,t]of Rn)e===`S`?(b.push({x:s(t),y:Z.f2,w:1.45,h:Z.f2h,arch:Z.ua}),b.push({x:s(t),y:Z.f3,w:1.45,h:Z.f3h,arch:Z.ua+.05})):x.push(s(t));for(let e of b)y.push(e);for(let e of x)for(let t of[-1,1])y.push({x:e+t*p,y:Z.f2,w:1.2,h:Z.pairTop-Z.f2,arch:.6});_t(e,c,-a,a,Z.sc1,Z.frz0,y,{depth:In});for(let t of b)yt(e,{...t,z:0,recess:.14,frame:d,style:_,sill:!1,curtains:v(),lit:i()<.06}),En(e,i,Tn(t.x,t.y,t.w,t.h,t.arch)),e.box(l,t.x,t.y-.07,-.06,t.w+.24,.14,.3);for(let t of x){for(let n of[-1,1]){let a=t+n*p,o=1.2;yt(e,{x:a,y:Z.f2,w:o,h:Z.panel0-Z.f2,z:0,recess:.14,frame:d,style:{transom:0,mullion:!0,bars:[.36,.68]},sill:!1,curtains:v()}),yt(e,{x:a,y:Z.panel1,w:o,h:Z.pairTop-Z.panel1,arch:.6,z:0,recess:.14,frame:d,style:{transom:.32,mullion:!0,mullionTop:!0,bars:[.5]},sill:!1}),e.box(r.panel,a,(Z.panel0+Z.panel1)/2,-.2,1.16,Z.panel1-Z.panel0,.08);for(let t of[Z.panel0+.035,Z.panel1-.035])e.box(d,a,t,-.18,o,.07,.1);e.box(r.panel,a,(Z.panel0+Z.panel1)/2,-.155,.8999999999999999,Z.panel1-Z.panel0-.22,.02),En(e,i,Tn(a,Z.f2,o,Z.pairTop-Z.f2,.6)),e.box(l,a,Z.f2-.07,-.06,1.44,.14,.3);let s=Z.panel1+.08,c=s+.9,u=-.05,f=1.16;for(let t of[s,c,s+.12])e.box(q.iron,a,t,u,f,.03,.03,X);for(let t=1;t<9;t++)e.box(q.iron,a-f/2+f*t/9,(s+c)/2,u,.016,c-s,.016,X);for(let t=0;t<2;t++)e.add(new T(.13,.01,4,14),q.iron,W(a+(t-.5)*f*.5,c-.25,u,0,0,0),X)}{let n=p+.97,r=.45,a=Z.pairTop+.25,o=(n*n+r*r)/(2*r),s=a-o,c=Math.atan2(a-r-s,n);En(e,i,{cx:t,cy:s,R:o,a0:c,a1:Math.PI-c},.2,.002),e.box(l,t,a+.08,.02,.22,.3,.06)}}let S=Math.max(4,Math.round(t/1.857)),C=t/S,w=.78,D=.82,O=17.92,k=[];for(let e=0;e<S;e++)k.push(-a+C*(e+.5));let ee=r.frieze;_t(e,ee,-a,a,Z.frz0,Z.frz1,k.map(e=>({x:e,y:O,w,h:D})),{depth:.52,zFront:.02});for(let t of k){yt(e,{x:t,y:O,w,h:D,z:.02,recess:.09,frame:f,style:{transom:.5,mullion:!0,mullionTop:!0},sill:!1,curtains:i()<.2?3:0});for(let n of[-1,1])e.box(f,t+n*.43,18.330000000000002,.04,.08,.8999999999999999,.04);e.box(f,t,18.78,.04,.9400000000000001,.08,.04),e.box(f,t,17.87,.03,1.02,.1,.12)}e.box(f,0,Z.frz0+.05,-.19,t,.1,.62),e.box(f,0,Z.frz0+.13,-.5/2+.045,t,.06,.59),e.box(f,0,Z.frz0-.03,-.215,t,.06,.5700000000000001),e.box(f,0,18.89,-.2,t,.08,.6);let A=Pn(.56,.42,.13),te=S*3;for(let n=1;n<te;n++){let r=-a+t*n/te;e.add(A,f,W(r,18.93,.02)),e.add(new E(.045,.045,.135,10).rotateZ(Math.PI/2),f,W(r,18.99,.1),X)}for(let t of[-1,1])e.add(A,f,W(t*(a-.1),18.93,.02));{let n=Z.frz1;for(let[r,i]of[[.06,.46],[.24,.56],[.05,.62],[.09,.7],[.06,.78]])e.box(f,0,n+r/2,(i+.02-In)/2,t+2*i,r,i-.02+In),n+=r;e.box(f,0,Z.frz1+.02,.5,t+1,.04,.04),e.box(r.zinc,0,n+.012,.30000000000000004/2,t+1.6,.025,1.3)}let ne=Z.frz1+.5,j=48*Math.PI/180,N=Math.sin(j),re=Math.cos(j),P=Math.tan(j),F=-.45,L=ne-.12,R=-n/2,z=(F-R)/re,oe=L+z*N,se=(e,t)=>[L+e*N+t*re,F-e*re+t*N],V=(e,t)=>[L+e*N+t*re,-n-F+e*re-t*N],ce=.35,H=-a+ce,U=a-ce;Fn(e,r.tile,H,U,z,se);{let t=se(-.1,-.05),n=se(z,-.05);kn(e,r.tileFlat,[[H,t[0],t[1]],[U,t[0],t[1]],[U,n[0],n[1]],[H,n[0],n[1]]],[[H,-.1],[U,-.1],[U,z],[H,z]]);let i=V(-.1,0),a=V(z,0);kn(e,r.tileFlat,[[U,i[0],i[1]],[H,i[0],i[1]],[H,a[0],a[1]],[U,a[0],a[1]]],[[U,-.1],[H,-.1],[H,z],[U,z]])}e.add(new E(.13,.13,U-H,10).rotateZ(Math.PI/2),r.tile,W(0,oe+.04,R,0,0,0,1,.8,1));for(let t=H+.42;t<U;t+=.42)e.add(new E(.14,.14,.04,10).rotateZ(Math.PI/2),r.tile,W(t,oe+.04,R,0,0,0,1,.8,1));for(let[t,n,r,i]of[[12.9,.72,2.2,3.1],[14.55,.72,2.2,3.1],[24,1.3,1.9,2.7]]){let a=s(t),o=(r+i)/2,c=i-r,l=se(o,.06),u=se(o,.13),d=se(o,.085);e.add(new I(n,.12,c),q.lead,W(a,l[0],l[1],j,0,0)),e.add(new B(n-.14,c-.14).rotateX(-Math.PI/2),q.interior,W(a,d[0],d[1],j,0,0),X),e.add(new B(n-.1,c-.1).rotateX(-Math.PI/2),q.glass,W(a,u[0],u[1],j,0,0),X),e.add(new I(.03,.02,c-.1),q.lead,W(a,u[0],u[1],j,0,0))}let le=e=>L+(e+F)*P;for(let t of[x[0],x[x.length-1]]){let n=1.15,a=22.85,o=23.5,s=.38,u=24.45,f=F,p={x:t,y:20.2,w:1.24,h:2.55,arch:.62},m=[[t-n,19.6],[t+n,19.6],[t+n,a],[t+s,o],[t+s,u],[t-s,u],[t-s,o],[t-n,a]];_t(e,c,0,0,0,0,[p],{depth:.46,zFront:f,outline:m}),yt(e,{...p,z:f,recess:.1,frame:d,style:{transom:.3,mullion:!0,mullionTop:!0,bars:[.5]},sill:!1,curtains:1}),En(e,i,Tn(p.x,p.y,p.w,p.h,p.arch),.2,f),e.box(l,t,p.y-.07,-.51,p.w+.22,.14,.3);for(let n of[-1,1])On(e,l,t+n*1.19,22.87,t+n*.36,23.57,-.66,.1,.5800000000000001),e.box(l,t+n*1.0999999999999999,22.790000000000003,-.66,.3,.14,.56);e.box(c,t,47.95/2-.4,-1.05,2*s,1.7499999999999993,.9),e.box(l,t,24.5,-1.03,.92,.1,1.1),e.box(c,t,24.61,-1.05,2*s-.1,.14,.8),e.box(l,t,24.72,-1.05,.8200000000000001,.08,.96);let h=.45+(a-L)/P+.15;for(let r of[-1,1]){let i=new ie,o=.91,s=e=>le(e)-.25;i.moveTo(o,Math.min(19.6,s(o))),i.lineTo(h,s(h)),i.lineTo(h,a),i.lineTo(o,a),i.closePath();let l=new ae(i,{depth:.2,bevelEnabled:!1});l.rotateY(Math.PI/2),e.add(l,c,W(t+r*n-(r>0?.2:0),0,0))}let g=a+n*Math.tan(Math.atan2(.6499999999999986,.7699999999999999)),_=.45+(g-L)/P+.3;for(let n of[-1,1]){let i=-.4,a=-_,o=t,s=t+n*1.27,c=g+.03,l=22.8+.03,u=n>0?[[s,l,i],[s,l,a],[o,c,a],[o,c,i]]:[[s,l,a],[s,l,i],[o,c,i],[o,c,a]],d=Math.hypot(1.27,c-l),f=n>0?[[i,0],[a,0],[a,d],[i,d]]:[[a,0],[i,0],[i,d],[a,d]];kn(e,r.tileFlat,u,f),On(e,r.tile,o,c-.03,s,22.8,-.42000000000000004,.07,.06)}e.add(new E(.1,.1,_-.45-.6,8).rotateX(Math.PI/2),r.tile,W(t,g+.05,-(_+.6-f)/2-0,0,0,0,1,.8,1))}let ue=.32,de=In;for(let t of[-1,1]){let r=new ie;r.moveTo(de,-.2),r.lineTo(n,-.2),r.lineTo(n,L+ue),r.lineTo(n/2,oe+ue),r.lineTo(de,L+ue),r.closePath();let i=new ae(r,{depth:ce,bevelEnabled:!1});i.rotateY(Math.PI/2),e.add(i,c,W(t>0?a-ce:-a,0,0));let o=t*(a-ce/2);Dn(e,q.copingStone,[o,L+ue+.04,-.44],[o,oe+ue+.04,R],.44999999999999996,.09),Dn(e,q.copingStone,[o,oe+ue+.04,R],[o,L+ue+.04,-n-.06],.44999999999999996,.09),e.box(q.copingStone,o,L+ue-.05,-.6,.47,.22,.4),Dn(e,q.lead,[t*(a-ce-.07),L+.1,F],[t*(a-ce-.07),oe+.1,R],.14,.02)}let fe=(t,n,r,i,a,o)=>(e.box(c,t,(a+o)/2,n,r,o-a,i),e.box(c,t,o-.25,n,r+.1,.1,i+.1),e.box(l,t,o+.05,n,r+.16,.1,i+.16),e.box(c,t,o+.16,n,r-.1,.12,i-.1),e.box(l,t,o+.26,n,r+.04,.08,i+.04),o+.3),pe=0;return pe=Math.max(pe,fe(-a+.4,R,.8,1.05,oe-1.2,oe+1.25)),pe=Math.max(pe,fe(s(24),R+.75,.62,.8,oe-1.4,oe+.9)),e.box(c,0,(L+.1-.2)/2,-n+.15,t-.02,L+.3,.3),e.box(f,0,L+.05,-n-.12,t,.25,.3),Math.max(pe,oe+.2)}function Bn(){let e=je(512),t=e.getContext(`2d`),n=he(77),r=(e,r,i,a,o)=>{t.beginPath();for(let s=0;s<a;s++){let c=s/a*6.283,l=i*(1-o+n()*o*2);t[s?`lineTo`:`moveTo`](e+Math.cos(c)*l,r+Math.sin(c)*l*(.7+n()*.3))}t.closePath()};for(let e=0;e<16;e++){let i=e%4*128,a=(e/4|0)*128,o=i+64,s=a+64;if(t.save(),t.beginPath(),t.rect(i+2,a+2,124,124),t.clip(),e<5){let i=205+n()*40;t.fillStyle=`rgb(${i},${i},${i-8})`,r(o,s,51.2,9,.3),t.fill(),t.strokeStyle=`rgba(120,120,120,0.5)`,t.lineWidth=1.5;for(let e=0;e<7;e++)t.beginPath(),t.moveTo(o+(n()-.5)*128*.6,s+(n()-.5)*128*.5),t.lineTo(o+(n()-.5)*128*.6,s+(n()-.5)*128*.5),t.stroke();if(e===2){t.fillStyle=`rgba(40,40,40,0.6)`;for(let e=0;e<6;e++)t.fillRect(o-22,s-26+e*9,30+n()*14,2.5)}}else e<8?(t.fillStyle=[`#c9302a`,`#e8b52c`,`#2a5ea8`][e-5],t.translate(o,s),t.rotate(n()*3),t.fillRect(-42.24,-28.16,84.48,56.32),t.fillStyle=`rgba(255,255,255,0.85)`,t.fillRect(-32,-12.8,51.2,10.24),t.fillRect(-32,3.84,32,6.4)):e<12?(t.translate(o,s),t.rotate(n()*6.28),t.fillStyle=[`#8a6a24`,`#a47a2c`,`#6e5a22`,`#7b4a1e`][e-8],t.beginPath(),t.moveTo(-46.08,0),t.quadraticCurveTo(0,-33.28,46.08,0),t.quadraticCurveTo(0,33.28,-46.08,0),t.fill(),t.strokeStyle=`rgba(40,25,10,0.6)`,t.lineWidth=2,t.beginPath(),t.moveTo(-46.08,0),t.lineTo(51.2,0),t.stroke()):e<14?(t.translate(o,s),t.rotate(n()*6.28),t.fillStyle=`#d8d2c0`,t.fillRect(-38.4,-6,46.08,12),t.fillStyle=`#c08a3a`,t.fillRect(7.68,-6,30.72,12)):e===14?(t.translate(o,s),t.rotate(.5),t.fillStyle=`#e9e6de`,t.beginPath(),t.moveTo(-30,-40),t.lineTo(30,-40),t.lineTo(22,42),t.lineTo(-22,42),t.closePath(),t.fill(),t.fillStyle=`#a8322a`,t.fillRect(-27,-14,54,18)):(t.fillStyle=`rgba(25,22,20,0.92)`,r(o,s,38.4,12,.25),t.fill());t.restore()}return Me(e,[70,62,54],.5)}function Vn(e,t,{seed:n=5,clusters:r=[],area:i}={}){let a=he(n),o=[],s=(e,n,r,i,s,c)=>{let l=new B(r,r*(.7+a()*.3)).rotateX(-Math.PI/2).rotateY(s),u=i%4/4,d=1-((i/4|0)+1)/4,f=l.attributes.uv;for(let e=0;e<f.count;e++)f.setXY(e,u+f.getX(e)/4,d+f.getY(e)/4);l.translate(e,t(e,n)+c,n),o.push(l)},c=()=>{let e=a();return e<.3?a()*5|0:e<.42?5+(a()*3|0):e<.8?8+(a()*4|0):e<.93?12+(a()*2|0):e<.96?14:15},l=e=>e<5?.09+a()*.13:e<8?.14+a()*.12:e<12?.07+a()*.06:e<14?.05:e===14?.16:.08+a()*.1,u=.012,d=()=>u=.012+(u-.012+.0013)%.012,m=()=>(a()+a()+a()-1.5)/1.5;for(let[e,t,n,i]of r)for(let r=0;r<i;r++){let r=c();s(e+m()*n,t+m()*n*.6,l(r),r,a()*6.28,d())}for(let e=0;e<i.count;e++){let e=i.x0+a()*(i.x1-i.x0),t=a()<.6?i.lines[a()*i.lines.length|0]+m()*.35:i.z0+a()*(i.z1-i.z0),n=a()<.7?8+(a()*4|0):c();s(e,t,l(n),n,a()*6.28,d())}let h=new f(N(o),new A({map:Bn(),color:11117979,alphaTest:.5,roughness:.9,side:2}));h.receiveShadow=!0,h.layers.set(1),h.name=`litter`,e.add(h);let g=[],_=[],v=e=>{let t=new p(e,2),n=t.attributes.position;for(let t=0;t<n.count;t++){let r=.7+Math.sin(n.getX(t)*40/e*.1+t)*.12+a()*.3;n.setXYZ(t,n.getX(t)*r,n.getY(t)*r*.55,n.getZ(t)*r)}return t.computeVertexNormals(),t};for(let[e,n,i,o]of r)for(let r=0;r<Math.ceil(o/14);r++){let r=e+m()*i,o=n+m()*i*.6,s=t(r,o);if(a()<.6){let e=.07+a()*.14;g.push(v(e).applyMatrix4(W(r,s+e*.42,o,0,a()*6.28,0)))}else _.push(new E(.033,.033,.12,10).applyMatrix4(W(r,s+.034,o,Math.PI/2,0,a()*6.28)).toNonIndexed())}if(g.length){let t=new f(N(g),new A({color:11052445,roughness:.6,flatShading:!0}));t.castShadow=t.receiveShadow=!0,t.layers.set(1),e.add(t)}if(_.length){let t=new f(N(_),new A({color:10134440,roughness:.35,metalness:.9}));t.castShadow=t.receiveShadow=!0,t.layers.set(1),e.add(t)}}function Hn(e,t,n,r,i=1){let a=he(i),o=new ie;for(let e=0;e<14;e++){let t=e/14*6.283,n=.85+a()*.35;o[e?`lineTo`:`moveTo`](Math.cos(t)*n*1.15,Math.sin(t)*n)}e.add(new L(o).rotateX(-Math.PI/2),q.dirt,W(t,n+.014,r))}function Un(e,{cx:t,zq:n,zo:r,base:i=.1,w:a=3.6}){let o=q.paintGreen,s=4.2,c=i+.92,l=n+s,u=r-s,d=a/2,f=e=>e<n-1.5||e>r+1.5?i:e<n?i+(c-i)*((e-(n-1.5))/1.5):e>r?i+(c-i)*((r+1.5-e)/1.5):e<l||e>u?c:c+.42*Math.sin(Math.PI*(e-l)/(u-l));for(let[o,s,f]of[[n,l,1],[r,u,-1]]){let n=(o+s)/2,r=Math.abs(s-o);e.box(q.brickQuay,t,(c-4.3)/2-.15,n,a+1.4,c+4.3-.3,r),e.box(q.copingStone,t,c-.14,n,a+1.6,.3,r+.2);for(let n=0;n<5;n++)e.box(q.bluestone,t,i+(c-i)*(n+.5)/5-.09-.3,o-f*(.15+(4-n)*.3),a+.4,.78,.32);for(let n of[-1,1])e.box(q.copingStone,t+n*(d+.5),c+.3,o-f*.1,.5,1.4,.5),e.box(q.copingStone,t+n*(d+.5),c+1.05,o-f*.1,.62,.1,.62)}for(let n of[-1,1]){let r=new ie;for(let e=0;e<=28;e++){let t=l+(u-l)*e/28;r[e?`lineTo`:`moveTo`](t,f(t)+.12)}for(let e=28;e>=0;e--){let t=l+(u-l)*e/28,n=Math.sin(Math.PI*e/28);r.lineTo(t,c-1.25+n*1.2)}r.closePath();let i=new ae(r,{depth:.1,bevelEnabled:!1}).rotateY(-Math.PI/2);e.add(i,o,W(t+n*(d+.05)+.05,0,0),{worldUV:!1});for(let r=0;r<=28;r+=2){let i=l+(u-l)*r/28,a=Math.sin(Math.PI*r/28),s=c-1.25+a*1.2,p=f(i)+.12;e.box(o,t+n*(d+.13),(s+p)/2,i,.06,p-s,.07,{worldUV:!1})}for(let r=0;r<28;r++){let i=l+(u-l)*r/28,a=l+(u-l)*(r+1)/28,s=Math.sin(Math.PI*r/28),p=Math.sin(Math.PI*(r+1)/28);Tt(e,o,[t+n*(d+.05),c-1.25+s*1.2,i],[t+n*(d+.05),c-1.25+p*1.2,a],.06,6),Tt(e,o,[t+n*(d+.05),f(i)+.12,i],[t+n*(d+.05),f(a)+.12,a],.06,6)}}let p=e=>n-.1+(r-n+.2)*e/44;for(let n=0;n<44;n++){let r=p(n),i=p(n+1),s=f(r),c=f(i);if(r>=l-.3&&i<=u+.3){let n=Math.hypot(i-r,c-s);e.add(new I(a,.1,n+.02),q.plasterDark,W(t,(s+c)/2-.05,(r+i)/2,-Math.atan2(c-s,i-r),0,0))}for(let n of[-1,1]){let a=t+n*(d-.04);for(let t of[1.08,.2])Tt(e,o,[a,s+t,r],[a,c+t,i],.022,6);e.box(o,a,s+.56,r,.05,1.12,.05,{worldUV:!1});for(let t=1;t<5;t++){let n=r+(i-r)*t/5,l=s+(c-s)*t/5;e.box(o,a,l+.64,n,.016,.88,.016,{worldUV:!1})}}}return f}var Wn=`modulepreload`,Gn=function(e){return new URL(`./`+e,document.baseURI).href},Kn={},qn=function(e){return e.pathname.endsWith(`.css`)},Jn=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw e[t]=void 0,n});return e[t]=i,i},Yn=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=Gn(t,n);let r=s(t),i=qn(r);return Jn(Kn,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}if((i?e.styles:e.all).has(r.href))return;let t=document.createElement(`link`);if(t.rel=i?`stylesheet`:Wn,i||(t.as=`script`),t.crossOrigin=``,t.href=r.href,a&&t.setAttribute(`nonce`,a),document.head.appendChild(t),i)return new Promise((e,n)=>{let i=a=>{t.removeEventListener(`load`,i),t.removeEventListener(`error`,i),a.type===`error`?n(Error(`Unable to preload CSS for ${r}`)):e(a)};t.addEventListener(`load`,i),t.addEventListener(`error`,i)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},Q={sidewalk:2.9,roadEnd:7.6,quay:11,canalEnd:36,opp:47,waterY:-1.7,xs0:21.2,xs1:31.2,bx0:21.9,bx1:30.5,bridgeRise:.6,far:130},Xn=e=>(e=Math.max(0,Math.min(1,e)),e*e*(3-2*e)),Zn=[[-140,10.3],[-78,10.7],[-42,11.7],[-8,12.1],[9,11.7],[21.9,11],[30.5,11],[58,11.9],[96,11.4],[140,10.5]],Qn=[[-140,37.3],[-70,36.7],[-30,35.5],[2,35.2],[21.9,36],[30.5,36],[62,36.9],[140,36.2]],$n=e=>t=>{for(let n=0;n<e.length-1;n++)if(t<=e[n+1][0]){let r=Math.max(0,(t-e[n][0])/(e[n+1][0]-e[n][0]));return e[n][1]+(e[n+1][1]-e[n][1])*r}return e[e.length-1][1]},er=$n(Zn),tr=$n(Qn),nr=1.05,rr=e=>e<1?0:e<Q.quay?nr*Xn((e-1)/(Q.quay-1)):e<=Q.canalEnd?nr+Q.bridgeRise*Math.sin(Math.PI*(e-Q.quay)/(Q.canalEnd-Q.quay)):e<Q.opp-1?nr*Xn((Q.opp-1-e)/(Q.opp-1-Q.canalEnd)):0,ir=(e,t)=>rr(t)*(e<Q.xs0?Xn((e-(Q.xs0-13))/13):e>Q.xs1?Xn((Q.xs1+13-e)/13):1);async function ar(e){let t=new ve,n=[],r=[],i=[],a=he(171),o=(e,t,r,i)=>n.push({x0:Math.min(e,t),x1:Math.max(e,t),z0:Math.min(r,i),z1:Math.max(r,i)}),s=1,c=(e,t,n,r)=>{for(let i of e.map.values())for(let e of i){let i=e.attributes.position,a=e.attributes.normal;for(let e=0;e<i.count;e++){let o=i.getY(e)-r;o<=0||(i.setX(e,i.getX(e)+t*o),i.setZ(e,i.getZ(e)+n*o),a&&a.setY(e,a.getY(e)-t*a.getX(e)-n*a.getZ(e)))}if(a)for(let e=0;e<a.count;e++){let t=Math.hypot(a.getX(e),a.getY(e),a.getZ(e))||1;a.setXYZ(e,a.getX(e)/t,a.getY(e)/t,a.getZ(e)/t)}}},l=(e,n,r,i)=>{let l=new ve;if(e.custom?e.custom(l,{w:e.w,depth:e.depth}):Qt(l,e),e.w<9.5&&!e.custom&&c(l,e.leanX??(s=-s)*(.004+a()*.011),e.leanZ??.008+a()*.026,0),t.addBatch(l,W(n,0,r,0,i,0)),e._stoop){let t=Math.cos(i),a=Math.sin(i),s=e._stoop,c=[[s.x0,0],[s.x1,s.z1]].map(([e,i])=>[n+e*t+i*a,r-e*a+i*t]);o(c[0][0],c[1][0],c[0][1],c[1][1])}},d=(e,t,n,r,i=[],s={})=>{let c=Math.cos(n),u=-Math.sin(n),d=Math.sin(n),f=Math.cos(n),p=0,m=0;for(;p<r-.01;){let o=i[m++]||Zt(a,s);if(o===`skip`)break;p+o.w>r-3.8&&!i[m]&&(o={...o,w:r-p,...r-p>7.5?{floors:o.floors.map(e=>({...e,n:Math.round((r-p)/2)}))}:{}}),s.skipFirst&&p===0&&(o={...o,skipSide:-1}),s.skipLast&&p+o.w>=r-.01&&(o={...o,skipSide:1}),l(o,e+c*(p+o.w/2),t+u*(p+o.w/2),n),p+=o.w}let h=[e,e+c*r,e-d*15,e+c*r-d*15],g=[t,t+u*r,t-f*15,t+u*r-f*15];s.noCollide||o(Math.min(...h),Math.max(...h),Math.min(...g),Math.max(...g))},f={red:{leanX:.006,leanZ:.012,w:9,brick:`brickRed`,groundH:4.2,ground:{type:`shop`,sign:{text:`ARGENTIJNS GRILL`,bg:`#101214`,color:`#e9c46a`,font:`bold 130px Georgia, serif`},glow:16752720,awning:`#5a1410`,doorSide:1},floors:[{h:3.9,n:3,balcony:!0},{h:3.7,n:3},{h:3.4,n:3}],top:{type:`cornice`,h:1.4},lintels:`stone`,bands:!0,seed:11,depth:14,style:{transom:.28,mullion:!0}},brown:{leanX:-.008,leanZ:.02,w:6.5,brick:`brickGrey`,groundH:3.6,ground:{type:`shop`,fasciaH:.8,fasciaMat:`paintCream`,sign:{text:`Bike Rental`,bg:`#e9e3cf`,color:`#3f9a3c`,font:`bold 170px Helvetica, Arial, sans-serif`,width:4.6,height:.6},glow:16773328,glowI:.5,doorSide:1,transom:!1},floors:[{h:3.5,n:2,ww:1.5},{h:3.4,n:2,ww:1.5},{h:3.3,n:2,ww:1.5},{h:3,n:2,ww:1.5}],top:{type:`cornice`,h:1.2,dormer:!0},seed:12,depth:14,style:{transom:.3,mullion:!0,bars:[.5]}},black:{leanX:.01,leanZ:.014,w:5.7,brick:`brickBlack`,groundH:4.2,ground:{type:`shop`,pierMat:`plasterWhite`,plinthMat:`plasterDark`,frameMat:`paintBlack`,grid:4,sign:{text:`Sexy AMSTERDAM`,bg:`#b3261a`,color:`#ffe9a8`,font:`italic bold 150px Georgia, serif`,width:3.9,height:.95},glow:16734784,glowI:.7,doorSide:-1},floors:[{h:3.8,n:3,ww:1.06,wh:2.5},{h:3.6,n:3,ww:1.06,wh:2.35},{h:3.3,n:3,ww:1.06,wh:2}],top:{type:`cornice`,h:1.6,brackets:4},frame:`paintWhite`,seed:13,depth:14,style:{transom:.3,mullion:!0},margin:.35},curved:{leanX:.012,leanZ:.016,w:4.3,brick:`brickPurple`,groundH:4.7,ground:{type:`shop`,brickPiers:!0,frameMat:`paintBlack`,sign:{text:`pure Lust`,bg:`#f1eee8`,color:`#c2187a`,font:`italic bold 170px Georgia, serif`,width:2.6},glow:16727976,glowI:1.3,doorSide:-1},floors:[{h:3.4,n:2,ww:1.25},{h:3.1,n:2,ww:1.1}],top:{type:`curved`,h:3.7,archAttic:!0,trim:`paintWhite`},bands:!0,lintels:`stone`,seed:14,depth:13,style:{transom:.3,mullion:!0},frame:`paintWhite`},plain:{leanX:-.007,leanZ:.024,w:4.6,brick:`brickDark`,groundH:3.8,ground:{type:`house`,doorBay:0},floors:[{h:3.3,n:2},{h:3.1,n:2},{h:2.8,n:2}],top:{type:`cornice`,h:1},seed:15,depth:13,style:{transom:0,mullion:!1,cols:2,rows:3,bars:[]},lintels:`stone`},corner:{w:10,brick:`brickOrange`,groundH:4.4,ground:{type:`shop`,sign:{text:`RESTAURANT · BAR`,bg:`#1d3d2a`,color:`#ead9a0`,font:`bold 130px Georgia, serif`,width:5},glow:16756832,awning:`#a01a14`,doorSide:1},floors:[{h:4,n:4,ww:1.6,arch:.25},{h:3.7,n:4,ww:1.6},{h:3.3,n:4,ww:1.5}],top:{type:`cornice`,h:1.5,flat:!0},bands:!0,seed:16,depth:12,sideMat:`brickOrange`,lintels:`stone`,style:{transom:.3,mullion:!0}}},p=(e,t=`brickRed`,n=12)=>({...f.corner,w:n,brick:t,sideMat:t,seed:e,ground:{...f.corner.ground,sign:{...f.corner.ground.sign,text:[`CAFÉ DE BRUG`,`EETCAFÉ`,`HOTEL · BAR`,`BRASSERIE`][e%4]},awning:[`#1d3d2a`,`#22304f`,`#8a1c16`,null][e%4]},floors:f.corner.floors.map(e=>({...e,n:Math.round(n/2.5)}))}),h=-23.5;d(-Q.far,0,0,Q.far+h),d(h,0,0,21.2,[f.red,f.brown,f.black],{noCollide:!0}),d(2.3,0,0,11.2-2.3,[f.curved,f.plain],{noCollide:!0}),nn(t,{x0:11.2,cx:Q.xs0,zEnd:-22}),o(11.2,Q.xs0,-22,0),o(h,-2.3,-15,0),o(2.3,Q.xs0,-15,0),d(Q.xs1,0,0,Q.far-Q.xs1,[p(21,`brickBrown`,9)],{skipFirst:!0});let g={w:46,brick:`brickHero`,groundH:5.2,ground:{type:`house`,doorBay:6},floors:[{h:4.6,n:13,ww:1.9,wh:3.1,arch:.5},{h:4.2,n:13,ww:1.9,wh:2.8,arch:.4},{h:3.6,n:13,ww:1.7,wh:2.2,arch:.3}],top:{type:`cornice`,h:1.8,brackets:20},bands:!0,seed:31,depth:15,style:{transom:.3,mullion:!0,mullionTop:!0},frame:`paintWhite`};d(Q.xs0,Q.opp,Math.PI,Q.xs0+Q.far,[p(22,`brickDark`,10),null,null,{w:26,depth:15,custom:zn}].map(e=>e||Zt(a)),{skipFirst:!0}),d(Q.far,Q.opp,Math.PI,Q.far-Q.xs1,[],{skipLast:!0}),d(Q.xs0,-22,Math.PI/2,38,[]),d(Q.xs1,-60,-Math.PI/2,60,[],{skipLast:!0}),d(Q.xs0-12,-60,0,Q.xs1-Q.xs0+24,[{...g,w:Q.xs1-Q.xs0+24,brick:`brickBrown`,floors:g.floors.map(e=>({...e,n:9})),seed:41}]),d(Q.xs0,Q.opp+60,Math.PI/2,60,[],{skipLast:!0}),d(Q.xs1,Q.opp,-Math.PI/2,60,[],{skipFirst:!0}),d(Q.xs1+12,Q.opp+60,Math.PI,Q.xs1-Q.xs0+24,[{...g,w:Q.xs1-Q.xs0+24,brick:`brickGrey`,floors:g.floors.map(e=>({...e,n:9})),seed:42}]);for(let e of[-1,1]){let n=new ve;Qt(n,{...g,w:Q.opp+20,seed:50+e,brick:e<0?`brickBrown`:`brickDark`,floors:g.floors.map(e=>({...e,n:14}))}),t.addBatch(n,W(e*(Q.far-.3),0,Q.opp/2,0,-e*Math.PI/2,0)),t.box(q.brickQuay,e*(Q.far+.2),-2.2,Q.opp/2,1.6,4.4,Q.opp+10),t.box(q.copingStone,e*(Q.far-.5),0,(Q.quay+Q.canalEnd)/2,.5,.3,Q.canalEnd-Q.quay+12)}let _=new ve,v=Ft(_);c(_,-.013,.03,5.95),t.addBatch(_),v.hall.remove(v.lamp),e.add(v.door,v.hall),o(-2.3,-2.2,-J.depth,0),o(-.55,2.3,-J.depth,0),o(-2.3,2.3,-J.depth,-4.15),o(J.stoop.x0-.24,J.stoop.x0,0,2.3),o(J.stoop.x1,J.stoop.x1+.24,0,2.3),o(J.well.x0,J.well.x1+.1,0,J.well.z1+.15),o(-2.2,-.55,-.5,-.1);let y=.1,x=(e,t)=>{let n=new Set([e,t]);for(let r=Math.ceil(e/2)*2;r<t;r+=2)n.add(r);for(let r=Math.max(e,6);r<Math.min(t,46);r+=1)n.add(r);for(let r of[...Zn,...Qn])r[0]>e&&r[0]<t&&n.add(r[0]);return[...n].sort((e,t)=>e-t)},S=(e,n,r,i,a,o=0)=>{let s=typeof i==`function`?i:()=>i,c=typeof a==`function`?a:()=>a,l=x(n,r),u=Math.max(1,Math.ceil(Math.abs(c((n+r)/2)-s((n+r)/2)))),d=[],f=[];l.forEach(e=>{for(let t=0;t<=u;t++){let n=s(e)+(c(e)-s(e))*t/u;d.push(e,ir(e,n)+o,n)}});for(let e=0;e<l.length-1;e++)for(let t=0;t<u;t++){let n=e*(u+1)+t,r=n+u+1;f.push(n,n+1,r,n+1,r+1,r)}let p=new H;p.setAttribute(`position`,new m(d,3)),p.setIndex(f),p.computeVertexNormals(),t.add(p,e,null)},w=(e,n,r,i,a,o)=>{let s=new V(r[0]-n[0],r[1]-n[1],r[2]-n[2]),c=s.length();s.normalize();let l=new V().crossVectors(s,new V(0,1,0)).normalize(),d=new V().crossVectors(l,s),f=new u().makeBasis(s,d,l).setPosition((n[0]+r[0])/2,(n[1]+r[1])/2,(n[2]+r[2])/2);t.add(new I(c+.02,a,i).translate(0,-a/2,0),e,f,o)},D=(e,t,n,r,i,a,o=0,s=null,c)=>{let l=x(t,n);for(let t=0;t<l.length-1;t++){let n=l[t],u=l[t+1],d=r(n),f=r(u);w(e,[n,s?s(n):ir(n,d)+o,d],[u,s?s(u):ir(u,f)+o,f],i,a,c)}},O=J.well;for(let[e,t]of[[-Q.far,Q.xs0],[Q.xs1,Q.far]])e<0?(S(q.klinkerWalk,e,O.x0,0,Q.sidewalk),S(q.klinkerWalk,O.x0,O.x1,O.z1,Q.sidewalk),S(q.klinkerWalk,O.x1,t,0,Q.sidewalk)):S(q.klinkerWalk,e,t,0,Q.sidewalk),D(q.basalt,e,t,()=>Q.sidewalk+.15,.3,.4,.035),S(q.klinker,e,t,Q.sidewalk+.3,Q.roadEnd),D(q.basalt,e,t,()=>Q.roadEnd+.15,.3,.5,.12000000000000001),S(q.klinkerWalk,e,t,Q.roadEnd+.3,e=>er(e)-.5,y),D(q.copingStone,e,t,e=>er(e)-.22,.56,.42,.18),D(q.brickQuay,e,t,e=>er(e)-.25,.4,5.2,-.19999999999999998),D(q.wetWall,e,t,e=>er(e)-.04,.03,.55,0,()=>Q.waterY+.5,{worldUV:!1}),D(q.copingStone,e,t,e=>tr(e)+.22,.56,.42,.18),D(q.brickQuay,e,t,e=>tr(e)+.25,.4,5.2,-.19999999999999998),D(q.wetWall,e,t,e=>tr(e)+.04,.03,.55,0,()=>Q.waterY+.5,{worldUV:!1}),S(q.klinkerWalk,e,t,e=>tr(e)+.5,Q.opp-7.7,y),D(q.basalt,e,t,()=>Q.opp-7.55,.3,.5,.12000000000000001),S(q.klinker,e,t,Q.opp-7.4,Q.opp-Q.sidewalk-.2),S(q.basalt,e,t,Q.opp-Q.sidewalk-.2,Q.opp-Q.sidewalk,.004),S(q.klinkerWalk,e,t,Q.opp-Q.sidewalk,Q.opp);S(q.klinker,Q.xs0,Q.xs1,-60,Q.quay+.3),S(q.klinker,Q.xs0,Q.xs1,Q.canalEnd-.3,Q.opp+60),t.box(q.wetWall,0,Q.waterY-2.2,(Q.quay+Q.canalEnd)/2,2*Q.far,.2,Q.canalEnd-Q.quay+8,{worldUV:!1});{let e=Q.quay-.4,n=Q.canalEnd+.4,i=9.4,a=(Q.xs0+Q.xs1)/2,o=new ie;o.moveTo(e,-4.5),o.lineTo(n,-4.5);for(let t=0;t<=28;t++){let r=n-(n-e)*t/28;o.lineTo(r,rr(r)-.03)}o.closePath();let s=Q.quay+1.1,c=1.5,l=(Q.canalEnd-Q.quay-2.2-2*c)/3;for(let e=0;e<3;e++){let n=s+e*(l+c),r=n+l/2,u=Q.waterY+.35,d=e===1?2.2:1.9,f=new ye;f.moveTo(n,-4.3),f.lineTo(n+l,-4.3),f.lineTo(n+l,u),f.absellipse(r,u,l/2,d,0,Math.PI,!1),f.lineTo(n,-4.3),o.holes.push(f);for(let o of[a-i/2-.035,a+i/2+.035]){for(let e=0;e<26;e++){let n=Math.PI*(e+.5)/26,i=r+Math.cos(n)*(l/2+.17),a=u+Math.sin(n)*(d+.17),s=-Math.sin(n)*(l/2),c=Math.cos(n)*d;t.add(new I(.11,.36,Math.PI*(l/2+d)/2/26*2.05),q.copingStone,W(o,a,i,-Math.atan2(c,s),0,0))}t.box(q.copingStone,o,u-.6,n-c/2+(e===0?c/2-.3:0),.16,1.6,e===0?.6:1.4),e===2&&t.box(q.copingStone,o,u-.6,n+l+.3,.16,1.6,.6)}}let u=new ae(o,{depth:i,bevelEnabled:!1,curveSegments:24});u.rotateY(-Math.PI/2),t.add(u,q.brickQuay,W(a+i/2,0,0));for(let r=0;r<24;r++){let o=e+(n-e)*r/24,s=e+(n-e)*(r+1)/24,c=rr(o),l=rr(s);w(q.klinker,[a,c+.005,o],[a,l+.005,s],8.4,.08);for(let e of[-1,1]){let n=a+e*(i/2-.25);w(q.copingStone,[n,c+.2,o],[n,l+.2,s],.55,.36),w(q.copingStone,[a+e*4.75,c-.1,o],[a+e*4.75,l-.1,s],.16,.26);let u=a+e*(i/2-.2);for(let e of[1.2,.8])Tt(t,q.iron,[u,c+e,o],[u,l+e,s],.024,6);r%2==0&&(t.add(new E(.045,.065,1.15,10),q.iron,W(u,c+.77,o),{worldUV:!1}),t.add(new M(.07,10,8),q.iron,W(u,c+1.38,o),{worldUV:!1}))}}for(let o of[-1,1])for(let s of[e-.05,n+.05]){let e=a+o*(i/2-.2),n=rr(s);t.box(q.copingStone,e,n+.2,s,.55,2.4,.55),t.box(q.copingStone,e,n+1.42,s,.68,.12,.68),t.add(new M(.2,12,10),q.copingStone,W(e,n+1.62,s),{worldUV:!1}),r.push({x:e,z:s,r:.42})}for(let r of[-1,1])for(let[i,o]of[[e,e-.6],[n,n+.6]])t.box(q.brickQuay,a+r*5,-1.5,(i+o)/2,.9,5.4,.7)}t.box(q.basalt,0,-.17,(Q.canalEnd+3+Q.opp)/2,2*Q.far,.3,Q.opp-Q.canalEnd-3);let k={x:-74,w:3.6},ee=Un(t,{cx:k.x,zq:er(k.x),zo:tr(k.x),base:y,w:k.w});o(-200,-Q.far+18,-100,200),o(Q.far-18,200,-100,200),o(-200,200,-100,-52),o(-200,200,Q.opp+52,300);for(let e=-Q.far+5;e<Q.far;e+=9.5)e>Q.xs0-2&&e<Q.xs1+2||(t.add(new T(.09,.018,6,12),q.iron,W(e,-.45,er(e)+.03),{worldUV:!1}),t.add(new T(.09,.018,6,12),q.iron,W(e+3,-.45,tr(e+3)-.03),{worldUV:!1}));let A=t.build({lod:!0});A.name=`static`,e.add(A);let ne=new mt(new B(2*Q.far+40,Q.canalEnd-Q.quay+6),{textureWidth:768,textureHeight:768,waterNormals:ke(),sunDirection:ft.clone(),sunColor:16773853,waterColor:2766116,distortionScale:.75,fog:!0,alpha:1});ne.rotation.x=-Math.PI/2,ne.position.set(0,Q.waterY,(Q.quay+Q.canalEnd)/2),ne.material.uniforms.size.value=2.6,e.add(ne),i.push((e,t)=>{ne.material.uniforms.time.value+=t*.35});let[j,N,re,P]=await Promise.all([Yn(()=>import(`./street-Dj0k9zSq.js`),__vite__mapDeps([0,1,2,3])).catch(()=>null),Yn(()=>import(`./canal-k8LT2HSQ.js`),__vite__mapDeps([4,1])).catch(()=>null),Yn(()=>import(`./bikes-WN-ogoly.js`),__vite__mapDeps([5,1])).catch(()=>null),Yn(()=>import(`./furniture-BFOX9lGj.js`),__vite__mapDeps([6,1,2])).catch(e=>(console.error(e),null))]),F=new b;F.name=`props`,e.add(F);let L=(e,t)=>(e<Q.xs0||e>Q.xs1)&&(t>Q.roadEnd&&t<er(e)+.1||t>tr(e)-.1&&t<Q.opp-7.4)?y:0,R=(e,t,n,r,a=0)=>{if(e)return e.position.set(t,n===0?ir(t,r)+L(t,r):n,r),e.rotation.y=a,F.add(e),e.userData.update&&i.push(e.userData.update),e},z=e=>{try{return e()}catch(e){return console.error(`prop failed`,e),null}},oe=Q.canalEnd+2.6,se=[...[-33,-20.5,-12.5,8.2,17.5].map(e=>[e,9])];for(let e=-96;e<100;e+=15+a()*5)e>Q.xs0-4&&e<Q.xs1+4||Math.abs(e-k.x)<5||Math.abs(e+5-k.x)<5||((e<-40||e>Q.xs1)&&se.push([e,9+(a()-.5)*.5]),se.push([e+5,oe+(a()-.5)*.5]));if(j){se.forEach(([e,n],i)=>{R(z(()=>j.createTree({height:12.5+a()*4,seed:7+i*13,crown:.9+a()*.3})),e,0,n,a()*6.28),r.push({x:e,z:n,r:.5}),Hn(t,e,ir(e,n)+L(e,n),n,i+3)});let e=[[-7.7,8.15],[13.2,8.15],[-30,8.15],[-52,8.15],[-75,8.15],[40,8.15],[62,8.15],[0,Q.opp-3.2],[-25,Q.opp-3.2],[-50,Q.opp-3.2],[45,Q.opp-3.2],[26.2,-20],[26.2,Q.opp+20]];for(let[t,n]of e)R(z(()=>j.createLampPost({lit:!1})),t,0,n),r.push({x:t,z:n,r:.22});for(let[e,t]of[[-6.6,8.3],[19.6,8.2],[-28,8.4],[33.5,8.4],[10,Q.canalEnd+2.4]])R(z(()=>P?P.createCityBin():j.createTrashBin()),e,0,t,Math.PI),r.push({x:e,z:t,r:.42});{let e=[];for(let t of[Q.xs0+1.6,Q.xs1-1.6])for(let n=-1;n>-40;n-=4)e.push([t,n]);for(let t=-62;t<80;t+=3.2)t>Q.xs0-1.5&&t<Q.xs1+1.5||e.push([t,Q.sidewalk+.08]);let t=z(()=>j.createAmsterdammertje()),n=null;if(t?.traverse(e=>{e.isMesh&&!n&&(n=e)}),n){n.updateWorldMatrix(!0,!1);let t=new C(n.geometry,n.material,e.length),i=new u;e.forEach(([e,o],s)=>{i.makeRotationY(a()*.3-.15).setPosition(e,ir(e,o),o),t.setMatrixAt(s,i.multiply(n.matrixWorld)),r.push({x:e,z:o,r:.16})}),t.castShadow=t.receiveShadow=!0,t.layers.set(1),F.add(t)}}for(let e of[-1,1])for(let t=1;t<10;t++){let n=Q.quay+(Q.canalEnd-Q.quay)*t/10+.6,r=(Q.xs0+Q.xs1)/2+e*4.7;R(z(()=>j.createFlowerBox({length:1.3})),r,rr(n)+.86,n,Math.PI/2)}}if(N){R(z(()=>N.createAdColumn({seed:3})),4.1,0,8.9,.6),r.push({x:4.1,z:8.9,r:1.05});let e=Q.waterY;R(z(()=>N.createSloop({seed:1})),-9.5,e+.2,er(-9.5)+1.45,Math.PI),R(z(()=>N.createCoveredBoat({color:9187116,seed:2})),-19,e,er(-19)+1.5,0),R(z(()=>N.createCoveredBoat({color:2829617,seed:3})),10.5,e,er(10.5)+1.55,Math.PI),R(z(()=>N.createCanalBoat({seed:4})),-2,e,tr(-2)-1.6,0),R(z(()=>N.createCoveredBoat({color:14276300,seed:5})),-32,e,er(-32)+1.5,0),R(z(()=>N.createCanalBoat({seed:6})),-45,e,tr(-45)-1.6,Math.PI),R(z(()=>N.createSloop({seed:7})),42,e+.2,er(42)+1.45,0),R(z(()=>N.createCoveredBoat({color:3820122,seed:8})),56,e,tr(56)-1.6,0),R(z(()=>N.createCanalBoat({seed:9})),-66,e,er(-66)+1.5,0)}if(P){let e=13.6,t=9.35;R(z(()=>P.createKrul()),e,0,t,2.2),r.push({x:e,z:t,r:1.05});for(let[e,t]of[[13.6,6],[-56,8]]){let n=er(e)-.22,r=Math.atan2(er(e+1)-er(e-1),2);R(z(()=>P.createRailing({length:t,posts:t>6?5:4})),e,0,n,-r)}R(z(()=>P.createAlcoholSign()),12.3,ir(12.3,10)+y+.42,er(12.3)-.27,Math.PI),R(z(()=>P.createCargoBike({color:8003348})),-11.2,0,2,Math.PI/2+.1),o(-12.5,-9.9,1.5,2.5),R(z(()=>P.createCargoBike({color:1916202})),40,0,Q.canalEnd+1.5,-Math.PI/2-.2),R(z(()=>P.createTrafficSign({type:`noentry`})),Q.xs0-.6,0,7.9,-Math.PI/2),r.push({x:Q.xs0-.6,z:7.9,r:.1}),R(z(()=>P.createTrafficSign({type:`parking`})),-47.5,0,8,Math.PI),r.push({x:-47.5,z:8,r:.1}),R(z(()=>P.createTrafficSign({type:`nocars`})),Q.xs1+.6,0,7.9,Math.PI/2),r.push({x:Q.xs1+.6,z:7.9,r:.1})}re&&([[-3.2,8.6,9,0],[1.2,9.9,5,Math.PI],[7.6,10.4,5,0],[-22,10.3,6,Math.PI],[-16.5,9.3,8,0],[-26.5,9.2,7,0],[-8.8,9.9,4,Math.PI],[38,9.2,9,0],[-40,9.2,6,0],[5,Q.canalEnd+1.6,8,Math.PI],[-12,Q.canalEnd+2,6,Math.PI],[50,9.3,7,0]].forEach(([e,t,n,r],i)=>{let a=i%3==2?0:Math.max(2,Math.round(n*.45)),s=R(z(()=>a?re.createBikeParking({racks:a,seed:31+i*7,fill:.45+i%4*.1}):re.createBikeRow({count:Math.max(3,n-3),seed:31+i*7,spacing:.62})),e,0,t,r);s?.traverse(e=>e.layers.set(1));let c=a?s?.userData.halfLength??3:n*.25+.2;o(e-c,e+c,t-.85,t+.85)}),R(z(()=>re.createBike({color:789516,seed:5,lean:.12})),-2.75,0,1.9,Math.PI*.5+.2),R(z(()=>re.createBike({color:2110751,seed:9,crate:!0,lean:.1})),7.3,0,.75,Math.PI*.5),R(z(()=>re.createBike({color:5903634,seed:12,basket:!0,lean:.1})),-11.6,0,.7,-Math.PI*.5));let ce=await Yn(()=>import(`./people-BGg5GDHk.js`),__vite__mapDeps([7,1])).catch(e=>(console.error(e),null));if(ce){let e=(e,t)=>ir(e,t)+L(e,t),t=(t,n,r,a,o,s)=>{let c=z(()=>ce.createPerson({seed:t,pose:`walk`}));if(!c)return;F.add(c);let l=o,u=s,d=c.userData.speed||1.3,f=t*1.7;i.push((t,i)=>{l+=u*d*i,l>a?(l=a,u=-1):l<r&&(l=r,u=1),c.position.set(l,e(l,n),n),c.rotation.y=u>0?Math.PI/2:-Math.PI/2,c.userData.update?.(t+f)})},n=Q.opp-1.6;t(3,n,-95,16,-60,1),t(9,n+.7,-95,16,-5,-1),t(13,n-.3,-95,16,-30,1),t(22,n+.4,36,95,60,-1),t(26,n-5.2,-90,14,8,-1),t(38,1.5,-100,-42,-70,1),t(17,1.9,40,100,75,-1),t(21,4.6,-100,-50,-90,1);let r=(t,n,r,i,a,o)=>R(z(()=>ce.createPerson({seed:t,pose:n})),r,o??e(r,i),i,a);r(11,`stand`,-31,Q.opp-.9,Math.PI+.3),r(5,`stand`,-30.2,Q.opp-1.3,-1.9),r(14,`sit`,-14,tr(-14)-.3,Math.PI,e(-14,tr(-14)+.5)+.02),r(19,`sit`,-13.3,tr(-13.3)-.3,Math.PI-.2,e(-13.3,tr(-13.3)+.5)+.02),r(7,`stand`,27.5,30.5,2.4),r(24,`stand`,60,2.2,.4),r(3,`stand`,61,2.6,-2.6),r(19,`lean`,-57,er(-57)-.22-.36,0)}let U=await Yn(()=>import(`./vehicles-CrPk74KA.js`),__vite__mapDeps([8,1])).catch(e=>(console.error(e),null));if(U){let e=(e,t,r)=>se.every(([n,i])=>Math.abs(i-t)>2.2||Math.abs(n-e)>r/2+1.3)&&n.every(n=>n.x1<e-r/2-.4||n.x0>e+r/2+.4||n.z1<t-1.1||n.z0>t+1.1),t=(t,n,r,i,a)=>{let s=n;for(let t=0;t<40&&!e(s,r,a);t++)s=n+(t%2?1:-1)*(1+(t>>1))*.8;R(z(t),s,0,r,i),o(s-a/2,s+a/2,r-.95,r+.95),console.info(`parked`,s.toFixed(1),r.toFixed(1))};t(()=>U.createCar({color:2830134,seed:4,type:`hatch`}),-52.5,9.8,.02,4.1),t(()=>U.createVan({color:15132386,seed:2}),49,9.85,Math.PI-.015,5),t(()=>U.createCar({color:7216924,seed:7,type:`estate`}),-88,9.8,Math.PI+.03,4.5),t(()=>U.createCar({color:12172480,seed:9,type:`hatch`}),-24,Q.canalEnd+1.45,Math.PI,4.1),t(()=>U.createCar({color:1780309,seed:12,type:`estate`}),62,Q.canalEnd+1.45,.02,4.5)}t.map.size&&e.add(t.build({lod:!0})),await te(F),Vn(e,(e,t)=>ir(e,t)+L(e,t),{seed:9,clusters:[[-9,6.6,1.6,60],[3.2,7.9,1.2,40],[-17,3.4,1.4,30],[8.5,8.4,1.3,35],[-4.5,8.9,1,30],[15,5,2,30],[-30,7.7,1.5,40],[-48,4,1.8,30],[24,4,2.5,30],[38,7.6,1.5,35],[-2,2.6,.8,16],[-60,8,1.5,30],[6,Q.opp-8.5,2,30],[-20,Q.opp-4,2,30]],area:{x0:-100,x1:90,z0:.3,z1:10.2,lines:[Q.sidewalk+.45,Q.roadEnd-.2,.25,Q.roadEnd+.5],count:1700}});let le=J.stoop;return{colliders:n,circles:r,heightAt:(e,t)=>e>le.x0-.05&&e<le.x1+.05&&t<le.landing+le.tread*le.n&&t>-8?t<=le.landing?J.yP:J.yP-le.riser*Math.ceil((t-le.landing)/le.tread-.25):Math.abs(e-k.x)<k.w/2+.3&&t>er(e)-1.6&&t<tr(e)+1.6?ee(t):ir(e,t)+L(e,t),updates:i,water:ne,hero:v,constrain:e=>{let t=er(e.x)-.75,n=tr(e.x)+.75;e.z<=t||e.z>=n||e.x>Q.bx0+.3&&e.x<Q.bx1-.3||Math.abs(e.x-k.x)<k.w/2-.3||(Math.abs(e.x-k.x)<k.w/2+.4&&e.z>t+.3&&e.z<n-.3?e.x=k.x+Math.sign(e.x-k.x)*(k.w/2-.3):e.x>Q.bx0-.4&&e.x<Q.bx1+.4&&e.z>Q.quay+.3&&e.z<Q.canalEnd-.3?e.x=e.x<(Q.bx0+Q.bx1)/2?Q.bx0+.3:Q.bx1-.3:e.z=e.z<(t+n)/2?t:n)},spawn:{pos:new V(-3.5,0,7.2),yaw:-.35,pitch:.12}}}var or=1.72,sr=.3,cr=class{constructor(e,t,n){this.camera=e,this.dom=t,this.world=n,this.pos=n.spawn.pos.clone(),this.yaw=n.spawn.yaw,this.pitch=n.spawn.pitch,this.vel=new V,this.keys=new Set,this.locked=!1,this.bob=0,this.groundY=0,this.stride=0,this.onStep=null,e.rotation.order=`YXZ`,addEventListener(`keydown`,e=>{this.keys.add(e.code),[`Space`,`ArrowUp`,`ArrowDown`].includes(e.code)&&e.preventDefault()}),addEventListener(`keyup`,e=>this.keys.delete(e.code)),this.noclip=!1,this.flyY=0,this.onCheat=null;let r=``;addEventListener(`keydown`,e=>{e.key.length===1&&(r=(r+e.key.toLowerCase()).slice(-6),r===`noclip`&&(r=``,this.setNoclip(!this.noclip)))}),addEventListener(`blur`,()=>this.keys.clear()),document.addEventListener(`pointerlockchange`,()=>{this.locked=document.pointerLockElement===t,this.onLock?.(this.locked)}),document.addEventListener(`mousemove`,e=>{this.locked&&(this.yaw-=e.movementX*.0021,this.pitch=Math.max(-1.45,Math.min(1.45,this.pitch-e.movementY*.0021)))}),this.apply(0)}lock(){this.dom.requestPointerLock?.()}setNoclip(e){if(this.noclip=e,this.vel.set(0,0,0),e)this.flyY=this.groundY+or;else{let e={x:this.pos.x,z:this.pos.z};this.collide(e),this.world.constrain?.(e),this.pos.x=e.x,this.pos.z=e.z}this.onCheat?.(e)}fly(e){let t=this.keys,n=(t.has(`KeyW`)||t.has(`ArrowUp`)?1:0)-(t.has(`KeyS`)||t.has(`ArrowDown`)?1:0),r=(t.has(`KeyD`)||t.has(`ArrowRight`)?1:0)-(t.has(`KeyA`)||t.has(`ArrowLeft`)?1:0),i=+!!t.has(`Space`)-(t.has(`ControlLeft`)||t.has(`KeyC`)?1:0),a=t.has(`ShiftLeft`)||t.has(`ShiftRight`)?28:9,o=Math.sin(this.yaw),s=Math.cos(this.yaw),c=Math.cos(this.pitch),l=Math.sin(this.pitch),u=-o*c*n+s*r,d=l*n+i,f=-s*c*n-o*r,p=Math.hypot(u,d,f);p>0&&(u/=p,d/=p,f/=p);let m=1-Math.exp(-e*8);this.vel.x+=(u*a-this.vel.x)*m,this.vel.y+=(d*a-this.vel.y)*m,this.vel.z+=(f*a-this.vel.z)*m,this.pos.x=Math.max(-300,Math.min(300,this.pos.x+this.vel.x*e)),this.pos.z=Math.max(-300,Math.min(300,this.pos.z+this.vel.z*e)),this.flyY=Math.max(-1.2,Math.min(250,this.flyY+this.vel.y*e)),this.bob=0,this.camera.position.set(this.pos.x,this.flyY,this.pos.z),this.camera.rotation.set(this.pitch,this.yaw,0)}collide(e){let{colliders:t,circles:n}=this.world;for(let r=0;r<3;r++){for(let n of t){if(n.enabled===!1)continue;let t=Math.max(n.x0,Math.min(e.x,n.x1)),r=Math.max(n.z0,Math.min(e.z,n.z1)),i=e.x-t,a=e.z-r,o=i*i+a*a;if(!(o>=sr*sr)){if(o>1e-10){let n=Math.sqrt(o);e.x=t+i/n*sr,e.z=r+a/n*sr}else{let t=e.x-n.x0,r=n.x1-e.x,i=e.z-n.z0,a=n.z1-e.z,o=Math.min(t,r,i,a);o===t?e.x=n.x0-sr:o===r?e.x=n.x1+sr:e.z=o===i?n.z0-sr:n.z1+sr}}}for(let t of n){let n=e.x-t.x,r=e.z-t.z,i=sr+t.r,a=n*n+r*r;if(a<i*i&&a>1e-10){let o=Math.sqrt(a);e.x=t.x+n/o*i,e.z=t.z+r/o*i}}}}update(e){if(this.noclip)return this.fly(e);let t=this.keys,n=(t.has(`KeyW`)||t.has(`ArrowUp`)?1:0)-(t.has(`KeyS`)||t.has(`ArrowDown`)?1:0),r=(t.has(`KeyD`)||t.has(`ArrowRight`)?1:0)-(t.has(`KeyA`)||t.has(`ArrowLeft`)?1:0),i=t.has(`ShiftLeft`)||t.has(`ShiftRight`),a=i?5.6:2.6,o=Math.sin(this.yaw),s=Math.cos(this.yaw),c=-o*n+s*r,l=-s*n-o*r,u=Math.hypot(c,l);u>0&&(c/=u,l/=u);let d=1-Math.exp(-e*10);this.vel.x+=(c*a-this.vel.x)*d,this.vel.z+=(l*a-this.vel.z)*d;let f={x:this.pos.x+this.vel.x*e,z:this.pos.z+this.vel.z*e},p=this.world.heightAt(this.pos.x,this.pos.z);this.world.heightAt(f.x,f.z)-p>.45&&(f.x=this.pos.x,f.z=this.pos.z),this.collide(f),this.world.constrain?.(f);let m=Math.hypot(f.x-this.pos.x,f.z-this.pos.z);this.pos.x=f.x,this.pos.z=f.z;let h=this.world.heightAt(this.pos.x,this.pos.z);this.groundY+=(h-this.groundY)*(1-Math.exp(-e*14));let g=Math.floor(this.stride/Math.PI);this.stride+=m*(i?2.1:2.6),Math.floor(this.stride/Math.PI)!==g&&m>.001&&this.onStep?.(i);let _=Math.min(1,m/Math.max(e,1e-4)/2.6);this.bob+=(_-this.bob)*(1-Math.exp(-e*8)),this.apply(e)}apply(){let e=Math.abs(Math.sin(this.stride))*.045*this.bob,t=Math.cos(this.stride)*.018*this.bob;this.camera.position.set(this.pos.x+Math.cos(this.yaw)*t,this.groundY+or+e-.03*this.bob,this.pos.z-Math.sin(this.yaw)*t),this.camera.rotation.set(this.pitch,this.yaw,Math.sin(this.stride)*.004*this.bob)}};function lr(){let e,t,n,r=!1,i=!1,a=()=>{let t=e.createBufferSource();return t.buffer=n,t.loop=!0,t};function o(){if(r)e?.resume();else{r=!0;try{s(),i=!0}catch(e){console.warn(`[audio] disabled:`,e)}}}function s(){e=new(window.AudioContext||window.webkitAudioContext),t=e.createGain(),t.gain.value=.5,t.connect(e.destination),n=e.createBuffer(1,e.sampleRate*3,e.sampleRate);let r=n.getChannelData(0),i=0;for(let e=0;e<r.length;e++){let t=Math.random()*2-1;i=i*.98+t*.02,r[e]=t*.5+i*3}{let n=a(),r=e.createBiquadFilter(),i=e.createGain();r.type=`lowpass`,r.frequency.value=110,r.Q.value=.3,i.gain.value=.045,n.connect(r).connect(i).connect(t),n.start()}{let n=a(),r=e.createBiquadFilter(),i=e.createBiquadFilter(),o=e.createGain(),s=e.createOscillator(),c=e.createGain();r.type=`lowpass`,r.frequency.value=1400,i.type=`highpass`,i.frequency.value=500,o.gain.value=0,s.frequency.setValueAtTime(.06,0),c.gain.value=.006,s.connect(c).connect(o.gain),n.connect(r).connect(i).connect(o).connect(t),n.start(),s.start()}{let n=a(),r=e.createBiquadFilter(),i=e.createGain(),o=e.createOscillator(),s=e.createGain(),l=e.createGain();r.type=`bandpass`,r.frequency.value=380,r.Q.value=1.5,i.gain.value=.5,o.frequency.setValueAtTime(.31,0),s.gain.value=.5,l.gain.value=0,o.connect(s).connect(i.gain),n.connect(r).connect(i).connect(l).connect(t),n.start(),o.start(),c=l}{l=e.createBiquadFilter(),l.type=`lowpass`,l.frequency.value=9e3,l.connect(t);let n=a(),r=e.createBiquadFilter(),i=e.createBiquadFilter();r.type=`highpass`,r.frequency.value=700,i.type=`lowpass`,i.frequency.value=6500,u=e.createGain(),u.gain.value=0,n.connect(r).connect(i).connect(u).connect(l),n.start(0,.7);let o=a(),s=e.createBiquadFilter();s.type=`bandpass`,s.frequency.value=2600,s.Q.value=.7,d=e.createGain(),d.gain.value=0,o.connect(s).connect(d).connect(l),o.start(0,1.9);let c=a(),m=e.createBiquadFilter(),h=e.createOscillator(),g=e.createGain();m.type=`lowpass`,m.frequency.value=420,m.Q.value=.6,f=e.createGain(),f.gain.value=0,h.frequency.setValueAtTime(.13,0),g.gain.value=0,p=g,h.connect(g).connect(f.gain),c.connect(m).connect(f).connect(t),c.start(0,2.3),h.start()}let o=(t,n,r)=>{let i=()=>{if(e.state===`running`)try{t()}catch(e){console.warn(`[audio]`,e)}setTimeout(i,(n+Math.random()*(r-n))*1e3)};setTimeout(i,n*1e3)};o(g,4,14),o(_,16,45),o(v,30,80)}let c,l,u,d,f,p,m=0,h=(n,r=Math.random()*2-1)=>{let i=e.createStereoPanner();i.pan.value=r,n.connect(i).connect(t)};function g(){if(m>.2)return;let t=e.currentTime,n=2+(Math.random()*5|0),r=2600+Math.random()*1800,i=e.createGain();i.gain.value=0,h(i);for(let a=0;a<n;a++){let n=e.createOscillator(),o=t+a*(.09+Math.random()*.05);n.frequency.setValueAtTime(r*(.9+Math.random()*.3),o),n.frequency.exponentialRampToValueAtTime(r*(1.2+Math.random()*.5),o+.05),i.gain.setValueAtTime(0,o),i.gain.linearRampToValueAtTime(.018,o+.012),i.gain.linearRampToValueAtTime(0,o+.07),n.connect(i),n.start(o),n.stop(o+.09)}}function _(){let t=e.currentTime,r=e.createGain();r.gain.value=.22+Math.random()*.2;let i=e.createBiquadFilter();i.type=`highpass`,i.frequency.value=1500,r.connect(i),h(i);let a=2050*(.94+Math.random()*.12),o=[[1,.5,.55],[1.52,.32,.4],[2.31,.26,.3],[3.18,.14,.2],[4.07,.08,.14]],s=.034,c=.36+Math.random()*.06;for(let i=0;i<2;i++)for(let l=0;l<9;l++){let u=t+i*(9*s+c)+l*s*(1+(Math.random()-.5)*.12),d=l===8,f=.55+.45*Math.random();for(let[t,n,i]of o){let o=e.createOscillator(),s=e.createGain();o.frequency.setValueAtTime(a*t*(1+(Math.random()-.5)*.004),u);let c=d?i:.07;s.gain.setValueAtTime(1e-4,u),s.gain.exponentialRampToValueAtTime(n*f*.2,u+.002),s.gain.exponentialRampToValueAtTime(1e-4,u+c),o.connect(s).connect(r),o.start(u),o.stop(u+c+.02)}let p=e.createBufferSource(),m=e.createGain(),h=e.createBiquadFilter();p.buffer=n,h.type=`highpass`,h.frequency.value=5e3,m.gain.setValueAtTime(.05*f,u),m.gain.exponentialRampToValueAtTime(1e-4,u+.012),p.connect(h).connect(m).connect(r),p.start(u,Math.random()*2,.02)}}function v(){if(m>.5)return;let t=e.currentTime,n=e.createGain();n.gain.value=0,h(n);for(let r=0;r<3;r++){let i=e.createOscillator(),a=t+r*.42;i.type=`sawtooth`;let o=e.createBiquadFilter();o.type=`bandpass`,o.frequency.value=1900,o.Q.value=3,i.frequency.setValueAtTime(900,a),i.frequency.linearRampToValueAtTime(1500,a+.1),i.frequency.linearRampToValueAtTime(1050,a+.33),n.gain.setValueAtTime(0,a),n.gain.linearRampToValueAtTime(.022,a+.05),n.gain.linearRampToValueAtTime(0,a+.36),i.connect(o).connect(n),i.start(a),i.stop(a+.4)}}function y(r,a=`brick`){if(!i||e.state!==`running`)return;let o=e.currentTime,s=e.createBufferSource();s.buffer=n,s.loopStart=Math.random()*2;let c=e.createBiquadFilter(),l=e.createGain();c.type=`bandpass`,c.frequency.value=(a===`wood`?260:a===`stone`?900:620)*(.85+Math.random()*.3),c.Q.value=.9;let u=(r?.12:.07)*(.8+Math.random()*.4);l.gain.setValueAtTime(0,o),l.gain.linearRampToValueAtTime(u,o+.006),l.gain.exponentialRampToValueAtTime(.001,o+.13),s.connect(c).connect(l).connect(t),s.start(o,Math.random()*2,.16);let d=e.createOscillator(),f=e.createGain();d.frequency.setValueAtTime(110,o),d.frequency.exponentialRampToValueAtTime(55,o+.07),f.gain.setValueAtTime(u*.3,o),f.gain.exponentialRampToValueAtTime(.001,o+.09),d.connect(f).connect(t),d.start(o),d.stop(o+.1)}function b(n,r){i&&(c.gain.setTargetAtTime(n*n*.05,e.currentTime,.6),t.gain.setTargetAtTime(.5-r*.3,e.currentTime,.3))}function x(t,n,r){if(!i)return;m=t;let a=e.currentTime,o=Math.max(0,n-1);u.gain.setTargetAtTime(t*.16,a,.8),d.gain.setTargetAtTime(t*t*.07,a,.8),l.frequency.setTargetAtTime(r>.5?700:9e3,a,.25),f.gain.setTargetAtTime(o*.03,a,1.5),p.gain.setTargetAtTime(o*.022,a,1.5)}function S(t,r=1){if(!i||e.state!==`running`)return;let a=e.currentTime+t,o=t<1.6,s=e.createGain();s.gain.value=r*(o?.55:.4),h(s,Math.random()*1.2-.6);let c=e.createBufferSource();c.buffer=n,c.loop=!0;let l=e.createBiquadFilter(),u=e.createGain();l.type=`lowpass`,l.Q.value=.7,l.frequency.setValueAtTime(o?1800:600,a),l.frequency.exponentialRampToValueAtTime(120,a+1.2);let d=4+Math.random()*3;u.gain.setValueAtTime(1e-4,a),u.gain.exponentialRampToValueAtTime(1,a+(o?.02:.35));for(let e=1;e<6;e++)u.gain.exponentialRampToValueAtTime(.25+Math.random()*.6*(1-e/7),a+e/6*d*.7);u.gain.exponentialRampToValueAtTime(1e-4,a+d),c.connect(l).connect(u).connect(s),c.start(a,Math.random()*2),c.stop(a+d+.1)}return{start:o,step:y,setMix:b,setWeather:x,thunder:S,suspend:()=>e?.suspend()}}var ur=`
#if defined( USE_NORMALMAP_TANGENTSPACE ) && !defined( SPECAA_OFF )
#ifndef specAAMask
#define specAAMask 1.0
#endif
{
  vec3 nAvg = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
  float len = length( nAvg );
  // 8-bit quantisation alone shortens normals by ~0.5%: ignore that so close-up mirrors stay mirrors
  float variance = max( 1.0 - len - 0.006, 0.0 ) / max( len, 0.05 );
  variance *= max( 0.5, dot( normalScale, normalScale ) * 0.5 ) * specAAMask;
  float a = roughnessFactor * roughnessFactor;
  a = sqrt( min( a * a + 2.0 * variance, 1.0 ) );
  roughnessFactor = sqrt( a );
}
#endif
`,dr=O.prototype.customProgramCacheKey;function fr(e){if(e.userData.specAA)return;e.userData.specAA=!0;let t=e.onBeforeCompile,n=e.customProgramCacheKey,r=n===dr?t.toString():null;e.onBeforeCompile=function(e,n){t.call(this,e,n),e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
`+ur)},e.customProgramCacheKey=function(){return(r??n.call(this))+`|specaa`},e.needsUpdate=!0}function pr(e,t){let n=t.capabilities.getMaxAnisotropy(),r=new Set;e.traverse(e=>{if(e.material){for(let t of[].concat(e.material))if(!r.has(t)){r.add(t),t.isMeshStandardMaterial&&t.normalMap&&!location.search.includes(`nospecaa`)&&fr(t);for(let e of[`map`,`normalMap`,`roughnessMap`,`bumpMap`]){let r=t[e];r?.isTexture&&r.wrapS===1e3&&r.anisotropy<n&&(r.anisotropy=n,r.needsUpdate=!0)}}}})}var mr={clear:{label:`晴朗`,cover:0,dark:0,rain:0,fog:.0042,fogCol:11846351,wind:1,exposure:.78,storm:0},cloudy:{label:`多云`,cover:.72,dark:0,rain:0,fog:.0055,fogCol:11450561,wind:1.4,exposure:.84,storm:0},rain:{label:`下雨`,cover:1,dark:.22,rain:.55,fog:.0095,fogCol:9674407,wind:1.8,exposure:1,storm:0},storm:{label:`雷暴`,cover:1,dark:.6,rain:1,fog:.0125,fogCol:7568517,wind:2.8,exposure:1.05,storm:1},fog:{label:`雾`,cover:.9,dark:0,rain:0,fog:.019,fogCol:10068391,wind:.35,exposure:.95,storm:0}},hr=[`clear`,`cloudy`,`rain`,`storm`,`fog`],gr={clear:[`cloudy`],cloudy:[`clear`,`rain`,`rain`,`fog`],rain:[`cloudy`,`storm`,`cloudy`],storm:[`rain`],fog:[`cloudy`,`clear`]},_r=[`cover`,`dark`,`rain`,`fog`,`wind`,`exposure`,`storm`],vr=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function yr(e=18e3){let t=new Float32Array(e*6),n=new Float32Array(e*2);for(let r=0;r<e;r++){let e=Math.random(),i=Math.random(),a=Math.random();t.set([e,i,a,e,i,a],r*6),n[r*2+1]=1}let i=new H;i.setAttribute(`position`,new fe(t,3)),i.setAttribute(`aEnd`,new fe(n,1));let a=new U({transparent:!0,depthWrite:!1,fog:!1,uniforms:{uCam:{value:new V},uBox:{value:new V(36,22,36)},uTime:{value:0},uRain:{value:0},uWind:{value:new y},uColor:{value:new G}},vertexShader:`
      attribute float aEnd;
      uniform vec3 uCam, uBox; uniform float uTime, uRain; uniform vec2 uWind;
      varying float vA;
      float h1(float n) { return fract(sin(n) * 43758.5453); }
      void main() {
        float id = dot(position, vec3(131.7, 71.3, 17.1)), r = h1(id);
        vec3 vel = vec3(uWind.x, -(8.0 + 3.0 * h1(id + 1.7)), uWind.y);
        vec3 o = uCam - uBox * vec3(0.5, 0.62, 0.5);
        vec3 p = mod(position * uBox + vel * uTime - o, uBox) + o;
        p += normalize(vel) * aEnd * (0.3 + 0.18 * h1(id + 3.1));
        float inside = step(-2.35, p.x) * step(p.x, 2.35) * step(-16.0, p.z) * step(p.z, -0.12);   // no. 171 has a roof
        float d = length(p - uCam);
        vA = step(r, uRain) * (1.0 - inside) * smoothstep(uBox.x * 0.5, uBox.x * 0.2, d) * smoothstep(0.25, 1.4, d) * (1.0 - aEnd * 0.65);
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
      }`,fragmentShader:`uniform vec3 uColor; varying float vA; void main(){ if (vA < 0.01) discard; gl_FragColor = vec4(uColor, vA * 0.5); }`}),o=new r(i,a);return o.frustumCulled=!1,o.renderOrder=5,o.name=`rain`,o.visible=!1,o}function br(e){let t=e.material.uniforms;t.uRain=Ie.uRain,t.uTime=Ie.uTime,e.material.fragmentShader=e.material.fragmentShader.replace(`uniform vec3 waterColor;`,`uniform vec3 waterColor;
uniform float uRain, uTime;
`+Fe).replace(`vec3 surfaceNormal = normalize( noise.xzy * vec3( 1.5, 1.0, 1.5 ) );`,`vec3 surfaceNormal = normalize( noise.xzy * vec3( 1.5, 1.0, 1.5 ) );
      if (uRain > 0.01) { vec2 rg = rainRipples(worldPosition.xz, uTime); surfaceNormal = normalize(surfaceNormal - vec3(rg.x, 0.0, rg.y) * 1.1 * uRain); }`),e.material.needsUpdate=!0}function xr({scene:e,env:t,world:n,renderer:r,auto:i=!0,envIntensity:a=e.environmentIntensity}){let o=new URLSearchParams(location.search),s=yr();e.add(s),br(n.water);let c={sun:t.sun.intensity,hemi:t.hemi.intensity,bounce:t.bounce.intensity,hemiSky:t.hemi.color.clone(),hemiGround:t.hemi.groundColor.clone(),waterSun:n.water.material.uniforms.sunColor.value.clone(),envI:a,distortion:n.water.material.uniforms.distortionScale.value},l=new G(13226198),u=new G(5261892),d={...mr.clear},f=new G(mr.clear.fogCol),p=new G,m=`clear`,h=0,g=null,_=90+Math.random()*80,v=0,y=6,b=[],x={get name(){return m},get label(){return mr[m].label},get wet(){return h},sunK:1,auto:i&&o.get(`auto`)!==`0`,audio:null,onChange:null,setEnvironments(e){g=e},set(e,t=!1){mr[e]&&(m=e,_=80+Math.random()*120,t&&(Object.assign(d,mr[e]),f.setHex(mr[e].fogCol),h=Math.min(1,mr[e].rain*1.6),S(0)),x.onChange?.(mr[e].label))},next(){x.set(hr[(hr.indexOf(m)+1)%hr.length])},update:C,rain:s};function S(i){let a=d,o=(1-.9*vr(.3,1,a.cover))*(1-a.dark*.5);x.sunK=o,t.sun.intensity=c.sun*o,t.bounce.intensity=c.bounce*o,t.hemi.intensity=c.hemi+.62*a.cover*(1-a.dark*.45)+v*5,t.hemi.color.copy(c.hemiSky).lerp(l,a.cover),t.hemi.groundColor.copy(c.hemiGround).lerp(u,a.cover),e.fog.density=a.fog,e.fog.color.copy(f),r.toneMappingExposure=a.exposure;let p=t.clouds.material.uniforms;p.cover.value=a.cover,p.dark.value=a.dark,p.flash.value=v,p.horizon.value.copy(f),g&&(e.environment=a.cover>.5?g.overcast:g.clear),e.environmentIntensity=c.envI*(1-.3*a.cover)*(1-a.dark*.4)+v*.6;let m=n.water.material.uniforms;m.sunColor.value.copy(c.waterSun).multiplyScalar(o),m.distortionScale.value=c.distortion*(1+a.wind*.35+a.rain*1.2),Ie.uRain.value=a.rain,Ie.uWet.value=h,Ie.uWind.value=a.wind;let _=s.material.uniforms;_.uRain.value=a.rain,s.visible=a.rain>.005,_.uWind.value.set(1.2,.6).multiplyScalar(a.wind-.6),_.uColor.value.copy(f).multiplyScalar(1.15+v*3)}function C(e,t,n,{indoors:r=0}={}){if(x.auto&&(_-=t)<0){let e=gr[m];x.set(e[Math.random()*e.length|0])}let i=mr[m],a=1-Math.exp(-t/5);for(let e of _r)d[e]+=(i[e]-d[e])*a;f.lerp(p.setHex(i.fogCol),a);let o=Math.min(1,d.rain*1.6);if(h+=h<o?Math.min(o-h,t/25):-Math.min(h-o,t/90),d.storm>.5&&(y-=t)<0){y=7+Math.random()*16;let t=.5+Math.random()*.5,n=2+(Math.random()*3|0);for(let r=0;r<n;r++)b.push({t:e+r*(.06+Math.random()*.12),a:t*(r?.4+Math.random()*.6:1)});x.audio?.thunder(.6+Math.random()*3.2,t)}v=0;for(let t=b.length-1;t>=0;t--){let n=e-b[t].t;n>.35?b.splice(t,1):n>=0&&(v=Math.max(v,b[t].a*Math.exp(-n*14)))}v*=1-r*.6,Ie.uTime.value=e,s.material.uniforms.uTime.value=e,s.material.uniforms.uCam.value.copy(n.position),S(t),x.audio?.setWeather(d.rain,d.wind,r)}let w=o.get(`weather`);return w&&mr[w]?x.set(w,!0):S(0),x}var Sr=new URLSearchParams(location.search),Cr=e=>document.getElementById(e),$=new _({antialias:!1,powerPreference:`high-performance`}),wr=Math.min(devicePixelRatio,Sr.has(`cam`)?1:1.5);$.setPixelRatio(wr),$.setSize(innerWidth,innerHeight),$.shadowMap.enabled=!0,$.shadowMap.type=2,$.shadowMap.autoUpdate=!1,$.toneMapping=4,$.toneMappingExposure=.78,document.body.appendChild($.domElement);var Tr=new pe,Er=new le(68,innerWidth/innerHeight,.08,1500);Er.layers.enable(1);var Dr=pt($,Tr,{shadowExtent:75,shadowCenter:new V(5,0,18)}),Or=e=>{let t=Cr(`loadmsg`);t&&(t.textContent=e)};Or(`铺设砖石…`),await new Promise(e=>setTimeout(e,30));var kr=await ar(Tr);Or(`注入运河水…`),pr(Tr,$);var Ar=xr({scene:Tr,env:Dr,world:kr,renderer:$,auto:!Sr.has(`cam`),envIntensity:.75});{let e=()=>{let e=new oe(512,{type:l}),t=new Se(.3,600,e);t.position.set(1,3.2,7.5);let n=Tr.environmentIntensity;Tr.environmentIntensity=n/.75*.55,kr.water.visible=!1,Ar.rain.visible=!1,t.update($,Tr),kr.water.visible=!0,Tr.environmentIntensity=n;let r=Dr.pmrem.fromCubemap(e.texture).texture;return e.dispose(),r},t=Ar.name;Ar.set(`rain`,!0);let n=e();Ar.set(`clear`,!0);let r=e();Ar.setEnvironments({clear:r,overcast:n}),Ar.set(t,!0)}{let e=kr.water.onBeforeRender;kr.water.onBeforeRender=function(t,n,...r){n.overrideMaterial||e.call(this,t,n,...r)}}var jr=$.getDrawingBufferSize(new y),Mr=new Ge($,new h(jr.x,jr.y,{type:l,samples:4}));Mr.setPixelRatio(1),Mr.setSize(jr.x,jr.y),Mr.addPass(new Ke(Tr,Er));var Nr=new nt(Tr,Er,jr.x,jr.y);Nr.updateGtaoMaterial({radius:.55,distanceExponent:1.2,thickness:1.2,scale:1.25,samples:16,distanceFallOff:1,screenSpaceRadius:!1}),Nr.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,rings:2,samples:16}),Nr.blendIntensity=1,Sr.has(`noao`)||Mr.addPass(Nr),Sr.has(`noguard`)||Mr.addPass(new He({uniforms:{tDiffuse:{value:null}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`
    uniform sampler2D tDiffuse; varying vec2 vUv;
    float fix(float v) { return isnan(v) ? 0.0 : isinf(v) ? 256.0 : clamp(v, 0.0, 256.0); }
    void main() { vec4 c = texture2D(tDiffuse, vUv); gl_FragColor = vec4(fix(c.r), fix(c.g), fix(c.b), c.a); }`}));var Pr=new it(new y(jr.x/2,jr.y/2),.14,.6,1.25);Mr.addPass(Pr);var Fr=new He({uniforms:{tDiffuse:{value:null},tDepth:{value:Nr.depthTexture},sun:{value:new y(.5,.5)},amount:{value:0},aspect:{value:jr.x/jr.y},time:{value:0}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`
    uniform sampler2D tDiffuse, tDepth; uniform vec2 sun; uniform float amount, aspect, time; varying vec2 vUv;
    float hash(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
    float sky(vec2 uv){ return step(0.99997, texture2D(tDepth, clamp(uv, 0.001, 0.999)).x); }
    void main(){
      vec4 base = texture2D(tDiffuse, vUv);
      if (amount < 0.002) { gl_FragColor = base; return; }
      const int N = 36;
      vec2 d = (sun - vUv); float dist = length(d * vec2(aspect, 1.0));
      vec2 stepv = d * (0.92 / float(N));
      vec2 uv = vUv + stepv * hash(vUv * 917.0 + time);
      float acc = 0.0, w = 1.0, wsum = 0.0;
      for (int i = 0; i < N; i++) {
        vec2 q = (uv - sun) * vec2(aspect, 1.0);
        acc += sky(uv) * w * exp(-dot(q, q) * 5.0);   // only sky close to the sun feeds the beams
        wsum += w; w *= 0.965; uv += stepv;
      }
      float shaft = acc / wsum;
      vec3 warm = vec3(1.0, 0.86, 0.66);
      vec3 col = base.rgb + warm * shaft * amount * 0.5 * exp(-dist * 1.4);
      // sun glare + two faint lens ghosts, hidden when the sun is behind geometry
      float vis = (sky(sun) + sky(sun + vec2(0.006, 0.0)) + sky(sun - vec2(0.006, 0.0)) + sky(sun + vec2(0.0, 0.008)) + sky(sun - vec2(0.0, 0.008))) / 5.0;
      col += warm * amount * vis * (0.045 / (dist * dist * 40.0 + 0.25));
      vec2 c = vUv - 0.5, sc = sun - 0.5;
      for (int g = 0; g < 2; g++) {
        float k = g == 0 ? -0.45 : -1.25, r = g == 0 ? 0.035 : 0.075;
        float gd = length((c - sc * k) * vec2(aspect, 1.0));
        col += (g == 0 ? vec3(0.35, 0.6, 1.0) : vec3(1.0, 0.55, 0.3)) * smoothstep(r, r * 0.6, gd) * 0.035 * amount * vis;
      }
      gl_FragColor = vec4(col, base.a);
    }`});!Sr.has(`noao`)&&!Sr.has(`norays`)&&Mr.addPass(Fr),Mr.addPass(new ot);var Ir=new He({uniforms:{tDiffuse:{value:null},time:{value:0},res:{value:new y(jr.x,jr.y)}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`
    uniform sampler2D tDiffuse; uniform float time; uniform vec2 res; varying vec2 vUv;
    float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main(){
      vec2 c = vUv - 0.5; float r2 = dot(c, c);
      // subtle lens: chromatic aberration towards the edges
      vec2 off = c * r2 * 0.0022;
      vec3 col = vec3(texture2D(tDiffuse, vUv + off).r, texture2D(tDiffuse, vUv).g, texture2D(tDiffuse, vUv - off).b);
      // contrast-adaptive sharpen: restores brick and foliage detail softened by AA
      vec2 px = 1.0 / res;
      vec3 nb = texture2D(tDiffuse, vUv + vec2(px.x, 0.0)).rgb + texture2D(tDiffuse, vUv - vec2(px.x, 0.0)).rgb + texture2D(tDiffuse, vUv + vec2(0.0, px.y)).rgb + texture2D(tDiffuse, vUv - vec2(0.0, px.y)).rgb;
      vec3 hi = col - nb * 0.25;
      col += clamp(hi, -0.08, 0.08) * 0.55;
      // filmic grade: gentle S-curve, warm highlights / cool shadows
      float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
      col = mix(col, col * col * (3.0 - 2.0 * col), 0.32);
      col += (vec3(0.012, 0.004, -0.014)) * smoothstep(0.35, 1.0, l) + vec3(-0.008, 0.0, 0.012) * (1.0 - smoothstep(0.0, 0.4, l));
      col = mix(vec3(l), col, 1.06);
      col *= 1.0 - smoothstep(0.12, 0.72, r2) * 0.42;      // vignette
      col += (hash(vUv * res + time) - 0.5) * 0.022;         // grain
      gl_FragColor = vec4(col, 1.0);
    }`});Mr.addPass(Ir),Mr.addPass(new ut(jr.x,jr.y)),addEventListener(`resize`,()=>{Er.aspect=innerWidth/innerHeight,Er.updateProjectionMatrix(),$.setSize(innerWidth,innerHeight);let e=$.getDrawingBufferSize(new y);Mr.setSize(e.x,e.y),Ir.uniforms.res.value.copy(e),Fr.uniforms.aspect.value=e.x/e.y,Fr.uniforms.tDepth.value=Nr.depthTexture});var Lr=new cr(Er,$.domElement,kr),Rr=Sr.get(`cam`)?.split(`,`).map(Number);Rr&&(Er.position.set(Rr[0],Rr[1],Rr[2]),Er.lookAt(Rr[3],Rr[4],Rr[5]),Rr[6]&&(Er.fov=Rr[6],Er.updateProjectionMatrix())),window.__lodUpdate=e=>_e(e,innerHeight),window.__THREE=x,window.__lod=z,window.__scene=Tr,window.__world=kr,window.__player=Lr,window.__renderer=$,window.__setCam=(e,t,n,r,i,a)=>{Er.position.set(e,t,n),Er.lookAt(r,i,a)};var zr=Cr(`overlay`),Br=Cr(`place`);Rr&&(zr.style.display=`none`,Cr(`hud`).style.display=`none`,Cr(`cross`).style.display=`none`),Cr(`start`)?.addEventListener(`click`,()=>Lr.lock()),$.domElement.addEventListener(`click`,()=>{Lr.locked||Lr.lock()});var Vr=lr();Lr.onLock=e=>{zr.classList.toggle(`hidden`,e),e?Vr.start():Vr.suspend()},Lr.onStep=e=>Vr.step(e,Lr.pos.z<2.4&&Math.abs(Lr.pos.x)<2.3?Lr.pos.z<-.3?`wood`:`stone`:`brick`);var Hr=(e,t=1800,n=!1)=>{let r=Cr(`cheat`);r||(r=document.createElement(`div`),r.id=`cheat`,r.style.cssText=`position:fixed;top:18px;left:50%;transform:translateX(-50%);padding:8px 16px;background:rgba(10,12,14,.72);color:#ffd24a;font:600 13px/1.2 ui-monospace,Menlo,monospace;letter-spacing:.12em;border:1px solid rgba(255,210,74,.45);border-radius:4px;z-index:20;pointer-events:none;transition:opacity .4s`,document.body.appendChild(r)),r.textContent=e,r.style.opacity=1,clearTimeout(r._t),n||(r._t=setTimeout(()=>r.style.opacity=0,t))};Lr.onCheat=e=>Hr(e?`穿墙模式开 — WASD 飞行 · 空格上升 · C 下降 · Shift 加速`:`穿墙模式关`,1800,e),Ar.audio=Vr,Ar.onChange=e=>{Rr||Hr(`天气 · ${e.toUpperCase()}`,2600)},window.__weather=Ar,window.__audio=Vr,addEventListener(`keydown`,e=>{e.code===`KeyR`&&!e.repeat&&Ar.next(),e.code===`KeyL`&&!e.repeat&&(z.enabled=!z.enabled,z.enabled||ue(),Hr(`细节 ${z.enabled?`开`:`关`}`))});function Ur(e){return e.z>Q.quay&&e.z<Q.canalEnd?`桥 · 旧多伦街`:e.x>Q.xs0&&e.x<Q.xs1?e.z<0?`水坝街`:e.z>Q.opp?`旧高街`:`旧多伦街`:e.z>Q.canalEnd?`旧岸前运河 · 单号侧`:`旧岸前运河`}var Wr=new j,Gr=new V,Kr=new V,qr=!Sr.has(`nopost`);addEventListener(`keydown`,e=>{e.code===`KeyP`&&(qr=!qr)});var Jr=0,Yr=0,Xr=0;$.setAnimationLoop(()=>{let e=Math.min(Wr.getDelta(),.05);$.info.reset(),Yr+=e,Rr||Lr.update(Lr.locked?e:0);for(let t of kr.updates)t(Yr,e);if(Dr.clouds.material.uniforms.time.value=Yr,Ar.update(Yr,e,Er),!Rr){let e=Math.round(Lr.pos.x/8)*8,t=Math.round(Lr.pos.z/8)*8;Dr.sun.target.position.set(e,0,t+6),Dr.sun.position.copy(Dr.sun.target.position).addScaledVector(Dr.sunDir,130)}Jr%20==0&&(Br.textContent=Ur(Lr.pos),Vr.setMix(Math.max(0,1-Math.abs(Lr.pos.z-23)/16),0)),Ir.uniforms.time.value=Yr%10;{let e=Gr.copy(Er.position).addScaledVector(Dr.sunDir,1e3).project(Er),t=Er.getWorldDirection(Kr).dot(Dr.sunDir),n=Math.max(Math.abs(e.x),Math.abs(e.y));Fr.uniforms.sun.value.set(e.x*.5+.5,e.y*.5+.5),Fr.uniforms.amount.value=(t>0?Math.min(1,t*2)*(1-Math.min(1,Math.max(0,(n-1)/.6))):0)*Ar.sunK*Ar.sunK,Fr.uniforms.time.value=Yr%10}_e(Er,innerHeight),$.shadowMap.needsUpdate=Jr%2==0||Jr<6;let t=performance.now();qr?Mr.render(e):$.render(Tr,Er),Xr+=(performance.now()-t-Xr)*.05,++Jr===4&&(Cr(`loading`)?.remove(),window.__ready=!0)}),$.info.autoReset=!1,window.__info=()=>({calls:$.info.render.calls,tris:$.info.render.triangles,cpu:+Xr.toFixed(2)}),window.__info2=()=>({geos:$.info.memory.geometries,tex:$.info.memory.textures});