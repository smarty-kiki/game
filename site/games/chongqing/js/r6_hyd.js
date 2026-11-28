// Walk-scale Hongyadong fittings. Positions, ramp planes and furniture footprints
// are in the same metre grid as the four streamed floors.
const base=7.65, terraceY=54, statue={x:305.85,z:479.49};
const bridge={left:171.70,right:177.82,front:454.07,back:455.20};
const types=[
 ['雾巷锅坊','九格牛油锅','手切黄牛肉','鲜毛肚',0x853e32],
 ['石梯面馆','豌杂小面','红烧牛肉面','青菜小面',0x536757],
 ['窄巷粉摊','手打酸辣粉','花生脆哨','红薯鲜粉',0x896443],
 ['桥影串铺','冷锅串串','椒麻笋尖','香菇豆干',0x7a463e],
 ['山涧凉铺','桂花冰粉','红糖凉糕','山楂碎冰',0x537b78],
 ['半坡茶坊','盖碗沱茶','茉莉毛峰','陈皮清茶',0x586448],
 ['石坎山货','山城麻花','花椒豆干','手炒胡豆',0x77583d]
];
const stone=0x95928a, pale=0xb7aea0, wood=0x70412d, dark=0x452c23, gold=0xb08b58, iron=0x393b37;
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const rect=(a,b,c,d)=>[[a,c],[b,c],[b,d],[a,d]];
function rng(seed){return ()=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296;};}
const bridgeTop=x=>base+.30-.09*Math.sin(Math.PI*clamp((x-bridge.left)/(bridge.right-bridge.left),0,1));
const gateRamp={a:224.25,b:225.23,c:451.45,d:455.05};
function gateHeight(z){return .30*clamp((z-gateRamp.c)/(gateRamp.d-gateRamp.c),0,1);}
function baySeats(shops){
 return shops.filter(s=>s.level===4&&s.side<0).map(s=>({x:s.x+.49,z:s.z-1.12,y:s.y}));
}
// The old taxi proxies are superseded by moving cars. Replace the landmark
// and pool proxies here, before registerHyd bins the downloaded data.
export function fitNavigation(data,live=true){
 if(live)data.boxes=data.boxes.filter(b=>!(b.z===499&&[162,172,182].includes(b.x)&&b.y0===54));
 if(data.floors.some(f=>f.id==='r6b-deck-0'))return;
 // The low footbridge uses the western three metres of the surveyed plaza.
 const plaza=data.floors.find(f=>f.id==='1F-falls-plaza');
 if(plaza)for(const p of plaza.poly)if(p[0]===174)p[0]=170.30;
 for(const wall of data.walls)if(wall.y0===7.57&&wall.y1===8.77){
  for(const p of [wall.a,wall.b])if(p[0]===174&&[451,457].includes(p[1]))p[0]=170.30;
 }
 const drum=data.boxes.find(b=>b.x===175.7&&b.z===455.1);
 if(drum){drum.x=172.34;drum.z=452.49;}

 data.boxes=data.boxes.filter(b=>!(b.x===306&&b.z===483&&b.y0===54) && !(b.x===174.61&&b.z===456));
 const solid=(x,z,w,d,y,h)=>data.boxes.push({x,z,hw:w/2,hd:d/2,yaw:0,y0:y,y1:y+h});
 const floor=(id,a,b,c,d,y,gx=0,gz=0)=>data.floors.push({id:'r6b-'+id,poly:rect(a,b,c,d),...(gx||gz?{plane:{x:a,z:c,y,gx,gz}}:{y})});
 const {left,right,front,back}=bridge;
 for(let i=0;i<8;i++){
  const a=left+(right-left)*i/8,b=left+(right-left)*(i+1)/8;
  floor('deck-'+i,a,b,front,back,bridgeTop(a),(bridgeTop(b)-bridgeTop(a))/(b-a));
 }
 for(const z of [front,back])data.walls.push({a:[left,z],b:[right,z],y0:base+.18,y1:base+1.43});
 for(const [i,x] of [left-.32,right].entries())floor('deck-step-'+i,x,x+.32,front,back,base+.15);
 solid(174.60,456.12,5.44,1.72,base,1.10);
 solid(174.68,453.10,2.14,.47,base,1.53);
 for(let k=0;k<3;k++){
  const {x,z}=statue,w=4.40-k*.48,d=2.82-k*.42;
  floor('sculpture-step-'+k,x-w/2,x+w/2,z-d/2,z+d/2,terraceY+.15*(k+1));
 }
 // The lower pavilions jut towards the approach. A single bounding box
 // would occupy the empty strip behind them where people pass the rail.
 solid(statue.x,statue.z-.02,2.78,1.26,terraceY+.44,4.66);
 solid(statue.x-1.02,statue.z+.61,1.01,.90,terraceY+.44,1.62);
 solid(statue.x+.87,statue.z+.54,.94,.78,terraceY+.44,1.82);
 for(const x of [298.82,313.12])solid(x,483.6,.92,2.35,terraceY,.78);
 for(const [x,z,r] of [[311.36,478.75,.29],[303.40,484.95,.26]])data.cyls.push({x,z,r,y0:54,y1:55.65});
 for(const x of [220.70,225.30])solid(x,453.60,.12,1.79,base,2.27);
 for(const x of [219.10,226.90])solid(x,450.55,.76,.86,base,1.3);
 const {a,b,c,d}=gateRamp;
 floor('gate-ramp',a,b,c,d,base,0,.30/(d-c));
 floor('gate-steps',220.84,a,d-.62,d-.31,base+.15);
 floor('gate-threshold',220.84,a,d-.31,d,base+.30);
 floor('gate-landing',220.84,b,d,d+.32,base+.30);
 floor('gate-inner-ramp',220.84,b,d+.32,d+3.92,base+.30,0,-.30/3.60);
 for(const f of data.floors.filter(f=>f.id.startsWith('r6b-gate-'))){
  const ceiling=f.id==='r6b-gate-inner-ramp'||f.id==='r6b-gate-landing'?base+4.2:base+4.6;
  data.zones.push({id:f.id,poly:f.poly,y0:base-.15,y1:ceiling,ceil:ceiling,indoor:true});
 }
 for(const f of data.floors.filter(f=>/^4F-shop-\d+$/.test(f.id))){
  const xs=f.poly.map(p=>p[0]),zs=f.poly.map(p=>p[1]);
  if(Math.max(...zs)>463.1)continue;
  const x=(Math.min(...xs)+Math.max(...xs))/2+.49,z=461.88;
  solid(x,z,.70,.54,19.5,.76);solid(x-.65,z,.36,.48,19.5,.45);
 }
}

function makeGrain(T,size,type){
 const rand=rng(137+type),bytes=new Uint8Array(size*size*4);
 const fields=[8,32,128].map(n=>({n,v:Float32Array.from({length:n*n},rand)}));
 function noise(field,u,v){
  const {n,v:values}=field,x=u*n,y=v*n,i=Math.floor(x),j=Math.floor(y);
  const a=x-i,b=y-j,at=(dx,dy)=>values[((i+dx)%n+n)%n+n*(((j+dy)%n+n)%n)];
  return (at(0,0)*(1-a)+at(1,0)*a)*(1-b)+(at(0,1)*(1-a)+at(1,1)*a)*b;
 }
 for(let y=0;y<size;y++)for(let x=0;x<size;x++){
  const u=x/size,v=y/size,n=noise(fields[0],u,v),m=noise(fields[1],u,v),f=noise(fields[2],u,v);
  const grain=type===1?Math.abs(Math.sin(2*Math.PI*(u*37+.95*n+.24*m))):0;
  const g=clamp(Math.round(172+39*n+24*m+24*f+(rand()-.5)*24-grain*38),70,255);
  const i=(y*size+x)*4;bytes[i]=g;bytes[i+1]=g;bytes[i+2]=g;bytes[i+3]=255;
 }
 const t=new T.DataTexture(bytes,size,size);t.wrapS=t.wrapT=T.RepeatWrapping;
 t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.needsUpdate=true;return t;
}
function prism(T,points,rings){
 // Clockwise in plan when seen from above. Each ring is [height,scale,dx,dz].
 const v=[],ix=[],n=points.length;
 const ring=rings.map(([h,s,dx=0,dz=0])=>points.map(([x,z])=>[x*s+dx,h,z*s+dz]));
 // Share the diagonal of each quad. Distinct faces keep their own normal
 // and metre projection at broken edges, including the top and bottom caps.
 for(let j=0;j<ring.length-1;j++)for(let i=0;i<n;i++){
  const k=(i+1)%n,start=v.length/3;
  v.push(...ring[j][i],...ring[j+1][i],...ring[j][k],...ring[j+1][k]);
  ix.push(start,start+1,start+2,start+2,start+1,start+3);
 }
 for(const top of [false,true]){
  const start=v.length/3;
  for(const p of ring[top?ring.length-1:0])v.push(...p);
  for(let i=1;i<n-1;i++)ix.push(start,start+(top?i+1:i),start+(top?i:i+1));
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);
 g.computeVertexNormals();return g;
}
function labelAtlas(T,low){
 const w=low?384:768,h=w/6,cols=2,rows=32;
 const c=document.createElement('canvas');c.width=w*cols;c.height=h*rows;
 const ctx=c.getContext('2d'),cells=new Map();
 function get(title,sub='',bg='#332b25',fg='#f7d89b'){
  const key=[title,sub,bg,fg].join('|');if(cells.has(key))return cells.get(key);
  const n=cells.size,x=(n%cols)*w,y=Math.floor(n/cols)*h,p=h*.065;
  if(n>=cols*rows)throw Error('Hongyadong sign atlas is full');
  ctx.fillStyle=bg;ctx.fillRect(x,y,w,h);ctx.strokeStyle=fg;ctx.lineWidth=p*.34;
  ctx.strokeRect(x+p*1.4,y+p,w-p*2.8,h-p*2);
  for(const sx of [1,-1])for(const sy of [1,-1]){
   ctx.save();ctx.translate(x+(sx===1?p*2:w-p*2),y+(sy===1?p*1.55:h-p*1.55));ctx.scale(sx,sy);
   ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(p*1.4,0);ctx.lineTo(p*1.4,p);ctx.lineTo(0,p);ctx.lineTo(0,p*2.2);ctx.stroke();ctx.restore();
  }
  ctx.textAlign='center';ctx.textBaseline='middle';
  const dish=types.findIndex(t=>t[1]===title),textX=x+w*(dish<0?.5:.44);
  if(dish>=0){
   const cx=x+w*.835,cy=y+h*.48,r=h*.32;
   ctx.fillStyle='#805636';ctx.beginPath();ctx.ellipse(cx,cy+2,r*1.39,r*.86,0,0,Math.PI*2);ctx.fill();
   ctx.fillStyle='#f4e3b9';ctx.beginPath();ctx.ellipse(cx,cy,r*1.32,r*.82,0,0,Math.PI*2);ctx.fill();
   ctx.fillStyle=['#993c1c','#bd8540','#9a5532','#a44e28','#b77f58','#927648','#a77346'][dish];
   ctx.beginPath();ctx.ellipse(cx,cy,r*1.11,r*.64,0,0,Math.PI*2);ctx.fill();
   for(let k=0;k<30;k++){
    const a=k*2.399,u=Math.sqrt((k+.5)/30)*r;
    ctx.fillStyle=['#cf854b','#5a7044','#e3b47b','#823d25'][k%4];ctx.beginPath();
    ctx.ellipse(cx+u*Math.cos(a),cy+.53*u*Math.sin(a),r*.13,r*.058,a,0,Math.PI*2);ctx.fill();
   }
  }
  ctx.font='bold '+h*(sub?.52:.67)+'px "Noto Serif CJK SC","Songti SC",serif';
  ctx.fillStyle='#281c17';ctx.fillText(title,textX+1,y+h*(sub?.405:.53)+2,w*.89);
  ctx.fillStyle=fg;ctx.fillText(title,textX,y+h*(sub?.405:.53),w*.89);
  if(sub){ctx.font=h*.195+'px sans-serif';ctx.fillText(sub,textX,y+h*.78,w*.91);}
  const uv=[(x+1)/c.width,1-(y+h-1)/c.height,(x+w-1)/c.width,1-(y+1)/c.height];
  cells.set(key,uv);return uv;
 }
 const tex=new T.CanvasTexture(c);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=low?2:8;
 return {get,tex};
}
// The legacy menus contain no tea or local-goods price cards. Paint those eight
// cards separately so the text beside each dish matches what is on the counter.
function teaAndSnacks(T,low){
 const tile=low?160:320,c=document.createElement('canvas');c.width=4*tile;c.height=2*tile;
 const ctx=c.getContext('2d'),rand=rng(8204);
 const cards=[['沱茶','12'],['茉莉毛峰','15'],['陈皮清茶','16'],['配茶麻花','8'],
  ['山城麻花','10'],['花椒豆干','12'],['手炒胡豆','8'],['椒盐花生','8']];
 function oval(x,y,w,h,col,a=0){ctx.fillStyle=col;ctx.beginPath();ctx.ellipse(x,y,w,h,a,0,Math.PI*2);ctx.fill();}
 cards.forEach(([title,price],i)=>{
  ctx.save();ctx.translate(i%4*tile,Math.floor(i/4)*tile);ctx.scale(tile/256,tile/256);
  ctx.fillStyle=i<4?'#21785a':'#a83e1e';ctx.fillRect(0,0,256,256);
  for(let k=0;k<450;k++){ctx.fillStyle=k%2?'rgba(255,232,182,.14)':'rgba(40,17,8,.23)';ctx.fillRect(rand()*255,rand()*255,1+3*rand(),1.5);}
  ctx.strokeStyle='#d6ab60';ctx.lineWidth=3;ctx.strokeRect(4,4,248,248);
  oval(129,148,85,29,'#4c3427');oval(127,139,89,31,'#c9a96f');oval(127,135,84,28,'#f0ddaf');
  oval(127,133,75,22,'#7d9690');oval(127,132,69,18,'#e9d9ac');
  if(i<3){
   for(let k=0;k<29;k++){const v=k/28;oval(123,136-v*44,31+v*27,14+v*5,k%7===0?'#728f91':k%5===0?'#ddd7b8':'#e4ddb9');}
   oval(123,90,59,21,'#3c6690');oval(123,89,55,18,'#fff1c7');oval(123,91,49,14,['#894a21','#aba04e','#b76629'][i]);
   for(let k=0;k<7;k++)oval(95+k*8,90+Math.sin(k)*4,4,1.5,i===1?'#4e653c':'#e4ac5d',k);
   oval(177,112,31,12,'#72918b',-.43);oval(178,109,30,11,'#f8e8c2',-.43);oval(177,101,8,4,'#3e6682',-.43);
   for(let k=0;k<7;k++)oval(88+k*11,118+Math.sin(k*.6)*4,3.7,2.4,'#547e9b',k);
  }else if(i===3||i===4){
   for(let j=0;j<5;j++)for(let k=0;k<13;k++){
    const x=76+j*18+k*2.2,y=144-k*5+j%2*3;
    oval(x,y,8.3,4.8,'#9c5528',-.7);oval(x-2,y-2.4,6.5,4.0,k%2?'#e0a451':'#f1c66f',.75);
   }
  }else{
   for(let k=0;k<47;k++){
    const a=k*2.4,r=Math.sqrt((k+.5)/47),x=128+Math.cos(a)*r*66,y=123+Math.sin(a)*r*17-(1-r)*23;
    if(i===5){ctx.fillStyle=k%2?'#ac5c35':'#d08950';ctx.fillRect(x-9,y-5,17,10);ctx.fillStyle='#87482b';ctx.fillRect(x-9,y+3,17,3);}
    else{oval(x,y,9,5,i===6?'#ae884b':'#cc8b5e',a);oval(x-2,y-1.6,4,1.6,'#edd195',a);}
   }
  }
  ctx.textAlign='center';ctx.font='bold 33px serif';ctx.fillStyle='#fff0c3';ctx.fillText(title,128,43,225);
  ctx.fillStyle='#f3c778';ctx.fillRect(18,179,220,2);ctx.font='bold 34px serif';ctx.fillText(price+' 元',128,221);
  ctx.restore();
 });
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=low?2:8;return t;
}

