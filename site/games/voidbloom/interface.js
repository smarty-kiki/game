"use strict";
(() => {
const $=id=>document.getElementById(id);
const shapes={
  V:['1100011','1100011','1100011','1100011','1100011','1100011','0110110','0111110','0011100'],
  O:['0111110','1111111','1100011','1100011','1100011','1100011','1100011','1111111','0111110'],
  I:['111','111','111','111','111','111','111','111','111'],
  D:['1111100','1111110','1100111','1100011','1100011','1100011','1100111','1111110','1111100'],
  B:['1111110','1111111','1100011','1100011','1111110','1100011','1100011','1111111','1111110'],
  L:['110000','110000','110000','110000','110000','110000','110000','111111','111111'],
  M:['110000011','111000111','111101111','111111111','110111011','110010011','110000011','110000011','110000011']
};
function logo(){
  const cv=$('logo'),ctx=cv.getContext('2d'),cells=[];
  let left=4;
  for(let ch of 'VOIDBLOOM'){
    let rows=shapes[ch];
    rows.forEach((row,y)=>[...row].forEach((v,x)=>{if(v==='1')cells.push([left+4*x,y*5+4])}));
    left+=rows[0].length*4+4;
  }
  cv.width=left;cv.height=57;
  for(let [border,offset,color] of [[3,5,'#110621'],[3,0,'#110621'],[1,5,'#573284'],[1,3,'#9560cc'],[1,1,'#68418c']]){
    ctx.fillStyle=color;
    for(let [x,y]of cells)ctx.fillRect(x-border,y+offset-border,4+border*2,5+border*2);
  }
  let palette=['#fffef1','#fffbed','#fff8f4','#fff0ff','#f9e4ff','#eed4ff','#e1bdff','#d8adff','#c88ffa'];
  for(let [x,y] of cells){
    ctx.fillStyle=palette[(y-4)/5];ctx.fillRect(x,y,4,5);
    if(!cells.some(([a,b])=>a===x&&b===y-5)){ctx.fillStyle='white';ctx.fillRect(x,y,4,1)}
    if(!cells.some(([a,b])=>a===x&&b===y+5)){ctx.fillStyle='#b57de1';ctx.fillRect(x,y+4,4,1)}
    if(V.hash(x,y)<.22){ctx.fillStyle='#8d55be26';ctx.fillRect(x+1,y+1,2,2)}
  }
}
const icons={
  play:'M3 1h2v1h2v2h2v1h2v2h2v2h-2v2H9v1H7v2H5v1H3z',
  pad:'M3 3h10v1h1v2h1v7h-3v-1h-1v-2H5v2H4v1H1V6h1V4h1z M4 5v1H3v2h1v1h2V8h1V6H6V5z M11 5v2h2V5z M9 7v2h2V7z',
  gear:'M6 0h4v2h2V1h2v2h1v2h-1v1h2v4h-2v1h1v2h-1v2h-2v-1h-2v2H6v-2H4v1H2v-2H1v-2h1v-1H0V6h2V5H1V3h1V1h2v1h2z M6 5v1H5v4h1v1h4v-1h1V6h-1V5z',
  full:'M1 1h5v2H3v3H1zM10 1h5v5h-2V3h-3zM1 10h2v3h3v2H1zM13 10h2v5h-5v-2h3z',
  on:'M1 6h3V5h1V4h1V3h2v10H6v-1H5v-1H4v-1H1z M10 5h1v1h1v4h-1v1h-1zM12 2h1v1h1v2h1v6h-1v2h-1v1h-1v-2h1V4h-1z',
  off:'M1 6h3V5h1V4h1V3h2v10H6v-1H5v-1H4v-1H1z M10 5h1v1h1v1h1V6h1V5h1v2h-1v2h1v2h-1v-1h-1V9h-1v1h-1v1h-1V9h1V7h-1z'
};
const svg=name=>'<svg viewBox="0 0 16 16" aria-hidden="true"><path fill-rule="evenodd" d="'+icons[name]+'"/></svg>';
const letters={
  E:[31,16,16,30,16,16,31],W:[17,17,17,21,21,21,10],C:[15,16,16,16,16,16,15],
  S:[15,16,16,14,1,1,30],P:[30,17,17,30,16,16,16],I:[7,2,2,2,2,2,7],
  a:[0,0,14,1,15,17,15],d:[1,1,15,17,17,17,15],e:[0,0,14,17,31,16,15],
  g:[0,0,15,17,17,15,1,14],i:[1,0,1,1,1,1,1],l:[2,2,2,2,2,2,1],
  n:[0,0,30,17,17,17,17],o:[0,0,14,17,17,17,14],r:[0,0,11,12,8,8,8],
  s:[0,0,15,16,14,1,30],t:[0,4,15,4,4,4,3],u:[0,0,17,17,17,17,15],
  v:[0,0,17,17,17,10,4],y:[0,0,17,17,17,15,1,14],' ':[0]
};
function pixel(el){
  const word=el.textContent;if(/[^\x20-\x7e]/.test(word))return;
  const cv=document.createElement('canvas'),ctx=cv.getContext('2d');
  let x=0,rects=[];
  for(let ch of word){
    let rows=letters[ch],w=ch===' '?3:Math.max(...rows).toString(2).length;
    rows.forEach((mask,y)=>{for(let j=0;j<w;j++)if(mask&(1<<(w-j-1)))rects.push([x+j*4,y*4])});
    x+=w*4+5;
  }
  cv.width=x-5;cv.height=32;ctx.fillStyle=getComputedStyle(el).color;
  for(let [i,j] of rects)ctx.fillRect(i,j,5,4);
  el.setAttribute('aria-label',word);cv.setAttribute('aria-hidden','true');el.replaceChildren(cv);
}
function decorate(){
  logo();document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=svg(el.dataset.icon));
  document.querySelectorAll('.pixel').forEach(pixel);
}
Object.assign(V,{$,svg,decorate});
})();
