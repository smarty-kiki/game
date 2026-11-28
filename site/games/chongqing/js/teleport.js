import * as T from './terrain.js?v=540a81c8f0';

const deck=T.ROADS[1].s.reduce((a,b)=>Math.hypot(b.x-T.deckX(20),b.z-95)<Math.hypot(a.x-T.deckX(20),a.z-95)?b:a);
const deckOffset=T.ROADS[1].hw+.5+T.deckDepth/2;
const deckPoint={x:deck.x+deck.tz*deckOffset,z:deck.z-deck.tx*deckOffset};
const stops=[
  ['李子坝 · 观景平台','Liziba · Viewing Deck','看轻轨穿楼','watch the train go through the building',deckPoint.x,deck.y+.235,deckPoint.z,Math.atan2((T.LZ.x0+T.LZ.x1)/2-deckPoint.x,T.LZ.z1-deckPoint.z)],
  ['李子坝 · 1 号口','Liziba · Exit 1','进站','into the station',-20,14.03,83.2,Math.PI],
  ['李子坝 · 站台','Liziba · Platform','等车、坐轻轨','wait for the train',-17,31.8,79.7,Math.PI],
  ['洪崖洞 · 城门','Hongyadong · City Gate','1 楼 嘉滨路','1F, Riverside Road',223,7.65,448.7,0],
  ['洪崖洞 · 美食街','Hongyadong · Food Street','4 楼','4F',224,19.5,465,Math.PI/2],
  ['洪崖洞 · 城市阳台','Hongyadong · City Balcony','11 楼 沧白路','11F, Cangbai Road',305,54,483,Math.PI],
  ['千厮门大桥 · 桥头','Qiansimen Bridge · Bridgehead','靠洪崖洞一端的人行道','the sidewalk at the Hongyadong end',386.25,26.25,442,3.071],
  ['大剧院 · 江边','Grand Theatre · Riverside','和洪崖洞隔着嘉陵江相对','facing Hongyadong across the Jialing River',174,6.4,158,1.12],
  ['解放碑','Jiefangbei','人民解放纪念碑','The People’s Liberation Monument',44.5,7.9,464,1.403,.16],
  ['洪崖洞 · 洪崖滴翠（瀑布广场）','Hongyadong · Waterfall Plaza','看水帘和崖壁石刻','water curtain and cliff inscription',180.4,7.65,451.5,-.75],
  ['李子坝 · 2 号口（桂花园路）','Liziba · Exit 2 (Guihuayuan Road)','山侧站口','hillside station entrance',-35.4,31.8,42.2,0]
];
const delay=ms=>new Promise(r=>setTimeout(r,ms));
export function makeTravel({walk,mode,setMode,drive,race,toast,lang,ready,parkCamera,preparePlace,warmLanding,warmDestination,holdScene}) {
  const panel=document.createElement('dialog');panel.id='travel-panel';
  panel.innerHTML='<header><h2></h2><button type="button" aria-label="Close">×</button></header><section><div class="travel-map"><canvas width="1000" height="700"></canvas></div><div class="travel-list"></div></section>';
  document.body.append(panel);
  const map=panel.querySelector('.travel-map'), list=panel.querySelector('.travel-list'), canvas=map.firstChild;
  const pins=[], rows=[], en=()=>lang()==='en';
  const name=i=>stops[i][Number(en())], detail=i=>stops[i][2+Number(en())];
  const full=i=>i>=3 && i<=5?name(i)+(en()?' ('+detail(i)+')':'（'+detail(i)+'）'):name(i);
  const fade=document.createElement('div'), title=document.createElement('div');
  fade.id='travel-fade';title.id='travel-title';document.body.append(fade,title);
  let token=0,busy=false,committed=false,titleTimer,releaseRequest;
  const close=()=>{if(committed)return;releaseRequest?.();releaseRequest=null;token++;busy=false;panel.classList.remove('depart');panel.close();fade.classList.remove('on');};
  panel.querySelector('header button').onclick=close;
  panel.oncancel=e=>{e.preventDefault();close();};
  function draw() {
    const g=canvas.getContext('2d'), X=x=>(x+220)*1.35,Z=z=>(z+60)*1.18;
    g.fillStyle='#292d2b';g.fillRect(0,0,1000,700);g.fillStyle='#385764';g.fillRect(0,Z(150),1000,Z(434)-Z(150));
    function road(points,color,width) {g.strokeStyle=color;g.lineWidth=width;g.beginPath();points.forEach((p,i)=>i?g.lineTo(X(p.x),Z(p.z)):g.moveTo(X(p.x),Z(p.z)));g.stroke();}
    for(const r of [...T.ROADS,...T.RAMPS]) road(r.s,'#b0aea1',r.hw*.9);
    g.setLineDash([5,6]);road(T.ROADS[0].s.map(s=>({x:s.x,z:T.trackZ(s.x)})),'#a1be9d',2);g.setLineDash([]);
    g.fillStyle='#a0ae94';g.fillRect(X(-56),Z(60),78*1.35,24*1.18);g.fillStyle='#bb9360';g.fillRect(X(106),Z(457),234*1.35,48*1.18);
    g.font='21px serif';g.fillStyle='#cedbdb';g.fillText(en()?'Jialing River':'嘉 陵 江',X(42),Z(288));
    const labels=[[15,13],[40,6],[42,29],[41,68],[49,82],[76,94],[86,72],[66,38],[19,92],[28,59],[21,25]];
    stops.forEach((s,i)=>{const x=X(s[4]),y=Z(s[6]),[px,py]=labels[i];g.strokeStyle='#e9c77b';g.lineWidth=1.6;g.beginPath();g.moveTo(x,y);g.lineTo(px*10,py*7);g.stroke();g.fillStyle='#ffd477';g.beginPath();g.arc(x,y,4,0,7);g.fill();
      const hotkey='1234567890-'[i];pins[i].dataset.key=hotkey;pins[i].style.left=px+'%';pins[i].style.top=py+'%';pins[i].textContent=hotkey+' '+name(i).split(' · ').at(-1);
      pins[i].setAttribute('aria-label',full(i));pins[i].title=full(i);rows[i].firstChild.textContent=hotkey+'　'+name(i);rows[i].lastChild.textContent=detail(i);
    });
    panel.querySelector('h2').textContent=en()?'Travel':'传送';
  }
  function show() {
    if(race.racing()) {toast(en()?'Finish the race first':'计时赛里不能传送');return false;}
    if(!panel.open) {if(document.pointerLockElement)document.exitPointerLock();draw();panel.showModal();if(mode()==='tour') setMode('walk');}
    return true;
  }
  function landing(w,i,override) {
    const [x,y,z,yaw]=override||stops[i].slice(4);
    for(let ring=0;ring<=12;ring++) for(let j=0;j<Math.max(1,ring*8);j++) {
      const a=2*Math.PI*j/(ring*8||1), q={x:x+ring*.65*Math.cos(a),y,z:z+ring*.65*Math.sin(a),yaw};
      w.inspect(q);
      const g=w.nav.stand(q.x,q.z,y);
      if(!g || Math.abs(g.y-y)>1.2) continue;
      if([[1.15,0],[-1.15,0],[0,1.15],[0,-1.15]].every(([dx,dz])=>[.33,.66,1].every(k=>{
        const f=w.nav.stand(q.x+k*dx,q.z+k*dz,g.y);return f && Math.abs(f.y-g.y)<.5;
      }))) return {...q,y:g.y};
    }
    return null;
  }
  function park(w,i) {
    const [, , , ,x,y,z]=stops[i], ref={x,y,z};
    for(const edge of w.roadSpots(ref,true)) {
      if(edge.range>40) break;
      // Try the strip between the moving lane and guardrail, accounting for the entire car.
      for(const inset of [0,.35,.7,1.05,1.4]) {
      const q={...edge,x:edge.x+Math.cos(edge.yaw)*inset,z:edge.z-Math.sin(edge.yaw)*inset};
      if(Math.hypot(q.x-x,q.y-y,q.z-z)>40) continue;
      w.inspect(q,false);
      if([-1,0,1].every(u=>[-2.4,-1.2,0,1.2,2.4].every(v=>{
        const a=q.x+u*Math.cos(q.yaw)+v*Math.sin(q.yaw), b=q.z-u*Math.sin(q.yaw)+v*Math.cos(q.yaw);
        return w.nav.stand(a,b,q.y) && !w.nav.hit(a,b,q.y+.18,.4,1.5);
      }))) {drive.place(q.x,q.z,q.yaw,q.y);parkCamera();return true;}
      }
    }
    return false;
  }
  async function select(n) {
    if(busy || !Number.isInteger(n) || n<1 || n>stops.length || !show()) return false;
    busy=true;const request=++token, driving=mode()==='drive';let i=n-1;
    const [,,,,x,y,z]=stops[i];
    const resume=releaseRequest=holdScene?.({x,y,z});
    let loading=true;
    const report=p=>{if(request===token)rows[i].lastChild.textContent=(en()?'Loading surroundings ':'正在加载周边 ')+Math.min(99,Math.floor(100*p))+'%';};
    try {
      const kind=[1,2,10].includes(i)?'station':[3,4,5,9].includes(i)?'hyd':'';
      const [w]=await Promise.all([walk(),preparePlace({x,y,z},report,false),
        warmDestination(...stops[i].slice(4))]);
      if(token!==request)return false;
      // Explicit interior-off debug modes keep their original outdoor landing.
      if(kind && !ready(kind)) i=kind==='station'?1:3;
      loading=false;
      // The dialog is above the blackout. Keep a visible status while the GPU
      // prepares the destination, including slow first visits to an interior.
      fade.classList.add('on');
      rows[i].lastChild.textContent=en()?'Preparing the view…':'正在准备落地画面…';
      await Promise.all([delay(300),warmDestination(...stops[i].slice(4))]);
      if(token!==request || race.racing()) return false;
      committed=true;
      const indoor=[2,4,5,10].includes(i);
      if(driving && !park(w,indoor?(i===2||i===10?1:3):i)) throw Error('parking');
      if(!driving || indoor) {
        const q=kind==='station' && !ready(kind)?landing(w,1,[-20,15.3,91.35,Math.PI]):landing(w,i);if(!q) throw Error('landing');
        if(mode()!=='walk') setMode('walk',q);
        if(mode()!=='walk' || !w.place(q,stops[i][8])) throw Error('landing');
      }
      resume?.(true);
      await warmLanding({x,y,z});
      if(token!==request)return false;
      panel.close();title.textContent=full(i);title.classList.add('on');clearTimeout(titleTimer);titleTimer=setTimeout(()=>title.classList.remove('on'),2800);
      return true;
    } catch(error) {
      if(token===request)toast(loading?(en()?'Surroundings failed to load. Try again.':'周边加载失败，请再试一次'):(en()?'No clear landing. Try again.':'落点有人，请再试一次'));
      console.warn('Travel',n,error);
      return false;
    }
    finally {resume?.();if(token===request){panel.classList.remove('depart');fade.classList.remove('on');busy=false;committed=false;releaseRequest=null;draw();}}
  }
  stops.forEach((s,i)=>{const b=document.createElement('button'),pin=document.createElement('button');b.append(document.createElement('b'),document.createElement('small'));b.onclick=pin.onclick=()=>select(i+1);map.append(pin);list.append(b);pins.push(pin);rows.push(b);});
  function key(code) {
    if(code==='Tab') {if(panel.open) close();else show();return true;}
    if(!panel.open) return false;
    if(code==='Escape') close();
    else if(/^(Digit|Numpad)[1-9]$/.test(code)) select(Number(code.at(-1)));
    else if(code==='Digit0'||code==='Numpad0') select(10);
    else if(code==='Minus'||code==='NumpadSubtract') select(11);
    else if(code==='Enter' || code==='Space') document.activeElement?.click();
    return true;
  }
  return {key,select,stops,get open(){return panel.open;}};
}
