// Installed only in an isolated benchmark iframe. Keep the browser's
// real timer even while the game clock is fixed during startup.
export function profile(now){
 let row,game,previousHeap
 const rows=[],tasks=[],gc=[],observers=[]
 const startTimes=[],endTimes=[],encodings=[]
 function listen(type,list){
  if(!globalThis.PerformanceObserver?.supportedEntryTypes.includes(type))return false
  const observer=new PerformanceObserver(entries=>list.push(...entries.getEntries()))
  observer.observe({type})
  observers.push({observer,list})
  return true
 }
 const hasGC=listen('gc',gc),hasTasks=listen('longtask',tasks)
 const mutations=new MutationObserver(()=>{})
 const add=(name,n=1)=>{if(row)row[name]=(row[name]||0)+n}
 function measure(name,start){
  if(!row)return
  const mark='sv:'+name
  add(name,performance.measure(mark,{start,end:now()}).duration)
  performance.clearMeasures(mark)
 }
 function wrap(name,fn){
  return function(...args){
   if(!row)return fn.apply(this,args)
   const start=now()
   try{return fn.apply(this,args)}
   finally{measure(name,start);add(name+'Calls')}
  }
 }
 // BufferSource identity distinguishes actual instance uploads from
 // terrain, snow particles and other dynamic geometry. No GPU queries.
 const instances=new WeakSet(),buildings=new WeakSet()
 function world(r,scene,motion,walkers,structures,guests,crowd,parties){
  const batches=[],facilities=new WeakSet()
  // Detail and silhouette pages appear on demand as the street fills.
  // Pick up additions during warmup as well as during measured frames.
  const register=o=>{if(o.isInstancedMesh)batches.push(o)}
  scene.traverse(register)
  guests.addEventListener('childadded',event=>event.child.traverse(register))
  for(const group of structures.values()){
   if(!group.userData.item?.points)group.traverse(o=>facilities.add(o))
  }
  // Forest visibility packing swaps in a different source array in
  // onBeforeRender. Inspect the arrays after that callback, before upload.
  const prepare=scene.onBeforeRender
  scene.onBeforeRender=function(...args){
   prepare.apply(this,args)
   if(!row)return
   for(const mesh of batches){
    instances.add(mesh.instanceMatrix.array)
    if(mesh.instanceColor)instances.add(mesh.instanceColor.array)
    const {action,kit,shelf}=mesh.geometry.attributes
    if(action?.isInstancedBufferAttribute)instances.add(action.array)
    if(kit?.isInstancedBufferAttribute)instances.add(kit.array)
    if(shelf?.isInstancedBufferAttribute)instances.add(shelf.array)
    if(facilities.has(mesh))buildings.add(mesh.instanceMatrix.array)
   }
  }
  const direct=r.renderBufferDirect
  r.renderBufferDirect=function(camera,scene,geometry,material,object,group){
   if(row&&facilities.has(object))add('buildingCalls')
   return direct.call(this,camera,scene,geometry,material,object,group)
  }
  motion.prepare=wrap('village',motion.prepare)
  parties.fill=wrap('parties',parties.fill)
  let begin
  const start=walkers.begin,end=crowd.end
  walkers.begin=function(...args){begin=now();return start.apply(this,args)}
  crowd.end=function(...args){
   const result=end.apply(this,args)
   measure('guests',begin)
   return result
  }
  const shadow=r.shadowMap,original=shadow.render,shadows=wrap('shadow',original)
  shadow.render=function(...args){
   if(!row||!(shadow.needsUpdate||shadow.autoUpdate))return original.apply(this,args)
   return shadows.apply(this,args)
  }
  function render(...args){
   const start=now(),result=draw.apply(this,args)
   measure('render',start)
   add('calls',r.info.render.calls)
   add('triangles',r.info.render.triangles)
   return result
  }
  const draw=r.render
  r.render=render
 }
 function install(gl){
  mutations.observe(document.body,{subtree:true,childList:true,attributes:true,characterData:true})
  // Installed after the game creates its WebGL2 context. All calls,
  // including partial updates, continue to the original browser method.
  for(const key of ['bufferData','bufferSubData']){
   const raw=gl[key],i=key==='bufferData'?1:2
   gl[key]=function(...args){
    if(!row)return raw.apply(this,args)
    const data=args[i],stride=data?.BYTES_PER_ELEMENT||1
    // bufferData has usage after the source. bufferSubData has the
    // destination offset before it. Both take srcOffset/length at 3/4.
    const size=typeof data==='number'?data:args[4]?args[4]*stride:(data?.byteLength||0)-(args[3]||0)*stride
    const start=now(),result=raw.apply(this,args)
    add('upload',now()-start);add('uploadBytes',size)
    if(instances.has(data)){
     add('instanceBytes',size);add('instanceUploads');add('instanceMs',now()-start)
    }
    if(buildings.has(data))add('buildingBytes',size)
    return result
   }
  }
  // Three asks for the info log on first use. This can block until the
  // driver finishes linking. Observe only existing calls, never poll GL.
  gl.linkProgram=wrap('link',gl.linkProgram)
  gl.getProgramInfoLog=wrap('programLog',gl.getProgramInfoLog)
  gl.readPixels=wrap('readback',gl.readPixels)
  const canvas=HTMLCanvasElement.prototype
  canvas.toDataURL=wrap('encode',canvas.toDataURL)
  const rect=Element.prototype.getBoundingClientRect
  Element.prototype.getBoundingClientRect=function(){
   if(!row)return rect.call(this)
   const start=now(),result=rect.call(this)
   add('rectReads');add('rectMs',now()-start)
   return result
  }
  Element.prototype.insertAdjacentHTML=wrap('html',Element.prototype.insertAdjacentHTML)
  const descriptor=Object.getOwnPropertyDescriptor(Element.prototype,'innerHTML')
  Object.defineProperty(Element.prototype,'innerHTML',{...descriptor,set:wrap('html',descriptor.set)})
  for(const name of ['fillText','strokeText']){
   const proto=CanvasRenderingContext2D.prototype,original=proto[name]
   proto[name]=function(...args){add('textDraws');return original.apply(this,args)}
  }
 }
 return {
  wrap,measure,add,install,world,
  png(canvas){
   const start=now()
   const png=canvas.toDataURL('image/png')
   encodings.push([start,now()])
   return png
  },
  attach(api){game=api},
  get game(){return game},
  begin(){
   mutations.takeRecords()
   row={}
   startTimes.push(now())
  },
  end(ms){
   endTimes.push(now())
   row.ms=ms
   row.mutations=mutations.takeRecords().length
   const heap=performance.memory?.usedJSHeapSize
   if(heap<previousHeap)row.heapDrop=previousHeap-heap
   previousHeap=heap
   rows.push(row)
   row=null
  },
  finish(){
   mutations.disconnect()
   for(const {observer,list} of observers){list.push(...observer.takeRecords());observer.disconnect()}
   // A heap size drop is a hint, never a measured GC pause.
   function overlaps(entry){
    const i=endTimes.findIndex(t=>t>entry.startTime)
    return i>=0&&startTimes[i]<entry.startTime+entry.duration
   }
   const pauses=gc.filter(overlaps)
   return {rows,...(hasTasks?countTasks(tasks.filter(overlaps),encodings):{longTasks:null,captureTasks:null}),
    gcPauses:hasGC?pauses.length:null,gcMs:hasGC?pauses.reduce((n,e)=>n+e.duration,0):null}
  }
 }
}

