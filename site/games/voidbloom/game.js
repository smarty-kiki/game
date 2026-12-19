"use strict";
(() => {
const {$,clamp,mix,solid,soft,get,protectedId,cores,gates,blocks}=V;
const canvas=$('scene'),views=['loading','home','pause','controls','settings','inventory','play'];
const p={x:.5,y:13,z:12.5,yaw:0,pitch:-.07,tx:0,ty:-.07,vx:0,vy:0,vz:0,ground:false,fly:false};
const settings={quality:1,sound:true,fps:false,sense:100},keys=new Set(),edits=new Map();
const storage='voidbloom.world.1';
let viewpoint=-1,lens=1.16;
function visit(direction){
  if(viewpoint<0&&direction<0)viewpoint=0;
  viewpoint=(viewpoint+direction+V.shots.length)%V.shots.length;
  const {eye,yaw,pitch,fov:zoom}=V.camera(viewpoint);
  Object.assign(p,{x:eye[0],y:eye[1]-1.62,z:eye[2],yaw,pitch,tx:yaw,ty:pitch,fly:true,ground:false,vx:0,vy:0,vz:0});
  for(let j=0;j<80&&collide();j++)p.y++;
  bob=0;cinema=true;held=-1;keys.clear();lens=fov=zoom;
  $('hud').hidden=true;$('toast').hidden=true;$('flight').hidden=false;options();
}
let view='loading',parent='home',t=0,prev=0,frames=0,lastFps=0,cinema=false;
let hot=[1,2,3,4,5,6,7,8,9],slot=0,held=-1,lastUse=0,step=0,bob=0,fov=1.16;
let toastTimer,itemTimer,saveTimer,goal,bridge=[],bridgeTime=0,entered=false,won=false,dawn=0;
let audio,master,ambientAt=0,locked=false,drag=null,unlocked=false,failedSave=false;
const pos=()=>[p.x,p.y+1.62+bob,p.z];
const distance=g=>Math.hypot(g.x-p.x,g.y-p.y-1.4,g.z-p.z);
const direction=()=>[Math.sin(p.yaw)*Math.cos(p.pitch),Math.sin(p.pitch),-Math.cos(p.yaw)*Math.cos(p.pitch)];
const unlockedGate=()=>cores.every(c=>c.lit);
const onFarSide=()=>p.z>92;
function notify(msg,duration=2300){
  clearTimeout(toastTimer);$('toast').textContent=msg;$('toast').hidden=cinema&&view==='play';
  toastTimer=setTimeout(()=>$('toast').hidden=true,duration);
}
function flash(){
  if(!cinema)$('flash').animate([{opacity:.75},{opacity:0}],{duration:650,easing:'ease-out'});
}
function save(){
  clearTimeout(saveTimer);
  try{localStorage.setItem(storage,JSON.stringify({settings,edits:[...edits],hot,lit:cores.map(c=>c.lit),won}))}
  catch{if(!failedSave){failedSave=true;notify('Local storage unavailable. This session will stay in memory.')}} 
}
function edit(x,y,z,id){
  V.set(x,y,z,id);edits.set([x,y,z].join(','),id);clearTimeout(saveTimer);saveTimer=setTimeout(save,750);
}
function restore(){
  try{
    let data=JSON.parse(localStorage.getItem(storage));if(!data)return;
    Object.assign(settings,data.settings);hot=data.hot;won=!!data.won;dawn=+won;
    cores.forEach((c,i)=>c.lit=!!data.lit[i]);
    for(let [k,id] of data.edits){
      let [x,y,z]=k.split(',').map(Number);V.set(x,y,z,id);edits.set(k,id);
    }
  }catch{notify('Could not load the saved world. Starting at Bloomwatch.')}
}
function soundOn(){
  if(!settings.sound||!window.AudioContext)return;
  if(!audio){audio=new AudioContext();master=audio.createGain();master.connect(audio.destination)}
  master.gain.value=.36;audio.resume().catch(()=>{});
}
function tone(f,len=.24,volume=.13,delay=0,type='sine',end=f){
  if(!audio||!settings.sound)return;
  let a=audio.currentTime+delay,o=audio.createOscillator(),g=audio.createGain();
  o.type=type;o.frequency.value=f;o.frequency.exponentialRampToValueAtTime(end,a+len);
  g.gain.setValueAtTime(.0001,a);g.gain.exponentialRampToValueAtTime(volume,a+Math.min(.04,len*.18));
  g.gain.exponentialRampToValueAtTime(.0001,a+len);
  o.connect(g);g.connect(master);o.start(a);o.stop(a+len+.03);
}
function chord(f=220){[1,1.5,2,2.5,3].forEach((m,i)=>tone(f*m,2.4,.13,.135*i))}
function ambience(){
  if(t<ambientAt||!settings.sound)return;ambientAt=t+5;
  let root=[110,146.83,130.81,98][Math.floor(t/10)%4];
  for(let f of [1,1.5,2.01])tone(root*f,8,.036,0,'sine',root*f*.997);
  for(let i=0;i<4;i++)tone(root*[3,4,4.5,6][Math.floor(V.rand()*4)],2.8,.035,i*1.14);
}
// The encoder receives the WebGL canvas and game mix only. No screen or microphone access.
let recorder=null,clipURL='',recordingSeconds=0;
const videoOK=typeof MediaRecorder!=='undefined'&&typeof canvas.captureStream==='function';
function recording(){
  if(recorder){
    if(recorder.state!=='inactive')recorder.stop();
    $('rec').hidden=true;
    return;
  }
  if(!videoOK){notify('Canvas recording is unavailable in this browser.');return}
  let stream,mixOut,parts=[];
  function release(){
    if(mixOut)master.disconnect(mixOut);
    stream?.getTracks().forEach(track=>track.stop());
    recorder=null;
    $('rec').hidden=true;$('video').textContent='Start recording';$('leave').hidden=false;
  }
  try{
    soundOn();stream=canvas.captureStream(30);
    if(master&&settings.sound&&audio.state==='running'){
      mixOut=audio.createMediaStreamDestination();master.connect(mixOut);
      stream.addTrack(mixOut.stream.getAudioTracks()[0]);
    }
    let suffix=mixOut?',opus':'';
    let mimeType=['video/webm;codecs=vp8'+suffix,'video/webm;codecs=vp9'+suffix,'video/webm','video/mp4'].find(s=>MediaRecorder.isTypeSupported(s));
    recorder=new MediaRecorder(stream,{...(mimeType?{mimeType}:{}),videoBitsPerSecond:9500000});
    recorder.ondataavailable=e=>{if(e.data.size)parts.push(e.data)};
    recorder.onerror=()=>notify('Recording stopped. Try a lower graphics setting.');
    recorder.onstop=()=>{
      let type=recorder.mimeType;
      release();
      if(!parts.length){notify('No frames were captured.');return}
      if(clipURL)URL.revokeObjectURL(clipURL);
      const link=$('clip');clipURL=URL.createObjectURL(new Blob(parts,{type}));
      link.href=clipURL;link.download='Voidbloom-'+Date.now()+(type.includes('mp4')?'.mp4':'.webm');
      link.hidden=false;show('pause');
    };
    recorder.start(1000);recordingSeconds=0;
    $('video').textContent='Finish recording';$('leave').hidden=true;$('rec').hidden=false;
    if(view==='pause')play();
    notify('Recording the world without the HUD · V to finish');
  }catch{release();notify('Could not start recording at this resolution.')}
}

function resize(){
  let scale=Math.min(Math.max(1,devicePixelRatio),[.75,1.25,1.5,2][settings.quality],Math.sqrt([840000,1536000,2304000,4200000][settings.quality]/(innerWidth*innerHeight)));
  canvas.width=2*Math.round(innerWidth*scale/2);canvas.height=2*Math.round(innerHeight*scale/2);
}
function options(){
  $('quality').textContent=['Low','Balanced','High','Ultra'][settings.quality];
  $('counter').textContent=settings.fps?'On':'Off';$('sense').value=settings.sense;
  $('sound').textContent=settings.sound?'On':'Off';$('audio').innerHTML=V.svg(settings.sound?'on':'off');
  $('fullscreen').textContent=document.fullscreenElement?'Exit':'Enter';
  $('fps').hidden=!settings.fps||cinema||view!=='play';
}
function show(name){
  if(recorder?.state==='recording'&&name!=='play')recorder.pause();
  if(recorder?.state==='paused'&&name==='play')recorder.resume();
  view=name;document.body.dataset.view=view;
  for(let id of views)if(id!=='play')$(id).hidden=view!==id;
  $('version').hidden=$('utility').hidden=view!=='home';
  $('hud').hidden=view!=='play'||cinema;$('toast').hidden=true;
  keys.clear();held=-1;drag=null;options();
  if(view!=='play'&&document.pointerLockElement)document.exitPointerLock();
  if(view==='inventory')bars();
}
function lock(){
  try{let promise=canvas.requestPointerLock();promise?.catch(fallback)}catch{fallback()}
}
function fallback(){
  if(locked||view!=='play')return;
  unlocked=true;notify('Drag to look, click to build. Arrow keys also turn the camera.',4500);
}
function play(){
  show('play');soundOn();lock();
  if(!entered){entered=true;chord(196);notify(unlockedGate()?'Follow the diamond to the Hollow Gate':'Press R to weave a bridge toward the gold diamond',4700)}
}
document.addEventListener('pointerlockchange',()=>{
  let was=locked;locked=document.pointerLockElement===canvas;
  if(locked)unlocked=false;
  if(was&&!locked&&view==='play')show('pause');
});
document.addEventListener('pointerlockerror',fallback);
function changeSound(){
  settings.sound=!settings.sound;if(!settings.sound&&master)master.gain.value=0;
  soundOn();tone(660);options();save();
}
async function full(){
  try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}
  catch{notify('Fullscreen is unavailable in this window.')}
}
function resetPlayer(x=.5,y=13,z=12.5){
  lens=1.16;viewpoint=-1;
  Object.assign(p,{x,y,z,vx:0,vy:0,vz:0,yaw:0,pitch:-.07,tx:0,ty:-.07,fly:false,ground:false});
  bob=0;bridge=[];held=-1;
  let a=Math.floor(x),b=Math.floor(z);
  if(!solid(get(a,y-1,b)))edit(a,y-1,b,8);
  for(let i=0;i<2;i++)if(solid(get(a,y+i,b)))edit(a,y+i,b,0);
  flash();$('flight').hidden=true;
}
function back(){
  if(view==='inventory')play();else show(parent);
}
function bind(){
  $('video').onclick=recording;$('video').hidden=!videoOK;
  $('enter').onclick=$('resume').onclick=play;
  $('scenic').onclick=()=>{play();viewpoint=-1;visit(1)};
  $('respawn').onclick=()=>{resetPlayer();play()};
  $('leave').onclick=()=>{if(recorder){recording();return}if(cinema&&viewpoint>=0)resetPlayer();cinema=false;save();show('home')};
  for(let btn of document.querySelectorAll('[data-open]'))btn.onclick=()=>{parent=view;show(btn.dataset.open)};
  for(let btn of document.querySelectorAll('.back'))btn.onclick=back;
  $('audio').onclick=$('sound').onclick=changeSound;
  $('full').onclick=$('fullscreen').onclick=full;
  $('quality').onclick=()=>{settings.quality=(settings.quality+1)%4;resize();options();save()};
  $('counter').onclick=()=>{settings.fps=!settings.fps;options();save()};
  $('sense').oninput=e=>{settings.sense=+e.target.value;save()};
  document.addEventListener('fullscreenchange',options);
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&view==='play')show('pause')});
  addEventListener('resize',resize);
  addEventListener('blur',()=>{if(view==='play')show('pause')});
  addEventListener('pagehide',save);
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();save();show('loading');$('loadText').textContent='Graphics interrupted. Reload to resume.'});
  document.addEventListener('click',e=>{if(e.target.closest('button'))tone(440,.12,.08,0,'triangle',300)});
}
function bars(){
  for(let id of ['bar','invbar']){
    let bar=$(id);bar.replaceChildren();
    hot.forEach((n,i)=>{
      let btn=document.createElement('button');btn.title=blocks[n].name;
      btn.classList.toggle('selected',i===slot);btn.append(V.icon(n));
      let k=document.createElement('small');k.textContent=i+1;btn.append(k);btn.onclick=()=>choose(i);
      if(id==='bar')btn.tabIndex=-1;
      bar.append(btn);
    });
  }
  $('choice').textContent='Slot '+(slot+1)+' · '+blocks[hot[slot]].name;
}
function inventory(){
  blocks.forEach((b,id)=>{
    if(!id||protectedId(id))return;
    let btn=document.createElement('button');btn.title=b.name;btn.setAttribute('aria-label',b.name);
    btn.append(V.icon(id));btn.onmouseenter=()=>$('choice').textContent=b.name;
    btn.onclick=()=>{hot[slot]=id;bars();save()};
    $('grid').append(btn);
  });bars();
}
function choose(i){
  slot=(i+9)%9;bars();tone(392+slot*25,.085,.06);
  clearTimeout(itemTimer);$('item').textContent=blocks[hot[slot]].name;
  $('item').style.opacity=1;itemTimer=setTimeout(()=>$('item').style.opacity=0,1600);
}
function look(dx,dy){
  let s=.000021*settings.sense*(cinema?.63:1);
  p.tx+=dx*s;p.ty=clamp(p.ty-dy*s,-1.558,1.558);
  if(!cinema){p.yaw=p.tx;p.pitch=p.ty}
}
document.addEventListener('mousemove',e=>{
  if(view!=='play')return;
  if(locked)look(e.movementX,e.movementY);
  else if(drag){let dx=e.clientX-drag.x,dy=e.clientY-drag.y;drag.moved+=Math.abs(dx)+Math.abs(dy);drag.x=e.clientX;drag.y=e.clientY;look(dx,dy)}
});
canvas.oncontextmenu=e=>e.preventDefault();
canvas.onmousedown=e=>{
  if(view!=='play')return;
  if(locked){held=e.button;useBlock(held)}
  else if(unlocked)drag={x:e.clientX,y:e.clientY,moved:0};
  else lock();
};
addEventListener('mouseup',e=>{
  held=-1;
  if(view==='play'&&drag&&drag.moved<5)useBlock(e.button);
  drag=null;
});
canvas.addEventListener('wheel',e=>{if(view==='play'){e.preventDefault();choose(slot+Math.sign(e.deltaY))}},{passive:false});
addEventListener('keyup',e=>keys.delete(e.code));
addEventListener('keydown',e=>{
  let k=e.code;
  if(k==='Escape'&&!e.repeat){
    if(view==='play')show('pause');
    else if(view==='pause')play();
    else if(['inventory','controls','settings'].includes(view))back();
    return;
  }
  if(view==='inventory'){
    if(k==='KeyI'&&!e.repeat)play();
    else if(/^Digit[1-9]$/.test(k))choose(+k[5]-1);
    return;
  }
  if(view!=='play')return;
  if(k==='Space'||k.startsWith('Arrow')||k==='Tab'||k.startsWith('Control'))e.preventDefault();
  if(e.repeat)return;
  keys.add(k);
  if(/^Digit[1-9]$/.test(k))choose(+k[5]-1);
  if(k==='KeyI')show('inventory');
  if(k==='KeyF'){p.fly=!p.fly;p.vy=0;$('flight').hidden=!p.fly;notify(p.fly?'Flight · Space to rise, Q to descend':'Flight off')}
  if(k==='KeyJ'||k==='KeyK')visit(k==='KeyJ'?1:-1);
  if(k==='KeyC'){cinema=!cinema;$('hud').hidden=cinema;$('toast').hidden=true;options()}
  if(k==='KeyR')weave();
  if(k==='KeyV')recording();
  if(k==='KeyE')interact();
});
// Traverse the grid one cell at a time, keeping the exact face for placement.
function trace(){
  let a=pos(),v=direction(),cell=a.map(Math.floor),delta=v.map(n=>n<0?-1:1);
  let edge=v.map((n,i)=>n?(cell[i]+(n>0?1:0)-a[i])/n:Infinity),prev=null;
  for(let i=0;i<24;i++){
    let id=get(...cell);
    if(id&&prev)return {cell,prev,id};
    let j=edge.indexOf(Math.min(...edge));if(edge[j]>7.5)break;
    prev=cell.slice();cell[j]+=delta[j];edge[j]+=Math.abs(1/v[j]);
  }
}
const overlap=(x,y,z)=>p.x+.295>x&&p.x-.295<x+1&&p.y+1.79>y&&p.y<y+1&&p.z+.295>z&&p.z-.295<z+1;
function useBlock(button){
  lastUse=t;let hit=trace();if(!hit)return;
  let {cell,prev,id}=hit,[x,y,z]=cell;
  if(button===1){if(!protectedId(id)){hot[slot]=id;choose(slot);save()}return}
  if(button===0){
    if(protectedId(id)){notify('This relic responds to E');return}
    edit(x,y,z,0);V.burst(x+.5,y+.5,z+.5,t);tone(155,.16,.26,0,'triangle',42);
  }else if(button===2){
    let dest=soft(id)&&!protectedId(id)?cell:prev;
    if(overlap(...dest)||dest[1]<-63||dest[1]>95||get(...dest)&&dest===prev)return;
    edit(...dest,hot[slot]);tone(87,.15,.26,0,'triangle',185);
  }
}
function collide(){
  for(let i=Math.floor(p.x-.295);i<=Math.floor(p.x+.295);i++)
    for(let j=Math.floor(p.y+.00001);j<=Math.floor(p.y+1.79);j++)
      for(let k=Math.floor(p.z-.295);k<=Math.floor(p.z+.295);k++)
        if(solid(get(i,j,k)))return true;
  return false;
}
function advance(axis,d){
  if(!d)return;
  let before=p[axis];p[axis]+=d;
  if(!collide())return;
  if(axis!=='y'&&p.ground&&!p.fly){
    const h=p.y;p.y=Math.floor(h+.01)+1;
    if(get(Math.floor(p.x+Math.sign(p.vx)*.295),Math.floor(p.y)-1,Math.floor(p.z+Math.sign(p.vz)*.295))===21&&!collide())return;
    p.y=h;
  }
  p[axis]=before;
  if(axis==='y'){
    if(d<0){p.ground=true;p.y=Math.round(before);if(p.vy< -8)tone(120,.18,.18,0,'triangle',45)}
    p.vy=0;
  }else p['v'+axis]=0;
}
const down=k=>+keys.has(k);
function physics(dt){
  let f=down('KeyW')-down('KeyS'),r=down('KeyD')-down('KeyA'),sprint=down('ShiftLeft')||down('ShiftRight');
  let speed=(p.fly?(cinema&&!sprint?5:9):4.65)*(sprint?1.8:1)/Math.max(1,Math.hypot(r,f));
  const ease=1-Math.exp(-dt*(cinema?4.8:p.fly?11:18));
  p.vx=mix(p.vx,(f*Math.sin(p.yaw)+r*Math.cos(p.yaw))*speed,ease);
  p.vz=mix(p.vz,(r*Math.sin(p.yaw)-f*Math.cos(p.yaw))*speed,ease);
  if(p.fly)p.vy=mix(p.vy,(down('Space')-(down('ControlLeft')||down('ControlRight')||down('KeyQ')))*(sprint?13:cinema?4:7),ease);
  else{
    if(p.ground&&down('Space')){p.vy=8.55;p.ground=false;tone(155,.1,.07,0,'triangle',220)}
    p.vy=Math.max(-42,p.vy-25*dt);
  }
  advance('x',p.vx*dt);advance('z',p.vz*dt);p.ground=false;advance('y',p.vy*dt);
  if(p.y< -49){resetPlayer();notify('The void returned you to Bloomwatch');chord(110)}
  p.y=Math.min(119,p.y);p.x=clamp(p.x,-320,320);p.z=clamp(p.z,-320,320);
  let mag=Math.hypot(p.vx,p.vz);
  if(mag>.55&&p.ground&&!p.fly&&!cinema){
    let next=step+dt*mag*1.78;
    if(Math.floor(next/Math.PI)>Math.floor(step/Math.PI))tone(83+V.rand()*27,.09,.081,0,'triangle',39);
    step=next;bob=mix(bob,Math.sin(step)*.037,ease);
  }else bob=mix(bob,0,ease);
  fov=mix(fov,sprint&&mag>5&&!cinema?1.24:cinema?lens:1.16,1-Math.exp(-dt*6));
}

