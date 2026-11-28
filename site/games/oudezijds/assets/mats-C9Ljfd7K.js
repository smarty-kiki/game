import{Ot as e,X as t,Z as n,h as r,ut as i}from"./batch-DzHM0L1Z.js";import{a,c as o,d as s,i as c,n as l,o as u,s as d,u as f}from"./tex-zmt4Okb1.js";var p={},m=(e,t)=>p[e]??=t(),h=e=>new n(e),g={uWet:{value:0},uRain:{value:0},uTime:{value:0},uWind:{value:1}},_=`
vec2 rainRipples(vec2 p, float t) {
  vec2 g = vec2(0.0);
  for (int k = 0; k < 3; k++) {
    vec2 q = p * 2.6 + float(k) * vec2(0.37, 0.71);
    vec2 cell = floor(q), f = fract(q) - 0.5;
    float h = fract(sin(dot(cell + float(k) * 17.0, vec2(127.1, 311.7))) * 43758.5453);
    vec2 d = f - (vec2(fract(h * 13.7), fract(h * 71.3)) - 0.5) * 0.4;
    float life = fract(t * (0.8 + 0.4 * h) + h * 7.0), r = length(d), R = life * 0.45;
    float ring = sin((r - R) * 48.0) * smoothstep(0.07, 0.0, abs(r - R)) * (1.0 - life) * (1.0 - life);
    g += d / max(r, 1e-3) * ring;
  }
  return g;
}`,v;function y(){if(v)return v;let e=o(256,901,3,6),t=o(256,902,8,5),n=o(256,903,24,4),a=d(256),s=a.getContext(`2d`),c=s.createImageData(256,256);for(let r=0;r<65536;r++)c.data[r*4]=e[r]*255,c.data[r*4+1]=t[r]*255,c.data[r*4+2]=n[r]*255,c.data[r*4+3]=255;return s.putImageData(c,0,0),v=new r(a),v.wrapS=v.wrapT=i,v}function b(e,t=`wall`,n=1){return e.onBeforeCompile=e=>{e.uniforms.uMacro={value:y()},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vWPos;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`);let r=n.toFixed(2),i={ground:`vec2 gp = vWPos.xz;
        vec3 m1 = texture2D(uMacro, gp * 0.031).rgb, m2 = texture2D(uMacro, gp * 0.13 + 0.37).rgb;
        float g = m1.r * 0.6 + m2.g * 0.4;
        diffuseColor.rgb *= mix(1.0 - 0.3 * ${r}, 1.0 + 0.16 * ${r}, smoothstep(0.32, 0.68, g));
        float stain = smoothstep(0.6, 0.72, m2.b * 0.55 + m1.g * 0.45);
        diffuseColor.rgb *= 1.0 - stain * 0.34 * ${r};
        float sand = smoothstep(0.62, 0.8, m2.r * 0.5 + texture2D(uMacro, gp * 0.9).b * 0.5);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.43, 0.38, 0.3), sand * 0.3 * ${r});
        grimeRough = mix(0.8, 1.06, g) - stain * 0.25;
        // shallow puddles in the low spots after rain: dark, mirror-smooth, flat
        float pm = texture2D(uMacro, gp * 0.047 + 0.61).g * 0.65 + texture2D(uMacro, gp * 0.19 + 0.13).r * 0.35;
        // rain (uWet): everything darkens and turns glossy, the low spots fill and join into bigger puddles
        float w = uWet;
        grimePuddle = smoothstep(0.615 - 0.07 * w, 0.66 - 0.055 * w, pm);
        float damp = max(smoothstep(0.54, 0.64, pm), w * (0.75 + 0.25 * m2.g));
        diffuseColor.rgb *= 1.0 - damp * 0.3 - w * 0.12; diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 0.4, grimePuddle);
        grimeRough = mix(grimeRough * (1.0 - damp * mix(0.3, 0.76, w)), 0.06, grimePuddle);`,wall:`vec2 gp = vec2(vWPos.x + vWPos.z, vWPos.y);
        vec3 m1 = texture2D(uMacro, gp * 0.05).rgb, m2 = texture2D(uMacro, gp * vec2(0.9, 0.05) + 0.2).rgb;
        float g = m1.r * 0.6 + m1.g * 0.4;
        diffuseColor.rgb *= mix(1.0 - 0.26 * ${r}, 1.0 + 0.1 * ${r}, smoothstep(0.3, 0.7, g));
        diffuseColor.rgb *= 1.0 - smoothstep(0.52, 0.75, m2.b) * 0.2 * ${r};                         // rain streaks
        float soot = 1.0 - smoothstep(0.0, 1.1 + m1.b * 1.6, vWPos.y);
        diffuseColor.rgb *= 1.0 - soot * 0.42 * ${r};
        diffuseColor.rgb *= 1.0 - uWet * (0.14 + 0.16 * smoothstep(0.45, 0.75, m2.b));   // rain soaks the streaks first
        grimeRough = 1.0 - uWet * 0.45;`,quay:`vec2 gp = vec2(vWPos.x + vWPos.z, vWPos.y);
        vec3 m1 = texture2D(uMacro, gp * 0.06).rgb, m2 = texture2D(uMacro, gp * vec2(0.8, 0.07) + 0.2).rgb;
        diffuseColor.rgb *= mix(0.62, 1.1, smoothstep(0.3, 0.7, m1.r * 0.6 + m1.g * 0.4));
        diffuseColor.rgb *= 1.0 - smoothstep(0.5, 0.72, m2.b) * 0.35;
        float moss = smoothstep(0.45, 0.7, m1.b + (0.15 - abs(vWPos.y + 0.25)) * 0.9);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.2, 0.26, 0.1), moss * 0.6);
        float wet = 1.0 - smoothstep(-1.55, -0.75 + m1.g * 0.5, vWPos.y);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.075, 0.09, 0.06), wet * 0.85);
        diffuseColor.rgb *= 1.0 - uWet * 0.2;
        grimeRough = (1.0 - wet * 0.55) * (1.0 - uWet * 0.4);`,stone:`vec2 gp = vWPos.xz + vWPos.y;
        vec3 m1 = texture2D(uMacro, gp * 0.07).rgb, m2 = texture2D(uMacro, gp * 0.31 + 0.5).rgb;
        diffuseColor.rgb *= mix(0.68, 1.08, smoothstep(0.3, 0.7, m1.r * 0.5 + m2.g * 0.5));
        float moss = smoothstep(0.56, 0.74, m1.b * 0.6 + m2.r * 0.4);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.3, 0.36, 0.14), moss * 0.55 * ${r});
        diffuseColor.rgb *= 1.0 - uWet * 0.28;
        grimeRough = 1.0 - uWet * 0.55;`}[t];e.uniforms.uWetIn=g.uWet,e.uniforms.uRain=g.uRain,e.uniforms.uTime=g.uTime,e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vWPos;
uniform sampler2D uMacro;
uniform float uWetIn, uRain, uTime;
#define specAAMask (1.0 - grimePuddle)
`+_).replace(`#include <map_fragment>`,`#include <map_fragment>\nfloat grimeRough = 1.0; float grimePuddle = 0.0;
        float grimeOut = 1.0 - step(-2.35, vWPos.x) * step(vWPos.x, 2.35) * step(-16.0, vWPos.z) * step(vWPos.z, -0.12);
        float uWet = uWetIn * grimeOut;
        { ${i} }`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
        normal = normalize(mix(normal, nonPerturbedNormal, grimePuddle));
        if (grimePuddle * uRain * grimeOut > 0.01) { // raindrops ringing the puddles
          vec2 rg = rainRipples(vWPos.xz, uTime) * 0.45 * uRain * grimePuddle;
          normal = normalize(normal - (viewMatrix * vec4(rg.x, 0.0, rg.y, 0.0)).xyz);
        }`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = clamp(roughnessFactor * grimeRough, 0.05, 1.0);`)},e.customProgramCacheKey=()=>`grimy-`+t+n,e}function x(e,t,n={}){return m(e,()=>{let e=l(t),{grime:r=`wall`,...i}=n;return b(h({map:e.map,normalMap:e.normalMap,roughness:.92,...i}),r)})}var S={get brickHero(){return x(`bHero`,{base:[116,80,68],vary:.17,mortar:[146,136,124],seed:2})},get brickRed(){return x(`bRed`,{base:[132,70,56],vary:.15,mortar:[170,150,135],seed:3})},get brickBrown(){return x(`bBrown`,{base:[112,88,76],vary:.15,mortar:[150,144,134],seed:4})},get brickGrey(){return x(`bGrey`,{base:[118,104,96],vary:.18,mortar:[158,152,142],seed:5})},get brickDark(){return x(`bDark`,{base:[96,64,54],vary:.16,mortar:[120,110,100],seed:6})},get brickOrange(){return x(`bOrange`,{base:[172,98,62],vary:.2,mortar:[180,168,150],seed:7})},get brickPurple(){return x(`bPurple`,{base:[112,72,66],vary:.16,mortar:[140,130,122],seed:8})},get brickBlack(){return x(`bBlack`,{base:[30,30,32],painted:!0,mortar:[20,20,22],seed:9},{roughness:.55})},get brickWhite(){return x(`bWhite`,{base:[200,195,183],painted:!0,mortar:[205,200,190],seed:10},{roughness:.7})},get brickQuay(){return x(`bQuay`,{base:[112,98,86],vary:.3,mortar:[96,90,80],seed:11,dark:.3},{roughness:.95,grime:`quay`})},get brickSoldier(){return m(`bSoldier`,()=>{let e=l({base:[126,62,46],vary:.2,mortar:[150,138,124],seed:12,courses:8,perRow:28,metres:2,n:512});return h({map:e.map,normalMap:e.normalMap,roughness:.92})})},get klinker(){return m(`klinker`,()=>{let e=a({seed:5,herringbone:!0});return b(h({map:e.map,normalMap:e.normalMap,roughness:.86}),`ground`)})},get klinkerWalk(){return m(`klinkerWalk`,()=>{let e=a({seed:6,palette:[[116,88,78],[108,84,76],[122,94,84],[102,84,80],[112,90,84],[120,86,74]]});return b(h({map:e.map,normalMap:e.normalMap,roughness:.88}),`ground`)})},get granite(){return m(`granite`,()=>{let e=c({});return h({map:e.map,normalMap:e.normalMap,roughness:.8})})},get basalt(){return m(`basalt`,()=>{let e=c({base:[52,54,58],seed:27});return b(h({map:e.map,normalMap:e.normalMap,roughness:.7}),`stone`,.4)})},get wetWall(){return m(`wetWall`,()=>h({color:1843736,roughness:.35}))},get copingStone(){return m(`coping`,()=>{let e=f({base:[176,170,158],seed:44,amount:.14,streaks:.35,rough:.8});return b(h({map:e.map,normalMap:e.normalMap,roughness:.85}),`stone`)})},get bluestone(){return m(`bluestone`,()=>{let e=c({base:[86,88,92],seed:23});return h({map:e.map,normalMap:e.normalMap,roughness:.75})})},get sandstone(){return m(`sandstone`,()=>{let e=f({base:[196,184,160],seed:41,amount:.12,streaks:.25});return h({map:e.map,normalMap:e.normalMap,roughness:.9})})},get plasterWhite(){return m(`plW`,()=>{let e=f({base:[224,222,215],seed:9,streaks:.05});return b(h({map:e.map,normalMap:e.normalMap,roughness:.72}),`wall`,.32)})},get plasterCream(){return m(`plC`,()=>{let e=f({base:[226,216,192],seed:10,streaks:.07});return b(h({map:e.map,normalMap:e.normalMap,roughness:.75}),`wall`,.35)})},get plasterGrey(){return m(`plG`,()=>{let e=f({base:[150,150,148],seed:12,streaks:.3,amount:.12});return h({map:e.map,normalMap:e.normalMap,roughness:.85})})},get plasterDark(){return m(`plD`,()=>{let e=f({base:[44,46,50],seed:13,amount:.12});return h({map:e.map,normalMap:e.normalMap,roughness:.6})})},get paintCream(){return m(`pCream`,()=>h({color:14867917,roughness:.45}))},get paintWhite(){return m(`pWhite`,()=>h({color:15000024,roughness:.45}))},get paintBlack(){return m(`pBlack`,()=>h({color:724495,roughness:.22,metalness:.1}))},get paintDoorGreen(){return m(`pDG`,()=>h({color:1319455,roughness:.16,metalness:.2}))},get paintGreen(){return m(`pGreen`,()=>h({color:1191967,roughness:.3}))},get paintRed(){return m(`pRed`,()=>h({color:8131858,roughness:.35}))},get paintOxide(){return m(`pOx`,()=>h({color:9058856,roughness:.6}))},get iron(){return m(`iron`,()=>h({color:1052946,roughness:.5,metalness:.6}))},get brass(){return m(`brass`,()=>h({color:11045436,roughness:.32,metalness:1}))},get steel(){return m(`steel`,()=>h({color:11843772,roughness:.35,metalness:1}))},get lattice(){return m(`lattice`,()=>{let t=u();return h({map:t.map,normalMap:t.normalMap,normalScale:new e(2,2),roughness:.35,metalness:.5})})},get roofOrange(){return m(`rO`,()=>{let e=s({});return h({map:e.map,normalMap:e.normalMap,roughness:.85})})},get roofDark(){return m(`rD`,()=>{let e=s({base:[58,58,64],seed:33});return h({map:e.map,normalMap:e.normalMap,roughness:.8})})},get lead(){return m(`lead`,()=>h({color:6055016,roughness:.6,metalness:.4}))},get glass(){return m(`glass`,()=>new t({color:1844264,roughness:.03,metalness:0,ior:2.1,transparent:!0,opacity:.72,envMapIntensity:2.2,depthWrite:!1}))},get interior(){return m(`interior`,()=>h({color:789775,roughness:1}))},get interiorWarm(){return m(`interiorWarm`,()=>h({color:2365968,roughness:1,emissive:16757348,emissiveIntensity:.55}))},get curtain(){return m(`curtain`,()=>h({color:15328472,roughness:.95,side:2}))},get curtainOchre(){return m(`curtainO`,()=>h({color:12093742,roughness:.95,side:2}))},get dirt(){return m(`dirt`,()=>{let e=f({base:[104,88,66],seed:61,amount:.3,rough:2.2,metres:1.5});return b(h({map:e.map,normalMap:e.normalMap,roughness:1}),`ground`,.6)})},get wood(){return m(`wood`,()=>h({color:4861984,roughness:.45}))},get woodDark(){return m(`woodD`,()=>h({color:2890770,roughness:.5}))}};export{b as i,_ as n,g as r,S as t};