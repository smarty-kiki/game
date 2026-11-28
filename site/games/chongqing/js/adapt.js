// Frame times are wall-clock times. The physics clock deliberately clamps long frames.
export function createAdapt({mobile,automatic,query,renderer,composer,gtao,scene,traffic,street,refresh,notify}) {
  const enabled=!automatic && query.get('adapt')!=='0' && (mobile || query.get('adapt')==='1');
  const state=window.__adapt={enabled,level:0,stage:'initial',history:[],fps:0,warned:false,density:1};
  const uniform={value:1e8}, patched=new WeakSet();
  const ratio=renderer.getPixelRatio(), reduced=Math.min(ratio,Math.max(ratio*0.8,devicePixelRatio*0.5));
  const fleets=[traffic.list,street.buses], snapshots=[];
  const stages=[];
  if(reduced<ratio)stages.push(['resolution',on=>{
    renderer.setPixelRatio(on?reduced:ratio);composer.setPixelRatio(on?reduced:ratio);
  }]);
  if(gtao?.enabled)stages.push(['post',on=>{gtao.enabled=!on;refresh();}]);
  function distanceMaterials(){
    scene.traverse(o=>{
      if(!o.isMesh || !/^(trees$|tree_|far-lowrise)/.test(o.name))return;
      for(const m of Array.isArray(o.material)?o.material:[o.material]){
        if(patched.has(m))continue;
        patched.add(m);
        const before=m.onBeforeCompile, key=m.customProgramCacheKey();
        m.onBeforeCompile=function(shader,r){
          before.call(this,shader,r);shader.uniforms.uAdaptFar=uniform;
          // Impostor trees reproject their billboard after project_vertex. Cull the whole instance last.
          const clip=`
            #ifdef USE_INSTANCING
              vec3 adaptCenter=(modelViewMatrix*vec4(instanceMatrix[3].xyz,1.0)).xyz;
            #else
              vec3 adaptCenter=mvPosition.xyz;
            #endif
            if(dot(adaptCenter,adaptCenter)>uAdaptFar*uAdaptFar)gl_Position=vec4(0.,0.,-2.,1.);
          }`;
          shader.vertexShader='uniform float uAdaptFar;\n'+shader.vertexShader.replace(/}\s*$/,clip);
        };
        m.customProgramCacheKey=()=>key+'-adapt-distance';m.needsUpdate=true;
      }
    });
  }
  stages.push(['density',on=>{
    state.density=on?0.5:1;uniform.value=on?420:1e8;
    if(on)distanceMaterials();
    for(const [i,fleet] of fleets.entries()){
      if(on){
        snapshots[i]=fleet.map(car=>({car,visible:car.grp.visible}));
        for(const car of fleet.filter((_,n)=>n%2))car.grp.visible=false;
        fleet.splice(0,fleet.length,...fleet.filter((_,n)=>n%2===0));
      }else{
        const previous=snapshots[i];
        fleet.splice(0,fleet.length,...previous.map(entry=>entry.car));
        for(const {car,visible} of previous)car.grp.visible=visible;
      }
    }
    refresh();
  }]);
  let last=0,start=0,n=0,slow=0,fast=0,verySlow=0,lastChange=-Infinity,epoch=0,lastScan=0;
  function tick(now,active) {
    if(!enabled)return;
    if(!active || document.hidden || last && now-last>2000){last=start=n=slow=fast=verySlow=0;return;}
    if(!start){last=start=now;epoch||=now;return;}
    last=now;n++;
    const elapsed=now-start;if(elapsed<1000)return;
    const fps=1000*n/elapsed;state.fps=fps;start=now;n=0;
    // A long asset upload may overrun a sampling window. Count only completed independent observations.
    slow=fps<24?slow+1:0; fast=fps>50?fast+1:0; verySlow=fps<15?verySlow+1:0;
    if(state.density<1 && now-lastScan>5000){distanceMaterials();lastScan=now;}
    let step=0;
    if(now-lastChange>=5000){
      if(slow>=3 && state.level<stages.length)step=1;
      if(fast>=20 && state.level>0)step=-1;
    }
    if(step){
      const [stage,apply]=stages[step>0?state.level:state.level-1];
      apply(step>0);state.level+=step;state.stage=stages[state.level-1]?.[0]||'initial';
      state.history.push({seconds:+((now-epoch)/1000).toFixed(2),direction:step>0?'down':'up',stage,level:state.level,fps:+fps.toFixed(2),pixelRatio:renderer.getPixelRatio()});
      lastChange=now;slow=fast=verySlow=0;
    }else if(state.level===stages.length && verySlow>=3 && !state.warned){state.warned=true;notify();}
  }
  return tick;
}
