import {Leaderboards,enterToy} from './leaderboard.js?v=14';
import {canEvade,isPerfectWindow} from './combat-rules.js?v=13';
import {Prologue} from './prologue.js?v=13';import {Audio} from './audio.js?v=13';import {PhaseShift} from './phase-shift.js?v=13';
import {DuelEffects} from './duel-effects.js?v=13';
import {WeaponCarry} from './weapon-carry.js?v=13';
import {ATTACKS,attacksFor,DIFFICULTIES,choosePattern,isAttack,curveValue} from './combat-moves.js?v=13';
import {ROLL_MOTION} from './roll-motion.js?v=13';
import {applyCharacterNPR} from './character-npr.js?v=13';
import * as T from 'three';
import {AnimationPlayer} from './animation-player.js?v=13';
import {weaponContact} from './weapon-hit.js?v=13';
import {SecondaryMotion} from './secondary-motion.js?v=13';
import {CombatCamera} from './combat-camera.js?v=13';
import {ImpactFX} from './impact.js?v=13';
import {FilmRenderer} from './film-renderer.js?v=13';
import {cyberSanctum} from './environment.js?v=13';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {CharacterStateMachine,STATES} from './animation-state.js?v=13';
import {Finale} from './finale.js?v=13';import {Hud} from './hud.js?v=13';import {COPY} from './copy.js?v=13';import {sunlitAt} from './environment.js?v=13';
const $=s=>document.querySelector(s),canvas=$('#view');
const renderer=new T.WebGLRenderer({canvas,antialias:false,powerPreference:'high-performance'});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.shadowMap.enabled=true;
const scene=new T.Scene();scene.background=new T.Color(0x02080c);scene.fog=new T.FogExp2(0x041018,.012);const camera=new T.PerspectiveCamera(45,1,.1,100);camera.layers.enable(2);