// Chili oil has broken pools of clear amber fat on a much deeper red broth.
// Paint the marbling and flecks once. The polished surface responds to scene light.
function chiliOil(T,low){
 const size=low?256:512,c=document.createElement('canvas');c.width=c.height=size;
 const ctx=c.getContext('2d'),rand=rng(44270),im=ctx.createImageData?ctx.createImageData(size,size):null;
 const fields=[8,23,64].map(n=>({n,data:Array.from({length:n*n},rand)}));
 function field({n,data},x,y){
  const xx=x*n,yy=y*n,i=Math.floor(xx),j=Math.floor(yy);
  const u=xx-i,v=yy-j,s=u*u*(3-2*u),t=v*v*(3-2*v);
  const f=(a,b)=>data[((i+a)%n+n)%n+n*(((j+b)%n+n)%n)];
  return (f(0,0)*(1-s)+f(1,0)*s)*(1-t)+(f(0,1)*(1-s)+f(1,1)*s)*t;
 }
 if(im){
  for(let y=0;y<size;y++)for(let x=0;x<size;x++){
   const u=x/size,v=y/size,a=field(fields[0],u,v);
   const b=field(fields[1],u+.082*a,v-.097*a),grain=field(fields[2],u,v);
   const amber=clamp((b+.35*a-.72)*3.7,0,1),i=(y*size+x)*4;
   im.data[i]=132+40*a+30*b+33*amber;im.data[i+1]=21+13*a+13*b+49*amber;im.data[i+2]=9+4*grain+7*amber;im.data[i+3]=255;
  }
  ctx.putImageData(im,0,0);
 }
 for(let j=0;j<460;j++){
  const x=rand()*size,y=rand()*size,r=size*(.0018+.012*rand()**2),angle=rand()*Math.PI;
  ctx.fillStyle=j%5?'rgba(245,118,30,.56)':'rgba(75,22,12,.72)';
  ctx.beginPath();ctx.ellipse(x,y,r*1.25,r*.76,angle,0,Math.PI*2);ctx.fill();
  if(j%4===0){
   ctx.strokeStyle='rgba(255,193,94,.65)';ctx.lineWidth=Math.max(.6,r*.19);
   ctx.beginPath();ctx.ellipse(x,y,r,r*.56,angle,3.37,4.92);ctx.stroke();
  }
 }
 const tex=new T.CanvasTexture(c);tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=low?2:8;
 return tex;
}

// Shared ring profiles allow a crock, a glazed bowl and a cured pepper to use
// the same instanced draw. The profile table also carries the actual surface normals.
function marketStock(T,low,night){
 const kinds={
  bottle:[[0,0],[.33,0],[.37,.06],[.37,.65],[.32,.73],[.14,.82],[.13,.91],[.16,.92],[.16,.99],[0,1]],
  bowl:[[0,0],[.22,0],[.24,.09],[.34,.27],[.48,.78],[.50,.94],[.48,1],[.44,.90],[.32,.38],[0,.22]],
  basket:[[0,0],[.46,0],[.50,.07],[.47,.14],[.48,.76],[.50,.84],[.50,.95],[.46,1],[.43,.79],[0,.78]],
  jar:[[0,0],[.33,0],[.43,.10],[.48,.50],[.43,.74],[.34,.82],[.36,.87],[.39,.91],[.37,1],[0,1]],
  tin:[[0,0],[.43,0],[.48,.04],[.46,.10],[.46,.78],[.48,.80],[.49,.94],[.47,1],[.40,1],[0,1]],
  chili:[[0,0],[.07,.04],[.24,.20],[.39,.43],[.46,.66],[.41,.79],[.28,.84],[.10,.87],[.064,.97],[0,1]],
  link:[[0,0],[.07,.03],[.32,.10],[.47,.19],[.50,.58],[.46,.75],[.33,.89],[.11,.96],[.09,.99],[0,1]],
  skewer:[[0,0],[.06,.01],[.065,.20],[.33,.23],[.47,.38],[.32,.54],[.43,.57],[.37,.68],[.045,.71],[.02,1]],
  bun:[[0,0],[.30,.02],[.46,.13],[.50,.41],[.46,.65],[.38,.80],[.29,.90],[.14,.97],[.08,.95],[0,.96]],
  cup:[[0,0],[.27,0],[.31,.09],[.37,.40],[.46,.88],[.48,.97],[.46,1],[.42,.93],[.30,.23],[0,.16]],
  ginger:[[0,0],[.25,.05],[.45,.21],[.50,.36],[.46,.55],[.38,.64],[.35,.78],[.27,.91],[.14,.99],[0,1]],
  flask:[[0,0],[.36,0],[.41,.08],[.45,.40],[.43,.70],[.27,.78],[.16,.84],[.16,.93],[.20,.98],[0,1]]
 };
 const names=Object.keys(kinds),rings=10,profile=new Uint8Array(names.length*rings*4);
 for(const [i,key] of names.entries()){
  const points=kinds[key];
  points.forEach(([r,h],j)=>{
   const [r0,h0]=points[Math.max(0,j-1)],[r1,h1]=points[Math.min(rings-1,j+1)],n=Math.hypot(h1-h0,r1-r0)||1;
   profile.set([Math.round(510*r),Math.round(255*h),Math.round(127.5*(1+(h1-h0)/n)),Math.round(127.5*(1-(r1-r0)/n))],4*(i*rings+j));
  });
 }
 const lookup=Float32Array.from(profile,byte=>byte/255);
 const c=document.createElement('canvas'),tw=low?128:256,th=tw/2;
 c.width=tw*4;c.height=th*4;const ctx=c.getContext('2d'),rand=rng(1029);
 const paint=['#38854e','#fff2cf','#ce9851','#9b4c28','#bc3b25','#f44020','#a63c22','#ebc68a','#f5d59d','#f3eacb','#efb457','#b68435'];
 for(const [k,key] of names.entries()){
  ctx.save();ctx.translate(k%4*tw,Math.floor(k/4)*th);ctx.scale(tw/256,th/128);
  ctx.fillStyle=paint[k];ctx.fillRect(0,0,256,128);
  for(let j=0;j<180;j++){ctx.fillStyle=j%3?'rgba(255,236,165,.10)':'rgba(52,24,11,.16)';ctx.fillRect(rand()*254,rand()*127,1+4*rand(),1+2*rand());}
  const band=(a,b,col)=>{ctx.fillStyle=col;ctx.fillRect(0,a,256,b);};
  if(['jar','tin','bottle','flask'].includes(key)){
   band(0,12,key==='bottle'?'#d94c24':'#d3a14d');band(13,3,'#5c3324');
   band(45,43,key==='jar'?'#d99c4f':'#f6e1a2');band(48,3,'#a43420');band(82,3,'#ae3921');
   ctx.fillStyle='#9a251a';ctx.font='bold 22px serif';ctx.textAlign='center';
   const word={jar:'山椒',tin:'手作',bottle:'山泉',flask:'花露'}[key];
   for(let j=0;j<4;j++)ctx.fillText(word,32+j*64,74);
  }else if(key==='bowl'||key==='cup'){
   band(2,5,'#283e84');band(10,3,'#678ba6');band(31,3,'#4e719c');band(108,5,'#496184');
   for(let j=0;j<12;j++)for(let i=0;i<5;i++){
    const a=i*2*Math.PI/5;ctx.fillStyle=i%2?'#708eac':'#364e86';ctx.beginPath();ctx.ellipse(j*22+6+4*Math.cos(a),60+4*Math.sin(a),3.3,2.3,a,0,Math.PI*2);ctx.fill();
   }
  }else if(key==='basket'){
   for(let j=0;j<38;j++){ctx.strokeStyle=j%2?'#ae7337':'#edd398';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(j*8,0);ctx.lineTo(j*8-8,128);ctx.stroke();}
   for(const j of [7,20,100,116]){band(j,6,'#845226');band(j,2,'#ecd197');}
  }else if(key==='chili'){band(0,22,'#748544');}
  else if(key==='link'){band(0,9,'#d4ab72');band(119,9,'#e1ba7d');}
  else if(key==='skewer'){
   band(37,67,'#b05a32');band(62,4,'#793c24');
   for(let j=0;j<95;j++){ctx.fillStyle=j%4?'#8a432a':'#c78f4f';ctx.fillRect(rand()*256,39+rand()*63,2+rand()*4,1+rand()*2);}
  }
  ctx.restore();
 }
 const atlas=new T.CanvasTexture(c);atlas.colorSpace=T.SRGBColorSpace;atlas.anisotropy=low?2:4;
 const pos=[],uv=[],idx=[],sides=low?7:10;
 for(let j=0;j<rings;j++)for(let i=0;i<=sides;i++){
  const a=2*Math.PI*i/sides;pos.push(Math.sin(a)*.5,j/(rings-1),Math.cos(a)*.5);uv.push(i/sides,j/(rings-1));
  if(j+1<rings&&i<sides){const k=j*(sides+1)+i;idx.push(k,k+1,k+sides+1,k+1,k+sides+2,k+sides+1);}
 }
 const baseGeo=new T.BufferGeometry();baseGeo.setAttribute('position',new T.Float32BufferAttribute(pos,3));baseGeo.setAttribute('uv',new T.Float32BufferAttribute(uv,2));// Share vertices between both LODs. The smaller silhouette needs half as
 // many spokes, but keeps the lip, the bottle shoulder and every piece of stock.
 const fineCount=idx.length,coarse=[];
 const spokes=Array.from({length:Math.ceil(sides/2)},(_,i)=>i*2).concat(sides);
 for(let j=0;j+1<rings;j++)for(let k=0;k+1<spokes.length;k++){
  const a=j*(sides+1)+spokes[k],b=j*(sides+1)+spokes[k+1];coarse.push(a,b,a+sides+1,b,b+sides+1,a+sides+1);
 }
 baseGeo.setIndex(idx.concat(coarse));baseGeo.setDrawRange(0,fineCount);
 baseGeo.setAttribute('normal',new T.Float32BufferAttribute(pos.map((v,i)=>i%3===1?0:v*2),3));
 const mat=new T.ShaderMaterial({uniforms:{profiles:{value:lookup},labels:{value:atlas},evening:night},
  vertexShader:`attribute vec2 stock; varying vec2 labelUv; varying vec3 lightTint; uniform vec4 profiles[120]; uniform float evening;
  void main(){vec4 p=profiles[int(stock.x)*10+int(uv.y*9.+.5)];
   vec3 v=vec3(position.x*p.r,p.g,position.z*p.r);
   if(stock.x==5.||stock.x==6.)v.x+=(1.-p.g)*(1.-p.g)*.36;
   vec3 n=vec3(2.*position.x*(p.b*2.-1.),p.a*2.-1.,2.*position.z*(p.b*2.-1.));
   mat3 m=mat3(instanceMatrix);vec3 scale2=vec3(dot(m[0],m[0]),dot(m[1],m[1]),dot(m[2],m[2]));
   n=normalize(m*(n/scale2));float lit=max(dot(n,normalize(vec3(-.28,.72,stock.y*.61))),0.);
   lightTint=instanceColor*(mix(vec3(1.42,1.28,1.13),vec3(.76,.63,.47),evening)+lit*mix(vec3(1.12,.96,.78),vec3(.84,.72,.50),evening));
   labelUv=(vec2(mod(stock.x,4.),3.-floor(stock.x/4.))+vec2(.008+.984*uv.x,.012+.976*p.g))*.25;
   gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(v,1.);}`,
  fragmentShader:`uniform sampler2D labels;varying vec2 labelUv;varying vec3 lightTint;
  void main(){gl_FragColor=vec4(texture2D(labels,labelUv).rgb*lightTint,1.);
   #include <colorspace_fragment>
  }`});
 const transform=new T.Object3D(),color=new T.Color();
 return function makeStock(items,dir){
  const g=baseGeo.clone();g.setAttribute('stock',new T.InstancedBufferAttribute(new Float32Array(items.flatMap(item=>[names.indexOf(item.kind),dir])),2));
  const mesh=new T.InstancedMesh(g,mat,items.length);
  for(const [i,v] of items.entries()){
   transform.position.set(v.x,v.y,v.z);transform.rotation.set(v.rx||0,v.ry||0,v.rz||0);transform.scale.set(v.w,v.h,v.d||v.w);
   transform.updateMatrix();mesh.setMatrixAt(i,transform.matrix);mesh.setColorAt(i,color.setHex(v.tint||0xffffff));
  }
  mesh.userData.spokes=[fineCount,coarse.length];mesh.computeBoundingSphere();mesh.computeBoundingBox();return mesh;
 };
}

