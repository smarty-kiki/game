import {fitNavigation} from './r6_hyd.js?v=540a81c8f0';
export {fitNavigation};
// Metres in the existing world. The exporter imports this module without a DOM.
const rectangle = (a,b,c,d) => [[a,c],[b,c],[b,d],[a,d]];
const levels = [[1,7.65],[4,19.5],[9,42.5],[11,54]];
const round = n => Math.round(n * 1e5) / 1e5;
const floorY = (f,x,z) => f.plane ? f.plane.y + (x-f.plane.x)*f.plane.gx + (z-f.plane.z)*f.plane.gz : f.y;
const within = (p,a,b,c,d) => p[0]>=a && p[0]<=b && p[1]>=c && p[1]<=d;

export function layout() {
  const nav={floors:[],walls:[],boxes:[],cyls:[],zones:[],elevators:[],labels:[],vehicleSurfaces:[]};
  const parts=[], signs=[], rooms=[], cuts=[], guardEdges=[], shops=[], fixtures=[];
  let story, y, group;
  function block(a,b,c,d,lo,hi,material='wall',batch=group) {
    parts.push({a,b,c,d,lo,hi,material,batch});
  }
  function slab(id,a,b,c,d,kind='room',height=3.8,plane=null,finish='floor',steps=0) {
    const f={id:story+'F-'+id,poly:rectangle(a,b,c,d),...(plane?{plane}:{y})};
    nav.floors.push(f);
    const room={f,a,b,c,d,kind,height,group,story};
    rooms.push(room);
    if (plane) {
      const count=steps || Math.ceil(Math.abs(plane.gx*(b-a)+plane.gz*(d-c))/.175);
      for(let i=0;i<count;i++){
        const l=plane.gx?a+(b-a)*i/count:a,r=plane.gx?a+(b-a)*(i+1)/count:b;
        const z0=plane.gz?c+(d-c)*i/count:c,z1=plane.gz?c+(d-c)*(i+1)/count:d;
        const top=Math.max(floorY(f,l,z0),floorY(f,r,z1));
        // Adjacent instance transforms round independently to Float32. Overlap internal
        // risers by 0.2 mm so a vertical ray exactly on the joint also finds a tread.
        const overlap=.0001;
        block(l-(plane.gx&&i>0?overlap:0),r+(plane.gx&&i<count-1?overlap:0),
          z0-(plane.gz&&i>0?overlap:0),z1+(plane.gz&&i<count-1?overlap:0),top-.36,top,finish);
        parts.at(-1).support=f.id;
      }
    } else if(kind!=='existing') {
      block(a,b,c,d,y-(kind==='road'?.45:.18),y,kind==='road'?'road':kind==='walk'?'walk':finish);
      parts.at(-1).support=f.id;
    }
    if(['room','shop','portal','hall','flight','landing','alley'].includes(kind)) {
      const lo=Math.min(floorY(f,a,c),floorY(f,b,d)),hi=Math.max(floorY(f,a,c),floorY(f,b,d));
      nav.zones.push({id:f.id,poly:f.poly,y0:round(lo-.15),y1:round(hi+height),indoor:true,ceil:round(hi+height)});
      if(!['flight','landing','portal','alley'].includes(kind)) block(a,b,c,d,y+height,y+height+.16,'ceiling');
    }
    return room;
  }
  function label(zh,en,x,z,floors) {nav.labels.push({zh,en,x,y:y+1.6,z,floors});}
  function sign(text,x,sy,z,angle=0,w=2,h=.46) { signs.push({text,x,y:sy,z,angle,w,h,group}); }
  function cut(a,b,c,d,lo,hi) {cuts.push([a,b,lo,hi,c,d]);}
  const stops=[];
  for (const [level,elevation] of levels) {
    story=level;y=elevation;group='inside'+level;
    const names={1:['嘉滨路','Riverside Road'],4:['美食街','Food Street'],9:['观景廊','Gallery'],11:['沧白路','Cangbai Road']};
    const [zh,en]=names[level];
    slab('lift-hall',219,229,480,484,'hall',4.2);
    slab('lift',219.5,223,484,486.5,'room',3.1);
    for(const x of [219.53,222.83]) block(x,x+.13,483.94,484.12,y,y+2.75,'dark');
    block(219.53,222.96,483.94,484.12,y+2.62,y+2.78,'dark');
    sign('电梯入口　ELEVATOR',221.2,y+2.99,483.87,Math.PI,3,.44);
    // The landing is in front of the enclosed observation well at every stop.
    block(219.5,223,483.94,484.1,y+3.10,y+4.20,'wall');
    stops.push({zh:level+' 楼 · '+zh,en:level+'F · '+en,x:221.2,z:485.2,y,yaw:Math.PI});
    sign('1 嘉滨路   4 美食街   9 观景廊   11 沧白路',219.11,y+1.86,482,Math.PI/2,3.55,.62);
    cut(218.95,229.05,479.95,486.55,y-.21,y+4.42);
    if(level===1 || level===4){
      const old=level===1, a=old?178:188,b=old?268:258,c=old?471.5:463,d=old?475.5:467.5;
      const h=old?3.3:6;
      slab(old?'old-street':'food-street',a,b,c,d,old?'room':'street',h,null,old?'tile':'floor');
      cut(a-.1,b+.1,c-2.65,d+2.65,y-.21,y+h+.2);
      slab('to-hall',219,227,d,480,'room',4.2);
      cut(218.94,227.06,d,480.1,y-.21,y+4.4);
      label(old?'天成巷 百业工坊老街':'巴渝民俗美食街',old?'Bayu Old Street':'Food Street',old?205:233,(c+d)/2,[old?'1F-old-street':'4F-food-street']);
      const passages=old?[[178,181.6,457],[220.5,225.5,451],[264.4,268,457]]:
        [[210,214,455.7],[245,251,455.7],[230.1,231.9,455.7]];
      for(const [i,[l,r,front]] of passages.entries()){
        if(old && i===1){
          slab('gate-vault',l,r,front,455.2,'portal',4.6);
          slab('gate-foyer',217.5,228.5,455.2,c,'hall',4.2);
          cut(217.43,228.57,455.14,c+.1,y-.22,y+4.42);
          sign('天成巷　百业工坊老街',223,y+3.05,c-.12,Math.PI,4.2,.55);
          sign('直升电梯　↑',228.39,y+2.0,462,-Math.PI/2,3.5,.6);
          for(const x of [217.7,228.3])for(const z of [458,464,470]){
            block(x-.16,x+.16,z-.18,z+.18,y,y+4.2,'wood');
            nav.boxes.push({x,z,hw:.16,hd:.18,yaw:0,y0:y,y1:y+4.2});
          }
          for(const z of [458,464,470])block(217.5,228.5,z-.12,z+.12,y+3.94,y+4.2,'wood');
        }else if(!old && i===2){
          const head=21.9;
          slab('blue-run',l,r,458.5,c,'steps',0,{x:l,z:c,y,gx:0,gz:-2.4/(c-458.5)},'blue',13);
          y=head;slab('blue-passage',l,r,front,458.5,'balcony',0,null,'planks');y=elevation;
        }else slab('pass-'+i,l,r,front,c,old?'room':'gallery',old?4.2:3.6);
        if(old && i===1) {
          // Keep the photographed stonework and its original UVs up to the
          // curved reveal. Each cut ends behind the face of the voussoirs.
          const centre=(l+r)/2,radius=2.54,spring=y+2.1;
          cut(centre-radius,centre+radius,front-.12,455.22,y-.22,spring);
          for(let k=0;k<19;k++){
            const a=k*Math.PI/38,b=(k+1)*Math.PI/38,half=radius*Math.cos(a);
            cut(centre-half,centre+half,front-.12,455.22,spring+radius*Math.sin(a),spring+radius*Math.sin(b));
          }
        } else cut(l-.07,r+.07,front-.12,c+.1,y-.22,y+(old?4.45:3.8));
        if(old && i!==3) slab('approach-'+i,l,r,449,i===0?451:front,'existing');
      }
      if(old) {
        sign('天成巷　百业工坊老街',223,y+3.55,458-.14,Math.PI,4.6,.54);
      } else {
        for(const [i,l,r] of [[1,191.5,217],[2,242,254],[3,227,235]]){
          group='outside';
          y=i===3?21.9:elevation;
          slab('balcony-'+i,l,r,452.2,455.7,'balcony',0,null,'planks');
        }
      }
      group='inside'+level;y=elevation;
      let shop=0;
      for(const side of [-1,1]){
        const count=Math.round((b-a)/4);
        for(let i=0;i<count;i++){
          const l=a+(b-a)*i/count,r=a+(b-a)*(i+1)/count,mid=(l+r)/2;
          const openings=side<0?passages.map((p,i)=>old && i===1?[217.5,228.5]:p.slice(0,2)):[[219,227]];
          if(openings.some(([x1,x2])=>r>x1 && l<x2))continue;
          const face=side<0?c:d;
          const range=(u,v)=>side<0?[face-v,face-u]:[face+u,face+v];
          if(!old && side<0 && i===count-1){
            // The last riverside bay is an open end to the street overlooking the span.
            slab('bridge-lookout',l,b,c-2.45,c,'balcony',0,null,'floor');
            continue;
          }
          const id='shop-'+(++shop);
          if(!old && side>0){
            // The back counter is a solid work area. Its public face sits on the street edge.
            block(l+.08,r-.08,...range(2.38,2.5),y,y+3.16,'wood');
          }else{
            slab(id+'-door',mid-1.15,mid+1.15,...range(0,.4),'shop',2.65);
            slab(id,l+.12,r-.12,...range(.4,2.45),'shop',old?3.2:3.05);
            block(l+.04,r-.04,...range(.02,.42),y+2.65,y+(old?3.26:3.18),'wood');
          }
          shops.push({level,x:mid,z:face,y,side,width:r-l,index:shop-1,group});
        }
      }
    }
    if(level===9){
      slab('gallery-door',219.5,223.5,474,480,'room',3.35,null,'tile');
      group='outside';
      slab('gallery',219,260,467.5,474,'balcony',0,null,'planks');
      slab('gallery-link',260,298,470.8,474,'balcony',0,null,'planks');
      cut(218.9,298.1,467.44,474.05,y-.22,y+5.4);
      cut(219.43,223.57,473.94,480.1,y-.22,y+3.65);
      label('洪崖洞民俗风情街','River Gallery',244,470.75,['9F-gallery']);
    }
    if(level===11){
      slab('road-exit',223,226.7,484,489,'room',3.8);
      cut(222.96,226.76,483.95,489.1,y-.22,y+4.1);
      group='upper';
      slab('terrace',298,314,477,489,'terrace');
      slab('near-walk',134,314,489,492,'walk');
      slab('cangbai',134,314,492,500,'road');
      slab('far-walk',134,314,500,503,'walk');
      cut(297.94,314.06,476.94,489.1,y-.25,92);
      cut(133.9,314.1,488.95,503.02,y-.48,96);
      label('城市阳台','City Terrace',305,481,['11F-terrace']);
      label('沧白路','Cangbai Road',243,490.5,['11F-cangbai','11F-near-walk','11F-far-walk']);
    }
  }
  nav.elevators.push({id:'hyd-scenic',stops,r:1.45});
  // Alternating runs share a full-width landing only at their ends.
  group='shaft';
  cut(219.42,223.07,486.44,488.88,7.42,57.3);
  block(219.44,223.04,488.7,488.89,7.45,57.22,'wall');
  for(const x of [219.46,222.91]){
    block(x,x+.12,486.48,488.84,7.45,57.22,'wood');
    block(x+.035,x+.10,486.5,486.64,7.45,57.22,'lamp');
  }
  for(const x of [220.38,221.9])block(x,x+.08,488.32,488.48,7.45,57.22,'dark');
  // Each pair of flights returns above the starting platform. The small gap
  // between runs keeps the two sets of guards independent on the shared side.
  group='outside';story=1;y=7.65;
  slab('falls-plaza',170.30,187,451,457,'plaza',0,null,'floor');
  cut(173.95,191.6,450.94,457.1,7.42,26);
  cut(169.9,177.98,450.95,458.35,7.44,22.1);
  function switchback(name,level,low,high,n,left,right,front,width,landing,finish){
    story=level;group='outside';
    const depth=width*2+.16, rise=(high-low)/n;
    for(let i=0;i<=n;i++){
      const east=i%2===1; y=round(low+i*rise);
      if(!(name==='stone' && (i===0||i===n))){
        slab(name+'-rest-'+i,east?right:left-landing,east?right+landing:left,front,front+depth,'balcony',0,null,finish);
      }
      if(i===n)break;
      const z=east?front+width+.16:front;
      slab(name+'-run-'+i,left,right,z,z+width,'steps',0,
        {x:east?right:left,z,y,gx:(east?-1:1)*rise/(right-left),gz:0},finish,name==='stone'?12:Math.ceil(rise/.18));
    }
    cut(left-landing-.07,right+landing+.07,front-.06,front+depth+.06,low-.38,high+3.5);
  }
  switchback('stone',1,7.65,19.5,5,187,191.5,453.2,1.6,1.75,'wetstone');
  switchback('cliff',4,19.5,42.5,8,260,266.5,464.54,1.4,2,'steelstep');
  switchback('timber',9,42.5,54,4,300,306.2,472.84,2,2,'planks');
  // Clear the roofs that used to span the street. Keep the riverside castle
  // facade and the buildings behind the new high street frontage.
  cut(187.94,258.05,460.45,470.04,19.31,84);
  cut(191.45,217.05,452.14,455.78,19.31,23.45);
  cut(226.95,235.05,452.14,458.54,21.61,26.4);
  cut(229.99,232.01,458.44,463.1,19.31,25.55);
  cut(241.95,254.05,452.14,455.78,19.31,23.45);
  // Step the opening toward the real river span at (385.4, 419).
  // The abutment due east of the street has no steel truss.
  cut(187.94,258.05,455.68,460.51,22.82,78);
  for(let x=257;x<352;x+=4){
    const z=463.6-(x-257)*.345;
    cut(x,x+4.02,z-5.4-(x-257)*.46,z+1.6,20.48,29.5);
  }
  // Build the exposed contour of each floor rectangle. Touching neighbours create
  // open doors only at matching heights. Split long sloping guards into short spans.
  for(const row of rooms){
    const {a,b,c,d,f,kind}=row;
    if(kind==='existing')continue;
    for(const [axis,fixed,l,r,side] of [[0,c,a,b,-1],[0,d,a,b,1],[1,a,c,d,-1],[1,b,c,d,1]]){
      const point=t=>axis?[fixed,t]:[t,fixed];
      const other=rooms.filter(s=>s!==row && (axis?s.c<r && s.d>l:s.a<r && s.b>l) &&
        Math.abs((axis?(side<0?s.b:s.a):(side<0?s.d:s.c))-fixed)<.001);
      const breaks=[l,r];
      for(const s of other)breaks.push(Math.max(l,axis?s.c:s.a),Math.min(r,axis?s.d:s.b));
      if(f.plane && (axis?f.plane.gz:f.plane.gx))for(let t=l+.45;t<r;t+=.45)breaks.push(t);
      breaks.sort((u,v)=>u-v);
      for(let i=1;i<breaks.length;i++){
        const p=breaks[i-1],q=breaks[i];if(q-p<.001)continue;
        const mid=point((p+q)/2),h=floorY(f,...mid);
        if(other.some(s=>within(mid,s.a-.001,s.b+.001,s.c-.001,s.d+.001) && Math.abs(floorY(s.f,...mid)-h)<.19))continue;
        if(f.id==='4F-food-street' && !axis && side>0){
          nav.walls.push({a:point(p),b:point(q),y0:row.f.y-.1,y1:row.f.y+3});
          continue;
        }
        if(kind==='plaza'&&!axis&&side<0)continue;
        const rail=['street','plaza','terrace','gallery','balcony','flight','steps','landing','walk','road'].includes(kind);
        const height=rail?1.12:row.height;
        const A=point(p),B=point(q),lo=Math.min(floorY(f,...A),floorY(f,...B)),hi=Math.max(floorY(f,...A),floorY(f,...B));
        nav.walls.push({a:A,b:B,y0:round(lo-.08),y1:round(hi+height)});
        const wall=(low,high,mat,t=.07)=>block(Math.min(A[0],B[0])-(axis?t:0),Math.max(A[0],B[0])+(axis?t:0),Math.min(A[1],B[1])-(axis?0:t),Math.max(A[1],B[1])+(axis?0:t),low,high,mat,row.group);
        if(f.id==='4F-food-street' && axis && side>0){wall(h+.98,h+1.06,'wood');continue;}
        if(f.id==='1F-gate-vault' && axis)continue; // The stone jambs form these walls.
        if(rail){
          guardEdges.push({id:f.id,a:A,b:B,y:h});
          if(f.plane && (axis ? f.plane.gz : f.plane.gx))continue; // continuous pitched handrails in the dressing pass
          if(kind==='road' && axis)continue; // vehicle portals have a blind return beyond the pedestrian limit
          if(f.id==='11F-far-walk' && !axis && side>0)continue; // storefronts enclose the back of this sidewalk
          wall(h+.53,h+.60,'dark');wall(h+1.04,h+1.12,'wood',.095);
          for(let j=0,n=Math.ceil((q-p)/1.8);j<n;j++){
            const [x,z]=point(p+(q-p)*j/n+.035);
            block(x-.05,x+.05,z-.05,z+.05,lo,hi+1.08,'dark',row.group);
          }
        }else if(f.id.endsWith('F-lift') && !axis && side>0) {
          wall(lo,lo+.72,'wall');wall(lo+2.55,hi+height,'wall');
          wall(lo+.72,lo+.78,'wood');wall(lo+2.5,lo+2.56,'wood');
        }else wall(lo,hi+height,'wall');
      }
    }
  }
  group='upper'; y=54;
  // A continuous plinth supports the street above the low far-bank ground.
  block(134,314,489,503,1.19,y-.46,'wall');
  block(298,314,477,489,1.19,y-.19,'wall');
  // The original apartments sit above this shop podium. Make the recessed
  // door and its numbered lintel readable from the opposite sidewalk.
  block(134,290,503.04,508,y+3.55,70,'residential');
  block(134,314,503.66,508,y,y+3.55,'wall');
  cut(289.96,314.04,502.96,508.1,y-.04,y+18);
  cut(133.98,314.02,502.97,503.69,y-.02,y+3.60);
  for(let i=0;i<45;i++){
    const l=134+i*4;
    block(l,l+.78,503.01,503.66,y,y+3.03,'wall');
    block(l+3.22,l+4,503.01,503.66,y,y+3.03,'wall');
    block(l+.78,l+.91,503.02,503.62,y,y+2.65,'wood');
    block(l+3.09,l+3.22,503.02,503.62,y,y+2.65,'wood');
    block(l+.78,l+3.22,503.02,503.65,y+2.65,y+3.04,'wood');
    block(l+.90,l+3.10,503.62,503.67,y,y+2.65,'dark');
    block(l,l+4,503.01,503.68,y+3.03,y+3.55,'wall');
    block(l+.78,l+3.22,503.00,503.65,y-.02,y+.03,'floor');
    shops.push({level:11,x:l+2,z:502.985,y,side:1,width:4,index:i,group});
  }
  for(const l of [126,314]){
    block(l,l+8,488.8,511.8,y+4.6,y+13.5,'residential');
    block(l,l+8,488.8,491.95,y,y+4.6,'residential');
    const jamb=l===126?l+6:l;
    block(jamb,jamb+2,500,511.8,y,y+4.6,'residential');
    block(l,l+8,492,511.8,y-.45,y,'road');
    // The pedestrian barrier closes this portal. Traffic continues round behind it.
    nav.vehicleSurfaces.push({id:'turn-'+l,y,poly:rectangle(l,l+8,492,511.8)});
    block(l,l+8,511.5,511.8,y,y+4.6,'dark');
    cut(l,l+8,491.94,511.85,y-.48,y+4.62);
    const back=l===126?l:l+7.7;
    block(back,back+.3,492,511.8,y,y+4.6,'residential');
    // Shop doors face approaching pedestrians from beyond the vehicle turn.
    const east=l===314,face=east?back-.02:back+.32;
    for(const [i,z] of [494,498].entries())
      shops.push({level:11,x:face,y,z,width:4,height:4.6,index:(east?3:1)+i,angle:east?-Math.PI/2:Math.PI/2,group});
  }
  for(let x=136;x<314;x+=6) block(x,x+3,495.92,496.08,y+.01,y+.023,'paint');
  const taxis=[162,172,182];
  for(const [i,x] of taxis.entries())nav.boxes.push({...(i%2?{thinOnLowDensity:true}:{}),x,z:499,hw:2.33,hd:.91,yaw:0,y0:y,y1:y+1.6});
  nav.cyls.push({x:194,z:501,r:.13,y0:y,y1:y+3.2});
  block(193.92,194.08,500.92,501.08,y,y+3.25,'dark');
  block(193.25,194.75,500.90,501.10,y+1.4,y+3.2,'dark');
  sign('洪崖洞站',194,y+2.85,500.88,Math.PI,1.45,.54);

  // Coordinates and footprints are shared by the instancer and the pedestrian export.
  function fixture(kind,group,x,y,z,r,hw,hd,h,variant=0) {
    fixtures.push({kind,group,x,y,z,variant});
    if(r)nav.cyls.push({x,z,r,y0:y,y1:y+h});
    else nav.boxes.push({x,z,hw,hd,yaw:0,y0:y,y1:y+h});
  }
  for(const s of shops.filter(s=>s.level!==11)){
    fixture('post',s.group,s.x-s.width/2+.10,s.y,s.z-s.side*.12,.21,0,0,4.2);
  }
  for(const [i,kind] of ['bench','hawthorn','vat','mill','jars','bench'].entries()){
    const bay=shops.filter(s=>s.level===1)[4+i*3];
    const x=bay.x, z=bay.z+bay.side*1.95;
    fixture(kind,'inside1',x,7.65,z,kind==='bench'?0:kind==='jars'?.68:.46,1,.30,kind==='hawthorn'?1.8:.95);
  }
  for(const r of rooms.filter(r=>/^4F-balcony-|^9F-gallery(?:-link)?$/.test(r.f.id))){
    for(let x=r.a+.25;x<r.b-.1;x+=4.8){
      fixture('gallery-post','outside',x,r.f.y,r.c+.17,.15,0,0,3.45);
      if(x+2.9<r.b)fixture('backrest','outside',x+1.58,r.f.y,r.c+.24,0,1.21,.25,1.04);
    }
  }
  for(const x of [235,251]){
    fixture('table','outside',x,42.5,469,0,.43,.43,.77);
    for(const side of [-1,1])fixture('stool','outside',x+side*.82,42.5,469,0,.21,.23,.91);
  }
  fixture('boulder','upper',306,54,483,0,2.23,1.09,1.95);
  for(const x of [299.1,302.7,308.3,311.9])fixture('arch-post','upper',x,54,488.35,.26,0,0,4.8);
  for(const x of [300.4,311.5])fixture('stone-bench','upper',x,54,480.8,0,1.05,.27,.48);
  for(const [i,x] of [145,168,187,211,242,269,294].entries())
    fixture('tree','upper',x,54,i%2?502.68:489.65,.77,0,0,5.9,i);
  for(const x of [151,204,258,307])fixture('lamp-post','upper',x,54,502.63,.14,0,0,6.5);
  for(const x of [157,200,255,290])fixture('lamp-post','upper',x,54,489.65,.14,0,0,6.5);
  for(const [x,z] of [[203,502.62],[289,489.65]])fixture('bin','upper',x,54,z,0,.40,.30,.90);
  for(const x of [140,310])fixture('street-sign','upper',x,54,490.3,.10,0,0,3);
  fixture('shelter','upper',197.8,54,502.55,0,2.16,.60,2.8);
  const stall=(g,x,sy,z,width,variant)=>fixture('stall',g,x,sy,z,0,width/2,.35,.94,variant);
  for(const s of shops.filter(s=>s.level===4&&s.side>0))stall(s.group,s.x,s.y,s.z+.39,s.width-.18,s.index);
  for(const s of shops.filter(s=>s.level===4&&s.side<0))
    nav.boxes.push({x:s.x,z:s.z-2.02,hw:1.02,hd:.265,yaw:0,y0:s.y,y1:s.y+1.03});
  for(const [i,z] of [458.9,462.5,466.2].entries())for(const x of [218.13,227.87])
    fixture('foyer-stall','inside1',x,7.65,z,0,.54,1.38,1.06,i);
  for(const [a,b] of [[206.8,213.48],[232.52,240.2]]){
    block(a,b,451.73,452.23,7.5,18.76,'masonry','outside');
    block(a-.05,b+.05,451.63,452.26,18.64,18.85,'archstone','outside');
    for(let x=a+.14;x<b-.58;x+=1.23)block(x,x+.62,451.75,452.18,18.84,19.42,'archstone','outside');
    nav.boxes.push({x:(a+b)/2,z:451.94,hw:(b-a)/2,hd:.32,yaw:0,y0:7.5,y1:19.42});
  }
  for(const x of [216.8,220.2,225.8,229.2])fixture('gate-post','outside',x,7.65,449.5,.21,0,0,4.65);
  for(const [i,x] of [172.34,181.8].entries())fixture('drum','outside',x,7.65,i?455.1:452.49,0,.68,.47,1.70,i);
  for(const x of [172,185.4])fixture('pavilion','outside',x,7.65,458.5,0,1.25,1.25,3.6);
  fixture('pool','outside',174.61,7.65,456,0,2.18,.60,.38);
  fixture('kiosk','inside4',196.3,19.5,463.63,0,.85,.54,2.65);
  for(const [g,x,sy,z] of [['inside4',199,19.5,467.2],['inside4',201.3,19.5,467.2],['inside9',224.6,42.5,481.4],['inside9',226.9,42.5,481.4],['upper',300,54,488.7],['upper',311,54,488.7]])
    fixture('barrier',g,x,sy,z,0,1.02,.18,1.02);
  for(const x of [298.7,301.2,303.7,306.2,308.7,311.2,313.5])
    fixture('bollard','upper',x,54,491.65,.27,0,0,.6);
  for(const [g,x,sy,z] of [['inside4',255,19.5,463.55],['inside1',212,7.65,471.93],['outside',258.9,42.5,473.6]])
    fixture('bin',g,x,sy,z,0,.4,.3,.9);
  nav.boxes.push({x:225.98,z:470.82,hw:1.23,hd:.095,yaw:0,y0:7.98,y1:11.33});
  for(const x of [217.79,228.20])nav.cyls.push({x,z:458,r:.215,y0:7.65,y1:11.85});
  const people=[];
  function crowd(g,sy,points,yaw,film=0){
    points.forEach(([x,z],i)=>people.push({group:g,x,y:sy,z,yaw,film,thin:i%2===1}));
  }
  crowd('outside',19.5,[[195,452.94],[199,452.94],[204,452.94],[211,452.94],[246,452.94],[251,452.94]],Math.PI,2);
  crowd('upper',54,[[300.8,477.66],[302.2,477.66],[305.1,477.66],[308,477.66],[310.3,477.66],[312.3,477.66]],Math.PI,1);
  crowd('inside9',42.5,Array.from({length:6},(_,i)=>[223.55+i*.86,482.05]),-Math.PI/2);
  crowd('inside4',19.5,shops.filter(s=>s.level===4&&s.side>0).filter((_,i)=>i%3===1).map(s=>[s.x,466.86]),0);
  crowd('outside',7.65,[[175.5,452.1],[177.1,453.4],[179.1,452.5],[180.9,453.9],[183.2,453.2],[184.5,454.4]],0,1);
  crowd('inside1',7.65,[[186,474.8],[201.8,472.1],[236,474.8],[257,472.1]],0);
  crowd('upper',54,[[160,500.65],[181,500.65],[242,500.65],[276,500.65]],0);
  nav.people=people;fitNavigation(nav,false);
  return {nav,parts,signs,rooms,cuts,guardEdges,taxis,fixtures,shops};
}