// Resonance paths are wide enough for diagonal travel. Preserve player additions.
function destination(){
  return [cores[0],cores[2],cores[1]].find(c=>!c.lit)||gates[onFarSide()?1:0];
}
function weave(){
  if(!p.ground||p.fly){notify('Land on solid ground to weave a bridge');return}
  const g=destination(),x=Math.floor(p.x),z=Math.floor(p.z),y=Math.round(p.y)-1;
  let dx=Math.floor(g.x)-x,dz=Math.floor(g.z)-z,dy=Math.floor(g.y)-(cores.includes(g)?3:1)-y;
  const size=Math.max(Math.abs(dx),Math.abs(dz));
  if(size<7){notify('Approach the relic and press E');return}
  if(Math.abs(dy)>size*.7){notify('Move farther from the relic or use F to fly');return}
  bridge=[];bridgeTime=0;
  for(let j=0;j<=size-4;j++){
    const a=Math.round(x+j*dx/size),b=Math.round(z+j*dz/size),h=Math.round(y+dy*j/(size-4));
    let strip=[];
    for(let i=-1;i<=1;i++)strip.push([a+(Math.abs(dx)<Math.abs(dz)?i:0),h,b+(Math.abs(dx)>=Math.abs(dz)?i:0)]);
    bridge.push(strip);
  }
  chord(261.63);notify('Weaving a path to '+(g.name||'the Hollow Gate'));
}
function grow(dt){
  bridgeTime+=dt*26;
  while(bridge.length&&bridgeTime>=1){
    bridgeTime--;
    let strip=bridge.shift();
    for(let [x,y,z] of strip){
      for(let i=0;i<=3;i++){
        let h=y+i,id=get(x,h,z),prior=edits.get([x,h,z].join(','));
        if(protectedId(id)||(prior&&prior!==21))continue;
        if(i===0){if(!overlap(x,y,z))edit(x,y,z,21)}
        else if(id)edit(x,h,z,0);
      }
    }
    let [a,h,b]=strip[1];V.burst(a+.5,h+1,b+.5,t,4);
    if(bridge.length%8===0)tone(392+bridge.length*3,.53,.055);
  }
}
function interact(){
  let c=cores.find(c=>distance(c)<6.5);
  if(c){
    if(c.lit){notify(c.name+' is already in tune');return}
    c.lit=true;flash();chord(293.66);V.burst(c.x,c.y,c.z,t,95);
    for(let a of [-1,1])for(let b of [-1,1])edit(Math.floor(c.x)+a,Math.floor(c.y)-2,Math.floor(c.z)+b,5);
    notify(unlockedGate()?'The Hollow Gate has opened · R to weave a path':c.name+' awakened · R to reach '+destination().name,3700);
    save();return;
  }
  let g=gates.find(g=>Math.hypot(p.x-g.x,p.z-g.z)<7&&Math.abs(p.y-g.y-3)<9);
  if(!g){notify('Move closer to a core or gate');return}
  if(!unlockedGate()){notify('Tune all three echo cores first');return}
  let away=g===gates[0],to=gates[away?1:0];
  resetPlayer(to.x,to.y,to.z+5);chord(329.63);
  if(away){won=true;notify('Daybreak · The three echoes sing as one. The sky is yours.',5500)}
  else notify('Returned to the Hollow Gate');
  save();
}
function status(){
  goal=destination();
  let tuned=cores.filter(c=>c.lit).length;
  let msg=tuned===3?(onFarSide()?'Daybreak · Return gate':won?'Daybreak unlocked':'Enter the Hollow Gate'):'Tune '+goal.name;
  if($('goal').textContent!==msg){
    $('goal').textContent=msg;$('gems').textContent='◆'.repeat(tuned)+'◇'.repeat(3-tuned);
  }
  let dx=goal.x-p.x,dz=goal.z-p.z,dy=goal.y-p.y+1.1,dist=distance(goal);
  let f=dx*Math.sin(p.yaw)-dz*Math.cos(p.yaw),r=dx*Math.cos(p.yaw)+dz*Math.sin(p.yaw);
  let depth=f*Math.cos(p.pitch)+dy*Math.sin(p.pitch),up=dy*Math.cos(p.pitch)-f*Math.sin(p.pitch);
  let scale=innerHeight/(2*Math.tan(fov/2)),marker=$('marker');
  let x=depth>0?innerWidth/2+scale*r/depth:r<0?0:innerWidth;
  let y=depth>0?innerHeight/2-scale*up/depth:innerHeight*.48;
  marker.style.left=clamp(x,53,innerWidth-53)+'px';marker.style.top=clamp(y,110,innerHeight*.73)+'px';
  marker.firstChild.textContent=x<53?'◀':x>innerWidth-53?'▶':'◆';
  marker.lastChild.textContent=Math.round(dist)+' m';
  marker.hidden=dist<5;
  let c=cores.find(c=>distance(c)<6.5),gate=gates.find(g=>Math.hypot(p.x-g.x,p.z-g.z)<7&&Math.abs(p.y-g.y-3)<9);
  let hint=c&&!c.lit?'E  ·  Tune '+c.name:gate?(unlockedGate()?'E  ·  Cross the gate':'Gate sealed · Tune all three cores'):!p.fly&&!bridge.length&&p.ground&&dist>10&&get(Math.floor(p.x),Math.floor(p.y)-1,Math.floor(p.z))!==21?'R  ·  Weave bridge':'';
  if($('hint').textContent!==hint)$('hint').textContent=hint;
}
let lastScene='',lastSize='';
function frame(ms){
  // Pause and inventory keep a still canvas until the view or resolution changes.
  let size=canvas.width+'x'+canvas.height;
  if(view!=='play'&&view!=='home'&&lastScene===view&&size===lastSize){
    prev=ms;requestAnimationFrame(frame);return;
  }
  lastScene=view;lastSize=size;
  let dt=Math.min(.08,(ms-prev)/1000);prev=ms;
  if(view==='play'||view==='home')t+=dt;
  let target=null,eye=pos(),yaw=p.yaw,pitch=p.pitch,angle=fov;
  if(view==='play'){
    ambience();grow(dt);
    if(recorder?.state==='recording'){
      recordingSeconds+=dt;
      $('rec').textContent='● REC  '+Math.floor(recordingSeconds/60)+':'+String(Math.floor(recordingSeconds%60)).padStart(2,'0');
      if(recordingSeconds>=180)recording();
    }
    p.tx+=(down('ArrowRight')-down('ArrowLeft'))*dt*1.6;
    p.ty=clamp(p.ty+(down('ArrowUp')-down('ArrowDown'))*dt*1.4,-1.558,1.558);
    let smooth=cinema?1-Math.exp(-dt*5.5):1;
    p.pitch=mix(p.pitch,p.ty,smooth);p.yaw=mix(p.yaw,p.tx,smooth);
    const steps=Math.max(1,Math.ceil(dt*120));
    for(let i=0;i<steps;i++)physics(dt/steps);
    if(held!==-1&&t-lastUse>.2)useBlock(held);
    if(!cinema){target=trace()?.cell;status()}
    eye=pos();yaw=p.yaw;pitch=p.pitch;
    dawn=mix(dawn,+won,1-Math.exp(-dt));
    frames++;
    if(ms-lastFps>650){$('fps').textContent=Math.round(frames*1000/(ms-lastFps))+' FPS';frames=0;lastFps=ms}
  }else if(view==='home'||parent==='home'&&['settings','controls'].includes(view)){
    eye=[.5+.19*Math.sin(t*.22),17.95+.105*Math.sin(t*.35),10.65];yaw=.006*Math.sin(t*.15);pitch=-.056;angle=1.16;
  }
  V.render(eye,yaw,pitch,t,settings.quality,target,dawn,angle);
  requestAnimationFrame(frame);
}
function boot(){
  try{
    V.generate();V.makeTiles();
    if(new URLSearchParams(location.search).has('trailer')){
      canvas.width=2560;canvas.height=1440;V.init(canvas);V.trailer.play(canvas);return;
    }
    restore();V.decorate();inventory();bind();resize();V.init(canvas);
    resetPlayer();show('home');requestAnimationFrame(frame);
  }catch(e){console.error(e);$('loadText').textContent=e.message}
}
requestAnimationFrame(()=>requestAnimationFrame(boot));
})();

