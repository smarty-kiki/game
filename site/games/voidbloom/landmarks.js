"use strict";
(() => {
const {islands,hash,noise,get,set,box,solid}=V;
V.spray=[];
const round=Math.round,dist=Math.hypot;
const terrain=[1,10,11,32],leaf=[4,9,23,13],glint=[12,5,7,34];
function disk(x,y,z,r,id){
  for(let i=-r;i<=r;i++)for(let j=-r;j<=r;j++)if(i*i+j*j<=(r+.25)**2)set(x+i,y,z+j,id);
}
function strand(x,y,z,length,b){
  for(let j=0;j<length;j++){
    if(solid(get(x,y-j,z)))break;
    set(x,y-j,z,j===length-1&&length>3?(b===1?19:18):b===1?30:29);
  }
}
// Lobed crowns supported by crooked branches and long buttress roots.
function crown(x,y,z,r,b){
  for(let i=-r;i<=r;i++)for(let j=-r;j<=r;j++){
    let q=hash(x+i,z+j),d=dist(i,j)+q*1.45;
    if(d>r+.55)continue;
    let low=y-round(q*1.55),top=y+round((r-d)*.46+noise((x+i)*.3,(z+j)*.3));
    for(let k=low;k<=top;k++){
      let mat=k===low&&b===0?13:leaf[b];
      if(b===0&&k===top&&hash(i+x,k+j)>.67)mat=35;
      if(b===1&&k===top&&q<.44)mat=36;
      set(x+i,k,z+j,mat);
    }
    if(d>r-1.6&&q<.29)strand(x+i,low-1,z+j,2+round(hash(i+27,j+y)*r*1.3),b);
    if(d<r-1&&q>.94)set(x+i,low-1,z+j,glint[b]);
  }
}
function banyan(x,y,z,h,b){
  const log=b===1?31:3;
  let w=h>=17?2:1;
  for(let k=0;k<h;k++){
    let a=x+round(Math.sin(k*.31)*w*.6),d=z+round(k*.064);
    disk(a,y+k,d,k<h*.49?w:1,log);
    if(k>2&&k<h*.63&&k%3===0)set(a+w,y+k,d,glint[b]);
  }
  for(let i=0;i<9;i++){
    let a=i*2.399,dx=Math.cos(a),dz=Math.sin(a);
    let radius=round(h*(.29+.21*hash(x,i))),height=h-round(h*(.09+.32*hash(i,z)));
    for(let j=0;j<=radius;j++){
      let px=x+round(dx*j),pz=z+round(dz*j)+1,py=y+height-round((radius-j)*.55);
      box(px,py-1,pz,1,3,1,log);
      if(j<radius*.84)disk(px,py,pz,1,log);
      if(j<=h*.35){
        let root=round(y+(1-j/(h*.35))*h*.26);
        box(px,y-2,pz,1,root-y+3,log);
      }
    }
    crown(x+round(dx*radius),y+height+1,z+round(dz*radius)+1,Math.max(3,round(h*.253+hash(x,i))),b);
  }
  crown(x,y+h,z+1,round(h*.4),b);
}
function shard(x,y,z,h,id,dir=1){
  let sign=Math.sign(h);
  for(let i=0;i<Math.abs(h);i++){
    let a=x+dir*Math.floor(i*.28),k=y+sign*i;
    let radius=Math.floor((Math.abs(h)-i)*.18);
    disk(a,k,z,radius,id);
    if(i>0&&Math.floor(i*.28)!==Math.floor((i-1)*.28))set(a-dir,k,z,id);
  }
  if(h>4)for(let i of [-1,1])box(x+i,y,z+1,1,Math.ceil(h*.47),1,id);
}
function falls(x,y,z,width,low){
  for(let i=0;i<width;i++){
    let start=y;
    box(x+i,low,z,1,start-low+1,1,27);
    if(i>0&&i<width-1)box(x+i,y,z-1,1,1,1,27);
    if(i%2===0)V.spray.push([x+i+.5,low+.6,z+.7]);
  }
}
function ridge(cx,y,cz,rx,rz,h,b){
  const r=Math.ceil(rx+1),s=Math.ceil(rz+1);
  for(let x=cx-r;x<=cx+r;x++)for(let z=cz-s;z<=cz+s;z++){
    let dx=(x-cx)/rx,dz=(z-cz)/rz;
    let edge=dist(dx,dz)+.28*(noise(x*.3,z*.3)-.5)+.16*Math.sin(Math.atan2(dz,dx)*5);
    if(edge>1)continue;
    let peak=round(y+h*Math.pow(1-edge,.86)+2*hash(x,z));
    let bottom=y-round(2+rx*(1-edge)*1.26);
    for(let k=bottom;k<=peak;k++){
      let l=noise(x*.41+k*.034,z*.39),top=peak-k;
      let id=top===0?terrain[b]:l<.36?20:l<.72?2:6;
      if(b===3&&top<h*.22&&l>.26)id=top===0?32:8;
      if(b===2&&l>.55&&top>0)id=37;
      set(x,k,z,id);
    }
    if(edge>.79&&hash(z,x)<.115)strand(x,bottom-1,z,round(3+hash(x,z)*9),b);
    if(hash(x+9,z)<.19)set(x,peak+1,z,b===1?15:b===2?24:14);
  }
}
function terrace(l){
  let {x,z,y,b}=l;
  for(let [a,h,d,r] of l.cols){
    let k=y+round(Math.max(0,r-.51)*6*noise(a*.2,d*.2)+Math.max(0,z-d)*.12);
    box(a,k+1,d,1,Math.max(h-k+13,24),1,0);
    if(k>=h)box(a,h-1,d,1,k-h+1,1,2);
    set(a,k,d,terrain[b]);
    let u=hash(a+31,d);
    if(u>.58)set(a,k+1,d,u>.92?(b===1?19:18):b===2?24:b===1?15:14);
  }
}
function pond(x,y,z,rx,rz,b){
  for(let i=-rx;i<=rx;i++)for(let j=-rz;j<=rz;j++){
    let r=dist(i/rx,j/rz)+.09*noise(i*.32,j*.32);
    if(r>1)continue;
    let a=x+i,d=z+j;
    box(a,y-3,d,1,3,1,2);
    box(a,y+1,d,1,3,1,0);set(a,y,d,27);
    if(r>.73&&hash(a,d)>.79)set(a,y+1,d,b===1?19:18);
  }
}
function obelisk(x,y,z,h,stone=6){
  for(let i=0;i<h;i++){
    let w=i<2||i===h-3?2:i>=h-2?0:1;
    box(x-w,y+i,z-w,2*w+1,1,2*w+1,i===0||i===h-3?20:stone);
    if(w===1){
      for(let k of [-1,1]){
        set(x+k,y+i,z,20);set(x,y+i,z+k,i%4===2?25:20);
      }
    }
  }
  set(x,y+h,z,7);
}
function hoop(x,y,z,r){
  for(let a=-r-1;a<=r+1;a++)for(let b=-r-1;b<=r+1;b++){
    if(Math.abs(dist(a,b)-r)>.67)continue;
    set(x+a,y+b,z,Math.abs(a+b)%4===0?7:25);
    set(x+a,y+b,z-1,20);
  }
}
function sanctuary(){
  // Frostbound shrine, backed by a serrated ridge.
  const x=-114,z=-2,y=5;
  for(let [a,d,h,w] of [[-13,-8,20,9],[-9,-12,30,8],[10,-9,35,10],[17,-4,23,7],[-18,3,11,6]])
    ridge(x+a,y,z+d,w,w,h,3);
  for(let i=0;i<5;i++)box(x-11+i,y+i-1,z-9+i,23-2*i,1,19-2*i,i%2?20:8);
  for(let i=-2;i<=2;i++)for(let j=-1;j<=1;j++){
    if(j===1&&i===0)continue;
    let a=x+i*3,d=z+j*4;
    box(a,y+4,d,1,8,1,8);
    set(a,y+4,d,6);set(a,y+10,d,25);
    box(a-1,y+11,d-1,3,1,3,20);
  }
  for(let t=0;t<=7;t++){
    let w=9-t;
    box(x-w,y+12+t,z-6,2*w+1,1,13,t===0||t%3===2?20:8);
    for(let side of [-1,1]){
      set(x+w*side,y+12+t,z+6,t%2===0?7:25);
      if(t===0)box(x+w*side,y+13,z-6,1,1,13,20);
    }
  }
  box(x-2,y+4,z-3,5,7,2,20);shard(x,y+4,z,6,5);
  hoop(x,y+25,z,5);shard(x,y+23,z,4,7,0);
  for(let i of [-1,1]){
    obelisk(x+9*i,y,z+9,10,8);
    shard(x+12*i,y,z+12,7,34,i);shard(x+7*i,y,z+12,4,5,-i);
    for(let j=0;j<4;j++)set(x+i*4,y+4-j,z+6+j,25);
  }
  box(x-2,y-1,z+10,5,1,10,6);box(x-2,y,z+10,5,3,10,0);
}
function fungus(x,y,z,h,r){
  for(let i=-2;i<h;i++){
    let a=x+round(Math.sin(i*.23)*h*.07);
    disk(a,y+i,z,i<2?2:1,17);
    if(i>3&&i%4===0)set(a+1,y+i,z+1,7);
  }
  for(let a=-r;a<=r;a++)for(let d=-r;d<=r;d++){
    let s=dist(a,d)+hash(a+x,z+d)*.46;
    if(s>r+.3)continue;
    let top=y+h+round((1-(s/r)**2)*r*.62),t=y+h+Math.floor((1-s/r)*.8);
    for(let i=t;i<=top+1;i++)set(x+a,i,z+d,i===t?(Math.sin(Math.atan2(d,a)*17)>.67?7:38):i===top+1&&noise(a*.42,d*.42)>.64?23:16);
    if(s>r-.76&&hash(x+a,z+d)>.76)box(x+a,t-2,z+d,1,2,1,39);
  }
}
function cavern(){
  // A faceted vault carved through the heart of Pale Crown.
  for(let x=-35;x<=-7;x++)for(let z=-125;z<=-89;z++){
    let r=dist((x+21)/13,(z+111)/16);
    if(r>1.04&&!(z>-104&&Math.abs(x+21)<6))continue;
    let arch=Math.max(.0,1-((x+21)/14)**2);
    let ceiling=Math.floor(-2+arch*(9+noise(x*.32,z*.26)*5));
    let floor=-6+round(Math.pow(r,2)*3+noise(x*.28,z*.3)*2);
    if(z>-101)ceiling-=3;
    if(z<-121&&Math.abs(x+21)<=4)ceiling=8;
    for(let y=floor;y<ceiling;y++)set(x,y,z,0);
    if(z<-94){
      box(x,floor-4,z,1,4,1,2);
      set(x,floor-1,z,r<.78?2:1);if(r<.83){box(x,-6,z,1,3,1,0);set(x,-5,z,2);set(x,-4,z,27)}
      if(hash(x,z)<.17&&r>.61)set(x,floor,z,19);
    }
    if(get(x,ceiling,z)&&hash(x,z)>.945)shard(x,ceiling-1,z,-round(2+3*hash(z,x)),hash(z,x)>.5?34:5);
  }
  for(let [x,z,h,id] of [[-30,-113,9,5],[-16,-115,10,34],[-26,-118,6,12],[-14,-106,8,5],[-28,-105,7,34],[-21,-116,7,5],[-25,-102,4,12],[-16,-101,6,34]]){
    disk(x,-5,z,3,2);disk(x,-4,z,2,20);shard(x,-3,z,h,id,x<-21?-1:1);
  }
  falls(-22,7,-121,3,-3);
  for(let i=0;i<8;i++)disk(-21+round(Math.sin(i)), -4,-101-i*2,1,6);
}
function span(){
  // The basalt ribs grow out of two smaller skerries.
  for(let [x,z,y,h] of [[62,40,3,17],[38,77,21,9]])ridge(x,y,z,10,11,h,1);
  for(let j=0;j<=37;j++){
    let t=j/37,a=62-round(24*t+2*Math.sin(t*6.28)),d=40+j;
    let top=round(16+t*9+6*Math.sin(t*Math.PI)),w=round(2+3*Math.abs(t-.5)+noise(a,d));
    let thick=round(3+13*Math.pow(2*t-1,4)+noise(a,d)*2);
    for(let i=-w;i<=w;i++){
      let h=top-round(Math.abs(i)*.25);
      box(a+i,h-thick,d,1,thick,1,2);set(a+i,h,d,10);
      if(Math.abs(i)===w&&hash(a,d)>.68)strand(a+i,h-thick-1,d,4+round(10*hash(i,d)),1);
      if(hash(a+i,d)<.5)set(a+i,h+1,d,15);
    }
    if(j===9||j===27)banyan(a,top+1,d,10,1);
  }
  falls(49,25,61,2,-26);
}
function landmarks(){
  // A double cascade, with flanking cliffs behind the gate.
  for(let x of [19,33]){
    let z=-27;while(!islands[1].floor.has(x*4096+z))z--;
    const y=islands[1].floor.get(x*4096+z);
    for(let i=0;i<(x===19?2:1);i++)box(x+i,-35,z+1,1,y+35,1,0);
    for(let i=-1;i<=1;i++){box(x+i,y-2,z-4,1,2,6,2);box(x+i,y,z-4,1,1,6,27)}
    falls(x-1,y,z+2,x===19?4:3,-46);
  }
  for(let a of [-1,1]){
    obelisk(25+a*10,11,-54,a<0?13:10);
    for(let j=0;j<7;j++){set(25+4*a,10,-43+j,j%3?6:25);set(25+4*a,11,-43+j,0)}
    shard(25+a*12,10,-42,5,12,a);
  }
  // The great flowering tree rises above a shallow mirror pool.
  terrace(islands[6]);pond(-62,19,50,14,10,0);
  banyan(-64,20,42,23,0);banyan(-80,20,53,10,0);banyan(-46,20,39,13,0);
  for(let j=0;j<14;j++)disk(-62+round(Math.sin(j*.49)*2),19,43+j,1,6);
  for(let a of [-1,1]){obelisk(-62+6*a,20,54,5);shard(-62+11*a,19,52,4,12,a)}
  for(let j=0;j<7;j++){
    disk(-64,20+j,43,3,3);
    if(j>1)set(-64,20+j,46,25);
  }
  for(let i=-7;i<=7;i+=2){
    let k=35+round(1.3*Math.sin(i));
    box(-64+i,k-3,47,1,5,1,29);set(-64+i,k-4,47,12);
  }
  // Sapphire basin.
  terrace(islands[9]);
  for(let [x,z,h,w] of [[86,-111,24,11],[98,-115,36,11],[114,-113,27,10],[122,-107,34,9],[126,-95,15,8],[83,-95,17,7]])
    ridge(x,6,z,w,w,h,1);
  pond(104,6,-99,19,14,1);
  box(96,7,-94,15,14,18,0);
  for(let [x,z,y,w] of [[91,-104,23,4],[98,-106,32,3],[115,-106,24,6],[121,-101,20,2]]){
    for(let i=0;i<w;i++){
      box(x+i,6,z-5,1,y-6,5,2);box(x+i,y,z-5,1,1,5,27);
      box(x+i,7,z,1,y-6,4,0);
    }
    falls(x,y,z,w,7);
    crown(x+1,y+2,z-5,4,1);
  }
  banyan(87,9,-93,14,1);banyan(119,8,-89,15,1);
  for(let i=0;i<11;i++)disk(102+round(Math.sin(i*.57)*3),6,-86-i*2,1,6);
  shard(93,6,-97,6,5);shard(111,6,-95,5,5);shard(115,6,-99,3,34);
  // Emberfen fan caps and basalt crags.
  terrace(islands[8]);
  for(let a of [-1,1])ridge(-91+a*13,22,-88,9,8,a===1?22:14,2);
  for(let [x,z,h,r] of [[-95,-82,17,8],[-83,-75,12,6],[-103,-73,9,5],[-93,-71,6,4],[-81,-65,7,4],[-102,-65,12,6],[-88,-86,10,4]])
    fungus(x,23,z,h,r);
  for(let i=0;i<14;i++){
    let a=-90+round(Math.sin(i*.47)*2),z=-61-i;
    set(a,22,z,37);set(a+1,22,z,37);
    if(i%4===1)set(a-1,23,z,7);
  }
  terrace(islands[15]);sanctuary();cavern();span();
  // Additional sky ridges and axial gardens at the far gate.
  for(let [x,z,w,h,b] of [[-53,-30,8,13,1],[86,-27,9,14,2],[123,12,14,29,0],[-5,-121,8,16,3],[-35,-126,7,19,3],[-96,-45,6,9,2],[42,-82,7,11,3]]){
    ridge(x,b===1?6:9,z,w,w,h,b);
  }
  banyan(-47,7,-15,15,1);banyan(-33,7,-31,13,1);
  for(let i of [-1,1]){
    obelisk(6+i*10,33,126,19,8);
    banyan(6+i*15,33,137,14,2);
    for(let j=0;j<3;j++)obelisk(6+i*6,33,139+j*4,5+j,8);
  }
  for(let x=-9;x<22;x++)for(let z=143;z<=156;z++)for(let y=33;y<=48;y++){
    let id=get(x,y,z);if([7,16,17,33].includes(id))set(x,y,z,0);
  }
  box(1,33,143,11,16,11,0);
  for(let j=0;j<16;j++)for(let i=-3;i<=3;i++){
    set(6+i,32,137+j,Math.abs(i)===3?25:8);box(6+i,33,137+j,1,4,1,0);
  }
  hoop(6,54,132,4);
  for(let a of [-1,1]){
    for(let k=0;k<4;k++){
      box(6+a*5,33,138+k*4,1,3,1,8);
      set(6+a*5,36,138+k*4,7);
    }
  }
  // The large sapphire grove opens around a stone lantern trail.
  for(let i=0;i<22;i++){
    let x=-39+round(i*.67),z=-22+i;
    if(i>5&&i<18){
      for(let a=-1;a<=1;a++){
        let height=6;
        box(x+a,height-2,z,1,3,1,a===0&&i%3?6:10);
        box(x+a,height+1,z,1,6,1,0);
        if(Math.abs(a)===1&&i%2)set(x+a,7,z,15);
      }
    }
    if(i>4&&i<17){
      for(let a of [-1,1])if(i%4===1){
        box(x+a*3,6,z,1,3,1,6);set(x+a*3,9,z,5);
      }
    }
  }
}
V.landmarks=landmarks;
V.shots=[
 ['Bloomwatch',[.5,17.95,10.65],[.5,14.6,-49],1.16],
 ['The Hollow Gate',[25.5,14.5,-30],[25.5,17.65,-49],1.13],
 ['Cloudroot',[-54,25,73],[-64,33,43],1.21],
 ['The Sapphire Basin',[104,11,-82],[104,17.1,-108],1.27],
 ['Emberfen',[-87,27,-50],[-95,32.8,-77],1.17],
 ['The Ivory Archive',[-104,13,39],[-114,19,-3],1.09],
 ['Prism Vault',[-21.25,.5,-101.5],[-22,1.3,-115],1.29],
 ['The Singing Span',[89,14,91],[50,19,58],1.07],
 ['Daybreak',[11.5,40,165],[6.5,43,132],1.1],
 ['Tideglass',[-25,10.9,-3],[-40,10,-22],1.18]
];
V.camera=function(i){
 const [name,eye,g,fov]=V.shots[i],dx=g[0]-eye[0],dz=g[2]-eye[2];
 return {name,eye,yaw:Math.atan2(dx,-dz),pitch:Math.atan2(g[1]-eye[1],dist(dx,dz)),fov};
};
})();