// Subtract small axis-aligned volumes from the shipped triangles. Preserve indices of
// untouched faces and interpolate UV, UV1, normals and baked vertex colours at each cut.
// The resulting geometry also works in depth, ambient occlusion and reflection passes.
function excavate(T,mesh,cuts) {
  const g=mesh.geometry, pos=g.attributes.position, ix=g.index;
  const attrs=Object.entries(g.attributes), values=attrs.map(()=>[]), index=[];
  const coords=i=>[pos.getX(i),pos.getY(i),pos.getZ(i)];
  const value=(i,k,j)=>i<pos.count?attrs[k][1].getComponent(i,j):values[k][(i-pos.count)*attrs[k][1].itemSize+j];
  const pk=attrs.findIndex(([k])=>k==='position');
  const split=(a,b,t)=>{
    const next=pos.count+values[pk].length/3;
    for(let k=0;k<attrs.length;k++) for(let j=0;j<attrs[k][1].itemSize;j++)
      values[k].push(value(a,k,j)+(value(b,k,j)-value(a,k,j))*t);
    return next;
  };
  function subtract(poly,cut,output) {
    for(let side=0;side<6;side++){
      const axis=side>>1,sg=side%2?-1:1,inside=[],outside=[];
      let prev=poly.at(-1),dp=(value(prev,pk,axis)-cut[side])*sg;
      for(const v of poly){
        const dv=(value(v,pk,axis)-cut[side])*sg;
        if((dv<0)!==(dp<0)){
          const at=dp===0?prev:dv===0?v:split(prev,v,dp/(dp-dv));
          inside.push(at);outside.push(at);
        }
        (dv<0?outside:inside).push(v); prev=v;dp=dv;
      }
      if(outside.length>=3)output.push(outside);
      if(inside.length<3)break;
      poly=inside;
    }
  }
  let changed=false;
  for(let j=0,n=ix?ix.count:pos.count;j<n;j+=3){
    const tri=[0,1,2].map(k=>ix?ix.getX(j+k):j+k);
    const [a,b,c]=tri.map(coords);
    const hits=cuts.filter(v=>[0,1,2].every(k=>Math.min(a[k],b[k],c[k])<=v[2*k+1] && Math.max(a[k],b[k],c[k])>=v[2*k]));
    if(!hits.length){index.push(...tri);continue;}
    changed=true;let polygons=[tri];
    for(const cut of hits){
      const result=[];
      for(const poly of polygons) {
        if([0,1,2].some(k=>poly.every(i=>value(i,pk,k)<cut[2*k]) || poly.every(i=>value(i,pk,k)>cut[2*k+1])))result.push(poly);
        else subtract(poly,cut,result);
      }
      polygons=result;
    }
    for(const poly of polygons)for(let i=1;i+1<poly.length;i++)index.push(poly[0],poly[i],poly[i+1]);
  }
  if(!changed)return;
  const out=new T.BufferGeometry();
  for(let k=0;k<attrs.length;k++){
    const [name,attr]=attrs[k],size=attr.itemSize, extra=values[k];
    if(!extra.length){out.setAttribute(name,attr);continue;}
    const original=attr.isInterleavedBufferAttribute?attr.data.array:attr.array;
    const data=new original.constructor(attr.count*size+extra.length);
    if(attr.isInterleavedBufferAttribute){
      for(let i=0;i<attr.count;i++)for(let j=0;j<size;j++)data[i*size+j]=original[i*attr.data.stride+attr.offset+j];
    }else data.set(original);
    const expanded=new T.BufferAttribute(data,size,attr.normalized);
    for(let i=0;i<extra.length;i++)expanded.setComponent(attr.count+Math.floor(i/size),i%size,extra[i]);
    out.setAttribute(name,expanded);
  }
  out.setIndex(index); out.boundingSphere=g.boundingSphere;out.boundingBox=g.boundingBox;return out;
}

