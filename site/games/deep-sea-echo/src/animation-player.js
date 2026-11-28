import * as T from 'three';
// One adapter for both the game and the inspection room. Faded actions MUST regain
// their full weight when re-entered; otherwise repeated states reveal the bind pose.
export class AnimationPlayer {
 constructor(root,clips){this.mixer=new T.AnimationMixer(root);this.actions=Object.fromEntries(clips.map(c=>[c.name,this.mixer.clipAction(c)]));this.active=null;}
 play(name,fade=.15,loop=false){
  const next=this.actions[name];if(!next)throw Error('Missing animation: '+name);
  const old=this.active;const locomotion=['walk','run'];const phase=old&&locomotion.includes(old.getClip().name)&&locomotion.includes(name)?old.time/old.getClip().duration:null;
  next.stopFading().stopWarping().reset();next.enabled=true;next.paused=false;
  next.setEffectiveWeight(1).setEffectiveTimeScale(1).setLoop(loop?T.LoopRepeat:T.LoopOnce,loop?Infinity:1);
  next.clampWhenFinished=!loop;next.play();if(phase!==null)next.time=(phase%1)*next.getClip().duration;
  if(old&&old!==next&&fade>0)next.crossFadeFrom(old,fade,false);
  else if(old&&old!==next)old.stop();
  this.active=next;
 }
 locomotionSpeed(metersPerSecond){const name=this.active?.getClip().name;if(name==='walk'||name==='run')this.active.setEffectiveTimeScale(T.MathUtils.clamp(metersPerSecond/(name==='walk'?1.37:3.71),.65,1.35));}
 update(dt){this.mixer.update(dt);}
}
