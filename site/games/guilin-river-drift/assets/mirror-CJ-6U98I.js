import{Qn as e,Ua as t}from"./three.core-BhOzgK3d.js";function n(n){let r={value:new e},i={value:new e},a={value:!1},o={value:new t},s=n.width,c=n.height,l=1;function u(){o.value.set(s,c),n.setSize(s+2*Math.round(s*(l-1)/2),c+2*Math.round(c*(l-1)/2))}return{get border(){return l},get stretchX(){return n.width/s},get stretchY(){return n.height/c},attach(e){let t=e.material;Object.assign(t.uniforms,{heldMirror:a,captureToView:r,viewToCapture:i,studySampleSize:o});let n=`float reflectedDistance(`,s=`vec2 distortion=(projectMirrorRay(worldPosition.xyz,bentRay,reach)-projectMirrorRay(worldPosition.xyz,flatRay,reach))*angularGain;`,c=`vec2 reflectionUV=mirrorCoord.xy/mirrorCoord.w+distortion;`;if(![n,s,c].every(e=>t.fragmentShader.includes(e)))throw Error(`Missing water projection in opening study`);if(t.fragmentShader=t.fragmentShader.replace(n,`
    uniform bool heldMirror;
    uniform vec2 studySampleSize;
    uniform mat4 captureToView,viewToCapture;
    vec2 transformMirrorUV(mat4 transform,vec2 uv){
     // A reflected camera's horizontal axis is reversed with respect to the
     // real camera. Both cameras use the same vertical and perspective axes.
     vec4 p=transform*vec4((2.*uv-1.)*vec2(-1.,1.),0.,1.);
     return .5+.5*vec2(-1.,1.)*p.xy/p.w;
    }
    vec2 sampleHeldMirror(vec2 uv){return heldMirror?transformMirrorUV(viewToCapture,uv):uv;}
    float reflectedDistance(`).replace(s,`
    vec2 bentUV=projectMirrorRay(worldPosition.xyz,bentRay,reach);
    vec2 flatRayUV=projectMirrorRay(worldPosition.xyz,flatRay,reach);
    if(heldMirror){
     flatUV=transformMirrorUV(captureToView,flatUV);
     bentUV=transformMirrorUV(captureToView,bentUV);
     flatRayUV=transformMirrorUV(captureToView,flatRayUV);
    }
    vec2 distortion=(bentUV-flatRayUV)*angularGain;`).replace(c,`vec2 reflectionUV=flatUV+distortion;`).replace(`vec2(textureSize(mirrorSampler,0))`,`studySampleSize`).replace(/clamp\(reflectionUV[^;\n]+?vec2\(\.998\)\)/g,`sampleHeldMirror($&)`),t.fragmentShader.split(`sampleHeldMirror(clamp(`).length!==5)throw Error(`Unexpected mirror filter taps`);t.needsUpdate=!0},updateOptics(e,t){a.value=l>1,a.value&&(r.value.copy(t).invert().premultiply(e.matrixWorldInverse).premultiply(e.projectionMatrix),i.value.copy(r.value).invert())},setSize(e,t){s=e,c=t,u()},hold(e){let t=e?1.42:1;t!==l&&(l=t,u())}}}export{n as openingMirrorSize};