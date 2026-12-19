// Loaded before the game modules so that Three and the game's module-scoped
// generators start in the same state in every fresh browsing context.
import {profile,diagnostics} from '/assets/benchmark-profile-efd51258cdf9.js'
const version=2
const fps=30
export const scenes={
 overview:{elapsed:80,frames:90,shots:[29,89]},
 village:{elapsed:120,frames:90,shots:[29,89]},
 park:{ski:'park',frames:156,shots:[56,108]},
 slalom:{ski:'slalom',frames:180,shots:[78,159]},
 snowboard:{ski:'park',gear:'snowboard',frames:156,shots:[56,108]},
 'resort-busy':{save:'busy',frames:120,shots:[29,119]},
 'resort-busy-6x':{save:'busy',rate:6,frames:120,shots:[29,119]},
 'village-street':{save:'busy',frames:120,shots:[29,119]},
 'lift-line':{save:'busy',frames:180,shots:[29,159]},
 'guest-panel':{save:'busy',frames:150,shots:[58,136]},
 follow:{save:'busy',frames:120,shots:[29,119]},
 'village-crowd':{save:'crowd',frames:120,shots:[29,119]},
 'packed-village':{save:'packed',frames:120,shots:[29,119]}
}

// Machine diagnostics travel between the benchmark frames and the
// recorder. Keep them separate from the player-facing notification path.
export function benchError(code,context){
 const error=new Error(code+' '+JSON.stringify(context))
 error.code=code
 return error
}

function isolate(){
 let state=0x5a17beef
 Math.random=()=>((state=Math.imul(1664525,state)+1013904223>>>0)/4294967296)
 // Leave the user's resort, device preferences and input devices alone.
 const memory=new Map(window.frameElement?.benchmarkSave)
 Object.defineProperty(window,'localStorage',{value:{
  getItem:key=>memory.get(key)??null,setItem:(key,value)=>memory.set(key,String(value)),
  removeItem:key=>memory.delete(key)
 }})
 Object.defineProperty(window,'devicePixelRatio',{value:1})
 Object.defineProperty(navigator,'getGamepads',{value:()=>[]})
}

// Prepare normal saves once, outside both timed navigations. Each game
// still decodes, reconnects, simulates and draws its own copy of the park.
export function resortSaves(s,act,tick,encodePark){
 // Start the busy benchmark with an established reputation. Opening-day
 // arrivals can no longer push a fresh park to the high 80s in seconds.
 s.rating=s.today.rating=88
 const summit={x:0,z:-168}
 const plans=[
  {kind:'build',type:'chair',points:[{x:15,z:34},summit]},
  {kind:'build',type:'run',points:[summit,{x:15,z:30}]},
  {kind:'build',type:'run',points:[s.lifts[0].points[1],{x:-16,z:32}]},
  {kind:'upgrade',id:s.buildings.find(b=>b.type==='lodge').id},
  {kind:'build',type:'clinic',x:0,z:55},
  {kind:'marketing'}
 ]
 for(const command of plans){
  const error=act(s,command)
  if(error)throw Error(error)
 }
 // Day one, sunny. Capture the same busy resort in daylight and at night.
 tick(s,scenes.overview.elapsed)
 const overview=encodePark({s,muted:true})
 tick(s,scenes.village.elapsed-s.elapsed)
 return {overview,village:encodePark({s,muted:true})}
}

function press(key,down=true){
 window.dispatchEvent(new KeyboardEvent(down?'keydown':'keyup',{key,cancelable:true}))
}
function tap(k){press(k);press(k,false)}
function controls(name,i){
 if(name==='slalom'){
  if(i===0)press('w')
  if(i===20)press('d')
  if(i===25)press('d',false)
  if(i===69)press('a')
  if(i===84)press('a',false)
  if(i===108)tap('c')
 }else if(scenes[name].ski){
  if(i===0)press('w')
  if(i===66)press(' ')
  if(i===78)press('w',false)
  if(i===82)press(' ',false)
  if(i===91)press('z')
  if(i===118)press('z',false)
  if(i===148)press('a')
 }else{
  if(i===0)press('e')
  if(i===64)press('e',false)
 }
}