const floor=new T.Mesh(new T.PlaneGeometry(44,62),new T.MeshStandardMaterial({color:0x7e8992}));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;scene.add(floor);
const film=new FilmRenderer(renderer,scene,camera),updateEnvironment=cyberSanctum(scene,renderer,floor,film);
const combatCamera=new CombatCamera(camera),impact=new ImpactFX(scene),hud=new Hud(),finale=new Finale({scene,camera,film,impact});let hurtFlash=0,pulse=0,flash=0,grey=0;
let rankings;
const chars=[],keys=new Set();let player,boss,mode='loading',selected=0,difficulty='normal',time=0,toastT=0,slow=0,ending=0,playTime=0,locked=true,mouseAttack=false,mouseGuard=false,spaceHeld=0,prologue;
const audio=new Audio(),shift=new PhaseShift({camera,film,impact});let dissolveCue=false,auraT=0,hoverEl=null;
rankings=new Leaderboards();
const profiles=[{id:'deepseek',name:'DeepSeek',title:'潮汐守望者',color:0x69dcff,skill:'鲸歌 · 破潮',damage:85,reach:2.6},{id:'claude',name:'Claude',title:'日轮审判者',color:0xffc47a,skill:'日冕 · 裁决',damage:80,reach:8}];
function setMode(value){rankings?.setMode(value);mode=value;document.body.dataset.mode=value;}
function toast(t){hud.hint(t);}
function fighter(g,p){const root=g.scene;scene.add(root);root.traverse(o=>{if(o.isMesh){o.castShadow=true;o.receiveShadow=true;}});const look=applyCharacterNPR(root,p.color);const secondary=new SecondaryMotion(root);let weapon;root.traverse(o=>{if(o.name.includes('TideSpear')||o.name.includes('SunflowerStaff'))weapon=o;});weapon?.traverse(o=>{if(o.material?.emissive&&/_light$/.test(o.material.name))o.material.emissiveIntensity*=2.6;});const carry=new WeaponCarry(root,weapon);const healGlow=new T.Mesh(new T.SphereGeometry(.085,20,12),new T.MeshBasicMaterial({color:0x8fffc2,transparent:true,opacity:.78}));const hand=root.getObjectByName('handL')||root.getObjectByName('hand.L');(hand||root).add(healGlow);healGlow.position.set(0,.08,0);healGlow.visible=false;const mixer=new AnimationPlayer(root,g.animations);const fsm=new CharacterStateMachine(mixer);return {look,carry,velocity:new T.Vector3(),rate:1,root,mixer,healGlow,fsm,secondary,weapon,p,hp:1000,max:1000,energy:100,cd:0,dodgeCd:0,heal:3,move:null,ai:2,phase:1,poise:0};}
const vfx=new DuelEffects(scene,damage,impact);vfx.sound=(what,c)=>audio[what](c.p.id);
Promise.all([updateEnvironment.ready,Promise.all(profiles.map(p=>new GLTFLoader().loadAsync(`./assets/models/${p.id}-animated.glb?v=13`).then(g=>fighter(g,p))))]).then(([,all])=>{
 chars.push(...all);prologue=new Prologue(scene,camera,chars,(p,c,h)=>impact.burst(p,c,h),film);stage();setMode('title');$('#begin').disabled=false;$('#begin').textContent=COPY.title.begin;$('#difficultyHint').textContent=COPY.difficulty.normal.hint;
}).catch(e=>{$('#begin').textContent=COPY.title.failed;toast(e.message);console.error(e);});
function stage(){chars.forEach((c,i)=>{c.fsm.reset();c.move=null;c.velocity.set(0,0,0);c.root.position.set(i?1.1:-1.1,0,0);c.root.rotation.y=i?-.25:.25;c.healPending=false;});}
function selectRole(i){selected=i;chars.forEach((c,k)=>c.root.visible=k===i);document.querySelectorAll('[data-role]').forEach(b=>b.classList.toggle('chosen',+b.dataset.role===i));$('#roleName').textContent=profiles[i].title;document.documentElement.style.setProperty('--me',i?'#f2c078':'#8fdcf2');$('#roleLine').textContent=COPY.roles[i].line;$('#roleStyle').textContent=COPY.roles[i].style;}
function showSelection(){finale.reset();hud.clear();updateEnvironment.setMood(null);vfx.clear();stage();$('#titleScreen').classList.add('hidden');$('#pauseMenu').classList.add('hidden');$('#result').classList.add('hidden');$('#menu').classList.remove('hidden');$('#lockMark').classList.add('hidden');setMode('select');keys.clear();mouseAttack=mouseGuard=false;selectRole(selected);document.exitPointerLock?.();}
function beginPrologue(){enterToy();finale.reset();hud.clear();updateEnvironment.setMood(null);chars.forEach(c=>c.root.visible=true);setMode('cinematic');$('#titleScreen').classList.add('hidden');$('#menu').classList.add('hidden');audio.start();prologue.begin(showSelection);}
$('#begin').onclick=beginPrologue;$('#replay').onclick=beginPrologue;$('#skip').onclick=()=>prologue.end();
for(const b of document.querySelectorAll('[data-role]'))b.onclick=()=>selectRole(+b.dataset.role);
for(const b of document.querySelectorAll('[data-difficulty]'))b.onclick=()=>{difficulty=b.dataset.difficulty;document.querySelectorAll('[data-difficulty]').forEach(x=>x.classList.toggle('chosen',x===b));$('#difficultyHint').textContent=COPY.difficulty[difficulty].hint;};
function start(){if(chars.length<2)return;enterToy();rankings.begin(profiles[selected].id,difficulty);vfx.clear();finale.reset();hud.clear();updateEnvironment.setMood(null);for(const c of chars){c.root.visible=true;c.fsm.reset();Object.assign(c,{hp:1000,max:1000,energy:100,cd:0,dodgeCd:0,heal:3,move:null,ai:.7,phase:1,poise:0,healPending:false,rollDirection:new T.Vector3(),lastWeapon:null,plan:[],lastPattern:null,counter:0,perfect:false,evadeCd:0});c.velocity.set(0,0,0);}
 player=chars[selected];boss=chars[1-selected];player.root.position.set(0,0,3.3);boss.root.position.set(0,0,-3.3);player.root.rotation.y=Math.PI;boss.root.rotation.y=0;boss.hp=boss.max=DIFFICULTIES[difficulty].hp;locked=true;combatCamera.ready=false;playTime=0;slow=0;ending=0;setMode('playing');keys.clear();mouseAttack=mouseGuard=false;$('#menu').classList.add('hidden');$('#result').classList.add('hidden');$('#pauseMenu').classList.add('hidden');hud.start(player,boss);combatCamera.hold=0;combatCamera.intro();boss.ai=2.3;hud.banner(boss.p.name,boss.p.title,2.8);$('#lockMark').classList.remove('hidden');audio.start();audio.gong();}
