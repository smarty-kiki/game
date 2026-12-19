"use strict";
const V = {};
(() => {
const blocks = [null];
function block(name,base,type='',glow=0,accent='') {
  blocks.push({name,base,type,glow,accent});
}
block('Bloom turf','9254be','turf',0,'493862');
block('Umbral rock','433658','rock');
block('Twilight bark','42264c','wood');
block('Orchid bough','b051cd','leaf',.09);
block('Star crystal','58ebff','gem',.95);
block('Sanctum brick','615476','brick');
block('Sunspore','ffb870','gem',1);
block('Cloud marble','c9b2d8','brick');
block('Tide bough','2875bb','leaf',.09);
block('Tide turf','347a97','turf',0,'354664');
block('Amber turf','c97670','turf',0,'65425a');
block('Roselight','ff68be','gem',.95);
block('Duskmoss','6d3b9c','leaf',.04);
block('Aster frond','ca75fb','grass',.18);
block('Sea fern','51d9e3','grass',.28);
block('Dawn cap','fe857f','cap',.3);
block('Ivory stem','ecd7ca','wood');
block('Starbells','ffabde','flower',.86);
block('Blue lanterns','69faff','flower',.92);
block('Void slate','302745','brick');
block('Lumen lattice','81ddef','path',.65);
block('Vein stone','5e496e','ore',.45);
block('Dawn bough','ff907e','leaf',.14);
block('Sun grass','ffbe79','grass',.25);
block('Runestone','594577','rune',.72);
block('Heart of the gate','ffbdff','gate',1);
block('Skyfall','51edff','water',.74);
block('Echo core','ffdd8a','gem',1);
block('Trailing bloom','da67fe','vine',.35);
block('Trailing tide','3fd8ee','vine',.4);
block('Astral bark','665587','wood');
block('Moon turf','b59add','turf',0,'625578');
block('Veil cap','8d79ee','cap',.36);
block('Rift glass','bf88ff','gem',.9);
block('Pearl petal','f899cc','leaf',.14);
block('Lagoon leaf','33c0ba','leaf',.14);
block('Rose basalt','965356','rock');
block('Honey gills','e59764','wood',.26);
block('Fireweed','ffa246','vine',.58);
const soft=id=>[39,14,15,18,19,24,26,27,29,30].includes(id);
const solid=id=>id>0&&!soft(id);
const protectedId=id=>id===26||id===28;
let seed=7348;
function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
function hash(x,z){
  let h=Math.imul(x,374761393)+Math.imul(z,668265263)|0;
  h=Math.imul(h^h>>>13,1274126177);return ((h^h>>>16)>>>0)/4294967296;
}
const mix=(a,b,t)=>a+(b-a)*t, clamp=(a,l,h)=>Math.max(l,Math.min(h,a));
function noise(x,z){
  const a=Math.floor(x),b=Math.floor(z);x-=a;z-=b;x*=x*(3-2*x);z*=z*(3-2*z);
  return mix(mix(hash(a,b),hash(a+1,b),x),mix(hash(a,b+1),hash(a+1,b+1),x),z);
}
// Column-major 16x16 chunks, y runs from -64 to 95.
const chunks=new Map(), dirty=new Set(), lights=new Map();
const key=(x,z)=>(x>>4)*65536+(z>>4);
const index=(x,y,z)=>(((x&15)*16+(z&15))*160+y+64);
function get(x,y,z){
  if(y< -64||y>95)return 0;
  const c=chunks.get(key(x,z));return c?c.data[index(x,y,z)]:0;
}
let live=false;
function set(x,y,z,id){
  if(y< -64||y>95)return;
  let c=chunks.get(key(x,z));
  if(!c){
    if(!id)return;
    c={x:x&~15,z:z&~15,data:new Uint8Array(40960),lo:y,hi:y};
    chunks.set(key(x,z),c);
  }
  c.lo=Math.min(y,c.lo);c.hi=Math.max(y,c.hi);
  const n=index(x,y,z),old=c.data[n];
  if(old===id)return;
  c.data[n]=id;
  if(blocks[old]?.glow>=.86||blocks[id]?.glow>=.86||id===25||old===25){
    V.lightDirty=true;
    const k=x+','+y+','+z;
    if(blocks[id]?.glow>=.86||id===25)lights.set(k,[x+.5,y+.5,z+.5,id]);
    else lights.delete(k);
  }
  if(live)for(let a=x-1;a<=x+9;a+=2)for(let b=z-9;b<=z+1;b+=2){
    let adj=chunks.get(key(a,b));if(adj)dirty.add(adj);
  }
}
function box(x,y,z,w,h,d,id){
  for(let a=x;a<x+w;a++)for(let b=z;b<z+d;b++)for(let j=y;j<y+h;j++)set(a,j,b,id)
}
const islands=[],cores=[],gates=[];
const biomeNames=['Amethyst Wilds','Azure Hollows','Emberfen','Moonreach'];
function island(x,z,rx,rz,y,b,name,style=''){
  const land={x,z,y,rx,rz,b,name,style,cols:[],floor:new Map()};islands.push(land);
  let turf=[1,10,11,32][b], rough=[4,6,3,8][b];
  for(let i=x-rx-3;i<=x+rx+3;i++)for(let j=z-rz-3;j<=z+rz+3;j++){
    let u=(i-x)/rx,v=(j-z)/rz,r=Math.hypot(u,v);
    const n=noise(i*.13+34,j*.13),m=noise(i*.32,j*.32);
    let edge=r+(n-.5)*.32+(m-.5)*.17;
    if(edge>1)continue;
    let top=y+Math.round((noise(i*.09,j*.09)-.5)*rough+(m-.5)*1.6);
    if(style==='home'&&Math.abs(i)<14&&j<19)top=12-(j<7?1:0)+(Math.abs(i)>7?1:0);
    if(style==='gate'&&r<.74||style==='final'&&r<.62||style==='core'&&r<.35)top=y;
    if(style==='speck')top=y+Math.round((n-.5)*2);
    let depth=Math.max(2,Math.round((1-Math.pow(edge,.82))*rx*1.45+(m*.24+.08)*rx+hash(i,j)*2));
    for(let h=top-depth;h<top;h++){
      let streak=noise(i*.37+h*.03,j*.37);
      set(i,h,j,hash(i+h,j)<.027?22:streak<.32?20:2);
    }
    set(i,top,j,turf);land.cols.push([i,top+1,j,r]);land.floor.set(i*4096+j,top+1);
    if(rand()<.051&&edge>.72){
      let l=1+Math.floor(rand()*6);
      box(i,top-depth-l,j,1,l,1,b===1?30:29);
    }
  }
  return land;
}
const ground=(l,x,z)=>l.floor.get(x*4096+z);
function tree(x,y,z,b,h=5){
  let log=b===1?31:3,leaf=[4,9,23,13][b];
  box(x,y,z,1,h,1,log);
  for(let i=0;i<4;i++){
    let a=[1,-1,0,0][i],d=[0,0,1,-1][i],k=y+h-2+Math.floor(rand()*2);
    set(x+a,k-1,z+d,log);set(x+a,k,z+d,log);set(x+a*2,k,z+d*2,log);
    if(h>5&&rand()<.85)set(x+a,y,z+d,log);
  }
  for(let i=-4;i<=4;i++)for(let j=-4;j<=4;j++){
    let r=Math.hypot(i,j)+rand()*1.5;
    if(r>4.55)continue;
    let low=y+h-1-Math.floor(rand()*1.6),high=y+h+Math.floor((4.55-r)*.68);
    for(let k=low;k<=high;k++)set(x+i,k,z+j,k===low&&b===0?13:leaf);
    if(r>2.6&&rand()<.29){
      let len=Math.min(low-y-1,1+Math.floor(rand()*4));
      for(let k=1;k<=len;k++)if(!get(x+i,low-k,z+j))set(x+i,low-k,z+j,b===1?30:29);
      if(rand()<.32&&len>0)set(x+i,low-len,z+j,b===1?19:18);
    }
  }
}
function mushroom(x,y,z,b,h){
  box(x,y,z,1,h,1,17);
  let r=h>4?3:2;
  for(let a=-r;a<=r;a++)for(let d=-r;d<=r;d++){
    let dist=Math.hypot(a,d);if(dist>r+.3)continue;
    set(x+a,y+h-(dist>r-.65?1:0),z+d,b===2?16:33);
    if(dist<r-.8)set(x+a,y+h-1,z+d,7);
  }
}
function spire(x,y,z,h,id){
  box(x,y,z,1,h,1,id);
  for(let i=0;i<3;i++){
    let a=[1,-1,0][i],d=i===2?1:0;
    box(x+a,y,z+d,1,Math.max(1,Math.floor(h*(.25+rand()*.55))),1,id);
  }
}
function pillar(x,y,z,h){
  box(x-1,y,z-1,3,1,3,6);box(x,y+1,z,1,h,1,20);
  set(x,y+2,z,25);box(x-1,y+h,z-1,3,1,3,6);set(x,y+h+1,z,8);
}
function gate(l){
  let {x,z,y}=l;y++;
  gates.push({x:x+.5,y,z:z+.5});
  box(x-8,y-1,z-4,17,1,9,6);
  for(let i=-6;i<=6;i++)for(let j=0;j<=12;j++){
    let d=Math.hypot(i,j-6);
    if(d<4.6)set(x+i,y+j,z,26);
    else if(d<6.6){
      box(x+i,y+j,z-1,1,1,3,20);
      set(x+i,y+j,z+1,d<5.32?34:(i+j)%4===0?25:6);
    }
  }
  for(let a of [-1,1]){
    pillar(x+8*a,y,z+2,a===1?8:6);
    box(x+a*6-1,y,z-2,3,3,5,20);
    set(x+6*a,y+3,z+2,7);
  }
  for(let i=-2;i<=2;i++)set(x+i,y+13-Math.abs(i),z+1,20);
  set(x,y+13,z+1,25);set(x,y+14,z+1,12);
  // A raised threshold leads into the ring.
  box(x-2,y,z+2,5,1,2,6);box(x-2,y+1,z+1,5,1,1,8);
}
function sanctuary(l){
  let {x,z,y}=l;y++;
  box(x-3,y-1,z-3,7,1,7,6);
  for(let a of [-1,1])for(let d of [-1,1])pillar(x+4*a,y,z+d*4,3+Math.floor(rand()*6));
  box(x-1,y,z-1,3,1,3,20);set(x,y+1,z,25);set(x,y+2,z,28);
  cores.push({x:x+.5,y:y+2.5,z:z+.5,name:l.name,lit:false});
}
function dress(l){
  let {b,style:s,x,z}=l;
  let placed=[];
  for(let n=0;n<l.rx*1.7;n++){
    let [a,h,d,r]=l.cols[Math.floor(rand()*l.cols.length)];
    if(r>.86||s==='home'&&d<21&&Math.abs(a)<15||s==='gate'&&(d>z-6||Math.abs(a-x)<9)||s==='core'&&r<.5||s==='final'&&r<.55)continue;
    if(placed.some(p=>Math.hypot(p[0]-a,p[1]-d)<6))continue;
    placed.push([a,d]);
    let f=rand();
    if(f<.25||b===3&&f<.75)spire(a,h,d,2+Math.floor(rand()*6),[12,5,7,34][b]);
    else if(f<.34||b===2&&f<.84)mushroom(a,h,d,b,3+Math.floor(rand()*5));
    else tree(a,h,d,b,4+Math.floor(rand()*5));
  }
  for(let [a,h,d,r] of l.cols){
    if(get(a,h,d)||rand()>.34||s==='home'&&Math.abs(a)<2&&d>=9)continue;
    let tuft=rand()<.21?(b===1?19:18):[14,15,24,14][b];
    set(a,h,d,tuft);
  }
}
function generate(){
  let home=island(0,23,21,21,12,0,'Bloomwatch','home');
  const hub=island(25,-49,18,16,10,0,'The Hollow Gate','gate');
  let blue=island(-39,-22,20,18,6,1,'Tideglass','core');
  let ember=island(73,-19,23,21,17,2,'Cinder Vale','core');
  let moon=island(-21,-113,24,20,14,3,'Pale Crown','core');
  let beyond=island(6,132,24,24,32,2,'Daybreak','final');
  for(let data of [[-62,46,26,22,19,0],[62,40,16,20,3,1],[-91,-76,21,20,22,2],[104,-101,30,21,6,1],[-5,-43,6,6,1,1],[-29,-79,8,8,18,0],[52,-69,7,9,19,1],[38,77,12,12,21,3],[-30,80,13,14,2,2],[-114,0,19,21,4,3],[123,12,20,18,19,0]]){
    island(...data,biomeNames[data[5]]);
  }
  for(let l of islands)dress(l);
  for(let [x,z,h] of [[12,1,7],[-11,7,7],[15,10,7],[-13,12,6]]){
    let y=ground(home,x,z);if(!y){box(x-2,3,z-1,5,9,6,2);box(x-2,12,z-1,5,1,6,1);y=13}tree(x,y,z,0,h);
  }
  for(let [x,z,h,b] of [[13,-44,7,0],[36,-48,9,0],[39,-53,6,1],[15,-55,7,0]])tree(x,ground(hub,x,z),z,b,h);
  for(let [x,z,h,id] of [[6,5,3,5],[-6,6,3,34],[8,5,4,34],[7,9,2,5]])spire(x,ground(home,x,z),z,h,id);
  for(let x of [19,33]){
    let z=-27;while(!ground(hub,x,z))z--;
    let y=ground(hub,x,z);
    for(let i=0;i<(x===19?2:1);i++)box(x+i,-35,z+1,1,y+35,1,27);
  }
  gate(hub);gate(beyond);[blue,ember,moon].forEach(sanctuary);
  for(let n=0;n<140;n++){
    let a=rand()*6.283,r=45+rand()*195,x=Math.round(Math.cos(a)*r),z=Math.round(Math.sin(a)*r);
    let radius=2+Math.floor(rand()*Math.min(9,r*.052));
    if(islands.some(l=>Math.hypot(x-l.x,z-l.z)<radius+Math.max(l.rx,l.rz)+7))continue;
    let y=Math.floor(-24+rand()*65),b=n%4;
    if(z<0&&Math.abs(x/z)<.75&&y>2)y-=29;
    let l=island(x,z,radius,radius,y,b,biomeNames[b],'speck');
    let h=ground(l,x,z);
    if(radius>6&&n%2)tree(x,h,z,b,5);
    else if(n%3)spire(x,h,z,2+n%5,[34,5,12,34][b]);
    else if(radius>4)pillar(x,h,z,5);
  }
  V.landmarks?.();
  live=true;
}
Object.assign(V,{blocks,soft,solid,protectedId,rand,hash,mix,clamp,noise,chunks,dirty,lights,get,set,box,islands,cores,gates,biomeNames,generate});
})();