// The game initializes its clock with performance.now(), then advances on
// RAF timestamps. Start its epoch at zero while loading. Real time is used
// for both measurements and browser pacing, including navigation and boot.
export function frameClock(){
 const pending=new Map()
 let handle=0
 window.requestAnimationFrame=callback=>{
  pending.set(++handle,callback)
  return handle
 }
 window.cancelAnimationFrame=id=>pending.delete(id)
 return time=>{
  if(!pending.size)throw Error('Game stopped requesting frames')
  const end=handle
  for(const [id,callback] of pending){
   if(id>end)break
   pending.delete(id)
   callback(time)
  }
 }
}
function zoomVillage(canvas){
 for(let j=0;j<6;j++){
  const event=new WheelEvent('wheel',{deltaY:-350,cancelable:true})
  Object.defineProperty(event,'timeStamp',{value:j*150})
  canvas.dispatchEvent(event)
 }
}

// Select a real arrival still crossing the square. Keep the overview
// behind the Needs sheet. Follow instead calls the game's guest action,
// which eases the camera onto the walker's live, interpolated position.
function prepare(name,api){
 const {s,v,run,open}=api
 const {rate=1}=scenes[name]
 if(rate!==1)run('speed:'+rate,true)
 if(name==='follow'||name==='guest-panel'){
  const guest=s.guests.filter(g=>g.state==='walking'&&g.z>45)
   .sort((a,b)=>b.z-a.z||a.id-b.id)[0]
  if(!guest)throw benchError('SV_BENCH_WALKER',{name,agents:s.guests.length})
  if(name==='follow')run('guest:'+guest.id,true)
  else{
   open('guest',guest,false)
   run('glJump:needs',true)
  }
 }
 // A locked wide lens includes the approaches, arrivals and maze.
 if(name==='packed-village')Object.assign(v,{x:-4,z:46,yaw:.14,pitch:.89,dist:52,guestCut:true})
 // These are the same street-level lens and targets as a manually
 // positioned walking camera. Preserve motion, optics and all crowds.
 const camera={
  'lift-line':[-5.64,38.1,.47,1.44,.622,4.9],
  'village-street':[-23,49,1.25,2.1,.275,7],
  'village-crowd':[12,60,1.12,-.48,.22,8]
 }[name]
 if(camera){
  const [x,z,seatY,yaw,pitch,dist]=camera
  Object.assign(v,{x,z,seatY,yaw,pitch,dist,street:true,streetEye:true,streetCut:true})
 }
}

function population(s){
 return s.guests.reduce((n,g)=>n+(g.party?.count??1),0)
}
async function fingerprint(state){
 const bytes=new TextEncoder().encode(JSON.stringify(state))
 const hash=await crypto.subtle.digest('SHA-256',bytes)
 return Array.from(new Uint8Array(hash),n=>n.toString(16).padStart(2,'0')).join('')
}

