import * as THREE from '../lib/three.module.js';
import {mergeGeometries} from '../lib/addons/utils/BufferGeometryUtils.js';

export const FROG = {
  model:'r7n_frog', farModel:'r7n_frog_far', texture:'r7n_frog_skin.webp',
  height:1.31, sourceHeight:1.31075, followHeight:.98, seatOffset:.12, lodDistance:5.35,
  bones:{body:'Body', head:'Head', rightHand:'PalmR', leftHand:'PalmL', rightFoot:'FootR', leftFoot:'FootL'},
  clips:{idle:'Idle',walk:'Walk',jog:'Jog',sprint:'Sprint',jump:'Takeoff',land:'Land',sit:'Sit',wave:'Wave',stumble:'Stumble',receive:'Receive'},
  expressions:{normal:null,happy:'Happy',surprised:'Surprise'},
  morphs:{happy:'SmileArc',surprised:'RoundMouth'},
  stride:{walk:.67,jog:1.03,sprint:1.65}
};
const clamp=THREE.MathUtils.clamp;
function silhouette(){
  const root=new THREE.Group(),ball=new THREE.SphereGeometry(1,12,8);
  const pieces=[];
  function part(x,y,z,w,h,d,color){
    const shape=ball.clone().scale(w,h,d).translate(x,y,z),tint=new THREE.Color(color);
    const colors=new Float32Array(shape.attributes.position.count*3);
    for(let i=0;i<colors.length;i+=3)tint.toArray(colors,i);
    shape.setAttribute('color',new THREE.BufferAttribute(colors,3));pieces.push(shape);
  }
  part(0,.52,0,.37,.40,.29,0x52778b);part(0,.98,0,.47,.26,.32,0x52778b);
  part(0,.78,0,.36,.077,.30,0xca493d);
  for(const s of [-1,1]){
    part(s*.23,1.17,.22,.11,.081,.069,0xffdda1);part(s*.23,1.17,.282,.062,.019,.015,0x242337);
    part(s*.28,.13,.11,.134,.12,.17,0x455c70);
    part(s*.37,.59,.07,.09,.16,.09,0x71909c);
  }
  const mat=new THREE.MeshBasicMaterial({vertexColors:true,transparent:true});
  const mesh=new THREE.Mesh(mergeGeometries(pieces),mat);mesh.layers.enable(1);root.add(mesh);
  const hand=new THREE.Object3D();hand.position.set(-.42,.47,.16);root.add(hand);
  return {root,hand,mats:[mat]};
}
export async function loadCharacter({model,texture},catalog,readModel,assets,readTexture){
  const file=model+'.bin';
  if(!catalog?.[file])throw Error('Character asset unavailable: '+file);
  const [,map]=await Promise.all([readModel(file,catalog),readTexture(texture,false)]);
  const scene=assets[model];
  if(!scene||!map)throw Error('Character asset failed: '+model);
  map.colorSpace=THREE.SRGBColorSpace;map.anisotropy=8;
  return {scene,animations:scene.animations,map};
}
function skin({scene,animations,map}){
  const fill={value:.68},limit={value:8};
  const root=scene,mats=[],faces=[],mixer=new THREE.AnimationMixer(root);
  const clips=new Map(animations.map(clip=>[clip.name,clip])),actions=new Map();
  function actionFor(name){
    if(!clips.has(name))return null;
    if(!actions.has(name)){
      const source=clips.get(name);
      const clip=Object.values(FROG.expressions).includes(name)?THREE.AnimationUtils.makeClipAdditive(source.clone()):source;
      actions.set(name,mixer.clipAction(clip));
    }
    return actions.get(name);
  }
  root.traverse(o=>{
    if(!o.isMesh)return;
    if(o.morphTargetInfluences)faces.push(o);
    o.castShadow=true;o.receiveShadow=true;o.layers.enable(1);
    if(o.isSkinnedMesh){
      if(!o.geometry.boundingBox)o.geometry.computeBoundingBox();
      o.boundingSphere=o.geometry.boundingBox.getBoundingSphere(new THREE.Sphere());o.boundingSphere.radius*=1.65;
    }
    const mat=o.material;
    if(!mats.includes(mat)){
      mat.map=map;mat.vertexColors=true;mat.roughness=.78;mat.metalness=0;mat.side=THREE.FrontSide;
      mat.alphaHash=true;
      mat.onBeforeCompile=shader=>{
        shader.uniforms.frogFill=fill;shader.uniforms.frogLimit=limit;
        shader.fragmentShader='uniform float frogFill;\nuniform float frogLimit;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',
          'float velvet = pow(1.0 - saturate(dot(normal, normalize(vViewPosition))), 2.0);\n'+
          'outgoingLight += diffuseColor.rgb * (frogFill + 0.22 * velvet);\n'+
          'outgoingLight *= min(1.0, frogLimit / max(0.001, dot(outgoingLight, vec3(.2126,.7152,.0722))));\n#include <opaque_fragment>');
      };
      mat.needsUpdate=true;mats.push(mat);
    }
  });
  root.scale.multiplyScalar(FROG.height/(FROG.sourceHeight||FROG.height));
  return {root,hand:root.getObjectByName(FROG.bones.rightHand),mixer,actionFor,mats,faces,fill,limit};
}
// The walking scene is drawn into the composer's linear render target. Warming
// a default-framebuffer program would still compile a different shader on first draw.
export function prepareCharacter(root,graphics,camera,scene){
  if(!graphics)return Promise.resolve();
  const {renderer,composer,normalMaterial}=graphics,batch=new THREE.Group();
  root.traverse(mesh=>{
    if(!mesh.isMesh)return;
    const variants=[mesh.material];
    if(normalMaterial)variants.push(normalMaterial);
    if(mesh.castShadow){
      mesh.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,side:THREE.BackSide});
      variants.push(mesh.customDepthMaterial);
    }
    for(const material of variants){
      const instance=mesh.clone(false);instance.material=material;batch.add(instance);
    }
    if(mesh.material.map)renderer.initTexture(mesh.material.map);
  });
  const previous=renderer.getRenderTarget();
  try{
    renderer.setRenderTarget(composer.readBuffer);
    return renderer.compileAsync(batch,camera,scene);
  }finally{renderer.setRenderTarget(previous);}
}
// Leave a render opportunity between decoding, material setup and shader compilation.
const afterPaint=()=>typeof requestAnimationFrame==='function'
  ?new Promise(done=>requestAnimationFrame(()=>setTimeout(done,0))):Promise.resolve();