export function trafficAt(i,t) {
  const dir=i%2?-1:1;
  const lane=dir>0?494:497.02, radius=dir>0?5.8:3.5, arc=radius*Math.PI/2, tail=509.1-lane-radius;
  const length=180+2*(tail+arc), s=(t*5.4+(i>>1)*length/3+(i%2)*19)%length;
  // Both ends turn behind an opaque pier. Arc length keeps the wheels moving
  // at 5.4 m/s through the bend; wrapping happens in the hidden return.
  let x,z,dx,dz;
  if(s<tail){x=-radius;z=509.1-s;dx=0;dz=-1;}
  else if(s<tail+arc){
    const a=Math.PI+(s-tail)/radius;x=radius*Math.cos(a);z=lane+radius+radius*Math.sin(a);dx=-Math.sin(a);dz=Math.cos(a);
  }else if(s<tail+arc+180){x=s-tail-arc;z=lane;dx=1;dz=0;}
  else if(s<tail+2*arc+180){
    const a=1.5*Math.PI+(s-tail-arc-180)/radius;x=180+radius*Math.cos(a);z=lane+radius+radius*Math.sin(a);dx=-Math.sin(a);dz=Math.cos(a);
  }else{x=180+radius;z=lane+radius+(s-tail-2*arc-180);dx=0;dz=1;}
  return {x:dir>0?134+x:314-x,z,yaw:Math.atan2(dir*dx,dz)};
}

