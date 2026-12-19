"use strict";
(() => {
const {blocks,rand,hash,noise,mix,clamp}=V;
const rgb=s=>[0,2,4].map(i=>parseInt(s.slice(i,i+2),16));
// Two independently drawn tiles per face, with a common material palette.
function tile(id,face,variant){
  const {base,type,accent}=blocks[id],baseColor=rgb(base),soil=accent?rgb(accent):baseColor;
  const tex=new Uint8ClampedArray(1024),seed=variant*173+id*67+face*31;
  function pixel(x,y,c,f=1){
    if(x<0||x>15||y<0||y>15)return;
    const o=((15-y)*16+x)*4;
    for(let i=0;i<3;i++)tex[o+i]=c[i]*f;
    tex[o+3]=255;
  }
  if(['vine','flower','grass'].includes(type)){
    const vine=type==='vine',flower=type==='flower',c=baseColor;
    for(let i=0;i<(vine?3:flower?4:10);i++){
      let px=vine?3+i*5:2+Math.round(11*hash(seed,i)),len=vine?16:Math.floor(4+hash(seed+12,i)*11);
      const dir=px<8?-1:1;
      for(let k=0;k<len;k++){
        let y=vine?k:15-k,x=px+(vine?Math.round(Math.sin(k*.54+i)*1.5):Math.round(dir*k*k*.017));
        let light=.42+.45*k/len+.18*hash(i,seed);
        let stem=flower?[49,146,151]:c;
        pixel(x,y,stem,light);
        if(k<.63*len&&!flower)pixel(x-dir,y,c,light*.76);
        if((flower||vine)&&k%5===1){
          let a=k%2?1:-1;
          pixel(x+a,y,stem,light*1.18);pixel(x+2*a,y-1,stem,light*1.14);pixel(x+a,y-1,stem,light*.88);
        }
        if(flower&&k===len-1||vine&&k===12-i*3){
          pixel(x,y,c,1.15);pixel(x-1,y,c,.86);pixel(x+1,y,c,.97);pixel(x,y-1,[255,229,162]);
          if(flower)pixel(x+dir,y-1,c,1.24);
        }
      }
    }
    return tex;
  }
  for(let y=0;y<16;y++)for(let x=0;x<16;x++){
    let q=hash(x+seed,y),n=noise(x*.26+seed,y*.26),d=Math.min(x,y,15-x,15-y);
    let c=baseColor,f=.84+.19*q+.2*n;
    const p=Math.abs(x-7.5),r=Math.abs(y-7.5);
    switch(type){
      case 'rock':case 'ore':{
        let l=Math.floor(y*.34+n*1.27),crack=(x+Math.floor(n*4)+l*5)%13;
        f=.68+.22*hash(l,seed)+.3*n+q*.09+(crack===0?-.17:crack===1?.09:0);
        if(id===22&&Math.abs(x-11+y*.43+Math.floor(n*6)-2)<1.35&&q>.2)c=[167,122,212];
        break;
      }
      case 'turf':{
        let edge=3+Math.floor(5*noise(x*.26,seed))+Math.floor(q*2);
        if(face===2||!face&&y>edge){c=soil;f=.71+n*.43+.12*q;if(y===edge+1)f*=.71}
        else{
          f=.69+.45*n+.19*q+(hash(x>>1,(y+seed)>>1)>.84?.12:0);
          if(q>.97)c=c.map(v=>v+43);
          if(!face&&y>edge-2)f*=.72;
        }break;
      }
      case 'brick':{
        let a=(x+8*Math.floor(y/8))%16,b=y%8;
        if(id===20){a=x;b=y}
        if(id===8){a=x;b=y;f+=Math.abs(x-y*.64+Math.floor(n*5)-6)<1?-.15:0}
        f*=a===0||b===0?.52:a===1||b===1?1.24:b===(id===6?7:15)?.78:1;
        if(n<.25&&id!==8)c=[66,67,101];
        if(q<.07)f*=.71;
        break;
      }
      case 'wood':{
        const knot=Math.hypot((x-(variant?11:5))*1.65,(y-7)*.75);
        const line=x+Math.round(n*1.9)+Math.round(Math.max(0,3-knot));
        f=face?(.64+.12*(Math.floor(Math.max(p,r)+q*.7)%4)+.12*q):
          .65+.25*hash(line>>1,seed)+.16*q+.18*n+(line%4===0?-.21:.07);
        if(!face&&knot<3.25)f*=knot<1.6?.52:1.22;
        break;
      }
      case 'leaf':{
        let a=(x+Math.floor(y/4)*2)%4,b=y%4,cluster=hash((x+Math.floor(y/4)*2+seed)>>2,y>>2);
        f=.63+.25*n+.34*cluster+.07*q;
        f*=a===b&&a<3?1.24:a+b>4?.68:b===0?.81:1.04;
        if(q>.978)c=c.map(v=>v+50);
        break;
      }
      case 'cap':{
        let spot=noise((x+seed)*.25,y*.24);
        if(spot>.72)c=[255,204,153];
        if(!face&&y>=12){c=[255,181,115];f=.83+.18*Math.sin(x*1.6)}
        if(face===2)c=[250,166,96];break;
      }
      case 'gem':{
        const w=x+(variant?1:-1)*Math.floor(y*.3),facet=Math.floor((w+9)*.26);
        f=.58+.27*hash(facet,seed)+y*.012+.05*q;
        if((x+y*2)%17<3)f+=.17;
        if(face)f=.74+n*.29+(p+r<6?.17:0);
        if(x===1||x===14&&y<9||y===0&&x>3||face&&p+r===6)c=c.map(v=>mix(v,255,.65));
        if(d===0)f*=.85;
        break;
      }
      case 'rune':case 'path':{
        let line=p+r===5||p+r===2||p===.5&&r>5;
        if(d===0)f=.49;
        else if(d===1&&p+r>9)c=[193,146,93];
        else if(line)c=type==='path'?[139,229,243]:[255,192,108];
        else f*=.63;break;
      }
      case 'water':
        f=.59+.24*noise(x*.57,seed)+.15*n;
        if(hash(x,seed)>.77&&y%9<6)c=[152,243,255];
        if(face)f+=.14;break;
    }
    pixel(x,y,c,f);
  }
  return tex;
}
const tiles=[];
function makeTiles(){
  for(let v=0;v<2;v++)for(let i=1;i<blocks.length;i++)for(let f=0;f<3;f++)tiles[(i+v*blocks.length)*3+f]=tile(i,f,v);
}
function icon(id,size=48){
  const cv=document.createElement('canvas');cv.width=cv.height=size;
  const ctx=cv.getContext('2d'),piece=document.createElement('canvas');piece.width=piece.height=16;
  const pen=piece.getContext('2d');ctx.imageSmoothingEnabled=false;
  function draw(face,a,b,c,d,x,y,light){
    let data=new ImageData(16,16),pixels=tiles[id*3+face];
    for(let j=0;j<1024;j+=4){
      for(let i=0;i<3;i++)data.data[j+i]=pixels[960-(j&~63)+(j&63)+i]*light;
      data.data[j+3]=pixels[960-(j&~63)+(j&63)+3];
    }
    pen.putImageData(data,0,0);const s=size/32;
    ctx.setTransform(a*s,b*s,c*s,d*s,x*s,y*s);ctx.drawImage(piece,0,0);
  }
  if(V.soft(id))draw(0,1.95,0,0,1.95,0,0,1.13);
  else{
    draw(0,.94,.47,0,1,1,8,.9);draw(0,.94,-.47,0,1,16,15.5,.68);
    draw(1,.94,.47,-.94,.47,16,.5,1.16);
  }
  return cv;
}
// Equirectangular sky. Nebulae and bands are sampled once at startup.
function firmament(){
  const w=3072,h=w/2,scale=h/Math.PI,cv=document.createElement('canvas');
  cv.width=w;cv.height=h;
  const ctx=cv.getContext('2d'),im=ctx.createImageData(w,h),data=im.data;
  const colors=['0a1029','171935','443467','a26ca6','f99d97','a161a1','4c4184','191c46','080c26','060a1b'].map(rgb);
  const levels=[-1.58,-.82,-.46,-.26,-.125,-.03,.115,.32,.72,1.58];
  let idx=0;
  for(let j=0;j<h;j++){
    let el=(j-h/2)/scale;
    while(el>levels[idx+1])idx++;
    const bg=colors[idx].map((c,i)=>mix(c,colors[idx+1][i],(el-levels[idx])/(levels[idx+1]-levels[idx])));
    for(let i=0;i<w;i++){
      const lon=(i-w/2)/scale;
      let a=0,b=0,tint=0;
      if(el>-.68&&el<1.27){
        let band=el-.26-.19*Math.sin(lon*3+.2)-.085*Math.sin(lon*5+1);
        const v=i*.008,u=j*.013;
        const warp=noise(v*.85,u*.9)+noise(v*2.4,u*1.5)*.35;
        let X=v+warp*.96,Y=u+warp*1.74;
        let cloud=noise(X,Y)*.46+noise(X*2.3,Y*2.1)*.24+noise(X*4.1,Y*4.3)*.16+noise(X*9,Y*9)*.09+noise(v*18,u*18)*.05;
        let fade=Math.min(1,(1.27-el)*4,(el+.68)*4,Math.min(i,w-i)/120);
        let ridge=Math.exp(-33*(band+warp*.12-.08)**2);
        a=(cloud-.36)*fade*(.67+ridge*2.5);
        b=fade*ridge*Math.max(0,cloud-.27)*.91;
        tint=Math.sin(lon*3.5+1.8)*.5+.5;
      }
      let k=(j*w+i)*4;
      data[k]=bg[0]+a*(38+64*tint)+b*43;
      data[k+1]=bg[1]+a*(64-tint*33)+b*9;
      data[k+2]=bg[2]+a*81+b*49;data[k+3]=255;
    }
  }
  ctx.putImageData(im,0,0);
  ctx.globalCompositeOperation='lighter';
  for(let i=0;i<23900;i++){
    let x=Math.floor(rand()*w),y=Math.floor(rand()*h),r=rand();
    if(i>16500)y=h/2+scale*(.30+.21*Math.sin((x-w/2)/scale*3+.2)+(rand()+rand()+rand()-1.5)*.18);
    y=Math.floor(y);
    ctx.fillStyle='rgba(205,206,255,'+(.1+rand()*.51)+')';
    ctx.fillRect(x,y,r>.979?2:1,r>.979?2:1);
    if(r>.996){
      let d=r>.9994?5:2;
      ctx.fillRect(x-d,y,d*2+1,1);ctx.fillRect(x,y-d,1,2*d+1);
      let g=ctx.createRadialGradient(x,y,0,x,y,d*3);
      g.addColorStop(0,'#ffe1c7de');g.addColorStop(1,'#ae66ff00');ctx.fillStyle=g;
      ctx.fillRect(x-d*3,y-d*3,d*6,d*6);
    }
  }
  return cv;
}
Object.assign(V,{tiles,makeTiles,icon,firmament,rgb});
})();
