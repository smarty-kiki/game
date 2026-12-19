"use strict";
(()=>{
// Seconds, simulation offset and camera keys [eye, focus, vertical field of view].
// Each cut starts its own spline so tangents never cross a cut.
const scenes=[
[0,3,[[83,-6,84,48,10,57,.83],[87,5,86,50,16,58,.94],[88,17,87,50,20,58,1.04]]],
[6,1,[[-23,11,-.5,-39,10,-22,1.04],[-25.4,10.5,-3,-39,10,-22,1.08],[-27.8,9.85,-5.3,-39,9.6,-22,1.11]]],
[11,0,[[100,9,-80,103,14,-108,1.18],[104,10,-82,104,17,-108,1.25],[108,13,-84,105,19,-108,1.22]]],
[16,-7,[[-82,26,-47,-94,32,-77,1.06],[-87,27,-50,-95,33,-77,1.14],[-92,29,-52,-95,34,-77,1.2]]],
[20,-11,[[-66,24,74,-64,33,43,1.16],[-58,26,73,-64,33,43,1.14],[-50,30,69,-64,35,43,1.15]]],
[25,-12,[[-20.8,-.5,-99,-22,.3,-115,1.18],[-21.4,.4,-102,-22,1.4,-115,1.26],[-22,1.2,-105,-22,2,-115,1.31]]],
[29,-19,[[-11,28,-42,-6,27,-56,.84],[-6,28,-43,-1,27,-56,.82],[1,27,-43,4,26,-56,.78]]],
[33,-18,[[-94,9,40,-114,17,-3,.96],[-104,15,38,-114,19,-3,1.06],[-116,23,34,-114,19,-3,1.12]]],
[38,-26,[[28,14,-25,25.5,17.5,-49,1.09],[25.5,16,-32,25.5,17.5,-49,1.02],[25.5,17.5,-42,25.5,17.5,-49,.93]]],
[42,-34,[[-3,16,10,9,15,-49,1.03],[.5,19,9,1,14,-49,1.16],[5,24,7,3,14,-49,1.17]]],
[49],[55]];
const ease=x=>(x=Math.min(1,Math.max(0,x)),x*x*(3-2*x));
function sample(t){
 let i=0;while(i<10&&t>=scenes[i+1][0])i++;
 if(i===10)return null;
 const [a,offset,keys]=scenes[i],u=(t-a)/(scenes[i+1][0]-a);
 const v=2*(.6*u+.4*ease(u)),k=Math.min(1,Math.floor(v)),w=v-k;
 const out=keys[k].map((b,j)=>{
   const a=keys[Math.max(0,k-1)][j],c=keys[k+1][j],d=keys[Math.min(2,k+2)][j];
   return b+.5*w*(c-a+w*(2*a-5*b+4*c-d+w*(3*(b-c)+d-a)));
 });
 let [x,y,z,X,Y,Z,f]=out;
 return [[x,y,z],Math.atan2(X-x,z-Z),Math.atan2(Y-y,Math.hypot(X-x,Z-z)),t+offset,3,null,0,f];
}
function frame(index,world,out){
 let t=index/60,cam=sample(t),ctx=out.getContext('2d',{alpha:false});
 ctx.save();ctx.scale(out.width/1920,out.height/1080);
 ctx.fillStyle='#080613';ctx.fillRect(0,0,1920,1080);
 if(cam){
   V.render(...cam);
   ctx.globalAlpha=ease(t/2.25)*ease((49-t)/1.3);
   ctx.drawImage(world,0,0,1920,1080);
   if(Math.abs(t-42)<.35){ctx.globalAlpha=.88*ease(1-Math.abs(t-42)/.35);ctx.fillStyle='#ffdaff';ctx.fillRect(0,0,1920,1080)}
 }else{
   let g=ctx.createRadialGradient(960,510,0,960,510,880);
   g.addColorStop(0,'#28193d');g.addColorStop(1,'#080613');ctx.fillStyle=g;
   ctx.globalAlpha=ease(t-49)*ease(55-t);ctx.fillRect(0,0,1920,1080);
   for(let i=0;i<200;i++){ctx.fillStyle='#ffe3fb65';ctx.fillRect(V.hash(i,6)*1920,(V.hash(i,31)*1080-t*4+1080)%1080,2,2)}
   function line(text,y,size,space,delay,c,font='Arial'){
     ctx.globalAlpha=ease((t-49-delay)*1.4)*ease((55-t)*1.35);
     ctx.fillStyle=c;ctx.font=size+'px '+font;
     let x=(1920-ctx.measureText(text).width-space*(text.length-1))/2;
     for(let ch of text){ctx.fillText(ch,x,y);x+=ctx.measureText(ch).width+space}
   }
   line('VOIDBLOOM',475,141,24,0,'#fff3e1','Georgia');
   line('Echoes of the End',563,46,10,.3,'#ebc7ff','Georgia');
   line('A fan-made Minecraft End Update concept.',699,30,2,.72,'#dad1e8');
   line('Explore the world yourself.',767,30,2,1.26,'#ffdda6');
 }
 ctx.restore();
}
function play(canvas){
 const out=document.createElement('canvas');out.width=canvas.width=2560;out.height=canvas.height=1440;
 out.style='position:fixed;inset:0;width:100%;height:100%;object-fit:contain;background:black;cursor:none;z-index:99';
 document.body.append(out);let start,elapsed=0;
 const score=new Audio('./score.mp3');
 function listen(){
   if(!score.paused)return;
   score.currentTime=elapsed;
   score.play().catch(()=>{});
 }
 out.addEventListener('click',listen);
 score.addEventListener('canplay',listen,{once:true});
 const exit=()=>location.replace(location.pathname);
 addEventListener('keydown',e=>{if(e.key==='Escape')exit()});
 function tick(now){start??=now;elapsed=(now-start)/1000;let n=Math.floor(elapsed*60);if(n>=3300)return exit();frame(n,canvas,out);requestAnimationFrame(tick)}
 requestAnimationFrame(tick);
}
V.trailer={sample,frame,play,scenes};
})();