export function buildNearDetails(T,design,batch,low,cliffMap=null,floorMap=null,shopMaps={}){
 const random=rng(609),atlas=labelAtlas(T,low),grain=makeGrain(T,low?256:512,0),fibres=makeGrain(T,low?256:512,1);
 const std=(opt={})=>new T.MeshStandardMaterial({vertexColors:true,...opt});
 // Rough diffuse surfaces on phones use vertex lighting. The water, bronze,
 // polished fittings, broth and windows retain their specular response.
 const rough=(opt={})=>low?new T.MeshLambertMaterial({vertexColors:true,map:opt.map||null,...(opt.emissiveMap?{emissiveMap:opt.emissiveMap,emissive:opt.emissive}:{})}):std(opt);
 // Cut sandstone is diffuse. One tiled normal sample preserves the
 // small-scale chisel relief without the per-pixel metallic environment fit.
 let gritNormal=null;
 if(!low){
  const {width:n,data}=grain.image,pixels=new Uint8Array(n*n*4);
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){
   const h=(x,y)=>data[((y+n)%n*n+(x+n)%n)*4]/255;
   const dx=(h(i+1,j)-h(i-1,j))*n*.012,dy=(h(i,j+1)-h(i,j-1))*n*.012;
   const scale=1/Math.hypot(dx,dy,1),k=(j*n+i)*4;
   pixels[k]=Math.round((.5-.5*dx*scale)*255);pixels[k+1]=Math.round((.5-.5*dy*scale)*255);
   pixels[k+2]=Math.round((.5+.5*scale)*255);pixels[k+3]=255;
  }
  gritNormal=new T.DataTexture(pixels,n,n);gritNormal.wrapS=gritNormal.wrapT=T.RepeatWrapping;
  gritNormal.generateMipmaps=true;gritNormal.minFilter=T.LinearMipmapLinearFilter;gritNormal.magFilter=T.LinearFilter;gritNormal.needsUpdate=true;
 }
 const materials={
  strata:rough({map:cliffMap||grain,bumpMap:grain,bumpScale:.026,roughness:.93}),
  masonry:low?rough({map:floorMap||grain}):new T.MeshLambertMaterial({vertexColors:true,map:floorMap||grain,normalMap:gritNormal}),
  rock:rough({map:grain,bumpMap:low?null:grain,bumpScale:.024,roughness:.91}),
  timber:rough({map:fibres,bumpMap:low?null:fibres,bumpScale:.010,roughness:.69}),
  matte:rough({roughness:.80}), metal:std({metalness:.66,roughness:.35}),
  bronze:std({map:grain,bumpMap:grain,bumpScale:.014,metalness:.52,roughness:.52}),
  broth:std({map:chiliOil(T,low),vertexColors:false,roughness:.22,metalness:.025,envMapIntensity:.23}),light:rough({roughness:.55}),sign:rough({map:atlas.tex,emissiveMap:atlas.tex,emissive:0xffffff,roughness:.64}),
  glass:std({transparent:true,opacity:.29,depthWrite:false,metalness:.32,roughness:.12})
 };
 // Fixed, varnished food counters receive diffuse fixture light. Keep the specular
 // materials on pots and utensils, and sample the grain once across the joinery.
 if(!low){
  materials.shopTimber=new T.MeshLambertMaterial({vertexColors:true,map:fibres});
  materials.shopMatte=new T.MeshLambertMaterial({vertexColors:true});
 }
 const night={value:0};
 for(const [kind,m] of Object.entries(materials)){
  m.onBeforeCompile=shader=>{
   shader.uniforms.r6Night=night;
   if(kind==='masonry')shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',
    'vec2 tile=fract(vMapUv*vec2(.57,1.32)); vec3 aggregate=texture2D(map,vec2(.09,.17)+tile*vec2(.25,.10)).rgb; diffuseColor.rgb*=.44+1.30*sqrt(aggregate);');
   if(kind==='bronze')shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',
    'float castGrain=texture2D(map,vMapUv*2.3).r; float stain=texture2D(map,vMapUv*.48).r; diffuseColor.rgb*=.49+.79*castGrain; diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.086,.108,.085),smoothstep(.86,.97,stain)*.38);');
   if(kind==='strata')shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',
    'vec3 bedding=texture2D(map,vMapUv*.36).rgb; diffuseColor.rgb*=.48+1.82*sqrt(bedding);');
   // All these objects are fixed. Interpolating the three baked light pools
   // preserves independent daytime and lantern settings without evaluating
   // distances, surface derivatives and exponentials for every covered pixel.
   shader.vertexShader='attribute vec3 fixtureLight;varying vec3 vFixtureLight;varying vec3 detailWorld;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvFixtureLight=fixtureLight;detailWorld=position;');
   shader.fragmentShader='varying vec3 vFixtureLight;varying vec3 detailWorld;uniform float r6Night;\n'+shader.fragmentShader.replace('#include <opaque_fragment>',
    `outgoingLight+=diffuseColor.rgb*(vFixtureLight.x*vec3(1.32,.95,.65)*(.92+.18*r6Night)
      +r6Night*(vFixtureLight.y*vec3(2.9,1.70,.83)+vFixtureLight.z*vec3(1.85,1.18,.58))
      +`+(kind==='light'?'mix(.68,1.90,r6Night)':'mix(.68,.21,r6Night)')+`);
     outgoingLight+=r6Night*vFixtureLight.y*vec3(.046,.021,.007);
     ${kind==='broth'?'outgoingLight+=diffuseColor.rgb*.27;':''}
     #include <opaque_fragment>`);
  };
  m.customProgramCacheKey=()=>kind==='light'?'r6-luminous':['strata','masonry','bronze','broth'].includes(kind)?'r6-'+kind:'r6-ambient';
 }
 const sheetIds=['food1','food2','menus','teaMenu','marketSign'];
 const cardMaps=[shopMaps.food1,shopMaps.food2,shopMaps.menus,teaAndSnacks(T,low),atlas.tex];
 // A bay has several different printed sheets but its boards share one draw.
 // Encode the sheet selector outside the normalized UV interval at build time.
 const cardUniforms={evening:night};
 cardMaps.forEach((t,i)=>{cardUniforms['sheet'+i]={value:t||atlas.tex};});
 materials.marketCards=new T.ShaderMaterial({toneMapped:false,uniforms:cardUniforms,
  vertexShader:`varying vec2 cardUV;flat varying int which;void main(){which=int(floor(uv.x*.5));
   cardUV=vec2(uv.x-float(which)*2.,uv.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec2 cardUV;flat varying int which;uniform float evening;
   uniform sampler2D sheet0;uniform sampler2D sheet1;uniform sampler2D sheet2;uniform sampler2D sheet3;uniform sampler2D sheet4;
   void main(){vec3 rgb;
    if(which==0)rgb=texture2D(sheet0,cardUV).rgb;else if(which==1)rgb=texture2D(sheet1,cardUV).rgb;
    else if(which==2)rgb=texture2D(sheet2,cardUV).rgb;else if(which==3)rgb=texture2D(sheet3,cardUV).rgb;else rgb=texture2D(sheet4,cardUV).rgb;
    float gain=which==4?mix(2.05,.38,evening):(which==2?mix(1.48,.31,evening):mix(2.47,.78,evening));
    gl_FragColor=vec4(rgb*gain,1.);
    #include <colorspace_fragment>
   }`});
 const chamfer=[[-.43,-.5],[.43,-.5],[.5,-.43],[.5,.43],[.43,.5],[-.43,.5],[-.5,.43],[-.5,-.43]];
 const cube=new T.BoxGeometry(), bevel=prism(T,chamfer,[[-.5,.97],[-.42,1],[.42,1],[.5,.97]]);
 const post=new T.CylinderGeometry(.5,.5,1,low?8:12), taper=new T.CylinderGeometry(.32,.50,1,9),
   egg=new T.SphereGeometry(.5,low?7:10,low?5:7),gem=new T.IcosahedronGeometry(.5,0),quad=new T.PlaneGeometry();
 const slimPost=new T.CylinderGeometry(.5,.5,1,low?6:8),pin=new T.CylinderGeometry(.5,.5,1,5,1,true);
 const smallEgg=new T.SphereGeometry(.5,low?6:8,4);
 const torus=new T.TorusGeometry(.45,.05,low?3:4,low?9:12);torus.rotateX(Math.PI/2);
 const fineRing=new T.TorusGeometry(.45,.05,3,low?8:10);fineRing.rotateX(Math.PI/2);
 const bowl=new T.LatheGeometry([[0,-.5],[.23,-.48],[.35,-.29],[.49,.30],[.50,.47],[.46,.5],[.42,.30],[.29,-.22],[0,-.32]].map(p=>new T.Vector2(...p)),low?10:16);
 const roof=prism(T,[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]],[[0,1],[.16,.93],[.70,.51],[1,.22]]);
 const chunkMap=new Map(),zones=[],matrix=new T.Object3D(),vertex=new T.Vector3(),normal=new T.Vector3(),normalMatrix=new T.Matrix3(),color=new T.Color(),up=new T.Vector3(0,1,0);
 let group,zone,limit;
 function area(name,section,distance=33){group=name;zone=section;limit=distance;}
 function shape(geometry,mat,tint,x,y,z,w,h,d,rx=0,ry=0,rz=0,uvBox=null,quaternion=null){
  if(!low&&group==='inside4'&&zone.startsWith('shop-')){
   if(mat==='timber')mat='shopTimber';
   else if(mat==='matte')mat='shopMatte';
  }
  const page=sheetIds.indexOf(mat);
  if(page>=0){uvBox=[uvBox[0]+2*page,uvBox[1],uvBox[2]+2*page,uvBox[3]];mat='marketCards';}
  const key=group+'/'+zone+'/'+mat;
  let acc=chunkMap.get(key);
  if(!acc){acc={group,zone,limit,mat,pos:[],norm:[],col:[],lamps:[],uv:[],idx:[]};chunkMap.set(key,acc);}
  matrix.position.set(x,y,z);matrix.scale.set(w,h,d);matrix.rotation.set(rx,ry,rz);
  if(quaternion)matrix.quaternion.copy(quaternion);
  matrix.updateMatrix();normalMatrix.getNormalMatrix(matrix.matrix);color.setHex(tint);
  const a=geometry.attributes,offset=acc.pos.length/3;
  for(let i=0;i<a.position.count;i++){
   vertex.fromBufferAttribute(a.position,i).applyMatrix4(matrix.matrix);normal.fromBufferAttribute(a.normal,i).applyNormalMatrix(normalMatrix);
   const {x:px,y:py,z:pz}=vertex;acc.pos.push(px,py,pz);acc.norm.push(normal.x,normal.y,normal.z);
   const shade=.88+.12*clamp(normal.y*.68+.52,0,1);acc.col.push(shade*color.r,shade*color.g,shade*color.b);
   let food=0,cast=0,cliff=0;
   if(py>19.50&&py<22.6&&pz>461&&pz<471&&px<260){
    const d=clamp((Math.abs(pz-465.25)-1.1)/2.1,0,1);food=d*d*(3-2*d);
   }
   if(py>=54&&py<60&&Math.abs(px-305.85)<2.2&&Math.abs(pz-479.49)<1.46){
    const rise=Math.max(0,py-54.4),dx=(px<305.85?304.84:306.86)-px,dy=54.38-py,dz=480.58-pz;
    const incidence=Math.max(0,(normal.x*dx+normal.y*dy+normal.z*dz)/Math.max(.001,Math.hypot(dx,dy,dz)));
    cast=(.19+.81*Math.exp(-(dx*dx+dz*dz)/(.84+.32*rise)))*Math.exp(-rise*.078)*(.28+.72*incidence);
   }
   if(py<22&&px<179&&pz>454){
    const dx=Math.min(Math.abs(px-172.1),Math.abs(px-176.65)),dz=pz-455.63,rise=Math.max(py-8,0);
    cliff=Math.exp(-(dx*dx+dz*dz)/(.56+rise*.22)-rise*.077);
   }
   acc.lamps.push(Math.round(255*food),Math.round(255*cast),Math.round(255*cliff));
   if(uvBox){
    const u=a.uv.getX(i),v=a.uv.getY(i);acc.uv.push(uvBox[0]+u*(uvBox[2]-uvBox[0]),uvBox[1]+v*(uvBox[3]-uvBox[1]));
   }else if(a.uv&&['CylinderGeometry','SphereGeometry','TorusGeometry','LatheGeometry'].includes(geometry.type)){
    acc.uv.push(x*.27+a.uv.getX(i)*Math.PI*Math.max(w,d),y*.19+a.uv.getY(i)*h);
   }else if(Math.abs(normal.y)>.68)acc.uv.push(px,pz);
   else if((mat==='timber'||mat==='shopTimber')&&h<Math.max(w,d))acc.uv.push(py,Math.abs(normal.x)>.6?pz:px);
   else acc.uv.push(Math.abs(normal.x)>.6?pz:px,py);
  }
  if(geometry.index)for(const i of geometry.index.array)acc.idx.push(offset+i);
  else for(let i=0;i<a.position.count;i++)acc.idx.push(offset+i);
 }
 const block=(m,c,x,y,z,w,h,d,rx=0,ry=0,rz=0)=>shape(cube,m,c,x,y,z,w,h,d,rx,ry,rz);
 const cut=(m,c,x,y,z,w,h,d,rx=0,ry=0,rz=0)=>shape(Math.max(w,h,d)<.31?cube:bevel,m,c,x,y,z,w,h,d,rx,ry,rz);
 const cyl=(m,c,x,y,z,w,h,d=w,rx=0,ry=0,rz=0)=>shape(w<.36?slimPost:post,m,c,x,y,z,w,h,d,rx,ry,rz);
 const orb=(m,c,x,y,z,w,h,d=w)=>shape(w<.31?smallEgg:egg,m,c,x,y,z,w,h,d);
 const rim=(m,c,x,y,z,w,h=w,d=w,rx=0)=>shape(w<.53?fineRing:torus,m,c,x,y,z,w,h,d,rx);
 function rod(m,c,a,b,w,geo=post){
  const dir=new T.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]),len=dir.length();
  const rot=new T.Quaternion().setFromUnitVectors(up,dir.normalize());
  shape(geo===post&&w<.09?pin:geo,m,c,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,w,len,w,0,0,0,null,rot);
 }
 function label(title,sub,x,y,z,w,h,ang,bg,fg){
  shape(quad,'sign',0xffffff,x,y,z,w,h,1,0,ang,0,atlas.get(title,sub,bg,fg));
 }
 function board(title,sub,x,y,z,w,h,ang,bg,fg){
  cut('timber',dark,x,y,z,w+.055,h+.055,.12,0,ang);
  label(title,sub,x+.068*Math.sin(ang),y,z+.068*Math.cos(ang),w,h,ang,bg,fg);
 }
 function basePost(x,y,z,height=1.08){
  cut('rock',pale,x,y+.072,z,.30,.144,.30);cut('rock',stone,x,y+height*.5,z,.205,height-.12,.205);
  cut('rock',pale,x,y+height-.115,z,.25,.09,.25);
  shape(gem,'rock',pale,x,y+height-.025,z,.245,.19,.245,0,.2);
 }
 function lantern(x,y,z,s){
  orb('light',0xb73e26,x,y,z,.44*s,.46*s,.44*s);
  for(const side of [-1,1])cyl('metal',gold,x,y+side*.214*s,z,.20*s,.045*s);
  cyl('timber',dark,x,y+.34*s,z,.017,.22*s);
  cyl('matte',0xa43021,x,y-.32*s,z,.045*s,.20*s);
  for(let i=0;i<8;i++){
   const a=i*Math.PI/4;
   for(const side of [-1,1])rod('matte',0xad5734,[x+.217*s*Math.cos(a),y,z+.217*s*Math.sin(a)],[x+.092*s*Math.cos(a),y+side*.209*s,z+.092*s*Math.sin(a)],.011*s);
  }
 }
 // Pointed overlapping blades break up each planted shelf at eye height.
 const bladeV=[],bladeI=[];
 for(let k=0;k<(low?4:8);k++){
  const a=k*2.4,r=.31+(k%3)*.09,dx=Math.cos(a),dz=Math.sin(a),j=bladeV.length/3;
  bladeV.push(0,.01,0,dx*r*.49-dz*.105,.11,dz*r*.49+dx*.105,dx*r*.57,.21,dz*r*.57,
   dx*r*.49+dz*.105,.11,dz*r*.49-dx*.105,dx*r,.13-(k%3)*.052,dz*r);
  bladeI.push(j,j+1,j+2,j,j+2,j+3,j+1,j+4,j+2,j+2,j+4,j+3);
 }
 const blades=new T.BufferGeometry();blades.setAttribute('position',new T.Float32BufferAttribute(bladeV,3));
 blades.setIndex(bladeI);blades.computeVertexNormals();
 function branchLeaves(x,y,z,spread,n){
  const shades=[0x425735,0x70804a,0x54693a,0x748553,0x3d583a];
  for(let k=0;k<n;k++){
   const a=random()*6.28,r=spread*Math.sqrt(random()),yy=y+(.5-r/spread)*spread*.38+random()*.17;
   const size=(.27+random()*.30)*spread;
   shape(blades,'matte',shades[k%5],x+r*Math.cos(a),yy,z+r*.62*Math.sin(a),size,.72*size,size,random()*.34,a,.14);
  }
 }
 const freeMeshes=[];
 function addMesh(geometry,material,name,position=[0,0,0]){
  const mesh=new T.Mesh(geometry,material);mesh.position.set(...position);mesh.name='r6b-'+name;
  freeMeshes.push({group,zone,limit,mesh});return mesh;
 }
 // Rubric, chisel bevel and displacement use the same glyph mask. The slab has
 // broken edges at the top and bottom; there is no floating text quad.
 function cliffCarving(){
  const w=low?256:512,h=w*4,canvas=document.createElement('canvas');canvas.width=w;canvas.height=h;
  const ctx=canvas.getContext('2d',{willReadFrequently:true});ctx.fillStyle='black';ctx.fillRect(0,0,w,h);
  ctx.fillStyle='white';ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.font='bold '+Math.round(w*.78)+'px "Noto Serif CJK SC","Songti SC",serif';
  [...'洪崖滴翠'].forEach((s,i)=>ctx.fillText(s,w*.54,h*(.15+.229*i),w*.81));
  ctx.font=Math.round(w*.084)+'px serif';
  [...'巴渝山水'].forEach((s,i)=>ctx.fillText(s,w*.105,h*(.74+.028*i)));
  const face=ctx.getImageData(0,0,w,h),mask=new Uint8Array(w*h);
  for(let i=0;i<mask.length;i++)mask[i]=face.data[i*4];
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){
   const k=j*w+i,carved=mask[k]/255,bevel=(mask[k]-mask[Math.max(0,k-w-1)])/255;
   const stria=4*Math.sin(j/h*39+i/w*1.5)+4*Math.sin(j*.109+i*.08)+22*(random()-.5);
   for(let a=0;a<3;a++)face.data[k*4+a]=[172,164,151][a]+stria+carved*([182,54,39][a]-[172,164,151][a])-bevel*41;
  }
  ctx.putImageData(face,0,0);
  const tex=new T.CanvasTexture(canvas);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=low?2:8;
  const mat=new T.MeshStandardMaterial({map:tex,emissiveMap:tex,emissive:0xffffff,emissiveIntensity:.35,roughness:.91});
  const g=new T.PlaneGeometry(1.54,6.36,low?23:44,low?82:154);
  const pos=g.attributes.position,uv=g.attributes.uv;
  for(let k=0;k<pos.count;k++){
   const u=uv.getX(k),v=uv.getY(k),r=mask[Math.round((1-v)*(h-1))*w+Math.round(u*(w-1))]/255;
   pos.setXYZ(k,pos.getX(k)*(1+.068*Math.sin(v*13)+.026*Math.sin(v*39)),pos.getY(k)+.042*Math.sin(u*7),.022*Math.sin(v*19+u*2)+.013*Math.cos(u*6-v*9)-.016*r);
  }
  g.computeVertexNormals();
  const anchor=[177.02,14.32,456.10],mesh=addMesh(g,mat,'cliff-inscription',anchor);mesh.rotation.y=Math.PI;
  // Join the hewn face back into the cliff along its exact irregular perimeter.
  const cols=g.parameters.widthSegments,rows=g.parameters.heightSegments,edges=[];
  for(let i=0;i<=cols;i++)edges.push(i);
  for(let j=1;j<=rows;j++)edges.push(j*(cols+1)+cols);
  for(let i=cols-1;i>=0;i--)edges.push(rows*(cols+1)+i);
  for(let j=rows-1;j>0;j--)edges.push(j*(cols+1));
  const sideVerts=[],sideIx=[];
  for(const i of edges)sideVerts.push(pos.getX(i),pos.getY(i),pos.getZ(i),pos.getX(i)*1.025,pos.getY(i),-.91);
  for(let k=0;k<edges.length;k++){const a=k*2,b=((k+1)%edges.length)*2;sideIx.push(a,b,a+1,b,b+1,a+1);}
  const sides=new T.BufferGeometry();sides.setAttribute('position',new T.Float32BufferAttribute(sideVerts,3));sides.setIndex(sideIx);sides.computeVertexNormals();
  shape(sides,'rock',pale,...anchor,1,1,1,0,Math.PI);
 }
 area('outside','bluff',86);
 const crags=[0x77776b,0x929084,0x827e73,0x9a9588,0x686e64,0xaaa08d];
 const rockForms=Array.from({length:6},()=>prism(T,Array.from({length:8},(_,i)=>{
  const a=i*Math.PI/4,r=.43+random()*.11;return [Math.cos(a)*r,Math.sin(a)*r];
 }),[[-.5,.75,-.04],[-.34,.99],[.20,1,.04],[.44,.94],[.5,.71,-.04]]));
 for(let j=0;j<10;j++){
  let x=169.90;
  for(let i=0;x<177.93;i++){
   const width=Math.min(177.98-x,1.23+random()*1.55),cx=x+width/2;
   const y=8.0+j*1.36+.22*Math.sin(cx*.97+j*.52);
   shape(rockForms[(j+i)%6],'strata',crags[(i+2*j)%6],cx,y,457.20+random()*.26,width*1.26,1.59+random()*.40,1.41+random()*.48,0,.13*Math.sin(j),.09*Math.sin(i+j));
   if((i+j)%3!==1){
    shape(rockForms[(j+i)%6],'rock',0x60704c,cx,y+.61,456.84,width*.78,.23,.88,.03,.16);
    branchLeaves(cx,y+.70,456.58,width*.40,low?8:13);
   }
   x+=width;
  }
 }
 // A lighter bedding plane under the carving catches raking light.
 for(let j=0;j<4;j++)shape(rockForms[j],'rock',pale,177.05,11.95+1.56*j,456.95,1.91,1.83,1.03);
 cliffCarving();
 for(let i=0;i<16;i++){
  const x=170.50+random()*6.9,y=15.2+random()*5.6,z=456.51;
  if(x>176.18&&y<18)continue;
  let a=[x,y,z];
  for(let j=0;j<4+(i%3);j++){
   const b=[a[0]+.17*Math.sin(i+j*.82),a[1]-.33,a[2]+.035*Math.cos(j)];
   rod('timber',0x545237,a,b,.032);branchLeaves(b[0],b[1],b[2]-.04,.30,5);a=b;
  }
 }
 for(const [x,y,z,s] of [[170.80,16.2,456.67,1],[176.50,19.7,457.12,.83],[172.45,20.55,457.55,.64],[171.08,10.75,456.7,.62]]){
  const top=[x+.18*s,y+1.65*s,z];
  rod('timber',dark,[x,y,z],top,.17*s,taper);
  for(let i=0;i<8;i++){
   const a=i*2.40,r=(.48+random()*.52)*s,b=[top[0]+r*Math.cos(a),top[1]+(.06+random()*.6)*s,top[2]+r*.6*Math.sin(a)];
   rod('timber',wood,[x+.09*s,y+.86*s,z],b,.07*s,taper);branchLeaves(...b,s*.81,low?14:24);
  }
 }
 const clock={value:0},streams=makeGrain(T,low?128:256,0);
 const waterVertex='varying vec2 vUv; varying vec3 vPoint; void main(){vUv=uv; vPoint=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}';
 const waterMat=(fragment)=>new T.ShaderMaterial({uniforms:{phase:clock,evening:night,detail:{value:streams}},vertexShader:waterVertex,
  fragmentShader:'uniform float phase,evening; uniform sampler2D detail;varying vec2 vUv;varying vec3 vPoint;\n'+fragment.replace('// OUTPUT','#include <tonemapping_fragment>\n#include <colorspace_fragment>'),
  transparent:true,depthWrite:false,side:T.DoubleSide,forceSinglePass:true});
 const cascade=waterMat(`void main(){
  float t=phase;vec2 uv=vUv;float x=uv.x+.043*sin(vPoint.y*1.5+t*1.7+vPoint.x);
  float edge=smoothstep(0.,.18,min(uv.x,1.-uv.x));
  float fibre=.5+.5*sin(x*49.+3.3*sin(x*11.+vPoint.y*.40+t*.55));
  float run=texture2D(detail,vec2(x*.39+vPoint.x*.42,vPoint.y*.21+t*.81)).r;
  float drops=.5+.5*sin(vPoint.y*9.+t*14.+8.*sin(x*10.+vPoint.y*.7+t));
  float glint=smoothstep(.46,.88,fibre)*smoothstep(.67,.90,run);
  vec3 lit=mix(vec3(.34,.50,.52),vec3(1.32,1.42,1.39),glint);
  lit=mix(lit,vec3(.23,.31,.31)+vec3(.56,.57,.47)*glint,evening);
  gl_FragColor=vec4(lit,edge*(.09+.40*glint+.13*drops)*(.68+.32*fibre));
  // OUTPUT
 }`);
 const sv=[],su=[],si=[];
 for(let k=0;k<8;k++)for(let j=0;j<=32;j++)for(let i=0;i<=4;i++){
  const u=i/4,v=j/32,top=20.87+.32*Math.sin(k*1.1),bottom=7.96;
  const w=(.20+.095*(k%4))*(1+.60*(1-v)**2+.13*Math.cos(v*19+k));
  sv.push(173.16+k*.405+(u-.5)*w+.074*Math.sin(v*8+k*.45),bottom+(top-bottom)*v,
   455.93+.60*v+.094*Math.cos(k*2.2+u*4+v*11));
  su.push(u,v);const a=sv.length/3-1;if(i&&j)si.push(a-6,a-1,a,a-6,a,a-5);
 }
 function gridMesh(v,u,ix){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setIndex(ix);g.computeVertexNormals();return g;}
 addMesh(gridMesh(sv,su,si),cascade,'streams');
 area('outside','basin',52);
 const {left,right,front,back}=bridge;
 cut('rock',0x686b60,174.60,7.695,456.12,5.44,.11,1.72);
 for(let i=0;i<78;i++)shape(rockForms[i%6],'rock',crags[i%6],172.15+random()*4.88,7.76,455.43+random()*1.30,.12+random()*.23,.07+random()*.10,.14+random()*.22,0,random()*3);
 const pool=new T.MeshStandardMaterial({color:0x537b6d,roughness:.17,metalness:.38,transparent:true,opacity:.66,depthWrite:false});
 pool.onBeforeCompile=s=>{
  s.uniforms.r6Phase=clock;s.uniforms.r6Night=night;
  s.vertexShader='varying vec2 poolM;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\npoolM=uv*vec2(5.24,1.58);');
  s.fragmentShader='varying vec2 poolM;uniform float r6Phase,r6Night;\n'+s.fragmentShader
   .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
     vec2 delta=poolM-vec2(2.55,.67);
     float ring=cos(length(delta)*28.-r6Phase*5.);
     vec2 ripple=.12*ring*normalize(delta+vec2(.0001))+.07*cos(poolM.yx*vec2(32.,15.)+r6Phase*2.);
     normal=normalize(normal+mat3(viewMatrix)*vec3(ripple.x,0.,ripple.y));`)
   .replace('#include <opaque_fragment>',`outgoingLight+=vec3(.06,.14,.12)*(.66+.34*ring);
     outgoingLight+=r6Night*vec3(.42,.21,.067)*smoothstep(.45,.97,ring)*exp(-2.*abs(poolM.x-4.4));
     #include <opaque_fragment>`);
 };
 const surface=addMesh(new T.PlaneGeometry(5.24,1.58),pool,'pool-surface',[174.60,7.91,456.12]);surface.rotation.x=-Math.PI/2;
 for(let i=0;i<9;i++)for(const z of [455.29,456.95])cut('rock',crags[(i+1)%6],172.18+i*.605,7.89,z,.596,.38,.19);
 for(const x of [171.89,177.31])for(const dz of [-.47,.03,.53])cut('rock',pale,x,7.89,456.10+dz,.20,.36,.51);
 for(let i=0;i<=4;i++)basePost(171.95+i*1.33,base,455.31);
 for(const h of [.44,.97])cut('rock',stone,174.61,base+h,455.31,5.24,.09,.12);
 const mist=waterMat(`void main(){
  vec2 p=vUv*2.-1.;float drift=sin(vPoint.x*3.+phase*1.7);
  float fade=max(0.,1.-dot(p,p));float cloud=texture2D(detail,vec2(p.x*.7+drift*.12,p.y*.5-phase*.21)).r;
  gl_FragColor=vec4(mix(vec3(.85,.98,.94),vec3(.65,.71,.61),evening),fade*fade*(.07+.34*smoothstep(.66,.87,cloud)));
  // OUTPUT
 }`);
 const spray=[],uvSpray=[],idxSpray=[];
 for(let i=0;i<25;i++){
  const x=172.97+random()*3.39,y=7.99+random()*.24,z=455.67+random()*.61,w=.26+random()*.62,h=.19+random()*.62;
  const n=spray.length/3;spray.push(x-w/2,y,z,x+w/2,y,z,x+w/2,y+h,z,x-w/2,y+h,z);uvSpray.push(0,0,1,0,1,1,0,1);idxSpray.push(n,n+1,n+2,n,n+2,n+3);
 }
 addMesh(gridMesh(spray,uvSpray,idxSpray),mist,'spray');
 area('outside','footbridge',41);
 for(let i=0;i<37;i++){
  const x=left+(right-left)*(i+.5)/37,y=bridgeTop(x);
  cut('timber',i%3?wood:dark,x,y-.065,(front+back)/2,(right-left)/37-.008,.13,back-front);
 }
 for(const z of [front,back]){
  for(let i=0;i<=6;i++){
   const x=left+(right-left)*i/6,y=bridgeTop(x);cyl('metal',iron,x,y+.526,z,.058,1.055);
   if(i===6)break;
   let p=[x,y+1.06,z];
   for(let j=1;j<=5;j++){
    const xx=x+(right-left)/6*j/5,yy=bridgeTop(xx)+1.06-.11*Math.sin(j*Math.PI/5);
    rod('metal',iron,p,[xx,yy,z],.028);
    rod('metal',iron,[p[0],p[1]-.46,z],[xx,yy-.46,z],.019);
    if((i+j)%2===0)cut('matte',(i+j)%3?0xb4452c:gold,xx,yy-.12,z,.05,.23,.015,0,.24,.14);
    p=[xx,yy,z];
   }
  }
 }
 for(const x of [left-.16,right+.16])cut('rock',stone,x,base+.075,(front+back)/2,.32,.15,back-front);
 // The two rows of suspended bronze bells are visible between the red drums.
 area('outside','bells',26);
 const bellX=174.68,bellZ=453.10;
 for(const dx of [-.99,.99]){
  cut('timber',dark,bellX+dx,base+.065,bellZ,.22,.13,.47);
  cut('timber',0x874334,bellX+dx,base+.79,bellZ,.106,1.51,.12);
  cyl('bronze',gold,bellX+dx,base+1.54,bellZ,.14,.075);
 }
 for(const [count,height] of [[7,1.43],[4,.77]]){
  cut('timber',wood,bellX,base+height,bellZ,2.12,.095,.13);
  for(let j=0;j<count;j++){
   const xx=bellX+(j-(count-1)/2)*(count===7?.26:.43),size=count===7?.19:.28;
   rim('bronze',gold,xx,base+height-.09,bellZ,.075,.075,.075,Math.PI/2);
   shape(taper,'bronze',j%2?0xae834c:0x9b7746,xx,base+height-.16-size*.30,bellZ,size+.03,size*1.33,size);
   rim('bronze',gold,xx,base+height-.16-size*.92,bellZ,size+.045,.09,size+.01);
  }
 }
 area('outside','pool-lights',23);
 for(const x of [172.10,176.65]){cyl('metal',iron,x,7.99,455.63,.17,.14);cyl('light',0xffcc84,x,8.065,455.63,.125,.015);}
 // Raised ridge, concave tile pan, kicked corners and a closed underside.
 function gabledRoof(){
  const v=[],ix=[],nx=6,nz=8,len=(nx+1)*(nz+1);
  for(let face=0;face<2;face++)for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){
   const u=i/nx*2-1,t=j/nz*2-1;
   v.push(u*.5,Math.pow(1-Math.abs(t),1.55)*.79+.23*Math.pow(Math.abs(u),4)*Math.abs(t)**1.5-face*.10,t*.5);
   if(i<nx&&j<nz){const k=v.length/3-1,b=k+nx+1;if(face)ix.push(k,k+1,b,k+1,b+1,b);else ix.push(k,b,k+1,k+1,b,b+1);}
  }
  const edge=[];for(let i=0;i<=nx;i++)edge.push(i);for(let j=1;j<=nz;j++)edge.push(j*(nx+1)+nx);
  for(let i=nx-1;i>=0;i--)edge.push(nz*(nx+1)+i);for(let j=nz-1;j>0;j--)edge.push(j*(nx+1));
  edge.forEach((a,i)=>{const b=edge[(i+1)%edge.length];ix.push(a,b,a+len,b,b+len,a+len);});
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();return g;
 }
 const gable=gabledRoof();
 function paving(a,b,c,d,y,mode){
  const mat=low?new T.MeshLambertMaterial({map:floorMap||grain}):new T.MeshStandardMaterial({map:floorMap||grain,bumpMap:grain,bumpScale:.026,roughness:.82});
  mat.onBeforeCompile=s=>{
   s.uniforms.r6Night=night;
   s.vertexShader='varying vec2 groundM;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ngroundM=(modelMatrix*vec4(position,1.)).xz;');
   s.fragmentShader='varying vec2 groundM;uniform float r6Night;\n'+s.fragmentShader.replace('#include <map_fragment>',`
    vec2 q=groundM/vec2(.83,.55); q.x+=.5*mod(floor(q.y),2.);
    vec2 id=floor(q),seam=min(fract(q),1.-fract(q))*vec2(.83,.55);float edge=min(seam.x,seam.y);
    vec2 chip=fract(q);vec2 pick=vec2(mod(id.x+id.y,2.)*.34,mod(id.y,3.)*.15);
    vec3 stoneGrain=texture2D(map,vec2(.02,.012)+pick+chip*vec2(.23,.095)).rgb;
    float grain=sqrt(dot(stoneGrain,vec3(.29,.58,.13)));float tone=fract(sin(dot(id,vec2(11.37,36.29)))*437.73);
    vec3 stone=mix(vec3(.155,.170,.171),vec3(.205,.211,.207),tone);
    ${mode==='plaza'?'if(mod(floor((groundM.x+groundM.y)*1.3),9.)==0.)stone=mix(stone,vec3(.27,.163,.134),.73);':mode==='terrace'?'if(mod(id.x,4.)==0.&&mod(id.y,3.)==0.)stone=mix(stone,vec3(.35,.23,.17),.68);':''}
    ${mode==='terrace'?`
      vec2 foot=max(abs(groundM-vec2(305.85,479.49))-vec2(2.16,1.35),vec2(0.));
      stone*=1.-.38*exp(-dot(foot,foot)*18.);
      vec2 plan=max(vec2(min(abs(groundM.x-298.82),abs(groundM.x-313.12)),abs(groundM.y-483.60))-vec2(.44,1.13),vec2(0.));
      stone*=1.-.30*exp(-dot(plan,plan)*20.);`:mode==='plaza'?`
      vec2 footprint=max(abs(groundM-vec2(174.76,454.635))-vec2(3.06,.54),vec2(0.));
      stone*=1.-.32*exp(-dot(footprint,footprint)*10.);`:mode==='food'?`
      float edgeShade=min(abs(groundM.y-463.),abs(groundM.y-467.50));
      stone*=.72+.28*smoothstep(.02,.47,edgeShade);
      float lamp=exp(-3.*pow(fract((groundM.x-189.9)/3.89+.5)*3.89-1.945,2.)-1.6*edgeShade*edgeShade);
      stone+=r6Night*vec3(.105,.051,.014)*lamp;`:''}
    diffuseColor.rgb=stone*(.12+1.72*grain)*mix(.48,1.,smoothstep(.003,.013,edge));`)
   .replace('#include <opaque_fragment>','outgoingLight+=diffuseColor.rgb*mix(.42,.17,r6Night);'+
     (mode==='food'?'float verge=min(abs(groundM.y-463.),abs(groundM.y-467.5));outgoingLight+=diffuseColor.rgb*vec3(1.85,1.05,.43)*r6Night*(.54+.46*exp(-verge*.88));':'')+'\n#include <opaque_fragment>');
  };
  mat.customProgramCacheKey=()=>'r6-paving-'+mode;
  const g=new T.PlaneGeometry(b-a,d-c);g.rotateX(-Math.PI/2);
  const uv=g.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*(b-a),uv.getY(i)*(d-c));
  addMesh(g,mat,'paving-'+mode,[(a+b)/2,y+.012,(c+d)/2]);
 }
 area('outside','falls-paving',54);
 paving(170.30,187,451,457,base,'plaza');
 area('upper','terrace',70);
 paving(298.03,313.97,477.03,488.98,54,'terrace');
 area('upper','sculpture',56);
 const sx=statue.x,sz=statue.z;
 for(let j=0;j<3;j++){
  const w=4.40-.48*j,d=2.82-.42*j;
  cut('rock',[0x736f65,0x807c73,0x878378][j],sx,54.075+j*.15,sz,w,.15,d);
 }
 const cast=[0x584d40,0x6d6050,0x514c43,0x62574a,0x544d43],patina=0x56665b;
 const spireFoot=54.44;
 for(const [dx,dz,rise,w,lean] of [[-.37,-.09,4.4,.94,.10],[.30,.06,4.8,.97,-.12],[-.87,.14,1.64,.66,-.22],[.86,-.20,1.89,.72,.30]]){
  const h=rise*.82;
  const trunk=prism(T,[[-.51,-.20],[-.29,-.50],[.40,-.40],[.54,-.09],[.38,.39],[-.31,.46]],
   [[0,1],[.14,.98,.02],[.31,.79,-.04],[.49,.82,lean],[.67,.73,lean+.07],[.83,.68,lean-.035],[1,.55,lean+.15]]);
  shape(trunk,'bronze',cast[dx<0?0:1],sx+dx,spireFoot,sz+dz,w,h,.90);
  // Raised root seams face the arrival side of the cast tower.
  for(let k=0;k<5;k++){
   let prev=[sx+dx+(k-2)*w*.13,spireFoot,sz+dz+.40];
   for(let j=1;j<7;j++){
    const v=j/6,pt=[sx+dx+(k-2)*w*(.14-.065*v)+.095*Math.sin(v*8+k),spireFoot+v*h*.89,sz+dz+.41-.15*v+.058*Math.cos(k+v*4)];
    rod('bronze',k%2?patina:cast[1],prev,pt,.047+.022*(1-v),taper);prev=pt;
   }
  }
  for(let k=0;k<14;k++){
   const yy=spireFoot+.28+(h-.53)*random(),xx=sx+dx+(.5-random())*w*.5;
   rod('bronze',k%4?cast[k%5]:patina,[xx,yy,sz+dz-.33],[xx+.14,yy+.12+random()*.15,sz+dz-.36],.024);
  }
 }
 function littleHouse(dx,dy,dz,w,h,angle){
  const x=sx+dx,y=spireFoot+dy*.82,z=sz+dz,cs=Math.cos(angle),sn=Math.sin(angle);
  const loc=(a,b)=>[x+a*cs+b*sn,z-a*sn+b*cs];
  const part=(m,c,a,e,b,ww,hh,dd,geo=cube)=>{const [px,pz]=loc(a,b);shape(geo,m,c,px,y+e,pz,ww,hh,dd,0,angle);};
  part('bronze',cast[2],0,h*.51,0,w*.86,h*.80,w*.65,bevel);
  part('bronze',cast[0],0,.12,0,w*1.04,.075,w*.83);
  for(const s of [-1,1]){
   part('bronze',cast[1],s*w*.41,h*.46,-w*.35,.052,h*.94,.058);
   part('bronze',cast[3],s*w*.40,-.085,-w*.29,.047,.37,.053);
  }
  for(const side of [-1,1]){
   part('bronze',0x302e2b,0,h*.55,side*w*.348,w*.70,h*.46,.032);
   for(let k=-2;k<=2;k++)part('bronze',cast[1],k*w*.122,h*.55,side*w*.375,.035,h*.48,.046);
   for(const dy of [.33,.71])part('bronze',cast[1],0,h*dy,side*w*.383,w*.84,.048,.054);
   for(const v of [-1,1])part('bronze',cast[1],v*w*.414,h*.46,side*w*.37,.065,h*.95,.07);
   part('bronze',0x373832,side*w*.442,h*.54,0,.032,h*.38,w*.44);
   for(const dz of [-.15,0,.15])part('bronze',cast[0],side*w*.465,h*.52,dz*w,.037,h*.44,.041);
  }
  part('bronze',cast[1],0,h*.89,0,w*1.18,w*.45,w*1.03,gable);
  part('bronze',cast[4],0,h*.89+w*.358,0,w*1.22,.052,.062);
 }
 for(const r of [[-.96,.82,-.09,.85,.71,-.22],[.93,1.07,-.17,.92,.69,.29],[-.54,1.62,.16,.69,.55,-.73],
  [.22,2.62,-.28,.71,.61,.2],[-.56,3.2,-.07,.84,.62,-.27],[.54,3.41,.04,.76,.63,.38],
  [-.28,3.84,.26,.68,.57,.78],[.17,4.04,-.26,.74,.59,-.32],[.57,4.55,.05,.60,.52,.36],[-.34,4.61,.06,.67,.52,-.22],
  [-1.02,.72,.67,.94,.72,-.30],[.87,1.25,.55,.76,.57,.54],[.33,2.46,.42,.65,.58,-.25]])littleHouse(...r);
 board('记 忆 山 城','重庆 · 洪崖洞',sx,54.36,sz+1.009,1.05,.235,0,'#493f32','#e7cea1');
 for(const x of [304.84,306.86]){
  cyl('metal',iron,x,54.335,480.58,.13,.052);
  cyl('light',0xe7ad65,x,54.365,480.58,.103,.020);
 }
 for(const x of [298.82,313.12]){
  area('upper','planter-'+x,31);
  const lampZ=484.40;
  cyl('bronze',iron,x,55.98,lampZ,.09,2.92);
  for(const [dy,w,h] of [[3.29,.31,.08],[3.67,.34,.075]])cut('bronze',iron,x,54+dy,lampZ,w,h,w);
  cut('light',0xf4bb72,x,57.49,lampZ,.25,.33,.25);
  for(const dx of [-.13,.13])for(const dz of [-.13,.13])block('bronze',iron,x+dx,57.49,lampZ+dz,.019,.38,.019);
  shape(roof,'bronze',iron,x,57.69,lampZ,.42,.18,.42);
  cut('rock',stone,x,54.23,483.60,.92,.46,2.35);cut('rock',pale,x,54.48,483.60,.94,.11,2.36);
  cut('rock',0x504b3b,x,54.54,483.60,.77,.04,2.13);
  for(let k=0;k<8;k++)branchLeaves(x+.085*Math.sin(k),54.72,482.65+.27*k,.40,12);
 }
 area('upper','river-fittings',41);
 // A stainless double handrail follows the inner face of the river parapet.
 for(let i=0;i<9;i++){
  const x=298.30+i*1.90;
  cyl('metal',0x838a89,x,54.56,477.12,.051,1.06);
  cyl('metal',0xb7bbb4,x,54.04,477.12,.13,.065);
 }
 for(const dy of [.74,1.075])rod('metal',0xbcc1ba,[298.30,54+dy,477.12],[313.50,54+dy,477.12],.059);
 area('upper','scope',low?12:23);
 const tx=311.36,tz=478.75;
 cyl('metal',iron,tx,54.055,tz,.53,.11);cyl('metal',0x737775,tx,54.57,tz,.13,.96);
 for(const side of [-1,1])rod('metal',gold,[tx,54.94,tz],[tx+.17*side,55.38,tz],.07);
 for(const side of [-1,1]){
  const xx=tx+side*.092;rod('metal',0x909389,[xx,55.34,tz+.22],[xx,55.45,tz-.25],.17);
  rod('glass',0x34535e,[xx,55.448,tz-.255],[xx,55.455,tz-.28],.14);
  rod('metal',iron,[xx,55.32,tz+.19],[xx,55.31,tz+.31],.12);
 }
 area('upper','river-sign',21);
 cyl('metal',0x594e40,303.4,54.59,484.95,.13,1.14);
 board('临江观景　↑','城市阳台   ·   沧白路出口',303.4,55.40,484.95,.75,.39,0,'#384740');
 for(const e of design.guardEdges.filter(e=>e.id==='11F-terrace')){
  const [x,z]=e.a,[xx,zz]=e.b,len=Math.hypot(xx-x,zz-z),n=Math.ceil(len/1.85),ang=Math.atan2(x-xx,zz-z);
  for(let k=0;k<n;k++){
   const px=x+(xx-x)*k/n,pz=z+(zz-z)*k/n;
   area('upper','parapet-'+Math.floor(px/5)+'-'+Math.floor(pz/5),low?16:25);
   basePost(px,54,pz);
   const cx=px+(xx-x)/n*.5,cz=pz+(zz-z)/n*.5,alongX=xx!==x;
   for(const side of [-1,1]){
    const u=cx+(alongX?0:side*.081),v=cz+(alongX?side*.081:0);
    cut('rock',pale,u,54.52,v,alongX?len/n-.31:.028,.36,alongX?.028:len/n-.31);
    for(let a=-1;a<=1;a++){
     const offset=a*len/n*.22;
     shape(gem,'rock',stone,u+(alongX?offset:0),54.52,v+(alongX?0:offset),alongX?.25:.054,.23,alongX?.054:.25,0,ang);
    }
   }
  }
 }
 area('upper','paifang',48);
 for(const [x,z] of [[299.1,488.35],[302.7,488.35],[308.3,488.35],[311.9,488.35]]){
  for(const [h,w] of [[.11,.59],[.25,.49],[.39,.42]])cut('rock',pale,x,54+h,z,w,.14,w);
  for(let i=0;i<3;i++)cut('timber',wood,x,57.56+i*.15,z,.47+i*.28,.16,.54+i*.21);
 }
 for(const [x,w,h] of [[300.9,4.15,4.15],[305.5,6.22,4.85],[310.1,4.15,4.15]]){
  shape(gable,'rock',0x645f54,x,54+h+.045,488.35,w+.54,.66,1.94);
  for(let i=0;i<Math.ceil(w/.25);i++)cyl('rock',0x716c60,x-w*.5+i*.25,54+h+.04,489.29,.12,.14,.12,Math.PI/2);
 }
 function teaPot(x,y,z,k=1){
  orb('matte',0x81543b,x,y+.12*k,z,.27*k,.20*k,.24*k);
  cyl('matte',0x79503c,x,y+.225*k,z,.18*k,.033*k);
  orb('matte',0x534239,x,y+.254*k,z,.052*k,.052*k);
  rod('matte',0x81543b,[x+.09*k,y+.12*k,z],[x+.20*k,y+.20*k,z],.065*k,taper);
  rim('matte',0x75503b,x-.124*k,y+.14*k,z,.17*k,.19*k,.20*k,Math.PI/2);
 }
 function dish(x,y,z,size,food){
  shape(bowl,'matte',0xddd6bb,x,y+.067*size,z,.40*size,.135*size,.40*size);
  rim('matte',0x53675f,x,y+.123*size,z,.398*size,.17*size,.398*size);
  cyl('matte',food,x,y+.115*size,z,.339*size,.013*size);
 }
 const foodColors=[0x924323,0xc89451,0xa95c33,0x834027,0xb48351,0x7e744a,0xa27a45];
 const makeStock=marketStock(T,low,night);
 materials.steam=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:{phase:clock,cloud:{value:streams}},
  vertexShader:'varying vec2 v;varying float seed;void main(){v=uv;seed=position.x*.81+position.z*.34;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`uniform float phase;uniform sampler2D cloud;varying vec2 v;varying float seed;
  void main(){float t=phase*.34;float n=texture2D(cloud,vec2(v.x*.46+seed*.07,v.y*.50-t*.36+seed)).r;
   float bend=(v.x-.50-.17*sin(v.y*7.-t*3.+seed)-.22*(n-.66))/(.075+v.y*.24);
   float plume=exp(-bend*bend)*smoothstep(.0,.19,v.y)*(1.-smoothstep(.52,1.,v.y));
   gl_FragColor=vec4(.98,.86,.70,plume*smoothstep(.42,.87,n)*.39);
   #include <colorspace_fragment>
  }`});
 const floorStreet='inside4';
 for(const s of design.shops.filter(v=>v.level===4)){
  const {x,y,z,side,width}=s,index=(s.index+(side<0?3:-10))%7;
  const [name,first,second,third,paint]=types[index],face=side>0?Math.PI:0,dir=-side;
  area(floorStreet,'shop-'+Math.floor((x-188)/(low?8:10))+'-'+side,low?16:31);
  const X=u=>x+dir*u,Z=v=>z+side*v;
  const counter=side>0?.39:2.02,w=side>0?width-.20:2.04,workZ=Z(counter);
  for(const u of [-width*.465,width*.465]){
   const px=X(u);cut('rock',pale,px,y+.13,Z(.06),.29,.26,.32);
   cut('timber',wood,px,y+1.50,Z(.08),.19,2.66,.24);
   cut('timber',gold,px,y+2.64,Z(.08),.24,.10,.28);
   for(let j=0;j<3;j++)cut('timber',wood,px,y+2.75+j*.105,Z(.10-j*.04),.27+j*.19,.11,.28+j*.12);
  }
  const bg=['#642d23','#35453a','#59412e','#56322a','#345550','#3a432f','#4b392b'][index];
  cut('timber',dark,x,y+2.96,Z(.22),width-.12,.15,.75);
  if(side>0){
   cut('rock',0x817d70,x,y-.075,Z(1.25),width-.06,.15,2.50);
   for(const u of [-width*.485,width*.485])block('timber',wood,X(u),y+1.26,Z(1.42),.085,2.52,1.56);
   block('light',0xe4b87a,x,y+2.82,Z(1.01),width*.67,.037,.076);
   for(let k=0;k<8;k++)block('matte',k%2?paint:0x69433a,X((k-3.5)*(w/8)),y+3.10,Z(-.25),w/8+.003,.055,.94,-side*.19);
   cut('timber',dark,x,y+1.28,Z(2.18),width-.20,2.56,.12);
  }else{
   for(const u of [-1.39,1.39]){
    cut('timber',wood,X(u),y+1.22,Z(.16),.67,2.38,.23);
    for(const j of [-1,0,1])cut('timber',gold,X(u+j*.18),y+1.75,Z(.026),.033,.94,.045);
   }
  }
  const shopZone=zone;
  area(floorStreet,shopZone+'-wares',low?4.8:10);
  area(floorStreet,shopZone,low?17:28);
  const depth=side>0?.69:.51;
  cut('timber',dark,x,y+.075,workZ,w-.11,.15,depth-.075);
  cut('timber',paint,x,y+.47,workZ,w-.06,.74,depth-.04);
  for(let k=0;k<4;k++){
   const px=X(w*((k+.5)/4-.5));
   cut('timber',k%2===0?wood:paint,px,y+.46,Z(counter-depth*.50),w*.224,.59,.056);
   cut('metal',gold,px,y+.68,Z(counter-depth*.50-.032),.16,.023,.030);
  }
  cut(index===5?'timber':'metal',index===5?wood:0xa1a099,x,y+.871,workZ,w,.075,depth);
  area(floorStreet,shopZone+'-wares',low?4.8:10);
  const h=y+.914,px=X(-w*.22),pz=workZ;
  // Each kitchen keeps its frequently used stock in reach of the serving side.
  const kitX=X(-w*.33),backZ=Z(1.83);
  if(index===1||index===2||index===3){
   const barY=y+1.84;
   rod('metal',0xb4ada0,[kitX-.27,barY,backZ],[kitX+.27,barY,backZ],.027);
   for(let k=0;k<3;k++){
    const xx=kitX+(k-1)*.19,dy=.23+k*.044;
    rod('metal',0xa9a499,[xx,barY-.01,backZ],[xx+.015,barY-dy,backZ],.020);
    orb('metal',0xabaa9d,xx+.015,barY-dy-.062,backZ,.107,.133,.038);
   }
   for(let k=0;k<4;k++)cyl('matte',k%2?0xb7baa7:0xe0d8bb,X(-w*.41),h+.033+k*.029,pz,.21,.047);
  }else{
   const tones=index===5?[0x69846a,0x9d7755]:index===0?[0xa64d30,0x875a34]:[0xa5946c,0x986649];
   for(let j=0;j<6;j++){
    const xx=X((j%3-1)*.23+w*.17),yy=y+1.33+Math.floor(j/3)*.22;
    if(index===6)cut('matte',tones[j%2],xx,yy+.10,backZ,.21,.19,.17);
    else cyl('matte',tones[j%2],xx,yy+.115,backZ,.18,.22);
    cyl('metal',0x987f55,xx,yy+.229,backZ,.18,.025);
   }
  }
  if(index===0||index===3){
   cut('metal',iron,px,h+.074,pz,index===0?1.12:.84,.15,.52);
   cut('metal',0xb9ad92,px,h+.17,pz,index===0?1.08:.81,.062,.52);
   block('broth',foodColors[index],px,h+.207,pz,index===0?1.025:.76,.019,.48);
   for(const dx of [-.113,.113])cut('metal',0xaca386,px+dx*(index===0?1.5:1.12),h+.226,pz,.018,.041,.48);
   for(const dz of [-.072,.072])cut('metal',0xaca386,px,h+.226,pz+dz*1.11,index===0?1.03:.76,.041,.016);
   for(let j=0;j<15;j++){
    const xx=px+(random()-.5)*.60,zz=pz+(random()-.5)*.32;
    if(index===3){
     const spread=.12+.13*random(),end=[xx+spread,h+.46+.12*random(),zz+(random()-.5)*.14];
     rod('timber',0xd4ae6d,[xx,h+.20,zz],end,.014);
     orb('matte',j%2?0xb36748:0x996741,xx+spread*.15,h+.25,zz,.062,.075,.052);
    }
    else{
     const y0=h+.227,c=j%4?0xb64021:0x9d452c,a=j*2.4;
     const u=.055*Math.cos(a),v=.055*Math.sin(a);
     rod('matte',c,[xx-u,y0,zz-v],[xx,y0+.011,zz],.027);
     rod('matte',c,[xx,y0+.011,zz],[xx+u*.8-v*.24,y0+.021,zz+v*.8+u*.24],.022,taper);
     if(j%3===0)shape(gem,'matte',0xe5be83,xx+.026,y0+.004,zz-.027,.018,.009,.012,0,a);
    }
   }
   if(index===0)for(const [j,dx,dz] of [[0,-.23,-.13],[1,.01,.14],[2,.22,.02],[3,.21,-.13]]){
    const yy=h+.237,colour=[0xc7ac7e,0xce9b75,0x8c503d,0x699049][j];
    for(let k=0;k<3;k++)shape(gem,'matte',colour,px+dx+k*.021,yy+k*.005,pz+dz-k*.015,.072,.037,.046,0,k*1.7);
   }
   const dishX=X(w*.12);
   dish(dishX,h,workZ,.78,0xa66c42);
   for(let k=0;k<8;k++)shape(gem,'matte',k%2?0x64824d:0xc8aa77,dishX+.086*Math.cos(k*2.4),h+.099,workZ+.072*Math.sin(k*2.4),.052,.029,.044);
  }else if(index===1||index===2){
   const height=index===1?.22:.30;
   cyl('metal',0x787b73,px,h+height*.5,pz,.54,height);
   rim('metal',0xbbbaac,px,h+height,pz,.55,.32,.55);
   cyl('matte',0x9c7950,px,h+height-.014,pz,.46,.013);
   rod('timber',wood,[px-.13,h+.14,pz],[px+.18,h+.50,pz+.04],.045);
   for(const off of [.08,.32]){
    const xx=X(w*off);dish(xx,h,pz,.84,foodColors[index]);
    for(let j=0;j<5;j++)rim('matte',index===1?0xd9ae68:0xaf7a42,xx+.020*Math.cos(j*2.4),h+.104+j*.002,pz+.015*Math.sin(j*2.4),.22-j*.018,.068,.14+j*.011);
    for(let k=0;k<9;k++)shape(gem,'matte',k%3?0x688044:0xb98b59,xx+(random()-.5)*.18,h+.127,pz+(random()-.5)*.14,.024,.010,.032,0,k);
   }
  }else if(index===4){
   for(let j=0;j<3;j++){
    const xx=X((j-1)*.39);shape(bowl,'matte',0xe4cfa0,xx,h+.12,pz,.36,.25,.36);
    cyl('matte',[0xb58758,0x974d36,0xdecfad][j],xx,h+.206,pz,.31,.022);
    for(let k=0;k<7;k++)shape(gem,'matte',k%2?0xd4b68a:0x965234,xx+(random()-.5)*.23,h+.223,pz+(random()-.5)*.16,.036,.027,.030);
   }
  }else if(index===5){
   cut('timber',0x945b38,px,h+.033,pz,.70,.065,.39);
   teaPot(px,h+.06,pz,1.21);
   for(let j=0;j<3;j++){
    const xx=X(.12+j*.22),ceramic=j%2?0xdec689:0xdfd9c7;
    cyl('matte',ceramic,xx,h+.013,pz,.20,.025);
    shape(bowl,'matte',ceramic,xx,h+.075,pz,.16,.11,.16);
    orb('matte',ceramic,xx,h+.13,pz,.145,.038);
    cyl('matte',0x897d5a,xx,h+.151,pz,.041,.020);
   }
  }else{
   for(let j=0;j<6;j++){
    const xx=X((j%3-1)*.31),zz=workZ+(Math.floor(j/3)-.5)*.22;
    cut('matte',j%2?0xc2a16a:0x916548,xx,h+.10,zz,.28,.20,.18);
    cut('matte',0x9a4130,xx,h+.10,zz-side*.096,.063,.185,.018);
   }
   const trayX=X(-w*.28);
   cut('timber',0xac8658,trayX,h+.044,pz,.55,.088,.42);
   for(let j=0;j<5;j++)for(let k=0;k<7;k++){
    const xx=trayX+(k-3)*.058,zz=pz+(j-2)*.068,dy=.12+.013*Math.sin(k*2.5);
    shape(gem,'matte',k%2?0xc29155:0xc99f64,xx,h+dy,zz,.108,.047,.048,0,0,k%2?.53:-.53);
   }
  }
  if(index===4||index===6){
   const displayX=X(index===4?0:-w*.28),span=index===4?1.23:.63;
   const frontZ=workZ-side*.24,backZ=workZ+side*.22;
   block('glass',0xc9d6c8,displayX,h+.24,frontZ,span,.47,.016);
   block('glass',0xc9d6c8,displayX,h+.477,workZ,span,.016,.47);
   for(const dx of [-span/2,span/2]){
    block('metal',0x9a9686,displayX+dx,h+.235,frontZ,.023,.47,.023);
    block('metal',0x9a9686,displayX+dx,h+.235,backZ,.023,.47,.023);
   }
  }
  if([1,2,6].includes(index)){
   const xx=X(w*.38);
   for(let j=0;j<3;j++){cyl('timber',0xb08148,xx,h+.075+j*.105,pz,.34,.12);rim('timber',0xd0a267,xx,h+.134+j*.105,pz,.35,.085,.35);}
   for(let j=-2;j<=2;j++)block('timber',0xc69760,xx+j*.05,h+.35,pz,.035,.017,.24);
  }
  area(floorStreet,shopZone,low?20:29);
  // Existing shop illustrations are split into a rear display and four
  // front-lit dish cards. These still read from across the lane with stock culled.
  const [source,column]=[['food2',0],['food1',0],['food1',1],['food1',2],['food1',3],['food2',2],['food2',3]][index];
  const image=(key,u,v,bw,bh,depth,left,bottom,right,top)=>{
   shape(quad,key,0xffffff,X(u),y+v,Z(depth),bw,bh,1,0,face,0,[left,bottom,right,top]);
  };
  const slice=(u,v,bw,bh,depth,l,b,r,t)=>image(source,u,v,bw,bh,depth,(column+l)/4,b,(column+r)/4,t);
  const signFace=(title,sub,u,v,bw,bh,depth,bg,fg)=>{
   cut('timber',dark,X(u),y+v,Z(depth+.035),bw+.062,bh+.063,.09);
   shape(quad,'marketSign',0xffffff,X(u),y+v,Z(depth-.023),bw,bh,1,0,face,0,atlas.get(title,sub,bg,fg));
  };
  const back=side>0?2.09:2.32;
  slice(0,1.48,width-.35,2.01,back,.055,.245,.945,.688);
  // Kickboards retain dish photos at their original proportion. Two shops
  // serve packaged goods and tea with accompanying snacks; price the trays in house.
  const front=counter-depth*.5-.048;
  if(index<5)slice(0,.455,w-.095,.635,front,.061,.045,.929,.256);
  else image('teaMenu',0,.455,w-.095,.645,front,.001,index===5?.502:.002,.999,index===5?.998:.498);
  for(const u of [-1,1])cut('metal',gold,X(u*(w*.5-.075)),y+.46,Z(front-.012),.022,.67,.021);
  const sash=['#a02113','#f4c543','#992c1e','#cb3614','#0faaa4','#298753','#ae471c'][index];
  const ink=index===1?'#62240b':'#fff1af';
  signFace(first,name,0,2.76,width*.83,.53,-.22,sash,ink);
  for(const v of [2.46,3.055])block('light',0xce8538,x,y+v,Z(-.245),width*.85,.021,.034);
  const aw=width*.87,bandDepth=side>0?.28:.49;
  if([1,2,3].includes(index)){
   const col=index-1;
   for(let j=0;j<3;j++){
    const b=[.505,.283,.068][j],t=[.720,.492,.274][j];
    image('menus',aw*(j-1)/3,2.23,aw*.328,.36,bandDepth,(col+.023)/4,b,(col+.975)/4,t);
   }
  }else{
   const texts=[[['鲜毛肚','28元'],['黄牛肉','28元'],['鸭肠','26元']],[],[],[],
    [['桂花冰粉','10元'],['红糖凉糕','12元'],['红豆冰粉','12元']],
    [['沱茶','12元'],['茉莉','15元'],['陈皮清茶','16元']],
    [['手炒胡豆','8元'],['花椒豆干','12元'],['山城麻花','10元']]][index];
   for(let j=0;j<3;j++){
    const u=aw*(j-1)/3,l=.065+j*.222;
    if(index<5)slice(u-aw*.098,2.22,aw*.117,.29,bandDepth,l,.114,l+.207,.230);
    else image('teaMenu',u-aw*.098,2.22,aw*.117,.29,bandDepth,(j+.12)/4,(index===5?.5:0)+.16,(j+.86)/4,(index===5?.5:0)+.38);
    signFace(texts[j][0],texts[j][1],u+aw*.060,2.22,aw*.194,.31,bandDepth+.01,j===1?sash:'#f4ca67',j===1?ink:'#6f210e');
   }
  }
  // A recessed row of shades lights the food below the fascia.
  for(let j=0;j<4;j++){
   const u=width*(j-1.5)*.215;
   rod('metal',iron,[X(u),y+2.87,Z(.78)],[X(u),y+2.50,Z(.78)],.014);
   shape(taper,'metal',0xae7436,X(u),y+2.48,Z(.78),.26,.105,.26);
   orb('light',0xffd479,X(u),y+2.406,Z(.78),.15,.091,.15);
  }
  block('light',0xcb8742,x,y+2.035,Z(bandDepth+.11),aw,.030,.042);
  const stock=[],rand=rng(0x719+s.index*579),upper=side>0?1.63:2.02;
  function put(kind,u,v,dep,w,h,tint=0xffffff,rz=0,rx=0,stretch=w){
   stock.push({kind,x:X(u),y:y+v,z:Z(dep),w,h,d:stretch,tint,rz:rz*dir,rx:rx*side,ry:rand()*6.28});
  }
  const bright=[0xffeed4,0xffffff,0xfdd1ad,0xffe6ae,0xf0f4bf],bottles=[0xf3e37c,0xfef6dd,0xb5e5f4,0xf9b880];
  for(let row=0;row<3;row++){
   const level=[.89,1.29,1.68][row],dep=upper+(row-1)*.05;
   block('timber',0x99602e,x,y+level-.031,Z(dep),width*.86,.061,.34);
   block('light',0xb68c56,x,y+level-.051,Z(dep-.161),width*.85,.018,.018);
   for(let j=0;j<18;j++){
    const u=(j-8.5)*width*.046,k=(j+row*2+index)%9,kind=k<4?'bottle':k<7?'jar':index===4?'cup':'tin';
    const ww=(kind==='bottle'?.099:kind==='jar'?.134:.125)*(1+rand()*.13);
    put(kind,u,level+.003,dep-.025+rand()*.045,ww,kind==='bottle'?.265+rand()*.075:.16+rand()*.095,kind==='bottle'?bottles[(j+row)%4]:bright[(j+index)%5]);
   }
  }
  // Compact display along the back of the worktop, tiered above the main pots.
  const serviceDepth=side>0?.91:counter+.12,displayWidth=side>0?w-.15:w-.055;
  const rackHeight=side>0?1.016:1.42;
  block('metal',0xb49d70,x,y+rackHeight-.026,Z(serviceDepth),displayWidth,.052,.32);
  for(const u of [-.46,.46])block('metal',0x817052,X(u*displayWidth),y+(rackHeight+.87)*.5,Z(serviceDepth),.035,rackHeight-.87,.21);
  for(let j=0;j<7;j++){
   const u=(j-3)*displayWidth*.134;
   const count=j%3===index%3?4:3,kind=index===4?'cup':index===5&&j%2?'cup':'bowl';
   for(let k=0;k<count;k++)put(kind,u,rackHeight+k*.033,serviceDepth,.185,.092,bright[(j+index)%5]);
  }
  // Hanging goods are separated in depth from the menu; the lowest peppers
  // and sausage links hang below its edge when looking head-on.
  const hangDepth=side>0?.70:1.65;
  rod('metal',gold,[X(-width*.425),y+2.38,Z(hangDepth)],[X(width*.425),y+2.38,Z(hangDepth)],.023);
  for(let chain=0;chain<8;chain++){
   const u=(chain-3.5)*width*.109,top=2.36,drop=.14+.12*rand(),dep=hangDepth+(chain%2)*.12;
   const stringLen=.37+drop;
   rod('timber',0xc19d6b,[X(u),y+top,Z(dep)],[X(u+.018),y+top-stringLen,Z(dep)],.009);
   for(let k=0;k<5;k++){
    const spicy=index<=3||index===6;
    const kind=spicy?(chain%3===1?'link':'chili'):(chain%2?'ginger':'bun');
    const ww=spicy?(kind==='link'?.067:.083):.083,hh=spicy?.19:.113;
    put(kind,u+(k%2?.038:-.036),top-drop-k*.072,dep+(k%2)*.026,ww,hh,spicy?bright[(k+chain)%5]:(index===5?0xbbbf6c:0xffc96a),(k%2?.36:-.33));
   }
  }
  // Steamer bands stay individually legible. Food and skewers occupy shallow
  // trays against the wings of the counter, behind the collision boundary.
  for(const flank of [-1,1]){
   const u=flank*w*.402,dep=counter;
   if(index===0||index===1||index===2||index===6){
    const n=flank<0?4:6;
    for(let k=0;k<n;k++)put('basket',u,.914+k*.073,dep,.28,.098,bright[(k+index)%5]);
    for(let k=0;k<5;k++)put('bun',u+.077*Math.sin(k*2.4),.914+(n-1)*.073+.083,dep+.060*Math.cos(k*2.4),.077,.052);
   }else{
    for(let j=0;j<3;j++)for(let k=0;k<5;k++)put(index===5?'cup':'bowl',u+(j-1)*.115,.914+.025*k,dep+(j%2)*.072,.124,.069);
   }
  }
  for(const flank of [-1,1]){
   const u=flank*w*.295,dep=side>0?.095:counter-.17,baseY=side>0?1.04:.953;
   if(side>0){
    const tray=w*.223;
    cut('timber',0x805335,X(u),y+baseY-.067,Z(dep),tray,.13,.22);
    block('matte',index<4?0x634634:0xa07d55,X(u),y+baseY-.001,Z(dep),tray-.035,.011,.194);
    for(const dz of [-.104,.104])block('metal',0x9c8465,X(u),y+baseY+.005,Z(dep+dz),tray,.015,.012);
   }
   for(let j=0;j<19;j++){
    const q=(j%10-4.5)*w*.019,v=dep+Math.floor(j/10)*.084;
    if(index===0||index===3||index===6)put('skewer',u+q,baseY,v,.035,.23+.16*rand(),bright[j%5],(rand()-.5)*.48,(rand()-.5)*.28);
    else put(index===1?'bun':index===2?'chili':index===4?'ginger':'cup',u+q,baseY,v,.055+.027*rand(),.059+.04*rand(),bright[(j+index)%5],(rand()-.5)*.24);
   }
  }
  // Individual specials are up front. Bays keep one side for a high display,
  // the other for hanging produce; neither projects into the walking lane.
  const hot=index<4,wingX=w*.434,fore=side>0?.085:counter-.12;
  const trayY=1.44,wingDepth=side>0?.44:counter+.02;
  block('timber',0x9b6031,X(wingX),y+trayY-.032,Z(wingDepth),.47,.064,.39);
  for(const dx of [-.18,.18])block('metal',gold,X(wingX+dx),y+1.176,Z(wingDepth+.10),.024,.53,.024);
  for(let j=0;j<3;j++)for(let k=0;k<4;k++){
   const u=wingX+(k-1.5)*.096,dep=wingDepth+(j-1)*.104;
   const kind=index===5?'cup':index===4?'jar':index===6?'tin':j===1?'flask':'bottle';
   put(kind,u,trayY,dep,kind==='bottle'?.077:.085,.14+(j*.038)+rand()*.04,bottles[(k+index)%4]);
  }
  const railU=-w*.405,railZ=side>0?.13:1.94;
  rod('metal',gold,[X(railU-.22),y+2.53,Z(railZ)],[X(railU+.22),y+2.53,Z(railZ)],.019);
  for(let strand=0;strand<4;strand++){
   const u=railU+(strand-1.5)*.110,drop=.11+(strand%3)*.09;
   rod('timber',0xad8c5b,[X(u),y+2.55,Z(railZ)],[X(u),y+1.59+drop,Z(railZ)],.010);
   for(let k=0;k<7;k++){
    const kind=hot||index===6?(strand%3===0?'link':'chili'):index===5?'ginger':'bun';
    put(kind,u+(k%2?.028:-.02),2.28-k*.091+drop,railZ+(k%2)*.043,.10,kind==='chili'?.188:.135,
     index===5?[0xabb653,0xb99558,0xc4c667][strand%3]:index===4?0xffd98f:bright[(k+strand)%5],k%2?.36:-.30);
   }
  }
  // A curved timber tray, full glazed dishes and class-specific food at the serving edge.
  const featureU=index===0?.14*w:index===3?.02*w:index===5?-.02*w:.08*w;
  if(hot){
   const baseX=X(featureU);
   shape(bowl,'metal',0xc4a765,baseX,y+1.035,Z(fore),.50,.19,.30);
   for(let k=0;k<15;k++){
    const a=k*2.40,r=.12*Math.sqrt((k+.5)/15),kind=index===0?'chili':index===3?'skewer':index===1?'bun':'ginger';
    put(kind,featureU+Math.cos(a)*r,1.078+.043*(1-r/.15),fore+Math.sin(a)*r*.68,.062,kind==='skewer'?.28:.082,bright[k%5],kind==='skewer'?(rand()-.5)*.50:(rand()-.5)*.9);
   }
  }else if(index===5){
   teaPot(X(featureU),y+1.008,Z(fore),1.53);
   for(let k=0;k<5;k++)put('cup',featureU+(k-2)*.12,.918,fore-.04,.105,.072,bright[k%5]);
  }else{
   for(let j=0;j<3;j++){
    const u=featureU+(j-1)*.23,d=fore+.024;
    shape(bowl,'matte',index===4?0xcce2cc:0xd0a76c,X(u),y+1.00,Z(d),.24,.16,.21);
    for(let k=0;k<7;k++)put(index===6?'ginger':'bun',u+.062*Math.cos(k*2.4),1.044+.018*(k%3),d+.055*Math.sin(k*2.4),.061,.056,index===4?[0xcf6443,0xffecb8,0xb59152][j]:bright[k%5]);
   }
  }
  area(floorStreet,'market-stock-'+s.index,low?5.6:8.6);
  const stockMesh=makeStock(stock,dir);stockMesh.name='r6b-market-stock-'+s.index;
  freeMeshes.push({group,zone,limit,mesh:stockMesh});
  if(index<=3||index===5){
   const steamDepth=counter-.045,steamX=index===5?-w*.22:-w*.215;
   for(let k=0;k<2;k++)shape(quad,'steam',0xffffff,X(steamX+(k-.5)*.15),y+1.58+k*.05,Z(steamDepth+.025*k),.39,.83,1,0,face+k*.47,0,[0,0,1,1]);
  }
  area(floorStreet,shopZone,low?17:28);
  // Readable from either end of the street: dress the thick side returns, and
  // project a two-sided illuminated flag into the aisle above head height.
  const flagU=-width*.38,flagDepth=-.35;
  const trade=['火锅','小面','酸辣粉','串串','冰粉','盖碗茶','山货'][index];
  const flagInk=index===1?'#62240b':'#fff2ad',flagUv=atlas.get(trade,'',sash,flagInk);
  cut('timber',dark,X(flagU),y+2.59,Z(flagDepth),.080,.61,.48);
  for(const hand of [-1,1]){
   const angle=hand*Math.PI/2;
   shape(quad,'marketSign',0xffffff,X(flagU)+hand*.048,y+2.59,Z(flagDepth),.45,.53,1,0,angle,0,flagUv);
   const u=hand*(width*.465-.094),dep=side>0?1.00:.31,slot=side>0?.86:.47;
   const cardUv=index<5?[(column+.064)/4,.054,(column+.29)/4,.252]:[.004,index===5?.505:.005,.249,index===5?.995:.495];
   shape(quad,index<5?source:'teaMenu',0xffffff,X(u),y+1.47,Z(dep),slot,.66,1,0,-hand*dir*Math.PI/2,0,cardUv);
  }
  for(const end of [-1,1])block('light',0xc49842,X(flagU),y+2.59+end*.277,Z(flagDepth),.092,.020,.48);
  const flagX=X(-width*.38);
  rod('metal',iron,[flagX,y+3.05,Z(.05)],[flagX,y+3.02,Z(-.54)],.029);
  cut('matte',paint,flagX,y+2.65,Z(-.41),.043,.61,.31);
  label(name.slice(-2),'',flagX+.025,y+2.69,Z(-.41),.28,.19,Math.PI/2,bg,'#ffdeb0');
  lantern(X(width*.415),y+2.43,Z(-.26),.78);
  area(floorStreet,'far-'+shopZone,42);
  const frontage=side>0?.52:1.90;
  slice(0,1.19,width*.89,2.31,frontage,.055,.033,.947,.695);
  if(index>=5)image('teaMenu',0,.45,width*.86,.66,frontage-.016,.001,index===5?.502:.002,.999,index===5?.998:.498);
  shape(quad,'marketSign',0xffffff,x,y+2.76,Z(-.246),width*.83,.53,1,0,face,0,atlas.get(first,name,sash,ink));
  for(const hand of [-1,1])shape(quad,'marketSign',0xffffff,X(flagU)+hand*.048,y+2.59,Z(flagDepth),.45,.53,1,0,hand*Math.PI/2,0,flagUv);

 }
 for(const {x,z,y} of baySeats(design.shops)){
  area(floorStreet,'seats-'+Math.floor((x-188)/10),low?11:24);
  for(const [dx,w,h,d] of [[0,.70,.76,.54],[-.65,.36,.45,.48]]){
   cut('timber',wood,x+dx,y+h-.038,z,w,.076,d);
   for(const i of [-1,1])for(const j of [-1,1])cut('timber',dark,x+dx+i*(w/2-.06),y+(h-.075)/2,z+j*(d/2-.06),.056,h-.075,.057);
  }
  cyl('matte',0xa58457,x+.22,y+.80,z,.08,.085);dish(x-.04,y+.76,z,.60,0x997144);
 }
 area('inside4','covered-street',37);
 paving(188.01,257.98,463.02,467.48,19.5,'food');
 for(let x=217.25;x<229;x+=.44){
  for(const s of [-1,1])rod('timber',wood,[x,24.16,465.25+s*2.72],[x,25.04,465.25],.105);
 }
 for(const side of [-1,1]){
  let a=[217.3,23.55,465.25+side*1.72];
  for(let j=1;j<=12;j++){
   const b=[217.3+j*.94,23.56-.16*Math.abs(Math.sin(j*Math.PI/4)),a[2]];
   rod('metal',iron,a,b,.018);if(j%3===2)lantern(b[0],b[1]-.29,b[2],.81);a=b;
  }
 }
 area('outside','gate',48);
 const ashlar=[0xaaa79c,0xa4a398,0xa7a59b,0xa1a096,0xa7a59b,0xaaa99e];
 for(const [a,b] of [[206.83,213.46],[232.56,240.18]]){
  area('outside','gate-wall-'+a,37);
  for(let j=0;j<22;j++){
   let l=a;
   for(let k=0;l<b-.01;k++){
    const r=Math.min(b,l+(k===0&&j%2?.54:1.00+.14*random()));
    cut('masonry',ashlar[(j+k)%6],(l+r)/2,7.65+(j+.5)*.495,451.70+(random()-.5)*.022,r-l-.013,.477,.14);
    l=r;
   }
  }
 }
 area('outside','gate-vault',39);
 // Radial joints continue into the barrel rather than stopping at the facade.
 for(let j=0;j<7;j++)for(let i=0;i<19;i++){
  const a=Math.PI*(i+.012)/19,b=Math.PI*(i+.988)/19,r=2.472,outer=j===0?2.945:2.53;
  const form=new T.Shape();
  for(const [k,v] of [[a,r],[a,outer],[b,outer],[b,r]].entries()){
   const [angle,rad]=v;form[k?'lineTo':'moveTo'](rad*Math.cos(angle),rad*Math.sin(angle));
  }
  form.closePath();const geometry=new T.ExtrudeGeometry(form,{depth:j===0?.22:.605,bevelEnabled:true,bevelSize:.007,bevelThickness:.007,bevelSegments:1});
  shape(geometry,'masonry',ashlar[(i+j+1)%6],223,9.75,450.905+j*.612,1,1,1);
 }
 for(const side of [-1,1]){
  const x=223+side*2.43;
  for(let k=0;k<6;k++)for(let j=0;j<5;j++)cut('masonry',ashlar[(j+k)%6],x+side*.065,base+.207+j*.419,451.23+k*.686,.20,.407,.677);
  // Leaves are fully open, their studs and iron straps face the walkable vault.
  const px=223+side*2.30;
  cut('timber',0x70392b,px,base+1.14,453.60,.12,2.26,1.79);
  for(const dy of [.24,1.05,2.02])block('metal',iron,px-side*.068,base+dy,453.60,.027,.078,1.76);
  for(let j=0;j<5;j++)for(let k=0;k<5;k++)orb('bronze',gold,px-side*.084,base+.30+j*.37,452.91+k*.33,.085,.096,.096);
  rim('bronze',gold,px-side*.115,base+.96,452.98,.19,.22,.20,0);
 }
 function stoneLion(x,z,mirror){
  area('outside','lion-'+x,low?13:23);
  const y=base,m='masonry',body=0xa6a398,raised=0xb5b0a2,groove=0x77766c;
  const ball=(c,xx,h,zz,w,hh,d)=>shape(egg,m,c,x+xx,y+h,z+zz,w,hh,d);
  function curl(points,r,c=raised){
   const curve=new T.CatmullRomCurve3(points.map(v=>new T.Vector3(...v)));
   const tube=new T.TubeGeometry(curve,Math.max(6,points.length*(low?1:2)),r,low?4:6,false);
   shape(tube,m,c,x,y,z,1,1,1);
  }
  // Each loft changes its outline along its height, so paws broaden below
  // the wrists and the lower jaw projects beyond the throat.
  function carving(rings,c=body){
   const v=[],ix=[],n=low?12:20;
   for(const [cx,h,cz,rx,rz] of rings)for(let k=0;k<n;k++){
    const angle=k/n*Math.PI*2;
    v.push(cx+rx*Math.cos(angle),h,cz+rz*Math.sin(angle));
   }
   for(let j=0;j<rings.length-1;j++)for(let k=0;k<n;k++){
    const i=j*n+k,t=j*n+(k+1)%n;ix.push(i,i+n,t,t,i+n,t+n);
   }
   for(let k=1;k<n-1;k++)ix.push(0,k,k+1,(rings.length-1)*n,(rings.length-1)*n+k+1,(rings.length-1)*n+k);
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.setIndex(ix);g.computeVertexNormals();
   shape(g,m,c,x,y,z,1,1,1);
  }
  cut(m,stone,x,y+.065,z,.76,.13,.86);cut(m,pale,x,y+.15,z,.71,.060,.80);
  cut(m,groove,x,y+.205,z,.62,.068,.71);cut(m,raised,x,y+.268,z,.71,.073,.78);
  carving([[0,.30,.092,.20,.20],[0,.39,.11,.25,.24],[0,.57,.14,.24,.23],
   [0,.74,.07,.185,.21],[0,.88,-.015,.21,.19],[0,.99,-.07,.185,.16]]);
  for(const u of [-1,1]){
   ball(body,u*.16,.53,.16,.29,.38,.35);
   carving([[u*.173,.31,-.205,.092,.106],[u*.175,.367,-.201,.083,.077],
    [u*.154,.47,-.145,.059,.068],[u*.148,.63,-.09,.067,.074],[u*.141,.75,-.062,.090,.098],
    [u*.13,.825,-.04,.080,.095]]);
   for(let toe=0;toe<4;toe++)ball(raised,u*.173+(toe-1.5)*.034,.329,-.275-.014*Math.sin(toe),.047,.049,.074);
   for(let k=0;k<3;k++)curl([[u*(.18+.029*k),.75,.06],[u*(.247+.011*k),.60,.12],
    [u*.263,.48,.23],[u*.212,.42,.25]],.012,body);
  }
  const bx=mirror*.186;
  ball(raised,bx,.397,-.232,.18,.18,.18);
  for(let k=0;k<3;k++)curl([[bx-.076,.40,-.25],[bx-.045,.449,-.272],[bx+.031,.459,-.264],
   [bx+.077,.408,-.25]].map(([xx,h,zz])=>[xx,h-k*.012,zz-k*.014]),.006,groove);
  // A heavy brow, two cheek pads and an open maw are the silhouette of a
  // guardian lion in the Emeishan and Potala stone references.
  carving([[0,.83,-.081,.14,.12],[0,.90,-.103,.176,.155],[0,1.00,-.108,.198,.168],
   [0,1.095,-.117,.214,.171],[0,1.19,-.116,.204,.155],[0,1.25,-.088,.174,.132],[0,1.278,-.058,.120,.095]]);
  carving([[0,.87,-.19,.097,.09],[0,.888,-.216,.146,.117],[0,.924,-.238,.157,.130],
   [0,.943,-.235,.141,.111]],raised);
  ball(0x554e43,0,.967,-.276,.272,.094,.133);
  for(const u of [-1,1]){
   ball(body,u*.102,1.029,-.253,.196,.159,.166);
   ball(groove,u*.117,1.136,-.24,.123,.094,.087);
   ball(raised,u*.120,1.137,-.266,.085,.070,.077);
   ball(0x74736a,u*.124,1.14,-.298,.042,.044,.023);
   curl([[u*.026,1.158,-.287],[u*.083,1.207,-.278],[u*.150,1.212,-.245],[u*.204,1.165,-.193]],.025);
   curl([[u*.052,1.111,-.275],[u*.116,1.093,-.279],[u*.176,1.109,-.224]],.013);
   curl([[u*.020,1.015,-.353],[u*.074,1.008,-.35],[u*.122,1.018,-.320],[u*.161,1.046,-.285]],.023);
   shape(taper,m,raised,x+u*.109,y+.983,z-.334,.035,.075,.039,0,0,Math.PI);
   ball(body,u*.187,1.192,-.010,.104,.128,.077);
   ball(groove,u*.189,1.207,-.042,.06,.065,.027);
  }
  ball(0x888578,0,1.075,-.301,.151,.094,.104);
  for(const u of [-1,1])ball(0x5f6056,u*.043,1.071,-.344,.035,.023,.022);
  for(let k=0;k<7;k++)ball(raised,(k-3)*.028,.944,-.338+.022*Math.abs(k-3)/3,.025,.030,.028);
  // Low spiral ridges sit against the mane. They follow its surface around
  // the ears, then trail into pointed locks beneath the jaw.
  for(const u of [-1,1])for(let k=0;k<7;k++){
   const h=1.235-(k%4)*.073,cz=.036-(k<4?.074:0),xx=u*(.173+.027*Math.sin(k*.9));
   const pts=[];
   for(let j=0;j<=11;j++){
    const a=j*.575+k,r=.052*(1-j*.066);
    pts.push([xx+u*(.015*Math.sin(a)+.010*j/11),h+r*Math.sin(a),cz+r*Math.cos(a)]);
   }
   curl(pts,.013,k%2?body:raised);
  }
  for(let k=0;k<5;k++){
   const xx=(k-2)*.057;
   curl([[xx,1.25,-.17],[xx-.013,1.275,-.12],[xx+.012,1.285,-.062],[xx+.024,1.257,-.016]],.014);
   curl([[xx*.67,.881,-.238],[xx*.80,.848,-.208],[xx+.014,.799,-.164],[xx*.81,.754+Math.abs(k-2)*.021,-.155]],.014);
  }
  curl([[-.17,.845,-.082],[-.12,.816,-.166],[0,.786,-.176],[.12,.816,-.166],[.17,.845,-.082]],.016,groove);
  ball(raised,0,.765,-.178,.066,.081,.038);
  curl([[mirror*.15,.40,.29],[mirror*.239,.49,.29],[mirror*.244,.68,.23],
   [mirror*.202,.741,.157],[mirror*.184,.698,.123]],.036);
  const dx=x+mirror*.263;
  cyl(m,stone,dx,y+.51,z+.17,.34,.146,.34,Math.PI/2);
  rim(m,raised,dx,y+.51,z+.089,.33,.15,.33,Math.PI/2);
 }
 stoneLion(219.10,450.55,-1);stoneLion(226.90,450.55,1);
 area('outside','gate-threshold',32);
 for(const x of [216.8,220.2,225.8,229.2]){
  for(const [dy,diam,h] of [[.07,.57,.14],[.19,.49,.12],[.31,.46,.13],[.42,.43,.08]])cyl('rock',pale,x,base+dy,449.5,diam,h);
  for(let i=0;i<3;i++)cut('timber',i%2?wood:0x824333,x,base+3.57+i*.17,449.5,.45+i*.25,.18,.49+i*.17);
 }
 function slope(a,b,c,d,y0,y1){
  const g=gridMesh([a,y0,c, b,y0,c, b,y1,d, a,y1,d],[0,0,1,0,1,1,0,1],[0,2,1,0,3,2]);
  shape(g,'rock',pale,0,0,0,1,1,1);
 }
 const {a:ra,b:rb,c:rc,d:rd}=gateRamp;
 slope(ra,rb,rc,rd,base+.014,base+.30);
 for(let i=0;i<17;i++)block('rock',stone,(ra+rb)/2,base+gateHeight(rc+.18+i*.20)+.015,rc+.18+i*.20,rb-ra-.06,.011,.018);
 cut('rock',stone,(220.84+ra)/2,base+.075,rd-.465,ra-220.84,.15,.31);
 cut('rock',pale,(220.84+ra)/2,base+.15,rd-.155,ra-220.84,.30,.31);
 cut('rock',pale,(220.84+rb)/2,base+.15,rd+.16,rb-220.84,.30,.32);
 slope(220.84,rb,rd+.32,rd+3.92,base+.30,base+.014);
 area('inside1','foyer-fittings',29);
 for(const side of [-1,1]){
  const x=223+side*4.85;
  for(const z of [458.9,462.5,466.2]){
   const xx=x-side*.02;
   for(const dy of [.19,1.28,2.48])cut('timber',wood,xx,base+dy,z,.25,.11,2.73);
   for(const dz of [-1.33,1.33])cut('timber',wood,xx,base+1.35,z+dz,.24,2.61,.12);
   for(let j=0;j<4;j++){
    const zz=z+(j-1.5)*.51,px=xx-side*.29;
    cyl('matte',j%2?0x805744:0xb0996d,px,base+1.28,zz,.24,.29);cyl('timber',dark,px,base+1.44,zz,.24,.04);
   }
   board(side<0?'巷口茶食':'山城小灶','嘉 滨 路',xx-side*.23,base+2.29,z,1.86,.32,-side*Math.PI/2,'#493830','#f2d398');
  }
 }
 area('inside1','foyer',32);paving(217.56,228.44,455.25,471.44,base,'gate');
 for(const r of design.rooms.filter(r=>r.f.id.endsWith('F-lift'))){
  const {y}=r.f,n=r.story;area(r.group,'lift-'+n,23);
  const x=221.23,z=486.16;
  for(const side of [-1,1]){
   const px=x+side*.69;
   cut('metal',side<0?0x9b9f9a:0xb4b6ae,px,y+1.18,z,1.37,2.36,.12);
   for(let j=0;j<4;j++)block('metal',j%2?0x9da39f:0xa7ada9,px+(j-1.5)*.306,y+1.18,z-.065,.297,2.28,.012);
   cut('metal',0x747976,x+side*1.47,y+1.22,z-.035,.16,2.45,.24);
   cut('metal',0xb8bab2,x+side*1.39,y+1.21,z-.14,.035,2.41,.052);
  }
  cut('metal',iron,x,y+2.44,z,3.03,.16,.23);
  board('▲　'+n+' F','观 光 电 梯',x,y+2.65,z-.075,.89,.34,Math.PI,'#242e28','#ffbf71');
  cut('metal',0x747771,222.76,y+1.27,483.90,.37,.414,.13);
  cut('metal',0xbcbcaf,222.64,y+1.27,483.80,.19,.39,.06);
  for(const [j,c] of [[0,0xeeb774],[1,0xadb0a9]]){
   cyl('metal',iron,222.64,y+1.34-j*.14,483.754,.102,.036,.102,Math.PI/2);
   cyl('light',c,222.64,y+1.34-j*.14,483.73,.069,.012,.069,Math.PI/2);
   const arrow=gridMesh([-.022,-.010,0, 0,.018,0, .022,-.010,0],[0,0,.5,1,1,0],[0,1,2]);
   shape(arrow,'matte',0x423c31,222.64,y+1.34-j*.14,483.722,1,1,1,0,0,j*Math.PI);
  }
  for(const dx of [-1.26,-.63,0,.63,1.26])block('metal',iron,x+dx,y+.014,485.98,.58,.021,.04);
  for(const [j,title] of ['11F　城市阳台','9F　临江观景廊','4F　巴渝美食街','1F　嘉滨路'].entries())
   board(title,'',219.12,y+1.36-(j%2)*.30,481.58+Math.floor(j/2)*1.20,1.12,.25,Math.PI/2,'#443a2f','#ebd1a3');
 }
 for(const r of design.rooms.filter(r=>/^4F-balcony-|^9F-gallery(?:-link)?$/.test(r.f.id))){
  const {a,b,c}=r,y=r.f.y;
  for(let x=a+.25;x<b-.15;x+=4.8){
   area('outside','gallery-'+y+'-'+Math.floor(x/12),low?22:34);
   for(const [dy,w,h,d] of [[.12,.38,.24,.36],[.29,.31,.10,.31]])cut('rock',pale,x,y+dy,c+.17,w,h,d);
   for(const [j,w] of [[0,.43],[1,.64],[2,.88]]){
    cut('timber',j%2?wood:dark,x,y+2.72+j*.16,c+.15,w,.16,.32+j*.13);
    for(const side of [-1,1])rod('timber',wood,[x+side*w*.30,y+2.72+j*.16,c+.11],[x+side*w*.59,y+2.90+j*.16,c+.11],.12,cube);
   }
  }
  for(let x=a+.14;x<b-.06;x+=.30){
   area('outside','gallery-'+y+'-'+Math.floor(x/12),low?22:34);
   rod('timber',wood,[x,y+3.36,c-.34],[x,y+3.66,c+1.64],.104);
   cyl('rock',0x72685b,x,y+3.50,c-.32,.14,.17,.14,Math.PI/2);
   shape(gem,'rock',stone,x+.13,y+3.45,c-.35,.15,.14,.056);
  }
  for(let x=a+.42;x<b-.60;x+=1.60){
   area('outside','gallery-'+y+'-'+Math.floor(x/12),28);
   cut('timber',wood,x,y+.55,c+.034,.12,1.07,.13);
   cut('timber',0x926747,x,y+1.073,c+.034,.17,.072,.17);
   const end=Math.min(x+1.60,b-.10);
   if(end-x<.55)continue;
   for(let j=0;j<3;j++){
    const cx=x+(end-x)*(j+.5)/3;
    cut('timber',wood,cx,y+.56,c+.034,.052,.82,.064);
    rod('timber',wood,[cx-.17,y+.64,c+.034],[cx,y+.84,c+.034],.04,cube);
    rod('timber',wood,[cx,y+.84,c+.034],[cx+.17,y+.64,c+.034],.04,cube);
   }
  }
 }
 for(const r of design.rooms.filter(r=>r.f.plane)){
  const p=r.f.plane,xAxis=!!p.gx,slope=xAxis?p.gx:p.gz,l=xAxis?r.a:r.c,h=xAxis?r.b:r.d;
  area('outside',r.f.id.split('-run')[0]+'-'+Math.floor(p.y/6),24);
  for(const side of [-1,1]){
   const edge=xAxis?(side<0?r.c+.043:r.d-.043):(side<0?r.a+.043:r.b-.043);
   const pt=t=>xAxis?[t,p.y+(t-p.x)*slope+1.075,edge]:[edge,p.y+(t-p.z)*slope+1.075,t];
   if(!r.f.id.includes('stone'))rod(r.f.id.includes('blue')?'timber':'metal',r.f.id.includes('blue')?wood:0x8e9087,pt(l),pt(h),.075);
  }
  const n=design.parts.filter(part=>part.support===r.f.id).length;
  for(let j=0;j<n;j++){
   const step=(h-l)/n,head=slope>0?l+step*j:h-step*j,top=p.y+(head-(xAxis?p.x:p.z))*slope+Math.abs(slope*step);
   const edge=head+Math.sign(slope)*.034;
   block('rock',r.f.id.includes('blue')?0x8eaaa9:0xa39a87,xAxis?edge:(r.a+r.b)/2,top+.004,xAxis?(r.c+r.d)/2:edge,xAxis?.047:r.b-r.a-.10,.010,xAxis?r.d-r.c-.10:.047);
  }
 }
 const roots=new Map();
 function attach({group,zone,limit},mesh){
  const key=group+'/'+zone;let node=roots.get(key);
  if(!node){node=new T.Group();node.name='r6b-'+zone;node.userData.range=limit;batch(group).add(node);roots.set(key,node);}
  if(!mesh.material.transparent)mesh.renderOrder=-3;
  node.add(mesh);mesh.updateMatrixWorld(true);mesh.matrixAutoUpdate=false;mesh.matrixWorldAutoUpdate=false;
 }
 for(const entry of chunkMap.values()){
  const {pos,norm,col,lamps,uv,idx,mat}=entry,g=new T.BufferGeometry();
  g.setAttribute('position',new T.Float32BufferAttribute(pos,3));
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  g.setAttribute('normal',new T.Int16BufferAttribute(Int16Array.from(norm,v=>Math.round(clamp(v,-1,1)*32767)),3,true));
  g.setAttribute('color',new T.Uint8BufferAttribute(Uint8Array.from(col,v=>Math.round(clamp(v,0,1)*255)),3,true));
  g.setAttribute('fixtureLight',new T.Uint8BufferAttribute(lamps,3,true));
  g.setIndex(idx);g.computeBoundingSphere();g.computeBoundingBox();
  const mesh=new T.Mesh(g,materials[mat]);mesh.name='r6b-'+entry.zone+'-'+mat;
  attach(entry,mesh);
 }
 chunkMap.clear(); // BufferAttribute now owns the packed arrays.
 for(const entry of freeMeshes)attach(entry,entry.mesh);
 freeMeshes.length=0;
 for(const [key,node] of roots){
  let near=null;
  const front=/^r6b-shop-\d+--?1$/.test(node.name),far=node.name.startsWith('r6b-far-shop-');
  const nearRange=low?6.2:9.35;
  if(front)node.userData.range=nearRange;
  if(far)near=new T.Box3().setFromObject(roots.get(key.replace('/far-','/')));
  const children=node.children.map(mesh=>[mesh,new T.Box3().setFromObject(mesh)]);
  zones.push([node,new T.Box3().setFromObject(node),node.userData.range,children,/^r6b-(shop-|market-stock-)/.test(node.name),near,nearRange]);
 }
 // If all four corners see the same solid pier, only the detail between the eye
 // and that pier can be visible. This only narrows our own decorative batches.
 const corner=new T.Vector3();
 function pierDistance(cam){
  const eye=cam.position;
  if(eye.x<220.5||eye.x>225.5||eye.z<450.98||eye.z>455.20||eye.y<7.65||eye.y>9.75)return Infinity;
  const wall=eye.x<223?220.5:225.5;let max=0;
  for(const u of [-1,1])for(const v of [-1,1]){
   corner.set(u,v,.2).unproject(cam).sub(eye);
   const t=(wall-eye.x)/corner.x;if(!Number.isFinite(t)||t<=0)return Infinity;
   const y=eye.y+t*corner.y,z=eye.z+t*corner.z;
   if(y<7.651||y>9.749||z<450.982||z>455.198)return Infinity;
   max=Math.max(max,corner.length()*t);
  }
  return max+.16;
 }
 const frustum=new T.Frustum(),viewMatrix=new T.Matrix4(),previousView=new T.Matrix4();
 atlas.tex.needsUpdate=true;let previous=-1;
 return {update(camera,n){
  if(!camera)return;
  clock.value=(performance.now()*.001)%4096;night.value=n;
  if(previous!==n){
   materials.sign.emissiveIntensity=.38-.14*n;
   previous=n;
  }
  if(camera.isCamera){
   camera.updateWorldMatrix(true,false);
   viewMatrix.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse);
   if(viewMatrix.equals(previousView))return;
   previousView.copy(viewMatrix);frustum.setFromProjectionMatrix(viewMatrix);
  }
  const cap=camera.isPerspectiveCamera?pierDistance(camera):Infinity;
  for(const [node,box,range,children,market,near,nearRange] of zones){
   const d=box.distanceToPoint(camera.position);
   node.visible=(!near||near.distanceToPoint(camera.position)>nearRange)&&d<=Math.min(range,cap)&&(!camera.isCamera||frustum.intersectsBox(box));
   if(!node.visible)continue;
   for(const [mesh,b] of children){
    mesh.visible=!market||!camera.isCamera||frustum.intersectsBox(b)&&b.distanceToPoint(camera.position)<=range;
    if(mesh.userData.spokes){
     const [fine,coarse]=mesh.userData.spokes;
     const useFine=d<(low?2.18:2.70);mesh.geometry.setDrawRange(useFine?0:fine,useFine?fine:coarse);
    }
   }
  }
 }};
}
