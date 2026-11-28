import {Vector3} from '../lib/three.module.js';

export function makeVoice({audio,camera,listener,lang}) {
  const bubbles=[], voices=[], buffers=new Map(), personas=new WeakMap();
  const point=new Vector3(), right=new Vector3();
  let catalog, index, nextChat=0;
  const url=name=>window.__assetUrl('assets2/vo/'+name);
  const json=name=>fetch(url(name)).then(r=>{if(!r.ok) throw Error(r.status); return r.json();});
  function who(person,gender) {
    if(!personas.has(person)) personas.set(person,(gender==='f'?['auntie','girl']:['uncle','guy'])[Math.random()<.5?0:1]);
    return personas.get(person);
  }
  function levels(anchor) {
    const p=anchor(), ear=listener();
    point.set(p.x-ear.x,p.y-ear.y,p.z-ear.z);
    const distance=point.length();
    right.setFromMatrixColumn(camera.matrixWorld,0);
    return [Math.max(0,Math.min(1,(30-distance)/22)),point.normalize().dot(right)*.65];
  }
  function stop(slot) {slot.dead=true;slot.stop?.();}
  function recordings() {
    index ||= json('index.json').catch(()=>{index=null;return [];});return index;
  }
  async function duration(id) {return (await recordings()).find(l=>l.id===id)?.duration||0;}
  async function play(id,anchor,windowSeconds=Infinity) {
    if(!audio.ctx || audio.muted || !levels(anchor)[0]) return;
    const entry=(await recordings()).find(row=>row.id===id);
    if(!entry)return;
    const slot={anchor},ctx=audio.ctx;
    if(voices.length===2)stop(voices.shift());
    voices.push(slot);
    function remove(){
      const i=voices.indexOf(slot);if(i>=0)voices.splice(i,1);
      slot.source?.disconnect();slot.gain?.disconnect();slot.pan?.disconnect();
    }
    function connect(source){
      slot.source=source;slot.gain=ctx.createGain();slot.pan=ctx.createStereoPanner();
      [slot.gain.gain.value,slot.pan.pan.value]=levels(anchor);
      source.connect(slot.gain).connect(slot.pan).connect(audio.master);
    }
    try {
      if(Number.isFinite(windowSeconds)){
        // Preserve the owner's pitch while fitting the original performance to the cut.
        const media=new Audio(url(id+'.mp3'));
        media.preservesPitch=true;media.playbackRate=Math.max(1,entry.duration/windowSeconds);
        connect(ctx.createMediaElementSource(media));
        media.onended=media.onerror=remove;
        slot.stop=()=>{media.pause();remove();};
        await media.play();
      }else{
        if(!buffers.has(id))buffers.set(id,fetch(url(id+'.mp3')).then(r=>{if(!r.ok)throw Error(r.status);return r.arrayBuffer();}).then(data=>ctx.decodeAudioData(data)));
        const buffer=await buffers.get(id);
        if(slot.dead || audio.muted || !levels(anchor)[0]){remove();return;}
        const source=ctx.createBufferSource();source.buffer=buffer;
        connect(source);slot.stop=()=>source.stop();source.onended=remove;source.start();
      }
    }catch{buffers.delete(id);remove();}
  }
  function bubble(line,anchor,hold) {
    if(!line) return;
    if(bubbles.length===2) bubbles.shift().el.remove();
    const el=document.createElement('div');el.className='cq-bubble';
    el.textContent=line[lang()];if(lang()==='en') {const sub=document.createElement('small');sub.textContent=line.zh;el.append(sub);}
    document.body.append(el);bubbles.push({el,anchor,hold,end:performance.now()+2600});update();
  }
  function linesData(){return catalog ||= json('lines.json').catch(()=>{catalog=null;return [];});}
  async function dialogue(id){return (await linesData()).find(l=>l.id===id);}
  async function say(prefix,persona,anchor,hold) {
    const lines=await linesData();
    const options=lines.filter(l=>(l.id===prefix || l.id.startsWith(prefix+'_')) && l.who===persona);
    const line=options[Math.floor(Math.random()*options.length)];
    if(line) {bubble(line,anchor,hold);play(line.id,anchor);}
  }
  function chat(persona,anchor,hyd=false) {
    if(performance.now()<nextChat) return;
    nextChat=performance.now()+12000+Math.random()*8000;
    say(hyd && persona==='auntie'?'chat_8':'chat',persona,anchor);
  }
  function update() {
    for(let i=bubbles.length-1;i>=0;i--) {
      const {el,anchor,end,hold}=bubbles[i], left=Math.max(hold?.()?350:0,end-performance.now());
      if(left<=0) {el.remove();bubbles.splice(i,1);continue;}
      const p=anchor();point.set(p.x,p.y,p.z).project(camera);
      el.hidden=point.z>1 || point.z< -1;
      el.style.left=Math.max(8,Math.min(innerWidth-el.offsetWidth-8,(point.x+1)*innerWidth/2-el.offsetWidth/2))+'px';
      el.style.top=((1-point.y)*innerHeight/2-8)+'px';el.style.opacity=Math.min(1,left/350);
    }
    for(const v of voices) if(v.gain) [v.gain.gain.value,v.pan.pan.value]=levels(v.anchor);
  }
  function clear() {for(const b of bubbles.splice(0)) b.el.remove();for(const v of voices.splice(0)) stop(v);}
  return {who,dialogue,say,chat,bubble,update,play,duration,clear};
}