async function capture(name,loadGame){
 const now=performance.now.bind(performance)
 const pace=window.requestAnimationFrame.bind(window)
 const frame=frameClock()
 const probe=window.__svBenchProbe=profile(now)
 let time=0
 Date.now=()=>Date.UTC(2026,0,17,12)+Math.round(time)
 // Keep normal account startup without sending credentials.
 const request=window.fetch.bind(window)
 window.fetch=(url,options)=>request(url,{...options,credentials:'omit'})
 window.AudioContext=window.webkitAudioContext=undefined
 await document.fonts.load('800 18px Sora')
 performance.now=()=>0
 try{await loadGame()}finally{delete performance.now}
 const canvas=document.getElementById('game')
 const {save,gear='ski',ski,frames,shots:indices,rate=1}=scenes[name]
 const {s,status,run}=probe.game
 const count=population(s)
 if(!canvas||document.getElementById('sky')?.dataset.weather!=='Sunny'||
  (ski?document.querySelector('.gear-picker')?.dataset.current!==gear:
   count<(save?300:150)||save==='crowd'&&count!==700||save==='packed'&&count<800))
  throw benchError('SV_BENCH_START',{name,count,gear})
 const gl=canvas.getContext('webgl2')
 const pixel=new Uint8Array(4)
 const samples=[],shots={}
 function render(i){
  time+=1000/fps
  pixel[3]=0
  const start=now()
  // Include the actual FlakeFeed open, DOM build and layout in this frame.
  if(name==='guest-panel'&&i===75)run('snaps',true)
  frame(time)
  const layout=now()
  // Resolve pending style/layout work inside the sample instead of
  // charging it to the unmeasured interval between animation callbacks.
  void document.body.offsetHeight
  const sync=now()
  gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,pixel)
  const stop=now()
  probe.add('layout',sync-layout)
  probe.add('gpuWait',stop-sync)
  if(gl.isContextLost()||!pixel[3]||canvas.width!==1280||canvas.height!==720||
    document.hidden||document.body.classList.contains('racing')!==!!ski)throw Error(name+' did not render the requested scene')
  return stop-start
 }
 render()
 const loadMs=now()
 probe.install(gl)
 if(ski)tap('Enter')
 else if(save)prepare(name,probe.game)
 else{
  tap('h')
  if(name==='village')zoomVillage(canvas)
 }
 const warmup=ski?54:36
 let initial
 const views=[]
 for(let i=-warmup;i<frames;i++){
  await new Promise(pace)
  if(!save)controls(name,i)
  if(i===0){
   initial={onSite:population(s),agents:s.guests.length,lifts:s.lifts.length,runs:s.trails.length,
    buildings:s.buildings.length,walking:s.guests.filter(g=>g.state==='walking').length,
    shopQueue:s.buildings.reduce((n,b)=>n+(b.queue||0),0),posts:s.snaps?.length||0,
    queue:s.lifts[0]?.queue,visits:s.lifts[0]?.visits,elapsed:s.elapsed}
  }
  if(i>=0)probe.begin()
  const ms=render(i)
  if(i>=0){samples.push(ms);probe.end(ms)}
  if(indices.includes(i)){
   const view=status()
   if(name==='guest-panel'){
    view.needs=!!document.querySelector('#gl-sheet-needs:not([hidden])')
    view.photos=document.querySelectorAll('#panel [data-photo]').length
   }
   views.push(view)
   if(name==='guest-panel'&&(i<75?view.page!=='guest'||!view.needs:view.page!=='snaps'||!view.photos)||
    name==='follow'&&!view.following)throw benchError('SV_BENCH_VIEW',{name,frame:i,view})
   shots[name+'-'+i]=probe.png(canvas)
  }
 }
 const elapsed=s.elapsed-initial.elapsed
 const boarded=s.lifts[0]?.visits-initial.visits
 if(save&&(status().speed!==rate||Math.abs(elapsed-frames*rate/(2*fps))>1e-5))
  throw benchError('SV_BENCH_CLOCK',{name,elapsed,rate,speed:status().speed})
 if(name==='lift-line'&&(!(initial.queue>=10)||!(boarded>0)))throw benchError('SV_BENCH_BOARDING',{queue:initial.queue,boarded})
 // Give the browser a task boundary to deliver the last long-task record.
 await new Promise(pace)
 const diagnostics=probe.finish()
 // The DOM sheet is separate from the game canvas. Its lead photograph
 // is rendered synchronously. Later lazy photos depend on scrolling.
 if(name==='guest-panel'){
  const image=document.querySelector('#panel [data-photo]')?.getAttribute('src')
  if(!image?.startsWith('data:image/'))throw benchError('SV_BENCH_PHOTO',{name})
  initial.photo=await fingerprint(image)
 }
 return {samples,shots,loadMs,diagnostics,state:await fingerprint([s,probe.rider?.()]),
  activity:{...initial,views,boarded,advanced:elapsed}}
}

export function summarize(first,second){
 const samples=first.samples.concat(second.samples).sort((a,b)=>a-b)
 const frames=samples.length
 return {
  msMedian:(samples[Math.floor((frames-1)/2)]+samples[Math.floor(frames/2)])/2,
  msP95:samples[Math.ceil(.95*frames)-1],msP99:samples[Math.ceil(.99*frames)-1],frames,
  loadMs:(first.loadMs+second.loadMs)/2
 }
}