$('#start').onclick=start;$('#restart').onclick=start;$('#returnSelect').onclick=showSelection;$('#chooseAgain').onclick=showSelection;
function pause(){if(mode==='playing'){setMode('paused');$('#pauseMenu').classList.remove('hidden');keys.clear();mouseAttack=mouseGuard=false;document.exitPointerLock?.();}else if(mode==='paused'){setMode('playing');$('#pauseMenu').classList.add('hidden');}}
$('#pause').onclick=pause;$('#resume').onclick=pause;$('#sound').onclick=()=>{audio.setEnabled(!audio.enabled);$('#sound').textContent=audio.enabled?COPY.title.soundOn:COPY.title.soundOff;};
function face(c,target,dt=1){const d=target.root.position.clone().sub(c.root.position),yaw=Math.atan2(d.x,d.z),diff=Math.atan2(Math.sin(yaw-c.root.rotation.y),Math.cos(yaw-c.root.rotation.y));c.root.rotation.y+=diff*Math.min(1,dt*18);}
function actionable(c){return ['idle','walk','run','stop','guard'].includes(c.fsm.state);}
function action(c,type='attack',forced=false){if(mode!=='playing')return false;const id=c.p.id,defs=attacksFor(id);
 if(c===player&&type==='attack'&&c.fsm.state==='jump')type='airattack';
 if(!forced&&type==='attack'&&c.move?.family==='attack'){if(c.move.index<2)c.move.queued=true;return true;}
 if(!forced&&!actionable(c)&&!(type==='airattack'&&c.fsm.state==='jump'))return false;
 const index=['attack','attack2','attack3'].indexOf(type),def=defs[Math.max(index,0)],family=index>=0?'attack':'special',cost=index>=0?def.cost:type==='airattack'?12:30;
 if(c===player&&(c.energy<cost||(type==='cast'&&c.cd>0)))return false;
 if(c===player)c.energy-=cost;if(type==='cast')c.cd=4;
 c.fsm.enter(type,.09);if(family==='special')audio.cast(id);c.velocity.multiplyScalar(.2);const target=c===player?boss:player;face(c,target);const aim=target.root.position.clone().sub(c.root.position).normalize();
 const specialLive={cast:[.65,.94],rush:[.28,.61],burst:[.6,.99],airattack:[.4,.75]};
 c.move={type,index,family,t:0,aim,pos:target.root.position.clone(),live:family==='attack'?def.live:specialLive[type],duration:STATES[type].duration,damage:family==='attack'?def.damage:1.6,queued:false,hit:false,fired:false};c.lastWeapon=null;
 if(c===boss)$('#tell').textContent=family==='attack'?def.label:({cast:c.p.skill,rush:id==='deepseek'?'逐浪追击':'贯日射线',burst:id==='deepseek'?'鲸落震荡':'日冕绽放',airattack:id==='deepseek'?'凌空断潮':'坠日'}[type]);
 return true;
}
function dodge(c,dir){if(!canEvade(c))return false;
 c.move=null;c.healPending=false;c.energy-=18;c.dodgeCd=.32;c.perfect=false;c.fsm.enter('dodge',.045);c.velocity.set(0,0,0);c.rollDirection.copy(dir).normalize();c.root.rotation.y=Math.atan2(dir.x,dir.z);vfx.ghost(c);audio.dodge();return true;}
