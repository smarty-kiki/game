import{r as e}from"./i18n-JyKcbkE7WOQH.js";import{$t as t,Bt as n,Dn as r,Fn as i,In as a,M as o,Rt as s,Xn as c,Xt as l,Yn as u,at as d,cn as f,dt as p,en as m,gn as h,hn as g,it as _,kn as v,mn as ee,rt as y,ut as b,x as te}from"./gearWear-wpQ3pWXdF5Z2.js";import{W as ne,l as x,r as S,z as C}from"./character-CgXs3_eaqQi_.js";import{Q as re,W as w,r as T}from"./index-D4oeIojT.js";var E=()=>new Promise(e=>setTimeout(e,0));async function D(e,t){let n=new Set,r=new Set;t.traverse(e=>{e.material&&(Array.isArray(e.material)?e.material.forEach(e=>r.add(e)):r.add(e.material))});for(let e of r)if(e)for(let t of Object.values(e))t?.isTexture&&t.version&&!t.isRenderTargetTexture&&t.image?.width&&n.add(t);let i=performance.now();for(let t of n)e.initTexture(t),performance.now()-i>12&&(await E(),i=performance.now())}async function O(e,t,n,{maps:r=t}={}){await E(),await Promise.all([e.compileAsync(t,n),r&&D(e,r)]),await E()}var ie={sand:{decalColor:3879198,decalRim:9140306,decalLife:14,decalOpacity:.56,decalExpand:.05,plumeColor:8231558,plumeSize:.62,plumeRise:.42,plumeDrag:2.1,plumeLife:2.4,emissive:!1},ash:{decalColor:16736798,decalRim:2497046,decalLife:12,decalOpacity:.78,decalExpand:.06,plumeColor:16747068,plumeSize:.3,plumeRise:.85,plumeDrag:1.6,plumeLife:1.4,emissive:!0},ice:{decalColor:14087423,decalRim:7518424,decalLife:13,decalOpacity:.68,decalExpand:.04,plumeColor:14481151,plumeSize:.26,plumeRise:.52,plumeDrag:2,plumeLife:1.15,emissive:!1},deck:{decalColor:12774134,decalRim:7914716,decalLife:1.65,decalOpacity:.62,decalExpand:2.4,plumeColor:14480636,plumeSize:.22,plumeRise:1.15,plumeDrag:2.8,plumeLife:.75,emissive:!1}};function ae(e){let t=document.createElement(`canvas`);t.width=t.height=128;let n=t.getContext(`2d`);if(n.clearRect(0,0,128,128),e===`deck`){let e=n.createRadialGradient(64,64,18,64,64,60);e.addColorStop(0,`rgba(220,248,255,0)`),e.addColorStop(.58,`rgba(195,238,250,0.22)`),e.addColorStop(.78,`rgba(230,252,255,0.88)`),e.addColorStop(.92,`rgba(180,228,244,0.35)`),e.addColorStop(1,`rgba(180,228,244,0)`),n.fillStyle=e,n.fillRect(0,0,128,128)}else if(e===`ice`){n.strokeStyle=`rgba(220,248,255,0.9)`,n.lineWidth=3;for(let e=0;e<8;e++){let t=e/8*Math.PI*2+.2;n.beginPath(),n.moveTo(64,64),n.lineTo(64+Math.cos(t)*48,64+Math.sin(t)*48),n.stroke()}let e=n.createRadialGradient(64,64,4,64,64,52);e.addColorStop(0,`rgba(235,252,255,0.75)`),e.addColorStop(.65,`rgba(145,212,240,0.35)`),e.addColorStop(1,`rgba(145,212,240,0)`),n.fillStyle=e,n.fillRect(0,0,128,128)}else{let t=e===`ash`?`rgba(255,112,38,0.88)`:`rgba(42,34,20,0.78)`,r=e===`ash`?`rgba(40,22,16,0.75)`:`rgba(128,110,74,0.52)`;n.fillStyle=t,n.strokeStyle=r,n.lineWidth=5,n.beginPath(),n.ellipse(64,44,24,30,0,0,Math.PI*2),n.fill(),n.stroke(),n.beginPath(),n.ellipse(64,92,18,17,0,0,Math.PI*2),n.fill(),n.stroke()}let i=new d(t);return i.colorSpace=r,i}function oe(e){let t=document.createElement(`canvas`);t.width=t.height=128;let n=t.getContext(`2d`),i=n.createRadialGradient(64,64,8,64,64,60);e===`ash`?(i.addColorStop(0,`rgba(255,140,42,0.92)`),i.addColorStop(.45,`rgba(180,52,18,0.65)`),i.addColorStop(.8,`rgba(24,14,12,0.55)`),i.addColorStop(1,`rgba(24,14,12,0)`)):e===`ice`?(i.addColorStop(0,`rgba(240,253,255,0.92)`),i.addColorStop(.5,`rgba(140,214,244,0.55)`),i.addColorStop(1,`rgba(140,214,244,0)`)):e===`deck`?(i.addColorStop(0,`rgba(210,245,255,0.12)`),i.addColorStop(.62,`rgba(225,250,255,0.85)`),i.addColorStop(.86,`rgba(160,224,242,0.4)`),i.addColorStop(1,`rgba(160,224,242,0)`)):(i.addColorStop(0,`rgba(42,34,20,0.75)`),i.addColorStop(.55,`rgba(72,58,34,0.48)`),i.addColorStop(.82,`rgba(130,114,76,0.35)`),i.addColorStop(1,`rgba(130,114,76,0)`)),n.fillStyle=i,n.fillRect(0,0,128,128);let a=new d(t);return a.colorSpace=r,a}function k(e,{biome:n=`sand`,maxDecals:r=48,maxPlumes:i=180,ground:a=null}={}){let o=ie[n]||ie.sand,s=ae(n),l=oe(n),d=new ee(1,1);d.rotateX(-Math.PI/2);let f=Array.from({length:r},()=>{let n=new m({map:s,transparent:!0,opacity:0,depthWrite:!1,blending:o.emissive?2:1,polygonOffset:!0,polygonOffsetFactor:-2}),r=new t(d,n);return r.visible=!1,r.renderOrder=3,e?.add(r),{mesh:r,mat:n,active:!1,age:0,life:o.decalLife,baseScale:.42,expand:o.decalExpand,baseOpacity:o.decalOpacity}}),p=0,g=Array.from({length:6},()=>{let n=new ee(1,1,14,14).rotateX(-Math.PI/2),r=new m({map:l,transparent:!0,opacity:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,blending:o.emissive?2:1}),i=new t(n,r);return i.visible=!1,i.renderOrder=3,i.frustumCulled=!1,e?.add(i),{mesh:i,mat:r,age:0,life:1,op:0}}),te=0,x=n===`ash`?1:n===`ice`?2:n===`deck`?3:0,S=new Float32Array(i*3);S.fill(-9999);let w=Array.from({length:i},()=>new c),T=new Float32Array(i),E=new Float32Array(i),D=new Float32Array(i);D.fill(-1);let O=new Float32Array(i),k=new Float32Array(i),A=new Float32Array(i),j=new _;j.setAttribute(`position`,new y(S,3)),j.setAttribute(`aLife`,new y(D,1)),j.setAttribute(`aSize`,new y(O,1)),j.setAttribute(`aRot`,new y(k,1)),j.setAttribute(`aSeed`,new y(A,1));let M=new v({uniforms:{...ne,uColor:{value:new b(o.plumeColor)},uRimColor:{value:new b(o.decalRim)},uScale:{value:(typeof window<`u`?window.innerHeight:720)*.5},uTime:{value:0},uOpacity:{value:n===`ash`?.88:n===`deck`?.82:.74},uBiomeMode:{value:x}},transparent:!0,depthWrite:!1,depthTest:!0,blending:o.emissive?2:1,vertexShader:`
      attribute float aLife;
      attribute float aSize;
      attribute float aRot;
      attribute float aSeed;

      uniform float uScale;
      uniform float uBiomeMode;

      varying float vLife;
      varying float vRot;
      varying vec3 vWP; varying float vSeed;

      void main() {
        vLife = aLife;
        vSeed = aSeed;
        if (aLife < 0.0 || aLife >= 1.0) {
          vRot = 0.0;
          gl_PointSize = 0.0;
          gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
          return;
        }

        // 粒子旋转与膨胀曲线：沙尘/冰雾缓慢舒展，水花喷溅轻盈散开，余烬火星保持紧凑
        float spin = (aSeed - 0.5) * (uBiomeMode > 2.5 ? 2.4 : 1.5);
        vRot = aRot + spin * aLife;

        float isEmber = (uBiomeMode > 0.5 && uBiomeMode < 1.5 && aSeed > 0.62) ? 1.0 : 0.0;
        float grow = mix(
          mix(0.62, 2.25, pow(max(aLife, 0.0001), 0.62)),
          mix(0.75, 0.38, aLife),
          isEmber
        );
        if (uBiomeMode > 2.5) {
          grow = mix(0.65, 1.72, pow(max(aLife, 0.0001), 0.58));
        }

        vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
        vWP = position; float dist = max(0.35, -mvPosition.z);
        gl_PointSize = clamp(aSize * grow * (uScale / dist), 1.5, 168.0);
        gl_Position = projectionMatrix * mvPosition;
      }
    `,fragmentShader:`
      ${C.replace(`uniform float uTime;`,``)}
      varying vec3 vWP;
      uniform vec3 uColor;
      uniform vec3 uRimColor;
      uniform float uTime;
      uniform float uOpacity;
      uniform float uBiomeMode;

      varying float vLife;
      varying float vRot;
      varying float vSeed;

      float hash21(vec2 p) {
        p = fract(p * vec2(127.1, 311.7));
        p += dot(p, p + 34.5);
        return fract(p.x * p.y);
      }

      float noise2(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
          mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }

      float fbm2(vec2 p) {
        float v = 0.0;
        v += 0.62 * noise2(p);
        v += 0.38 * noise2(mat2(0.8, 0.6, -0.6, 0.8) * p * 2.15 + 3.7);
        return v;
      }

      void main() {
        if (vLife < 0.0 || vLife >= 1.0) discard;
        vec2 p = gl_PointCoord - 0.5;
        float r = length(p);
        if (r >= 0.5) discard;

        float c = cos(vRot);
        float s = sin(vRot);
        vec2 rp = mat2(c, -s, s, c) * p;

        // 柔和径向衰减，确保半径到达 0.48 前 alpha 严格归零（零方形硬边）
        float radial = smoothstep(0.48, 0.06, r);
        float edgeGuard = smoothstep(0.49, 0.32, r);

        vec2 nUv = rp * (uBiomeMode > 2.5 ? 5.2 : 4.0) + vec2(vSeed * 19.3 + vLife * 0.75 + uTime * 0.12, vSeed * 31.7 - vLife * 0.55);
        float puff = fbm2(nUv);

        // 生命周期淡入淡出曲线
        float fadeIn = smoothstep(0.0, 0.11, vLife);
        float fadeOut = pow(max(1.0 - smoothstep(0.2, 1.0, vLife), 0.0001), 1.45);
        float lifeFade = fadeIn * fadeOut;

        vec3 col = uColor;
        float alpha = 0.0;

        if (uBiomeMode > 0.5 && uBiomeMode < 1.5) {
          // 火山灰与余烬火星（ash）
          if (vSeed > 0.62) {
            float core = smoothstep(0.44, 0.03, r);
            float halo = smoothstep(0.48, 0.14, r) * 0.45;
            alpha = (core * core + halo) * edgeGuard * lifeFade;
            vec3 hot = vec3(1.0, 0.84, 0.42);
            vec3 cool = vec3(0.95, 0.24, 0.05);
            col = mix(hot, cool, smoothstep(0.05, 0.85, vLife)) * (0.9 + 0.5 * core);
          } else {
            float cloud = smoothstep(0.12, 0.82, radial * (0.62 + 0.68 * puff));
            alpha = cloud * edgeGuard * lifeFade * 0.72;
            col = mix(uColor * 0.38, uColor * 1.12, clamp(radial * (1.0 - vLife * 0.65) + puff * 0.25, 0.0, 1.0));
          }
        } else if (uBiomeMode > 1.5 && uBiomeMode < 2.5) {
          // 极地冰雾与碎雪云团（ice）
          float cloud = smoothstep(0.14, 0.84, radial * (0.66 + 0.62 * puff));
          alpha = cloud * edgeGuard * lifeFade;
          float topLit = clamp(0.55 - p.y * 1.15 + puff * 0.28, 0.0, 1.0);
          col = mix(uRimColor * 0.92, uColor * 1.18, topLit);
        } else if (uBiomeMode > 2.5) {
          // 甲板湿雾与细腻泡沫水花（deck）
          float mist = smoothstep(0.16, 0.86, radial * (0.58 + 0.78 * puff));
          float core = smoothstep(0.36, 0.05, r) * (0.45 + 0.55 * puff);
          alpha = max(mist * 0.78, core * 0.9) * edgeGuard * lifeFade;
          float topLit = clamp(0.58 - p.y * 1.1 + puff * 0.22, 0.0, 1.0);
          col = mix(uRimColor * 0.88, uColor * 1.14, topLit);
        } else {
          // 海底扬沙软体积云团（sand）
          // 边缘被噪声啃开，越老散得越碎，不留圆球轮廓
          float cloud = smoothstep(0.05, 1.0, radial * 1.25 - (1.0 - puff) * (0.85 + 0.5 * vLife));
          alpha = cloud * edgeGuard * lifeFade * 0.85;
          float topLit = clamp(0.5 - p.y * 1.25 + puff * 0.3, 0.0, 1.0);
          col = mix(uColor * 0.95, mix(uColor, uRimColor, 0.25) * 1.5, topLit);
        }
        // 尘土也隔着海水看：近处带沙色，远处被水色吃掉，不再是一团发红的灰
        if (uBiomeMode < 0.5 || (uBiomeMode > 1.5 && uBiomeMode < 2.5)) { vec3 wv = vWP - cameraPosition; float wl = length(wv); vec3 T = waterTransmit(wl); col = col * mix(vec3(1.), uShallow * 2.2, .55) * 1.5 * T * exp(-uAbsorb * 2.) + waterInscatter(wv / max(wl, 1e-3), cameraPosition) * (1. - T) ; }

        alpha *= uOpacity * (0.72 + 0.28 * vSeed);
        if (alpha < 0.004) discard;
        gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.95));
      }
    `}),N=new u,P=new h(j,M);P.name=`ground-fx-plumes-${n}`,P.frustumCulled=!1,P.renderOrder=4,P.onBeforeRender=e=>{let t=e.getRenderTarget();t&&t.height>0?M.uniforms.uScale.value=t.height*.5:(e.getDrawingBufferSize(N),M.uniforms.uScale.value=Math.max(1,N.y)*.5)},e?.add(P);let se=0;function ce(e,t,n,r,a,s){for(let c=0;c<r;c++){let r=se;se=(se+1)%i;let c=Math.random()*Math.PI*2,l=Math.random()*a;S[r*3]=e+Math.cos(c)*l,S[r*3+1]=t+.06+Math.random()*.14,S[r*3+2]=n+Math.sin(c)*l;let u=(.35+Math.random()*.95)*(a+.4);w[r].set(Math.cos(c)*u,s*(.5+Math.random()*.8),Math.sin(c)*u),T[r]=0,E[r]=o.plumeLife*(.7+Math.random()*.55),D[r]=.001,O[r]=o.plumeSize*(1.35+Math.random()*1.05),k[r]=Math.random()*Math.PI*2,A[r]=Math.random()}j.attributes.position.needsUpdate=!0,j.attributes.aLife.needsUpdate=!0,j.attributes.aSize.needsUpdate=!0,j.attributes.aRot.needsUpdate=!0,j.attributes.aSeed.needsUpdate=!0}function le(e,t=0,i=!1,c=null){if(!e)return;let l=i?.13:-.13,u=c?c.x+Math.sin(t)*.07:e.x+Math.cos(t)*l,d=c?c.z+Math.cos(t)*.07:e.z-Math.sin(t)*l,m=(a?a(u,d):e.y)+.028,h=f[p];p=(p+1)%r,h.active=!0,h.age=0,h.life=o.decalLife,h.baseScale=n===`deck`?.36:.44,h.expand=o.decalExpand,h.baseOpacity=o.decalOpacity,h.mat.map=s,h.mat.opacity=h.baseOpacity,h.mesh.position.set(u,m,d),h.mesh.rotation.set(0,t+Math.PI,0),h.mesh.scale.set(h.baseScale*(i?1:-1),1,h.baseScale),h.mesh.visible=!0,ce(u,m,d,n===`deck`?5:11,.3,o.plumeRise)}re.ground({ground:a,biome:n,plume:(e,t,n,r,i,a)=>ce(e,t,n,r,i,a*o.plumeRise)});function F(e,t=1.6){if(!e)return;t>=1.9&&re.hit(e,Math.min(1.1,(t-1.4)/2.4));let r=(a?a(e.x,e.z):e.y)+.032,i=g[te];te=(te+1)%g.length,i.age=0,i.life=n===`deck`?2.1:5.5,i.op=Math.min(.8,o.decalOpacity);let s=Math.max(.8,t*1.45),c=i.mesh.geometry.attributes.position;for(let t=0;t<c.count;t++){let n=(t%15/14-.5)*s,i=(Math.floor(t/15)/14-.5)*s;c.setXYZ(t,n,(a?a(e.x+n,e.z+i):e.y)-r+.045,i)}c.needsUpdate=!0,i.mesh.position.set(e.x,r,e.z),i.mesh.visible=!0;let l=Math.min(36,Math.max(14,Math.round(t*12)));ce(e.x,r,e.z,l,t*.55,o.plumeRise*2.1)}function ue(e){for(let t of f){if(!t.active)continue;if(t.age+=e,t.age>=t.life){t.active=!1,t.mesh.visible=!1;continue}let n=t.age/t.life,r=n<.15?1:Math.max(0,1-(n-.15)/.85);if(t.mat.opacity=t.baseOpacity*r,t.expand>.01){let e=t.baseScale*(1+n*t.expand),r=t.mesh.scale.x<0?-1:1;t.mesh.scale.set(e*r,1,e)}}for(let t of g)t.mesh.visible&&(t.age+=e,t.mat.opacity=t.op*Math.max(0,1-t.age/t.life)**1.4,t.age>=t.life&&(t.mesh.visible=!1));M.uniforms.uTime.value+=e;let t=!1,r=Math.exp(-o.plumeDrag*e);for(let a=0;a<i;a++)E[a]<=0||(T[a]+=e,T[a]>=E[a]?(E[a]=0,D[a]=-1,S[a*3+1]=-9999,t=!0):(D[a]=T[a]/E[a],w[a].multiplyScalar(r),n===`deck`?w[a].y-=3.8*e:n===`ash`&&(w[a].y+=.35*e),S[a*3]+=w[a].x*e,S[a*3+1]+=w[a].y*e,S[a*3+2]+=w[a].z*e,t=!0));t&&(j.attributes.position.needsUpdate=!0,j.attributes.aLife.needsUpdate=!0)}function de(){for(let t of f)e?.remove(t.mesh),t.mat.dispose();d.dispose(),g.forEach(t=>{e?.remove(t.mesh),t.mesh.geometry.dispose(),t.mat.dispose()}),s.dispose(),l.dispose(),e?.remove(P),j.dispose(),M.dispose()}return{biome:n,step:le,impact:F,update:ue,dispose:de}}var A=/swim|jump|death|sit|driving|roll|kneel/i,j=e=>{for(;e;e=e.parent)if(!e.visible)return!0;return!1};function M(e){let t=[];return{list:t,add(e,{ground:n=null,on:r=null,ik:i=!1}={}){let a=e.find?.(`foot_l`),o=e.find?.(`foot_r`);a&&o&&t.push(e.steps={ch:e,l:a,r:o,ground:n,on:r,ik:i,x:NaN,z:NaN,sp:0,left:!1,n:0,nl:0})},update(n){if(n>0)for(let r of t){let t=r.ch.root.position,i=Math.hypot(t.x-r.x,t.z-r.z)/n;if(r.x=t.x,r.z=t.z,!(i<14)){r.sp=0;continue}if(r.sp+=(i-r.sp)*Math.min(1,n*10),r.sp<.3||A.test(r.ch.current?.()||``)||r.ground&&t.y-r.ground(t.x,t.z)>.25||r.on&&!r.on(r.ch)||j(r.ch.root))continue;let a=r.l.matrixWorld.elements,o=r.r.matrixWorld.elements,s=r.ik?a[13]-r.ground(a[12],a[14])-o[13]+r.ground(o[12],o[14]):a[13]-o[13],c=s<0;if(Math.abs(s)<.025||c===r.left)continue;r.left=c,r.n++,c&&r.nl++;let l=c?a:o;e(r.ch,r.ch.root.rotation.y,c,{x:l[12],y:l[13],z:l[14]})}}}}function N(e,t,{who:n,ground:r,on:i=null,ik:a=!1,extra:o=null}){let s=k(t,{biome:e.biome,maxDecals:28,maxPlumes:180,ground:r}),c=M((e,t,n,r)=>{s.step(e.root.position,t,n,r),o?.(e,n,r)});for(let e of n)c.add(e,{ground:r,on:i,ik:a});let{update:l,dispose:u}=e;return e.update=e=>{l(e),c.update(e),s.update(e)},e.dispose=()=>{u(),s.dispose()},e.npc=c,c}function P(){let e,t,n,r,i=0,a=!1,o=0,s=1,c=0,l=0,u,d;function f(){e=void 0,i=o=c=l=0,a=!1}return{reset:f,get speed(){return l},update(p,m,h,g,_){let v=Math.hypot(g,_);if((e===void 0||Math.hypot(e-p.x,t-p.z)>2||m>.2)&&(f(),e=n=p.x,t=r=p.z),m<=0)return 0;let ee=Math.min(9,Math.hypot(e-p.x,t-p.z)/m);if(l+=(ee-l)*(1-Math.exp(-12*m)),e=p.x,t=p.z,!h||!a)n=e,r=t,i=o=c=0;else if(c>2){if(Math.hypot(e+g-u,t+_-d)<.9)return 2;n=e,r=t,i=o=c=0}else o>0?(o=Math.max(0,o-m),n=e,r=t):(i+=m)>.42&&(Math.hypot(e-n,t-r)<.17&&v>1.5?(s=c===0?g*(t-r)-_*(e-n)<0?-1:1:-s,++c,c>2?(u=e+g,d=t+_):o=.82):c=0,n=e,r=t,i=0);return a=h,c>2?2:o>0?s:0}}}var se={engage:[`教授，我来掩护你！`,`压制它的侧翼，我来补枪！`,`莱顿枪已充能完毕，开火！`],stagger:[`命中目标！趁现在上前处决！`,`电弧击退了它，抓住空档！`],lowHp:[`教授，你的生命值很危险！快按 [H] 饮用药水！`,`小心深海高压，先补充药水再推进！`]},ce={engage:[`Professor, I have your flank!`,`Suppress it—I am firing!`,`Leyden bolt away!`],stagger:[`Target staggered! Strike now!`,`That slowed it down—press the advantage!`],lowHp:[`Professor, your vitals are critical! Press [H] for an elixir!`,`Fall back and take an elixir!`]};function le(e,t){return e?typeof e.getHitPosition==`function`?t.copy(e.getHitPosition()):e.pos?.isVector3?t.copy(e.pos):e.position?.isVector3?t.copy(e.position):e.root?.position?t.copy(e.root.position):null:null}function F(e){return!e||e.dead?!1:typeof e.alive==`boolean`?e.alive:typeof e.hp!=`number`||e.hp>0}function ue({character:r,ground:u=null,scene:d,bubbles:h=null,audio:ee=null,ui:ne=null,offset:C=new c(-2.4,0,-1.6),walkSpeed:re=2.6,swimSpeed:E=4.6,attackRange:D=24,fireCooldown:O=2.6,boltDamage:ie=18,onCallout:ae=null,onBoltHit:oe=null}={}){let k=r.root;r.talkLead=!0;let A=k.position,j=new c,M=P(),N=new c,ue=new c,de=new c,I=null,fe=null,L=!1,R=!1,pe=new c,z=new c;async function me(e){let t=await T(`leyden`,{live:!1,level:1});t.scale.setScalar(1.12),e(t),I=x(r,d),I.holder.name=`nemo_equipment`,I.holder.visible=!1,I.setModel(1,t),I.select(1)}function he(e,t,n){if(!I)return;if(!n||!k.visible||!r.model.visible||!I.ok){I.holder.visible=!1,L=R=!1;return}let i=k.rotation.y;if(fe&&F(fe)&&le(fe,z)){let t=z.x-A.x,n=z.z-A.z,r=(Math.sin(i)*t+Math.cos(i)*n)/Math.max(.01,Math.hypot(t,n));L?pe.lerp(z,1-Math.exp(-12*e)):pe.copy(z),L=r>(L?.35:.6)}else L=!1;R&&I.fire(1),I.update(e,{yaw:i,aim:L,aimPoint:L?pe:null,swimming:X,vel:j,cam:t,fp:!1,holster:!1,hidden:!1}),R&&Z&&(I.muzzle.getWorldPosition(Z.from),U.position.lerpVectors(Z.from,Z.to,Z.k),W.position.copy(U.position)),R=!1}let B=new a(10483696,26,22,.56,.72,1.5);B.castShadow=!1;let V=new f;d?.add(B,V),B.target=V;let ge=new p(1.75,7.2,24,1,!0);ge.translate(0,-3.6,0),ge.rotateX(-Math.PI/2);let _e=new v({uniforms:{uColor:{value:new b(8321006)},uAlpha:{value:.14}},vertexShader:`
      varying vec3 vNormalV;
      varying vec3 vViewPos;
      varying float vAxial;
      void main() {
        vAxial = clamp(position.z / 7.2, 0.0, 1.0);
        vec4 mv = modelViewMatrix * vec4(position, 1.0);
        vViewPos = -mv.xyz;
        vNormalV = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * mv;
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      uniform float uAlpha;
      varying vec3 vNormalV;
      varying vec3 vViewPos;
      varying float vAxial;
      void main() {
        vec3 N = normalize(vNormalV);
        vec3 V = normalize(vViewPos);
        float edge = pow(clamp(abs(dot(N, V)), 0.0, 1.0), 2.4);
        float axial = smoothstep(0.0, 0.12, vAxial) * pow(max(0.0, 1.0 - vAxial), 1.9); // 插值会略超 1，负数开方得 NaN，会在光锥底边烧出一圈白点
        float a = edge * axial * uAlpha;
        if (a < 0.002) discard;
        gl_FragColor = vec4(uColor, a);
      }
    `,transparent:!0,blending:2,depthWrite:!1,side:2}),H=new t(ge,_e);H.frustumCulled=!1,H.renderOrder=14,d?.add(H);let U=new t(new i(.04,10,8),new m({color:new b(.9,2.2,2.8)}));U.visible=!1,d?.add(U);let W=new g(7403007,0,10,1.6);d?.add(W);let ve=new Float32Array(36),ye=new _;ye.setAttribute(`position`,new y(ve,3));let G=new s(ye,new n({color:new b(2,5.4,6.8),transparent:!0,opacity:.9,depthWrite:!1}));G.visible=!1,G.frustumCulled=!1,d?.add(G);let K=`idle`,q=0,J=0,be=.8,xe=0,Se=0,Y=k.rotation.y||0,Ce=0,X=!1,we=0,Z=null,Q=0,Te=null,Ee=!0,$=0;function De(t,n=4.2){if(!t)return;let r=(e()===`zh-CN`?`zh-CN`:`en`)==`zh-CN`?`尼摩船长`:`Captain Nemo`;ae?ae(r,t,n):ne?.subtitle?.(r,t,n)}function Oe(t){if(xe>0)return;xe=9.5;let n=(e()===`zh-CN`?se:ce)[t];n?.length&&De(n[Math.floor(Math.random()*n.length)],4)}function ke(e){if(!e||!F(e))return!1;let t=le(e,ue);if(!t)return!1;let n=new c(A.x,A.y+1.32,A.z),i=t.x-n.x,a=t.z-n.z;return i*i+a*a>1e-4&&(Y=Math.atan2(i,a),k.rotation.y=Y),be=O,J=.45,q=.42,K=`shoot`,I?R=!0:r.play(`Pistol_Shoot`,{fade:.08,once:!0,speed:1.25}),ee?.shot?.(),h?.emit?.(n,8,.15,.85),U.visible=!0,U.position.copy(n),W.position.copy(n),W.intensity=22,Z={from:n,to:t.clone(),enemy:e,dist:Math.max(1,n.distanceTo(t)),k:0},Oe(`engage`),!0}function Ae(e,t){r.current?.()!==e&&(q>0||(q=.36,r.play(e,t)))}function je(e,t=0,n={}){if(n.standby&&(Z=null,U.visible=G.visible=!1,Q=W.intensity=J=0),n.paused){G.visible=!1,Q=0,r.update(e*.15);return}let i=n.ground??u;be=Math.max(0,be-e),xe=Math.max(0,xe-e),Se=Math.max(0,Se-e),q=Math.max(0,q-e),J=Math.max(0,J-e),$=Math.max(0,$-e),!n.standby&&n.playerHp>0&&n.playerMaxHp>0&&n.playerHp/n.playerMaxHp<.32&&Se<=0&&(Se=22,Oe(`lowHp`));let a=n.targetPos||Te;if(a)N.copy(a);else if(n.playerPos){let e=n.playerYaw??0,t=Math.cos(e),r=Math.sin(e);N.set(n.playerPos.x+C.x*t+C.z*r,n.playerPos.y+C.y,n.playerPos.z-C.x*r+C.z*t)}else N.copy(A);let s=i?i(A.x,A.z):0,c=i?i(N.x,N.z):0,d=N.y-c;X?d<.45&&A.y-s<.5&&(X=!1):(d>1.25||A.y-s>1.35)&&(X=!0);let f=N.x-A.x,p=N.z-A.z,m=Math.hypot(f,p),g=!!n.holdPosition,_=!1;!g&&J<=0&&(_=K===`move`||K===`swim`?m>1.55:m>3.1);let v=M.update(A,e,_,f,p);if(v===2&&(_=!1),!g&&m>28)A.set(N.x,Math.max(c,N.y),N.z),j.set(0,0,0);else if(_){let n=Math.min(X?E:re,Math.max(1.1,m*1.15)),r=v?.24:1,i=v*.88,a=(f*r-p*i)*n/m,o=(p*r+f*i)*n/m,c=1-Math.exp(-5.5*e);if(j.x+=(a-j.x)*c,j.z+=(o-j.z)*c,X){let e=Math.max(s+.55,N.y+Math.sin(t*1.6)*.12);j.y+=((e-A.y)*2.2-j.y)*c}else j.y=0}else{let n=1-Math.exp(-7.5*e);if(j.x*=1-n,j.z*=1-n,X){let e=Math.max(s+.65,N.y+Math.sin(t*1.5)*.14);j.y+=((e-A.y)*1.8-j.y)*n}else j.y=0}if(n.playerPos&&Math.abs(n.playerPos.y-A.y)<1.8){let r=A.x-n.playerPos.x,i=A.z-n.playerPos.z,a=Math.hypot(r,i),o=1.25;if(a<2.15){let n=a>1e-4?r/a:Math.cos(t*7),s=a>1e-4?i/a:Math.sin(t*7),c=-(j.x*n+j.z*s);if(c>0){j.x+=n*c,j.z+=s*c;let e=f*s-p*n>=0?1:-1;j.x+=-s*e*c*.8,j.z+=n*e*c*.8}if(a<o){let t=Math.min(1,e*9);A.x+=n*(o-a)*t,A.z+=s*(o-a)*t}}}A.x+=j.x*e,A.z+=j.z*e;let y=i?i(A.x,A.z):0;X?A.y=Math.max(y+.18,A.y+j.y*e):A.y=y;let b=null,ne=D;if(!n.standby&&Array.isArray(n.enemies))for(let e of n.enemies){if(!F(e))continue;let t=le(e,de);if(!t)continue;let n=t.distanceTo(A);n<ne&&(ne=n,b=e)}fe=b,b&&be<=0&&ke(b);let x=M.speed,T=Y;if(J>0&&b){let e=le(b,de);e&&(T=Math.atan2(e.x-A.x,e.z-A.z))}else x>.35?T=Math.atan2(j.x,j.z):n.playerPos&&(T=Math.atan2(n.playerPos.x-A.x,n.playerPos.z-A.z));let O=((T-Y+Math.PI)%(Math.PI*2)+Math.PI*2)%(Math.PI*2)-Math.PI;Y+=O*(1-Math.exp(-7*e)),k.rotation.y=Y;let ae=X&&J<=0&&x>.75?l.clamp(-Math.atan2(j.y??0,x),-.9,.9):0;if(Ce+=(ae-Ce)*(1-Math.exp(-6*e)),r.model&&S(r,Ce,X?l.clamp(-O*.4,-.35,.35):0),J<=0&&(X?(K=`swim`,Ae(x>.75?`Swim_Fwd_Loop`:`Swim_Idle_Loop`,{fade:.28,speed:x>.75?Math.max(.85,x/3.4):.95})):_&&x>.4?(K=`move`,Ae(`Walk_Loop`,{fade:.24,speed:Math.max(.75,x/1.9)})):(K=`idle`,Ae(`Idle_Loop`,{fade:.28,speed:.95}))),X&&x>1&&(we+=e,we>.38&&(we=0,h?.emit?.(ue.set(A.x,A.y+1.1,A.z),4,.2,.7))),B.visible=H.visible=Ee&&!n.standby,Ee){let e=Math.sin(Y),t=Math.cos(Y);B.position.set(A.x+e*.22,A.y+1.48,A.z+t*.22),V.position.set(A.x+e*10,A.y+1.05,A.z+t*10),H.position.copy(B.position),H.lookAt(V.position)}if(W.intensity*=Math.exp(-e*9),Z){Z.k+=e*34/Z.dist;let t=Math.min(1,Z.k);if(U.position.lerpVectors(Z.from,Z.to,t),W.position.copy(U.position),t>=1){let e=Z;Z=null,U.visible=!1,W.position.copy(e.to),W.intensity=34,h?.emit?.(e.to,14,.38,.95),ee?.zap?.();for(let t=0;t<12;t++){let n=t/11,r=t===0||t===11?0:.22*Math.sin(n*Math.PI);ve[t*3]=l.lerp(e.from.x,e.to.x,n)+(Math.random()-.5)*r,ve[t*3+1]=l.lerp(e.from.y,e.to.y,n)+(Math.random()-.5)*r,ve[t*3+2]=l.lerp(e.from.z,e.to.z,n)+(Math.random()-.5)*r}if(ye.attributes.position.needsUpdate=!0,G.visible=!0,Q=.24,F(e.enemy)){let t=Math.min(te,Math.max(0,o())),n=t<=0?0:Math.max(1,Math.round(ie*t));n>0&&(typeof e.enemy.takeDamage==`function`?e.enemy.takeDamage(w(n),{weapon:`ally_leyden`,ally:!0,stagger:.45,point:e.to.clone()}):typeof e.enemy.hp==`number`&&(e.enemy.hp=Math.max(0,e.enemy.hp-w(n)),e.enemy.hp<=0&&!e.enemy.dead&&(e.enemy.dead=.001)),typeof e.enemy.stagger==`function`?e.enemy.stagger(.45):e.enemy.staggerT=Math.max(e.enemy.staggerT??0,.45)),oe?.(e.enemy,n,e.to.clone()),Math.random()<.35&&Oe(`stagger`)}}}Q>0&&(Q-=e,Q<=0&&(G.visible=!1)),r.update(e)}function Me(){I?.dispose(),d?.remove(B,V,H,U,W,G),ge.dispose(),_e.dispose(),U.geometry.dispose(),U.material.dispose(),ye.dispose(),G.material.dispose()}return{character:r,root:k,pos:A,lamp:B,cone:H,equip:me,present:he,get pose(){return I},get state(){return K},get swimming(){return X},setTarget(e){Te=e?e.clone():null},teleport(e,t,n=null){M.reset();let r=u?u(e,t):0;A.set(e,n==null?r:Math.max(r,n),t),j.set(0,0,0)},fireAt:ke,callout:De,isTaunting:()=>$>0,triggerTaunt(e=3){let t=Number(e);$=Math.max($,Math.min(3,Number.isFinite(t)&&t>0?t:3))},setLampEnabled(e){Ee=!!e},update:je,dispose:Me}}export{E as a,k as i,M as n,O as o,N as r,ue as t};