// Every scene gets a new module graph, renderer, game and random stream.
// Using the same URL as a player exercises startup, including the ski links.
async function playScene(name,save){
 const iframe=document.createElement('iframe')
 iframe.benchmarkSave=save
 iframe.width=1280;iframe.height=720
 iframe.style.cssText='display:block;border:0;pointer-events:none'
 const {ski,gear}=scenes[name]
 const params=new URLSearchParams({bench:'1',scene:name})
 if(ski)params.set('ski',ski)
 if(gear)params.set('gear',gear)
 iframe.src='?'+params
 let receive,timeout
 try{
  return await new Promise((resolve,reject)=>{
   receive=event=>{
    if(event.source!==iframe.contentWindow||event.origin!==location.origin||event.data?.scene!==name)return
    if(event.data.error)reject(Error(event.data.error))
    else resolve(event.data.result)
   }
   timeout=setTimeout(()=>reject(Error('Timed out loading or playing '+name)),120000)
   window.addEventListener('message',receive)
   document.body.append(iframe)
  })
 }finally{
  clearTimeout(timeout)
  window.removeEventListener('message',receive)
  iframe.remove()
 }
}

export function compareShots(name,indices,first,second,shots){
 const mismatches=[]
 for(const i of indices){
  const id=name+'-'+i,url=first[id],repeat=second[id]
  const png=/^data:image\/png;base64,.+/
  if(shots&&png.test(url))shots[id]=url
  if(!png.test(url)||url!==repeat){
   mismatches.push(id)
   // Preserve the evidence for a pixel diff. The recorder writes the
   // shots map to disk and otherwise discards the whole second pass.
   if(shots&&png.test(repeat))shots[id+'-repeat']=repeat
  }
 }
 return mismatches
}

export function recordScene(results,name,first,second){
 const summary=summarize(first,second)
 results[name]={...summary,state:first.state,activity:first.activity,
  diagnostics:diagnostics(first.diagnostics,second.diagnostics)}
 // A percentile is a statistic of the same measured frames, not another
 // navigation. Zero load keeps the judge from counting each load thrice.
 for(const p of ['95','99'])results[name+':p'+p]={
  ...summary,msMedian:summary['msP'+p],loadMs:0
 }
}

async function suite(saves){
 const key='summit-valley-v1-granite'
 const results={},shots={},mismatches=[]
 for(const [name,scene] of Object.entries(scenes)){
  const data=saves[scene.save||name]
  const save=data?[[key,data]]:[]
  const first=await playScene(name,save),second=await playScene(name,save)
  recordScene(results,name,first,second)
  if(!first.state||first.state!==second.state)mismatches.push(name+':state')
  if(first.activity.photo!==second.activity.photo)mismatches.push(name+':photo')
  mismatches.push(...compareShots(name,scene.shots,first.shots,second.shots,shots))
 }
 if(mismatches.length)console.error('SV_BENCH_MISMATCH',mismatches)
 window.__bench={done:true,version,deterministic:!mismatches.length,mismatches,scenes:results,shots}
}

function mode(){
 const params=new URLSearchParams(location.search)
 if(params.get('bench')!=='1')return null
 const scene=params.get('scene')
 isolate()
 if(parent===window||!Object.hasOwn(scenes,scene))return {
  suite,
  fail(error){
   window.__bench={done:true,version,deterministic:false,error:String(error),scenes:{},shots:{}}
   console.error(error)
  }
 }
 const report=data=>parent.postMessage({scene,...data},location.origin)
 return {
  run:async game=>report({result:await capture(scene,game)}),
  fail:error=>report({error:String(error.stack||error)})
 }
}
export const benchmark=typeof window==='undefined'?null:mode()

export async function runBenchmark(loadGame,loadSaves){
 if(!benchmark)return
 try{
  if(benchmark.suite)await benchmark.suite(await loadSaves())
  else await benchmark.run(loadGame)
 }catch(error){benchmark.fail(error)}
}
