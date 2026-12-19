"use strict";
(() => {
// Ribbon rays swim in loose schools above the canopies. Each wing segment
// inherits the height of its inner joint and has a slightly delayed downstroke.
const routes=[
  [5,-43,26,23,13,.085,3.5],[-41,-15,25,21,16,-.09,.5],
  [75,-24,36,28,25,.073,1.7],[-18,-102,35,32,22,-.082,4.1],
  [1,125,53,33,25,.08,.7],[-56,43,42,28,25,.086,5.2],
  [32,29,26,23,28,-.07,2.5],[89,-90,27,28,22,.083,3.1]
];
const data=new Float32Array(144000);
let n=0;
function ray(x,y,z,angle,s,phase,gold){
  const sn=Math.sin(angle)*s,cs=Math.cos(angle)*s;
  function pixel(a,b,d,id,light){
    data[n++]=x+cs*a+sn*d;data[n++]=y+s*b;data[n++]=z-sn*a+cs*d;
    data[n++]=.5;data[n++]=.5;data[n++]=id*3;data[n++]=id;
    data[n++]=light;data[n++]=-1;data[n++]=id===5||id===7?.89:0;
  }
  function segment(a,b,h,k,p,q,w,id){
    function side(u,v,l){pixel(a,h+u,p,id,l);pixel(b,k+u,p,id,l);pixel(b,k+v,q,id,l);pixel(a,h+v,q,id,l)}
    side(0,0,1.07);side(-w,-w,.55);
    for(let d of [p,q]){
      pixel(a,h,d,id,.81);pixel(b,k,d,id,.81);pixel(b,k-w,d,id,.81);pixel(a,h-w,d,id,.81);
    }
    for(let [j,l] of [[a,h],[b,k]]){
      pixel(j,l,p,id,.8);pixel(j,l,q,id,.8);pixel(j,l-w,q,id,.8);pixel(j,l-w,p,id,.8);
    }
  }
  const accent=gold?7:5;
  segment(-.39,.39,.12,.12,-.68,1,.47,20);
  for(let side of [-1,1]){
    segment(.15*side,.32*side,.02,.02,1,1.04,.145,accent);
    let h=.03;
    for(let i=0;i<5;i++){
      let a=.39+i*.49,b=a+.49,k=h+.33*Math.sin(phase-i*.48)+.042*i;
      segment(side*a,side*b,h,k,-1+i*.08,.86-i*.265,.15,i===4?accent:i<2?20:13);
      segment(side*a,side*b,h,k,.86-i*.265,.93-i*.265,.09,accent);
      h=k;
    }
  }
  for(let i=0;i<10;i++){
    let d=-.65-i*.35,a=Math.sin(phase*.78-i*.48)*i*.052,b=-.12+Math.sin(phase-i*.48)*i*.033;
    segment(a-.09,a+.09,b,b,d-.4,d,.14,i>7?accent:13);
  }
}
function fauna(gl,buffer,eye,t,quality){
  n=0;
  for(let [cx,cz,cy,rx,rz,v,offset] of routes){
    for(let i=0;i<(quality===0?1:3);i++){
      let a=offset+t*v-i*.24*Math.sign(v),x=cx+Math.cos(a)*(rx+i*2),z=cz+Math.sin(a)*(rz+i*2);
      let phase=t*2.6+i*1.1+offset,y=cy+Math.sin(a*3)*2.4+Math.sin(phase)*.18-i*1.1;
      if(Math.hypot(x-eye[0],z-eye[2])>101)continue;
      ray(x,y,z,Math.atan2(-rx*Math.sin(a)*v,rz*Math.cos(a)*v),i===0?.92:.59,phase,cz>50||cx>50);
    }
  }
  if(n){
    gl.bindBuffer(gl.ARRAY_BUFFER,buffer);
    gl.bufferData(gl.ARRAY_BUFFER,data.subarray(0,n),gl.DYNAMIC_DRAW);
    gl.vertexAttribPointer(0,3,gl.FLOAT,false,40,0);gl.vertexAttribPointer(1,4,gl.FLOAT,false,40,12);
    gl.vertexAttribPointer(2,3,gl.FLOAT,false,40,28);gl.drawElements(gl.TRIANGLES,n/40*6,gl.UNSIGNED_INT,0);
  }
}
V.fauna=fauna;
})();