// A browser task can include both a real game frame and the recorder's
// PNG. Discount only the intersection with that PNG interval. WebP photo
// development in the game stays fully charged, as do genuinely slow frames.
export function countTasks(tasks,encodings){
 let longTasks=0,captureTasks=0
 for(const {startTime,duration} of tasks){
  if(duration<=50)continue
  let game=duration
  for(const [start,end] of encodings)
   game-=Math.max(0,Math.min(end,startTime+duration)-Math.max(start,startTime))
  if(game>50)longTasks++
  else captureTasks++
 }
 return {longTasks,captureTasks}
}

const round=x=>Math.round(x*1000)/1000
export function diagnostics(a,b){
 const rows=a.rows.concat(b.rows)
 const total=key=>a[key]==null||b[key]==null?null:round(a[key]+b[key])
 const metrics={}
 const keys=new Set(rows.flatMap(r=>Object.keys(r)))
 for(const key of keys){
  const v=rows.map(r=>r[key]||0).sort((x,y)=>x-y)
  if(key.endsWith('Calls')&&key!=='buildingCalls'){
   metrics[key]={total:v.reduce((n,x)=>n+x,0),active:v.filter(x=>x>0).length}
   continue
  }
  metrics[key]={mean:round(v.reduce((n,x)=>n+x,0)/v.length),p95:round(v[Math.ceil(.95*v.length)-1]),
   max:round(v.at(-1)),active:v.filter(x=>x>0).length}
 }
 // Retain the two slowest frames with full phase breakdowns. Keep the
 // report small enough for the recorder to flush on its stdout pipe.
 const spikes=rows.map((r,i)=>({pass:i<a.rows.length?1:2,frame:i<a.rows.length?i:i-a.rows.length,...r}))
  .sort((x,y)=>y.ms-x.ms).slice(0,2).map(r=>Object.fromEntries(Object.entries(r).map(([k,v])=>[k,round(v)])))
 return {longTasks:total('longTasks'),captureTasks:total('captureTasks'),framesOver50:rows.filter(r=>r.ms>50).length,
  gcPauses:total('gcPauses'),gcMs:total('gcMs'),heapDrops:rows.filter(r=>r.heapDrop>0).length,
  domMutations:rows.map(r=>r.mutations),metrics,spikes,
  shadowFrames:rows.filter(r=>r.shadowCalls).length,
  panelFrames:rows.filter(r=>r.panelCalls).length}
}