function perfect(c){if(c!==player||!isPerfectWindow(c))return;c.perfect=true;c.counter=3;c.energy=Math.min(100,c.energy+14);slow=.32;vfx.ghost(c);vfx.ring(c.root.position,0xd7f6ff,.9,.6);toast(COPY.perfect);pulse=1;grey=.75;audio.perfect();}
function damage(target,n,attacker=target===player?boss:player){if(mode!=='playing'||target.hp<=0)return;if(target.fsm.invulnerable){perfect(target);return;}
 if(target===player)n*=DIFFICULTIES[difficulty].damage;if(attacker?.counter>0){n*=1.35;attacker.counter=0;}
 let blocked=false;if(target.fsm.state==='guard'&&target.energy>=12){const to=attacker.root.position.clone().sub(target.root.position).normalize(),forward=new T.Vector3(Math.sin(target.root.rotation.y),0,Math.cos(target.root.rotation.y));if(to.dot(forward)>.05){n*=.22;target.energy-=12;blocked=true;vfx.ring(target.root.position,target.p.color,.5,.22);}}
 n=Math.round(n);target.hp=Math.max(0,target.hp-n);const fatal=!target.hp,heavy=n>110||fatal,dir=target.root.position.clone().sub(attacker.root.position).setY(0).normalize();combatCamera.impact(heavy,target===player,dir);impact.burst(target.root.position,blocked?0xdbf2ff:attacker.p.color,heavy,{style:attacker.p.id==='deepseek'?'water':'light',dir,fatal});target.look.nprFlash.value=1;audio.hit(attacker.p.id==='deepseek'?'water':'light',fatal?2:heavy?1:0,blocked,target===player);if(heavy)pulse=Math.max(pulse,.8);if(target===player)hurtFlash=blocked?.15:1;else hud.hit(n);
 if(fatal){rankings.finish(target===boss);target.move=null;target.plan=[];setMode('ending');$('#lockMark').classList.add('hidden');hud.clear();finale.begin(target,attacker,target===boss);}
 else if(!blocked){target.poise+=n;const stagger=target===player||target.poise>=(target.phase===2?300:230);if(stagger){target.fsm.enter('hit',.05);target.move=null;target.poise=0;target.plan=[];target.ai=.65;}}
}
function castEffect(c,m){const target=c===player?boss:player,id=c.p.id,defs=attacksFor(id),scale=c===boss?.86:1;
 if(m.family==='attack'){const def=defs[m.index];if(id==='claude')vfx.bolt(c,target,Math.round(c.p.damage*def.damage*scale),{count:def.projectile,speed:10,spread:.11});return;}
 if(id==='claude'){
  if(m.type==='cast'){const pos=m.pos.clone();vfx.zone(c,target,pos,{radius:1.7,delay:.6,damage:155*scale});if(c===boss&&c.phase===2){const side=new T.Vector3(m.aim.z,0,-m.aim.x);for(const s of [-1,1])vfx.zone(c,target,pos.clone().addScaledVector(side,s*2),{radius:1.35,delay:.9,damage:105*scale});}}
  if(m.type==='rush')vfx.bolt(c,target,48*scale,{count:5,speed:13,spread:.075});
  if(m.type==='burst')vfx.zone(c,target,c.root.position.clone(),{radius:2.8,delay:.35,damage:145*scale});
  if(m.type==='airattack')vfx.zone(c,target,m.pos.clone(),{radius:1.65,delay:.32,damage:125*scale});
 }else if(m.type==='burst'||m.type==='airattack')vfx.zone(c,target,c.root.position.clone().addScaledVector(m.aim,.6),{radius:m.type==='burst'?2.5:1.6,delay:.12,damage:(m.type==='burst'?150:125)*scale});
}
function updateMove(c,dt){const m=c.move;if(!m)return;const old=m.t;m.t+=dt;
 if(m.t<m.live[0]*.65)face(c,c===player?boss:player,dt);
 if(m.family==='attack'&&m.queued&&m.index<2&&m.t>=attacksFor(c.p.id)[m.index].chain){action(c,attacksFor(c.p.id)[m.index+1].state,true);return;}
 if(c.p.id==='deepseek'){const lunge=m.family==='attack'?attacksFor(c.p.id)[m.index].lunge:m.type==='rush'?2.7:m.type==='cast'?2.5:m.type==='airattack'?1.3:0;const ramp=t=>T.MathUtils.clamp((t-(m.live[0]-.15))/.3,0,1);c.root.position.addScaledVector(m.aim,(ramp(m.t)-ramp(old))*lunge);}
 if(!m.fired&&m.t>=m.live[0]){m.fired=true;castEffect(c,m);audio.swing(c.p.id,m.family==='attack'?m.index:2);}
 if(m.t>=m.duration){c.move=null;if(c===boss)c.ai=c.plan.length?.14:DIFFICULTIES[difficulty].recover;}
}
function input(code){if(document.querySelector('#rankings').open)return;if(mode==='cinematic'){if(['Escape','Enter','Space'].includes(code))prologue.end();return;}if(finale.active&&['Escape','Enter','Space'].includes(code)&&finale.skip())return;if(mode==='title'&&code==='Enter'&&!$('#begin').disabled){audio.ui('confirm');beginPrologue();return;}if(mode==='select'){if(['ArrowLeft','KeyA'].includes(code)){audio.ui('tab');selectRole(0);}if(['ArrowRight','KeyD'].includes(code)){audio.ui('tab');selectRole(1);}if(code==='Enter'){audio.ui('confirm');start();}return;}if(mode==='result'&&code==='Enter'){audio.ui('confirm');start();return;}if(code==='Escape'&&(mode==='playing'||mode==='paused'))audio.ui('back');if(code==='Escape'){pause();return;}if(mode!=='playing')return;
 if(code==='KeyJ')action(player);if(code==='KeyE'||code==='KeyK')action(player,'cast');
 if(code==='KeyQ'||code==='Tab'){audio.ui('tab');locked=!locked;combatCamera.ready=false;$('#lockMark').classList.toggle('hidden',!locked);}
 if(code==='Space'){const d=moveDirection();if(d.lengthSq()<.01)d.set(Math.sin(player.root.rotation.y),0,Math.cos(player.root.rotation.y));dodge(player,d);}
 if(code==='KeyF'&&(actionable(player)||(player.move&&player.move.t>.35))){player.move=null;player.fsm.enter('jump',.06);audio.dodge(.5);}
 if(code==='KeyR'&&player.heal>0&&player.hp<player.max&&actionable(player)){player.heal--;player.healPending=true;player.fsm.enter('heal',.12);}
}
function moveDirection(){return new T.Vector3(Number(keys.has('KeyD'))-Number(keys.has('KeyA')),0,Number(keys.has('KeyS'))-Number(keys.has('KeyW'))).applyAxisAngle(new T.Vector3(0,1,0),combatCamera.orbit).normalize();}
addEventListener('keydown',e=>{if(document.querySelector('#rankings').open)return;if(['Space','Tab','ArrowUp','ArrowDown'].includes(e.code))e.preventDefault();keys.add(e.code);if(!e.repeat)input(e.code);});addEventListener('keyup',e=>keys.delete(e.code));document.addEventListener('visibilitychange',()=>{if(document.hidden&&mode==='playing')pause();});
addEventListener('blur',()=>{keys.clear();mouseAttack=mouseGuard=false;if(mode==='playing')pause();});
addEventListener('pointerdown',()=>audio.start(),true);addEventListener('keydown',()=>audio.start(),true);
document.addEventListener('pointerover',e=>{const b=e.target.closest?.('button');if(b&&!b.dataset.key&&!b.disabled){if(b!==hoverEl){hoverEl=b;audio.ui('hover');}}else hoverEl=null;});
document.addEventListener('click',e=>{const b=e.target.closest?.('button');if(!b||b.dataset.key)return;audio.ui(b.matches('#begin,#start,#restart,#replay')?'confirm':b.matches('#returnSelect,#chooseAgain,#resume,#pause,#skip')?'back':'tab');},true);
canvas.addEventListener('contextmenu',e=>e.preventDefault());canvas.addEventListener('auxclick',e=>e.preventDefault());canvas.addEventListener('pointerdown',e=>{if(mode!=='playing')return;if(e.button===0){if(e.shiftKey)action(player,'cast');else{mouseAttack=true;action(player);}}if(e.button===2)mouseGuard=true;if(e.button===1){e.preventDefault();input('KeyQ');}});addEventListener('pointerup',e=>{if(e.button===0)mouseAttack=false;if(e.button===2)mouseGuard=false;});
for(const b of document.querySelectorAll('[data-key]')){b.onpointerdown=e=>{e.preventDefault();b.setPointerCapture(e.pointerId);keys.add(b.dataset.key);input(b.dataset.key);};b.onpointerup=b.onpointercancel=()=>keys.delete(b.dataset.key);}
function updateFighter(c,dt){const isPlayer=c===player,target=isPlayer?boss:player;const diff=DIFFICULTIES[difficulty];c.cd=Math.max(0,c.cd-dt);c.dodgeCd=Math.max(0,c.dodgeCd-dt);c.evadeCd=Math.max(0,c.evadeCd-dt);c.counter=Math.max(0,c.counter-dt);c.energy=Math.min(100,c.energy+24*dt);
 const state=c.fsm.state;c.rate=state==='dodge'?1.85:['attack','attack2','attack3','rush','airattack'].includes(state)?(isPlayer?1.38:1.16/diff.pace):state==='hit'?1.5:state==='cast'||state==='burst'?(isPlayer?1.15:1/diff.pace):1;
 if(c.healPending){if(state!=='heal')c.healPending=false;else if(c.fsm.elapsed>=.8){c.hp=Math.min(c.max,c.hp+330);c.healPending=false;vfx.ring(c.root.position,0xa2f9bc,1,.7);audio.heal();}}
 updateMove(c,dt*c.rate);let speed=0;
 if(state==='dodge'){const t=c.fsm.elapsed;c.root.position.addScaledVector(c.rollDirection,curveValue(ROLL_MOTION,t+dt*c.rate)-curveValue(ROLL_MOTION,t));if(Math.floor(t*10)!==Math.floor((t+dt*c.rate)*10))vfx.ghost(c);}
 else if(isPlayer){
  const guard=mouseGuard||keys.has('KeyC');if(guard&&actionable(c)&&state!=='guard')c.fsm.enter('guard',.09);if(!guard&&state==='guard')c.fsm.enter('idle',.1);if(c.fsm.state==='guard')face(c,target,dt);
  if(!c.fsm.movementLocked){const d=moveDirection(),sprint=keys.has('ShiftLeft')||spaceHeld>.28;const wanted=d.clone().multiplyScalar(sprint?5.6:3.8);c.velocity.lerp(wanted,1-Math.exp(-dt*22));if(c.velocity.length()>.05){c.root.position.addScaledVector(c.velocity,dt);const yaw=Math.atan2(c.velocity.x,c.velocity.z),angle=Math.atan2(Math.sin(yaw-c.root.rotation.y),Math.cos(yaw-c.root.rotation.y));c.root.rotation.y+=angle*(1-Math.exp(-dt*19));}speed=c.velocity.length()/4;}else c.velocity.multiplyScalar(Math.exp(-dt*20));
 }else{
  if(c.hp<c.max*.5&&c.phase===1){beginShift(c);return;}
  if(actionable(c)&&!c.move){const distance=c.root.position.distanceTo(target.root.position);face(c,target,dt);c.ai-=dt;
   if(c.ai<=0){if(c.evadeCd<=0&&target.move&&distance<3&&Math.random()<diff.aggression*.4){const away=c.root.position.clone().sub(target.root.position).normalize();away.applyAxisAngle(new T.Vector3(0,1,0),c.p.id==='claude'?.65:1.3);dodge(c,away);c.evadeCd=5;c.ai=.2;}else{if(!c.plan.length){const pattern=choosePattern(c.p.id,c.phase,distance,c.lastPattern,difficulty);c.lastPattern=pattern.id;c.plan=[...pattern.moves];}action(c,c.plan.shift(),true);}}
   else{const desired=c.p.id==='claude'?5:1.6;let d=target.root.position.clone().sub(c.root.position).normalize();if(distance<desired-1&&c.p.id==='claude')d.negate();else if(distance<desired+.25)d.set(-d.z,0,d.x).multiplyScalar(.45);const moving=Math.abs(distance-desired)>.4||c.phase===2;if(moving){c.velocity.lerp(d.multiplyScalar((c.phase===2?3.9:3.1)*diff.aggression+.7),1-Math.exp(-dt*12));c.root.position.addScaledVector(c.velocity,dt);speed=c.velocity.length()/4;}}
  }
 }
 if(c.root.position.length()>9)c.root.position.setLength(9);c.fsm.update(dt*c.rate,speed);
}
function beginShift(c){const id=c.p.id;c.phase=2;c.plan=[];c.poise=0;vfx.clear();mouseAttack=false;slow=0;combatCamera.hold=0;setMode('phase');$('#lockMark').classList.add('hidden');audio.riser(1.5);shift.begin(c,player,()=>{updateEnvironment.setMood(id==='claude'?'gold':'deep');hud.banner(COPY.phase2[id],COPY.phase2Line[id],3.6);audio.shock(id);});}
function resize(){renderer.setSize(innerWidth,innerHeight);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();document.documentElement.style.setProperty('--bar',(T.MathUtils.clamp((1-camera.aspect/2.39)/2,.085,.15)*100).toFixed(2)+'vh');}addEventListener('resize',resize);resize();const clock=new T.Clock();
renderer.setAnimationLoop(()=>{const realDt=Math.min(clock.getDelta(),.05);slow=Math.max(0,slow-realDt);
 const scale=mode==='paused'?0:finale.active?finale.step(realDt):mode==='phase'?shift.scale:combatCamera.hold>0?0:slow>0?.28:1,dt=realDt*scale;time+=dt;hurtFlash=Math.max(0,hurtFlash-realDt*3);pulse=Math.max(0,pulse-realDt*4);flash=Math.max(0,flash-realDt*3);grey=Math.max(0,grey-realDt*1.5);audio.music(mode==='loading'?'off':mode==='title'||mode==='select'?'calm':mode==='cinematic'?'tale':mode==='phase'?(shift.shocked?'storm':'hush'):mode==='playing'||mode==='paused'?(boss.phase===2?'storm':'duel'):mode==='ending'?'hush':finale.won?'calm':'lost');audio.muffle(mode==='paused');audio.update();hud.tick(realDt);
 if(mode==='playing'){
  playTime+=dt;spaceHeld=keys.has('Space')?spaceHeld+dt:0;if(mouseAttack||keys.has('KeyJ'))action(player);updateFighter(player,dt);if(mode==='playing')updateFighter(boss,dt);
  const gap=player.root.position.clone().sub(boss.root.position),distance=gap.length();if(distance<.85){gap.normalize();player.root.position.addScaledVector(gap,(.85-distance)*.5);boss.root.position.addScaledVector(gap,-( .85-distance)*.5);}
  hud.update(player,boss,playTime);
  if(boss.phase===2){auraT+=dt*24;const b=boss.root.position;while(auraT>=1){auraT--;const a=Math.random()*6.283,r=.2+Math.random()*.45;impact.put(b.x+Math.cos(a)*r,.05+Math.random()*.6,b.z+Math.sin(a)*r,(Math.random()-.5)*.3,.5+Math.random()*.8,(Math.random()-.5)*.3,boss.p.color,2.2,boss.p.id==='deepseek'?6:1,.016+Math.random()*.02,.9+Math.random()*.7,.2,.6);}}
 }
 if(mode==='phase'){for(const c of chars)c.fsm.update(dt*c.rate,0);if(shift.update(realDt)){setMode('playing');combatCamera.ready=false;boss.ai=.55;$('#lockMark').classList.toggle('hidden',!locked);}}
 if(finale.active){if(!dissolveCue&&finale.victim.look.nprGone.value>0){dissolveCue=true;audio.dissolve(finale.victim.p.id==='deepseek'?'water':'light',finale.won?4:2.6);}}else dissolveCue=false;
 if(finale.active&&mode!=='paused'){const k=finale.killer,v=finale.victim;if(k.move){k.move.t+=dt*k.rate;if(k.move.t>=k.move.duration)k.move=null;}k.fsm.update(dt*k.rate,0);if(actionable(k)){if(finale.won||finale.T<2.2)face(k,v,dt*.2);else{const away=Math.atan2(k.root.position.x-v.root.position.x,k.root.position.z-v.root.position.z),turn=Math.atan2(Math.sin(away-k.root.rotation.y),Math.cos(away-k.root.rotation.y));k.root.rotation.y+=turn*Math.min(1,dt*1.6);}}
  if(mode==='ending'&&finale.showResult){setMode('result');const won=finale.won,r=won?COPY.win:COPY.lose;$('#result').classList.remove('hidden');$('#resultTitle').textContent=r.title;$('#resultSub').textContent=COPY.difficulty[difficulty].name+' · '+(won?COPY.result.won:COPY.result.lost);$('#resultText').textContent=r.text;}}
 if(mode!=='paused'){
  updateEnvironment(dt);const live=['playing','phase','ending','result'].includes(mode);for(const c of chars){c.secondary.restore();c.carry.restore();if(live){c.mixer.active?.setEffectiveTimeScale(mode==='playing'||mode==='phase'?c.rate:1);if(['walk','run'].includes(c.fsm.state))c.mixer.locomotionSpeed(c.velocity.length());}c.mixer.update(dt);c.secondary.update(dt,c.fsm.state);c.carry.update(c.fsm.state);c.healGlow.visible=c.fsm.state==='heal';impact.trace(c.weapon,c.p.color,mode==='playing'&&!!c.move&&c.move.t>=c.move.live[0]-.09&&c.move.t<c.move.live[1]+.04);c.look.nprFlash.value=Math.max(0,c.look.nprFlash.value-realDt*11);c.look.nprLit.value+=(sunlitAt(c.root.position)-c.look.nprLit.value)*Math.min(1,realDt*6);}
  if(mode==='playing')for(const c of chars){if(c.p.id!=='deepseek')continue;const m=c.move;if(!m||['burst','airattack'].includes(m.type))continue;const family=m.family;m.family='attack';if(weaponContact(c,c===player?boss:player))damage(c===player?boss:player,Math.round(c.p.damage*m.damage*(c===boss?.86:1)),c);m.family=family;}
  vfx.update(dt);impact.update(dt);
 }
 if(mode==='cinematic')prologue.update(realDt);
 else if(finale.active){if(mode!=='paused')finale.update(realDt,dt);}
 else if(mode==='select'){const c=chars[selected],p=c.root.position;camera.position.lerp(new T.Vector3(p.x-1.5,1.35,4.9),1-Math.exp(-realDt*3));camera.lookAt(p.x-1.25,1.2,0);camera.fov=T.MathUtils.lerp(camera.fov,34,.06);camera.updateProjectionMatrix();}
 else if(mode==='title'||mode==='loading'){camera.position.set(-3.6+Math.sin(time*.05)*.5,1.15,7.2);camera.lookAt(-.5,2.4,-6);camera.fov=38;camera.updateProjectionMatrix();}
 else if(mode==='phase'){}
 else combatCamera.update(mode==='paused'?0:realDt,player,boss,false,locked,keys,keys.has('ShiftLeft')||spaceHeld>.28);
 if(locked&&boss&&mode==='playing'){const p=boss.root.position.clone().add(new T.Vector3(0,1.15,0)).project(camera);$('#lockMark').style.left=(p.x*.5+.5)*innerWidth+'px';$('#lockMark').style.top=(-p.y*.5+.5)*innerHeight+'px';$('#lockMark').style.opacity=p.z<1?1:0;}
 const L=film.look,menu=mode==='title'||mode==='loading'||mode==='select',ease=x=>Math.min(1,realDt*x);
 if(mode!=='cinematic'&&mode!=='phase'&&!finale.active){L.letterbox+=(0-L.letterbox)*ease(4);L.fade+=(0-L.fade)*ease(2.5);L.dof+=((menu?.8:0)-L.dof)*ease(3);if(menu)L.focus+=((mode==='select'?5.1:7.6)-L.focus)*ease(4);L.grey=grey*.8;L.impact=pulse;L.flash=flash;}
 L.vignette+=((mode==='paused'?.95:menu?.6:.42)-L.vignette)*ease(5);L.hurt=Math.max(hurtFlash*.85,mode==='playing'&&player&&player.hp<player.max*.3?.1+.07*Math.sin(performance.now()*.006):0);
 film.render(realDt);
});
// ?dev: hooks for checking the finale and phase two without playing a whole duel.
if(new URLSearchParams(location.search).has('dev'))window.__duel={kill:(who='boss')=>damage(who==='boss'?boss:player,99999),phase2:()=>{boss.hp=Math.floor(boss.max*.49);},skip:()=>prologue.end(),select:showSelection,start,film,finale,audio,shift,get mode(){return mode;}};