export function makeFrog(props,prepare=async()=>{}){
  const root=new THREE.Group();root.name='walk-avatar';
  const proxy=silhouette();root.add(proxy.root);
  prepare(proxy.root).catch(()=>{});
  const forms=new Map(),requests=new Map(),retryAfter=new Map();
  let current=proxy,track='',expression='',opacity=1,mood='normal',moodTime=0,event='',eventTime=0,air=false;
  let seated=false,poseTime=0,clock=0,phase=0,swapTime=-Infinity;
  function load(model=FROG.model){
    if(forms.has(model)||requests.has(model)||performance.now()<(retryAfter.get(model)||0))return;
    requests.set(model,props.playerAssets({model,texture:FROG.texture}).then(async a=>{
      await afterPaint();const f=skin(a);f.root.userData.playerModel=model;
      await afterPaint();await prepare(f.root);
      f.root.visible=false;root.add(f.root);forms.set(model,f);
    }).catch(e=>{retryAfter.set(model,performance.now()+3000);console.warn('Walk character',e.message);}).finally(()=>requests.delete(model)));
  }
  function fade(value){
    opacity=value;root.visible=value>.006;
    for(const m of current.mats){m.opacity=value;if(current===proxy){m.transparent=true;m.depthWrite=value>.98;}}
  }
  function choose(far){
    const model=far?FROG.farModel:FROG.model;load(model);
    const form=forms.get(model)||forms.get(FROG.model)||forms.get(FROG.farModel)||proxy;
    if(form!==current){current.root.visible=false;current=form;current.root.visible=true;swapTime=performance.now();track=expression='';fade(opacity);}
  }
  function react(name){
    if(name==='happy'||name==='surprised'){mood=name;moodTime=name==='happy'?2.2:1.1;return;}
    if(name==='stumble'||name==='wave'){event=name;eventTime=name==='wave'?1:.8;}
  }
  function update(ds,v,dt,{grounded=true,sit=false,receive=false,far=false,light=.09,night=false}={}){
    choose(far);clock+=dt;moodTime-=dt;eventTime-=dt;
    if(moodTime<=0)mood='normal';
    if(!grounded && !air){event='jump';eventTime=.4;}
    if(grounded && air){event='land';eventTime=.4;}
    air=!grounded;
    if(sit!==seated){poseTime=0;seated=sit;}poseTime+=dt;
    const gait=v<2.15?'walk':v<4?'jog':'sprint';
    if(grounded && !sit)phase+=ds/FROG.stride[gait];
    const state=sit?'sit':receive?'receive':air?'jump':eventTime>0?event:v>.06?gait:'idle';
    if(current===proxy){
      proxy.root.position.y=sit?-.11:.024*Math.sin(phase*2*Math.PI)**2;
      proxy.root.rotation.z=sit?0:.035*Math.sin(phase*2*Math.PI);
    }else{
      current.fill.value=night?.16+light*.45:.60+light*.9;
      current.limit.value=night?.29:8;
      const {actionFor,mixer}=current,action=actionFor(FROG.clips[state]);
      if(action){
        if(track!==state){
          const prev=actionFor(FROG.clips[track]);action.reset().play();action.paused=true;
          if(prev)action.crossFadeFrom(prev,.09,false);
          track=state;
        }
        const dur=action.getClip().duration;
        action.time=state===gait?(phase%1)*dur:state==='idle'?clock%dur:state==='sit'?Math.min(dur,poseTime):state==='receive'?dur:
          state==='jump'?Math.min(dur,Math.max(0,dur-eventTime)):clamp(dur-eventTime,0,dur);
      }
      if(expression!==mood){
        actionFor(FROG.expressions[expression])?.stop();
        const a=actionFor(FROG.expressions[mood]);
        if(a){a.reset().play();a.paused=true;a.time=a.getClip().duration;}
        expression=mood;
      }
      mixer.update(dt);
      for(const mesh of current.faces){
        for(const [key,name] of Object.entries(FROG.morphs)){
          const index=mesh.morphTargetDictionary[name];
          if(index!==undefined)mesh.morphTargetInfluences[index]=THREE.MathUtils.damp(mesh.morphTargetInfluences[index],key===mood?1:0,16,dt);
        }
      }
    }
    return phase;
  }
  return {root,load,update,fade,react,get hand(){return current.hand;},get ready(){return forms.has(FROG.model);},get settling(){return performance.now()-swapTime<85;},get state(){return track;},get expression(){return mood;},get phase(){return phase;}};
}