export async function buildInterior(T,scene,W,buildCar,props) {
  const design=layout(), {parts,cuts,signs,taxis}=design, batches=new Map();
  const matrix=new T.Matrix4();
  const [{dressInterior,cameraClearance},{lineShell,finishRoadEdges}]=await Promise.all([import('./hyd_decor.js?v=540a81c8f0'),import('./interior-lining.js?v=540a81c8f0')]);
  finishRoadEdges(props.parts,scene);
  const lens=W.lampParts?.head;
  if(lens?.geometry.type==='PlaneGeometry'){
    // At the height of the cliff stairs the upper edge of the lamp lens is visible.
    const plate=lens.geometry;plate.computeBoundingBox();
    const size=plate.boundingBox.getSize(new T.Vector3()),center=plate.boundingBox.getCenter(new T.Vector3());
    lens.geometry=new T.BoxGeometry(size.x,.025,size.z).translate(center.x,center.y+.0125,center.z);
  }
  const nearbyShells=[['far_res0',[132,326,52,83,488,520]],['lmA_deck',[373,430,6,40,437,492]]];
  for(const [name,limits] of nearbyShells)lineShell(scene.getObjectByName(name),limits);
  function batch(name) {
    if(!batches.has(name)){const g=new T.Group();g.name='hyd_in_'+name;if(name==='outside')scene.add(g);batches.set(name,g);}
    return batches.get(name);
  }
  // Keep the old shell intact while clipping. Yield between material meshes so
  // first-open UI events and the walking controls can run during preparation.
  const replacements=[];
  // Signs, paper lanterns and couplets are separate objects in the original
  // facade. Removing wall triangles alone leaves these floating in the new street.
  const inCut=(x,y,z)=>cuts.some(([a,b,lo,hi,c,d])=>x>a&&x<b&&y>lo&&y<hi&&z>c&&z<d);
  for(const item of [...(W.hydDeco||[]),...(props.parts.hyShops||[])]){
    // Original lanterns, fascia boxes and couplets can also cross the walking camera.
    const profile=item.geometry?.parameters?.points;
    if(item.geometry?.type==='LatheGeometry' && profile[0].y>profile.at(-1).y){
      // The facade lantern profile was authored from top to bottom. Three's
      // lathe expects bottom to top and otherwise winds its faces inward.
      const {segments,phiStart,phiLength}=item.geometry.parameters;
      const rings=[...profile].reverse();
      // The gold rims leave small openings. Close the silk shade at each
      // fitting so views from the cliff stairs cannot see inside its skin.
      const closed=[new T.Vector2(0,rings[0].y),...rings,new T.Vector2(0,rings.at(-1).y)];
      const body=new T.LatheGeometry(closed,segments,phiStart,phiLength);
      const uv=body.attributes.uv;
      for(let i=0;i<uv.count;i++){
        const ring=i%closed.length;
        uv.setY(i,1-Math.min(1,Math.max(0,(ring-1)/(rings.length-1))));
      }
      item.geometry=body;
    }
    const materials=Array.isArray(item.material)?item.material:[item.material];
    const plaque=item.geometry?.type==='PlaneGeometry';
    for(const m of materials)if(m){
      if(plaque){m.side=T.DoubleSide;m.needsUpdate=true;}
      cameraClearance(m,plaque);
    }
    if(item.isInstancedMesh){
      let count=0;
      for(let i=0;i<item.count;i++){
        item.getMatrixAt(i,matrix);
        const e=matrix.elements;
        if(inCut(e[12],e[13],e[14]))continue;
        if(count!==i)item.setMatrixAt(count,matrix);
        count++;
      }
      item.count=count;item.instanceMatrix.needsUpdate=true;
    }else if(inCut(item.position.x,item.position.y,item.position.z))item.visible=false;
  }
  for(const mesh of [...W.hydMeshes,scene.getObjectByName('hyd_rock')].filter(Boolean)){
    // The street cuts expose the inside of the original facade and cliff skin.
    // Give those surfaces an interior face with the same baked finish.
    if (/^lmY_(white|stone|wall|base|gable|pave)$|^hyd_rock$/.test(mesh.name)){
      mesh.material.side=T.DoubleSide;mesh.material.needsUpdate=true;
    }
    const geometry=excavate(T,mesh,cuts);if(geometry)replacements.push([mesh,geometry]);
    await new Promise(done=>setTimeout(done,0));
  }
  // The cliff-top trees are three renderings of the same planting. Clear only crowns
  // rooted in the street cutting and the small east terrace/view corridor.

  const layers=['trees','tree_tops','tree_imp'].map(n=>scene.getObjectByName(n)).filter(o=>o?.isInstancedMesh);
  const crown=new T.Box3(),part=new T.Box3();
  const streetHead=new T.Box3(new T.Vector3(130,55.05,488),new T.Vector3(315,56,504));
  const gateWalk=new T.Box3(new T.Vector3(330,8.75,449),new T.Vector3(348,9.85,462));
  const deckHead=new T.Box3(new T.Vector3(296,55.05,476),new T.Vector3(315,56,489));
  for(const layer of layers)if(!layer.geometry.boundingBox)layer.geometry.computeBoundingBox();
  for(let i=0;i<(layers[0]?.count??0);i++){
    layers[0].getMatrixAt(i,matrix);
    const [x,y,z]=matrix.elements.slice(12,15);
    if(x<105||x>368||z<430||z>531)continue;
    crown.makeEmpty();
    for(const layer of layers){
      layer.getMatrixAt(i,matrix);
      crown.union(part.copy(layer.geometry.boundingBox).applyMatrix4(matrix));
    }
    let dx=0,dz=0;
    if(y>26 && x>130 && x<318 && z>488 && z<507)dz=17;
    else if(y>26 && x>295 && x<318 && z>466 && z<=488)dx=20;
    if(crown.intersectsBox(gateWalk))dz=Math.max(dz,gateWalk.max.z+.5-crown.min.z);
    if(crown.intersectsBox(streetHead))dz=Math.max(dz,streetHead.max.z+.5-crown.min.z);
    if(crown.intersectsBox(deckHead))dx=Math.max(dx,deckHead.max.x+.5-crown.min.x);
    if(!dx&&!dz)continue;
    for(const layer of layers){
      layer.getMatrixAt(i,matrix);matrix.elements[12]+=dx;matrix.elements[14]+=dz;
      layer.setMatrixAt(i,matrix);layer.instanceMatrix.needsUpdate=true;
    }
  }
  props.addCangbaiKerbs(batch('upper'));
  const decor=await dressInterior(T,W,props,scene,design,batch);
  // A single atlas holds every bay number and wayfinding panel.
  const canvas=document.createElement('canvas'), cols=4,w=512,h=96;
  canvas.width=cols*w;canvas.height=Math.ceil(signs.length/cols)*h;
  const ctx=canvas.getContext('2d');ctx.textAlign='center';ctx.textBaseline='middle';
  const buffers=new Map();
  signs.forEach((s,i)=>{
    const cx=i%cols*w,cy=Math.floor(i/cols)*h;
    const carved=s.carved;
    ctx.fillStyle=s.text.startsWith('沧白路  CANGBAI')?'#164c80':'#432317';if(!carved)ctx.fillRect(cx,cy,w,h);ctx.fillStyle=s.text.startsWith('沧白路  CANGBAI')?'#ffffff':'#ffd58a';ctx.font='bold 57px sans-serif';if(carved){ctx.fillStyle='#b6a79a';ctx.fillText(s.text,cx+w/2+2,cy+h/2+2,w-22);ctx.fillStyle=(s.rubric||['重','庆'].includes(s.text))?'#e13122':'#6a211b';}
    ctx.fillText(s.text,cx+w/2,cy+h/2,w-22);
    // A single carved glyph uses a square UV crop. The horizontal signboard
    // atlas otherwise squeezes it to a narrow stripe on each drum or cliff tile.
    const glyph=carved&&[...s.text].length===1,span=glyph?82:w;
    if(!buffers.has(s.group))buffers.set(s.group,{v:[],u:[]});const {v,u}=buffers.get(s.group);
    for(const back of (carved?[false]:[false,true]))for(const [uCoord,dy] of [[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){
      const dx=back?1-uCoord:uCoord, depth=back?-.018:0;
      v.push(s.x+(dx-.5)*s.w*Math.cos(s.angle)+depth*Math.sin(s.angle),
        s.y+(dy-.5)*s.h,s.z-(dx-.5)*s.w*Math.sin(s.angle)+depth*Math.cos(s.angle));
      u.push((cx+(w-span)/2+1+uCoord*(span-2))/canvas.width,1-(cy+1+(1-dy)*(h-2))/canvas.height);
    }
  });
  const atlas=new T.CanvasTexture(canvas);atlas.colorSpace=T.SRGBColorSpace;
  const signMat=new T.MeshBasicMaterial({map:atlas,alphaTest:.22,side:T.DoubleSide});cameraClearance(signMat,true);signMat.color.setScalar(2.5);
  for(const [name,{v,u}] of buffers){
    const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));
    // The normal pass needs real normals even for an unlit atlas.
    g.computeVertexNormals();const board=new T.Mesh(g,signMat);board.name='wayfinding';batch(name).add(board);
  }
  // Look up nearby drawn fittings for the third-person boom. InstancedMesh.raycast
  // normally tests every instance in a batch, including shops several floors away.
  const cells=new Map(),bounds=new T.Box3();
  const key=(x,y,z)=>x+','+y+','+z;
  function addCameraMesh(mesh) {
    if(!mesh.geometry.boundingBox) mesh.geometry.computeBoundingBox();
    bounds.copy(mesh.geometry.boundingBox).applyMatrix4(mesh.matrixWorld);
    mesh.userData.boomBounds=bounds.clone();
    // Expand each bounding box by the maximum boom length before binning it.
    for(let x=Math.floor((bounds.min.x-5)/8);x<=Math.floor((bounds.max.x+5)/8);x++)
      for(let y=Math.floor((bounds.min.y-5)/8);y<=Math.floor((bounds.max.y+5)/8);y++)
        for(let z=Math.floor((bounds.min.z-5)/8);z<=Math.floor((bounds.max.z+5)/8);z++){
          const k=key(x,y,z);if(!cells.has(k))cells.set(k,[]);cells.get(k).push(mesh);
        }
  }
  for(const g of batches.values()){
    g.updateMatrixWorld(true);
    g.traverse(m=>{
      if(!m.isMesh)return;
      if(!m.isInstancedMesh){addCameraMesh(m);return;}
      for(let i=0;i<m.count;i++){
        const proxy=new T.Mesh(m.geometry,m.material);
        m.getMatrixAt(i,proxy.matrixWorld);proxy.matrixWorld.premultiply(m.matrixWorld);
        addCameraMesh(proxy);
      }
    });
  }
  // The old shell still frames the 1F timber doors and the 4F stone gallery.
  // Index the triangles around each mouth so the boom also sees these original walls.
  for(const [name,passages] of [['hyd_wood',['1F-pass-0','1F-pass-2']],['lmY_stone',['4F-pass-0','4F-pass-1']]]){
    const mesh=W.hydMeshes.find(m=>m.name===name);
    if(!mesh)continue;
    const geometry=replacements.find(([m])=>m===mesh)?.[1]??mesh.geometry;
    const pos=geometry.attributes.position,ix=geometry.index,points=[new T.Vector3(),new T.Vector3(),new T.Vector3()];
    const entrances=design.rooms.filter(r=>passages.includes(r.f.id)).map(r=>({
      box:new T.Box3(new T.Vector3(r.a-5,r.f.y-1,r.c-6),new T.Vector3(r.b+5,r.f.y+7,r.c+5)),vertices:[]
    }));
    const triBox=new T.Box3();
    for(let i=0;i<(ix?.count??pos.count);i+=3){
      for(let j=0;j<3;j++)points[j].fromBufferAttribute(pos,ix?ix.getX(i+j):i+j);
      triBox.setFromPoints(points);
      for(const entry of entrances)if(entry.box.intersectsBox(triBox))
        for(const v of points)entry.vertices.push(v.x,v.y,v.z);
    }
    for(const {vertices} of entrances)if(vertices.length){
      const g=new T.BufferGeometry();
      g.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
      addCameraMesh(new T.Mesh(g,mesh.material));
    }
  }
  const empty=[];
  // When a visitor stops to look, the camera boom keeps asking exactly the
  // same ray against stationary fittings. Moving actors use the live nav test.
  function stationaryRays(meshes){
    const probe=new T.Object3D(),ray=new T.Ray(),hits=[];
    let mask,near,far;
    probe.layers.enableAll();
    probe.raycast=(query,out)=>{
      if(mask!==query.layers.mask || near!==query.near || far!==query.far || !ray.equals(query.ray)){
        mask=query.layers.mask;near=query.near;far=query.far;ray.copy(query.ray);
        hits.length=0;query.intersectObjects(meshes,false,hits);
      }
      for(const hit of hits)out.push(hit);
    };
    return [probe];
  }
  let lastX,lastY,lastZ,nearbyMeshes,stationary;
  W.hydCameraMeshes=(x,y,z,raw=false)=>{
    if(x===lastX && y===lastY && z===lastZ){
      if(raw)return nearbyMeshes;
      if(!nearbyMeshes.length)return empty;
      return stationary??=stationaryRays(nearbyMeshes);
    }
    stationary=null;
    const bin=cells.get(key(Math.floor(x/8),Math.floor(y/8),Math.floor(z/8)));
    if(!bin)return empty;
    lastX=x;lastY=y;lastZ=z;
    return nearbyMeshes=bin.filter(mesh=>{
      const {min,max}=mesh.userData.boomBounds;
      const dx=Math.max(min.x-x,0,x-max.x),dy=Math.max(min.y-y,0,y-max.y),dz=Math.max(min.z-z,0,z-max.z);
      return dx*dx+dy*dy+dz*dz<=25;
    });
  };
  const cars=[], upper=batch('upper'),traffic=batch('traffic');
  for(let i=0;i<9;i++){
    const g=new T.Group();buildCar(g,i>=6?0xe6b322:[0x6a777c,0xddd9cf,0x773f36][i%3],{model:i%3===1?'car_b_lo':'car_a_lo',taxi:i>=6});
    const dir=i%2?-1:1;
    g.rotation.y=(i>=6?1:dir)*Math.PI/2;g.position.set(taxis[i-6]||0,54.025,i>=6?499:dir>0?494:497.02);traffic.add(g);if(i<6)cars.push({g,i});
  }
  // Hidden groups must also leave the scene traversal used by the normal,
  // shadow and reflection passes. The geometry remains cached for re-entry.
  function display(g,show){
    if(show && !g.parent)scene.add(g);
    else if(!show && g.parent)g.removeFromParent();
  }
  for(const [mesh,geometry] of replacements)mesh.geometry=geometry;
  W.hydRiverFrontage?.removeFromParent();
  for(const group of batches.values())if(group!==traffic)
    for(const mesh of group.children)if(mesh.material && !mesh.material.transparent)mesh.renderOrder=-1;
  W.cangbaiCars=cars.map(c=>c.g);
  // Long rows of shops have loose bounding spheres. Their static world boxes
  // reject fittings behind a walking camera without submitting the whole row.
  const viewBoxes=[],frustum=new T.Frustum(),viewMatrix=new T.Matrix4();
  for(const [name,group] of batches){
    if(name==='traffic')continue;
    for(const mesh of group.children){
      if(!mesh.isMesh || mesh.castShadow || mesh.layers.mask!==1)continue;
      const bound=new T.Box3().setFromObject(mesh).expandByScalar(.70);
      if(!bound.isEmpty())viewBoxes.push([mesh,bound]);
    }
  }
  let previousForeground=null;
  return (p,t,dt,walker)=>{

    decor.update(signMat);
    const camera=window.__camera;
    if(camera){
      camera.updateWorldMatrix(true,false);
      frustum.setFromProjectionMatrix(viewMatrix.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));
      for(const [mesh,bound] of viewBoxes)mesh.visible=frustum.intersectsBox(bound);
    }
    // Close opaque walls and floors fill the depth buffer before distant city shaders run.
    const foreground=walker && (walker.y>52 && walker.z>488 ? upper :
      walker.z>462 && walker.z<478 && walker.y<23 ? batches.get(walker.y<12?'inside1':'inside4') : null);
    if(foreground!==previousForeground){
      for(const [group,order] of [[previousForeground,-1],[foreground,-2]]) if(group)
        for(const mesh of group.children) if(mesh.material && !mesh.material.transparent) mesh.renderOrder=order;
      previousForeground=foreground;
    }
    // Outside the shop and stair envelope, the river-facing details occupy very
    // few pixels. Return to the two exterior shell draws used at cold start.
    const facadeDistance=Math.hypot(Math.max(169-p.x,0,p.x-315),Math.max(449-p.z,0,p.z-504));
    const distant=!!W.hydRiverFrontage && !walker && facadeDistance>30 && p.y<49;
    if(W.hydRiverFrontage)display(W.hydRiverFrontage,distant);
    const near=Math.hypot(Math.max(134-p.x,0,p.x-314),Math.max(450-p.z,0,p.z-504))<=205;
    for(const [level,elev] of levels){
      const g=batches.get('inside'+level);
      display(g,near && !distant && Math.abs(p.y-elev-2)<(level===1?6.8:9) && p.z>438 && p.x>(level===1?162:level===4?174:209) && p.x<(level<=4?281:270));
    }
    const enclosed=walker && ((walker.y<11 && walker.z>470 && walker.z<488) ||
      (walker.y>52 && walker.z>491));
    display(batches.get('outside'),!enclosed && !distant);
    display(batches.get('front4'),!enclosed && !distant);
    display(batches.get('outDetails'),!enclosed && !distant && p.z>405 && p.z<506 && p.x>120 && p.x<335);
    display(batches.get('shaft'),near && p.z>477 && p.z<497 && p.x>215 && p.x<245);
    // From the river the terrace and road are behind the original ridgeline.
    const showUpper=near && (p.y>48 || p.z>485);
    display(upper,showUpper);display(traffic,showUpper);
    const reduced=window.__adapt?.density<1;
    if(showUpper)traffic.children.forEach((g,i)=>{g.visible=!reduced || i%2===0;});
    if(showUpper)for(const c of cars){
      if(!c.g.visible)continue;
      const {g,i}=c;
      if(!walker || Math.abs(walker.y-54)>2) {c.time=t;c.speed=5.4;}
      else {
        c.time??=t;const pose=trafficAt(i,c.time),sn=Math.sin(pose.yaw),cs=Math.cos(pose.yaw);
        let gap=Infinity;
        function ahead(x,z,clearance) {
          const dx=x-pose.x,dz=z-pose.z,along=dx*sn+dz*cs;
          if(along>=0 && Math.abs(dx*cs-dz*sn)<1.5) gap=Math.min(gap,along-clearance);
        }
        ahead(walker.x,walker.z,2.9);
        for(const other of cars) if(other!==c && other.g.visible) ahead(other.g.position.x,other.g.position.z,5.1);
        const goal=Math.min(5.4,Math.sqrt(6*Math.max(0,gap)));
        c.speed=Math.min((c.speed??5.4)+2*dt,goal);
        c.time+=Math.min(c.speed*dt,Math.max(0,gap))/5.4;
      }
      const pose=trafficAt(i,c.time);g.position.set(pose.x,54.025,pose.z);g.rotation.y=pose.yaw;
    }
  };
}
