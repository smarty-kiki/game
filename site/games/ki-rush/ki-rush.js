(()=>{var Zo={accept:0,back:1,strike:2,special:3,prev:4,next:5,fire:7,menu:9,up:12,down:13,left:14,right:15};function Jo(t){return typeof t=="number"?t>.35:!!(t&&(t.pressed||t.value>.35))}function $o(t){let e=Math.abs(t||0);return e<=.2?0:Math.sign(t)*Math.min(1,(e-.2)/.8)}function Qo(t){return t.index+"|"+t.id}function Th(t){var e;return t&&t.connected!==!1&&((e=t.buttons)==null?void 0:e.length)>=16&&(t.mapping==="standard"||!t.mapping||/xbox|xinput/i.test(t.id))}var Da=class{constructor(){this.id=null,this.held={},this.pressed={},this.blocked=new Set,this.direction="",this.repeatAt=0,this.available=!0}reset(){for(let e in this.held)this.held[e]&&this.blocked.add(e);this.waitForCenter=!!(this.waitForCenter||this.x||this.y||this.direction),this.held={},this.pressed={},this.direction="",this.x=this.y=0}read(e,i){var d,p;let r=[];try{let x=e.getGamepads||e.webkitGetGamepads;this.available=typeof x=="function",this.available&&(r=Array.from(x.call(e)||[]).filter(Th))}catch{this.available=!1}let a=r.find(x=>Qo(x)===this.id)||r.find(x=>Array.from(x.buttons).some(Jo))||r[0],n=a?Qo(a):null;if(this.lost=this.id!==null&&this.id!==n,this.joined=n!==null&&this.id!==n,this.nav="",this.id!==n&&(this.id=n,this.reset(),this.blocked.clear(),this.waitForCenter=!1),!a)return;let s={},o={};for(let x in Zo){if(!Jo(a.buttons[Zo[x]])){this.blocked.delete(x);continue}this.blocked.has(x)||(s[x]=!0,this.held[x]||(o[x]=!0))}this.held=s,this.pressed=o;let l=$o((d=a.axes)==null?void 0:d[0]),c=$o((p=a.axes)==null?void 0:p[1]);!l&&!c&&(this.waitForCenter=!1),this.x=s.left?-1:s.right?1:this.waitForCenter?0:l,this.y=s.up?-1:s.down?1:this.waitForCenter?0:c;let h=this.direction?.32:.56,u="";Math.abs(this.x)>Math.abs(this.y)&&Math.abs(this.x)>h?u=this.x<0?"left":"right":Math.abs(this.y)>h&&(u=this.y<0?"up":"down"),u&&(u!==this.direction||i>=this.repeatAt)&&(this.nav=u,this.repeatAt=i+(u===this.direction?175:410)),this.direction=u}queue(e){let i=this.pressed;i.accept&&e.add("jump"),i.back&&e.add("dash"),i.special&&e.add("special"),i.fire&&e.add("fire"),i.strike&&e.add("strike")}apply(e){e.x=this.x,e.y=this.y,this.held.strike&&(e.strike=!0),this.held.fire&&(e.fire=!0)}};function Fn(t,e,i,r=!1){let a=(i||r)&&e>t,n=a?e:t,s=a?t:e,o=i?Math.min(s,Math.floor(n*540/725)):s;return{rotated:a,width:n,height:o,inset:(s-o)/2}}var hi=[{name:"Goku",move:"Kamehameha",color:"#48faff",key:"cyan",height:102,speed:287,interval:.171,damage:13,melee:58,tip:"A sustained beam cuts through a line of enemies."},{name:"Gohan",move:"Masenko",color:"#ffb91b",key:"gold",height:80,speed:333,interval:.215,damage:16,melee:71,tip:"A blazing orb bursts into a wide shockwave."},{name:"Vegeta",move:"Ki Barrage",color:"#df9cff",key:"violet",height:103,speed:305,interval:.103,damage:8,melee:51,tip:"Fourteen homing blasts hunt down the nearest threats."},{name:"Piccolo",move:"Special Beam Cannon",color:"#73ff99",key:"green",height:109,speed:264,interval:.248,damage:18,melee:64,tip:"A spiral beam pierces enemies and restores 10 HP. He also heals slowly."}],la=[{name:"Invasion",goal:"Clear the shore and push east",packs:["001","0100","1200","01120","20010","012201","210012","012110","201201"]},{name:"Force Captain",goal:"Break through the canyon",packs:["10201","210012","200211","12020","3"]},{name:"Sky Assault",goal:"Take down the air patrols",packs:["1112","21211","11221","12211","121121","221112","211221","1211212","1122212"]},{name:"Twin Guard",goal:"Defeat both elite soldiers",packs:["20210","212020","120201","210220","112200","202121","45"]},{name:"The Emperor",goal:"Defeat Frieza",packs:["220102","012212","6"]},{name:"Escape",goal:"Race right to the portal before time runs out",packs:[""]}],al=["Soldier","Scout","Shadow","Force Captain","Red Elite","Blue Elite","Frieza","Frieza","Frieza at full power"],el=[[83,81,10],[72,55,8],[85,100,12],[145,1240,9],[122,1040,9],[128,1040,9],[127,3640,10]],{cos:ci,sin:It,max:Fe,min:wt,hypot:nl,atan2:Fi,abs:dt,sign:Di,PI:Na}=Math,Ke=364,tr=8600,Ze=(t,e,i)=>wt(i,Fe(e,t));function kn(t,e){if(t>e)return{portrait:!1,width:Ze(t*540/e,725,1512),height:540,top:0,extraSky:0};let i=Fe(648,972*t/e),r=i*e/t;return{portrait:!0,width:i,height:r,top:Ke-r*.56,extraSky:Ze(r*.3-(Ke-113),0,210)}}var Ni=(t,e,i)=>t+Ze(e-t,-i,i),Ar=(t,e)=>nl(t.x-e.x,t.y-e.y),Oi=40,tl=480,il=565,rl=(t,e)=>Fi(It(t-e),ci(t-e)),er=(t,e)=>{let i=0;for(let r of t)e(r)&&(t[i++]=r);t.length=i},Oa=class{constructor(e=0,i=null,r=()=>{},a=()=>{},n=960){this.width=n,this.extraSky=0,this.sound=r,this.persist=a,this.hero=e,this.lives=(i==null?void 0:i.lives)||3,this.time=0,this.kills=(i==null?void 0:i.kills)||0,this.fx=[],this.ghosts=[],this.seq=0,this.swapCd=0,this.flash=0,this.shake=0,this.start((i==null?void 0:i.stage)||0,(i==null?void 0:i.pack)||0,!0,!!i,i==null?void 0:i.bossHP)}get f(){return hi[this.hero]}get level(){return la[this.stage]}get sky(){return this.stage===2}get escape(){return this.stage===5}get percentage(){return this.escape?Ze(this.p.x/tr,0,1):(this.pack+1-this.remaining/Fe(1,this.total))/this.level.packs.length}get remaining(){return this.queue.reduce((e,i)=>e+i.hp,0)+this.units.reduce((e,i)=>e+(i.reinforcement?0:Fe(0,i.hp)),0)}save(){let e={version:2,stage:this.stage,pack:this.checkpoint,hero:this.hero,lives:this.lives||3,kills:this.kills};if(this.isBoss&&this.checkpoint===this.pack){let i={};for(let r of[...this.units,...this.queue])r.type>=3&&r.hp>0&&(i[r.type]=r.hp);Object.keys(i).length&&(e.bossHP=i)}this.persist(e)}start(e,i,r=!0,a=!1,n=null){this.stage=e,this.checkpoint=i,this.pack=i,this.elapsed=0,this.ambient=0,this.packTime=0,this.spacing=Fe(850,this.width);let s=this.level.packs.findIndex(o=>/[3456]/.test(o));if(this.bossStart=s<0?1/0:s*this.spacing,this.cam=i*this.spacing,this.camSpeed=0,this.skyScroll=0,this.storm=1.7,this.deadline=44,this.prevCam=this.cam,this.prevScroll=0,this.nextDrop=720,this.collapse=-300,this.units=[],this.queue=[],this.shots=[],this.items=[],this.fx=[],this.ghosts=[],this.hazards=[],this.ray=null,this.volley=0,this.over=!1,this.p={x:this.cam+this.width*.265,y:Ke-this.f.height*.5,vx:0,vy:0,face:1,hp:r?100:wt(100,this.p.hp+32),ki:100,ifr:1.8,cd:0,fire:0,melee:0,dash:0,dashCd:0,superCd:0,ground:!0,wind:0,cast:0,fly:!1,hold:0,walking:0,hurt:0,pose:0,land:0,combo:0,chain:0,step:0},this.target=null,this.hint=null,this.swapCd=0,this.previousJump=!1,this.previousUp=!1,this.jumping=!1,this.group(i),this.isBoss&&n){let o=this.queue.filter(l=>Number.isFinite(n[l.type])&&n[l.type]>0);if(o.length){this.queue=o,this.queue[0].t=.05;for(let l of o)l.hp=Math.min(l.hp,n[l.type])}}this.mode="intro",this.wait=2.25,this.announce(a?"Checkpoint":"Stage 0"+(e+1),this.level.name,this.level.goal,2.25),(e>0||a)&&this.sound("stage"),this.save()}group(e){this.pack=e,this.packTime=0,this.clear=!1,this.total=0,this.edgeHint=!1,this.nextStop=(e+1)*this.spacing;let i=this.level.packs[e];this.isBoss=/[3456]/.test(i),this.storm=2.65,this.queue=[...i].map((r,a)=>{let n=Number(r),s=Math.round(el[n][1]*(n<3?1+.078*this.stage+.039*e:1));return this.total+=s,{type:n,hp:s,t:a?.43+a*(n>=3?.13:1.38):.05,i:a}})}announce(e,i,r,a){this.banner={kicker:e,title:i,sub:r,t:a}}tip(e,i=2){this.hint={text:e,t:i}}switchTo(e){if(e===this.hero||this.p.wind||this.p.melee||this.swapCd>0||this.ray||this.p.dash>0||this.volley>0||this.mode!=="play")return;let i=this.p;i.y+=(this.f.height-hi[e].height)/2,this.burst(i.x,i.y,this.f.key,12,180),this.hero=e,i.combo=i.chain=i.cast=i.fire=0,this.pose(),this.swapCd=.65,i.ifr=Fe(.35,i.ifr),this.wave(i.x,i.y,this.f.key,140,.31),this.sound("swap"),this.save()}wave(e,i,r,a,n=.28,s="ring"){this.fx.push({x:e,y:i,key:r,size:a,life:n,t:n,style:s})}burst(e,i,r,a=10,n=220){for(let s=0;s<a;s++){let o=Math.random()*2*Na,l=(.25+Math.random())*n,c=.14+.26*Math.random();this.fx.push({x:e,y:i,vx:ci(o)*l,vy:It(o)*l,a:o,key:s%3?r:"white",t:c,life:c,style:"spark",size:8+Math.random()*20})}}hitFX(e,i,r,a){this.wave(e,i,r,a?124:66,.15,"hit"),this.burst(e,i,r,a?11:4,a?300:170),a&&(this.shake=Fe(2,this.shake))}nearest(e,i){let r=null,a=1e6;for(let n of this.units){if(n.hp<=0||n.x<this.cam-20||n.x>this.cam+this.width+16||n.entry>.33)continue;let s=nl(e-n.x,(i-n.y)*1.08);s<a&&(a=s,r=n)}return r}spawn({type:e,hp:i,i:r},a=!1){let[n,s,o]=el[e],l=e>2,c=this.cam+this.width*(r===0?.76:1.04),h=this.cam+this.width*[.74,.62,.82,.71,.84][r%5];e===5&&(h=this.cam+this.width*.58),!a&&r===0&&this.p.x>this.cam+this.width*.59&&(c=this.cam+this.width*.24,h=this.cam+this.width*.26);let u=Ke-n/2;e===1&&(u=126+(r*81+this.pack*35)%160),(e===2||e===4||e===6)&&(u=186+r%3*28),e===5&&(u=280),!l&&!a&&r>0&&(r+this.pack)%4===0&&(this.stage>0||this.pack>2)&&(c=this.cam-21,h=this.cam+this.width*.14),a&&(h=this.cam+this.width*.85,c=h);let d={id:++this.seq,x:c,y:u,startY:u,face:-1,type:e,h:n,hp:i||s,max:i||s,dmg:o,home:h,boss:l,phase:0,clock:r*.91,age:0,fire:1.4+r*.13,turn:r,entry:r===0?.32:.52,flash:0,stagger:0,tell:0,charge:0,reinforcement:a,run:0,dx:0,dy:0,attackTime:0,hurt:0,hitCD:0,knock:0,recovery:0};return l&&(d.max=s,e===6&&(d.phase=d.hp<=Math.round(s/3)?2:d.hp<=Math.round(s*2/3)?1:0,d.phase&&(d.h=d.phase===2?155:133))),this.units.push(d),this.wave(c,u,"red",n*1.35,.42),d}damage(e,i,r,a=0){if(e.hp<=0||e.entry>.33||e.lock>0)return;let n=e.hp;if(e.hp-=i,e.flash=.052,(e.hitCD<=0||a)&&(e.hurt=a?.17:.105,e.hitCD=e.boss?.58:.23),e.type===6&&e.phase<2&&e.hp<=e.max*(2-e.phase)/3){e.hp=Math.round(e.max*(2-e.phase)/3),e.phase++,e.h=e.phase===2?155:133,e.lock=1.8,e.charge=0,e.tell=0,e.fire=.8,e.x=this.cam+this.width*.72,e.y=218,this.shots=[],this.hazards=[],this.shake=4,this.wave(e.x,e.y,"red",500,.63),this.burst(e.x,e.y,"gold",32,390),this.announce("Phase 0"+(e.phase+1),e.phase===1?"Crimson storm":"Full power Frieza",e.phase===1?"Watch the sky for falling fire":"Dash through his attacks",1.7),this.sound("boss"),this.drop(e.x-120,e.y+20,"health");return}!e.boss&&a&&(e.stagger=.23,e.knock=a*10,e.charge=0,e.tell=0,e.fire=Fe(.36,e.fire)),n>0&&e.hp<=0&&(this.kills++,this.wave(e.x,e.y,"gold",e.boss?290:115,.3,"hit"),this.wave(e.x,e.y,"red",e.boss?360:150,.4),this.burst(e.x,e.y,"gold",e.boss?34:15,e.boss?470:270),this.fx.push({style:"defeat",x:e.x,y:e.y,h:e.h,face:e.face,type:e.type,phase:e.phase,t:.29,life:.29}),this.shake=Fe(this.shake,e.boss?4:.7),this.sound(e.boss?"boss":"kill"),!this.escape&&(e.boss||this.kills%3===0)&&this.drop(e.x,e.y,this.kills%2===0||e.boss?"health":"ki"))}drop(e,i,r){this.items.push({x:e,y:wt(i,338),base:wt(i,338),type:r,t:0})}hurt(e,i,r=!1){let a=this.p;(a.ifr>0||a.dash>0||this.mode!=="play")&&!r||(a.hp=Fe(0,r?0:a.hp-e),a.ifr=1.08,a.hurt=.16,a.vx=Di(a.x-i)*173,this.flash=.23,this.shake=3,this.hitFX(a.x,a.y,"red",!0),this.sound("hurt"),a.hp||(this.lives--,this.mode="defeat",this.wait=this.lives?1.03:1.28,this.ray=null,this.volley=0,this.burst(a.x,a.y,this.f.key,26,320),this.save(),this.announce(this.lives?"Life lost":"Out of lives",this.lives?"Back in action":"Continue?",this.lives?this.lives+" "+(this.lives===1?"life":"lives")+" left":"Your fight is saved",this.wait)))}respawn(){if(this.mode!=="defeat"&&this.over!=="gameover")return;this.lives||(this.lives=3),this.mode="play",this.over=!1,this.banner=null,this.wait=0,this.swapCd=0;let e=this.p;Object.assign(e,{hp:100,ki:100,ifr:3.5,shield:3.5,hurt:0,vx:0,vy:0,fire:0,cast:0,superCd:0,wind:0,dash:0,dashCd:0,cd:0,combo:0,chain:0,pose:0,melee:0,queueMelee:0,queueSpecial:0,hold:0,fly:!1,exhausted:!1}),this.previousJump=!1,this.previousUp=!1,this.jumping=!1,this.flash=0,this.shake=0,this.shots=this.shots.filter(i=>!i.enemy),this.hazards=[],this.units=this.units.filter(i=>i.hp>0),this.escape&&(this.elapsed=wt(this.elapsed,(e.x-156)/195),this.collapse=wt(this.collapse,e.x-476),this.deadline=Fe(this.deadline,(tr-e.x)/240+6)),this.wave(e.x,e.y,"gold",245,.52),this.burst(e.x,e.y,this.f.key,18,240),this.tip("Shield up  /  Special ready",2.2),this.sound("revive"),this.save()}fireBall(e,i,r,a,n,s,o,l={}){this.shots.push({x:e,y:i,a:r,v:a,key:n,dmg:s,r:o,ttl:4,...l})}shoot(e=!1,i=!1){let r=this.p,a=this.f,n=this.nearest(r.x,r.y);n&&(r.face=Di(n.x-r.x)||r.face);let s=r.x+r.face*(r.fly?47:34),o=r.y-(r.fly?2:13),l=n?Fi(n.y-o,n.x-s):r.face>0?0:Na;if(n&&dt(n.x-r.x)<37&&(s=r.x,o=r.y,l=Fi(n.y-o,n.x-s)),e){if(r.wind===0&&(r.superCd>0||r.ki<50)){this.tip(r.superCd>0?"Special recharging":"Need 50 ki",1);return}if(!r.wind){let c=this.hero===3;r.ki-=50,r.superCd=5.3,r.wind=r.windTime=c?.62:.285,r.ifr=Fe(r.ifr,c?1.39:.96),this.sound(c?"focus":"charge"),this.wave(r.x,r.y,c?"violet":a.key,94,r.wind);return}if(r.wind=0,r.cast=.36,r.fire=.36,r.cd=.33,this.sound(this.hero===3?"cannon":"super",this.hero),this.shake=2.4,this.wave(s,o,this.hero===3?"gold":a.key,195,.29),this.tip(a.move,1.06),this.hero===1)this.fireBall(s,o,l,644,a.key,220,33,{homing:5,solar:!0,target:n});else if(this.hero===2)this.volley=14,this.volleyTime=0;else{let c=this.hero===3;c?(r.hp=wt(r.hp+10,100),s=r.x+54*r.face,o=r.y-28):(s=r.x+42*r.face,o=r.y-17),n&&(l=Fi(n.y-o,n.x-s)),this.ray={a:l,x:s,y:o,key:c?"gold":a.key,t:c?.81:.82,life:c?.81:.82,damage:c?235:215,size:c?38:65,lance:c,target:n,length:0},this.shake=c?3.2:2.5}}else{let c=i?(this.volley%2?1:-1)*(.15+.05*(this.volley%4)):0;this.fireBall(s,o,l+c,i?720:850,a.key,i?16:a.damage,i?13:this.hero===3?12:9,{homing:i?12:5.2,target:n,pierce:this.hero===3,hits:[]}),this.wave(s,o,a.key,48,.09,"hit"),r.fire=.14,i||(r.cd=a.interval),(!i||this.volley%2)&&this.sound("shot",this.hero)}}melee(){let e=this.p,i=this.nearest(e.x,e.y);e.combo=e.chain>0?e.combo%3+1:1;let r=e.combo===3;i&&Ar(e,i)<220&&(e.face=Di(i.x-e.x)||e.face),e.chain=.68,e.melee=e.swing=r?.335:.248,e.cd=r?.43:.285,e.fire=0,e.struck=!1,e.ifr=Fe(e.ifr,.09),e.vx=e.face*(i&&dt(e.x-i.x)<80?45:r?369:313),this.sound("swing",e.combo)}connect(){let e=this.p,i=e.combo===3,r=0,a=Math.round(this.f.melee*[0,1,1.16,1.65][e.combo]);for(let n of this.units){let s=(n.x-e.x)*e.face;if(n.hp<=0||n.lock>0||n.entry>.33||s<-36||s>(i?129:99)+n.h*.34||dt(e.y-n.y)>=n.h*.4+(e.combo===2?78:55))continue;r++;let o=n.x,l=n.y;this.damage(n,a,this.f.key,e.face*(i?102:16)),this.hitFX(o,l,i?"gold":this.f.key,!0),this.wave(o,l,i?"gold":"white",i?130:81,.17)}for(let n of this.shots)n.enemy&&!n.nova&&Ar(n,e)<150&&(n.ttl=0,this.hitFX(n.x,n.y,"gold",!1));r&&(this.sound("impact",e.combo),e.ki=wt(100,e.ki+(i?11:6)),e.ifr=Fe(e.ifr,i?.19:.113))}resize(e,i=0){if(i<this.extraSky){let s=Fe(0,113-i-this.p.y);this.p.y+=s,this.p.prevY=this.p.y,this.ray&&(this.ray.y+=s);for(let o of this.units)o.y=Fe(o.y,110-i),o.prevY=o.y,o.aimY!=null&&(o.aimY=Fe(o.aimY,113-i));for(let o of this.items)o.y=Fe(o.y,80-i),o.base=Fe(o.base,80-i),o.prevY=o.y}if(this.extraSky=i,e===this.width)return;let r=this.cam,a=this.p.x,n=e/this.width;if(this.width=e,this.escape)this.cam=Fe(0,this.p.x-(this.p.x-r)*n);else{let s=this.p.y+this.f.height*.5,o=Ze(a,r+Oi,r+e-Oi);this.p.x=this.p.ground&&s<Ke&&this.landingY(o,s)===s?o:r+Ze((a-r)*n,Oi,e-Oi)}this.ray&&(this.ray.x+=this.p.x-a);for(let s of this.units)s.home=this.cam+(s.home-r)*n,s.aimX!=null&&(s.aimX=this.cam+(s.aimX-r)*n);for(let s of[this.units,this.shots,this.items,this.hazards,this.ghosts,this.fx])for(let o of s)o.x=this.cam+(o.x-r)*n,o.prevX=o.x;this.prevCam=this.cam,this.p.prevX=this.p.x}follow(e,i){let r=this.p,a=this.width;if(this.escape){r.x=Ze(r.x,36,tr+50);let o=Ze(r.x-a*.355,0,tr-a*.69),l=10.7,c=this.cam-o,h=(this.camSpeed+l*c)*e,u=Math.exp(-l*e);this.camSpeed=(this.camSpeed-l*h)*u,this.cam=Fe(0,o+(c+h)*u);return}if(this.clear){let o=Fe(0,r.dash?r.dashDir:i.x),l=r.x-this.cam-a*.33,c=o*Ze(l*3.3,0,this.f.speed+245),h=this.nextStop-this.cam,u=1360,d=u*e,p=Math.sqrt(2*u*h+d*d*.25)-d*.5;this.camSpeed=wt(p,Ni(this.camSpeed,c,d)),this.cam+=this.camSpeed*e,this.cam>=this.nextStop&&(this.cam=this.nextStop,this.camSpeed=0)}let n=this.cam+Oi,s=this.cam+a-Oi;(r.x<n||r.x>s)&&(!this.clear&&!this.edgeHint&&r.x>s&&i.x>0&&!this.hint&&!this.isBoss&&(this.tip("Clear the wave to advance",1.6),this.edgeHint=this.hint),r.x=Ze(r.x,n,s),(!this.clear||r.x===n)&&(r.vx=0))}pose(){let e=this.p,i=dt(e.vx)>32,r=Math.floor(e.walking/19),a=e.fire>0||e.shooting;if(e.wind)e.pose=8;else if(this.ray||e.cast||this.volley)e.pose=9;else if(e.dash)e.pose=3;else if(e.melee){let n=e.swing-e.melee;e.pose=n<.054?10:e.melee<.045?0:[0,11,12,6][e.combo]}else e.hurt?e.pose=13:e.ground?e.land>0&&!a?e.pose=18:i?e.pose=a?[14,15,16,17][r%4]:[4,1,5,4,1,5][r%6]:a?e.pose=e.fire>.024?2:10:e.pose=0:e.pose=a?21:e.fly?i?3:e.vy<-86?19:20:e.vy<-195?7:e.vy>290?20:7}platform(e){let i=tl+e*il,r=165+e%3*17;return this.escape||i+r*.5>=this.bossStart?null:{x:i,y:(this.sky?214:238)+[0,33,-37,15][e%4],width:r}}landingY(e,i){let r=Math.round((e-tl)/il),a=r>=0&&this.platform(r);return a&&dt(a.x-e)<=a.width*.5+8&&i<=a.y+5?a.y:Ke}move(e,i){let r=this.p,a=this.f;for(let h of["dashCd","cd","fire","melee","dash","superCd","ifr","hurt","cast","land","chain"])r[h]=Fe(0,r[h]-e);this.swapCd=Fe(0,this.swapCd-e);let n=!!i.jump,s=i.y<-.48;r.ground&&(n&&!this.previousJump||s&&!this.previousUp)&&(this.jumping=n,r.vy=n?-840:-612,r.ground=!1,this.sound("jump"),this.wave(r.x,r.y+a.height/2,"white",67,.2)),r.hold=s?r.hold+e:0,s&&r.hold>.19&&r.ki>2&&!r.exhausted&&(r.fly=!0),(!s||r.ki<=0)&&(r.fly=!1),s||(r.exhausted=!1),this.previousJump=n,this.previousUp=s,r.shield=Fe(0,(r.shield||0)-e),r.shooting=!!i.fire,i.dash&&!r.wind&&!r.melee&&!r.dashCd&&!this.ray&&r.hurt<.14&&(r.dashDir=dt(i.x)>.15?Di(i.x):r.face,r.dash=.19,r.dashCd=1.06,r.ifr=Fe(r.ifr,.29),this.sound("dash"),this.wave(r.x,r.y,a.key,110,.2)),r.dash>0?(this.jumping=!1,r.vx=r.dashDir*890,r.face=r.dashDir,r.vy=0):(r.melee>0?(r.vx=Ni(r.vx,i.x*a.speed*.53,e*2320),!r.struck&&r.swing-r.melee>=.06&&(r.struck=!0,this.connect())):r.hurt||(r.vx=Ni(r.vx,i.x*a.speed*(r.fly?1.16:1)*(this.ray||r.wind?.4:1),e*2950),dt(i.x)>.15&&!r.fire&&!r.shooting&&!this.ray&&!r.wind&&(r.face=Di(i.x))),r.fly?(this.jumping=!1,r.ground=!1,r.ki=Fe(0,r.ki-e*18),r.vy=Ni(r.vy,i.y>.2?235*i.y:i.y<-.2?280*i.y:-149,e*1850),r.ki||(r.exhausted=!0)):(r.vy=wt(795,r.vy+e*(this.jumping?2020:1580)),r.ki=wt(100,r.ki+e*(r.ground?5.7:2.6)))),this.hero===3&&(r.hp=wt(100,r.hp+e*.7));let o=r.y+a.height*.5;r.x+=r.vx*e,r.y+=r.vy*e,this.follow(e,i),r.y<113-this.extraSky&&(r.y=113-this.extraSky,r.vy=Fe(0,r.vy));let c=i.y>.78&&dt(i.x)<.55?Ke:this.landingY(r.x,o);r.y+a.height*.5>=c&&r.vy>=0?(!r.ground&&(r.vy>400||c<Ke)&&(this.wave(r.x,c,"white",64,.18,"dust"),r.land=.104,this.sound("land")),this.jumping=!1,r.y=c-a.height*.5,r.vy=0,r.ground=!0):r.ground=!1,r.ground&&dt(r.vx)>32&&(r.walking+=e*dt(r.vx),!r.dash&&!r.melee&&r.walking>=r.step&&(r.step=r.walking+63,this.wave(r.x-Di(r.vx)*19,c,"white",31,.17,"dust"))),this.target=this.nearest(r.x,r.y),i.special&&(r.queueSpecial=.32),i.strike&&(r.queueMelee=.17),r.wind>0?r.wind<=e?this.shoot(!0):r.wind-=e:!r.dash&&!this.ray&&!r.melee&&r.hurt<.15&&(r.queueSpecial>0&&!this.volley?(r.queueSpecial=0,this.shoot(!0)):r.queueMelee>0&&(!r.cd||r.fire&&!r.chain)&&!this.volley?(r.queueMelee=0,this.melee()):i.fire&&r.cd===0&&!this.volley&&this.shoot()),r.queueSpecial>0&&(r.queueSpecial-=e),r.queueMelee>0&&(r.queueMelee-=e),this.volley>0&&(this.volleyTime-=e,this.volleyTime<=0&&(this.shoot(!1,!0),this.volley--,this.volleyTime=.057)),this.ray&&this.updateRay(e),this.pose(),(r.dash||r.fly)&&(r.trace=(r.trace||0)-e,r.trace<=0&&(r.trace=r.dash?.023:.07,this.ghosts.push({x:r.x,y:r.y,face:r.face,hero:this.hero,pose:r.pose,t:.2})))}updateRay(e){var n;let i=this.ray,r=this.p;if(i.x=r.x+r.face*(i.lance?54:42),i.y=r.y-(i.lance?28:17),i.length=wt(this.width*1.42,i.length+e*(i.lance?5650:7800)),((n=i.target)==null?void 0:n.hp)>0){let s=Fi(i.target.y-i.y,i.target.x-i.x);i.a+=Ze(rl(s,i.a),-e*3,e*3)}let a=(s,o)=>{let l=s.x-i.x,c=s.y-i.y,h=l*ci(i.a)+c*It(i.a);return h>-58&&h<i.length+o&&dt(l*It(i.a)-c*ci(i.a))<i.size*.56+o};for(let s of this.units)a(s,s.h*.32)&&(this.damage(s,i.damage*e/i.life,i.key),Math.random()<.19&&this.hitFX(s.x,s.y,i.key,!1));for(let s of this.shots)s.enemy&&a(s,s.r)&&(s.ttl=0);i.t-=e,i.t<=0&&(this.ray=null)}attack(e){let i=this.p,r=e.type,a=Fi(e.aimY-e.y,e.aimX-e.x),n=(s,o,l,c,h=a)=>{for(let u=0;u<s;u++)this.fireBall(e.x,e.y,h+(u-(s-1)*.5)*o,l,"red",e.dmg,c,{enemy:!0})};switch(e.recovery=r===3&&e.action==="quake"?1.03:0,e.attackTime=e.action==="quake"?.43:.22,this.sound(e.action==="quake"?"slam":"enemy"),this.wave(e.x,e.y,"red",56,.17,"hit"),e.action){case"rush":e.charge=.58,e.vx=ci(a)*(e.boss?794:617),e.vy=It(a)*(e.boss?794:617),this.sound("dash");break;case"quake":this.shake=2.6,this.wave(e.x,Ke,"gold",240,.4),this.burst(e.x,Ke,"gold",19,341);for(let s of[-1,1])for(let o=0;o<(e.hp>e.max*.45?1:2);o++)this.fireBall(e.x,Ke-23,s<0?Na:0,203+110*o,"red",e.dmg,22,{enemy:!0});break;case"nova":this.fireBall(e.x,e.y-41,Fi(i.y-e.y+41,i.x-e.x),235,"red",18,36,{enemy:!0,nova:!0,ttl:6}),this.wave(e.x,e.y,"violet",222,.28),this.sound("super");break;case"rain":for(let s=0;s<4+e.phase;s++)this.hazards.push({x:Ze(this.cam+this.width*(s+.48)/(4+e.phase)+It(s+e.turn)*30,this.cam+42,this.cam+this.width-42),t:.82+s*.115,y:-50-this.extraSky});break;case"ring":n(15,Na*2/15,185+e.phase*23,11,a);break;case"fan":n(r===6?5+e.phase*2:3,r===6?.22:.3,(e.boss?255:215)+e.phase*17,11);break;default:n(1,0,(r===1?200:260)+this.stage*9,9)}e.turn++,e.fire=(r===6?1.09-e.phase*.21:r===3?1.18:e.boss?1.97:r===2?1.53:2.25)+.12*ci(e.id)}advanceEnemy(e,i){let r=e.x,a=e.y;for(let n of["attackTime","hurt","hitCD"])e[n]=Fe(0,e[n]-i);this.steer(e,i),e.dx=(e.x-r)/i,e.dy=(e.y-a)/i,e.charge<=0&&!e.stagger&&!e.tell&&!e.attackTime&&(e.run+=dt(e.x-r),(e.type===0||e.type===3)&&dt(e.dx)>50&&e.run>(e.step||0)&&(e.step=e.run+e.h*.56,this.wave(e.x-.2*e.h*Di(e.dx),Ke,"white",e.h*.32,.19,"dust")))}steer(e,i){let r=this.p,a=this.width,n=e.type,s=this.cam;if(e.clock+=i,e.age+=i,e.flash=Fe(0,e.flash-i),e.lock>0){e.lock-=i;return}if(e.recovery>0){e.recovery=Fe(0,e.recovery-i);return}if(e.face=r.x<e.x?-1:1,e.entry>0){e.entry=Fe(0,e.entry-i),e.x=Ni(e.x,e.home,i*390);return}if(e.stagger>0){e.stagger=Fe(0,e.stagger-i),e.x+=e.knock*i,e.knock*=.85,this.escape||(e.x=Ze(e.x,s+Oi,s+a-Oi));return}let o=s+54-e.x,l=e.x-s-a+54;if(!this.escape&&dt(r.x-e.x)>70&&(o>0||l>0)&&e.charge<=0&&!e.tell){let c=Ze(Fe(o,l)*4+dt(this.camSpeed)+147,218,825);e.x=Ni(e.x,r.x,c*i),e.home=s+a*(o>0?.22:.77);return}if(e.charge>0)e.x+=e.vx*i,e.y+=e.vy*i,e.face=Di(e.vx),e.charge-=i,e.x=Ze(e.x,s+52,s+a-40),e.y=Ze(e.y,110-this.extraSky,Ke-e.h*.5),(e.x<=s+52||e.x>=s+a-40)&&(e.charge=0),n===3&&e.charge<=0&&(e.recovery=.72);else if(e.tell>0)e.tell=Fe(0,e.tell-i),e.tell||this.attack(e);else{if(e.attackTime>.115)return;let c=e.home,h=e.startY,u=125;if(n===0?(c=r.x-e.face*(152+e.id%3*57+It(e.age*2.6)*27),u=dt(r.x-e.x)<173?58:134):n===1?(c=this.escape?e.home:s+a*(.56+.17*ci(e.clock*1.71)),h=e.startY+It(e.clock*2.7)*49,u=191):n===2?(c=r.x-e.face*(210+ci(e.clock*2.2)*99),h=238+It(e.clock*2.74)*85,u=231):n===3?(c=r.x-e.face*171,u=112):n===4||n===5?(c=s+a*(.5+.31*It(e.clock*1.33+(n===5?2.8:0))),h=217+102*It(e.clock*1.95+n),u=229):(u=221+e.phase*34,c=s+a*(.56+.3*ci(e.clock*(.95+.23*e.phase))),h=214+It(e.clock*2.43)*107),e.x=Ni(e.x,Ze(c,s+54,s+a-60),i*u),n!==0&&n!==3&&(h-=this.extraSky*.56*Ze((300-h)/186,0,1)),e.y=Ni(e.y,Ze(h,114-this.extraSky,Ke-e.h*.5),i*u),e.fire-=i,e.fire<=0&&e.x<s+a+10){let d=[["shot"],["shot","shot","fan"],["rush","fan"],["quake","rush","fan","quake"],["rush","fan","rush"],["fan","ring","fan"],e.phase>0?["rain","rush","ring","nova","rain","fan"]:["fan","rush","ring","fan"]][n];e.action=d[e.turn%d.length],e.tell=e.timer=e.action==="nova"?.95:e.action==="rush"?n===3?.83:.68:e.action==="quake"?1.05:e.boss?.55:.39,e.aimX=r.x,e.aimY=r.y,n===3&&e.turn<3&&this.tip(e.action==="quake"?"Jump over the shockwaves":e.action==="rush"?"Dash past his charge":"Strike up close",1.3)}}dt(r.x-e.x)<(e.boss?e.h*.28:23)+18&&dt(r.y-e.y)<e.h*.34+30&&r.melee<=0&&this.hurt(e.dmg,e.x)}updateShots(e){var r;let i=this.p;for(let a of this.shots)if(!(a.ttl<=0)){if(a.ttl-=e,a.homing){(!a.target||a.target.hp<=0)&&(a.target=this.nearest(a.x,a.y));let n=a.target;if(n&&Ar(a,n)>a.r+10){let s=rl(Fi(n.y-a.y,n.x-a.x),a.a);a.a+=Ze(s,-e*a.homing,e*a.homing)}}if(a.x+=ci(a.a)*a.v*e,a.y+=It(a.a)*a.v*e,a.enemy)dt(a.x-i.x)<a.r+18&&dt(a.y-i.y)<a.r+this.f.height*(i.fly?.18:.31)&&(i.dash||(this.hurt(a.dmg,a.x),a.ttl=0));else for(let n of this.units)if(!(n.hp<=0||n.entry>.33||n.lock>0||(r=a.hits)!=null&&r.includes(n.id))&&dt(a.x-n.x)<a.r+n.h*.32&&dt(a.y-n.y)<a.r+n.h*.41){if(a.solar){this.sound("kill"),this.wave(a.x,a.y,"gold",450,.41),this.burst(a.x,a.y,"gold",22,380);for(let s of this.units)Ar(a,s)<221&&this.damage(s,a.dmg,a.key,30)}else this.damage(n,a.dmg,a.key);if(n.hp>0&&this.sound("spark",this.hero),this.hitFX(a.x,a.y,a.key,a.solar),!a.pierce){a.ttl=0;break}a.hits.push(n.id),a.homing=0}}er(this.shots,a=>a.ttl>0&&a.x>this.cam-68&&a.x<this.cam+this.width+68&&a.y>-70-this.extraSky&&a.y<445);for(let a of this.hazards)a.t-=e,!(a.t>0)&&(a.y+=e*603,Ar(a,i)<51&&this.hurt(this.escape?10:14,a.x),a.y>=Ke-15&&(a.remove=!0,this.wave(a.x,Ke-17,"gold",160,.26,"hit"),this.burst(a.x,Ke,"red",12,282),this.shake=Fe(this.shake,3),this.sound("kill")));er(this.hazards,a=>!a.remove)}loot(e){let i=this.p;for(let r of this.items){r.t+=e;let a=Ar(r,i);if((a<175||r.t>4||this.clear)&&(r.pulling=!0),r.pulling){let n=wt(a,e*677)/Fe(1,a);r.x+=(i.x-r.x)*n,r.y+=(i.y-r.y)*n}else r.y=r.base+7*It(4*r.t);if(a<41){r.t=99;let n=r.type==="health";n?i.hp=wt(100,i.hp+23):i.ki=wt(100,i.ki+39),this.wave(i.x,i.y,n?"green":"cyan",140,.33),this.sound("pickup"),this.fx.push({x:i.x,y:i.y-50,key:n?"hp":"ki",life:.76,t:.76,style:"gain"})}}er(this.items,r=>r.t<12)}route(e){let i=this.p;if(this.escape){if(this.deadline-=e,this.collapse=-320+this.elapsed*195,i.x+20<this.collapse||this.deadline<=0){this.hurt(1e3,0,!0);return}if(i.x>=tr-20){this.finish();return}this.storm-=e,this.storm<=0&&(this.storm=.49+Math.random()*.66,this.hazards.push({x:i.x+205+Math.random()*315,t:.68,y:-48-this.extraSky}),this.elapsed>17&&this.hazards.push({x:i.x+Math.random()*99,t:.62,y:-48-this.extraSky})),i.x>=this.nextDrop&&(this.drop(i.x+164,301,this.nextDrop%2?"ki":"health"),this.nextDrop+=1001,this.spawn({type:1,i:this.seq%3},!0)),er(this.units,r=>r.x>this.cam-55&&r.hp>0&&r.age<6),this.elapsed<2.3&&!this.hint&&this.tip("Keep moving right!",2.3);return}for(this.packTime+=e,this.isBoss&&this.units.length&&(!this.lastStore||this.time-this.lastStore>=1)&&(this.lastStore=this.time,this.save()),(this.stage===4||this.sky&&this.pack>3)&&!this.isBoss&&!this.clear&&(this.storm-=e,this.storm<0&&(this.storm=this.sky?4.5:3.6,this.hazards.push({x:i.x,t:1.05,y:-50-this.extraSky})));this.queue.length&&(this.packTime>=this.queue[0].t||!this.units.length&&this.packTime>.2);)this.spawn(this.queue.shift());if(!this.units.length&&!this.queue.length&&!this.clear){if(this.clear=!0,this.shots=this.shots.filter(r=>!r.enemy),this.hazards=[],this.hint===this.edgeHint&&(this.hint=null),this.pack===this.level.packs.length-1){this.finish();return}this.sound("go")}this.clear&&this.cam>=this.nextStop&&(this.group(this.pack+1),(this.isBoss||this.pack%3===0)&&(this.checkpoint=this.pack,this.save(),this.tip(this.isBoss?this.stage===4?"Frieza  /  Checkpoint":this.stage===1?"Force Captain  /  Checkpoint":"Twin Guard  /  Checkpoint":"Checkpoint",1.55),this.sound("pickup")))}finish(){this.mode="cleared",this.wait=this.escape?1.65:2.45,this.shots=[],this.units=[],this.hazards=[],this.ray=null,this.volley=0,this.sound("clear"),this.escape?(this.persist(null),this.banner=null,this.hint=null):(this.announce("Stage 0"+(this.stage+1),"Stage clear","Checkpoint saved",2.45),this.persist({version:2,hero:this.hero,stage:this.stage+1,pack:0,lives:this.lives,kills:this.kills}))}tick(e,i){this.prevCam=this.cam,this.prevScroll=this.skyScroll,this.p.prevX=this.p.x,this.p.prevY=this.p.y;for(let r of[this.units,this.shots,this.items,this.hazards])for(let a of r)a.prevX=a.x,a.prevY=a.y;this.time+=e,this.flash=Fe(0,this.flash-e),this.shake=Fe(0,this.shake-e*33);for(let r of["banner","hint"])this[r]&&(this[r].t-=e)<=0&&(this[r]=null);for(let r of this.fx)r.t-=e,r.vx!=null&&(r.x+=r.vx*e,r.y+=r.vy*e,r.vy+=e*370);er(this.fx,r=>r.t>0);for(let r of this.ghosts)r.t-=e;if(er(this.ghosts,r=>r.t>0),this.mode!=="play"){if(this.wait-=e,this.mode==="cleared"&&(this.loot(e),this.stage===4||this.escape)){if(Math.random()<.35){let r=this.cam+Math.random()*this.width,a=95+Math.random()*330;this.burst(r,a,"gold",17,315),this.wave(r,a,"red",235,.44,"hit"),this.shake=4}this.escape&&(this.p.pose=3,this.p.x+=e*195,this.p.y-=e*165)}if(this.wait<=0)switch(this.mode){case"intro":this.mode="play",!this.stage&&!this.pack&&this.tip("Hold Blast to auto-aim",3.8),this.sky&&this.tip("Push the stick up to fly",3.7),this.stage===1&&this.tip("Jump over ground waves",2.5);break;case"cleared":this.escape?(this.over="victory",this.mode="end"):this.start(this.stage+1,0,!1);break;case"defeat":this.lives?this.respawn():(this.over="gameover",this.mode="end");break}return}this.elapsed+=e,this.sky&&(this.skyScroll+=e*122),this.move(e,i);for(let r of this.units)r.hp>0&&this.advanceEnemy(r,e);this.mode==="play"&&(this.updateShots(e),this.loot(e),er(this.units,r=>r.hp>0),this.mode==="play"&&this.route(e))}};var bh=0,sl=1,wh=2,ac=1,Ah=2,Ti=3,Yi=0,Nt=1,bi=2,Xi=0,Xr=1,ol=2,ll=3,cl=4,Rh=5,hr=100,Ch=101,Ph=102,Uh=103,Lh=104,Ih=200,Dh=201,Nh=202,Oh=203,vs=204,_s=205,Fh=206,kh=207,Bh=208,zh=209,Hh=210,Vh=211,Gh=212,Wh=213,Xh=214,xs=0,ys=1,Ms=2,Yr=3,Ss=4,Es=5,Ts=6,bs=7,nc=0,jh=1,Yh=2,ji=0,qh=1,Kh=2,Zh=3,Jh=4,$h=5,Qh=6,eu=7,sc=300,qr=301,Kr=302,ws=303,As=304,_n=306,Rs=1e3,dr=1001,Cs=1002,ri=1003,tu=1004,Fa=1005,zt=1006,Bn=1007,fr=1008,Ri=1009,oc=1010,lc=1011,ga=1012,lo=1013,mr=1014,wi=1015,Ma=1016,co=1017,ho=1018,va=1020,cc=35902,hc=35899,uc=1021,dc=1022,ti=1023,_a=1026,xa=1027,fc=1028,uo=1029,pc=1030,fo=1031,po=1033,on=33776,ln=33777,cn=33778,hn=33779,Ps=35840,Us=35841,Ls=35842,Is=35843,Ds=36196,Ns=37492,Os=37496,Fs=37808,ks=37809,Bs=37810,zs=37811,Hs=37812,Vs=37813,Gs=37814,Ws=37815,Xs=37816,js=37817,Ys=37818,qs=37819,Ks=37820,Zs=37821,Js=36492,$s=36494,Qs=36495,eo=36283,to=36284,io=36285,ro=36286,pn=2300,ao=2301,zn=2302,hl=2400,ul=2401,dl=2402,iu=3200,ru=3201,au=0,nu=1,Wi="",jt="srgb",Zr="srgb-linear",mn="linear",tt="srgb",Rr=7680,fl=519,su=512,ou=513,lu=514,mc=515,cu=516,hu=517,uu=518,du=519,pl=35044,gc=35048,ml="300 es",di=2e3,gn=2001,$r=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let r=i[t];if(r!==void 0){let a=r.indexOf(e);a!==-1&&r.splice(a,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let a=0,n=r.length;a<n;a++)r[a].call(this,t);t.target=null}}},At=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Hn=Math.PI/180,no=180/Math.PI;function Sa(){let t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(At[t&255]+At[t>>8&255]+At[t>>16&255]+At[t>>24&255]+"-"+At[e&255]+At[e>>8&255]+"-"+At[e>>16&15|64]+At[e>>24&255]+"-"+At[i&63|128]+At[i>>8&255]+"-"+At[i>>16&255]+At[i>>24&255]+At[r&255]+At[r>>8&255]+At[r>>16&255]+At[r>>24&255]).toLowerCase()}function Ve(t,e,i){return Math.max(e,Math.min(i,t))}function fu(t,e){return(t%e+e)%e}function Vn(t,e,i){return(1-i)*t+i*e}function ca(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function Dt(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}var st=class vc{constructor(e=0,i=0){vc.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let i=this.x,r=this.y,a=e.elements;return this.x=a[0]*i+a[3]*r+a[6],this.y=a[1]*i+a[4]*r+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Ve(this.x,e.x,i.x),this.y=Ve(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=Ve(this.x,e,i),this.y=Ve(this.y,e,i),this}clampLength(e,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Ve(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(e)/i;return Math.acos(Ve(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let i=this.x-e.x,r=this.y-e.y;return i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){let r=Math.cos(i),a=Math.sin(i),n=this.x-e.x,s=this.y-e.y;return this.x=n*r-s*a+e.x,this.y=n*a+s*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Qr=class{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,a,n,s){let o=i[r+0],l=i[r+1],c=i[r+2],h=i[r+3],u=a[n+0],d=a[n+1],p=a[n+2],x=a[n+3];if(s===0){t[e+0]=o,t[e+1]=l,t[e+2]=c,t[e+3]=h;return}if(s===1){t[e+0]=u,t[e+1]=d,t[e+2]=p,t[e+3]=x;return}if(h!==x||o!==u||l!==d||c!==p){let v=1-s,m=o*u+l*d+c*p+h*x,f=m>=0?1:-1,w=1-m*m;if(w>Number.EPSILON){let b=Math.sqrt(w),D=Math.atan2(b,m*f);v=Math.sin(v*D)/b,s=Math.sin(s*D)/b}let M=s*f;if(o=o*v+u*M,l=l*v+d*M,c=c*v+p*M,h=h*v+x*M,v===1-s){let b=1/Math.sqrt(o*o+l*l+c*c+h*h);o*=b,l*=b,c*=b,h*=b}}t[e]=o,t[e+1]=l,t[e+2]=c,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,r,a,n){let s=i[r],o=i[r+1],l=i[r+2],c=i[r+3],h=a[n],u=a[n+1],d=a[n+2],p=a[n+3];return t[e]=s*p+c*h+o*d-l*u,t[e+1]=o*p+c*u+l*h-s*d,t[e+2]=l*p+c*d+s*u-o*h,t[e+3]=c*p-s*h-o*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,r=t._y,a=t._z,n=t._order,s=Math.cos,o=Math.sin,l=s(i/2),c=s(r/2),h=s(a/2),u=o(i/2),d=o(r/2),p=o(a/2);switch(n){case"XYZ":this._x=u*c*h+l*d*p,this._y=l*d*h-u*c*p,this._z=l*c*p+u*d*h,this._w=l*c*h-u*d*p;break;case"YXZ":this._x=u*c*h+l*d*p,this._y=l*d*h-u*c*p,this._z=l*c*p-u*d*h,this._w=l*c*h+u*d*p;break;case"ZXY":this._x=u*c*h-l*d*p,this._y=l*d*h+u*c*p,this._z=l*c*p+u*d*h,this._w=l*c*h-u*d*p;break;case"ZYX":this._x=u*c*h-l*d*p,this._y=l*d*h+u*c*p,this._z=l*c*p-u*d*h,this._w=l*c*h+u*d*p;break;case"YZX":this._x=u*c*h+l*d*p,this._y=l*d*h+u*c*p,this._z=l*c*p-u*d*h,this._w=l*c*h-u*d*p;break;case"XZY":this._x=u*c*h-l*d*p,this._y=l*d*h-u*c*p,this._z=l*c*p+u*d*h,this._w=l*c*h+u*d*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+n)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],r=e[4],a=e[8],n=e[1],s=e[5],o=e[9],l=e[2],c=e[6],h=e[10],u=i+s+h;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(c-o)*d,this._y=(a-l)*d,this._z=(n-r)*d}else if(i>s&&i>h){let d=2*Math.sqrt(1+i-s-h);this._w=(c-o)/d,this._x=.25*d,this._y=(r+n)/d,this._z=(a+l)/d}else if(s>h){let d=2*Math.sqrt(1+s-i-h);this._w=(a-l)/d,this._x=(r+n)/d,this._y=.25*d,this._z=(o+c)/d}else{let d=2*Math.sqrt(1+h-i-s);this._w=(n-r)/d,this._x=(a+l)/d,this._y=(o+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ve(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,r=t._y,a=t._z,n=t._w,s=e._x,o=e._y,l=e._z,c=e._w;return this._x=i*c+n*s+r*l-a*o,this._y=r*c+n*o+a*s-i*l,this._z=a*c+n*l+i*o-r*s,this._w=n*c-i*s-r*o-a*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,r=this._y,a=this._z,n=this._w,s=n*t._w+i*t._x+r*t._y+a*t._z;if(s<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,s=-s):this.copy(t),s>=1)return this._w=n,this._x=i,this._y=r,this._z=a,this;let o=1-s*s;if(o<=Number.EPSILON){let d=1-e;return this._w=d*n+e*this._w,this._x=d*i+e*this._x,this._y=d*r+e*this._y,this._z=d*a+e*this._z,this.normalize(),this}let l=Math.sqrt(o),c=Math.atan2(l,s),h=Math.sin((1-e)*c)/l,u=Math.sin(e*c)/l;return this._w=n*h+this._w*u,this._x=i*h+this._x*u,this._y=r*h+this._y*u,this._z=a*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class _c{constructor(e=0,i=0,r=0){_c.prototype.isVector3=!0,this.x=e,this.y=i,this.z=r}set(e,i,r){return r===void 0&&(r=this.z),this.x=e,this.y=i,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(gl.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(gl.setFromAxisAngle(e,i))}applyMatrix3(e){let i=this.x,r=this.y,a=this.z,n=e.elements;return this.x=n[0]*i+n[3]*r+n[6]*a,this.y=n[1]*i+n[4]*r+n[7]*a,this.z=n[2]*i+n[5]*r+n[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let i=this.x,r=this.y,a=this.z,n=e.elements,s=1/(n[3]*i+n[7]*r+n[11]*a+n[15]);return this.x=(n[0]*i+n[4]*r+n[8]*a+n[12])*s,this.y=(n[1]*i+n[5]*r+n[9]*a+n[13])*s,this.z=(n[2]*i+n[6]*r+n[10]*a+n[14])*s,this}applyQuaternion(e){let i=this.x,r=this.y,a=this.z,n=e.x,s=e.y,o=e.z,l=e.w,c=2*(s*a-o*r),h=2*(o*i-n*a),u=2*(n*r-s*i);return this.x=i+l*c+s*u-o*h,this.y=r+l*h+o*c-n*u,this.z=a+l*u+n*h-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let i=this.x,r=this.y,a=this.z,n=e.elements;return this.x=n[0]*i+n[4]*r+n[8]*a,this.y=n[1]*i+n[5]*r+n[9]*a,this.z=n[2]*i+n[6]*r+n[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Ve(this.x,e.x,i.x),this.y=Ve(this.y,e.y,i.y),this.z=Ve(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=Ve(this.x,e,i),this.y=Ve(this.y,e,i),this.z=Ve(this.z,e,i),this}clampLength(e,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Ve(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){let r=e.x,a=e.y,n=e.z,s=i.x,o=i.y,l=i.z;return this.x=a*l-n*o,this.y=n*s-r*l,this.z=r*o-a*s,this}projectOnVector(e){let i=e.lengthSq();if(i===0)return this.set(0,0,0);let r=e.dot(this)/i;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Gn.copy(this).projectOnVector(e),this.sub(Gn)}reflect(e){return this.sub(Gn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;let r=this.dot(e)/i;return Math.acos(Ve(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let i=this.x-e.x,r=this.y-e.y,a=this.z-e.z;return i*i+r*r+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,r){let a=Math.sin(i)*e;return this.x=a*Math.sin(r),this.y=Math.cos(i)*e,this.z=a*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,r){return this.x=e*Math.sin(i),this.y=r,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){let i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){let i=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=r,this.z=a,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(e),this.y=i,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Gn=new W,gl=new Qr,ke=class xc{constructor(e,i,r,a,n,s,o,l,c){xc.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,r,a,n,s,o,l,c)}set(e,i,r,a,n,s,o,l,c){let h=this.elements;return h[0]=e,h[1]=a,h[2]=o,h[3]=i,h[4]=n,h[5]=l,h[6]=r,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(e,i,r){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){let r=e.elements,a=i.elements,n=this.elements,s=r[0],o=r[3],l=r[6],c=r[1],h=r[4],u=r[7],d=r[2],p=r[5],x=r[8],v=a[0],m=a[3],f=a[6],w=a[1],M=a[4],b=a[7],D=a[2],U=a[5],A=a[8];return n[0]=s*v+o*w+l*D,n[3]=s*m+o*M+l*U,n[6]=s*f+o*b+l*A,n[1]=c*v+h*w+u*D,n[4]=c*m+h*M+u*U,n[7]=c*f+h*b+u*A,n[2]=d*v+p*w+x*D,n[5]=d*m+p*M+x*U,n[8]=d*f+p*b+x*A,this}multiplyScalar(e){let i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){let e=this.elements,i=e[0],r=e[1],a=e[2],n=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return i*s*h-i*o*c-r*n*h+r*o*l+a*n*c-a*s*l}invert(){let e=this.elements,i=e[0],r=e[1],a=e[2],n=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*s-o*c,d=o*l-h*n,p=c*n-s*l,x=i*u+r*d+a*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return e[0]=u*v,e[1]=(a*c-h*r)*v,e[2]=(o*r-a*s)*v,e[3]=d*v,e[4]=(h*i-a*l)*v,e[5]=(a*n-o*i)*v,e[6]=p*v,e[7]=(r*l-c*i)*v,e[8]=(s*i-r*n)*v,this}transpose(){let e,i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,r,a,n,s,o){let l=Math.cos(n),c=Math.sin(n);return this.set(r*l,r*c,-r*(l*s+c*o)+s+e,-a*c,a*l,-a*(-c*s+l*o)+o+i,0,0,1),this}scale(e,i){return this.premultiply(Wn.makeScale(e,i)),this}rotate(e){return this.premultiply(Wn.makeRotation(-e)),this}translate(e,i){return this.premultiply(Wn.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){let i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){let i=this.elements,r=e.elements;for(let a=0;a<9;a++)if(i[a]!==r[a])return!1;return!0}fromArray(e,i=0){for(let r=0;r<9;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){let r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Wn=new ke;function yc(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function vn(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function pu(){let t=vn("canvas");return t.style.display="block",t}var vl={};function ya(t){t in vl||(vl[t]=!0,console.warn(t))}function mu(t,e,i){return new Promise(function(r,a){function n(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:a();break;case t.TIMEOUT_EXPIRED:setTimeout(n,i);break;default:r()}}setTimeout(n,i)})}var _l=new ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xl=new ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function gu(){let t={enabled:!0,workingColorSpace:Zr,spaces:{},convert:function(a,n,s){return this.enabled===!1||n===s||!n||!s||(this.spaces[n].transfer===tt&&(a.r=Ai(a.r),a.g=Ai(a.g),a.b=Ai(a.b)),this.spaces[n].primaries!==this.spaces[s].primaries&&(a.applyMatrix3(this.spaces[n].toXYZ),a.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===tt&&(a.r=jr(a.r),a.g=jr(a.g),a.b=jr(a.b))),a},workingToColorSpace:function(a,n){return this.convert(a,this.workingColorSpace,n)},colorSpaceToWorking:function(a,n){return this.convert(a,n,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===Wi?mn:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,n=this.workingColorSpace){return a.fromArray(this.spaces[n].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,n,s){return a.copy(this.spaces[n].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(a,n){return ya("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),t.workingToColorSpace(a,n)},toWorkingColorSpace:function(a,n){return ya("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),t.colorSpaceToWorking(a,n)}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return t.define({[Zr]:{primaries:e,whitePoint:r,transfer:mn,toXYZ:_l,fromXYZ:xl,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:jt},outputColorSpaceConfig:{drawingBufferColorSpace:jt}},[jt]:{primaries:e,whitePoint:r,transfer:tt,toXYZ:_l,fromXYZ:xl,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:jt}}}),t}var qe=gu();function Ai(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function jr(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}var Cr,vu=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Cr===void 0&&(Cr=vn("canvas")),Cr.width=t.width,Cr.height=t.height;let r=Cr.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=Cr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=vn("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),a=r.data;for(let n=0;n<a.length;n++)a[n]=Ai(a[n]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ai(e[i]/255)*255):e[i]=Ai(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},_u=0,mo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:_u++}),this.uuid=Sa(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let a;if(Array.isArray(r)){a=[];for(let n=0,s=r.length;n<s;n++)r[n].isDataTexture?a.push(Xn(r[n].image)):a.push(Xn(r[n]))}else a=Xn(r);i.url=a}return e||(t.images[this.uuid]=i),i}};function Xn(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?vu.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var xu=0,jn=new W,ai=class un extends $r{constructor(e=un.DEFAULT_IMAGE,i=un.DEFAULT_MAPPING,r=dr,a=dr,n=zt,s=fr,o=ti,l=Ri,c=un.DEFAULT_ANISOTROPY,h=Wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:xu++}),this.uuid=Sa(),this.name="",this.source=new mo(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=n,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(jn).x}get height(){return this.source.getSize(jn).y}get depth(){return this.source.getSize(jn).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let i in e){let r=e[i];if(r===void 0){console.warn(`THREE.Texture.setValues(): parameter '${i}' has value of undefined.`);continue}let a=this[i];if(a===void 0){console.warn(`THREE.Texture.setValues(): property '${i}' does not exist.`);continue}a&&r&&a.isVector2&&r.isVector2||a&&r&&a.isVector3&&r.isVector3||a&&r&&a.isMatrix3&&r.isMatrix3?a.copy(r):this[i]=r}}toJSON(e){let i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let r={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==sc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Rs:e.x=e.x-Math.floor(e.x);break;case dr:e.x=e.x<0?0:1;break;case Cs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Rs:e.y=e.y-Math.floor(e.y);break;case dr:e.y=e.y<0?0:1;break;case Cs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ai.DEFAULT_IMAGE=null;ai.DEFAULT_MAPPING=sc;ai.DEFAULT_ANISOTROPY=1;var _t=class Mc{constructor(e=0,i=0,r=0,a=1){Mc.prototype.isVector4=!0,this.x=e,this.y=i,this.z=r,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,r,a){return this.x=e,this.y=i,this.z=r,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let i=this.x,r=this.y,a=this.z,n=this.w,s=e.elements;return this.x=s[0]*i+s[4]*r+s[8]*a+s[12]*n,this.y=s[1]*i+s[5]*r+s[9]*a+s[13]*n,this.z=s[2]*i+s[6]*r+s[10]*a+s[14]*n,this.w=s[3]*i+s[7]*r+s[11]*a+s[15]*n,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,r,a,n,s=e.elements,o=s[0],l=s[4],c=s[8],h=s[1],u=s[5],d=s[9],p=s[2],x=s[6],v=s[10];if(Math.abs(l-h)<.01&&Math.abs(c-p)<.01&&Math.abs(d-x)<.01){if(Math.abs(l+h)<.1&&Math.abs(c+p)<.1&&Math.abs(d+x)<.1&&Math.abs(o+u+v-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;let f=(o+1)/2,w=(u+1)/2,M=(v+1)/2,b=(l+h)/4,D=(c+p)/4,U=(d+x)/4;return f>w&&f>M?f<.01?(r=0,a=.707106781,n=.707106781):(r=Math.sqrt(f),a=b/r,n=D/r):w>M?w<.01?(r=.707106781,a=0,n=.707106781):(a=Math.sqrt(w),r=b/a,n=U/a):M<.01?(r=.707106781,a=.707106781,n=0):(n=Math.sqrt(M),r=D/n,a=U/n),this.set(r,a,n,i),this}let m=Math.sqrt((x-d)*(x-d)+(c-p)*(c-p)+(h-l)*(h-l));return Math.abs(m)<.001&&(m=1),this.x=(x-d)/m,this.y=(c-p)/m,this.z=(h-l)/m,this.w=Math.acos((o+u+v-1)/2),this}setFromMatrixPosition(e){let i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Ve(this.x,e.x,i.x),this.y=Ve(this.y,e.y,i.y),this.z=Ve(this.z,e.z,i.z),this.w=Ve(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=Ve(this.x,e,i),this.y=Ve(this.y,e,i),this.z=Ve(this.z,e,i),this.w=Ve(this.w,e,i),this}clampLength(e,i){let r=this.length();return this.divideScalar(r||1).multiplyScalar(Ve(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this.w=e.w+(i.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},yu=class extends $r{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new _t(0,0,t,e),this.scissorTest=!1,this.viewport=new _t(0,0,t,e);let r={width:t,height:e,depth:i.depth},a=new ai(r);this.textures=[];let n=i.count;for(let s=0;s<n;s++)this.textures[s]=a.clone(),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(t={}){let e={minFilter:zt,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new mo(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},gr=class extends yu{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Sc=class extends ai{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=ri,this.minFilter=ri,this.wrapR=dr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}},Mu=class extends ai{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=ri,this.minFilter=ri,this.wrapR=dr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ea=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Jt.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Jt.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Jt.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let a=i.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let n=0,s=a.count;n<s;n++)t.isMesh===!0?t.getVertexPosition(n,Jt):Jt.fromBufferAttribute(a,n),Jt.applyMatrix4(t.matrixWorld),this.expandByPoint(Jt);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ka.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ka.copy(i.boundingBox)),ka.applyMatrix4(t.matrixWorld),this.union(ka)}let r=t.children;for(let a=0,n=r.length;a<n;a++)this.expandByObject(r[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Jt),Jt.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ha),Ba.subVectors(this.max,ha),Pr.subVectors(t.a,ha),Ur.subVectors(t.b,ha),Lr.subVectors(t.c,ha),ki.subVectors(Ur,Pr),Bi.subVectors(Lr,Ur),ir.subVectors(Pr,Lr);let e=[0,-ki.z,ki.y,0,-Bi.z,Bi.y,0,-ir.z,ir.y,ki.z,0,-ki.x,Bi.z,0,-Bi.x,ir.z,0,-ir.x,-ki.y,ki.x,0,-Bi.y,Bi.x,0,-ir.y,ir.x,0];return!Yn(e,Pr,Ur,Lr,Ba)||(e=[1,0,0,0,1,0,0,0,1],!Yn(e,Pr,Ur,Lr,Ba))?!1:(za.crossVectors(ki,Bi),e=[za.x,za.y,za.z],Yn(e,Pr,Ur,Lr,Ba))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Jt).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Jt).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(xi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},xi=[new W,new W,new W,new W,new W,new W,new W,new W],Jt=new W,ka=new Ea,Pr=new W,Ur=new W,Lr=new W,ki=new W,Bi=new W,ir=new W,ha=new W,Ba=new W,za=new W,rr=new W;function Yn(t,e,i,r,a){for(let n=0,s=t.length-3;n<=s;n+=3){rr.fromArray(t,n);let o=a.x*Math.abs(rr.x)+a.y*Math.abs(rr.y)+a.z*Math.abs(rr.z),l=e.dot(rr),c=i.dot(rr),h=r.dot(rr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Su=new Ea,ua=new W,qn=new W,go=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Su.setFromPoints(t).getCenter(i);let r=0;for(let a=0,n=t.length;a<n;a++)r=Math.max(r,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ua.subVectors(t,this.center);let e=ua.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(ua,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(qn.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ua.copy(t.center).add(qn)),this.expandByPoint(ua.copy(t.center).sub(qn))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},yi=new W,Kn=new W,Ha=new W,zi=new W,Zn=new W,Va=new W,Jn=new W,Eu=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,yi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=yi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(yi.copy(this.origin).addScaledVector(this.direction,e),yi.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){Kn.copy(t).add(e).multiplyScalar(.5),Ha.copy(e).sub(t).normalize(),zi.copy(this.origin).sub(Kn);let a=t.distanceTo(e)*.5,n=-this.direction.dot(Ha),s=zi.dot(this.direction),o=-zi.dot(Ha),l=zi.lengthSq(),c=Math.abs(1-n*n),h,u,d,p;if(c>0)if(h=n*o-s,u=n*s-o,p=a*c,h>=0)if(u>=-p)if(u<=p){let x=1/c;h*=x,u*=x,d=h*(h+n*u+2*s)+u*(n*h+u+2*o)+l}else u=a,h=Math.max(0,-(n*u+s)),d=-h*h+u*(u+2*o)+l;else u=-a,h=Math.max(0,-(n*u+s)),d=-h*h+u*(u+2*o)+l;else u<=-p?(h=Math.max(0,-(-n*a+s)),u=h>0?-a:Math.min(Math.max(-a,-o),a),d=-h*h+u*(u+2*o)+l):u<=p?(h=0,u=Math.min(Math.max(-a,-o),a),d=u*(u+2*o)+l):(h=Math.max(0,-(n*a+s)),u=h>0?a:Math.min(Math.max(-a,-o),a),d=-h*h+u*(u+2*o)+l);else u=n>0?-a:a,h=Math.max(0,-(n*u+s)),d=-h*h+u*(u+2*o)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Kn).addScaledVector(Ha,u),d}intersectSphere(t,e){yi.subVectors(t.center,this.origin);let i=yi.dot(this.direction),r=yi.dot(yi)-i*i,a=t.radius*t.radius;if(r>a)return null;let n=Math.sqrt(a-r),s=i-n,o=i+n;return o<0?null:s<0?this.at(o,e):this.at(s,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,a,n,s,o,l=1/this.direction.x,c=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(i=(t.min.x-u.x)*l,r=(t.max.x-u.x)*l):(i=(t.max.x-u.x)*l,r=(t.min.x-u.x)*l),c>=0?(a=(t.min.y-u.y)*c,n=(t.max.y-u.y)*c):(a=(t.max.y-u.y)*c,n=(t.min.y-u.y)*c),i>n||a>r||((a>i||isNaN(i))&&(i=a),(n<r||isNaN(r))&&(r=n),h>=0?(s=(t.min.z-u.z)*h,o=(t.max.z-u.z)*h):(s=(t.max.z-u.z)*h,o=(t.min.z-u.z)*h),i>o||s>r)||((s>i||i!==i)&&(i=s),(o<r||r!==r)&&(r=o),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,yi)!==null}intersectTriangle(t,e,i,r,a){Zn.subVectors(e,t),Va.subVectors(i,t),Jn.crossVectors(Zn,Va);let n=this.direction.dot(Jn),s;if(n>0){if(r)return null;s=1}else if(n<0)s=-1,n=-n;else return null;zi.subVectors(this.origin,t);let o=s*this.direction.dot(Va.crossVectors(zi,Va));if(o<0)return null;let l=s*this.direction.dot(Zn.cross(zi));if(l<0||o+l>n)return null;let c=-s*zi.dot(Jn);return c<0?null:this.at(c/n,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ct=class so{constructor(e,i,r,a,n,s,o,l,c,h,u,d,p,x,v,m){so.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,r,a,n,s,o,l,c,h,u,d,p,x,v,m)}set(e,i,r,a,n,s,o,l,c,h,u,d,p,x,v,m){let f=this.elements;return f[0]=e,f[4]=i,f[8]=r,f[12]=a,f[1]=n,f[5]=s,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=x,f[11]=v,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new so().fromArray(this.elements)}copy(e){let i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(e){let i=this.elements,r=e.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(e){let i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,r){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,i,r){return this.set(e.x,i.x,r.x,0,e.y,i.y,r.y,0,e.z,i.z,r.z,0,0,0,0,1),this}extractRotation(e){let i=this.elements,r=e.elements,a=1/Ir.setFromMatrixColumn(e,0).length(),n=1/Ir.setFromMatrixColumn(e,1).length(),s=1/Ir.setFromMatrixColumn(e,2).length();return i[0]=r[0]*a,i[1]=r[1]*a,i[2]=r[2]*a,i[3]=0,i[4]=r[4]*n,i[5]=r[5]*n,i[6]=r[6]*n,i[7]=0,i[8]=r[8]*s,i[9]=r[9]*s,i[10]=r[10]*s,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){let i=this.elements,r=e.x,a=e.y,n=e.z,s=Math.cos(r),o=Math.sin(r),l=Math.cos(a),c=Math.sin(a),h=Math.cos(n),u=Math.sin(n);if(e.order==="XYZ"){let d=s*h,p=s*u,x=o*h,v=o*u;i[0]=l*h,i[4]=-l*u,i[8]=c,i[1]=p+x*c,i[5]=d-v*c,i[9]=-o*l,i[2]=v-d*c,i[6]=x+p*c,i[10]=s*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,x=c*h,v=c*u;i[0]=d+v*o,i[4]=x*o-p,i[8]=s*c,i[1]=s*u,i[5]=s*h,i[9]=-o,i[2]=p*o-x,i[6]=v+d*o,i[10]=s*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,x=c*h,v=c*u;i[0]=d-v*o,i[4]=-s*u,i[8]=x+p*o,i[1]=p+x*o,i[5]=s*h,i[9]=v-d*o,i[2]=-s*c,i[6]=o,i[10]=s*l}else if(e.order==="ZYX"){let d=s*h,p=s*u,x=o*h,v=o*u;i[0]=l*h,i[4]=x*c-p,i[8]=d*c+v,i[1]=l*u,i[5]=v*c+d,i[9]=p*c-x,i[2]=-c,i[6]=o*l,i[10]=s*l}else if(e.order==="YZX"){let d=s*l,p=s*c,x=o*l,v=o*c;i[0]=l*h,i[4]=v-d*u,i[8]=x*u+p,i[1]=u,i[5]=s*h,i[9]=-o*h,i[2]=-c*h,i[6]=p*u+x,i[10]=d-v*u}else if(e.order==="XZY"){let d=s*l,p=s*c,x=o*l,v=o*c;i[0]=l*h,i[4]=-u,i[8]=c*h,i[1]=d*u+v,i[5]=s*h,i[9]=p*u-x,i[2]=x*u-p,i[6]=o*h,i[10]=v*u+d}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Tu,e,bu)}lookAt(e,i,r){let a=this.elements;return kt.subVectors(e,i),kt.lengthSq()===0&&(kt.z=1),kt.normalize(),Hi.crossVectors(r,kt),Hi.lengthSq()===0&&(Math.abs(r.z)===1?kt.x+=1e-4:kt.z+=1e-4,kt.normalize(),Hi.crossVectors(r,kt)),Hi.normalize(),Ga.crossVectors(kt,Hi),a[0]=Hi.x,a[4]=Ga.x,a[8]=kt.x,a[1]=Hi.y,a[5]=Ga.y,a[9]=kt.y,a[2]=Hi.z,a[6]=Ga.z,a[10]=kt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){let r=e.elements,a=i.elements,n=this.elements,s=r[0],o=r[4],l=r[8],c=r[12],h=r[1],u=r[5],d=r[9],p=r[13],x=r[2],v=r[6],m=r[10],f=r[14],w=r[3],M=r[7],b=r[11],D=r[15],U=a[0],A=a[4],B=a[8],E=a[12],S=a[1],P=a[5],Y=a[9],X=a[13],G=a[2],y=a[6],R=a[10],z=a[14],F=a[3],Z=a[7],J=a[11],Te=a[15];return n[0]=s*U+o*S+l*G+c*F,n[4]=s*A+o*P+l*y+c*Z,n[8]=s*B+o*Y+l*R+c*J,n[12]=s*E+o*X+l*z+c*Te,n[1]=h*U+u*S+d*G+p*F,n[5]=h*A+u*P+d*y+p*Z,n[9]=h*B+u*Y+d*R+p*J,n[13]=h*E+u*X+d*z+p*Te,n[2]=x*U+v*S+m*G+f*F,n[6]=x*A+v*P+m*y+f*Z,n[10]=x*B+v*Y+m*R+f*J,n[14]=x*E+v*X+m*z+f*Te,n[3]=w*U+M*S+b*G+D*F,n[7]=w*A+M*P+b*y+D*Z,n[11]=w*B+M*Y+b*R+D*J,n[15]=w*E+M*X+b*z+D*Te,this}multiplyScalar(e){let i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){let e=this.elements,i=e[0],r=e[4],a=e[8],n=e[12],s=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14],x=e[3],v=e[7],m=e[11],f=e[15];return x*(+n*l*u-a*c*u-n*o*d+r*c*d+a*o*p-r*l*p)+v*(+i*l*p-i*c*d+n*s*d-a*s*p+a*c*h-n*l*h)+m*(+i*c*u-i*o*p-n*s*u+r*s*p+n*o*h-r*c*h)+f*(-a*o*h-i*l*u+i*o*d+a*s*u-r*s*d+r*l*h)}transpose(){let e=this.elements,i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,r){let a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=i,a[14]=r),this}invert(){let e=this.elements,i=e[0],r=e[1],a=e[2],n=e[3],s=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],x=e[12],v=e[13],m=e[14],f=e[15],w=u*m*c-v*d*c+v*l*p-o*m*p-u*l*f+o*d*f,M=x*d*c-h*m*c-x*l*p+s*m*p+h*l*f-s*d*f,b=h*v*c-x*u*c+x*o*p-s*v*p-h*o*f+s*u*f,D=x*u*l-h*v*l-x*o*d+s*v*d+h*o*m-s*u*m,U=i*w+r*M+a*b+n*D;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/U;return e[0]=w*A,e[1]=(v*d*n-u*m*n-v*a*p+r*m*p+u*a*f-r*d*f)*A,e[2]=(o*m*n-v*l*n+v*a*c-r*m*c-o*a*f+r*l*f)*A,e[3]=(u*l*n-o*d*n-u*a*c+r*d*c+o*a*p-r*l*p)*A,e[4]=M*A,e[5]=(h*m*n-x*d*n+x*a*p-i*m*p-h*a*f+i*d*f)*A,e[6]=(x*l*n-s*m*n-x*a*c+i*m*c+s*a*f-i*l*f)*A,e[7]=(s*d*n-h*l*n+h*a*c-i*d*c-s*a*p+i*l*p)*A,e[8]=b*A,e[9]=(x*u*n-h*v*n-x*r*p+i*v*p+h*r*f-i*u*f)*A,e[10]=(s*v*n-x*o*n+x*r*c-i*v*c-s*r*f+i*o*f)*A,e[11]=(h*o*n-s*u*n-h*r*c+i*u*c+s*r*p-i*o*p)*A,e[12]=D*A,e[13]=(h*v*a-x*u*a+x*r*d-i*v*d-h*r*m+i*u*m)*A,e[14]=(x*o*a-s*v*a-x*r*l+i*v*l+s*r*m-i*o*m)*A,e[15]=(s*u*a-h*o*a+h*r*l-i*u*l-s*r*d+i*o*d)*A,this}scale(e){let i=this.elements,r=e.x,a=e.y,n=e.z;return i[0]*=r,i[4]*=a,i[8]*=n,i[1]*=r,i[5]*=a,i[9]*=n,i[2]*=r,i[6]*=a,i[10]*=n,i[3]*=r,i[7]*=a,i[11]*=n,this}getMaxScaleOnAxis(){let e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,r,a))}makeTranslation(e,i,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(e){let i=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(e){let i=Math.cos(e),r=Math.sin(e);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(e){let i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){let r=Math.cos(i),a=Math.sin(i),n=1-r,s=e.x,o=e.y,l=e.z,c=n*s,h=n*o;return this.set(c*s+r,c*o-a*l,c*l+a*o,0,c*o+a*l,h*o+r,h*l-a*s,0,c*l-a*o,h*l+a*s,n*l*l+r,0,0,0,0,1),this}makeScale(e,i,r){return this.set(e,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,i,r,a,n,s){return this.set(1,r,n,0,e,1,s,0,i,a,1,0,0,0,0,1),this}compose(e,i,r){let a=this.elements,n=i._x,s=i._y,o=i._z,l=i._w,c=n+n,h=s+s,u=o+o,d=n*c,p=n*h,x=n*u,v=s*h,m=s*u,f=o*u,w=l*c,M=l*h,b=l*u,D=r.x,U=r.y,A=r.z;return a[0]=(1-(v+f))*D,a[1]=(p+b)*D,a[2]=(x-M)*D,a[3]=0,a[4]=(p-b)*U,a[5]=(1-(d+f))*U,a[6]=(m+w)*U,a[7]=0,a[8]=(x+M)*A,a[9]=(m-w)*A,a[10]=(1-(d+v))*A,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,i,r){let a=this.elements,n=Ir.set(a[0],a[1],a[2]).length(),s=Ir.set(a[4],a[5],a[6]).length(),o=Ir.set(a[8],a[9],a[10]).length();this.determinant()<0&&(n=-n),e.x=a[12],e.y=a[13],e.z=a[14],$t.copy(this);let l=1/n,c=1/s,h=1/o;return $t.elements[0]*=l,$t.elements[1]*=l,$t.elements[2]*=l,$t.elements[4]*=c,$t.elements[5]*=c,$t.elements[6]*=c,$t.elements[8]*=h,$t.elements[9]*=h,$t.elements[10]*=h,i.setFromRotationMatrix($t),r.x=n,r.y=s,r.z=o,this}makePerspective(e,i,r,a,n,s,o=di,l=!1){let c=this.elements,h=2*n/(i-e),u=2*n/(r-a),d=(i+e)/(i-e),p=(r+a)/(r-a),x,v;if(l)x=n/(s-n),v=s*n/(s-n);else if(o===di)x=-(s+n)/(s-n),v=-2*s*n/(s-n);else if(o===gn)x=-s/(s-n),v=-s*n/(s-n);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,i,r,a,n,s,o=di,l=!1){let c=this.elements,h=2/(i-e),u=2/(r-a),d=-(i+e)/(i-e),p=-(r+a)/(r-a),x,v;if(l)x=1/(s-n),v=s/(s-n);else if(o===di)x=-2/(s-n),v=-(s+n)/(s-n);else if(o===gn)x=-1/(s-n),v=-n/(s-n);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let i=this.elements,r=e.elements;for(let a=0;a<16;a++)if(i[a]!==r[a])return!1;return!0}fromArray(e,i=0){for(let r=0;r<16;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){let r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e[i+9]=r[9],e[i+10]=r[10],e[i+11]=r[11],e[i+12]=r[12],e[i+13]=r[13],e[i+14]=r[14],e[i+15]=r[15],e}},Ir=new W,$t=new Ct,Tu=new W(0,0,0),bu=new W(1,1,1),Hi=new W,Ga=new W,kt=new W,yl=new Ct,Ml=new Qr,vr=class Ec{constructor(e=0,i=0,r=0,a=Ec.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=r,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,r,a=this._order){return this._x=e,this._y=i,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,r=!0){let a=e.elements,n=a[0],s=a[4],o=a[8],l=a[1],c=a[5],h=a[9],u=a[2],d=a[6],p=a[10];switch(i){case"XYZ":this._y=Math.asin(Ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-s,n)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,n),this._z=0);break;case"ZXY":this._x=Math.asin(Ve(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,n));break;case"ZYX":this._y=Math.asin(-Ve(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,n)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(Ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,n)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ve(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,n)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,r){return yl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yl,i,r)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return Ml.setFromEuler(this),this.setFromQuaternion(Ml,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vr.DEFAULT_ORDER="XYZ";var Tc=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},wu=0,Sl=new W,Dr=new Qr,Mi=new Ct,Wa=new W,da=new W,Au=new W,Ru=new Qr,El=new W(1,0,0),Tl=new W(0,1,0),bl=new W(0,0,1),wl={type:"added"},Cu={type:"removed"},Nr={type:"childadded",child:null},$n={type:"childremoved",child:null},Ci=class dn extends $r{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:wu++}),this.uuid=Sa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=dn.DEFAULT_UP.clone();let e=new W,i=new vr,r=new Qr,a=new W(1,1,1);function n(){r.setFromEuler(i,!1)}function s(){i.setFromQuaternion(r,void 0,!1)}i._onChange(n),r._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Ct},normalMatrix:{value:new ke}}),this.matrix=new Ct,this.matrixWorld=new Ct,this.matrixAutoUpdate=dn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Tc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return Dr.setFromAxisAngle(e,i),this.quaternion.multiply(Dr),this}rotateOnWorldAxis(e,i){return Dr.setFromAxisAngle(e,i),this.quaternion.premultiply(Dr),this}rotateX(e){return this.rotateOnAxis(El,e)}rotateY(e){return this.rotateOnAxis(Tl,e)}rotateZ(e){return this.rotateOnAxis(bl,e)}translateOnAxis(e,i){return Sl.copy(e).applyQuaternion(this.quaternion),this.position.add(Sl.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(El,e)}translateY(e){return this.translateOnAxis(Tl,e)}translateZ(e){return this.translateOnAxis(bl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(e,i,r){e.isVector3?Wa.copy(e):Wa.set(e,i,r);let a=this.parent;this.updateWorldMatrix(!0,!1),da.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(da,Wa,this.up):Mi.lookAt(Wa,da,this.up),this.quaternion.setFromRotationMatrix(Mi),a&&(Mi.extractRotation(a.matrixWorld),Dr.setFromRotationMatrix(Mi),this.quaternion.premultiply(Dr.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wl),Nr.child=e,this.dispatchEvent(Nr),Nr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}let i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(Cu),$n.child=e,this.dispatchEvent($n),$n.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wl),Nr.child=e,this.dispatchEvent(Nr),Nr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let r=0,a=this.children.length;r<a;r++){let n=this.children[r].getObjectByProperty(e,i);if(n!==void 0)return n}}getObjectsByProperty(e,i,r=[]){this[e]===i&&r.push(this);let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].getObjectsByProperty(e,i,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(da,e,Au),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(da,Ru,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].traverseVisible(e)}traverseAncestors(e){let i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateMatrixWorld(e)}updateWorldMatrix(e,i){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){let a=this.children;for(let n=0,s=a.length;n<s;n++)a[n].updateWorldMatrix(!1,!0)}}toJSON(e){let i=e===void 0||typeof e=="string",r={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(o=>({...o})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(e),a.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function n(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=n(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];n(e.shapes,u)}else n(e.shapes,l)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(n(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(n(e.materials,this.material[l]));a.material=o}else a.material=n(e.materials,this.material);if(this.children.length>0){a.children=[];for(let o=0;o<this.children.length;o++)a.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];a.animations.push(n(e.animations,l))}}if(i){let o=s(e.geometries),l=s(e.materials),c=s(e.textures),h=s(e.images),u=s(e.shapes),d=s(e.skeletons),p=s(e.animations),x=s(e.nodes);o.length>0&&(r.geometries=o),l.length>0&&(r.materials=l),c.length>0&&(r.textures=c),h.length>0&&(r.images=h),u.length>0&&(r.shapes=u),d.length>0&&(r.skeletons=d),p.length>0&&(r.animations=p),x.length>0&&(r.nodes=x)}return r.object=a,r;function s(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let r=0;r<e.children.length;r++){let a=e.children[r];this.add(a.clone())}return this}};Ci.DEFAULT_UP=new W(0,1,0);Ci.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ci.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qt=new W,Si=new W,Qn=new W,Ei=new W,Or=new W,Fr=new W,Al=new W,es=new W,ts=new W,is=new W,rs=new _t,as=new _t,ns=new _t,fa=class Vr{constructor(e=new W,i=new W,r=new W){this.a=e,this.b=i,this.c=r}static getNormal(e,i,r,a){a.subVectors(r,i),Qt.subVectors(e,i),a.cross(Qt);let n=a.lengthSq();return n>0?a.multiplyScalar(1/Math.sqrt(n)):a.set(0,0,0)}static getBarycoord(e,i,r,a,n){Qt.subVectors(a,i),Si.subVectors(r,i),Qn.subVectors(e,i);let s=Qt.dot(Qt),o=Qt.dot(Si),l=Qt.dot(Qn),c=Si.dot(Si),h=Si.dot(Qn),u=s*c-o*o;if(u===0)return n.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,x=(s*h-o*l)*d;return n.set(1-p-x,x,p)}static containsPoint(e,i,r,a){return this.getBarycoord(e,i,r,a,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(e,i,r,a,n,s,o,l){return this.getBarycoord(e,i,r,a,Ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(n,Ei.x),l.addScaledVector(s,Ei.y),l.addScaledVector(o,Ei.z),l)}static getInterpolatedAttribute(e,i,r,a,n,s){return rs.setScalar(0),as.setScalar(0),ns.setScalar(0),rs.fromBufferAttribute(e,i),as.fromBufferAttribute(e,r),ns.fromBufferAttribute(e,a),s.setScalar(0),s.addScaledVector(rs,n.x),s.addScaledVector(as,n.y),s.addScaledVector(ns,n.z),s}static isFrontFacing(e,i,r,a){return Qt.subVectors(r,i),Si.subVectors(e,i),Qt.cross(Si).dot(a)<0}set(e,i,r){return this.a.copy(e),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(e,i,r,a){return this.a.copy(e[i]),this.b.copy(e[r]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,i,r,a){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qt.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),Qt.cross(Si).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Vr.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Vr.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,r,a,n){return Vr.getInterpolation(e,this.a,this.b,this.c,i,r,a,n)}containsPoint(e){return Vr.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Vr.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){let r=this.a,a=this.b,n=this.c,s,o;Or.subVectors(a,r),Fr.subVectors(n,r),es.subVectors(e,r);let l=Or.dot(es),c=Fr.dot(es);if(l<=0&&c<=0)return i.copy(r);ts.subVectors(e,a);let h=Or.dot(ts),u=Fr.dot(ts);if(h>=0&&u<=h)return i.copy(a);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return s=l/(l-h),i.copy(r).addScaledVector(Or,s);is.subVectors(e,n);let p=Or.dot(is),x=Fr.dot(is);if(x>=0&&p<=x)return i.copy(n);let v=p*c-l*x;if(v<=0&&c>=0&&x<=0)return o=c/(c-x),i.copy(r).addScaledVector(Fr,o);let m=h*x-p*u;if(m<=0&&u-h>=0&&p-x>=0)return Al.subVectors(n,a),o=(u-h)/(u-h+(p-x)),i.copy(a).addScaledVector(Al,o);let f=1/(m+v+d);return s=v*f,o=d*f,i.copy(r).addScaledVector(Or,s).addScaledVector(Fr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},bc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vi={h:0,s:0,l:0},Xa={h:0,s:0,l:0};function ss(t,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?t+(e-t)*6*i:i<1/2?e:i<2/3?t+(e-t)*6*(2/3-i):t}var it=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=jt){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,qe.colorSpaceToWorking(this,e),this}setRGB(t,e,i,r=qe.workingColorSpace){return this.r=t,this.g=e,this.b=i,qe.colorSpaceToWorking(this,r),this}setHSL(t,e,i,r=qe.workingColorSpace){if(t=fu(t,1),e=Ve(e,0,1),i=Ve(i,0,1),e===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+e):i+e-i*e,n=2*i-a;this.r=ss(n,a,t+1/3),this.g=ss(n,a,t),this.b=ss(n,a,t-1/3)}return qe.colorSpaceToWorking(this,r),this}setStyle(t,e=jt){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let a,n=r[1],s=r[2];switch(n){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(s))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let a=r[1],n=a.length;if(n===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(n===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=jt){let i=bc[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ai(t.r),this.g=Ai(t.g),this.b=Ai(t.b),this}copyLinearToSRGB(t){return this.r=jr(t.r),this.g=jr(t.g),this.b=jr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=jt){return qe.workingToColorSpace(Rt.copy(this),t),Math.round(Ve(Rt.r*255,0,255))*65536+Math.round(Ve(Rt.g*255,0,255))*256+Math.round(Ve(Rt.b*255,0,255))}getHexString(t=jt){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=qe.workingColorSpace){qe.workingToColorSpace(Rt.copy(this),e);let i=Rt.r,r=Rt.g,a=Rt.b,n=Math.max(i,r,a),s=Math.min(i,r,a),o,l,c=(s+n)/2;if(s===n)o=0,l=0;else{let h=n-s;switch(l=c<=.5?h/(n+s):h/(2-n-s),n){case i:o=(r-a)/h+(r<a?6:0);break;case r:o=(a-i)/h+2;break;case a:o=(i-r)/h+4;break}o/=6}return t.h=o,t.s=l,t.l=c,t}getRGB(t,e=qe.workingColorSpace){return qe.workingToColorSpace(Rt.copy(this),e),t.r=Rt.r,t.g=Rt.g,t.b=Rt.b,t}getStyle(t=jt){qe.workingToColorSpace(Rt.copy(this),t);let e=Rt.r,i=Rt.g,r=Rt.b;return t!==jt?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(Vi),this.setHSL(Vi.h+t,Vi.s+e,Vi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Vi),t.getHSL(Xa);let i=Vn(Vi.h,Xa.h,e),r=Vn(Vi.s,Xa.s,e),a=Vn(Vi.l,Xa.l,e);return this.setHSL(i,r,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,r=this.b,a=t.elements;return this.r=a[0]*e+a[3]*i+a[6]*r,this.g=a[1]*e+a[4]*i+a[7]*r,this.b=a[2]*e+a[5]*i+a[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rt=new it;it.NAMES=bc;var Pu=0,xn=class extends $r{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Pu++}),this.uuid=Sa(),this.name="",this.type="Material",this.blending=Xr,this.side=Yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vs,this.blendDst=_s,this.blendEquation=hr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=Yr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=fl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rr,this.stencilZFail=Rr,this.stencilZPass=Rr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Xr&&(i.blending=this.blending),this.side!==Yi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==vs&&(i.blendSrc=this.blendSrc),this.blendDst!==_s&&(i.blendDst=this.blendDst),this.blendEquation!==hr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Yr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==fl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Rr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Rr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Rr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(a){let n=[];for(let s in a){let o=a[s];delete o.metadata,n.push(o)}return n}if(e){let a=r(t.textures),n=r(t.images);a.length>0&&(i.textures=a),n.length>0&&(i.images=n)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let r=e.length;i=new Array(r);for(let a=0;a!==r;++a)i[a]=e[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},wc=class extends xn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vr,this.combine=nc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},gt=new W,ja=new st,Uu=0,Yt=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Uu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=pl,this.updateRanges=[],this.gpuType=wi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,a=this.itemSize;r<a;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ja.fromBufferAttribute(this,e),ja.applyMatrix3(t),this.setXY(e,ja.x,ja.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)gt.fromBufferAttribute(this,e),gt.applyMatrix3(t),this.setXYZ(e,gt.x,gt.y,gt.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)gt.fromBufferAttribute(this,e),gt.applyMatrix4(t),this.setXYZ(e,gt.x,gt.y,gt.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)gt.fromBufferAttribute(this,e),gt.applyNormalMatrix(t),this.setXYZ(e,gt.x,gt.y,gt.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)gt.fromBufferAttribute(this,e),gt.transformDirection(t),this.setXYZ(e,gt.x,gt.y,gt.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=ca(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Dt(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ca(e,this.array)),e}setX(t,e){return this.normalized&&(e=Dt(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ca(e,this.array)),e}setY(t,e){return this.normalized&&(e=Dt(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ca(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Dt(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ca(e,this.array)),e}setW(t,e){return this.normalized&&(e=Dt(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Dt(e,this.array),i=Dt(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=Dt(e,this.array),i=Dt(i,this.array),r=Dt(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,a){return t*=this.itemSize,this.normalized&&(e=Dt(e,this.array),i=Dt(i,this.array),r=Dt(r,this.array),a=Dt(a,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==pl&&(t.usage=this.usage),t}},Ac=class extends Yt{constructor(t,e,i){super(new Uint16Array(t),e,i)}},Rc=class extends Yt{constructor(t,e,i){super(new Uint32Array(t),e,i)}},pr=class extends Yt{constructor(t,e,i){super(new Float32Array(t),e,i)}},Lu=0,Xt=new Ct,os=new Ci,kr=new W,Bt=new Ea,pa=new Ea,St=new W,_r=class Cc extends $r{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lu++}),this.uuid=Sa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(yc(e)?Rc:Ac)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,r=0){this.groups.push({start:e,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){let i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);let r=this.attributes.normal;if(r!==void 0){let n=new ke().getNormalMatrix(e);r.applyNormalMatrix(n),r.needsUpdate=!0}let a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Xt.makeRotationFromQuaternion(e),this.applyMatrix4(Xt),this}rotateX(e){return Xt.makeRotationX(e),this.applyMatrix4(Xt),this}rotateY(e){return Xt.makeRotationY(e),this.applyMatrix4(Xt),this}rotateZ(e){return Xt.makeRotationZ(e),this.applyMatrix4(Xt),this}translate(e,i,r){return Xt.makeTranslation(e,i,r),this.applyMatrix4(Xt),this}scale(e,i,r){return Xt.makeScale(e,i,r),this.applyMatrix4(Xt),this}lookAt(e){return os.lookAt(e),os.updateMatrix(),this.applyMatrix4(os.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(kr).negate(),this.translate(kr.x,kr.y,kr.z),this}setFromPoints(e){let i=this.getAttribute("position");if(i===void 0){let r=[];for(let a=0,n=e.length;a<n;a++){let s=e[a];r.push(s.x,s.y,s.z||0)}this.setAttribute("position",new pr(r,3))}else{let r=Math.min(e.length,i.count);for(let a=0;a<r;a++){let n=e[a];i.setXYZ(a,n.x,n.y,n.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ea);let e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let r=0,a=i.length;r<a;r++){let n=i[r];Bt.setFromBufferAttribute(n),this.morphTargetsRelative?(St.addVectors(this.boundingBox.min,Bt.min),this.boundingBox.expandByPoint(St),St.addVectors(this.boundingBox.max,Bt.max),this.boundingBox.expandByPoint(St)):(this.boundingBox.expandByPoint(Bt.min),this.boundingBox.expandByPoint(Bt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new go);let e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){let r=this.boundingSphere.center;if(Bt.setFromBufferAttribute(e),i)for(let n=0,s=i.length;n<s;n++){let o=i[n];pa.setFromBufferAttribute(o),this.morphTargetsRelative?(St.addVectors(Bt.min,pa.min),Bt.expandByPoint(St),St.addVectors(Bt.max,pa.max),Bt.expandByPoint(St)):(Bt.expandByPoint(pa.min),Bt.expandByPoint(pa.max))}Bt.getCenter(r);let a=0;for(let n=0,s=e.count;n<s;n++)St.fromBufferAttribute(e,n),a=Math.max(a,r.distanceToSquared(St));if(i)for(let n=0,s=i.length;n<s;n++){let o=i[n],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)St.fromBufferAttribute(o,c),l&&(kr.fromBufferAttribute(e,c),St.add(kr)),a=Math.max(a,r.distanceToSquared(St))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let r=i.position,a=i.normal,n=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Yt(new Float32Array(4*r.count),4));let s=this.getAttribute("tangent"),o=[],l=[];for(let B=0;B<r.count;B++)o[B]=new W,l[B]=new W;let c=new W,h=new W,u=new W,d=new st,p=new st,x=new st,v=new W,m=new W;function f(B,E,S){c.fromBufferAttribute(r,B),h.fromBufferAttribute(r,E),u.fromBufferAttribute(r,S),d.fromBufferAttribute(n,B),p.fromBufferAttribute(n,E),x.fromBufferAttribute(n,S),h.sub(c),u.sub(c),p.sub(d),x.sub(d);let P=1/(p.x*x.y-x.x*p.y);isFinite(P)&&(v.copy(h).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(P),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(P),o[B].add(v),o[E].add(v),o[S].add(v),l[B].add(m),l[E].add(m),l[S].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let B=0,E=w.length;B<E;++B){let S=w[B],P=S.start,Y=S.count;for(let X=P,G=P+Y;X<G;X+=3)f(e.getX(X+0),e.getX(X+1),e.getX(X+2))}let M=new W,b=new W,D=new W,U=new W;function A(B){D.fromBufferAttribute(a,B),U.copy(D);let E=o[B];M.copy(E),M.sub(D.multiplyScalar(D.dot(E))).normalize(),b.crossVectors(U,E);let S=b.dot(l[B])<0?-1:1;s.setXYZW(B,M.x,M.y,M.z,S)}for(let B=0,E=w.length;B<E;++B){let S=w[B],P=S.start,Y=S.count;for(let X=P,G=P+Y;X<G;X+=3)A(e.getX(X+0)),A(e.getX(X+1)),A(e.getX(X+2))}}computeVertexNormals(){let e=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new Yt(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let d=0,p=r.count;d<p;d++)r.setXYZ(d,0,0,0);let a=new W,n=new W,s=new W,o=new W,l=new W,c=new W,h=new W,u=new W;if(e)for(let d=0,p=e.count;d<p;d+=3){let x=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);a.fromBufferAttribute(i,x),n.fromBufferAttribute(i,v),s.fromBufferAttribute(i,m),h.subVectors(s,n),u.subVectors(a,n),h.cross(u),o.fromBufferAttribute(r,x),l.fromBufferAttribute(r,v),c.fromBufferAttribute(r,m),o.add(h),l.add(h),c.add(h),r.setXYZ(x,o.x,o.y,o.z),r.setXYZ(v,l.x,l.y,l.z),r.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=i.count;d<p;d+=3)a.fromBufferAttribute(i,d+0),n.fromBufferAttribute(i,d+1),s.fromBufferAttribute(i,d+2),h.subVectors(s,n),u.subVectors(a,n),h.cross(u),r.setXYZ(d+0,h.x,h.y,h.z),r.setXYZ(d+1,h.x,h.y,h.z),r.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let i=0,r=e.count;i<r;i++)St.fromBufferAttribute(e,i),St.normalize(),e.setXYZ(i,St.x,St.y,St.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,x=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*h;for(let f=0;f<h;f++)d[x++]=c[p++]}return new Yt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let i=new Cc,r=this.index.array,a=this.attributes;for(let o in a){let l=a[o],c=e(l,r);i.setAttribute(o,c)}let n=this.morphAttributes;for(let o in n){let l=[],c=n[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=e(d,r);l.push(p)}i.morphAttributes[o]=l}i.morphTargetsRelative=this.morphTargetsRelative;let s=this.groups;for(let o=0,l=s.length;o<l;o++){let c=s[o];i.addGroup(c.start,c.count,c.materialIndex)}return i}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});let r=this.attributes;for(let l in r){let c=r[l];e.data.attributes[l]=c.toJSON(e.data)}let a={},n=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(a[l]=h,n=!0)}n&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);let s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let i={};this.name=e.name;let r=e.index;r!==null&&this.setIndex(r.clone());let a=e.attributes;for(let c in a){let h=a[c];this.setAttribute(c,h.clone(i))}let n=e.morphAttributes;for(let c in n){let h=[],u=n[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(i));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let s=e.groups;for(let c=0,h=s.length;c<h;c++){let u=s[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rl=new Ct,ar=new Eu,Ya=new go,Cl=new W,qa=new W,Ka=new W,Za=new W,ls=new W,Ja=new W,Pl=new W,$a=new W,ii=class extends Ci{constructor(t=new _r,e=new wc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){let i=t[e[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let n=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[n]=r}}}}getVertexPosition(t,e){let i=this.geometry,r=i.attributes.position,a=i.morphAttributes.position,n=i.morphTargetsRelative;e.fromBufferAttribute(r,t);let s=this.morphTargetInfluences;if(a&&s){Ja.set(0,0,0);for(let o=0,l=a.length;o<l;o++){let c=s[o],h=a[o];c!==0&&(ls.fromBufferAttribute(h,t),n?Ja.addScaledVector(ls,c):Ja.addScaledVector(ls.sub(e),c))}e.add(Ja)}return e}raycast(t,e){let i=this.geometry,r=this.material,a=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ya.copy(i.boundingSphere),Ya.applyMatrix4(a),ar.copy(t.ray).recast(t.near),!(Ya.containsPoint(ar.origin)===!1&&(ar.intersectSphere(Ya,Cl)===null||ar.origin.distanceToSquared(Cl)>(t.far-t.near)**2))&&(Rl.copy(a).invert(),ar.copy(t.ray).applyMatrix4(Rl),!(i.boundingBox!==null&&ar.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ar)))}_computeIntersections(t,e,i){let r,a=this.geometry,n=this.material,s=a.index,o=a.attributes.position,l=a.attributes.uv,c=a.attributes.uv1,h=a.attributes.normal,u=a.groups,d=a.drawRange;if(s!==null)if(Array.isArray(n))for(let p=0,x=u.length;p<x;p++){let v=u[p],m=n[v.materialIndex],f=Math.max(v.start,d.start),w=Math.min(s.count,Math.min(v.start+v.count,d.start+d.count));for(let M=f,b=w;M<b;M+=3){let D=s.getX(M),U=s.getX(M+1),A=s.getX(M+2);r=Qa(this,m,t,i,l,c,h,D,U,A),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=v.materialIndex,e.push(r))}}else{let p=Math.max(0,d.start),x=Math.min(s.count,d.start+d.count);for(let v=p,m=x;v<m;v+=3){let f=s.getX(v),w=s.getX(v+1),M=s.getX(v+2);r=Qa(this,n,t,i,l,c,h,f,w,M),r&&(r.faceIndex=Math.floor(v/3),e.push(r))}}else if(o!==void 0)if(Array.isArray(n))for(let p=0,x=u.length;p<x;p++){let v=u[p],m=n[v.materialIndex],f=Math.max(v.start,d.start),w=Math.min(o.count,Math.min(v.start+v.count,d.start+d.count));for(let M=f,b=w;M<b;M+=3){let D=M,U=M+1,A=M+2;r=Qa(this,m,t,i,l,c,h,D,U,A),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=v.materialIndex,e.push(r))}}else{let p=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let v=p,m=x;v<m;v+=3){let f=v,w=v+1,M=v+2;r=Qa(this,n,t,i,l,c,h,f,w,M),r&&(r.faceIndex=Math.floor(v/3),e.push(r))}}}};function Iu(t,e,i,r,a,n,s,o){let l;if(e.side===Nt?l=r.intersectTriangle(s,n,a,!0,o):l=r.intersectTriangle(a,n,s,e.side===Yi,o),l===null)return null;$a.copy(o),$a.applyMatrix4(t.matrixWorld);let c=i.ray.origin.distanceTo($a);return c<i.near||c>i.far?null:{distance:c,point:$a.clone(),object:t}}function Qa(t,e,i,r,a,n,s,o,l,c){t.getVertexPosition(o,qa),t.getVertexPosition(l,Ka),t.getVertexPosition(c,Za);let h=Iu(t,e,i,r,qa,Ka,Za,Pl);if(h){let u=new W;fa.getBarycoord(Pl,qa,Ka,Za,u),a&&(h.uv=fa.getInterpolatedAttribute(a,o,l,c,u,new st)),n&&(h.uv1=fa.getInterpolatedAttribute(n,o,l,c,u,new st)),s&&(h.normal=fa.getInterpolatedAttribute(s,o,l,c,u,new W),h.normal.dot(r.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new W,materialIndex:0};fa.getNormal(qa,Ka,Za,d.normal),h.face=d,h.barycoord=u}return h}var vo=class Pc extends _r{constructor(e=1,i=1,r=1,a=1,n=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:r,widthSegments:a,heightSegments:n,depthSegments:s};let o=this;a=Math.floor(a),n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=0,p=0;x("z","y","x",-1,-1,r,i,e,s,n,0),x("z","y","x",1,-1,r,i,-e,s,n,1),x("x","z","y",1,1,e,r,i,a,s,2),x("x","z","y",1,-1,e,r,-i,a,s,3),x("x","y","z",1,-1,e,i,r,a,n,4),x("x","y","z",-1,-1,e,i,-r,a,n,5),this.setIndex(l),this.setAttribute("position",new pr(c,3)),this.setAttribute("normal",new pr(h,3)),this.setAttribute("uv",new pr(u,2));function x(v,m,f,w,M,b,D,U,A,B,E){let S=b/A,P=D/B,Y=b/2,X=D/2,G=U/2,y=A+1,R=B+1,z=0,F=0,Z=new W;for(let J=0;J<R;J++){let Te=J*P-X;for(let Ue=0;Ue<y;Ue++){let Be=Ue*S-Y;Z[v]=Be*w,Z[m]=Te*M,Z[f]=G,c.push(Z.x,Z.y,Z.z),Z[v]=0,Z[m]=0,Z[f]=U>0?1:-1,h.push(Z.x,Z.y,Z.z),u.push(Ue/A),u.push(1-J/B),z+=1}}for(let J=0;J<B;J++)for(let Te=0;Te<A;Te++){let Ue=d+Te+y*J,Be=d+Te+y*(J+1),ye=d+(Te+1)+y*(J+1),j=d+(Te+1)+y*J;l.push(Ue,Be,j),l.push(Be,ye,j),F+=6}o.addGroup(p,F,E),p+=F,d+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Pc(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Jr(t){let e={};for(let i in t){e[i]={};for(let r in t[i]){let a=t[i][r];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][r]=null):e[i][r]=a.clone():Array.isArray(a)?e[i][r]=a.slice():e[i][r]=a}}return e}function Ut(t){let e={};for(let i=0;i<t.length;i++){let r=Jr(t[i]);for(let a in r)e[a]=r[a]}return e}function Du(t){let e=[];for(let i=0;i<t.length;i++)e.push(t[i].clone());return e}function Uc(t){let e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:qe.workingColorSpace}var Nu={clone:Jr,merge:Ut},Ou=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fi=class extends xn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ou,this.fragmentShader=Fu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Jr(t.uniforms),this.uniformsGroups=Du(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Lc=class extends Ci{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ct,this.projectionMatrix=new Ct,this.projectionMatrixInverse=new Ct,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Gi=new W,Ul=new st,Ll=new st,ei=class extends Lc{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=no*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Hn*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return no*2*Math.atan(Math.tan(Hn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z)}getViewSize(t,e){return this.getViewBounds(t,Ul,Ll),e.subVectors(Ll,Ul)}setViewOffset(t,e,i,r,a,n){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Hn*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,a=-.5*r,n=this.view;if(this.view!==null&&this.view.enabled){let o=n.fullWidth,l=n.fullHeight;a+=n.offsetX*r/o,e-=n.offsetY*i/l,r*=n.width/o,i*=n.height/l}let s=this.filmOffset;s!==0&&(a+=t*s/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+r,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Br=-90,zr=1,ku=class extends Ci{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ei(Br,zr,t,e);r.layers=this.layers,this.add(r);let a=new ei(Br,zr,t,e);a.layers=this.layers,this.add(a);let n=new ei(Br,zr,t,e);n.layers=this.layers,this.add(n);let s=new ei(Br,zr,t,e);s.layers=this.layers,this.add(s);let o=new ei(Br,zr,t,e);o.layers=this.layers,this.add(o);let l=new ei(Br,zr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,r,a,n,s,o]=e;for(let l of e)this.remove(l);if(t===di)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),n.up.set(0,0,1),n.lookAt(0,-1,0),s.up.set(0,1,0),s.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===gn)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),n.up.set(0,0,-1),n.lookAt(0,-1,0),s.up.set(0,-1,0),s.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[a,n,s,o,l,c]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,r),t.render(e,a),t.setRenderTarget(i,1,r),t.render(e,n),t.setRenderTarget(i,2,r),t.render(e,s),t.setRenderTarget(i,3,r),t.render(e,o),t.setRenderTarget(i,4,r),t.render(e,l),i.texture.generateMipmaps=x,t.setRenderTarget(i,5,r),t.render(e,c),t.setRenderTarget(h,u,d),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Ic=class extends ai{constructor(t=[],e=qr,i,r,a,n,s,o,l,c){super(t,e,i,r,a,n,s,o,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Bu=class extends gr{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new Ic(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new vo(5,5,5),a=new fi({name:"CubemapFromEquirect",uniforms:Jr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Nt,blending:Xi});a.uniforms.tEquirect.value=e;let n=new ii(r,a),s=e.minFilter;return e.minFilter===fr&&(e.minFilter=zt),new ku(1,10,this).update(t,n),e.minFilter=s,n.geometry.dispose(),n.material.dispose(),this}clear(t,e=!0,i=!0,r=!0){let a=t.getRenderTarget();for(let n=0;n<6;n++)t.setRenderTarget(this,n),t.clear(e,i,r);t.setRenderTarget(a)}},en=class extends Ci{constructor(){super(),this.isGroup=!0,this.type="Group"}},zu={type:"move"},cs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new en,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new en,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new en,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,a=null,n=null,s=this._targetRay,o=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){n=!0;for(let x of t.hand.values()){let v=e.getJointPose(x,i),m=this._getHandJoint(l,x);v!==null&&(m.matrix.fromArray(v.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=v.radius),m.visible=v!==null}let c=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=c.position.distanceTo(h.position),d=.02,p=.005;l.inputState.pinching&&u>d+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=d-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else o!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,i),a!==null&&(o.matrix.fromArray(a.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,a.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(a.linearVelocity)):o.hasLinearVelocity=!1,a.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(a.angularVelocity)):o.hasAngularVelocity=!1));s!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&a!==null&&(r=a),r!==null&&(s.matrix.fromArray(r.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,r.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(r.linearVelocity)):s.hasLinearVelocity=!1,r.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(r.angularVelocity)):s.hasAngularVelocity=!1,this.dispatchEvent(zu)))}return s!==null&&(s.visible=r!==null),o!==null&&(o.visible=a!==null),l!==null&&(l.visible=n!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new en;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Dc=class extends Ci{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vr,this.environmentIntensity=1,this.environmentRotation=new vr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},hs=new W,Hu=new W,Vu=new ke,lr=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let r=hs.subVectors(i,e).cross(Hu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(hs),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return a<0||a>1?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Vu.getNormalMatrix(t),r=this.coplanarPoint(hs).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},nr=new go,Gu=new st(.5,.5),tn=new W,Nc=class{constructor(t=new lr,e=new lr,i=new lr,r=new lr,a=new lr,n=new lr){this.planes=[t,e,i,r,a,n]}set(t,e,i,r,a,n){let s=this.planes;return s[0].copy(t),s[1].copy(e),s[2].copy(i),s[3].copy(r),s[4].copy(a),s[5].copy(n),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=di,i=!1){let r=this.planes,a=t.elements,n=a[0],s=a[1],o=a[2],l=a[3],c=a[4],h=a[5],u=a[6],d=a[7],p=a[8],x=a[9],v=a[10],m=a[11],f=a[12],w=a[13],M=a[14],b=a[15];if(r[0].setComponents(l-n,d-c,m-p,b-f).normalize(),r[1].setComponents(l+n,d+c,m+p,b+f).normalize(),r[2].setComponents(l+s,d+h,m+x,b+w).normalize(),r[3].setComponents(l-s,d-h,m-x,b-w).normalize(),i)r[4].setComponents(o,u,v,M).normalize(),r[5].setComponents(l-o,d-u,m-v,b-M).normalize();else if(r[4].setComponents(l-o,d-u,m-v,b-M).normalize(),e===di)r[5].setComponents(l+o,d+u,m+v,b+M).normalize();else if(e===gn)r[5].setComponents(o,u,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),nr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),nr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(nr)}intersectsSprite(t){nr.center.set(0,0,0);let e=Gu.distanceTo(t.center);return nr.radius=.7071067811865476+e,nr.applyMatrix4(t.matrixWorld),this.intersectsSphere(nr)}intersectsSphere(t){let e=this.planes,i=t.center,r=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let r=e[i];if(tn.x=r.normal.x>0?t.max.x:t.min.x,tn.y=r.normal.y>0?t.max.y:t.min.y,tn.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(tn)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Oc=class extends ai{constructor(t,e,i,r,a,n,s,o,l){super(t,e,i,r,a,n,s,o,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Fc=class extends ai{constructor(t,e,i=mr,r,a,n,s=ri,o=ri,l,c=_a,h=1){if(c!==_a&&c!==xa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:h};super(u,r,a,n,s,o,c,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new mo(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},kc=class extends ai{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Bc=class zc extends _r{constructor(e=1,i=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:r,heightSegments:a};let n=e/2,s=i/2,o=Math.floor(r),l=Math.floor(a),c=o+1,h=l+1,u=e/o,d=i/l,p=[],x=[],v=[],m=[];for(let f=0;f<h;f++){let w=f*d-s;for(let M=0;M<c;M++){let b=M*u-n;x.push(b,-w,0),v.push(0,0,1),m.push(M/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let w=0;w<o;w++){let M=w+c*f,b=w+c*(f+1),D=w+1+c*(f+1),U=w+1+c*f;p.push(M,b,U),p.push(b,D,U)}this.setIndex(p),this.setAttribute("position",new pr(x,3)),this.setAttribute("normal",new pr(v,3)),this.setAttribute("uv",new pr(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zc(e.width,e.height,e.widthSegments,e.heightSegments)}},Wu=class extends xn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=iu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Xu=class extends xn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function rn(t,e){return!t||t.constructor===e?t:typeof e.BYTES_PER_ELEMENT=="number"?new e(t):Array.prototype.slice.call(t)}function ju(t){return ArrayBuffer.isView(t)&&!(t instanceof DataView)}var yn=class{constructor(t,e,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,r=e[i],a=e[i-1];i:{e:{let n;t:{r:if(!(t<r)){for(let s=i+2;;){if(r===void 0){if(t<a)break r;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===s)break;if(a=r,r=e[++i],t<r)break e}n=e.length;break t}if(!(t>=a)){let s=e[1];t<s&&(i=2,a=s);for(let o=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(r=a,a=e[--i-1],t>=a)break e}n=i,i=0;break t}break i}for(;i<n;){let s=i+n>>>1;t<e[s]?n=s:i=s+1}if(r=e[i],a=e[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,r)}return this.interpolate_(i,a,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,r=this.valueSize,a=t*r;for(let n=0;n!==r;++n)e[n]=i[a+n];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Yu=class extends yn{constructor(t,e,i,r){super(t,e,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hl,endingEnd:hl}}intervalChanged_(t,e,i){let r=this.parameterPositions,a=t-2,n=t+1,s=r[a],o=r[n];if(s===void 0)switch(this.getSettings_().endingStart){case ul:a=t,s=2*e-i;break;case dl:a=r.length-2,s=e+r[a]-r[a+1];break;default:a=t,s=i}if(o===void 0)switch(this.getSettings_().endingEnd){case ul:n=t,o=2*i-e;break;case dl:n=1,o=i+r[1]-r[0];break;default:n=t-1,o=e}let l=(i-e)*.5,c=this.valueSize;this._weightPrev=l/(e-s),this._weightNext=l/(o-i),this._offsetPrev=a*c,this._offsetNext=n*c}interpolate_(t,e,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=t*s,l=o-s,c=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,p=(i-e)/(r-e),x=p*p,v=x*p,m=-u*v+2*u*x-u*p,f=(1+u)*v+(-1.5-2*u)*x+(-.5+u)*p+1,w=(-1-d)*v+(1.5+d)*x+.5*p,M=d*v-d*x;for(let b=0;b!==s;++b)a[b]=m*n[c+b]+f*n[l+b]+w*n[o+b]+M*n[h+b];return a}},qu=class extends yn{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=t*s,l=o-s,c=(i-e)/(r-e),h=1-c;for(let u=0;u!==s;++u)a[u]=n[l+u]*h+n[o+u]*c;return a}},Ku=class extends yn{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},pi=class{constructor(t,e,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=rn(e,this.TimeBufferType),this.values=rn(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:rn(t.times,Array),values:rn(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Ku(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new qu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Yu(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case pn:e=this.InterpolantFactoryMethodDiscrete;break;case ao:e=this.InterpolantFactoryMethodLinear;break;case zn:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pn;case this.InterpolantFactoryMethodLinear:return ao;case this.InterpolantFactoryMethodSmooth:return zn}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]*=t}return this}trim(t,e){let i=this.times,r=i.length,a=0,n=r-1;for(;a!==r&&i[a]<t;)++a;for(;n!==-1&&i[n]>e;)--n;if(++n,a!==0||n!==r){a>=n&&(n=Math.max(n,1),a=n-1);let s=this.getValueSize();this.times=i.slice(a,n),this.values=this.values.slice(a*s,n*s)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let n=null;for(let s=0;s!==a;s++){let o=i[s];if(typeof o=="number"&&isNaN(o)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,s,o),t=!1;break}if(n!==null&&n>o){console.error("THREE.KeyframeTrack: Out of order keys.",this,s,o,n),t=!1;break}n=o}if(r!==void 0&&ju(r))for(let s=0,o=r.length;s!==o;++s){let l=r[s];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,s,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===zn,a=t.length-1,n=1;for(let s=1;s<a;++s){let o=!1,l=t[s],c=t[s+1];if(l!==c&&(s!==1||l!==t[0]))if(r)o=!0;else{let h=s*i,u=h-i,d=h+i;for(let p=0;p!==i;++p){let x=e[h+p];if(x!==e[u+p]||x!==e[d+p]){o=!0;break}}}if(o){if(s!==n){t[n]=t[s];let h=s*i,u=n*i;for(let d=0;d!==i;++d)e[u+d]=e[h+d]}++n}}if(a>0){t[n]=t[a];for(let s=a*i,o=n*i,l=0;l!==i;++l)e[o+l]=e[s+l];++n}return n!==t.length?(this.times=t.slice(0,n),this.values=e.slice(0,n*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,r=new i(this.name,t,e);return r.createInterpolant=this.createInterpolant,r}};pi.prototype.ValueTypeName="";pi.prototype.TimeBufferType=Float32Array;pi.prototype.ValueBufferType=Float32Array;pi.prototype.DefaultInterpolation=ao;var Ta=class extends pi{constructor(t,e,i){super(t,e,i)}};Ta.prototype.ValueTypeName="bool";Ta.prototype.ValueBufferType=Array;Ta.prototype.DefaultInterpolation=pn;Ta.prototype.InterpolantFactoryMethodLinear=void 0;Ta.prototype.InterpolantFactoryMethodSmooth=void 0;var Zu=class extends pi{constructor(t,e,i,r){super(t,e,i,r)}};Zu.prototype.ValueTypeName="color";var Ju=class extends pi{constructor(t,e,i,r){super(t,e,i,r)}};Ju.prototype.ValueTypeName="number";var $u=class extends yn{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let a=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=(i-e)/(r-e),l=t*s;for(let c=l+s;l!==c;l+=4)Qr.slerpFlat(a,0,n,l-s,n,l,o);return a}},Hc=class extends pi{constructor(t,e,i,r){super(t,e,i,r)}InterpolantFactoryMethodLinear(t){return new $u(this.times,this.values,this.getValueSize(),t)}};Hc.prototype.ValueTypeName="quaternion";Hc.prototype.InterpolantFactoryMethodSmooth=void 0;var ba=class extends pi{constructor(t,e,i){super(t,e,i)}};ba.prototype.ValueTypeName="string";ba.prototype.ValueBufferType=Array;ba.prototype.DefaultInterpolation=pn;ba.prototype.InterpolantFactoryMethodLinear=void 0;ba.prototype.InterpolantFactoryMethodSmooth=void 0;var Qu=class extends pi{constructor(t,e,i,r){super(t,e,i,r)}};Qu.prototype.ValueTypeName="vector";var ed=class{constructor(t,e,i){let r=this,a=!1,n=0,s=0,o,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.abortController=new AbortController,this.itemStart=function(c){s++,a===!1&&r.onStart!==void 0&&r.onStart(c,n,s),a=!0},this.itemEnd=function(c){n++,r.onProgress!==void 0&&r.onProgress(c,n,s),n===s&&(a=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(c){r.onError!==void 0&&r.onError(c)},this.resolveURL=function(c){return o?o(c):c},this.setURLModifier=function(c){return o=c,this},this.addHandler=function(c,h){return l.push(c,h),this},this.removeHandler=function(c){let h=l.indexOf(c);return h!==-1&&l.splice(h,2),this},this.getHandler=function(c){for(let h=0,u=l.length;h<u;h+=2){let d=l[h],p=l[h+1];if(d.global&&(d.lastIndex=0),d.test(c))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},td=new ed,id=class{constructor(t){this.manager=t!==void 0?t:td,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(r,a){i.load(t,r,e,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};id.DEFAULT_MATERIAL_NAME="__DEFAULT";var _o=class extends Lc{constructor(t=-1,e=1,i=1,r=-1,a=.1,n=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=a,this.far=n,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,a,n){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=a,this.view.height=n,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,a=i-t,n=i+t,s=r+e,o=r-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,n=a+l*this.view.width,s-=c*this.view.offsetY,o=s-c*this.view.height}this.projectionMatrix.makeOrthographic(a,n,s,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},rd=class extends ei{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}},xo="\\[\\]\\.:\\/",ad=new RegExp("["+xo+"]","g"),yo="[^"+xo+"]",nd="[^"+xo.replace("\\.","")+"]",sd=/((?:WC+[\/:])*)/.source.replace("WC",yo),od=/(WCOD+)?/.source.replace("WCOD",nd),ld=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yo),cd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yo),hd=new RegExp("^"+sd+od+ld+cd+"$"),ud=["material","materials","bones","map"],dd=class{constructor(t,e,i){let r=i||ft.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,a=i.length;r!==a;++r)i[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ft=class Gr{constructor(e,i,r){this.path=i,this.parsedPath=r||Gr.parseTrackName(i),this.node=Gr.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,i,r){return e&&e.isAnimationObjectGroup?new Gr.Composite(e,i,r):new Gr(e,i,r)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ad,"")}static parseTrackName(e){let i=hd.exec(e);if(i===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let r={nodeName:i[2],objectName:i[3],objectIndex:i[4],propertyName:i[5],propertyIndex:i[6]},a=r.nodeName&&r.nodeName.lastIndexOf(".");if(a!==void 0&&a!==-1){let n=r.nodeName.substring(a+1);ud.indexOf(n)!==-1&&(r.nodeName=r.nodeName.substring(0,a),r.objectName=n)}if(r.propertyName===null||r.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return r}static findNode(e,i){if(i===void 0||i===""||i==="."||i===-1||i===e.name||i===e.uuid)return e;if(e.skeleton){let r=e.skeleton.getBoneByName(i);if(r!==void 0)return r}if(e.children){let r=function(n){for(let s=0;s<n.length;s++){let o=n[s];if(o.name===i||o.uuid===i)return o;let l=r(o.children);if(l)return l}return null},a=r(e.children);if(a)return a}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,i){e[i]=this.targetObject[this.propertyName]}_getValue_array(e,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)e[i++]=r[a]}_getValue_arrayElement(e,i){e[i]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,i){this.resolvedProperty.toArray(e,i)}_setValue_direct(e,i){this.targetObject[this.propertyName]=e[i]}_setValue_direct_setNeedsUpdate(e,i){this.targetObject[this.propertyName]=e[i],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,i){this.targetObject[this.propertyName]=e[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=e[i++]}_setValue_array_setNeedsUpdate(e,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=e[i++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,i){let r=this.resolvedProperty;for(let a=0,n=r.length;a!==n;++a)r[a]=e[i++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,i){this.resolvedProperty[this.propertyIndex]=e[i]}_setValue_arrayElement_setNeedsUpdate(e,i){this.resolvedProperty[this.propertyIndex]=e[i],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,i){this.resolvedProperty[this.propertyIndex]=e[i],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,i){this.resolvedProperty.fromArray(e,i)}_setValue_fromArray_setNeedsUpdate(e,i){this.resolvedProperty.fromArray(e,i),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,i){this.resolvedProperty.fromArray(e,i),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,i){this.bind(),this.getValue(e,i)}_setValue_unbound(e,i){this.bind(),this.setValue(e,i)}bind(){let e=this.node,i=this.parsedPath,r=i.objectName,a=i.propertyName,n=i.propertyIndex;if(e||(e=Gr.findNode(this.rootNode,i.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(r){let c=i.objectIndex;switch(r){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[r]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[r]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let s=e[a];if(s===void 0){let c=i.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+a+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(n!==void 0){if(a==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[n]!==void 0&&(n=e.morphTargetDictionary[n])}l=this.BindingType.ArrayElement,this.resolvedProperty=s,this.propertyIndex=n}else s.fromArray!==void 0&&s.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=s):Array.isArray(s)?(l=this.BindingType.EntireArray,this.resolvedProperty=s):this.propertyName=a;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ft.Composite=dd;ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ft.prototype.GetterByBindingType=[ft.prototype._getValue_direct,ft.prototype._getValue_array,ft.prototype._getValue_arrayElement,ft.prototype._getValue_toArray];ft.prototype.SetterByBindingTypeAndVersioning=[[ft.prototype._setValue_direct,ft.prototype._setValue_direct_setNeedsUpdate,ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_array,ft.prototype._setValue_array_setNeedsUpdate,ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_arrayElement,ft.prototype._setValue_arrayElement_setNeedsUpdate,ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ft.prototype._setValue_fromArray,ft.prototype._setValue_fromArray_setNeedsUpdate,ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var v0=new Float32Array(1);function Il(t,e,i,r){let a=fd(r);switch(i){case uc:return t*e;case fc:return t*e/a.components*a.byteLength;case uo:return t*e/a.components*a.byteLength;case pc:return t*e*2/a.components*a.byteLength;case fo:return t*e*2/a.components*a.byteLength;case dc:return t*e*3/a.components*a.byteLength;case ti:return t*e*4/a.components*a.byteLength;case po:return t*e*4/a.components*a.byteLength;case on:case ln:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case cn:case hn:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Us:case Is:return Math.max(t,16)*Math.max(e,8)/4;case Ps:case Ls:return Math.max(t,8)*Math.max(e,8)/2;case Ds:case Ns:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Os:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Fs:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case ks:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Bs:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case zs:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Hs:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Vs:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Gs:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Ws:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Xs:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case js:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Ys:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case qs:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Ks:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Zs:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Js:case $s:case Qs:return Math.ceil(t/4)*Math.ceil(e/4)*16;case eo:case to:return Math.ceil(t/4)*Math.ceil(e/4)*8;case io:case ro:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function fd(t){switch(t){case Ri:case oc:return{byteLength:1,components:1};case ga:case lc:case Ma:return{byteLength:2,components:1};case co:case ho:return{byteLength:2,components:4};case mr:case lo:case wi:return{byteLength:4,components:1};case cc:case hc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Vc(){let t=null,e=!1,i=null,r=null;function a(n,s){i(n,s),r=t.requestAnimationFrame(a)}return{start:function(){e!==!0&&i!==null&&(r=t.requestAnimationFrame(a),e=!0)},stop:function(){t.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(n){i=n},setContext:function(n){t=n}}}function pd(t){let e=new WeakMap;function i(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=t.createBuffer();t.bindBuffer(l,d),t.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=t.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=t.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=t.HALF_FLOAT:p=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=t.SHORT;else if(c instanceof Uint32Array)p=t.UNSIGNED_INT;else if(c instanceof Int32Array)p=t.INT;else if(c instanceof Int8Array)p=t.BYTE;else if(c instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function r(o,l,c){let h=l.array,u=l.updateRanges;if(t.bindBuffer(c,o),u.length===0)t.bufferSubData(c,0,h);else{u.sort((p,x)=>p.start-x.start);let d=0;for(let p=1;p<u.length;p++){let x=u[d],v=u[p];v.start<=x.start+x.count+1?x.count=Math.max(x.count,v.start+v.count-x.start):(++d,u[d]=v)}u.length=d+1;for(let p=0,x=u.length;p<x;p++){let v=u[p];t.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function a(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function n(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=e.get(o);l&&(t.deleteBuffer(l.buffer),e.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=e.get(o);if(c===void 0)e.set(o,i(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(c.buffer,o,l),c.version=o.version}}return{get:a,remove:n,update:s}}var md=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gd=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,vd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_d=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Md=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Sd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ed=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Td=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ad=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Rd=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Cd=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Pd=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Ud=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ld=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Id=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Nd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Od=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Fd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,kd=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Bd=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,zd=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Hd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xd="gl_FragColor = linearToOutputTexel( gl_FragColor );",jd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,qd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Kd=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Zd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jd=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,$d=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ef=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,af=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sf=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,of=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,lf=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,cf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hf=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,uf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,df=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ff=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,pf=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,mf=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,gf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,vf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_f=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ef=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,bf=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Af=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Rf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Cf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Pf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Uf=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Lf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,If=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Df=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Nf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Of=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ff=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,kf=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Bf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Hf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wf=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Xf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,jf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,qf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Kf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Zf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jf=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,$f=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Qf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,ep=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,tp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ip=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,rp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ap=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,np=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,op=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lp=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,cp=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,hp=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,up=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,dp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,pp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,mp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gp=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_p=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Sp=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Ep=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Tp=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,bp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ap=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Rp=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Cp=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Pp=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Up=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Lp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ip=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Dp=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Np=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Op=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Fp=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,kp=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bp=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,zp=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Hp=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Vp=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gp=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Wp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Xp=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,jp=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Yp=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,qp=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Oe={alphahash_fragment:md,alphahash_pars_fragment:gd,alphamap_fragment:vd,alphamap_pars_fragment:_d,alphatest_fragment:xd,alphatest_pars_fragment:yd,aomap_fragment:Md,aomap_pars_fragment:Sd,batching_pars_vertex:Ed,batching_vertex:Td,begin_vertex:bd,beginnormal_vertex:wd,bsdfs:Ad,iridescence_fragment:Rd,bumpmap_pars_fragment:Cd,clipping_planes_fragment:Pd,clipping_planes_pars_fragment:Ud,clipping_planes_pars_vertex:Ld,clipping_planes_vertex:Id,color_fragment:Dd,color_pars_fragment:Nd,color_pars_vertex:Od,color_vertex:Fd,common:kd,cube_uv_reflection_fragment:Bd,defaultnormal_vertex:zd,displacementmap_pars_vertex:Hd,displacementmap_vertex:Vd,emissivemap_fragment:Gd,emissivemap_pars_fragment:Wd,colorspace_fragment:Xd,colorspace_pars_fragment:jd,envmap_fragment:Yd,envmap_common_pars_fragment:qd,envmap_pars_fragment:Kd,envmap_pars_vertex:Zd,envmap_physical_pars_fragment:lf,envmap_vertex:Jd,fog_vertex:$d,fog_pars_vertex:Qd,fog_fragment:ef,fog_pars_fragment:tf,gradientmap_pars_fragment:rf,lightmap_pars_fragment:af,lights_lambert_fragment:nf,lights_lambert_pars_fragment:sf,lights_pars_begin:of,lights_toon_fragment:cf,lights_toon_pars_fragment:hf,lights_phong_fragment:uf,lights_phong_pars_fragment:df,lights_physical_fragment:ff,lights_physical_pars_fragment:pf,lights_fragment_begin:mf,lights_fragment_maps:gf,lights_fragment_end:vf,logdepthbuf_fragment:_f,logdepthbuf_pars_fragment:xf,logdepthbuf_pars_vertex:yf,logdepthbuf_vertex:Mf,map_fragment:Sf,map_pars_fragment:Ef,map_particle_fragment:Tf,map_particle_pars_fragment:bf,metalnessmap_fragment:wf,metalnessmap_pars_fragment:Af,morphinstance_vertex:Rf,morphcolor_vertex:Cf,morphnormal_vertex:Pf,morphtarget_pars_vertex:Uf,morphtarget_vertex:Lf,normal_fragment_begin:If,normal_fragment_maps:Df,normal_pars_fragment:Nf,normal_pars_vertex:Of,normal_vertex:Ff,normalmap_pars_fragment:kf,clearcoat_normal_fragment_begin:Bf,clearcoat_normal_fragment_maps:zf,clearcoat_pars_fragment:Hf,iridescence_pars_fragment:Vf,opaque_fragment:Gf,packing:Wf,premultiplied_alpha_fragment:Xf,project_vertex:jf,dithering_fragment:Yf,dithering_pars_fragment:qf,roughnessmap_fragment:Kf,roughnessmap_pars_fragment:Zf,shadowmap_pars_fragment:Jf,shadowmap_pars_vertex:$f,shadowmap_vertex:Qf,shadowmask_pars_fragment:ep,skinbase_vertex:tp,skinning_pars_vertex:ip,skinning_vertex:rp,skinnormal_vertex:ap,specularmap_fragment:np,specularmap_pars_fragment:sp,tonemapping_fragment:op,tonemapping_pars_fragment:lp,transmission_fragment:cp,transmission_pars_fragment:hp,uv_pars_fragment:up,uv_pars_vertex:dp,uv_vertex:fp,worldpos_vertex:pp,background_vert:mp,background_frag:gp,backgroundCube_vert:vp,backgroundCube_frag:_p,cube_vert:xp,cube_frag:yp,depth_vert:Mp,depth_frag:Sp,distanceRGBA_vert:Ep,distanceRGBA_frag:Tp,equirect_vert:bp,equirect_frag:wp,linedashed_vert:Ap,linedashed_frag:Rp,meshbasic_vert:Cp,meshbasic_frag:Pp,meshlambert_vert:Up,meshlambert_frag:Lp,meshmatcap_vert:Ip,meshmatcap_frag:Dp,meshnormal_vert:Np,meshnormal_frag:Op,meshphong_vert:Fp,meshphong_frag:kp,meshphysical_vert:Bp,meshphysical_frag:zp,meshtoon_vert:Hp,meshtoon_frag:Vp,points_vert:Gp,points_frag:Wp,shadow_vert:Xp,shadow_frag:jp,sprite_vert:Yp,sprite_frag:qp},ce={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},envMapRotation:{value:new ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},ui={basic:{uniforms:Ut([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:Oe.meshbasic_vert,fragmentShader:Oe.meshbasic_frag},lambert:{uniforms:Ut([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new it(0)}}]),vertexShader:Oe.meshlambert_vert,fragmentShader:Oe.meshlambert_frag},phong:{uniforms:Ut([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30}}]),vertexShader:Oe.meshphong_vert,fragmentShader:Oe.meshphong_frag},standard:{uniforms:Ut([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag},toon:{uniforms:Ut([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new it(0)}}]),vertexShader:Oe.meshtoon_vert,fragmentShader:Oe.meshtoon_frag},matcap:{uniforms:Ut([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:Oe.meshmatcap_vert,fragmentShader:Oe.meshmatcap_frag},points:{uniforms:Ut([ce.points,ce.fog]),vertexShader:Oe.points_vert,fragmentShader:Oe.points_frag},dashed:{uniforms:Ut([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Oe.linedashed_vert,fragmentShader:Oe.linedashed_frag},depth:{uniforms:Ut([ce.common,ce.displacementmap]),vertexShader:Oe.depth_vert,fragmentShader:Oe.depth_frag},normal:{uniforms:Ut([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:Oe.meshnormal_vert,fragmentShader:Oe.meshnormal_frag},sprite:{uniforms:Ut([ce.sprite,ce.fog]),vertexShader:Oe.sprite_vert,fragmentShader:Oe.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Oe.background_vert,fragmentShader:Oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ke}},vertexShader:Oe.backgroundCube_vert,fragmentShader:Oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Oe.cube_vert,fragmentShader:Oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Oe.equirect_vert,fragmentShader:Oe.equirect_frag},distanceRGBA:{uniforms:Ut([ce.common,ce.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Oe.distanceRGBA_vert,fragmentShader:Oe.distanceRGBA_frag},shadow:{uniforms:Ut([ce.lights,ce.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:Oe.shadow_vert,fragmentShader:Oe.shadow_frag}};ui.physical={uniforms:Ut([ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag};var an={r:0,b:0,g:0},sr=new vr,Kp=new Ct;function Zp(t,e,i,r,a,n,s){let o=new it(0),l=n===!0?0:1,c,h,u=null,d=0,p=null;function x(M){let b=M.isScene===!0?M.background:null;return b&&b.isTexture&&(b=(M.backgroundBlurriness>0?i:e).get(b)),b}function v(M){let b=!1,D=x(M);D===null?f(o,l):D&&D.isColor&&(f(D,1),b=!0);let U=t.xr.getEnvironmentBlendMode();U==="additive"?r.buffers.color.setClear(0,0,0,1,s):U==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,s),(t.autoClear||b)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function m(M,b){let D=x(b);D&&(D.isCubeTexture||D.mapping===_n)?(h===void 0&&(h=new ii(new vo(1,1,1),new fi({name:"BackgroundCubeMaterial",uniforms:Jr(ui.backgroundCube.uniforms),vertexShader:ui.backgroundCube.vertexShader,fragmentShader:ui.backgroundCube.fragmentShader,side:Nt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(U,A,B){this.matrixWorld.copyPosition(B.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(h)),sr.copy(b.backgroundRotation),sr.x*=-1,sr.y*=-1,sr.z*=-1,D.isCubeTexture&&D.isRenderTargetTexture===!1&&(sr.y*=-1,sr.z*=-1),h.material.uniforms.envMap.value=D,h.material.uniforms.flipEnvMap.value=D.isCubeTexture&&D.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Kp.makeRotationFromEuler(sr)),h.material.toneMapped=qe.getTransfer(D.colorSpace)!==tt,(u!==D||d!==D.version||p!==t.toneMapping)&&(h.material.needsUpdate=!0,u=D,d=D.version,p=t.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):D&&D.isTexture&&(c===void 0&&(c=new ii(new Bc(2,2),new fi({name:"BackgroundMaterial",uniforms:Jr(ui.background.uniforms),vertexShader:ui.background.vertexShader,fragmentShader:ui.background.fragmentShader,side:Yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(c)),c.material.uniforms.t2D.value=D,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=qe.getTransfer(D.colorSpace)!==tt,D.matrixAutoUpdate===!0&&D.updateMatrix(),c.material.uniforms.uvTransform.value.copy(D.matrix),(u!==D||d!==D.version||p!==t.toneMapping)&&(c.material.needsUpdate=!0,u=D,d=D.version,p=t.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function f(M,b){M.getRGB(an,Uc(t)),r.buffers.color.setClear(an.r,an.g,an.b,b,s)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,b=1){o.set(M),l=b,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,f(o,l)},render:v,addToRenderList:m,dispose:w}}function Jp(t,e){let i=t.getParameter(t.MAX_VERTEX_ATTRIBS),r={},a=d(null),n=a,s=!1;function o(S,P,Y,X,G){let y=!1,R=u(X,Y,P);n!==R&&(n=R,c(n.object)),y=p(S,X,Y,G),y&&x(S,X,Y,G),G!==null&&e.update(G,t.ELEMENT_ARRAY_BUFFER),(y||s)&&(s=!1,b(S,P,Y,X),G!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function l(){return t.createVertexArray()}function c(S){return t.bindVertexArray(S)}function h(S){return t.deleteVertexArray(S)}function u(S,P,Y){let X=Y.wireframe===!0,G=r[S.id];G===void 0&&(G={},r[S.id]=G);let y=G[P.id];y===void 0&&(y={},G[P.id]=y);let R=y[X];return R===void 0&&(R=d(l()),y[X]=R),R}function d(S){let P=[],Y=[],X=[];for(let G=0;G<i;G++)P[G]=0,Y[G]=0,X[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:Y,attributeDivisors:X,object:S,attributes:{},index:null}}function p(S,P,Y,X){let G=n.attributes,y=P.attributes,R=0,z=Y.getAttributes();for(let F in z)if(z[F].location>=0){let Z=G[F],J=y[F];if(J===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(J=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(J=S.instanceColor)),Z===void 0||Z.attribute!==J||J&&Z.data!==J.data)return!0;R++}return n.attributesNum!==R||n.index!==X}function x(S,P,Y,X){let G={},y=P.attributes,R=0,z=Y.getAttributes();for(let F in z)if(z[F].location>=0){let Z=y[F];Z===void 0&&(F==="instanceMatrix"&&S.instanceMatrix&&(Z=S.instanceMatrix),F==="instanceColor"&&S.instanceColor&&(Z=S.instanceColor));let J={};J.attribute=Z,Z&&Z.data&&(J.data=Z.data),G[F]=J,R++}n.attributes=G,n.attributesNum=R,n.index=X}function v(){let S=n.newAttributes;for(let P=0,Y=S.length;P<Y;P++)S[P]=0}function m(S){f(S,0)}function f(S,P){let Y=n.newAttributes,X=n.enabledAttributes,G=n.attributeDivisors;Y[S]=1,X[S]===0&&(t.enableVertexAttribArray(S),X[S]=1),G[S]!==P&&(t.vertexAttribDivisor(S,P),G[S]=P)}function w(){let S=n.newAttributes,P=n.enabledAttributes;for(let Y=0,X=P.length;Y<X;Y++)P[Y]!==S[Y]&&(t.disableVertexAttribArray(Y),P[Y]=0)}function M(S,P,Y,X,G,y,R){R===!0?t.vertexAttribIPointer(S,P,Y,G,y):t.vertexAttribPointer(S,P,Y,X,G,y)}function b(S,P,Y,X){v();let G=X.attributes,y=Y.getAttributes(),R=P.defaultAttributeValues;for(let z in y){let F=y[z];if(F.location>=0){let Z=G[z];if(Z===void 0&&(z==="instanceMatrix"&&S.instanceMatrix&&(Z=S.instanceMatrix),z==="instanceColor"&&S.instanceColor&&(Z=S.instanceColor)),Z!==void 0){let J=Z.normalized,Te=Z.itemSize,Ue=e.get(Z);if(Ue===void 0)continue;let Be=Ue.buffer,ye=Ue.type,j=Ue.bytesPerElement,re=ye===t.INT||ye===t.UNSIGNED_INT||Z.gpuType===lo;if(Z.isInterleavedBufferAttribute){let ne=Z.data,ee=ne.stride,le=Z.offset;if(ne.isInstancedInterleavedBuffer){for(let fe=0;fe<F.locationSize;fe++)f(F.location+fe,ne.meshPerAttribute);S.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let fe=0;fe<F.locationSize;fe++)m(F.location+fe);t.bindBuffer(t.ARRAY_BUFFER,Be);for(let fe=0;fe<F.locationSize;fe++)M(F.location+fe,Te/F.locationSize,ye,J,ee*j,(le+Te/F.locationSize*fe)*j,re)}else{if(Z.isInstancedBufferAttribute){for(let ne=0;ne<F.locationSize;ne++)f(F.location+ne,Z.meshPerAttribute);S.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let ne=0;ne<F.locationSize;ne++)m(F.location+ne);t.bindBuffer(t.ARRAY_BUFFER,Be);for(let ne=0;ne<F.locationSize;ne++)M(F.location+ne,Te/F.locationSize,ye,J,Te*j,Te/F.locationSize*ne*j,re)}}else if(R!==void 0){let J=R[z];if(J!==void 0)switch(J.length){case 2:t.vertexAttrib2fv(F.location,J);break;case 3:t.vertexAttrib3fv(F.location,J);break;case 4:t.vertexAttrib4fv(F.location,J);break;default:t.vertexAttrib1fv(F.location,J)}}}}w()}function D(){B();for(let S in r){let P=r[S];for(let Y in P){let X=P[Y];for(let G in X)h(X[G].object),delete X[G];delete P[Y]}delete r[S]}}function U(S){if(r[S.id]===void 0)return;let P=r[S.id];for(let Y in P){let X=P[Y];for(let G in X)h(X[G].object),delete X[G];delete P[Y]}delete r[S.id]}function A(S){for(let P in r){let Y=r[P];if(Y[S.id]===void 0)continue;let X=Y[S.id];for(let G in X)h(X[G].object),delete X[G];delete Y[S.id]}}function B(){E(),s=!0,n!==a&&(n=a,c(n.object))}function E(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:o,reset:B,resetDefaultState:E,dispose:D,releaseStatesOfGeometry:U,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:w}}function $p(t,e,i){let r;function a(c){r=c}function n(c,h){t.drawArrays(r,c,h),i.update(h,r,1)}function s(c,h,u){u!==0&&(t.drawArraysInstanced(r,c,h,u),i.update(h,r,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,c,0,h,0,u);let d=0;for(let p=0;p<u;p++)d+=h[p];i.update(d,r,1)}function l(c,h,u,d){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<c.length;x++)s(c[x],h[x],d[x]);else{p.multiDrawArraysInstancedWEBGL(r,c,0,h,0,d,0,u);let x=0;for(let v=0;v<u;v++)x+=h[v]*d[v];i.update(x,r,1)}}this.setMode=a,this.render=n,this.renderInstances=s,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Qp(t,e,i,r){let a;function n(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");a=t.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function s(A){return!(A!==ti&&r.convert(A)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let B=A===Ma&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Ri&&r.convert(A)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==wi&&!B)}function l(A){if(A==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=i.precision!==void 0?i.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=i.logarithmicDepthBuffer===!0,d=i.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=t.getParameter(t.MAX_TEXTURE_SIZE),m=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),f=t.getParameter(t.MAX_VERTEX_ATTRIBS),w=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),M=t.getParameter(t.MAX_VARYING_VECTORS),b=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),D=x>0,U=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:n,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:w,maxVaryings:M,maxFragmentUniforms:b,vertexTextures:D,maxSamples:U}}function em(t){let e=this,i=null,r=0,a=!1,n=!1,s=new lr,o=new ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||r!==0||a;return a=d,r=u.length,p},this.beginShadows=function(){n=!0,h(null)},this.endShadows=function(){n=!1},this.setGlobalState=function(u,d){i=h(u,d,0)},this.setState=function(u,d,p){let x=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,f=t.get(u);if(!a||x===null||x.length===0||n&&!m)n?h(null):c();else{let w=n?0:r,M=w*4,b=f.clippingState||null;l.value=b,b=h(x,d,M,p);for(let D=0;D!==M;++D)b[D]=i[D];f.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==i&&(l.value=i,l.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function h(u,d,p,x){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,x!==!0||m===null){let f=p+v*4,w=d.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<f)&&(m=new Float32Array(f));for(let M=0,b=p;M!==v;++M,b+=4)s.copy(u[M]).applyMatrix4(w,o),s.normal.toArray(m,b),m[b+3]=s.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function tm(t){let e=new WeakMap;function i(s,o){return o===ws?s.mapping=qr:o===As&&(s.mapping=Kr),s}function r(s){if(s&&s.isTexture){let o=s.mapping;if(o===ws||o===As)if(e.has(s)){let l=e.get(s).texture;return i(l,s.mapping)}else{let l=s.image;if(l&&l.height>0){let c=new Bu(l.height);return c.fromEquirectangularTexture(t,s),e.set(s,c),s.addEventListener("dispose",a),i(c.texture,s.mapping)}else return null}}return s}function a(s){let o=s.target;o.removeEventListener("dispose",a);let l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function n(){e=new WeakMap}return{get:r,dispose:n}}var Wr=4,Dl=[.125,.215,.35,.446,.526,.582],ur=20,us=new _o,Nl=new it,ds=null,fs=0,ps=0,ms=!1,cr=(1+Math.sqrt(5))/2,Hr=1/cr,Ol=[new W(-cr,Hr,0),new W(cr,Hr,0),new W(-Hr,0,cr),new W(Hr,0,cr),new W(0,cr,-Hr),new W(0,cr,Hr),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)],im=new W,Fl=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,r=100,a={}){let{size:n=256,position:s=im}=a;ds=this._renderer.getRenderTarget(),fs=this._renderer.getActiveCubeFace(),ps=this._renderer.getActiveMipmapLevel(),ms=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(n);let o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,i,r,o,s),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ds,fs,ps),this._renderer.xr.enabled=ms,t.scissorTest=!1,nn(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===qr||t.mapping===Kr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ds=this._renderer.getRenderTarget(),fs=this._renderer.getActiveCubeFace(),ps=this._renderer.getActiveMipmapLevel(),ms=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:zt,minFilter:zt,generateMipmaps:!1,type:Ma,format:ti,colorSpace:Zr,depthBuffer:!1},r=kl(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=kl(t,e,i);let{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=rm(a)),this._blurMaterial=am(a,t,e)}return r}_compileMaterial(t){let e=new ii(this._lodPlanes[0],t);this._renderer.compile(e,us)}_sceneToCubeUV(t,e,i,r,a){let n=new ei(90,1,e,i),s=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],l=this._renderer,c=l.autoClear,h=l.toneMapping;l.getClearColor(Nl),l.toneMapping=ji,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(r),l.clearDepth(),l.setRenderTarget(null));let u=new wc({name:"PMREM.Background",side:Nt,depthWrite:!1,depthTest:!1}),d=new ii(new vo,u),p=!1,x=t.background;x?x.isColor&&(u.color.copy(x),t.background=null,p=!0):(u.color.copy(Nl),p=!0);for(let v=0;v<6;v++){let m=v%3;m===0?(n.up.set(0,s[v],0),n.position.set(a.x,a.y,a.z),n.lookAt(a.x+o[v],a.y,a.z)):m===1?(n.up.set(0,0,s[v]),n.position.set(a.x,a.y,a.z),n.lookAt(a.x,a.y+o[v],a.z)):(n.up.set(0,s[v],0),n.position.set(a.x,a.y,a.z),n.lookAt(a.x,a.y,a.z+o[v]));let f=this._cubeSize;nn(r,m*f,v>2?f:0,f,f),l.setRenderTarget(r),p&&l.render(d,n),l.render(t,n)}d.geometry.dispose(),d.material.dispose(),l.toneMapping=h,l.autoClear=c,t.background=x}_textureToCubeUV(t,e){let i=this._renderer,r=t.mapping===qr||t.mapping===Kr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=zl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Bl());let a=r?this._cubemapMaterial:this._equirectMaterial,n=new ii(this._lodPlanes[0],a),s=a.uniforms;s.envMap.value=t;let o=this._cubeSize;nn(e,0,0,3*o,2*o),i.setRenderTarget(e),i.render(n,us)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let r=this._lodPlanes.length;for(let a=1;a<r;a++){let n=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),s=Ol[(r-a-1)%Ol.length];this._blur(t,a-1,a,n,s)}e.autoClear=i}_blur(t,e,i,r,a){let n=this._pingPongRenderTarget;this._halfBlur(t,n,e,i,r,"latitudinal",a),this._halfBlur(n,t,i,i,r,"longitudinal",a)}_halfBlur(t,e,i,r,a,n,s){let o=this._renderer,l=this._blurMaterial;n!=="latitudinal"&&n!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,h=new ii(this._lodPlanes[r],l),u=l.uniforms,d=this._sizeLods[i]-1,p=isFinite(a)?Math.PI/(2*d):2*Math.PI/(2*ur-1),x=a/p,v=isFinite(a)?1+Math.floor(c*x):ur;v>ur&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${ur}`);let m=[],f=0;for(let U=0;U<ur;++U){let A=U/x,B=Math.exp(-A*A/2);m.push(B),U===0?f+=B:U<v&&(f+=2*B)}for(let U=0;U<m.length;U++)m[U]=m[U]/f;u.envMap.value=t.texture,u.samples.value=v,u.weights.value=m,u.latitudinal.value=n==="latitudinal",s&&(u.poleAxis.value=s);let{_lodMax:w}=this;u.dTheta.value=p,u.mipInt.value=w-i;let M=this._sizeLods[r],b=3*M*(r>w-Wr?r-w+Wr:0),D=4*(this._cubeSize-M);nn(e,b,D,3*M,2*M),o.setRenderTarget(e),o.render(h,us)}};function rm(t){let e=[],i=[],r=[],a=t,n=t-Wr+1+Dl.length;for(let s=0;s<n;s++){let o=Math.pow(2,a);i.push(o);let l=1/o;s>t-Wr?l=Dl[s-t+Wr-1]:s===0&&(l=0),r.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,x=6,v=3,m=2,f=1,w=new Float32Array(v*x*p),M=new Float32Array(m*x*p),b=new Float32Array(f*x*p);for(let U=0;U<p;U++){let A=U%3*2/3-1,B=U>2?0:-1,E=[A,B,0,A+2/3,B,0,A+2/3,B+1,0,A,B,0,A+2/3,B+1,0,A,B+1,0];w.set(E,v*x*U),M.set(d,m*x*U);let S=[U,U,U,U,U,U];b.set(S,f*x*U)}let D=new _r;D.setAttribute("position",new Yt(w,v)),D.setAttribute("uv",new Yt(M,m)),D.setAttribute("faceIndex",new Yt(b,f)),e.push(D),a>Wr&&a--}return{lodPlanes:e,sizeLods:i,sigmas:r}}function kl(t,e,i){let r=new gr(t,e,i);return r.texture.mapping=_n,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function nn(t,e,i,r,a){t.viewport.set(e,i,r,a),t.scissor.set(e,i,r,a)}function am(t,e,i){let r=new Float32Array(ur),a=new W(0,1,0);return new fi({name:"SphericalGaussianBlur",defines:{n:ur,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:Mo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function Bl(){return new fi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Mo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function zl(){return new fi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Mo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function Mo(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function nm(t){let e=new WeakMap,i=null;function r(o){if(o&&o.isTexture){let l=o.mapping,c=l===ws||l===As,h=l===qr||l===Kr;if(c||h){let u=e.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return i===null&&(i=new Fl(t)),u=c?i.fromEquirectangular(o,u):i.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&a(p)?(i===null&&(i=new Fl(t)),u=c?i.fromEquirectangular(o):i.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",n),u.texture):null}}}return o}function a(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function n(o){let l=o.target;l.removeEventListener("dispose",n);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function s(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:s}}function sm(t){let e={};function i(r){if(e[r]!==void 0)return e[r];let a;switch(r){case"WEBGL_depth_texture":a=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=t.getExtension(r)}return e[r]=a,a}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){let a=i(r);return a===null&&ya("THREE.WebGLRenderer: "+r+" extension not supported."),a}}}function om(t,e,i,r){let a={},n=new WeakMap;function s(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let x in d.attributes)e.remove(d.attributes[x]);d.removeEventListener("dispose",s),delete a[d.id];let p=n.get(d);p&&(e.remove(p),n.delete(d)),r.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,i.memory.geometries--}function o(u,d){return a[d.id]===!0||(d.addEventListener("dispose",s),a[d.id]=!0,i.memory.geometries++),d}function l(u){let d=u.attributes;for(let p in d)e.update(d[p],t.ARRAY_BUFFER)}function c(u){let d=[],p=u.index,x=u.attributes.position,v=0;if(p!==null){let w=p.array;v=p.version;for(let M=0,b=w.length;M<b;M+=3){let D=w[M+0],U=w[M+1],A=w[M+2];d.push(D,U,U,A,A,D)}}else if(x!==void 0){let w=x.array;v=x.version;for(let M=0,b=w.length/3-1;M<b;M+=3){let D=M+0,U=M+1,A=M+2;d.push(D,U,U,A,A,D)}}else return;let m=new(yc(d)?Rc:Ac)(d,1);m.version=v;let f=n.get(u);f&&e.remove(f),n.set(u,m)}function h(u){let d=n.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return n.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function lm(t,e,i){let r;function a(d){r=d}let n,s;function o(d){n=d.type,s=d.bytesPerElement}function l(d,p){t.drawElements(r,p,n,d*s),i.update(p,r,1)}function c(d,p,x){x!==0&&(t.drawElementsInstanced(r,p,n,d*s,x),i.update(p,r,x))}function h(d,p,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,p,0,n,d,0,x);let v=0;for(let m=0;m<x;m++)v+=p[m];i.update(v,r,1)}function u(d,p,x,v){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/s,p[f],v[f]);else{m.multiDrawElementsInstancedWEBGL(r,p,0,n,d,0,v,0,x);let f=0;for(let w=0;w<x;w++)f+=p[w]*v[w];i.update(f,r,1)}}this.setMode=a,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function cm(t){let e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(n,s,o){switch(i.calls++,s){case t.TRIANGLES:i.triangles+=o*(n/3);break;case t.LINES:i.lines+=o*(n/2);break;case t.LINE_STRIP:i.lines+=o*(n-1);break;case t.LINE_LOOP:i.lines+=o*n;break;case t.POINTS:i.points+=o*n;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function a(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:a,update:r}}function hm(t,e,i){let r=new WeakMap,a=new _t;function n(s,o,l){let c=s.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=r.get(o);if(d===void 0||d.count!==u){let p=function(){B.dispose(),r.delete(o),o.removeEventListener("dispose",p)};d!==void 0&&d.texture.dispose();let x=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],w=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],b=0;x===!0&&(b=1),v===!0&&(b=2),m===!0&&(b=3);let D=o.attributes.position.count*b,U=1;D>e.maxTextureSize&&(U=Math.ceil(D/e.maxTextureSize),D=e.maxTextureSize);let A=new Float32Array(D*U*4*u),B=new Sc(A,D,U,u);B.type=wi,B.needsUpdate=!0;let E=b*4;for(let S=0;S<u;S++){let P=f[S],Y=w[S],X=M[S],G=D*U*4*S;for(let y=0;y<P.count;y++){let R=y*E;x===!0&&(a.fromBufferAttribute(P,y),A[G+R+0]=a.x,A[G+R+1]=a.y,A[G+R+2]=a.z,A[G+R+3]=0),v===!0&&(a.fromBufferAttribute(Y,y),A[G+R+4]=a.x,A[G+R+5]=a.y,A[G+R+6]=a.z,A[G+R+7]=0),m===!0&&(a.fromBufferAttribute(X,y),A[G+R+8]=a.x,A[G+R+9]=a.y,A[G+R+10]=a.z,A[G+R+11]=X.itemSize===4?a.w:1)}}d={count:u,texture:B,size:new st(D,U)},r.set(o,d),o.addEventListener("dispose",p)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",s.morphTexture,i);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let x=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(t,"morphTargetBaseInfluence",x),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",d.texture,i),l.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:n}}function um(t,e,i,r){let a=new WeakMap;function n(l){let c=r.render.frame,h=l.geometry,u=e.get(l,h);if(a.get(u)!==c&&(e.update(u),a.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),a.get(l)!==c&&(i.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&i.update(l.instanceColor,t.ARRAY_BUFFER),a.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;a.get(d)!==c&&(d.update(),a.set(d,c))}return u}function s(){a=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),i.remove(c.instanceMatrix),c.instanceColor!==null&&i.remove(c.instanceColor)}return{update:n,dispose:s}}var Gc=new ai,Hl=new Fc(1,1),Wc=new Sc,Xc=new Mu,jc=new Ic,Vl=[],Gl=[],Wl=new Float32Array(16),Xl=new Float32Array(9),jl=new Float32Array(4);function ea(t,e,i){let r=t[0];if(r<=0||r>0)return t;let a=e*i,n=Vl[a];if(n===void 0&&(n=new Float32Array(a),Vl[a]=n),e!==0){r.toArray(n,0);for(let s=1,o=0;s!==e;++s)o+=i,t[s].toArray(n,o)}return n}function xt(t,e){if(t.length!==e.length)return!1;for(let i=0,r=t.length;i<r;i++)if(t[i]!==e[i])return!1;return!0}function yt(t,e){for(let i=0,r=e.length;i<r;i++)t[i]=e[i]}function Mn(t,e){let i=Gl[e];i===void 0&&(i=new Int32Array(e),Gl[e]=i);for(let r=0;r!==e;++r)i[r]=t.allocateTextureUnit();return i}function dm(t,e){let i=this.cache;i[0]!==e&&(t.uniform1f(this.addr,e),i[0]=e)}function fm(t,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(xt(i,e))return;t.uniform2fv(this.addr,e),yt(i,e)}}function pm(t,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(xt(i,e))return;t.uniform3fv(this.addr,e),yt(i,e)}}function mm(t,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(xt(i,e))return;t.uniform4fv(this.addr,e),yt(i,e)}}function gm(t,e){let i=this.cache,r=e.elements;if(r===void 0){if(xt(i,e))return;t.uniformMatrix2fv(this.addr,!1,e),yt(i,e)}else{if(xt(i,r))return;jl.set(r),t.uniformMatrix2fv(this.addr,!1,jl),yt(i,r)}}function vm(t,e){let i=this.cache,r=e.elements;if(r===void 0){if(xt(i,e))return;t.uniformMatrix3fv(this.addr,!1,e),yt(i,e)}else{if(xt(i,r))return;Xl.set(r),t.uniformMatrix3fv(this.addr,!1,Xl),yt(i,r)}}function _m(t,e){let i=this.cache,r=e.elements;if(r===void 0){if(xt(i,e))return;t.uniformMatrix4fv(this.addr,!1,e),yt(i,e)}else{if(xt(i,r))return;Wl.set(r),t.uniformMatrix4fv(this.addr,!1,Wl),yt(i,r)}}function xm(t,e){let i=this.cache;i[0]!==e&&(t.uniform1i(this.addr,e),i[0]=e)}function ym(t,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(xt(i,e))return;t.uniform2iv(this.addr,e),yt(i,e)}}function Mm(t,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(xt(i,e))return;t.uniform3iv(this.addr,e),yt(i,e)}}function Sm(t,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(xt(i,e))return;t.uniform4iv(this.addr,e),yt(i,e)}}function Em(t,e){let i=this.cache;i[0]!==e&&(t.uniform1ui(this.addr,e),i[0]=e)}function Tm(t,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(xt(i,e))return;t.uniform2uiv(this.addr,e),yt(i,e)}}function bm(t,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(xt(i,e))return;t.uniform3uiv(this.addr,e),yt(i,e)}}function wm(t,e){let i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(xt(i,e))return;t.uniform4uiv(this.addr,e),yt(i,e)}}function Am(t,e,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(t.uniform1i(this.addr,a),r[0]=a);let n;this.type===t.SAMPLER_2D_SHADOW?(Hl.compareFunction=mc,n=Hl):n=Gc,i.setTexture2D(e||n,a)}function Rm(t,e,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(t.uniform1i(this.addr,a),r[0]=a),i.setTexture3D(e||Xc,a)}function Cm(t,e,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(t.uniform1i(this.addr,a),r[0]=a),i.setTextureCube(e||jc,a)}function Pm(t,e,i){let r=this.cache,a=i.allocateTextureUnit();r[0]!==a&&(t.uniform1i(this.addr,a),r[0]=a),i.setTexture2DArray(e||Wc,a)}function Um(t){switch(t){case 5126:return dm;case 35664:return fm;case 35665:return pm;case 35666:return mm;case 35674:return gm;case 35675:return vm;case 35676:return _m;case 5124:case 35670:return xm;case 35667:case 35671:return ym;case 35668:case 35672:return Mm;case 35669:case 35673:return Sm;case 5125:return Em;case 36294:return Tm;case 36295:return bm;case 36296:return wm;case 35678:case 36198:case 36298:case 36306:case 35682:return Am;case 35679:case 36299:case 36307:return Rm;case 35680:case 36300:case 36308:case 36293:return Cm;case 36289:case 36303:case 36311:case 36292:return Pm}}function Lm(t,e){t.uniform1fv(this.addr,e)}function Im(t,e){let i=ea(e,this.size,2);t.uniform2fv(this.addr,i)}function Dm(t,e){let i=ea(e,this.size,3);t.uniform3fv(this.addr,i)}function Nm(t,e){let i=ea(e,this.size,4);t.uniform4fv(this.addr,i)}function Om(t,e){let i=ea(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,i)}function Fm(t,e){let i=ea(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,i)}function km(t,e){let i=ea(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,i)}function Bm(t,e){t.uniform1iv(this.addr,e)}function zm(t,e){t.uniform2iv(this.addr,e)}function Hm(t,e){t.uniform3iv(this.addr,e)}function Vm(t,e){t.uniform4iv(this.addr,e)}function Gm(t,e){t.uniform1uiv(this.addr,e)}function Wm(t,e){t.uniform2uiv(this.addr,e)}function Xm(t,e){t.uniform3uiv(this.addr,e)}function jm(t,e){t.uniform4uiv(this.addr,e)}function Ym(t,e,i){let r=this.cache,a=e.length,n=Mn(i,a);xt(r,n)||(t.uniform1iv(this.addr,n),yt(r,n));for(let s=0;s!==a;++s)i.setTexture2D(e[s]||Gc,n[s])}function qm(t,e,i){let r=this.cache,a=e.length,n=Mn(i,a);xt(r,n)||(t.uniform1iv(this.addr,n),yt(r,n));for(let s=0;s!==a;++s)i.setTexture3D(e[s]||Xc,n[s])}function Km(t,e,i){let r=this.cache,a=e.length,n=Mn(i,a);xt(r,n)||(t.uniform1iv(this.addr,n),yt(r,n));for(let s=0;s!==a;++s)i.setTextureCube(e[s]||jc,n[s])}function Zm(t,e,i){let r=this.cache,a=e.length,n=Mn(i,a);xt(r,n)||(t.uniform1iv(this.addr,n),yt(r,n));for(let s=0;s!==a;++s)i.setTexture2DArray(e[s]||Wc,n[s])}function Jm(t){switch(t){case 5126:return Lm;case 35664:return Im;case 35665:return Dm;case 35666:return Nm;case 35674:return Om;case 35675:return Fm;case 35676:return km;case 5124:case 35670:return Bm;case 35667:case 35671:return zm;case 35668:case 35672:return Hm;case 35669:case 35673:return Vm;case 5125:return Gm;case 36294:return Wm;case 36295:return Xm;case 36296:return jm;case 35678:case 36198:case 36298:case 36306:case 35682:return Ym;case 35679:case 36299:case 36307:return qm;case 35680:case 36300:case 36308:case 36293:return Km;case 36289:case 36303:case 36311:case 36292:return Zm}}var $m=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Um(e.type)}},Qm=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Jm(e.type)}},eg=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let r=this.seq;for(let a=0,n=r.length;a!==n;++a){let s=r[a];s.setValue(t,e[s.id],i)}}},gs=/(\w+)(\])?(\[|\.)?/g;function Yl(t,e){t.seq.push(e),t.map[e.id]=e}function tg(t,e,i){let r=t.name,a=r.length;for(gs.lastIndex=0;;){let n=gs.exec(r),s=gs.lastIndex,o=n[1],l=n[2]==="]",c=n[3];if(l&&(o=o|0),c===void 0||c==="["&&s+2===a){Yl(i,c===void 0?new $m(o,t,e):new Qm(o,t,e));break}else{let h=i.map[o];h===void 0&&(h=new eg(o),Yl(i,h)),i=h}}}var fn=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let a=t.getActiveUniform(e,r),n=t.getUniformLocation(e,a.name);tg(a,n,this)}}setValue(t,e,i,r){let a=this.map[e];a!==void 0&&a.setValue(t,i,r)}setOptional(t,e,i){let r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let a=0,n=e.length;a!==n;++a){let s=e[a],o=i[s.id];o.needsUpdate!==!1&&s.setValue(t,o.value,r)}}static seqWithValue(t,e){let i=[];for(let r=0,a=t.length;r!==a;++r){let n=t[r];n.id in e&&i.push(n)}return i}};function ql(t,e,i){let r=t.createShader(e);return t.shaderSource(r,i),t.compileShader(r),r}var ig=37297,rg=0;function ag(t,e){let i=t.split(`
`),r=[],a=Math.max(e-6,0),n=Math.min(e+6,i.length);for(let s=a;s<n;s++){let o=s+1;r.push(`${o===e?">":" "} ${o}: ${i[s]}`)}return r.join(`
`)}var Kl=new ke;function ng(t){qe._getMatrix(Kl,qe.workingColorSpace,t);let e=`mat3( ${Kl.elements.map(i=>i.toFixed(4))} )`;switch(qe.getTransfer(t)){case mn:return[e,"LinearTransferOETF"];case tt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Zl(t,e,i){let r=t.getShaderParameter(e,t.COMPILE_STATUS),a=(t.getShaderInfoLog(e)||"").trim();if(r&&a==="")return"";let n=/ERROR: 0:(\d+)/.exec(a);if(n){let s=parseInt(n[1]);return i.toUpperCase()+`

`+a+`

`+ag(t.getShaderSource(e),s)}else return a}function sg(t,e){let i=ng(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function og(t,e){let i;switch(e){case qh:i="Linear";break;case Kh:i="Reinhard";break;case Zh:i="Cineon";break;case Jh:i="ACESFilmic";break;case Qh:i="AgX";break;case eu:i="Neutral";break;case $h:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+t+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}var sn=new W;function lg(){qe.getLuminanceCoefficients(sn);let t=sn.x.toFixed(4),e=sn.y.toFixed(4),i=sn.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cg(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ma).join(`
`)}function hg(t){let e=[];for(let i in t){let r=t[i];r!==!1&&e.push("#define "+i+" "+r)}return e.join(`
`)}function ug(t,e){let i={},r=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){let n=t.getActiveAttrib(e,a),s=n.name,o=1;n.type===t.FLOAT_MAT2&&(o=2),n.type===t.FLOAT_MAT3&&(o=3),n.type===t.FLOAT_MAT4&&(o=4),i[s]={type:n.type,location:t.getAttribLocation(e,s),locationSize:o}}return i}function ma(t){return t!==""}function Jl(t,e){let i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function $l(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var dg=/^[ \t]*#include +<([\w\d./]+)>/gm;function oo(t){return t.replace(dg,pg)}var fg=new Map;function pg(t,e){let i=Oe[e];if(i===void 0){let r=fg.get(e);if(r!==void 0)i=Oe[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return oo(i)}var mg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ql(t){return t.replace(mg,gg)}function gg(t,e,i,r){let a="";for(let n=parseInt(e);n<parseInt(i);n++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+n+" ]").replace(/UNROLLED_LOOP_INDEX/g,n);return a}function ec(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function vg(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===ac?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===Ah?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===Ti&&(e="SHADOWMAP_TYPE_VSM"),e}function _g(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case qr:case Kr:e="ENVMAP_TYPE_CUBE";break;case _n:e="ENVMAP_TYPE_CUBE_UV";break}return e}function xg(t){let e="ENVMAP_MODE_REFLECTION";return t.envMap&&t.envMapMode===Kr&&(e="ENVMAP_MODE_REFRACTION"),e}function yg(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case nc:e="ENVMAP_BLENDING_MULTIPLY";break;case jh:e="ENVMAP_BLENDING_MIX";break;case Yh:e="ENVMAP_BLENDING_ADD";break}return e}function Mg(t){let e=t.envMapCubeUVHeight;if(e===null)return null;let i=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function Sg(t,e,i,r){let a=t.getContext(),n=i.defines,s=i.vertexShader,o=i.fragmentShader,l=vg(i),c=_g(i),h=xg(i),u=yg(i),d=Mg(i),p=cg(i),x=hg(n),v=a.createProgram(),m,f,w=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(m=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,x].filter(ma).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,x].filter(ma).join(`
`),f.length>0&&(f+=`
`)):(m=[ec(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,x,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+h:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ma).join(`
`),f=[ec(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,x,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+c:"",i.envMap?"#define "+h:"",i.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+l:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==ji?"#define TONE_MAPPING":"",i.toneMapping!==ji?Oe.tonemapping_pars_fragment:"",i.toneMapping!==ji?og("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",Oe.colorspace_pars_fragment,sg("linearToOutputTexel",i.outputColorSpace),lg(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(ma).join(`
`)),s=oo(s),s=Jl(s,i),s=$l(s,i),o=oo(o),o=Jl(o,i),o=$l(o,i),s=Ql(s),o=Ql(o),i.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",i.glslVersion===ml?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===ml?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let M=w+m+s,b=w+f+o,D=ql(a,a.VERTEX_SHADER,M),U=ql(a,a.FRAGMENT_SHADER,b);a.attachShader(v,D),a.attachShader(v,U),i.index0AttributeName!==void 0?a.bindAttribLocation(v,0,i.index0AttributeName):i.morphTargets===!0&&a.bindAttribLocation(v,0,"position"),a.linkProgram(v);function A(P){if(t.debug.checkShaderErrors){let Y=a.getProgramInfoLog(v)||"",X=a.getShaderInfoLog(D)||"",G=a.getShaderInfoLog(U)||"",y=Y.trim(),R=X.trim(),z=G.trim(),F=!0,Z=!0;if(a.getProgramParameter(v,a.LINK_STATUS)===!1)if(F=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(a,v,D,U);else{let J=Zl(a,D,"vertex"),Te=Zl(a,U,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(v,a.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+y+`
`+J+`
`+Te)}else y!==""?console.warn("THREE.WebGLProgram: Program Info Log:",y):(R===""||z==="")&&(Z=!1);Z&&(P.diagnostics={runnable:F,programLog:y,vertexShader:{log:R,prefix:m},fragmentShader:{log:z,prefix:f}})}a.deleteShader(D),a.deleteShader(U),B=new fn(a,v),E=ug(a,v)}let B;this.getUniforms=function(){return B===void 0&&A(this),B};let E;this.getAttributes=function(){return E===void 0&&A(this),E};let S=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=a.getProgramParameter(v,ig)),S},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(v),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=rg++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=D,this.fragmentShader=U,this}var Eg=0,Tg=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,r=this._getShaderStage(e),a=this._getShaderStage(i),n=this._getShaderCacheForMaterial(t);return n.has(r)===!1&&(n.add(r),r.usedTimes++),n.has(a)===!1&&(n.add(a),a.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new bg(t),e.set(t,i)),i}},bg=class{constructor(t){this.id=Eg++,this.code=t,this.usedTimes=0}};function wg(t,e,i,r,a,n,s){let o=new Tc,l=new Tg,c=new Set,h=[],u=a.logarithmicDepthBuffer,d=a.vertexTextures,p=a.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(E){return c.add(E),E===0?"uv":`uv${E}`}function m(E,S,P,Y,X){let G=Y.fog,y=X.geometry,R=E.isMeshStandardMaterial?Y.environment:null,z=(E.isMeshStandardMaterial?i:e).get(E.envMap||R),F=z&&z.mapping===_n?z.image.height:null,Z=x[E.type];E.precision!==null&&(p=a.getMaxPrecision(E.precision),p!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",p,"instead."));let J=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,Te=J!==void 0?J.length:0,Ue=0;y.morphAttributes.position!==void 0&&(Ue=1),y.morphAttributes.normal!==void 0&&(Ue=2),y.morphAttributes.color!==void 0&&(Ue=3);let Be,ye,j,re;if(Z){let et=ui[Z];Be=et.vertexShader,ye=et.fragmentShader}else Be=E.vertexShader,ye=E.fragmentShader,l.update(E),j=l.getVertexShaderID(E),re=l.getFragmentShaderID(E);let ne=t.getRenderTarget(),ee=t.state.buffers.depth.getReversed(),le=X.isInstancedMesh===!0,fe=X.isBatchedMesh===!0,$e=!!E.map,C=!!E.matcap,je=!!z,Ge=!!E.aoMap,rt=!!E.lightMap,be=!!E.bumpMap,ct=!!E.normalMap,Re=!!E.displacementMap,Ce=!!E.emissiveMap,Et=!!E.metalnessMap,Mt=!!E.roughnessMap,pt=E.anisotropy>0,T=E.clearcoat>0,g=E.dispersion>0,k=E.iridescence>0,K=E.sheen>0,Q=E.transmission>0,q=pt&&!!E.anisotropyMap,ve=T&&!!E.clearcoatMap,se=T&&!!E.clearcoatNormalMap,Se=T&&!!E.clearcoatRoughnessMap,we=k&&!!E.iridescenceMap,ae=k&&!!E.iridescenceThicknessMap,he=K&&!!E.sheenColorMap,Le=K&&!!E.sheenRoughnessMap,Ae=!!E.specularMap,de=!!E.specularColorMap,ze=!!E.specularIntensityMap,L=Q&&!!E.transmissionMap,ue=Q&&!!E.thicknessMap,oe=!!E.gradientMap,Me=!!E.alphaMap,ie=E.alphaTest>0,$=!!E.alphaHash,_e=!!E.extensions,Pe=ji;E.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(Pe=t.toneMapping);let mt={shaderID:Z,shaderType:E.type,shaderName:E.name,vertexShader:Be,fragmentShader:ye,defines:E.defines,customVertexShaderID:j,customFragmentShaderID:re,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:p,batching:fe,batchingColor:fe&&X._colorsTexture!==null,instancing:le,instancingColor:le&&X.instanceColor!==null,instancingMorph:le&&X.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ne===null?t.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:Zr,alphaToCoverage:!!E.alphaToCoverage,map:$e,matcap:C,envMap:je,envMapMode:je&&z.mapping,envMapCubeUVHeight:F,aoMap:Ge,lightMap:rt,bumpMap:be,normalMap:ct,displacementMap:d&&Re,emissiveMap:Ce,normalMapObjectSpace:ct&&E.normalMapType===nu,normalMapTangentSpace:ct&&E.normalMapType===au,metalnessMap:Et,roughnessMap:Mt,anisotropy:pt,anisotropyMap:q,clearcoat:T,clearcoatMap:ve,clearcoatNormalMap:se,clearcoatRoughnessMap:Se,dispersion:g,iridescence:k,iridescenceMap:we,iridescenceThicknessMap:ae,sheen:K,sheenColorMap:he,sheenRoughnessMap:Le,specularMap:Ae,specularColorMap:de,specularIntensityMap:ze,transmission:Q,transmissionMap:L,thicknessMap:ue,gradientMap:oe,opaque:E.transparent===!1&&E.blending===Xr&&E.alphaToCoverage===!1,alphaMap:Me,alphaTest:ie,alphaHash:$,combine:E.combine,mapUv:$e&&v(E.map.channel),aoMapUv:Ge&&v(E.aoMap.channel),lightMapUv:rt&&v(E.lightMap.channel),bumpMapUv:be&&v(E.bumpMap.channel),normalMapUv:ct&&v(E.normalMap.channel),displacementMapUv:Re&&v(E.displacementMap.channel),emissiveMapUv:Ce&&v(E.emissiveMap.channel),metalnessMapUv:Et&&v(E.metalnessMap.channel),roughnessMapUv:Mt&&v(E.roughnessMap.channel),anisotropyMapUv:q&&v(E.anisotropyMap.channel),clearcoatMapUv:ve&&v(E.clearcoatMap.channel),clearcoatNormalMapUv:se&&v(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&v(E.clearcoatRoughnessMap.channel),iridescenceMapUv:we&&v(E.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&v(E.iridescenceThicknessMap.channel),sheenColorMapUv:he&&v(E.sheenColorMap.channel),sheenRoughnessMapUv:Le&&v(E.sheenRoughnessMap.channel),specularMapUv:Ae&&v(E.specularMap.channel),specularColorMapUv:de&&v(E.specularColorMap.channel),specularIntensityMapUv:ze&&v(E.specularIntensityMap.channel),transmissionMapUv:L&&v(E.transmissionMap.channel),thicknessMapUv:ue&&v(E.thicknessMap.channel),alphaMapUv:Me&&v(E.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(ct||pt),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:X.isPoints===!0&&!!y.attributes.uv&&($e||Me),fog:!!G,useFog:E.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ee,skinning:X.isSkinnedMesh===!0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:Te,morphTextureStride:Ue,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:E.dithering,shadowMapEnabled:t.shadowMap.enabled&&P.length>0,shadowMapType:t.shadowMap.type,toneMapping:Pe,decodeVideoTexture:$e&&E.map.isVideoTexture===!0&&qe.getTransfer(E.map.colorSpace)===tt,decodeVideoTextureEmissive:Ce&&E.emissiveMap.isVideoTexture===!0&&qe.getTransfer(E.emissiveMap.colorSpace)===tt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===bi,flipSided:E.side===Nt,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:_e&&E.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_e&&E.extensions.multiDraw===!0||fe)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return mt.vertexUv1s=c.has(1),mt.vertexUv2s=c.has(2),mt.vertexUv3s=c.has(3),c.clear(),mt}function f(E){let S=[];if(E.shaderID?S.push(E.shaderID):(S.push(E.customVertexShaderID),S.push(E.customFragmentShaderID)),E.defines!==void 0)for(let P in E.defines)S.push(P),S.push(E.defines[P]);return E.isRawShaderMaterial===!1&&(w(S,E),M(S,E),S.push(t.outputColorSpace)),S.push(E.customProgramCacheKey),S.join()}function w(E,S){E.push(S.precision),E.push(S.outputColorSpace),E.push(S.envMapMode),E.push(S.envMapCubeUVHeight),E.push(S.mapUv),E.push(S.alphaMapUv),E.push(S.lightMapUv),E.push(S.aoMapUv),E.push(S.bumpMapUv),E.push(S.normalMapUv),E.push(S.displacementMapUv),E.push(S.emissiveMapUv),E.push(S.metalnessMapUv),E.push(S.roughnessMapUv),E.push(S.anisotropyMapUv),E.push(S.clearcoatMapUv),E.push(S.clearcoatNormalMapUv),E.push(S.clearcoatRoughnessMapUv),E.push(S.iridescenceMapUv),E.push(S.iridescenceThicknessMapUv),E.push(S.sheenColorMapUv),E.push(S.sheenRoughnessMapUv),E.push(S.specularMapUv),E.push(S.specularColorMapUv),E.push(S.specularIntensityMapUv),E.push(S.transmissionMapUv),E.push(S.thicknessMapUv),E.push(S.combine),E.push(S.fogExp2),E.push(S.sizeAttenuation),E.push(S.morphTargetsCount),E.push(S.morphAttributeCount),E.push(S.numDirLights),E.push(S.numPointLights),E.push(S.numSpotLights),E.push(S.numSpotLightMaps),E.push(S.numHemiLights),E.push(S.numRectAreaLights),E.push(S.numDirLightShadows),E.push(S.numPointLightShadows),E.push(S.numSpotLightShadows),E.push(S.numSpotLightShadowsWithMaps),E.push(S.numLightProbes),E.push(S.shadowMapType),E.push(S.toneMapping),E.push(S.numClippingPlanes),E.push(S.numClipIntersection),E.push(S.depthPacking)}function M(E,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),S.gradientMap&&o.enable(22),E.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),E.push(o.mask)}function b(E){let S=x[E.type],P;if(S){let Y=ui[S];P=Nu.clone(Y.uniforms)}else P=E.uniforms;return P}function D(E,S){let P;for(let Y=0,X=h.length;Y<X;Y++){let G=h[Y];if(G.cacheKey===S){P=G,++P.usedTimes;break}}return P===void 0&&(P=new Sg(t,S,E,n),h.push(P)),P}function U(E){if(--E.usedTimes===0){let S=h.indexOf(E);h[S]=h[h.length-1],h.pop(),E.destroy()}}function A(E){l.remove(E)}function B(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:b,acquireProgram:D,releaseProgram:U,releaseShaderCache:A,programs:h,dispose:B}}function Ag(){let t=new WeakMap;function e(s){return t.has(s)}function i(s){let o=t.get(s);return o===void 0&&(o={},t.set(s,o)),o}function r(s){t.delete(s)}function a(s,o,l){t.get(s)[o]=l}function n(){t=new WeakMap}return{has:e,get:i,remove:r,update:a,dispose:n}}function Rg(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function tc(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function ic(){let t=[],e=0,i=[],r=[],a=[];function n(){e=0,i.length=0,r.length=0,a.length=0}function s(u,d,p,x,v,m){let f=t[e];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:x,renderOrder:u.renderOrder,z:v,group:m},t[e]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=x,f.renderOrder=u.renderOrder,f.z=v,f.group=m),e++,f}function o(u,d,p,x,v,m){let f=s(u,d,p,x,v,m);p.transmission>0?r.push(f):p.transparent===!0?a.push(f):i.push(f)}function l(u,d,p,x,v,m){let f=s(u,d,p,x,v,m);p.transmission>0?r.unshift(f):p.transparent===!0?a.unshift(f):i.unshift(f)}function c(u,d){i.length>1&&i.sort(u||Rg),r.length>1&&r.sort(d||tc),a.length>1&&a.sort(d||tc)}function h(){for(let u=e,d=t.length;u<d;u++){let p=t[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:i,transmissive:r,transparent:a,init:n,push:o,unshift:l,finish:h,sort:c}}function Cg(){let t=new WeakMap;function e(r,a){let n=t.get(r),s;return n===void 0?(s=new ic,t.set(r,[s])):a>=n.length?(s=new ic,n.push(s)):s=n[a],s}function i(){t=new WeakMap}return{get:e,dispose:i}}function Pg(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new W,color:new it};break;case"SpotLight":i={position:new W,direction:new W,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new W,color:new it,distance:0,decay:0};break;case"HemisphereLight":i={direction:new W,skyColor:new it,groundColor:new it};break;case"RectAreaLight":i={color:new it,position:new W,halfWidth:new W,halfHeight:new W};break}return t[e.id]=i,i}}}function Ug(){let t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=i,i}}}var Lg=0;function Ig(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function Dg(t){let e=new Pg,i=Ug(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)r.probe.push(new W);let a=new W,n=new Ct,s=new Ct;function o(c){let h=0,u=0,d=0;for(let E=0;E<9;E++)r.probe[E].set(0,0,0);let p=0,x=0,v=0,m=0,f=0,w=0,M=0,b=0,D=0,U=0,A=0;c.sort(Ig);for(let E=0,S=c.length;E<S;E++){let P=c[E],Y=P.color,X=P.intensity,G=P.distance,y=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)h+=Y.r*X,u+=Y.g*X,d+=Y.b*X;else if(P.isLightProbe){for(let R=0;R<9;R++)r.probe[R].addScaledVector(P.sh.coefficients[R],X);A++}else if(P.isDirectionalLight){let R=e.get(P);if(R.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let z=P.shadow,F=i.get(P);F.shadowIntensity=z.intensity,F.shadowBias=z.bias,F.shadowNormalBias=z.normalBias,F.shadowRadius=z.radius,F.shadowMapSize=z.mapSize,r.directionalShadow[p]=F,r.directionalShadowMap[p]=y,r.directionalShadowMatrix[p]=P.shadow.matrix,w++}r.directional[p]=R,p++}else if(P.isSpotLight){let R=e.get(P);R.position.setFromMatrixPosition(P.matrixWorld),R.color.copy(Y).multiplyScalar(X),R.distance=G,R.coneCos=Math.cos(P.angle),R.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),R.decay=P.decay,r.spot[v]=R;let z=P.shadow;if(P.map&&(r.spotLightMap[D]=P.map,D++,z.updateMatrices(P),P.castShadow&&U++),r.spotLightMatrix[v]=z.matrix,P.castShadow){let F=i.get(P);F.shadowIntensity=z.intensity,F.shadowBias=z.bias,F.shadowNormalBias=z.normalBias,F.shadowRadius=z.radius,F.shadowMapSize=z.mapSize,r.spotShadow[v]=F,r.spotShadowMap[v]=y,b++}v++}else if(P.isRectAreaLight){let R=e.get(P);R.color.copy(Y).multiplyScalar(X),R.halfWidth.set(P.width*.5,0,0),R.halfHeight.set(0,P.height*.5,0),r.rectArea[m]=R,m++}else if(P.isPointLight){let R=e.get(P);if(R.color.copy(P.color).multiplyScalar(P.intensity),R.distance=P.distance,R.decay=P.decay,P.castShadow){let z=P.shadow,F=i.get(P);F.shadowIntensity=z.intensity,F.shadowBias=z.bias,F.shadowNormalBias=z.normalBias,F.shadowRadius=z.radius,F.shadowMapSize=z.mapSize,F.shadowCameraNear=z.camera.near,F.shadowCameraFar=z.camera.far,r.pointShadow[x]=F,r.pointShadowMap[x]=y,r.pointShadowMatrix[x]=P.shadow.matrix,M++}r.point[x]=R,x++}else if(P.isHemisphereLight){let R=e.get(P);R.skyColor.copy(P.color).multiplyScalar(X),R.groundColor.copy(P.groundColor).multiplyScalar(X),r.hemi[f]=R,f++}}m>0&&(t.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=ce.LTC_FLOAT_1,r.rectAreaLTC2=ce.LTC_FLOAT_2):(r.rectAreaLTC1=ce.LTC_HALF_1,r.rectAreaLTC2=ce.LTC_HALF_2)),r.ambient[0]=h,r.ambient[1]=u,r.ambient[2]=d;let B=r.hash;(B.directionalLength!==p||B.pointLength!==x||B.spotLength!==v||B.rectAreaLength!==m||B.hemiLength!==f||B.numDirectionalShadows!==w||B.numPointShadows!==M||B.numSpotShadows!==b||B.numSpotMaps!==D||B.numLightProbes!==A)&&(r.directional.length=p,r.spot.length=v,r.rectArea.length=m,r.point.length=x,r.hemi.length=f,r.directionalShadow.length=w,r.directionalShadowMap.length=w,r.pointShadow.length=M,r.pointShadowMap.length=M,r.spotShadow.length=b,r.spotShadowMap.length=b,r.directionalShadowMatrix.length=w,r.pointShadowMatrix.length=M,r.spotLightMatrix.length=b+D-U,r.spotLightMap.length=D,r.numSpotLightShadowsWithMaps=U,r.numLightProbes=A,B.directionalLength=p,B.pointLength=x,B.spotLength=v,B.rectAreaLength=m,B.hemiLength=f,B.numDirectionalShadows=w,B.numPointShadows=M,B.numSpotShadows=b,B.numSpotMaps=D,B.numLightProbes=A,r.version=Lg++)}function l(c,h){let u=0,d=0,p=0,x=0,v=0,m=h.matrixWorldInverse;for(let f=0,w=c.length;f<w;f++){let M=c[f];if(M.isDirectionalLight){let b=r.directional[u];b.direction.setFromMatrixPosition(M.matrixWorld),a.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(a),b.direction.transformDirection(m),u++}else if(M.isSpotLight){let b=r.spot[p];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(M.matrixWorld),a.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(a),b.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let b=r.rectArea[x];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(m),s.identity(),n.copy(M.matrixWorld),n.premultiply(m),s.extractRotation(n),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(s),b.halfHeight.applyMatrix4(s),x++}else if(M.isPointLight){let b=r.point[d];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let b=r.hemi[v];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:r}}function rc(t){let e=new Dg(t),i=[],r=[];function a(h){c.camera=h,i.length=0,r.length=0}function n(h){i.push(h)}function s(h){r.push(h)}function o(){e.setup(i)}function l(h){e.setupView(i,h)}let c={lightsArray:i,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:a,state:c,setupLights:o,setupLightsView:l,pushLight:n,pushShadow:s}}function Ng(t){let e=new WeakMap;function i(a,n=0){let s=e.get(a),o;return s===void 0?(o=new rc(t),e.set(a,[o])):n>=s.length?(o=new rc(t),s.push(o)):o=s[n],o}function r(){e=new WeakMap}return{get:i,dispose:r}}var Og=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function kg(t,e,i){let r=new Nc,a=new st,n=new st,s=new _t,o=new Wu({depthPacking:ru}),l=new Xu,c={},h=i.maxTextureSize,u={[Yi]:Nt,[Nt]:Yi,[bi]:bi},d=new fi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:Og,fragmentShader:Fg}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let x=new _r;x.setAttribute("position",new Yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ii(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ac;let f=this.type;this.render=function(U,A,B){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||U.length===0)return;let E=t.getRenderTarget(),S=t.getActiveCubeFace(),P=t.getActiveMipmapLevel(),Y=t.state;Y.setBlending(Xi),Y.buffers.depth.getReversed()===!0?Y.buffers.color.setClear(0,0,0,0):Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let X=f!==Ti&&this.type===Ti,G=f===Ti&&this.type!==Ti;for(let y=0,R=U.length;y<R;y++){let z=U[y],F=z.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;a.copy(F.mapSize);let Z=F.getFrameExtents();if(a.multiply(Z),n.copy(F.mapSize),(a.x>h||a.y>h)&&(a.x>h&&(n.x=Math.floor(h/Z.x),a.x=n.x*Z.x,F.mapSize.x=n.x),a.y>h&&(n.y=Math.floor(h/Z.y),a.y=n.y*Z.y,F.mapSize.y=n.y)),F.map===null||X===!0||G===!0){let Te=this.type!==Ti?{minFilter:ri,magFilter:ri}:{};F.map!==null&&F.map.dispose(),F.map=new gr(a.x,a.y,Te),F.map.texture.name=z.name+".shadowMap",F.camera.updateProjectionMatrix()}t.setRenderTarget(F.map),t.clear();let J=F.getViewportCount();for(let Te=0;Te<J;Te++){let Ue=F.getViewport(Te);s.set(n.x*Ue.x,n.y*Ue.y,n.x*Ue.z,n.y*Ue.w),Y.viewport(s),F.updateMatrices(z,Te),r=F.getFrustum(),b(A,B,F.camera,z,this.type)}F.isPointLightShadow!==!0&&this.type===Ti&&w(F,B),F.needsUpdate=!1}f=this.type,m.needsUpdate=!1,t.setRenderTarget(E,S,P)};function w(U,A){let B=e.update(v);d.defines.VSM_SAMPLES!==U.blurSamples&&(d.defines.VSM_SAMPLES=U.blurSamples,p.defines.VSM_SAMPLES=U.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),U.mapPass===null&&(U.mapPass=new gr(a.x,a.y)),d.uniforms.shadow_pass.value=U.map.texture,d.uniforms.resolution.value=U.mapSize,d.uniforms.radius.value=U.radius,t.setRenderTarget(U.mapPass),t.clear(),t.renderBufferDirect(A,null,B,d,v,null),p.uniforms.shadow_pass.value=U.mapPass.texture,p.uniforms.resolution.value=U.mapSize,p.uniforms.radius.value=U.radius,t.setRenderTarget(U.map),t.clear(),t.renderBufferDirect(A,null,B,p,v,null)}function M(U,A,B,E){let S=null,P=B.isPointLight===!0?U.customDistanceMaterial:U.customDepthMaterial;if(P!==void 0)S=P;else if(S=B.isPointLight===!0?l:o,t.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let Y=S.uuid,X=A.uuid,G=c[Y];G===void 0&&(G={},c[Y]=G);let y=G[X];y===void 0&&(y=S.clone(),G[X]=y,A.addEventListener("dispose",D)),S=y}if(S.visible=A.visible,S.wireframe=A.wireframe,E===Ti?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:u[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,B.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let Y=t.properties.get(S);Y.light=B}return S}function b(U,A,B,E,S){if(U.visible===!1)return;if(U.layers.test(A.layers)&&(U.isMesh||U.isLine||U.isPoints)&&(U.castShadow||U.receiveShadow&&S===Ti)&&(!U.frustumCulled||r.intersectsObject(U))){U.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,U.matrixWorld);let Y=e.update(U),X=U.material;if(Array.isArray(X)){let G=Y.groups;for(let y=0,R=G.length;y<R;y++){let z=G[y],F=X[z.materialIndex];if(F&&F.visible){let Z=M(U,F,E,S);U.onBeforeShadow(t,U,A,B,Y,Z,z),t.renderBufferDirect(B,null,Y,Z,U,z),U.onAfterShadow(t,U,A,B,Y,Z,z)}}}else if(X.visible){let G=M(U,X,E,S);U.onBeforeShadow(t,U,A,B,Y,G,null),t.renderBufferDirect(B,null,Y,G,U,null),U.onAfterShadow(t,U,A,B,Y,G,null)}}let P=U.children;for(let Y=0,X=P.length;Y<X;Y++)b(P[Y],A,B,E,S)}function D(U){U.target.removeEventListener("dispose",D);for(let A in c){let B=c[A],E=U.target.uuid;E in B&&(B[E].dispose(),delete B[E])}}}var Bg={[xs]:ys,[Ms]:Ts,[Ss]:bs,[Yr]:Es,[ys]:xs,[Ts]:Ms,[bs]:Ss,[Es]:Yr};function zg(t,e){function i(){let L=!1,ue=new _t,oe=null,Me=new _t(0,0,0,0);return{setMask:function(ie){oe!==ie&&!L&&(t.colorMask(ie,ie,ie,ie),oe=ie)},setLocked:function(ie){L=ie},setClear:function(ie,$,_e,Pe,mt){mt===!0&&(ie*=Pe,$*=Pe,_e*=Pe),ue.set(ie,$,_e,Pe),Me.equals(ue)===!1&&(t.clearColor(ie,$,_e,Pe),Me.copy(ue))},reset:function(){L=!1,oe=null,Me.set(-1,0,0,0)}}}function r(){let L=!1,ue=!1,oe=null,Me=null,ie=null;return{setReversed:function($){if(ue!==$){let _e=e.get("EXT_clip_control");$?_e.clipControlEXT(_e.LOWER_LEFT_EXT,_e.ZERO_TO_ONE_EXT):_e.clipControlEXT(_e.LOWER_LEFT_EXT,_e.NEGATIVE_ONE_TO_ONE_EXT),ue=$;let Pe=ie;ie=null,this.setClear(Pe)}},getReversed:function(){return ue},setTest:function($){$?ne(t.DEPTH_TEST):ee(t.DEPTH_TEST)},setMask:function($){oe!==$&&!L&&(t.depthMask($),oe=$)},setFunc:function($){if(ue&&($=Bg[$]),Me!==$){switch($){case xs:t.depthFunc(t.NEVER);break;case ys:t.depthFunc(t.ALWAYS);break;case Ms:t.depthFunc(t.LESS);break;case Yr:t.depthFunc(t.LEQUAL);break;case Ss:t.depthFunc(t.EQUAL);break;case Es:t.depthFunc(t.GEQUAL);break;case Ts:t.depthFunc(t.GREATER);break;case bs:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}Me=$}},setLocked:function($){L=$},setClear:function($){ie!==$&&(ue&&($=1-$),t.clearDepth($),ie=$)},reset:function(){L=!1,oe=null,Me=null,ie=null,ue=!1}}}function a(){let L=!1,ue=null,oe=null,Me=null,ie=null,$=null,_e=null,Pe=null,mt=null;return{setTest:function(et){L||(et?ne(t.STENCIL_TEST):ee(t.STENCIL_TEST))},setMask:function(et){ue!==et&&!L&&(t.stencilMask(et),ue=et)},setFunc:function(et,oi,li){(oe!==et||Me!==oi||ie!==li)&&(t.stencilFunc(et,oi,li),oe=et,Me=oi,ie=li)},setOp:function(et,oi,li){($!==et||_e!==oi||Pe!==li)&&(t.stencilOp(et,oi,li),$=et,_e=oi,Pe=li)},setLocked:function(et){L=et},setClear:function(et){mt!==et&&(t.clearStencil(et),mt=et)},reset:function(){L=!1,ue=null,oe=null,Me=null,ie=null,$=null,_e=null,Pe=null,mt=null}}}let n=new i,s=new r,o=new a,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,p=[],x=null,v=!1,m=null,f=null,w=null,M=null,b=null,D=null,U=null,A=new it(0,0,0),B=0,E=!1,S=null,P=null,Y=null,X=null,G=null,y=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS),R=!1,z=0,F=t.getParameter(t.VERSION);F.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(F)[1]),R=z>=1):F.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),R=z>=2);let Z=null,J={},Te=t.getParameter(t.SCISSOR_BOX),Ue=t.getParameter(t.VIEWPORT),Be=new _t().fromArray(Te),ye=new _t().fromArray(Ue);function j(L,ue,oe,Me){let ie=new Uint8Array(4),$=t.createTexture();t.bindTexture(L,$),t.texParameteri(L,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(L,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let _e=0;_e<oe;_e++)L===t.TEXTURE_3D||L===t.TEXTURE_2D_ARRAY?t.texImage3D(ue,0,t.RGBA,1,1,Me,0,t.RGBA,t.UNSIGNED_BYTE,ie):t.texImage2D(ue+_e,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,ie);return $}let re={};re[t.TEXTURE_2D]=j(t.TEXTURE_2D,t.TEXTURE_2D,1),re[t.TEXTURE_CUBE_MAP]=j(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[t.TEXTURE_2D_ARRAY]=j(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),re[t.TEXTURE_3D]=j(t.TEXTURE_3D,t.TEXTURE_3D,1,1),n.setClear(0,0,0,1),s.setClear(1),o.setClear(0),ne(t.DEPTH_TEST),s.setFunc(Yr),be(!1),ct(sl),ne(t.CULL_FACE),Ge(Xi);function ne(L){h[L]!==!0&&(t.enable(L),h[L]=!0)}function ee(L){h[L]!==!1&&(t.disable(L),h[L]=!1)}function le(L,ue){return u[L]!==ue?(t.bindFramebuffer(L,ue),u[L]=ue,L===t.DRAW_FRAMEBUFFER&&(u[t.FRAMEBUFFER]=ue),L===t.FRAMEBUFFER&&(u[t.DRAW_FRAMEBUFFER]=ue),!0):!1}function fe(L,ue){let oe=p,Me=!1;if(L){oe=d.get(ue),oe===void 0&&(oe=[],d.set(ue,oe));let ie=L.textures;if(oe.length!==ie.length||oe[0]!==t.COLOR_ATTACHMENT0){for(let $=0,_e=ie.length;$<_e;$++)oe[$]=t.COLOR_ATTACHMENT0+$;oe.length=ie.length,Me=!0}}else oe[0]!==t.BACK&&(oe[0]=t.BACK,Me=!0);Me&&t.drawBuffers(oe)}function $e(L){return x!==L?(t.useProgram(L),x=L,!0):!1}let C={[hr]:t.FUNC_ADD,[Ch]:t.FUNC_SUBTRACT,[Ph]:t.FUNC_REVERSE_SUBTRACT};C[Uh]=t.MIN,C[Lh]=t.MAX;let je={[Ih]:t.ZERO,[Dh]:t.ONE,[Nh]:t.SRC_COLOR,[vs]:t.SRC_ALPHA,[Hh]:t.SRC_ALPHA_SATURATE,[Bh]:t.DST_COLOR,[Fh]:t.DST_ALPHA,[Oh]:t.ONE_MINUS_SRC_COLOR,[_s]:t.ONE_MINUS_SRC_ALPHA,[zh]:t.ONE_MINUS_DST_COLOR,[kh]:t.ONE_MINUS_DST_ALPHA,[Vh]:t.CONSTANT_COLOR,[Gh]:t.ONE_MINUS_CONSTANT_COLOR,[Wh]:t.CONSTANT_ALPHA,[Xh]:t.ONE_MINUS_CONSTANT_ALPHA};function Ge(L,ue,oe,Me,ie,$,_e,Pe,mt,et){if(L===Xi){v===!0&&(ee(t.BLEND),v=!1);return}if(v===!1&&(ne(t.BLEND),v=!0),L!==Rh){if(L!==m||et!==E){if((f!==hr||b!==hr)&&(t.blendEquation(t.FUNC_ADD),f=hr,b=hr),et)switch(L){case Xr:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case ol:t.blendFunc(t.ONE,t.ONE);break;case ll:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case cl:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Xr:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case ol:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case ll:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case cl:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}w=null,M=null,D=null,U=null,A.set(0,0,0),B=0,m=L,E=et}return}ie=ie||ue,$=$||oe,_e=_e||Me,(ue!==f||ie!==b)&&(t.blendEquationSeparate(C[ue],C[ie]),f=ue,b=ie),(oe!==w||Me!==M||$!==D||_e!==U)&&(t.blendFuncSeparate(je[oe],je[Me],je[$],je[_e]),w=oe,M=Me,D=$,U=_e),(Pe.equals(A)===!1||mt!==B)&&(t.blendColor(Pe.r,Pe.g,Pe.b,mt),A.copy(Pe),B=mt),m=L,E=!1}function rt(L,ue){L.side===bi?ee(t.CULL_FACE):ne(t.CULL_FACE);let oe=L.side===Nt;ue&&(oe=!oe),be(oe),L.blending===Xr&&L.transparent===!1?Ge(Xi):Ge(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),s.setFunc(L.depthFunc),s.setTest(L.depthTest),s.setMask(L.depthWrite),n.setMask(L.colorWrite);let Me=L.stencilWrite;o.setTest(Me),Me&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),Ce(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ne(t.SAMPLE_ALPHA_TO_COVERAGE):ee(t.SAMPLE_ALPHA_TO_COVERAGE)}function be(L){S!==L&&(L?t.frontFace(t.CW):t.frontFace(t.CCW),S=L)}function ct(L){L!==bh?(ne(t.CULL_FACE),L!==P&&(L===sl?t.cullFace(t.BACK):L===wh?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):ee(t.CULL_FACE),P=L}function Re(L){L!==Y&&(R&&t.lineWidth(L),Y=L)}function Ce(L,ue,oe){L?(ne(t.POLYGON_OFFSET_FILL),(X!==ue||G!==oe)&&(t.polygonOffset(ue,oe),X=ue,G=oe)):ee(t.POLYGON_OFFSET_FILL)}function Et(L){L?ne(t.SCISSOR_TEST):ee(t.SCISSOR_TEST)}function Mt(L){L===void 0&&(L=t.TEXTURE0+y-1),Z!==L&&(t.activeTexture(L),Z=L)}function pt(L,ue,oe){oe===void 0&&(Z===null?oe=t.TEXTURE0+y-1:oe=Z);let Me=J[oe];Me===void 0&&(Me={type:void 0,texture:void 0},J[oe]=Me),(Me.type!==L||Me.texture!==ue)&&(Z!==oe&&(t.activeTexture(oe),Z=oe),t.bindTexture(L,ue||re[L]),Me.type=L,Me.texture=ue)}function T(){let L=J[Z];L!==void 0&&L.type!==void 0&&(t.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function g(){try{t.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function k(){try{t.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function K(){try{t.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Q(){try{t.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function q(){try{t.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ve(){try{t.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function se(){try{t.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Se(){try{t.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function we(){try{t.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ae(){try{t.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function he(L){Be.equals(L)===!1&&(t.scissor(L.x,L.y,L.z,L.w),Be.copy(L))}function Le(L){ye.equals(L)===!1&&(t.viewport(L.x,L.y,L.z,L.w),ye.copy(L))}function Ae(L,ue){let oe=c.get(ue);oe===void 0&&(oe=new WeakMap,c.set(ue,oe));let Me=oe.get(L);Me===void 0&&(Me=t.getUniformBlockIndex(ue,L.name),oe.set(L,Me))}function de(L,ue){let oe=c.get(ue).get(L);l.get(ue)!==oe&&(t.uniformBlockBinding(ue,oe,L.__bindingPointIndex),l.set(ue,oe))}function ze(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),s.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),h={},Z=null,J={},u={},d=new WeakMap,p=[],x=null,v=!1,m=null,f=null,w=null,M=null,b=null,D=null,U=null,A=new it(0,0,0),B=0,E=!1,S=null,P=null,Y=null,X=null,G=null,Be.set(0,0,t.canvas.width,t.canvas.height),ye.set(0,0,t.canvas.width,t.canvas.height),n.reset(),s.reset(),o.reset()}return{buffers:{color:n,depth:s,stencil:o},enable:ne,disable:ee,bindFramebuffer:le,drawBuffers:fe,useProgram:$e,setBlending:Ge,setMaterial:rt,setFlipSided:be,setCullFace:ct,setLineWidth:Re,setPolygonOffset:Ce,setScissorTest:Et,activeTexture:Mt,bindTexture:pt,unbindTexture:T,compressedTexImage2D:g,compressedTexImage3D:k,texImage2D:we,texImage3D:ae,updateUBOMapping:Ae,uniformBlockBinding:de,texStorage2D:se,texStorage3D:Se,texSubImage2D:K,texSubImage3D:Q,compressedTexSubImage2D:q,compressedTexSubImage3D:ve,scissor:he,viewport:Le,reset:ze}}function Hg(t,e,i,r,a,n,s){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new st,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(T,g){return p?new OffscreenCanvas(T,g):vn("canvas")}function v(T,g,k){let K=1,Q=pt(T);if((Q.width>k||Q.height>k)&&(K=k/Math.max(Q.width,Q.height)),K<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let q=Math.floor(K*Q.width),ve=Math.floor(K*Q.height);u===void 0&&(u=x(q,ve));let se=g?x(q,ve):u;return se.width=q,se.height=ve,se.getContext("2d").drawImage(T,0,0,q,ve),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+q+"x"+ve+")."),se}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),T;return T}function m(T){return T.generateMipmaps}function f(T){t.generateMipmap(T)}function w(T){return T.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?t.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function M(T,g,k,K,Q=!1){if(T!==null){if(t[T]!==void 0)return t[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let q=g;if(g===t.RED&&(k===t.FLOAT&&(q=t.R32F),k===t.HALF_FLOAT&&(q=t.R16F),k===t.UNSIGNED_BYTE&&(q=t.R8)),g===t.RED_INTEGER&&(k===t.UNSIGNED_BYTE&&(q=t.R8UI),k===t.UNSIGNED_SHORT&&(q=t.R16UI),k===t.UNSIGNED_INT&&(q=t.R32UI),k===t.BYTE&&(q=t.R8I),k===t.SHORT&&(q=t.R16I),k===t.INT&&(q=t.R32I)),g===t.RG&&(k===t.FLOAT&&(q=t.RG32F),k===t.HALF_FLOAT&&(q=t.RG16F),k===t.UNSIGNED_BYTE&&(q=t.RG8)),g===t.RG_INTEGER&&(k===t.UNSIGNED_BYTE&&(q=t.RG8UI),k===t.UNSIGNED_SHORT&&(q=t.RG16UI),k===t.UNSIGNED_INT&&(q=t.RG32UI),k===t.BYTE&&(q=t.RG8I),k===t.SHORT&&(q=t.RG16I),k===t.INT&&(q=t.RG32I)),g===t.RGB_INTEGER&&(k===t.UNSIGNED_BYTE&&(q=t.RGB8UI),k===t.UNSIGNED_SHORT&&(q=t.RGB16UI),k===t.UNSIGNED_INT&&(q=t.RGB32UI),k===t.BYTE&&(q=t.RGB8I),k===t.SHORT&&(q=t.RGB16I),k===t.INT&&(q=t.RGB32I)),g===t.RGBA_INTEGER&&(k===t.UNSIGNED_BYTE&&(q=t.RGBA8UI),k===t.UNSIGNED_SHORT&&(q=t.RGBA16UI),k===t.UNSIGNED_INT&&(q=t.RGBA32UI),k===t.BYTE&&(q=t.RGBA8I),k===t.SHORT&&(q=t.RGBA16I),k===t.INT&&(q=t.RGBA32I)),g===t.RGB&&(k===t.UNSIGNED_INT_5_9_9_9_REV&&(q=t.RGB9_E5),k===t.UNSIGNED_INT_10F_11F_11F_REV&&(q=t.R11F_G11F_B10F)),g===t.RGBA){let ve=Q?mn:qe.getTransfer(K);k===t.FLOAT&&(q=t.RGBA32F),k===t.HALF_FLOAT&&(q=t.RGBA16F),k===t.UNSIGNED_BYTE&&(q=ve===tt?t.SRGB8_ALPHA8:t.RGBA8),k===t.UNSIGNED_SHORT_4_4_4_4&&(q=t.RGBA4),k===t.UNSIGNED_SHORT_5_5_5_1&&(q=t.RGB5_A1)}return(q===t.R16F||q===t.R32F||q===t.RG16F||q===t.RG32F||q===t.RGBA16F||q===t.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function b(T,g){let k;return T?g===null||g===mr||g===va?k=t.DEPTH24_STENCIL8:g===wi?k=t.DEPTH32F_STENCIL8:g===ga&&(k=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===mr||g===va?k=t.DEPTH_COMPONENT24:g===wi?k=t.DEPTH_COMPONENT32F:g===ga&&(k=t.DEPTH_COMPONENT16),k}function D(T,g){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==ri&&T.minFilter!==zt?Math.log2(Math.max(g.width,g.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?g.mipmaps.length:1}function U(T){let g=T.target;g.removeEventListener("dispose",U),B(g),g.isVideoTexture&&h.delete(g)}function A(T){let g=T.target;g.removeEventListener("dispose",A),S(g)}function B(T){let g=r.get(T);if(g.__webglInit===void 0)return;let k=T.source,K=d.get(k);if(K){let Q=K[g.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&E(T),Object.keys(K).length===0&&d.delete(k)}r.remove(T)}function E(T){let g=r.get(T);t.deleteTexture(g.__webglTexture);let k=T.source,K=d.get(k);delete K[g.__cacheKey],s.memory.textures--}function S(T){let g=r.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),r.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(g.__webglFramebuffer[K]))for(let Q=0;Q<g.__webglFramebuffer[K].length;Q++)t.deleteFramebuffer(g.__webglFramebuffer[K][Q]);else t.deleteFramebuffer(g.__webglFramebuffer[K]);g.__webglDepthbuffer&&t.deleteRenderbuffer(g.__webglDepthbuffer[K])}else{if(Array.isArray(g.__webglFramebuffer))for(let K=0;K<g.__webglFramebuffer.length;K++)t.deleteFramebuffer(g.__webglFramebuffer[K]);else t.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&t.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&t.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let K=0;K<g.__webglColorRenderbuffer.length;K++)g.__webglColorRenderbuffer[K]&&t.deleteRenderbuffer(g.__webglColorRenderbuffer[K]);g.__webglDepthRenderbuffer&&t.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let k=T.textures;for(let K=0,Q=k.length;K<Q;K++){let q=r.get(k[K]);q.__webglTexture&&(t.deleteTexture(q.__webglTexture),s.memory.textures--),r.remove(k[K])}r.remove(T)}let P=0;function Y(){P=0}function X(){let T=P;return T>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+a.maxTextures),P+=1,T}function G(T){let g=[];return g.push(T.wrapS),g.push(T.wrapT),g.push(T.wrapR||0),g.push(T.magFilter),g.push(T.minFilter),g.push(T.anisotropy),g.push(T.internalFormat),g.push(T.format),g.push(T.type),g.push(T.generateMipmaps),g.push(T.premultiplyAlpha),g.push(T.flipY),g.push(T.unpackAlignment),g.push(T.colorSpace),g.join()}function y(T,g){let k=r.get(T);if(T.isVideoTexture&&Et(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&k.__version!==T.version){let K=T.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{re(k,T,g);return}}else T.isExternalTexture&&(k.__webglTexture=T.sourceTexture?T.sourceTexture:null);i.bindTexture(t.TEXTURE_2D,k.__webglTexture,t.TEXTURE0+g)}function R(T,g){let k=r.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&k.__version!==T.version){re(k,T,g);return}i.bindTexture(t.TEXTURE_2D_ARRAY,k.__webglTexture,t.TEXTURE0+g)}function z(T,g){let k=r.get(T);if(T.isRenderTargetTexture===!1&&T.version>0&&k.__version!==T.version){re(k,T,g);return}i.bindTexture(t.TEXTURE_3D,k.__webglTexture,t.TEXTURE0+g)}function F(T,g){let k=r.get(T);if(T.version>0&&k.__version!==T.version){ne(k,T,g);return}i.bindTexture(t.TEXTURE_CUBE_MAP,k.__webglTexture,t.TEXTURE0+g)}let Z={[Rs]:t.REPEAT,[dr]:t.CLAMP_TO_EDGE,[Cs]:t.MIRRORED_REPEAT},J={[ri]:t.NEAREST,[tu]:t.NEAREST_MIPMAP_NEAREST,[Fa]:t.NEAREST_MIPMAP_LINEAR,[zt]:t.LINEAR,[Bn]:t.LINEAR_MIPMAP_NEAREST,[fr]:t.LINEAR_MIPMAP_LINEAR},Te={[su]:t.NEVER,[du]:t.ALWAYS,[ou]:t.LESS,[mc]:t.LEQUAL,[lu]:t.EQUAL,[uu]:t.GEQUAL,[cu]:t.GREATER,[hu]:t.NOTEQUAL};function Ue(T,g){if(g.type===wi&&e.has("OES_texture_float_linear")===!1&&(g.magFilter===zt||g.magFilter===Bn||g.magFilter===Fa||g.magFilter===fr||g.minFilter===zt||g.minFilter===Bn||g.minFilter===Fa||g.minFilter===fr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(T,t.TEXTURE_WRAP_S,Z[g.wrapS]),t.texParameteri(T,t.TEXTURE_WRAP_T,Z[g.wrapT]),(T===t.TEXTURE_3D||T===t.TEXTURE_2D_ARRAY)&&t.texParameteri(T,t.TEXTURE_WRAP_R,Z[g.wrapR]),t.texParameteri(T,t.TEXTURE_MAG_FILTER,J[g.magFilter]),t.texParameteri(T,t.TEXTURE_MIN_FILTER,J[g.minFilter]),g.compareFunction&&(t.texParameteri(T,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(T,t.TEXTURE_COMPARE_FUNC,Te[g.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===ri||g.minFilter!==Fa&&g.minFilter!==fr||g.type===wi&&e.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||r.get(g).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");t.texParameterf(T,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,a.getMaxAnisotropy())),r.get(g).__currentAnisotropy=g.anisotropy}}}function Be(T,g){let k=!1;T.__webglInit===void 0&&(T.__webglInit=!0,g.addEventListener("dispose",U));let K=g.source,Q=d.get(K);Q===void 0&&(Q={},d.set(K,Q));let q=G(g);if(q!==T.__cacheKey){Q[q]===void 0&&(Q[q]={texture:t.createTexture(),usedTimes:0},s.memory.textures++,k=!0),Q[q].usedTimes++;let ve=Q[T.__cacheKey];ve!==void 0&&(Q[T.__cacheKey].usedTimes--,ve.usedTimes===0&&E(g)),T.__cacheKey=q,T.__webglTexture=Q[q].texture}return k}function ye(T,g,k){return Math.floor(Math.floor(T/k)/g)}function j(T,g,k,K){let Q=T.updateRanges;if(Q.length===0)i.texSubImage2D(t.TEXTURE_2D,0,0,0,g.width,g.height,k,K,g.data);else{Q.sort((we,ae)=>we.start-ae.start);let q=0;for(let we=1;we<Q.length;we++){let ae=Q[q],he=Q[we],Le=ae.start+ae.count,Ae=ye(he.start,g.width,4),de=ye(ae.start,g.width,4);he.start<=Le+1&&Ae===de&&ye(he.start+he.count-1,g.width,4)===Ae?ae.count=Math.max(ae.count,he.start+he.count-ae.start):(++q,Q[q]=he)}Q.length=q+1;let ve=t.getParameter(t.UNPACK_ROW_LENGTH),se=t.getParameter(t.UNPACK_SKIP_PIXELS),Se=t.getParameter(t.UNPACK_SKIP_ROWS);t.pixelStorei(t.UNPACK_ROW_LENGTH,g.width);for(let we=0,ae=Q.length;we<ae;we++){let he=Q[we],Le=Math.floor(he.start/4),Ae=Math.ceil(he.count/4),de=Le%g.width,ze=Math.floor(Le/g.width),L=Ae;t.pixelStorei(t.UNPACK_SKIP_PIXELS,de),t.pixelStorei(t.UNPACK_SKIP_ROWS,ze),i.texSubImage2D(t.TEXTURE_2D,0,de,ze,L,1,k,K,g.data)}T.clearUpdateRanges(),t.pixelStorei(t.UNPACK_ROW_LENGTH,ve),t.pixelStorei(t.UNPACK_SKIP_PIXELS,se),t.pixelStorei(t.UNPACK_SKIP_ROWS,Se)}}function re(T,g,k){let K=t.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(K=t.TEXTURE_2D_ARRAY),g.isData3DTexture&&(K=t.TEXTURE_3D);let Q=Be(T,g),q=g.source;i.bindTexture(K,T.__webglTexture,t.TEXTURE0+k);let ve=r.get(q);if(q.version!==ve.__version||Q===!0){i.activeTexture(t.TEXTURE0+k);let se=qe.getPrimaries(qe.workingColorSpace),Se=g.colorSpace===Wi?null:qe.getPrimaries(g.colorSpace),we=g.colorSpace===Wi||se===Se?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,g.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,g.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,we);let ae=v(g.image,!1,a.maxTextureSize);ae=Mt(g,ae);let he=n.convert(g.format,g.colorSpace),Le=n.convert(g.type),Ae=M(g.internalFormat,he,Le,g.colorSpace,g.isVideoTexture);Ue(K,g);let de,ze=g.mipmaps,L=g.isVideoTexture!==!0,ue=ve.__version===void 0||Q===!0,oe=q.dataReady,Me=D(g,ae);if(g.isDepthTexture)Ae=b(g.format===xa,g.type),ue&&(L?i.texStorage2D(t.TEXTURE_2D,1,Ae,ae.width,ae.height):i.texImage2D(t.TEXTURE_2D,0,Ae,ae.width,ae.height,0,he,Le,null));else if(g.isDataTexture)if(ze.length>0){L&&ue&&i.texStorage2D(t.TEXTURE_2D,Me,Ae,ze[0].width,ze[0].height);for(let ie=0,$=ze.length;ie<$;ie++)de=ze[ie],L?oe&&i.texSubImage2D(t.TEXTURE_2D,ie,0,0,de.width,de.height,he,Le,de.data):i.texImage2D(t.TEXTURE_2D,ie,Ae,de.width,de.height,0,he,Le,de.data);g.generateMipmaps=!1}else L?(ue&&i.texStorage2D(t.TEXTURE_2D,Me,Ae,ae.width,ae.height),oe&&j(g,ae,he,Le)):i.texImage2D(t.TEXTURE_2D,0,Ae,ae.width,ae.height,0,he,Le,ae.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){L&&ue&&i.texStorage3D(t.TEXTURE_2D_ARRAY,Me,Ae,ze[0].width,ze[0].height,ae.depth);for(let ie=0,$=ze.length;ie<$;ie++)if(de=ze[ie],g.format!==ti)if(he!==null)if(L){if(oe)if(g.layerUpdates.size>0){let _e=Il(de.width,de.height,g.format,g.type);for(let Pe of g.layerUpdates){let mt=de.data.subarray(Pe*_e/de.data.BYTES_PER_ELEMENT,(Pe+1)*_e/de.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ie,0,0,Pe,de.width,de.height,1,he,mt)}g.clearLayerUpdates()}else i.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ie,0,0,0,de.width,de.height,ae.depth,he,de.data)}else i.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ie,Ae,de.width,de.height,ae.depth,0,de.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?oe&&i.texSubImage3D(t.TEXTURE_2D_ARRAY,ie,0,0,0,de.width,de.height,ae.depth,he,Le,de.data):i.texImage3D(t.TEXTURE_2D_ARRAY,ie,Ae,de.width,de.height,ae.depth,0,he,Le,de.data)}else{L&&ue&&i.texStorage2D(t.TEXTURE_2D,Me,Ae,ze[0].width,ze[0].height);for(let ie=0,$=ze.length;ie<$;ie++)de=ze[ie],g.format!==ti?he!==null?L?oe&&i.compressedTexSubImage2D(t.TEXTURE_2D,ie,0,0,de.width,de.height,he,de.data):i.compressedTexImage2D(t.TEXTURE_2D,ie,Ae,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?oe&&i.texSubImage2D(t.TEXTURE_2D,ie,0,0,de.width,de.height,he,Le,de.data):i.texImage2D(t.TEXTURE_2D,ie,Ae,de.width,de.height,0,he,Le,de.data)}else if(g.isDataArrayTexture)if(L){if(ue&&i.texStorage3D(t.TEXTURE_2D_ARRAY,Me,Ae,ae.width,ae.height,ae.depth),oe)if(g.layerUpdates.size>0){let ie=Il(ae.width,ae.height,g.format,g.type);for(let $ of g.layerUpdates){let _e=ae.data.subarray($*ie/ae.data.BYTES_PER_ELEMENT,($+1)*ie/ae.data.BYTES_PER_ELEMENT);i.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,$,ae.width,ae.height,1,he,Le,_e)}g.clearLayerUpdates()}else i.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,he,Le,ae.data)}else i.texImage3D(t.TEXTURE_2D_ARRAY,0,Ae,ae.width,ae.height,ae.depth,0,he,Le,ae.data);else if(g.isData3DTexture)L?(ue&&i.texStorage3D(t.TEXTURE_3D,Me,Ae,ae.width,ae.height,ae.depth),oe&&i.texSubImage3D(t.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,he,Le,ae.data)):i.texImage3D(t.TEXTURE_3D,0,Ae,ae.width,ae.height,ae.depth,0,he,Le,ae.data);else if(g.isFramebufferTexture){if(ue)if(L)i.texStorage2D(t.TEXTURE_2D,Me,Ae,ae.width,ae.height);else{let ie=ae.width,$=ae.height;for(let _e=0;_e<Me;_e++)i.texImage2D(t.TEXTURE_2D,_e,Ae,ie,$,0,he,Le,null),ie>>=1,$>>=1}}else if(ze.length>0){if(L&&ue){let ie=pt(ze[0]);i.texStorage2D(t.TEXTURE_2D,Me,Ae,ie.width,ie.height)}for(let ie=0,$=ze.length;ie<$;ie++)de=ze[ie],L?oe&&i.texSubImage2D(t.TEXTURE_2D,ie,0,0,he,Le,de):i.texImage2D(t.TEXTURE_2D,ie,Ae,he,Le,de);g.generateMipmaps=!1}else if(L){if(ue){let ie=pt(ae);i.texStorage2D(t.TEXTURE_2D,Me,Ae,ie.width,ie.height)}oe&&i.texSubImage2D(t.TEXTURE_2D,0,0,0,he,Le,ae)}else i.texImage2D(t.TEXTURE_2D,0,Ae,he,Le,ae);m(g)&&f(K),ve.__version=q.version,g.onUpdate&&g.onUpdate(g)}T.__version=g.version}function ne(T,g,k){if(g.image.length!==6)return;let K=Be(T,g),Q=g.source;i.bindTexture(t.TEXTURE_CUBE_MAP,T.__webglTexture,t.TEXTURE0+k);let q=r.get(Q);if(Q.version!==q.__version||K===!0){i.activeTexture(t.TEXTURE0+k);let ve=qe.getPrimaries(qe.workingColorSpace),se=g.colorSpace===Wi?null:qe.getPrimaries(g.colorSpace),Se=g.colorSpace===Wi||ve===se?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,g.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,g.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let we=g.isCompressedTexture||g.image[0].isCompressedTexture,ae=g.image[0]&&g.image[0].isDataTexture,he=[];for(let $=0;$<6;$++)!we&&!ae?he[$]=v(g.image[$],!0,a.maxCubemapSize):he[$]=ae?g.image[$].image:g.image[$],he[$]=Mt(g,he[$]);let Le=he[0],Ae=n.convert(g.format,g.colorSpace),de=n.convert(g.type),ze=M(g.internalFormat,Ae,de,g.colorSpace),L=g.isVideoTexture!==!0,ue=q.__version===void 0||K===!0,oe=Q.dataReady,Me=D(g,Le);Ue(t.TEXTURE_CUBE_MAP,g);let ie;if(we){L&&ue&&i.texStorage2D(t.TEXTURE_CUBE_MAP,Me,ze,Le.width,Le.height);for(let $=0;$<6;$++){ie=he[$].mipmaps;for(let _e=0;_e<ie.length;_e++){let Pe=ie[_e];g.format!==ti?Ae!==null?L?oe&&i.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+$,_e,0,0,Pe.width,Pe.height,Ae,Pe.data):i.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+$,_e,ze,Pe.width,Pe.height,0,Pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?oe&&i.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+$,_e,0,0,Pe.width,Pe.height,Ae,de,Pe.data):i.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+$,_e,ze,Pe.width,Pe.height,0,Ae,de,Pe.data)}}}else{if(ie=g.mipmaps,L&&ue){ie.length>0&&Me++;let $=pt(he[0]);i.texStorage2D(t.TEXTURE_CUBE_MAP,Me,ze,$.width,$.height)}for(let $=0;$<6;$++)if(ae){L?oe&&i.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,he[$].width,he[$].height,Ae,de,he[$].data):i.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,ze,he[$].width,he[$].height,0,Ae,de,he[$].data);for(let _e=0;_e<ie.length;_e++){let Pe=ie[_e].image[$].image;L?oe&&i.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+$,_e+1,0,0,Pe.width,Pe.height,Ae,de,Pe.data):i.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+$,_e+1,ze,Pe.width,Pe.height,0,Ae,de,Pe.data)}}else{L?oe&&i.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Ae,de,he[$]):i.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,ze,Ae,de,he[$]);for(let _e=0;_e<ie.length;_e++){let Pe=ie[_e];L?oe&&i.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+$,_e+1,0,0,Ae,de,Pe.image[$]):i.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+$,_e+1,ze,Ae,de,Pe.image[$])}}}m(g)&&f(t.TEXTURE_CUBE_MAP),q.__version=Q.version,g.onUpdate&&g.onUpdate(g)}T.__version=g.version}function ee(T,g,k,K,Q,q){let ve=n.convert(k.format,k.colorSpace),se=n.convert(k.type),Se=M(k.internalFormat,ve,se,k.colorSpace),we=r.get(g),ae=r.get(k);if(ae.__renderTarget=g,!we.__hasExternalTextures){let he=Math.max(1,g.width>>q),Le=Math.max(1,g.height>>q);Q===t.TEXTURE_3D||Q===t.TEXTURE_2D_ARRAY?i.texImage3D(Q,q,Se,he,Le,g.depth,0,ve,se,null):i.texImage2D(Q,q,Se,he,Le,0,ve,se,null)}i.bindFramebuffer(t.FRAMEBUFFER,T),Ce(g)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,K,Q,ae.__webglTexture,0,Re(g)):(Q===t.TEXTURE_2D||Q>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,K,Q,ae.__webglTexture,q),i.bindFramebuffer(t.FRAMEBUFFER,null)}function le(T,g,k){if(t.bindRenderbuffer(t.RENDERBUFFER,T),g.depthBuffer){let K=g.depthTexture,Q=K&&K.isDepthTexture?K.type:null,q=b(g.stencilBuffer,Q),ve=g.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,se=Re(g);Ce(g)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,se,q,g.width,g.height):k?t.renderbufferStorageMultisample(t.RENDERBUFFER,se,q,g.width,g.height):t.renderbufferStorage(t.RENDERBUFFER,q,g.width,g.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,ve,t.RENDERBUFFER,T)}else{let K=g.textures;for(let Q=0;Q<K.length;Q++){let q=K[Q],ve=n.convert(q.format,q.colorSpace),se=n.convert(q.type),Se=M(q.internalFormat,ve,se,q.colorSpace),we=Re(g);k&&Ce(g)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,we,Se,g.width,g.height):Ce(g)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,we,Se,g.width,g.height):t.renderbufferStorage(t.RENDERBUFFER,Se,g.width,g.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function fe(T,g){if(g&&g.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(t.FRAMEBUFFER,T),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let k=r.get(g.depthTexture);k.__renderTarget=g,(!k.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)&&(g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0),y(g.depthTexture,0);let K=k.__webglTexture,Q=Re(g);if(g.depthTexture.format===_a)Ce(g)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,K,0,Q):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,K,0);else if(g.depthTexture.format===xa)Ce(g)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,K,0,Q):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function $e(T){let g=r.get(T),k=T.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==T.depthTexture){let K=T.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),K){let Q=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,K.removeEventListener("dispose",Q)};K.addEventListener("dispose",Q),g.__depthDisposeCallback=Q}g.__boundDepthTexture=K}if(T.depthTexture&&!g.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");let K=T.texture.mipmaps;K&&K.length>0?fe(g.__webglFramebuffer[0],T):fe(g.__webglFramebuffer,T)}else if(k){g.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(i.bindFramebuffer(t.FRAMEBUFFER,g.__webglFramebuffer[K]),g.__webglDepthbuffer[K]===void 0)g.__webglDepthbuffer[K]=t.createRenderbuffer(),le(g.__webglDepthbuffer[K],T,!1);else{let Q=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,q=g.__webglDepthbuffer[K];t.bindRenderbuffer(t.RENDERBUFFER,q),t.framebufferRenderbuffer(t.FRAMEBUFFER,Q,t.RENDERBUFFER,q)}}else{let K=T.texture.mipmaps;if(K&&K.length>0?i.bindFramebuffer(t.FRAMEBUFFER,g.__webglFramebuffer[0]):i.bindFramebuffer(t.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=t.createRenderbuffer(),le(g.__webglDepthbuffer,T,!1);else{let Q=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,q=g.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,q),t.framebufferRenderbuffer(t.FRAMEBUFFER,Q,t.RENDERBUFFER,q)}}i.bindFramebuffer(t.FRAMEBUFFER,null)}function C(T,g,k){let K=r.get(T);g!==void 0&&ee(K.__webglFramebuffer,T,T.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),k!==void 0&&$e(T)}function je(T){let g=T.texture,k=r.get(T),K=r.get(g);T.addEventListener("dispose",A);let Q=T.textures,q=T.isWebGLCubeRenderTarget===!0,ve=Q.length>1;if(ve||(K.__webglTexture===void 0&&(K.__webglTexture=t.createTexture()),K.__version=g.version,s.memory.textures++),q){k.__webglFramebuffer=[];for(let se=0;se<6;se++)if(g.mipmaps&&g.mipmaps.length>0){k.__webglFramebuffer[se]=[];for(let Se=0;Se<g.mipmaps.length;Se++)k.__webglFramebuffer[se][Se]=t.createFramebuffer()}else k.__webglFramebuffer[se]=t.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){k.__webglFramebuffer=[];for(let se=0;se<g.mipmaps.length;se++)k.__webglFramebuffer[se]=t.createFramebuffer()}else k.__webglFramebuffer=t.createFramebuffer();if(ve)for(let se=0,Se=Q.length;se<Se;se++){let we=r.get(Q[se]);we.__webglTexture===void 0&&(we.__webglTexture=t.createTexture(),s.memory.textures++)}if(T.samples>0&&Ce(T)===!1){k.__webglMultisampledFramebuffer=t.createFramebuffer(),k.__webglColorRenderbuffer=[],i.bindFramebuffer(t.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let se=0;se<Q.length;se++){let Se=Q[se];k.__webglColorRenderbuffer[se]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,k.__webglColorRenderbuffer[se]);let we=n.convert(Se.format,Se.colorSpace),ae=n.convert(Se.type),he=M(Se.internalFormat,we,ae,Se.colorSpace,T.isXRRenderTarget===!0),Le=Re(T);t.renderbufferStorageMultisample(t.RENDERBUFFER,Le,he,T.width,T.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+se,t.RENDERBUFFER,k.__webglColorRenderbuffer[se])}t.bindRenderbuffer(t.RENDERBUFFER,null),T.depthBuffer&&(k.__webglDepthRenderbuffer=t.createRenderbuffer(),le(k.__webglDepthRenderbuffer,T,!0)),i.bindFramebuffer(t.FRAMEBUFFER,null)}}if(q){i.bindTexture(t.TEXTURE_CUBE_MAP,K.__webglTexture),Ue(t.TEXTURE_CUBE_MAP,g);for(let se=0;se<6;se++)if(g.mipmaps&&g.mipmaps.length>0)for(let Se=0;Se<g.mipmaps.length;Se++)ee(k.__webglFramebuffer[se][Se],T,g,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+se,Se);else ee(k.__webglFramebuffer[se],T,g,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);m(g)&&f(t.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(ve){for(let se=0,Se=Q.length;se<Se;se++){let we=Q[se],ae=r.get(we),he=t.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(he=T.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),i.bindTexture(he,ae.__webglTexture),Ue(he,we),ee(k.__webglFramebuffer,T,we,t.COLOR_ATTACHMENT0+se,he,0),m(we)&&f(he)}i.unbindTexture()}else{let se=t.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(se=T.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),i.bindTexture(se,K.__webglTexture),Ue(se,g),g.mipmaps&&g.mipmaps.length>0)for(let Se=0;Se<g.mipmaps.length;Se++)ee(k.__webglFramebuffer[Se],T,g,t.COLOR_ATTACHMENT0,se,Se);else ee(k.__webglFramebuffer,T,g,t.COLOR_ATTACHMENT0,se,0);m(g)&&f(se),i.unbindTexture()}T.depthBuffer&&$e(T)}function Ge(T){let g=T.textures;for(let k=0,K=g.length;k<K;k++){let Q=g[k];if(m(Q)){let q=w(T),ve=r.get(Q).__webglTexture;i.bindTexture(q,ve),f(q),i.unbindTexture()}}}let rt=[],be=[];function ct(T){if(T.samples>0){if(Ce(T)===!1){let g=T.textures,k=T.width,K=T.height,Q=t.COLOR_BUFFER_BIT,q=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ve=r.get(T),se=g.length>1;if(se)for(let we=0;we<g.length;we++)i.bindFramebuffer(t.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+we,t.RENDERBUFFER,null),i.bindFramebuffer(t.FRAMEBUFFER,ve.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+we,t.TEXTURE_2D,null,0);i.bindFramebuffer(t.READ_FRAMEBUFFER,ve.__webglMultisampledFramebuffer);let Se=T.texture.mipmaps;Se&&Se.length>0?i.bindFramebuffer(t.DRAW_FRAMEBUFFER,ve.__webglFramebuffer[0]):i.bindFramebuffer(t.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let we=0;we<g.length;we++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(Q|=t.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(Q|=t.STENCIL_BUFFER_BIT)),se){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,ve.__webglColorRenderbuffer[we]);let ae=r.get(g[we]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,ae,0)}t.blitFramebuffer(0,0,k,K,0,0,k,K,Q,t.NEAREST),l===!0&&(rt.length=0,be.length=0,rt.push(t.COLOR_ATTACHMENT0+we),T.depthBuffer&&T.resolveDepthBuffer===!1&&(rt.push(q),be.push(q),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,be)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,rt))}if(i.bindFramebuffer(t.READ_FRAMEBUFFER,null),i.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),se)for(let we=0;we<g.length;we++){i.bindFramebuffer(t.FRAMEBUFFER,ve.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+we,t.RENDERBUFFER,ve.__webglColorRenderbuffer[we]);let ae=r.get(g[we]).__webglTexture;i.bindFramebuffer(t.FRAMEBUFFER,ve.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+we,t.TEXTURE_2D,ae,0)}i.bindFramebuffer(t.DRAW_FRAMEBUFFER,ve.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let g=T.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[g])}}}function Re(T){return Math.min(a.maxSamples,T.samples)}function Ce(T){let g=r.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function Et(T){let g=s.render.frame;h.get(T)!==g&&(h.set(T,g),T.update())}function Mt(T,g){let k=T.colorSpace,K=T.format,Q=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||k!==Zr&&k!==Wi&&(qe.getTransfer(k)===tt?(K!==ti||Q!==Ri)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),g}function pt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=X,this.resetTextureUnits=Y,this.setTexture2D=y,this.setTexture2DArray=R,this.setTexture3D=z,this.setTextureCube=F,this.rebindTextures=C,this.setupRenderTarget=je,this.updateRenderTargetMipmap=Ge,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=$e,this.setupFrameBufferTexture=ee,this.useMultisampledRTT=Ce}function Vg(t,e){function i(r,a=Wi){let n,s=qe.getTransfer(a);if(r===Ri)return t.UNSIGNED_BYTE;if(r===co)return t.UNSIGNED_SHORT_4_4_4_4;if(r===ho)return t.UNSIGNED_SHORT_5_5_5_1;if(r===cc)return t.UNSIGNED_INT_5_9_9_9_REV;if(r===hc)return t.UNSIGNED_INT_10F_11F_11F_REV;if(r===oc)return t.BYTE;if(r===lc)return t.SHORT;if(r===ga)return t.UNSIGNED_SHORT;if(r===lo)return t.INT;if(r===mr)return t.UNSIGNED_INT;if(r===wi)return t.FLOAT;if(r===Ma)return t.HALF_FLOAT;if(r===uc)return t.ALPHA;if(r===dc)return t.RGB;if(r===ti)return t.RGBA;if(r===_a)return t.DEPTH_COMPONENT;if(r===xa)return t.DEPTH_STENCIL;if(r===fc)return t.RED;if(r===uo)return t.RED_INTEGER;if(r===pc)return t.RG;if(r===fo)return t.RG_INTEGER;if(r===po)return t.RGBA_INTEGER;if(r===on||r===ln||r===cn||r===hn)if(s===tt)if(n=e.get("WEBGL_compressed_texture_s3tc_srgb"),n!==null){if(r===on)return n.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===ln)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===cn)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===hn)return n.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(n=e.get("WEBGL_compressed_texture_s3tc"),n!==null){if(r===on)return n.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===ln)return n.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===cn)return n.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===hn)return n.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Ps||r===Us||r===Ls||r===Is)if(n=e.get("WEBGL_compressed_texture_pvrtc"),n!==null){if(r===Ps)return n.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Us)return n.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Ls)return n.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Is)return n.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Ds||r===Ns||r===Os)if(n=e.get("WEBGL_compressed_texture_etc"),n!==null){if(r===Ds||r===Ns)return s===tt?n.COMPRESSED_SRGB8_ETC2:n.COMPRESSED_RGB8_ETC2;if(r===Os)return s===tt?n.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:n.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Fs||r===ks||r===Bs||r===zs||r===Hs||r===Vs||r===Gs||r===Ws||r===Xs||r===js||r===Ys||r===qs||r===Ks||r===Zs)if(n=e.get("WEBGL_compressed_texture_astc"),n!==null){if(r===Fs)return s===tt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:n.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===ks)return s===tt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:n.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Bs)return s===tt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:n.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===zs)return s===tt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:n.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Hs)return s===tt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:n.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Vs)return s===tt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:n.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Gs)return s===tt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:n.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Ws)return s===tt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:n.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Xs)return s===tt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:n.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===js)return s===tt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:n.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Ys)return s===tt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:n.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===qs)return s===tt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:n.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Ks)return s===tt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:n.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Zs)return s===tt?n.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:n.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Js||r===$s||r===Qs)if(n=e.get("EXT_texture_compression_bptc"),n!==null){if(r===Js)return s===tt?n.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:n.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===$s)return n.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Qs)return n.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===eo||r===to||r===io||r===ro)if(n=e.get("EXT_texture_compression_rgtc"),n!==null){if(r===eo)return n.COMPRESSED_RED_RGTC1_EXT;if(r===to)return n.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===io)return n.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===ro)return n.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===va?t.UNSIGNED_INT_24_8:t[r]!==void 0?t[r]:null}return{convert:i}}var Gg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Wg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Xg=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new kc(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new fi({vertexShader:Gg,fragmentShader:Wg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ii(new Bc(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jg=class extends $r{constructor(t,e){super();let i=this,r=null,a=1,n=null,s="local-floor",o=1,l=null,c=null,h=null,u=null,d=null,p=null,x=typeof XRWebGLBinding<"u",v=new Xg,m={},f=e.getContextAttributes(),w=null,M=null,b=[],D=[],U=new st,A=null,B=new ei;B.viewport=new _t;let E=new ei;E.viewport=new _t;let S=[B,E],P=new rd,Y=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let re=b[j];return re===void 0&&(re=new cs,b[j]=re),re.getTargetRaySpace()},this.getControllerGrip=function(j){let re=b[j];return re===void 0&&(re=new cs,b[j]=re),re.getGripSpace()},this.getHand=function(j){let re=b[j];return re===void 0&&(re=new cs,b[j]=re),re.getHandSpace()};function G(j){let re=D.indexOf(j.inputSource);if(re===-1)return;let ne=b[re];ne!==void 0&&(ne.update(j.inputSource,j.frame,l||n),ne.dispatchEvent({type:j.type,data:j.inputSource}))}function y(){r.removeEventListener("select",G),r.removeEventListener("selectstart",G),r.removeEventListener("selectend",G),r.removeEventListener("squeeze",G),r.removeEventListener("squeezestart",G),r.removeEventListener("squeezeend",G),r.removeEventListener("end",y),r.removeEventListener("inputsourceschange",R);for(let j=0;j<b.length;j++){let re=D[j];re!==null&&(D[j]=null,b[j].disconnect(re))}Y=null,X=null,v.reset();for(let j in m)delete m[j];t.setRenderTarget(w),d=null,u=null,h=null,r=null,M=null,ye.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(U.width,U.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){a=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){s=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||n},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(r,e)),h},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(j){if(r=j,r!==null){if(w=t.getRenderTarget(),r.addEventListener("select",G),r.addEventListener("selectstart",G),r.addEventListener("selectend",G),r.addEventListener("squeeze",G),r.addEventListener("squeezestart",G),r.addEventListener("squeezeend",G),r.addEventListener("end",y),r.addEventListener("inputsourceschange",R),f.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(U),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,ne=null,ee=null;f.depth&&(ee=f.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,re=f.stencil?xa:_a,ne=f.stencil?va:mr);let le={colorFormat:e.RGBA8,depthFormat:ee,scaleFactor:a};h=this.getBinding(),u=h.createProjectionLayer(le),r.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new gr(u.textureWidth,u.textureHeight,{format:ti,type:Ri,depthTexture:new Fc(u.textureWidth,u.textureHeight,ne,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:f.stencil,colorSpace:t.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}else{let re={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:a};d=new XRWebGLLayer(r,e,re),r.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new gr(d.framebufferWidth,d.framebufferHeight,{format:ti,type:Ri,colorSpace:t.outputColorSpace,stencilBuffer:f.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(o),l=null,n=await r.requestReferenceSpace(s),ye.setContext(r),ye.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function R(j){for(let re=0;re<j.removed.length;re++){let ne=j.removed[re],ee=D.indexOf(ne);ee>=0&&(D[ee]=null,b[ee].disconnect(ne))}for(let re=0;re<j.added.length;re++){let ne=j.added[re],ee=D.indexOf(ne);if(ee===-1){for(let fe=0;fe<b.length;fe++)if(fe>=D.length){D.push(ne),ee=fe;break}else if(D[fe]===null){D[fe]=ne,ee=fe;break}if(ee===-1)break}let le=b[ee];le&&le.connect(ne)}}let z=new W,F=new W;function Z(j,re,ne){z.setFromMatrixPosition(re.matrixWorld),F.setFromMatrixPosition(ne.matrixWorld);let ee=z.distanceTo(F),le=re.projectionMatrix.elements,fe=ne.projectionMatrix.elements,$e=le[14]/(le[10]-1),C=le[14]/(le[10]+1),je=(le[9]+1)/le[5],Ge=(le[9]-1)/le[5],rt=(le[8]-1)/le[0],be=(fe[8]+1)/fe[0],ct=$e*rt,Re=$e*be,Ce=ee/(-rt+be),Et=Ce*-rt;if(re.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(Et),j.translateZ(Ce),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),le[10]===-1)j.projectionMatrix.copy(re.projectionMatrix),j.projectionMatrixInverse.copy(re.projectionMatrixInverse);else{let Mt=$e+Ce,pt=C+Ce,T=ct-Et,g=Re+(ee-Et),k=je*C/pt*Mt,K=Ge*C/pt*Mt;j.projectionMatrix.makePerspective(T,g,k,K,Mt,pt),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function J(j,re){re===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(re.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(r===null)return;let re=j.near,ne=j.far;v.texture!==null&&(v.depthNear>0&&(re=v.depthNear),v.depthFar>0&&(ne=v.depthFar)),P.near=E.near=B.near=re,P.far=E.far=B.far=ne,(Y!==P.near||X!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),Y=P.near,X=P.far),P.layers.mask=j.layers.mask|6,B.layers.mask=P.layers.mask&3,E.layers.mask=P.layers.mask&5;let ee=j.parent,le=P.cameras;J(P,ee);for(let fe=0;fe<le.length;fe++)J(le[fe],ee);le.length===2?Z(P,B,E):P.projectionMatrix.copy(B.projectionMatrix),Te(j,P,ee)};function Te(j,re,ne){ne===null?j.matrix.copy(re.matrixWorld):(j.matrix.copy(ne.matrixWorld),j.matrix.invert(),j.matrix.multiply(re.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(re.projectionMatrix),j.projectionMatrixInverse.copy(re.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=no*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(u===null&&d===null))return o},this.setFoveation=function(j){o=j,u!==null&&(u.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(P)},this.getCameraTexture=function(j){return m[j]};let Ue=null;function Be(j,re){if(c=re.getViewerPose(l||n),p=re,c!==null){let ne=c.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let ee=!1;ne.length!==P.cameras.length&&(P.cameras.length=0,ee=!0);for(let fe=0;fe<ne.length;fe++){let $e=ne[fe],C=null;if(d!==null)C=d.getViewport($e);else{let Ge=h.getViewSubImage(u,$e);C=Ge.viewport,fe===0&&(t.setRenderTargetTextures(M,Ge.colorTexture,Ge.depthStencilTexture),t.setRenderTarget(M))}let je=S[fe];je===void 0&&(je=new ei,je.layers.enable(fe),je.viewport=new _t,S[fe]=je),je.matrix.fromArray($e.transform.matrix),je.matrix.decompose(je.position,je.quaternion,je.scale),je.projectionMatrix.fromArray($e.projectionMatrix),je.projectionMatrixInverse.copy(je.projectionMatrix).invert(),je.viewport.set(C.x,C.y,C.width,C.height),fe===0&&(P.matrix.copy(je.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),ee===!0&&P.cameras.push(je)}let le=r.enabledFeatures;if(le&&le.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){h=i.getBinding();let fe=h.getDepthInformation(ne[0]);fe&&fe.isValid&&fe.texture&&v.init(fe,r.renderState)}if(le&&le.includes("camera-access")&&x){t.state.unbindTexture(),h=i.getBinding();for(let fe=0;fe<ne.length;fe++){let $e=ne[fe].camera;if($e){let C=m[$e];C||(C=new kc,m[$e]=C);let je=h.getCameraImage($e);C.sourceTexture=je}}}}for(let ne=0;ne<b.length;ne++){let ee=D[ne],le=b[ne];ee!==null&&le!==void 0&&le.update(ee,re,l||n)}Ue&&Ue(j,re),re.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:re}),p=null}let ye=new Vc;ye.setAnimationLoop(Be),this.setAnimationLoop=function(j){Ue=j},this.dispose=function(){}}},or=new vr,Yg=new Ct;function qg(t,e){function i(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function r(m,f){f.color.getRGB(m.fogColor.value,Uc(t)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function a(m,f,w,M,b){f.isMeshBasicMaterial||f.isMeshLambertMaterial?n(m,f):f.isMeshToonMaterial?(n(m,f),u(m,f)):f.isMeshPhongMaterial?(n(m,f),h(m,f)):f.isMeshStandardMaterial?(n(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,b)):f.isMeshMatcapMaterial?(n(m,f),x(m,f)):f.isMeshDepthMaterial?n(m,f):f.isMeshDistanceMaterial?(n(m,f),v(m,f)):f.isMeshNormalMaterial?n(m,f):f.isLineBasicMaterial?(s(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,w,M):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function n(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,i(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,i(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,i(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Nt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,i(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Nt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,i(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,i(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,i(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let w=e.get(f),M=w.envMap,b=w.envMapRotation;M&&(m.envMap.value=M,or.copy(b),or.x*=-1,or.y*=-1,or.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(or.y*=-1,or.z*=-1),m.envMapRotation.value.setFromMatrix4(Yg.makeRotationFromEuler(or)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,i(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,i(f.aoMap,m.aoMapTransform))}function s(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,i(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,w,M){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*w,m.scale.value=M*.5,f.map&&(m.map.value=f.map,i(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,i(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,i(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,i(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,i(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,i(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,w){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,i(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,i(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,i(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,i(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,i(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Nt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,i(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,i(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,i(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,i(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,i(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,i(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,i(f.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,f){f.matcap&&(m.matcap.value=f.matcap)}function v(m,f){let w=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function Kg(t,e,i,r){let a={},n={},s=[],o=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(w,M){let b=M.program;r.uniformBlockBinding(w,b)}function c(w,M){let b=a[w.id];b===void 0&&(x(w),b=h(w),a[w.id]=b,w.addEventListener("dispose",m));let D=M.program;r.updateUBOMapping(w,D);let U=e.render.frame;n[w.id]!==U&&(d(w),n[w.id]=U)}function h(w){let M=u();w.__bindingPointIndex=M;let b=t.createBuffer(),D=w.__size,U=w.usage;return t.bindBuffer(t.UNIFORM_BUFFER,b),t.bufferData(t.UNIFORM_BUFFER,D,U),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,M,b),b}function u(){for(let w=0;w<o;w++)if(s.indexOf(w)===-1)return s.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(w){let M=a[w.id],b=w.uniforms,D=w.__cache;t.bindBuffer(t.UNIFORM_BUFFER,M);for(let U=0,A=b.length;U<A;U++){let B=Array.isArray(b[U])?b[U]:[b[U]];for(let E=0,S=B.length;E<S;E++){let P=B[E];if(p(P,U,E,D)===!0){let Y=P.__offset,X=Array.isArray(P.value)?P.value:[P.value],G=0;for(let y=0;y<X.length;y++){let R=X[y],z=v(R);typeof R=="number"||typeof R=="boolean"?(P.__data[0]=R,t.bufferSubData(t.UNIFORM_BUFFER,Y+G,P.__data)):R.isMatrix3?(P.__data[0]=R.elements[0],P.__data[1]=R.elements[1],P.__data[2]=R.elements[2],P.__data[3]=0,P.__data[4]=R.elements[3],P.__data[5]=R.elements[4],P.__data[6]=R.elements[5],P.__data[7]=0,P.__data[8]=R.elements[6],P.__data[9]=R.elements[7],P.__data[10]=R.elements[8],P.__data[11]=0):(R.toArray(P.__data,G),G+=z.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,Y,P.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function p(w,M,b,D){let U=w.value,A=M+"_"+b;if(D[A]===void 0)return typeof U=="number"||typeof U=="boolean"?D[A]=U:D[A]=U.clone(),!0;{let B=D[A];if(typeof U=="number"||typeof U=="boolean"){if(B!==U)return D[A]=U,!0}else if(B.equals(U)===!1)return B.copy(U),!0}return!1}function x(w){let M=w.uniforms,b=0,D=16;for(let A=0,B=M.length;A<B;A++){let E=Array.isArray(M[A])?M[A]:[M[A]];for(let S=0,P=E.length;S<P;S++){let Y=E[S],X=Array.isArray(Y.value)?Y.value:[Y.value];for(let G=0,y=X.length;G<y;G++){let R=X[G],z=v(R),F=b%D,Z=F%z.boundary,J=F+Z;b+=Z,J!==0&&D-J<z.storage&&(b+=D-J),Y.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),Y.__offset=b,b+=z.storage}}}let U=b%D;return U>0&&(b+=D-U),w.__size=b,w.__cache={},this}function v(w){let M={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(M.boundary=4,M.storage=4):w.isVector2?(M.boundary=8,M.storage=8):w.isVector3||w.isColor?(M.boundary=16,M.storage=12):w.isVector4?(M.boundary=16,M.storage=16):w.isMatrix3?(M.boundary=48,M.storage=48):w.isMatrix4?(M.boundary=64,M.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),M}function m(w){let M=w.target;M.removeEventListener("dispose",m);let b=s.indexOf(M.__bindingPointIndex);s.splice(b,1),t.deleteBuffer(a[M.id]),delete a[M.id],delete n[M.id]}function f(){for(let w in a)t.deleteBuffer(a[w]);s=[],a={},n={}}return{bind:l,update:c,dispose:f}}var Yc=class{constructor(t={}){let{canvas:e=pu(),context:i=null,depth:r=!0,stencil:a=!1,alpha:n=!1,antialias:s=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:l=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=n;let p=new Uint32Array(4),x=new Int32Array(4),v=null,m=null,f=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,b=!1;this._outputColorSpace=jt;let D=0,U=0,A=null,B=-1,E=null,S=new _t,P=new _t,Y=null,X=new it(0),G=0,y=e.width,R=e.height,z=1,F=null,Z=null,J=new _t(0,0,y,R),Te=new _t(0,0,y,R),Ue=!1,Be=new Nc,ye=!1,j=!1,re=new Ct,ne=new W,ee=new _t,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},fe=!1;function $e(){return A===null?z:1}let C=i;function je(_,O){return e.getContext(_,O)}try{let _={alpha:!0,depth:r,stencil:a,antialias:s,premultipliedAlpha:o,preserveDrawingBuffer:l,powerPreference:c,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r180"),e.addEventListener("webglcontextlost",ue,!1),e.addEventListener("webglcontextrestored",oe,!1),e.addEventListener("webglcontextcreationerror",Me,!1),C===null){let O="webgl2";if(C=je(O,_),C===null)throw je(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(_){throw console.error("THREE.WebGLRenderer: "+_.message),_}let Ge,rt,be,ct,Re,Ce,Et,Mt,pt,T,g,k,K,Q,q,ve,se,Se,we,ae,he,Le,Ae,de;function ze(){Ge=new sm(C),Ge.init(),Le=new Vg(C,Ge),rt=new Qp(C,Ge,t,Le),be=new zg(C,Ge),rt.reversedDepthBuffer&&u&&be.buffers.depth.setReversed(!0),ct=new cm(C),Re=new Ag,Ce=new Hg(C,Ge,be,Re,rt,Le,ct),Et=new tm(M),Mt=new nm(M),pt=new pd(C),Ae=new Jp(C,pt),T=new om(C,pt,ct,Ae),g=new um(C,T,pt,ct),we=new hm(C,rt,Ce),ve=new em(Re),k=new wg(M,Et,Mt,Ge,rt,Ae,ve),K=new qg(M,Re),Q=new Cg,q=new Ng(Ge),Se=new Zp(M,Et,Mt,be,g,d,o),se=new kg(M,g,rt),de=new Kg(C,ct,rt,be),ae=new $p(C,Ge,ct),he=new lm(C,Ge,ct),ct.programs=k.programs,M.capabilities=rt,M.extensions=Ge,M.properties=Re,M.renderLists=Q,M.shadowMap=se,M.state=be,M.info=ct}ze();let L=new jg(M,C);this.xr=L,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let _=Ge.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=Ge.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(_){_!==void 0&&(z=_,this.setSize(y,R,!1))},this.getSize=function(_){return _.set(y,R)},this.setSize=function(_,O,H=!0){if(L.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}y=_,R=O,e.width=Math.floor(_*z),e.height=Math.floor(O*z),H===!0&&(e.style.width=_+"px",e.style.height=O+"px"),this.setViewport(0,0,_,O)},this.getDrawingBufferSize=function(_){return _.set(y*z,R*z).floor()},this.setDrawingBufferSize=function(_,O,H){y=_,R=O,z=H,e.width=Math.floor(_*H),e.height=Math.floor(O*H),this.setViewport(0,0,_,O)},this.getCurrentViewport=function(_){return _.copy(S)},this.getViewport=function(_){return _.copy(J)},this.setViewport=function(_,O,H,V){_.isVector4?J.set(_.x,_.y,_.z,_.w):J.set(_,O,H,V),be.viewport(S.copy(J).multiplyScalar(z).round())},this.getScissor=function(_){return _.copy(Te)},this.setScissor=function(_,O,H,V){_.isVector4?Te.set(_.x,_.y,_.z,_.w):Te.set(_,O,H,V),be.scissor(P.copy(Te).multiplyScalar(z).round())},this.getScissorTest=function(){return Ue},this.setScissorTest=function(_){be.setScissorTest(Ue=_)},this.setOpaqueSort=function(_){F=_},this.setTransparentSort=function(_){Z=_},this.getClearColor=function(_){return _.copy(Se.getClearColor())},this.setClearColor=function(){Se.setClearColor(...arguments)},this.getClearAlpha=function(){return Se.getClearAlpha()},this.setClearAlpha=function(){Se.setClearAlpha(...arguments)},this.clear=function(_=!0,O=!0,H=!0){let V=0;if(_){let N=!1;if(A!==null){let te=A.texture.format;N=te===po||te===fo||te===uo}if(N){let te=A.texture.type,pe=te===Ri||te===mr||te===ga||te===va||te===co||te===ho,me=Se.getClearColor(),ge=Se.getClearAlpha(),Ie=me.r,Ne=me.g,De=me.b;pe?(p[0]=Ie,p[1]=Ne,p[2]=De,p[3]=ge,C.clearBufferuiv(C.COLOR,0,p)):(x[0]=Ie,x[1]=Ne,x[2]=De,x[3]=ge,C.clearBufferiv(C.COLOR,0,x))}else V|=C.COLOR_BUFFER_BIT}O&&(V|=C.DEPTH_BUFFER_BIT),H&&(V|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ue,!1),e.removeEventListener("webglcontextrestored",oe,!1),e.removeEventListener("webglcontextcreationerror",Me,!1),Se.dispose(),Q.dispose(),q.dispose(),Re.dispose(),Et.dispose(),Mt.dispose(),g.dispose(),Ae.dispose(),de.dispose(),k.dispose(),L.dispose(),L.removeEventListener("sessionstart",oi),L.removeEventListener("sessionend",li),$i.stop()};function ue(_){_.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function oe(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let _=ct.autoReset,O=se.enabled,H=se.autoUpdate,V=se.needsUpdate,N=se.type;ze(),ct.autoReset=_,se.enabled=O,se.autoUpdate=H,se.needsUpdate=V,se.type=N}function Me(_){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function ie(_){let O=_.target;O.removeEventListener("dispose",ie),$(O)}function $(_){_e(_),Re.remove(_)}function _e(_){let O=Re.get(_).programs;O!==void 0&&(O.forEach(function(H){k.releaseProgram(H)}),_.isShaderMaterial&&k.releaseShaderCache(_))}this.renderBufferDirect=function(_,O,H,V,N,te){O===null&&(O=le);let pe=N.isMesh&&N.matrixWorld.determinant()<0,me=_h(_,O,H,V,N);be.setMaterial(V,pe);let ge=H.index,Ie=1;if(V.wireframe===!0){if(ge=T.getWireframeAttribute(H),ge===void 0)return;Ie=2}let Ne=H.drawRange,De=H.attributes.position,Ye=Ne.start*Ie,at=(Ne.start+Ne.count)*Ie;te!==null&&(Ye=Math.max(Ye,te.start*Ie),at=Math.min(at,(te.start+te.count)*Ie)),ge!==null?(Ye=Math.max(Ye,0),at=Math.min(at,ge.count)):De!=null&&(Ye=Math.max(Ye,0),at=Math.min(at,De.count));let ot=at-Ye;if(ot<0||ot===1/0)return;Ae.setup(N,V,me,H,ge);let ht,nt=ae;if(ge!==null&&(ht=pt.get(ge),nt=he,nt.setIndex(ht)),N.isMesh)V.wireframe===!0?(be.setLineWidth(V.wireframeLinewidth*$e()),nt.setMode(C.LINES)):nt.setMode(C.TRIANGLES);else if(N.isLine){let Ee=V.linewidth;Ee===void 0&&(Ee=1),be.setLineWidth(Ee*$e()),N.isLineSegments?nt.setMode(C.LINES):N.isLineLoop?nt.setMode(C.LINE_LOOP):nt.setMode(C.LINE_STRIP)}else N.isPoints?nt.setMode(C.POINTS):N.isSprite&&nt.setMode(C.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)ya("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),nt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Ge.get("WEBGL_multi_draw"))nt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let Ee=N._multiDrawStarts,Tt=N._multiDrawCounts,_i=N._multiDrawCount,Kt=ge?pt.get(ge).bytesPerElement:1,wr=Re.get(V).currentProgram.getUniforms();for(let Ft=0;Ft<_i;Ft++)wr.setValue(C,"_gl_DrawID",Ft),nt.render(Ee[Ft]/Kt,Tt[Ft])}else if(N.isInstancedMesh)nt.renderInstances(Ye,ot,N.count);else if(H.isInstancedBufferGeometry){let Ee=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Tt=Math.min(H.instanceCount,Ee);nt.renderInstances(Ye,ot,Tt)}else nt.render(Ye,ot)};function Pe(_,O,H){_.transparent===!0&&_.side===bi&&_.forceSinglePass===!1?(_.side=Nt,_.needsUpdate=!0,Ia(_,O,H),_.side=Yi,_.needsUpdate=!0,Ia(_,O,H),_.side=bi):Ia(_,O,H)}this.compile=function(_,O,H=null){H===null&&(H=_),m=q.get(H),m.init(O),w.push(m),H.traverseVisible(function(N){N.isLight&&N.layers.test(O.layers)&&(m.pushLight(N),N.castShadow&&m.pushShadow(N))}),_!==H&&_.traverseVisible(function(N){N.isLight&&N.layers.test(O.layers)&&(m.pushLight(N),N.castShadow&&m.pushShadow(N))}),m.setupLights();let V=new Set;return _.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let te=N.material;if(te)if(Array.isArray(te))for(let pe=0;pe<te.length;pe++){let me=te[pe];Pe(me,H,N),V.add(me)}else Pe(te,H,N),V.add(te)}),m=w.pop(),V},this.compileAsync=function(_,O,H=null){let V=this.compile(_,O,H);return new Promise(N=>{function te(){if(V.forEach(function(pe){Re.get(pe).currentProgram.isReady()&&V.delete(pe)}),V.size===0){N(_);return}setTimeout(te,10)}Ge.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let mt=null;function et(_){mt&&mt(_)}function oi(){$i.stop()}function li(){$i.start()}let $i=new Vc;$i.setAnimationLoop(et),typeof self<"u"&&$i.setContext(self),this.setAnimationLoop=function(_){mt=_,L.setAnimationLoop(_),_===null?$i.stop():$i.start()},L.addEventListener("sessionstart",oi),L.addEventListener("sessionend",li),this.render=function(_,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),L.enabled===!0&&L.isPresenting===!0&&(L.cameraAutoUpdate===!0&&L.updateCamera(O),O=L.getCamera()),_.isScene===!0&&_.onBeforeRender(M,_,O,A),m=q.get(_,w.length),m.init(O),w.push(m),re.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Be.setFromProjectionMatrix(re,di,O.reversedDepth),j=this.localClippingEnabled,ye=ve.init(this.clippingPlanes,j),v=Q.get(_,f.length),v.init(),f.push(v),L.enabled===!0&&L.isPresenting===!0){let te=M.xr.getDepthSensingMesh();te!==null&&Nn(te,O,-1/0,M.sortObjects)}Nn(_,O,0,M.sortObjects),v.finish(),M.sortObjects===!0&&v.sort(F,Z),fe=L.enabled===!1||L.isPresenting===!1||L.hasDepthSensing()===!1,fe&&Se.addToRenderList(v,_),this.info.render.frame++,ye===!0&&ve.beginShadows();let H=m.state.shadowsArray;se.render(H,_,O),ye===!0&&ve.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=v.opaque,N=v.transmissive;if(m.setupLights(),O.isArrayCamera){let te=O.cameras;if(N.length>0)for(let pe=0,me=te.length;pe<me;pe++){let ge=te[pe];jo(V,N,_,ge)}fe&&Se.render(_);for(let pe=0,me=te.length;pe<me;pe++){let ge=te[pe];Xo(v,_,ge,ge.viewport)}}else N.length>0&&jo(V,N,_,O),fe&&Se.render(_),Xo(v,_,O);A!==null&&U===0&&(Ce.updateMultisampleRenderTarget(A),Ce.updateRenderTargetMipmap(A)),_.isScene===!0&&_.onAfterRender(M,_,O),Ae.resetDefaultState(),B=-1,E=null,w.pop(),w.length>0?(m=w[w.length-1],ye===!0&&ve.setGlobalState(M.clippingPlanes,m.state.camera)):m=null,f.pop(),f.length>0?v=f[f.length-1]:v=null};function Nn(_,O,H,V){if(_.visible===!1)return;if(_.layers.test(O.layers)){if(_.isGroup)H=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(O);else if(_.isLight)m.pushLight(_),_.castShadow&&m.pushShadow(_);else if(_.isSprite){if(!_.frustumCulled||Be.intersectsSprite(_)){V&&ee.setFromMatrixPosition(_.matrixWorld).applyMatrix4(re);let te=g.update(_),pe=_.material;pe.visible&&v.push(_,te,pe,H,ee.z,null)}}else if((_.isMesh||_.isLine||_.isPoints)&&(!_.frustumCulled||Be.intersectsObject(_))){let te=g.update(_),pe=_.material;if(V&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),ee.copy(_.boundingSphere.center)):(te.boundingSphere===null&&te.computeBoundingSphere(),ee.copy(te.boundingSphere.center)),ee.applyMatrix4(_.matrixWorld).applyMatrix4(re)),Array.isArray(pe)){let me=te.groups;for(let ge=0,Ie=me.length;ge<Ie;ge++){let Ne=me[ge],De=pe[Ne.materialIndex];De&&De.visible&&v.push(_,te,De,H,ee.z,Ne)}}else pe.visible&&v.push(_,te,pe,H,ee.z,null)}}let N=_.children;for(let te=0,pe=N.length;te<pe;te++)Nn(N[te],O,H,V)}function Xo(_,O,H,V){let N=_.opaque,te=_.transmissive,pe=_.transparent;m.setupLightsView(H),ye===!0&&ve.setGlobalState(M.clippingPlanes,H),V&&be.viewport(S.copy(V)),N.length>0&&La(N,O,H),te.length>0&&La(te,O,H),pe.length>0&&La(pe,O,H),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function jo(_,O,H,V){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[V.id]===void 0&&(m.state.transmissionRenderTarget[V.id]=new gr(1,1,{generateMipmaps:!0,type:Ge.has("EXT_color_buffer_half_float")||Ge.has("EXT_color_buffer_float")?Ma:Ri,minFilter:fr,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qe.workingColorSpace}));let N=m.state.transmissionRenderTarget[V.id],te=V.viewport||S;N.setSize(te.z*M.transmissionResolutionScale,te.w*M.transmissionResolutionScale);let pe=M.getRenderTarget(),me=M.getActiveCubeFace(),ge=M.getActiveMipmapLevel();M.setRenderTarget(N),M.getClearColor(X),G=M.getClearAlpha(),G<1&&M.setClearColor(16777215,.5),M.clear(),fe&&Se.render(H);let Ie=M.toneMapping;M.toneMapping=ji;let Ne=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),m.setupLightsView(V),ye===!0&&ve.setGlobalState(M.clippingPlanes,V),La(_,H,V),Ce.updateMultisampleRenderTarget(N),Ce.updateRenderTargetMipmap(N),Ge.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let Ye=0,at=O.length;Ye<at;Ye++){let ot=O[Ye],ht=ot.object,nt=ot.geometry,Ee=ot.material,Tt=ot.group;if(Ee.side===bi&&ht.layers.test(V.layers)){let _i=Ee.side;Ee.side=Nt,Ee.needsUpdate=!0,Yo(ht,H,V,nt,Ee,Tt),Ee.side=_i,Ee.needsUpdate=!0,De=!0}}De===!0&&(Ce.updateMultisampleRenderTarget(N),Ce.updateRenderTargetMipmap(N))}M.setRenderTarget(pe,me,ge),M.setClearColor(X,G),Ne!==void 0&&(V.viewport=Ne),M.toneMapping=Ie}function La(_,O,H){let V=O.isScene===!0?O.overrideMaterial:null;for(let N=0,te=_.length;N<te;N++){let pe=_[N],me=pe.object,ge=pe.geometry,Ie=pe.group,Ne=pe.material;Ne.allowOverride===!0&&V!==null&&(Ne=V),me.layers.test(H.layers)&&Yo(me,O,H,ge,Ne,Ie)}}function Yo(_,O,H,V,N,te){_.onBeforeRender(M,O,H,V,N,te),_.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),N.onBeforeRender(M,O,H,V,_,te),N.transparent===!0&&N.side===bi&&N.forceSinglePass===!1?(N.side=Nt,N.needsUpdate=!0,M.renderBufferDirect(H,O,V,N,_,te),N.side=Yi,N.needsUpdate=!0,M.renderBufferDirect(H,O,V,N,_,te),N.side=bi):M.renderBufferDirect(H,O,V,N,_,te),_.onAfterRender(M,O,H,V,N,te)}function Ia(_,O,H){O.isScene!==!0&&(O=le);let V=Re.get(_),N=m.state.lights,te=m.state.shadowsArray,pe=N.state.version,me=k.getParameters(_,N.state,te,O,H),ge=k.getProgramCacheKey(me),Ie=V.programs;V.environment=_.isMeshStandardMaterial?O.environment:null,V.fog=O.fog,V.envMap=(_.isMeshStandardMaterial?Mt:Et).get(_.envMap||V.environment),V.envMapRotation=V.environment!==null&&_.envMap===null?O.environmentRotation:_.envMapRotation,Ie===void 0&&(_.addEventListener("dispose",ie),Ie=new Map,V.programs=Ie);let Ne=Ie.get(ge);if(Ne!==void 0){if(V.currentProgram===Ne&&V.lightsStateVersion===pe)return Ko(_,me),Ne}else me.uniforms=k.getUniforms(_),_.onBeforeCompile(me,M),Ne=k.acquireProgram(me,ge),Ie.set(ge,Ne),V.uniforms=me.uniforms;let De=V.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(De.clippingPlanes=ve.uniform),Ko(_,me),V.needsLights=yh(_),V.lightsStateVersion=pe,V.needsLights&&(De.ambientLightColor.value=N.state.ambient,De.lightProbe.value=N.state.probe,De.directionalLights.value=N.state.directional,De.directionalLightShadows.value=N.state.directionalShadow,De.spotLights.value=N.state.spot,De.spotLightShadows.value=N.state.spotShadow,De.rectAreaLights.value=N.state.rectArea,De.ltc_1.value=N.state.rectAreaLTC1,De.ltc_2.value=N.state.rectAreaLTC2,De.pointLights.value=N.state.point,De.pointLightShadows.value=N.state.pointShadow,De.hemisphereLights.value=N.state.hemi,De.directionalShadowMap.value=N.state.directionalShadowMap,De.directionalShadowMatrix.value=N.state.directionalShadowMatrix,De.spotShadowMap.value=N.state.spotShadowMap,De.spotLightMatrix.value=N.state.spotLightMatrix,De.spotLightMap.value=N.state.spotLightMap,De.pointShadowMap.value=N.state.pointShadowMap,De.pointShadowMatrix.value=N.state.pointShadowMatrix),V.currentProgram=Ne,V.uniformsList=null,Ne}function qo(_){if(_.uniformsList===null){let O=_.currentProgram.getUniforms();_.uniformsList=fn.seqWithValue(O.seq,_.uniforms)}return _.uniformsList}function Ko(_,O){let H=Re.get(_);H.outputColorSpace=O.outputColorSpace,H.batching=O.batching,H.batchingColor=O.batchingColor,H.instancing=O.instancing,H.instancingColor=O.instancingColor,H.instancingMorph=O.instancingMorph,H.skinning=O.skinning,H.morphTargets=O.morphTargets,H.morphNormals=O.morphNormals,H.morphColors=O.morphColors,H.morphTargetsCount=O.morphTargetsCount,H.numClippingPlanes=O.numClippingPlanes,H.numIntersection=O.numClipIntersection,H.vertexAlphas=O.vertexAlphas,H.vertexTangents=O.vertexTangents,H.toneMapping=O.toneMapping}function _h(_,O,H,V,N){O.isScene!==!0&&(O=le),Ce.resetTextureUnits();let te=O.fog,pe=V.isMeshStandardMaterial?O.environment:null,me=A===null?M.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Zr,ge=(V.isMeshStandardMaterial?Mt:Et).get(V.envMap||pe),Ie=V.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Ne=!!H.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),De=!!H.morphAttributes.position,Ye=!!H.morphAttributes.normal,at=!!H.morphAttributes.color,ot=ji;V.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ot=M.toneMapping);let ht=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,nt=ht!==void 0?ht.length:0,Ee=Re.get(V),Tt=m.state.lights;if(ye===!0&&(j===!0||_!==E)){let bt=_===E&&V.id===B;ve.setState(V,_,bt)}let _i=!1;V.version===Ee.__version?(Ee.needsLights&&Ee.lightsStateVersion!==Tt.state.version||Ee.outputColorSpace!==me||N.isBatchedMesh&&Ee.batching===!1||!N.isBatchedMesh&&Ee.batching===!0||N.isBatchedMesh&&Ee.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Ee.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Ee.instancing===!1||!N.isInstancedMesh&&Ee.instancing===!0||N.isSkinnedMesh&&Ee.skinning===!1||!N.isSkinnedMesh&&Ee.skinning===!0||N.isInstancedMesh&&Ee.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Ee.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Ee.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Ee.instancingMorph===!1&&N.morphTexture!==null||Ee.envMap!==ge||V.fog===!0&&Ee.fog!==te||Ee.numClippingPlanes!==void 0&&(Ee.numClippingPlanes!==ve.numPlanes||Ee.numIntersection!==ve.numIntersection)||Ee.vertexAlphas!==Ie||Ee.vertexTangents!==Ne||Ee.morphTargets!==De||Ee.morphNormals!==Ye||Ee.morphColors!==at||Ee.toneMapping!==ot||Ee.morphTargetsCount!==nt)&&(_i=!0):(_i=!0,Ee.__version=V.version);let Kt=Ee.currentProgram;_i===!0&&(Kt=Ia(V,O,N));let wr=!1,Ft=!1,oa=!1,ut=Kt.getUniforms(),Gt=Ee.uniforms;if(be.useProgram(Kt.program)&&(wr=!0,Ft=!0,oa=!0),V.id!==B&&(B=V.id,Ft=!0),wr||E!==_){be.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),ut.setValue(C,"projectionMatrix",_.projectionMatrix),ut.setValue(C,"viewMatrix",_.matrixWorldInverse);let bt=ut.map.cameraPosition;bt!==void 0&&bt.setValue(C,ne.setFromMatrixPosition(_.matrixWorld)),rt.logarithmicDepthBuffer&&ut.setValue(C,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ut.setValue(C,"isOrthographic",_.isOrthographicCamera===!0),E!==_&&(E=_,Ft=!0,oa=!0)}if(N.isSkinnedMesh){ut.setOptional(C,N,"bindMatrix"),ut.setOptional(C,N,"bindMatrixInverse");let bt=N.skeleton;bt&&(bt.boneTexture===null&&bt.computeBoneTexture(),ut.setValue(C,"boneTexture",bt.boneTexture,Ce))}N.isBatchedMesh&&(ut.setOptional(C,N,"batchingTexture"),ut.setValue(C,"batchingTexture",N._matricesTexture,Ce),ut.setOptional(C,N,"batchingIdTexture"),ut.setValue(C,"batchingIdTexture",N._indirectTexture,Ce),ut.setOptional(C,N,"batchingColorTexture"),N._colorsTexture!==null&&ut.setValue(C,"batchingColorTexture",N._colorsTexture,Ce));let Wt=H.morphAttributes;if((Wt.position!==void 0||Wt.normal!==void 0||Wt.color!==void 0)&&we.update(N,H,Kt),(Ft||Ee.receiveShadow!==N.receiveShadow)&&(Ee.receiveShadow=N.receiveShadow,ut.setValue(C,"receiveShadow",N.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(Gt.envMap.value=ge,Gt.flipEnvMap.value=ge.isCubeTexture&&ge.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&O.environment!==null&&(Gt.envMapIntensity.value=O.environmentIntensity),Ft&&(ut.setValue(C,"toneMappingExposure",M.toneMappingExposure),Ee.needsLights&&xh(Gt,oa),te&&V.fog===!0&&K.refreshFogUniforms(Gt,te),K.refreshMaterialUniforms(Gt,V,z,R,m.state.transmissionRenderTarget[_.id]),fn.upload(C,qo(Ee),Gt,Ce)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(fn.upload(C,qo(Ee),Gt,Ce),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ut.setValue(C,"center",N.center),ut.setValue(C,"modelViewMatrix",N.modelViewMatrix),ut.setValue(C,"normalMatrix",N.normalMatrix),ut.setValue(C,"modelMatrix",N.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let bt=V.uniformsGroups;for(let Zt=0,On=bt.length;Zt<On;Zt++){let Qi=bt[Zt];de.update(Qi,Kt),de.bind(Qi,Kt)}}return Kt}function xh(_,O){_.ambientLightColor.needsUpdate=O,_.lightProbe.needsUpdate=O,_.directionalLights.needsUpdate=O,_.directionalLightShadows.needsUpdate=O,_.pointLights.needsUpdate=O,_.pointLightShadows.needsUpdate=O,_.spotLights.needsUpdate=O,_.spotLightShadows.needsUpdate=O,_.rectAreaLights.needsUpdate=O,_.hemisphereLights.needsUpdate=O}function yh(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return D},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(_,O,H){let V=Re.get(_);V.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Re.get(_.texture).__webglTexture=O,Re.get(_.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:H,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,O){let H=Re.get(_);H.__webglFramebuffer=O,H.__useDefaultFramebuffer=O===void 0};let Mh=C.createFramebuffer();this.setRenderTarget=function(_,O=0,H=0){A=_,D=O,U=H;let V=!0,N=null,te=!1,pe=!1;if(_){let me=Re.get(_);if(me.__useDefaultFramebuffer!==void 0)be.bindFramebuffer(C.FRAMEBUFFER,null),V=!1;else if(me.__webglFramebuffer===void 0)Ce.setupRenderTarget(_);else if(me.__hasExternalTextures)Ce.rebindTextures(_,Re.get(_.texture).__webglTexture,Re.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let Ne=_.depthTexture;if(me.__boundDepthTexture!==Ne){if(Ne!==null&&Re.has(Ne)&&(_.width!==Ne.image.width||_.height!==Ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ce.setupDepthRenderbuffer(_)}}let ge=_.texture;(ge.isData3DTexture||ge.isDataArrayTexture||ge.isCompressedArrayTexture)&&(pe=!0);let Ie=Re.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Ie[O])?N=Ie[O][H]:N=Ie[O],te=!0):_.samples>0&&Ce.useMultisampledRTT(_)===!1?N=Re.get(_).__webglMultisampledFramebuffer:Array.isArray(Ie)?N=Ie[H]:N=Ie,S.copy(_.viewport),P.copy(_.scissor),Y=_.scissorTest}else S.copy(J).multiplyScalar(z).floor(),P.copy(Te).multiplyScalar(z).floor(),Y=Ue;if(H!==0&&(N=Mh),be.bindFramebuffer(C.FRAMEBUFFER,N)&&V&&be.drawBuffers(_,N),be.viewport(S),be.scissor(P),be.setScissorTest(Y),te){let me=Re.get(_.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+O,me.__webglTexture,H)}else if(pe){let me=O;for(let ge=0;ge<_.textures.length;ge++){let Ie=Re.get(_.textures[ge]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+ge,Ie.__webglTexture,H,me)}}else if(_!==null&&H!==0){let me=Re.get(_.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,me.__webglTexture,H)}B=-1},this.readRenderTargetPixels=function(_,O,H,V,N,te,pe,me=0){if(!(_&&_.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ge=Re.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&pe!==void 0&&(ge=ge[pe]),ge){be.bindFramebuffer(C.FRAMEBUFFER,ge);try{let Ie=_.textures[me],Ne=Ie.format,De=Ie.type;if(!rt.textureFormatReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!rt.textureTypeReadable(De)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=_.width-V&&H>=0&&H<=_.height-N&&(_.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+me),C.readPixels(O,H,V,N,Le.convert(Ne),Le.convert(De),te))}finally{let Ie=A!==null?Re.get(A).__webglFramebuffer:null;be.bindFramebuffer(C.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(_,O,H,V,N,te,pe,me=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=Re.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&pe!==void 0&&(ge=ge[pe]),ge)if(O>=0&&O<=_.width-V&&H>=0&&H<=_.height-N){be.bindFramebuffer(C.FRAMEBUFFER,ge);let Ie=_.textures[me],Ne=Ie.format,De=Ie.type;if(!rt.textureFormatReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!rt.textureTypeReadable(De))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ye=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Ye),C.bufferData(C.PIXEL_PACK_BUFFER,te.byteLength,C.STREAM_READ),_.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+me),C.readPixels(O,H,V,N,Le.convert(Ne),Le.convert(De),0);let at=A!==null?Re.get(A).__webglFramebuffer:null;be.bindFramebuffer(C.FRAMEBUFFER,at);let ot=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await mu(C,ot,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Ye),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,te),C.deleteBuffer(Ye),C.deleteSync(ot),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,O=null,H=0){let V=Math.pow(2,-H),N=Math.floor(_.image.width*V),te=Math.floor(_.image.height*V),pe=O!==null?O.x:0,me=O!==null?O.y:0;Ce.setTexture2D(_,0),C.copyTexSubImage2D(C.TEXTURE_2D,H,0,0,pe,me,N,te),be.unbindTexture()};let Sh=C.createFramebuffer(),Eh=C.createFramebuffer();this.copyTextureToTexture=function(_,O,H=null,V=null,N=0,te=null){te===null&&(N!==0?(ya("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),te=N,N=0):te=0);let pe,me,ge,Ie,Ne,De,Ye,at,ot,ht=_.isCompressedTexture?_.mipmaps[te]:_.image;if(H!==null)pe=H.max.x-H.min.x,me=H.max.y-H.min.y,ge=H.isBox3?H.max.z-H.min.z:1,Ie=H.min.x,Ne=H.min.y,De=H.isBox3?H.min.z:0;else{let Wt=Math.pow(2,-N);pe=Math.floor(ht.width*Wt),me=Math.floor(ht.height*Wt),_.isDataArrayTexture?ge=ht.depth:_.isData3DTexture?ge=Math.floor(ht.depth*Wt):ge=1,Ie=0,Ne=0,De=0}V!==null?(Ye=V.x,at=V.y,ot=V.z):(Ye=0,at=0,ot=0);let nt=Le.convert(O.format),Ee=Le.convert(O.type),Tt;O.isData3DTexture?(Ce.setTexture3D(O,0),Tt=C.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(Ce.setTexture2DArray(O,0),Tt=C.TEXTURE_2D_ARRAY):(Ce.setTexture2D(O,0),Tt=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,O.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,O.unpackAlignment);let _i=C.getParameter(C.UNPACK_ROW_LENGTH),Kt=C.getParameter(C.UNPACK_IMAGE_HEIGHT),wr=C.getParameter(C.UNPACK_SKIP_PIXELS),Ft=C.getParameter(C.UNPACK_SKIP_ROWS),oa=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,ht.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ht.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Ie),C.pixelStorei(C.UNPACK_SKIP_ROWS,Ne),C.pixelStorei(C.UNPACK_SKIP_IMAGES,De);let ut=_.isDataArrayTexture||_.isData3DTexture,Gt=O.isDataArrayTexture||O.isData3DTexture;if(_.isDepthTexture){let Wt=Re.get(_),bt=Re.get(O),Zt=Re.get(Wt.__renderTarget),On=Re.get(bt.__renderTarget);be.bindFramebuffer(C.READ_FRAMEBUFFER,Zt.__webglFramebuffer),be.bindFramebuffer(C.DRAW_FRAMEBUFFER,On.__webglFramebuffer);for(let Qi=0;Qi<ge;Qi++)ut&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Re.get(_).__webglTexture,N,De+Qi),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Re.get(O).__webglTexture,te,ot+Qi)),C.blitFramebuffer(Ie,Ne,pe,me,Ye,at,pe,me,C.DEPTH_BUFFER_BIT,C.NEAREST);be.bindFramebuffer(C.READ_FRAMEBUFFER,null),be.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(N!==0||_.isRenderTargetTexture||Re.has(_)){let Wt=Re.get(_),bt=Re.get(O);be.bindFramebuffer(C.READ_FRAMEBUFFER,Sh),be.bindFramebuffer(C.DRAW_FRAMEBUFFER,Eh);for(let Zt=0;Zt<ge;Zt++)ut?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Wt.__webglTexture,N,De+Zt):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Wt.__webglTexture,N),Gt?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,bt.__webglTexture,te,ot+Zt):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,bt.__webglTexture,te),N!==0?C.blitFramebuffer(Ie,Ne,pe,me,Ye,at,pe,me,C.COLOR_BUFFER_BIT,C.NEAREST):Gt?C.copyTexSubImage3D(Tt,te,Ye,at,ot+Zt,Ie,Ne,pe,me):C.copyTexSubImage2D(Tt,te,Ye,at,Ie,Ne,pe,me);be.bindFramebuffer(C.READ_FRAMEBUFFER,null),be.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Gt?_.isDataTexture||_.isData3DTexture?C.texSubImage3D(Tt,te,Ye,at,ot,pe,me,ge,nt,Ee,ht.data):O.isCompressedArrayTexture?C.compressedTexSubImage3D(Tt,te,Ye,at,ot,pe,me,ge,nt,ht.data):C.texSubImage3D(Tt,te,Ye,at,ot,pe,me,ge,nt,Ee,ht):_.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,te,Ye,at,pe,me,nt,Ee,ht.data):_.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,te,Ye,at,ht.width,ht.height,nt,ht.data):C.texSubImage2D(C.TEXTURE_2D,te,Ye,at,pe,me,nt,Ee,ht);C.pixelStorei(C.UNPACK_ROW_LENGTH,_i),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Kt),C.pixelStorei(C.UNPACK_SKIP_PIXELS,wr),C.pixelStorei(C.UNPACK_SKIP_ROWS,Ft),C.pixelStorei(C.UNPACK_SKIP_IMAGES,oa),te===0&&O.generateMipmaps&&C.generateMipmap(Tt),be.unbindTexture()},this.initRenderTarget=function(_){Re.get(_).__webglFramebuffer===void 0&&Ce.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?Ce.setTextureCube(_,0):_.isData3DTexture?Ce.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?Ce.setTexture2DArray(_,0):Ce.setTexture2D(_,0),be.unbindTexture()},this.resetState=function(){D=0,U=0,A=null,be.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=qe._getDrawingBufferColorSpace(t),e.unpackColorSpace=qe._getUnpackColorSpace()}};var Lt={tree:[3,3,250,374],e8:[260,3,292,340],e6:[559,3,173,320],ground:[3,384,1480,305],e7:[1490,384,320,301],e3:[3,696,277,300],e4:[287,696,249,265],e5:[543,696,258,265],bush:[808,696,222,250],stone:[1037,696,290,227],p00:[1334,696,144,222],p01:[1485,696,171,222],p02:[1663,696,189,222],p10:[1859,696,169,222],p11:[3,1003,192,222],p12:[202,1003,202,222],p20:[411,1003,142,222],p21:[560,1003,178,222],p22:[745,1003,189,222],p30:[941,1003,163,222],p31:[1111,1003,189,222],p32:[1307,1003,220,222],p04:[1534,1003,133,222],p05:[1674,1003,209,222],p07:[3,1232,163,222],p14:[173,1232,140,222],p16:[320,1232,207,222],p17:[534,1232,138,222],p24:[679,1232,139,222],p27:[825,1232,144,222],p34:[976,1232,139,222],p37:[1122,1232,161,222],p15:[1290,1232,222,219],p25:[1519,1232,222,211],p08:[1748,1232,144,210],p18:[1899,1232,133,210],p28:[3,1461,136,210],p38:[146,1461,157,210],p09:[310,1461,166,210],p19:[483,1461,148,210],p29:[638,1461,154,210],p39:[799,1461,196,210],p26:[1002,1461,222,205],p06:[1231,1461,222,201],p35:[1460,1461,222,200],p36:[1689,1461,222,192],e0:[3,1678,155,190],isle:[165,1678,290,155],e1:[462,1678,115,150],p23:[584,1678,222,135],e2:[813,1678,190,125],p03:[1010,1678,222,123],p13:[1239,1678,222,118],p33:[1468,1678,222,99]};var qc={u1:[3,3,194,216],u2:[203,3,179,216],u4:[388,3,127,216],u6:[521,3,133,216],u7:[660,3,208,216],u8:[874,3,99,216],u9:[979,3,159,216],u11:[1144,3,195,216],u12:[1345,3,132,216],u14:[1483,3,175,216],c0:[1664,3,188,216],c1:[1858,3,182,216],c3:[3,225,178,216],c4:[187,225,203,216],c5:[396,225,185,216],c8:[587,225,216,216],c12:[809,225,202,216],c14:[1017,225,206,216],c10:[1229,225,216,215],u0:[1451,225,216,209],c13:[1673,225,216,209],c6:[3,447,216,206],c2:[225,447,216,201],u3:[447,447,216,199],u15:[669,447,216,193],c7:[891,447,216,192],c9:[1113,447,216,183],g1:[1895,225,141,178],g2:[1335,447,145,178],g5:[1486,447,128,178],g6:[1620,447,154,178],g8:[1780,447,102,178],g9:[3,659,173,178],g10:[1888,447,106,178],g11:[182,659,131,178],g0:[319,659,178,176],g4:[503,659,178,173],g7:[687,659,178,171],p010:[871,659,141,170],p011:[1018,659,168,170],p012:[1192,659,139,170],p013:[1337,659,156,170],p110:[1499,659,138,170],p112:[1643,659,134,170],p113:[1783,659,167,170],p210:[3,843,121,170],p211:[130,843,161,170],p212:[297,843,144,170],p310:[447,843,144,170],p312:[597,843,143,170],p313:[746,843,157,170],p015:[909,843,143,170],p017:[1058,843,145,170],p115:[1209,843,143,170],p117:[1358,843,142,170],p215:[1506,843,134,170],p217:[1646,843,132,170],p315:[1784,843,144,170],p317:[3,1019,149,170],p018:[158,1019,155,170],p019:[319,1019,131,170],p020:[1956,659,69,170],p118:[456,1019,152,170],p119:[614,1019,120,170],p120:[1934,843,75,170],p121:[740,1019,170,170],p218:[916,1019,139,170],p219:[1061,1019,118,170],p220:[1185,1019,76,170],p221:[1267,1019,167,170],p319:[1440,1019,132,170],p320:[1578,1019,86,170],p111:[1670,1019,170,169],c11:[3,1195,216,168],v0:[1846,1019,148,164],v2:[225,1195,115,164],v4:[346,1195,146,164],v5:[498,1195,96,164],v7:[600,1195,107,164],v10:[713,1195,87,164],v11:[806,1195,133,164],p114:[945,1195,170,164],p021:[1121,1195,170,164],p311:[1297,1195,170,162],p214:[1473,1195,170,162],p216:[1649,1195,170,162],p014:[1825,1195,170,159],p318:[3,1369,170,159],p213:[179,1369,170,156],p016:[355,1369,170,155],p116:[531,1369,170,150],p314:[707,1369,170,149],p316:[883,1369,170,143],v8:[1059,1369,164,142],v9:[1229,1369,164,141],v14:[1399,1369,164,141],v1:[1569,1369,164,140],v13:[1739,1369,164,137],v3:[3,1534,164,136],c15:[173,1534,216,136],u13:[395,1534,216,135],p321:[617,1534,170,133],g3:[793,1534,178,132],u5:[977,1534,216,130],u10:[1199,1534,216,107],v12:[1421,1534,164,88],v6:[1591,1534,164,77]};var{abs:So,floor:Jg}=Math,Sn=(t,e)=>t[Jg(e)%t.length],Kc=[1,.97,1,.64,1,.94,.84,.87,1,1,.94,1,1.08,.97,.93,.99,.93,1,.74,1.05,1,.93],$g={v0:.92,v1:.95,v2:1.01,v3:.94,v4:.98,v5:.94,v6:.51,v7:1,v8:.94,v9:.84,v10:1,v11:.78,v12:.62,v13:.97,v14:.85,u0:.87,u1:.95,u2:1.08,u3:.72,u4:.97,u5:.62,u6:.93,u7:.99,u8:1.13,u9:.92,u10:.61,u11:.95,u12:.93,u13:.68,u14:1.13,u15:.98,e2:.63,e6:1.06,e7:.96,e8:1,c0:1,c1:1.025,c2:.98,c3:1.03,c4:.92,c5:1.08,c6:.93,c7:.77,c8:.96,c9:.96,c10:.81,c11:.76,c12:.98,c13:.99,c14:.87,c15:.73,g0:.84,g1:.79,g2:.9,g3:.88,g4:.84,g5:.9,g6:.9,g7:.96,g8:.96,g9:1,g10:.94,g11:1.09},Eo=t=>$g[t]||1,To=(t,e)=>["v4","v9","v14","c15","g2","g6",e===2?"e8":"u11"][t];function Qg(t,e){let i=t.tell>0,r=1-t.tell/t.timer;return t.charge>0?"c11":i?t.action==="quake"?r<.16?"c4":r<.31?"c6":r<.63?"c5":r<.86?"u2":"c6":t.action==="rush"?r<.18?"c12":r<.79?"c10":"u0":r<.85?"c8":"c9":t.recovery>0?t.action==="quake"&&t.recovery>.56?t.recovery>.81?"u3":"c7":t.action==="rush"&&t.recovery>.42?"c10":t.recovery>.14?"c14":"c4":t.attackTime>0?"c9":t.hurt>0?"c13":t.entry>0?Sn(["u0","u1","c2","c1"],t.age*12):So(t.dx)>202?Sn(["u0","u1","c2","c1"],t.run/24):e?Sn(["c0","c1","c2","c3"],t.run/19):t.fire<.34?"c12":"e3"}function e0(t,e){let i=t.type===4,r=t.tell>0;return t.charge>0?i?"u5":"g4":t.attackTime>0?i?"e4":t.action==="ring"?"u7":"g7":r?t.action==="rush"?t.tell>.45?"g8":"g1":t.action==="ring"?t.tell>.23?"g11":"u7":i?"g9":"g5":t.hurt>0?i?"g2":"g6":t.entry>0||e?i?"g0":"g4":t.fire<.33?i?"g8":"g10":i&&t.dy>120?"g3":i?"u4":t.dy<-104?"e5":"u6"}function t0(t,e){let i=t.phase===2;return t.lock>0?t.lock>.97?"u9":"e8":t.charge>0?i?"u13":"u10":t.tell>0?t.action==="rain"||t.action==="nova"?i?"u14":"u8":t.action==="rush"?i?"u12":"u9":t.action==="ring"?i?"e8":"u9":t.tell<.16?i?"u15":"e7":i?"u12":"u8":t.attackTime>0?t.action==="ring"?"e8":i?"u15":"e7":t.hurt>0?i?"e8":"u11":e||t.entry>0?i?"u13":"u10":i?t.dy>0?"u12":"e8":t.dy>110||t.fire<.32?"u9":"e6"}function Zc(t){let e=So(t.dx)>37,i=So(t.dx)>186&&t.dx*t.face>0,r=t.type;return r===3?Qg(t,e):r===6?t0(t,i):r>3?e0(t,i):t.charge>0?"v12":t.attackTime>0?["e0","v8","v13"][r]:t.tell>0?r===2&&t.action==="rush"?"v11":t.tell<=.11?["e0","e1","v13"][r]:["v0","v7","v10"][r]:t.hurt||t.stagger>0?To(r,0):r===0?e?Sn(["v1","v2","v3","v2"],t.run/16):"v0":r===1?i||t.entry>0?"v6":t.dy<-35?"v5":"v7":i||t.entry>0?"e2":t.dy<-26?"v11":"v10"}var{cos:Pi,sin:Qe,PI:ni,abs:En,max:bo,min:mi,hypot:Dv}=Math,wo=2*ni,i0={cyan:"#00dfff",gold:"#ffac00",green:"#3af981",violet:"#a952ff",red:"#f81246",white:"#ffffff"},xr="#071838";function r0(t,e){let i=document.createElement("canvas");return i.width=t,i.height=e,i}function a0(t,e){let i=t.height+e.height,r=r0(2048,i+462),a=r.getContext("2d");a.drawImage(e,0,t.height);for(let[h,[u,d,p,x]]of Object.entries(qc))Lt[h]=[u,d+t.height,p,x];a.drawImage(t,0,0);let n=0,s=(h,u)=>{let d=n%21*96+3,p=i+3+Math.floor(n/21)*96;a.save(),a.translate(d+45,p+45),a.beginPath(),a.rect(-45,-45,90,90),a.clip(),a.lineCap="round",a.lineJoin="round",u(a),a.restore(),Lt[h]=[d,p,90,90],n++},o=(h,u=0)=>{let d=a.createRadialGradient(0,0,0,0,0,44);return d.addColorStop(0,"#ffffff"),d.addColorStop(.18,u?"#fff":h),d.addColorStop(.42,h+"b0"),d.addColorStop(1,h+"00"),d},l=(h,u,d=null,p=0)=>{a.beginPath(),a.arc(0,0,h,0,wo),u&&(a.fillStyle=u,a.fill()),d&&(a.strokeStyle=d,a.lineWidth=p,a.stroke())},c=(h,u)=>{a.fillStyle=u,a.beginPath();for(let[d,p]of h)a.lineTo(d,p);a.closePath(),a.fill()};for(let[h,u]of Object.entries(i0))s(h,()=>{a.fillStyle=u,a.fillRect(-45,-45,90,90)}),s("glow"+h,()=>l(44,o(u))),s("ring"+h,()=>{l(38,null,u,5),l(39,null,"white",2)}),s("shot"+h,()=>{l(44,o(u,1)),l(23,u,h==="red"?"#940747":xr,2),l(20,null,"#ffffffa8",2),l(15,"white")}),s("spark"+h,()=>c([[-44,0],[10,-23],[44,0],[9,22]],u)),s("hit"+h,()=>{let d=(p,x,v,m)=>c(Array.from({length:p*2},(f,w)=>{let M=v+w*ni/p,b=(w%2?.28:.78+.22*Qe(w*47))*x;return[Pi(M)*b,Qe(M)*b]}),m);d(13,45,.25,xr),d(13,42,.25,u),d(8,39,0,"white"),l(9,"white")}),s("beam"+h,()=>{let d=a.createLinearGradient(0,-45,0,45);for(let[p,x]of[[0,u+"00"],[.25,u+"77"],[.28,u],[.36,"#fff"],[.64,"#fff"],[.72,u],[.75,u+"77"],[1,u+"00"]])d.addColorStop(p,x);a.fillStyle=d,a.fillRect(-45,-45,90,90)});s("shadow",()=>{let h=a.createRadialGradient(0,0,1,0,0,44);h.addColorStop(0,"#011024cb"),h.addColorStop(.68,"#01142888"),h.addColorStop(1,"#03152e00"),l(44,h)}),s("ink",()=>{a.fillStyle=xr,a.fillRect(-45,-45,90,90)}),s("marker",()=>{c([[-42,-26],[0,-15],[42,-26],[0,33]],xr),c([[-31,-18],[0,-9],[31,-18],[0,21]],"#ffde12"),c([[-21,-12],[0,-5],[21,-12],[0,2]],"#fffcce")});for(let h of[!0,!1]){let u=h?"#27dd61":"#18c9ff";s(h?"health":"ki",()=>{l(42,o(u)),l(34,xr),l(30,u,"white",3),l(25,null,"#032b4e4d",3),h?(a.fillStyle="white",a.fillRect(-6,-20,12,40),a.fillRect(-20,-6,40,12)):c([[0,-21],[16,-21],[4,-4],[17,-4],[-9,23],[-4,5],[-16,5]],"white")}),s(h?"hp":"kiUp",()=>{a.font="italic 900 36px Arial",a.textAlign="center",a.textBaseline="middle",a.lineWidth=7,a.strokeStyle=xr,a.fillStyle=h?"#6aff8a":"#5ffaff";let d=h?"+23":"+39";a.strokeText(d,0,0),a.fillText(d,0,0)})}s("arc",()=>{a.beginPath(),a.moveTo(-29,-44),a.quadraticCurveTo(82,-3,-38,44),a.quadraticCurveTo(51,-3,-29,-44),a.fillStyle="white",a.fill()}),s("warning",()=>{c([[0,-40],[40,31],[-40,31]],xr),c([[0,-31],[32,26],[-32,26]],"#fb2658"),a.fillStyle="white",a.fillRect(-4,-8,8,17),a.fillRect(-4,13,8,8)});for(let h of[0,1]){let u=30+h*700,d=i+371;Lt["coil"+h]=[u,d-70,256,140],a.save(),a.translate(u,d),a.lineCap="round",a.lineJoin="round";for(let[p,x]of h?[[31,"#ff90002c"],[21,"#de5000"],[16,"#ffaf00"],[12,"#ffeb42"],[6,"#fffdeb"]]:[[27,"#ee32002c"],[19,"#b1390b"],[16,"#fa7f04"],[10,"#ffd721"],[4,"#fff596"]]){a.lineWidth=p,a.strokeStyle=x;for(let v=-1;v<3;v++){a.beginPath();for(let m=0;m<=60;m++){let f=(v*2-.5+h+m/60)*ni;a.lineTo(f*256/wo-54*Qe(f),Qe(f)*54)}a.stroke()}}a.restore()}return r}var Ao=class{constructor(e,i){this.el=e,this.sheet=i;let r=e.getContext("webgl2",{alpha:!0,antialias:!1,premultipliedAlpha:!0,powerPreference:"high-performance"});if(!r){this.ctx=e.getContext("2d");return}(this.renderer=new Yc({canvas:e,context:r,alpha:!0,antialias:!1})).setClearColor(0,0),this.scene=new Dc,this.camera=new _o(0,960,0,540,.01,40),this.camera.position.z=2;let n=new Oc(i);n.flipY=!1,n.minFilter=zt,n.magFilter=zt,n.generateMipmaps=!1;let s=this.geo=new _r,o=1536;this.pos=new Float32Array(o*4*3),this.uv=new Float32Array(o*4*2),this.fade=new Float32Array(o*4*2);for(let[u,d,p]of[["position",this.pos,3],["uv",this.uv,2],["fade",this.fade,2]])s.setAttribute(u,new Yt(d,p).setUsage(gc));let l=[];for(let u=0;u<o*4;u+=4)l.push(u,u+3,u+2,u+2,u+1,u);s.setIndex(l);let c=new fi({uniforms:{tex:{value:n}},transparent:!0,depthTest:!1,depthWrite:!1,side:2,vertexShader:"attribute vec2 fade;varying vec2 texPos;varying vec2 opacity;void main(){ texPos=uv;opacity=fade;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"uniform sampler2D tex;varying vec2 texPos;varying vec2 opacity;void main(){vec4 c=texture2D(tex,texPos);gl_FragColor=vec4(mix(c.rgb,vec3(1.),opacity.y),opacity.x*c.a);}"});c.forceSinglePass=!0;let h=new ii(s,c);h.frustumCulled=!1,this.scene.add(h)}size(e,i,{width:r,height:a,top:n}){this.W=r,this.H=a,this.top=n;let s=mi(window.devicePixelRatio||1,2,1800/bo(e,i));if(this.ctx){this.el.width=e*s,this.el.height=i*s;return}this.renderer.setSize(e*s,i*s,!1),this.camera.right=r,this.camera.top=n,this.camera.bottom=n+a,this.camera.updateProjectionMatrix()}begin(e,i){if(this.count=0,this.dx=e,this.dy=i,this.ctx){let r=this.el.height/this.H;this.ctx.setTransform(this.el.width/this.W,0,0,r,0,-this.top*r),this.ctx.clearRect(0,this.top,this.W,this.H)}}sprite(e,i,r,a,n,s=0,o=1,l=!1,c=0){if(o<=0||this.count>1533||i<-a-n||i>this.W+a+n)return;let h=Lt[e];if(!h)return;let[u,d,p,x]=h;if(i+=this.dx,r+=this.dy,this.ctx){let X=this.ctx;X.save(),X.translate(i,r),s&&X.rotate(s),l&&X.scale(-1,1),X.globalAlpha=Ze(o,0,1),X.drawImage(this.sheet,u,d,p,x,-a/2,-n/2,a,n),X.restore();return}let v=Pi(s),m=Qe(s),f=v*a/2,w=m*a/2,M=v*n/2,b=m*n/2,D=this.pos,U=this.uv,A=this.fade,B=this.count++*4,E=(u+.55)/this.sheet.width,S=(u+p-.55)/this.sheet.width,P=(d+.55)/this.sheet.height,Y=(d+x-.55)/this.sheet.height;if(l){let X=S;S=E,E=X}for(let X=0;X<4;X++,B++){let G=X===1||X===2,y=X>=2;D[B*3]=i+(G?f:-f)+(y?-b:b),D[B*3+1]=r+(G?w:-w)+(y?M:-M),U[B*2]=G?S:E,U[B*2+1]=y?Y:P,A[B*2]=o,A[B*2+1]=c}}finish(){if(!this.ctx){this.geo.setDrawRange(0,this.count*6);for(let e of Object.values(this.geo.attributes))e.clearUpdateRanges(),e.addUpdateRange(0,this.count*4*e.itemSize),e.needsUpdate=!0;this.renderer.render(this.scene,this.camera)}}};function Jc(t){let e=new Image;return new Promise((i,r)=>{e.onload=()=>i(e),e.onerror=r,e.src=new URL(t,document.baseURI)})}async function $c(t){let[e,i]=await Promise.all([Jc("art/sprites.webp"),Jc("art/motion.webp")]),r=new Ao(t,a0(e,i)),a=r.sprite.bind(r),n=document.querySelector("#sky");function s(p,x,v,m,f,w=1){a(p,x,v,m,f,0,w)}function o(p,x){s(p,r.W/2,r.top+r.H/2,r.W+50,r.H+36,x)}function l(p,x,v,m,f,w,M=1){a(p,x+Pi(m)*f*.5,v+Qe(m)*f*.5,f,w,m,M)}function c(p,x,v,m,f,w){let M=m*p;for(let b=Math.floor((M-v)/x);b<=(f+M+v)/x;b++)w(b*x-M,b)}function h(p,x,v){let{a:m,t:f,life:w,length:M}=p,b=Pi(m),D=Qe(m),U=p.x-x,A=p.y,B=w-f,E=mi(1,.42+B*11,f*6.8),S=E*(1+Qe(v*52)*.037),P=108,Y=(1-B*4.4%1)*256;function X(G){let[y,R]=Lt["coil"+G];for(let z=0;z<M;z+=P){let F=mi(P,M-z);if(F<1)break;Lt.coil=[y+Y,R,256*F/P,140],l("coil",U+b*z,A+D*z,m,F+.8,66*S,E)}}l("beamviolet",U,A,m,M,151*S,.41*E),l("beamgold",U,A,m,M,92*S,.45*E),X(0),l("beamgold",U,A,m,M,36*S,E),l("beamwhite",U,A,m,M,16*S,E),X(1);for(let G=0;G<12;G++){let y=(G*169+v*1970)%M,R=(G%2?1:-1)*(28+8*Qe(G))*S;a(G%3?"sparkgold":"sparkwhite",U+y*b-R*D,A+y*D+R*b,52,4,m,.91*E)}a("glowviolet",U,A,105*S,106*S,0,E*.84),a("glowgold",U,A,69*S,69*S,0,E),a("shotgold",U,A,43*S,43*S,0,E),a("sparkwhite",U,A,107*S,12*S,m,E),a("sparkwhite",U,A,56*S,7*S,m+ni*.5,E),a("hitgold",U+b*M,A+D*M,120*S,120*S,v*8,E)}function u(p,x,v,m){let f=1-v.wind/v.windTime,w=8+12*f+Qe(m*44)*1.45;a("glowviolet",p,x,w*3.1,w*3.1,0,.59);for(let b=0;b<9;b++){let D=(m*2.8+b*.27)%1,U=m*3.7+b*2.4,A=(1-D)*72+11;a(b%2?"sparkgold":"sparkviolet",p+Pi(U)*A,x+Qe(U)*A,26,5,U,D)}let M=87*(1-f)+w*.34;a("ringgold",p,x,M,M,0,.6),a("glowgold",p,x,w*1.48,w*1.48,0,.76),a("shotgold",p,x,w,w),a("sparkwhite",p,x,2.6*w,3,m*3),a("sparkwhite",p,x,1.9*w,3,m*3+ni/2)}function d(p,x=1){var G;let v=1-x,m=y=>{var R;return y.x+(((R=y.prevX)!=null?R:y.x)-y.x)*v},f=y=>{var R;return y.y+(((R=y.prevY)!=null?R:y.y)-y.y)*v},w=p.p,M=p.width,b=bo(0,p.time-v/60),D=p.cam+(p.prevCam-p.cam)*v,U=p.shake,A=D+p.skyScroll+(p.prevScroll-p.skyScroll)*v,B=p.escape,E=p.stage===4||B,S=U*.47*Qe(b*64),P=U*.34*Qe(b*56);r.begin(S,P),n.style.transform="translate3d("+(-5+4*Pi(A*56e-5))+"%,"+(p.sky?3:-1.6)+"%,0)",n.dataset.level!==String(p.stage)&&(n.dataset.level=p.stage),c(.48,486,188,A,M,(y,R)=>{let z=p.sky?354:Ke,F=174+45*Qe(R*3.7);a(R%3===0?"stone":"bush",y,z-F*.44,F*.87,F,0,.88,R%2),R%2===0&&a("stone",y+114,z-26,97,77)}),p.sky||c(.79,778,224,A,M,(y,R)=>{let z=Ke+10,F=194+Qe(R*5)*44;a("tree",y+38,z-F*.5,F*.67,F,0,.97,R%2),a("stone",y+115,z-40,120,93)}),(p.stage===1||p.stage===3)&&o(p.stage===1?"gold":"violet",.1),E&&o(B?"red":"violet",B?.28:.2);let Y=988;if(p.sky){c(1,310,310,D,M,(y,R)=>a("isle",y+155,Ke+96,365,246,0,1,R%2));for(let y=0;y<8;y++)a("sparkwhite",(y*219-A*3)%(M+460)+160,150+48*y,134,2,0,.43)}else c(1,Y-2,Y,A,M,(y,R)=>a("ground",y+Y*.5,Ke+81,Y,222,0,1,R%2));for(let y=bo(0,Math.floor(D/565)-1);y<=(D+M+80)/565;y++){let R=p.platform(y);R&&a("isle",R.x-D,R.y+R.width*.19,R.width,R.width*.53)}for(let y=0;y<20;y++){let R=((y*379+b*36-A*.78)%(M+180)+M+180)%(M+180)-90,z=405-(y*49+b*(E?79:24))%(382-r.top);a(E?"sparkgold":"sparkwhite",R,z,E?13:6,E?4:2,-.74,.64)}if(B){let y=tr-D;y<M+180&&(a("glowcyan",y,291,295,320),a("ringcyan",y,291,148,252),a("ringwhite",y,291,124,230),a("glowwhite",y,291,179,290));let R=p.collapse-D;if(R>-120)for(let z=Math.floor(r.top/60);z<10;z++)a("glowred",R-50,z*60,260,200),a("hitgold",R-40+Qe(b*22+z)*42,z*60,173,170,b*-5)}if(p.hero===3&&(w.wind||p.ray)){let y=w.wind?(1-w.wind/w.windTime)*.34:mi(.46,p.ray.t*1.2);o("ink",y),o("violet",y*.45)}for(let y of p.items){let R=m(y)-D,z=f(y);a("glow"+(y.type==="ki"?"cyan":"green"),R,z,75,75),a(y.type,R,z,44,44)}for(let y of p.hazards){let R=y.x-D;y.t>0?(a("beamred",R,230-p.extraSky/2,377+p.extraSky,47,ni/2,.28+Qe(b*17)*.08),a("warning",R,102-p.extraSky,42,42),a("ringred",R,Ke,84,22)):(a("beamgold",R,f(y)-57,115,51,ni/2,.86),a("hitred",R,f(y),87,87,b*9),a("shotgold",R,f(y),64,64))}for(let y of p.units){let R=m(y)-D,z=f(y),F=y.h,Z=y.type,J=Zc(y),Te=Z===0||Z===3;Te||(z+=Qe(y.clock*4)*3);let Ue=Ze((Ke-z-F/2)/220,0,1);if(a("shadow",R,Ke-1,F*(.95-.44*Ue),F*.16,0,.83-Ue*.52),y.tell>0){if(y.action==="rush"){let le=Math.atan2(y.aimY-y.y,y.aimX-y.x);l("beamred",R,z,le,y.boss?460:367,12,.77)}if(y.action==="quake"){let le=1-y.tell/y.timer;a("ringgold",R,Ke,150+247*le,44,0,.72);for(let fe of[-1,1])a("warning",R+fe*(106+le*116),Ke-24,29,29)}let ee=F*(.34+y.tell/y.timer);y.boss||a("ringred",R,z,ee,ee,0,.61),a("glowred",R,z,1.6*F,1.55*F,0,.72)}else(Z===6||y.lock>0)&&(a("glowviolet",R,z,F*1.9,F*1.97,0,.82),y.lock>0&&a("ringgold",R,z,F*(1+Pi(b*12)*.4),F*1.6,0,.83));let Be=1-Ze(y.entry-.12,0,1),ye=F*Eo(J),j=ye*Lt[J][2]/Lt[J][3],re=Te&&y.charge<=0?Ke-ye*.5:z;Te&&En(y.dx)>64&&y.charge<=0&&(re-=En(Qe(y.run*.089))*3);let ne=y.charge>0?Ze(Math.atan2(y.vy,En(y.vx)),-.65,.65)*y.face:0;if(y.charge>0||En(y.dx)>420){let ee=y.charge>0?y.face:Math.sign(y.dx);for(let le=1;le<=2;le++)a(J,R-ee*le*22,re-y.dy*le*.022,j,ye,ne,.29/le,y.face===1);for(let le=-2;le<3;le++)a("sparkred",R-ee*(F*.66+Qe(22*b+le)*22),re+le*ye*.13,92,3,ne,.77)}if(y.recovery>.27)for(let ee=0;ee<3;ee++){let le=b*7+ee*wo/3;a("hitgold",R+Pi(le)*21,re-ye*.56+Qe(le)*6,12,12,le)}if(a(J,R,re,j,ye,ne,Be,y.face===1,y.flash>0?.43:0),y.tell>0&&y.action==="nova"){let ee=58+92*(1-y.tell);a("shotviolet",R,z-41,ee,ee),a("ringred",R,z-41,ee*.8,ee*.8)}else if(y.tell>0&&y.action!=="rush"){let ee=y.action==="quake",le=(ee?37:19)+22*(1-y.tell/y.timer),fe=R+y.face*j*(ee?.05:J==="c8"?.31:.34),$e=re+ye*(ee?J==="c5"||J==="u2"?-.46:.1:-.14);a(ee?"glowgold":"shotred",fe,$e,le,le,0,.98)}else if(y.attackTime>.2&&y.action==="quake")for(let ee=-2;ee<=2;ee++)a("sparkgold",R+ee*51,Ke-24,84,21,-ni*.5+ee*.27,y.attackTime*2);if(y.hp<y.max&&(!y.boss||p.stage===3)){let ee=y.boss?92:51;s("ink",R,z-F/2-13,ee+4,7),s("red",R-ee/2+ee*y.hp/y.max/2,z-F/2-13,ee*y.hp/y.max,3.5)}if(y===p.target&&!p.clear&&p.mode==="play"&&!y.lock){let ee=Math.min(z-F*.5-23,re-ye*.5-13);a("marker",R,ee+Qe(b*6)*2,24,21,0,.94)}}let X=(y,R,z,F)=>{var re,ne;let Z=hi[R],J=y.pose,Te="p"+R+J,Ue=Z.height*Kc[J],Be=Ue*Lt[Te][2]/Lt[Te][3];J===3&&(Be=Z.height*1.23,Ue=Ze(Be*Lt[Te][3]/Lt[Te][2],Z.height*.42,Z.height*.87));let ye=m(y)-D,j=f(y)+(y.ground?(Z.height-Ue)*.5:0);if(y.ground&&J===3&&(j-=12),(J===2||J===9)&&(ye+=5*y.face),J||(j+=Qe(b*5.6)*1.15),(J===14||J===16||J===5)&&(j-=4.2),(J===7||J===20)&&(j+=Qe(b*6)*1.45),(J===11||J===12)&&(ye+=y.face*(J===11?10:5)),J===13&&(ye-=y.face*6),y.fire>0&&J===2&&(ye-=4*y.face*y.fire/.14),!F){let ee=p.landingY(m(y),f(y)+Z.height*.5);if(a("shadow",ye,ee-1,91,15,0,.71),(y.fly||y.dash||p.ray)&&a("glow"+((re=p.ray)!=null&&re.lance?"violet":Z.key),ye,j,Ue*2.7,Ue*1.93,0,(ne=p.ray)!=null&&ne.lance?.53:.77),y.dash&&l("beam"+Z.key,ye-y.face*22,j,y.face>0?ni:0,151,47,.49),y.shield>0){let le=Z.height*(1.31+Qe(b*8)*.04);a("glowcyan",ye,j,le*1.43,le*1.63,0,.55),a("ringcyan",ye,j,le,le*1.1,0,mi(.88,y.shield*2))}}if(a(Te,ye,j,Be,Ue,J===3&&!y.dash?Ze((y.vy||0)*65e-5,-.29,.29)*y.face:0,z,y.face<0,y.hurt>.13?.63:0),J===8&&y.wind&&R===3)u(ye+y.face*17,j-43,y,b);else if(J===8&&y.wind){let ee=66-100*y.wind,le=ye+y.face*[-16,12,22,17][R],fe=j-[-4,25,0,26][R];a("glow"+Z.key,le,fe,ee*1.6,ee*1.6),a("shot"+Z.key,le,fe,ee*.68,ee*.68),a("ring"+Z.key,le,fe,18+y.wind*310,18+y.wind*310)}if(J===6||J===11||J===12){let ee=y.swing-y.melee,le=J===6?-.24:J===12?-1.08:0;J===11?a("sparkwhite",ye+y.face*42,j-17,79,11,0,.76):a("arc",ye+y.face*46,j+(J===12?-29:0),J===6?109:80,119,y.face*(le+ee-.11),mi(1,y.melee*6),y.face<0)}};for(let y of p.ghosts)X(y,y.hero,y.t*2,!0);w.hp>0&&X(w,p.hero,w.ifr>0&&!w.wind&&!p.ray&&!w.shield&&!w.melee&&p.mode==="play"&&p.elapsed>1.8&&Qe(b*34)<0?.55:1,!1);for(let y of p.shots){let R=m(y)-D,z=f(y),F=y.r*3.8;l("beam"+y.key,R,z,y.a+ni,y.enemy?23:F*1.8,F*.92,.71),a(y.nova?"shotviolet":"shot"+y.key,R,z,F,F,y.a),y.nova&&a("ringred",R,z,F*.83,F*.83)}if((G=p.ray)!=null&&G.lance)h({...p.ray,x:p.ray.x+m(w)-w.x,y:p.ray.y+f(w)-w.y},D,b);else if(p.ray){let{x:y,y:R,a:z,key:F,t:Z,life:J,lance:Te,size:Ue}=p.ray;y-=D,y+=m(w)-w.x,R+=f(w)-w.y;let Be=Ue*(1+.09*Qe(b*54))*mi(1,Z*7)*1.74;l("beam"+F,y,R,z,p.ray.length,Be),a("glow"+F,y,R,Be*1.7,Be*1.7,0,.77),a("hit"+F,y,R,Be*1.02,Be*1.02,b*5);for(let ye=0;ye<16;ye++){let j=(ye*109+b*1108)%M;j<p.ray.length&&a("ring"+F,y+j*Pi(z),R+j*Qe(z),28,Be*.84,z,.81)}}for(let y of p.fx){let R=y.t/y.life,z=y.x-D,F=y.y,Z=y.size;if(y.style==="defeat"){let J=To(y.type,y.phase),Te=y.h*Eo(J);a(J,z-y.face*(1-R)*82,F-Qe(R*ni)*35,Te*Lt[J][2]/Lt[J][3],Te,-y.face*(1-R)*.8,R*.9,y.face===1,.35)}y.style==="gain"&&a(y.key==="hp"?"hp":"kiUp",z,F-42*(1-R),85,85,0,mi(1,R*2)),y.style==="spark"&&a("spark"+y.key,z,F,Z*R*1.62,R*4,y.a,mi(1,R*2)),y.style==="ring"&&a("ring"+y.key,z,F,Z*(1-R*.74),Z*(1-R*.74),0,R),y.style==="hit"&&a("hit"+y.key,z,F,Z*(1.3-R*.6),Z*(1.3-R*.6),R*1.25,mi(1,R*2)),y.style==="dust"&&a("ringwhite",z,F,Z*(2-R),16*(2-R),0,R*.65)}p.flash>0&&o("red",p.flash*.46),r.finish()}return{render:d,resize:(p,x,v)=>r.size(p,x,v)}}var Xe,ta,Ro,Co=!1,Ui=!0,Tn=!1,gi=0,bn=!1,yr=["horizon","pursuit"].map(t=>({url:new URL("./music/"+t+".mp3",document.baseURI),buffer:null,gain:null,source:null,loading:!1})),n0=()=>window.AudioContext||window.webkitAudioContext,Ot;function eh(){if(!bn||!Ui||document.hidden){Ot==null||Ot.pause();return}Ot||(Ot=new Audio,Ot.loop=!0),Ot.src!==yr[gi].url.href&&(Ot.src=yr[gi].url.href),Ot.volume=Tn?.16:.57,Ot.paused&&Ot.play().catch(()=>{})}function wa(){if(!bn)return;if(!Xe||yr[gi].failed){if(eh(),!Xe)return}else Ot==null||Ot.pause();let t=Xe.currentTime;for(let[e,i]of yr.entries()){let r=Ui&&e===gi&&!document.hidden;if(r&&!i.source&&i.buffer){let n=i.source=Xe.createBufferSource();n.buffer=i.buffer,n.loop=!0,n.connect(i.gain),n.start()}let a=i.gain.gain;if(a.cancelScheduledValues(t),a.setTargetAtTime(r&&i.source?Tn?.16:.57:0,t,Tn||!Ui?.045:.14),!r&&i.source){let n=i.source;setTimeout(()=>{i.source===n&&(e!==gi||!Ui||document.hidden)&&(n.stop(),n.disconnect(),i.source=null)},650)}}}async function wn(t){let e=yr[t];if(!(!Xe||e.loading||e.buffer||e.failed)){e.loading=!0;try{let i=await fetch(e.url);if(!i.ok)throw new Error(i.status);e.buffer=await Xe.decodeAudioData(await i.arrayBuffer())}catch{e.failed=!0}finally{e.loading=!1,wa()}}}function Mr(){if(!bn){bn=!0;try{let t=n0();Xe=new t({latencyHint:"interactive"});let e=Xe.createDynamicsCompressor();e.threshold.value=-6,e.ratio.value=8,e.knee.value=6,e.attack.value=.002,e.release.value=.16,e.connect(Xe.destination),ta=Xe.createGain(),ta.gain.value=Co?0:.69,ta.connect(e);for(let a of yr)a.gain=Xe.createGain(),a.gain.gain.value=0,a.gain.connect(e);Ro=Xe.createBuffer(1,Xe.sampleRate*2,Xe.sampleRate);let i=Ro.getChannelData(0);for(let a=0;a<i.length;a++)i[a]=Math.random()*2-1;let r=Xe.createBufferSource();r.buffer=Xe.createBuffer(1,32,Xe.sampleRate),r.connect(Xe.destination),r.start()}catch{Xe=null}}Xe&&((Xe.state==="suspended"||Xe.state==="interrupted")&&Xe.resume().then(wa).catch(()=>{}),Ui&&wn(gi)),(!Xe||yr[gi].failed)&&eh()}function Aa(t){let e=t!=null&&t.isBoss||t!=null&&t.escape?1:0;e!==gi&&(gi=e,wn(e),wa()),t&&Xe&&Ui&&t.stage>=1&&t.pack>=2&&wn(1)}function Sr(t){Tn=t,wa()}function th(t){Ui!==t&&(Ui=t,Ui&&wn(gi),wa())}function ih(t){Co=t,ta&&ta.gain.setTargetAtTime(t?0:.69,Xe.currentTime,.012)}function rh(t,e,i,r,a,n=0){let s=Xe.createGain(),o=s.gain;o.setValueAtTime(1e-4,e),o.linearRampToValueAtTime(r,e+a),n&&o.linearRampToValueAtTime(r*.81,e+a+n),o.exponentialRampToValueAtTime(1e-4,e+i),t.connect(s),s.connect(ta)}function We(t,e,i,r=.11,a="triangle",n=0,s=.005,o=0){let l=Xe.currentTime+n,c=Xe.createOscillator();c.type=a,c.frequency.setValueAtTime(t,l),c.frequency.exponentialRampToValueAtTime(e,l+i),rh(c,l,i,r,s,o),c.start(l),c.stop(l+i+.01)}function lt(t,e,i,r,a=0,n=.005,s=0,o=1){let l=Xe.createBufferSource(),c=Xe.createBiquadFilter(),h=Xe.currentTime+a;l.buffer=Ro,c.type="bandpass",c.frequency.setValueAtTime(t,h),c.frequency.exponentialRampToValueAtTime(e,h+i),c.Q.value=o,l.connect(c),rh(c,h,i,r,n,s),l.start(h,Math.random()*.25),l.stop(h+i+.01)}var Qc={};function Er(t,e=0){var a;if(!Xe||Co||document.hidden)return;let i=Xe.currentTime;if(i-((a=Qc[t])!=null?a:-1)<(t==="spark"?.079:t==="kill"?.09:.028))return;Qc[t]=i;let r=.947+.11*Math.random();switch(t){case"victory":for(let[n,s]of[[0,440],[.105,587.33],[.21,739.99],[.315,880],[.53,1108.73],[.64,1174.66]])We(s,s,.53,.13,"triangle",n,.008,.055),We(2*s,2*s,.37,.036,"sine",n+.017);for(let n of[146.83,293.66,369.99,440,587.33])We(n,n,1.8,.095,"triangle",.64,.022,.16);lt(1300,7200,.77,.1,.12,.44),lt(8500,2700,1.5,.12,.64,.007,.02);break;case"go":We(587,587,.15,.095,"triangle",.16),We(880,880,.28,.115,"triangle",.235),We(1760,1760,.2,.034,"sine",.245);break;case"select":We(560,840,.12,.13),We(840,1230,.11,.09,"sine",.062);break;case"stage":case"start":case"clear":case"revive":for(let[n,s]of(t==="clear"?[294,370,440,587,740,880]:t==="revive"?[440,659,880,1318]:[294,440,587,880]).entries())We(s,s,.42,.14,"triangle",n*.072),We(s*2,s*2,.29,.047,"sine",n*.072+.03);lt(980,6900,.51,.1,0,.085);break;case"shot":{let n=[1150,1380,914,732][e]*r;We(n,n*.2,.157,.129,"triangle",0,.004,.022),We(n*1.54,n*.35,.11,.045,"sine",.016),lt(6200,700,.144,.14),We(153,57,.136,.12,"sine");break}case"enemy":lt(2600,450,.23,.17),We(550*r,117,.21,.074,"sawtooth",0,.009,.015),We(290,126,.17,.082,"sine",.04);break;case"spark":lt(4550,1300,.09,.12),We(246*r,82,.1,.107,"sine");break;case"kill":case"boss":case"slam":{let n=t!=="kill",s=n?.99:.48;We(191*r,42,s*.72,.33,"sine",0,.002,.04),lt(3100,80,s,.47,0,.003,.058,.58),lt(620,88,s*1.12,.42,.072,.025,.067,.51),n&&(We(111,36,.9,.29,"triangle",.125),lt(1120,62,1.18,.42,.16,.023,.14,.51));break}case"hurt":We(244,59,.28,.148,"triangle"),lt(1090,112,.31,.43,0,.004,.045);break;case"jump":lt(420,2600,.22,.19,0,.035),We(225,536,.19,.063,"sine");break;case"land":lt(920,140,.14,.27),We(128,41,.17,.12,"sine");break;case"swing":lt(490,3290,.18,.28,0,.045),lt(2300,226,.14,.22,.049);break;case"impact":We(216,43,.22,.37,"sine",0,.002,.027),lt(5150,198,.17,.55,0,.002,.02,.7),lt(960,114,.3,.55,.019,.006,.03,.45),e===3&&(We(132,32,.46,.32,"triangle",.04),lt(2080,190,.48,.49,.042,.023,.064));break;case"dash":lt(5900,320,.34,.37,0,.031,.055,.6),We(463,72,.29,.13,"triangle");break;case"focus":for(let n of[1,1.016,1.5])We(217*n,790*n,.68,.088,"sine",0,.41,.13);lt(410,6400,.63,.24,0,.38,.13,1.4);for(let n=0;n<6;n++)We(1190+n*71,2650,.105,.038,"sine",.065+n*.091);break;case"cannon":We(1630,285,.63,.14,"triangle",0,.006,.061),We(176,38,.45,.31,"sine",0,.004,.07),lt(6400,410,1.03,.43,0,.008,.34,.69);for(let n=0;n<7;n++)We(570+n*54,1410+n*99,.138,.085,"sine",.045+.093*n,.028,.021);lt(1300,180,1.23,.27,.15,.034,.26,.85);break;case"charge":We(230,1046,.32,.144,"triangle",0,.185,.035),lt(380,3400,.31,.16,0,.16,.054);break;case"super":We(232,46,.55,.32,"sine"),We(1060,138,.97,.16,"triangle",.024,.02,.093),lt(4890,334,.94,.42,.02,.013,.37,.51),lt(1080,156,1.03,.31,.072,.02,.4,1.6);break;case"pickup":case"swap":We(784,880,.12,.13),We(1175,1175,.24,.142,"sine",.07),t==="swap"&&lt(234,3530,.31,.2,0,.057);break}}var I=t=>document.getElementById(t),Ln=t=>'<svg aria-hidden="true"><use href="#'+t+'"/></svg>',Po="ki-rush-namek-campaign-2",si,Pt=0,xe=null,Cn=null,qt=!1,vt="",qi=!1,Ki=!0,vi=!1,In=new Set,aa=new Map,na=new Set,Vt=null,Ra=0,Ca=0,Je=new Da,sh="ki-rush-tv-mode",He=!1,Li=!1;function s0(){try{let t=JSON.parse(localStorage.getItem(Po));(t==null?void 0:t.version)===2&&hi[t.hero]&&la[t.stage]&&la[t.stage].packs[t.pack]!=null&&t.lives>=1&&t.lives<=3&&(si=t),He=localStorage.getItem(sh)==="1",qi=localStorage.getItem("ki-rush-mute")==="1",Ki=localStorage.getItem("ki-rush-score")!=="0"}catch{}}function o0(t){si=t;try{t?localStorage.setItem(Po,JSON.stringify(t)):localStorage.removeItem(Po)}catch{}}function sa(){let t=I("app"),e=!I("victory").hidden,{rotated:i,width:r,height:a,inset:n}=Fn(innerWidth,innerHeight,He,e);if(!r||!a)return;let s=kn(r,a),o=!!xe&&!e&&s.portrait;o!==t.classList.contains("portraitGame")&&Ji(),t.classList.toggle("rotated",i),t.classList.toggle("vertical",r<=a&&!He&&!e),t.classList.toggle("portraitGame",o),t.style.width=r+"px",t.style.height=a+"px",t.style.top=(i?0:n)+"px",t.style.left=(i?n:0)+"px";let l=e||xe?o?Math.min(r/100,a/135):Math.min(a/100,r/152):r<=a?Math.min(r/100,a*.006):Math.min(a/100,r*.00645);t.style.fontSize=l+"px",xe&&!e&&(xe.resize(s.width,s.extraSky),Cn.resize(r,a,s),Cn.render(xe))}async function Do(){var t,e,i,r;try{He&&await((e=(t=screen.orientation)==null?void 0:t.lock)==null?void 0:e.call(t,"landscape")),He||(r=(i=screen.orientation)==null?void 0:i.unlock)==null||r.call(i)}catch{}}function No(){return Je.id?"Xbox controls ready":Je.available?"Press a controller button to connect":"Controller input unavailable in this browser"}function Oo(){I("app").classList.toggle("tv",He),I("tvBtn").setAttribute("aria-pressed",String(He)),I("tvState").textContent=He?"On":"Off",I("touch").hidden=I("switches").hidden=I("pauseBtn").hidden=He,I("cooldowns").hidden=I("padStatus").hidden=!He,ia(I("padStatus").lastElementChild,Je.id?"Xbox connected  \xB7  A Select  \xB7  Y Controls":No()),I("padStatus").classList.toggle("online",!!Je.id)}function Fo(t){if(!vi){He=t,Li=!1;try{localStorage.setItem(sh,He?"1":"0")}catch{}Ji(),Oo(),sa(),Do(),Er("select"),vt==="pause"?Ii():He&&Ht(I("roster").children[Pt])}}I("tvBtn").onclick=()=>Fo(!He);function ko(t){if(!He||Je.id||Li)return!0;let e=vt,i=()=>{e==="over"?hh():e==="pause"?Ii():(Zi(),Ht(I("victory").hidden?I("playBtn"):I("replayBtn")))},r=Je.available?"Pair your Xbox controller in TV settings, then press a button to connect.":"This browser does not provide gamepad input. Use a compatible browser, a keyboard or touch controls.";return br("connect","TV mode",Je.available?"Connect controller":"No gamepad access","<p>"+r+"</p>",[["Use keyboard",()=>{Li=!0,t()}],["Turn off TV mode",()=>{i(),Fo(!1)}],["Back",i]]),I("close").onclick=i,I("panelActions").lastElementChild.focus({preventScroll:!0}),!1}function Bo(){th(Ki),I("musicBtn").setAttribute("aria-pressed",String(Ki)),I("musicBtn").title=Ki?"Mute music":"Enable music",I("musicBtn").setAttribute("aria-label",I("musicBtn").title),ih(qi),I("soundBtn").innerHTML=Ln(qi?"mute":"sound"),I("soundBtn").title=qi?"Enable effects":"Mute effects",I("soundBtn").setAttribute("aria-label",I("soundBtn").title)}for(let t of["pointerdown","touchend","click"])document.addEventListener(t,Mr,{passive:!0,capture:!0});I("musicBtn").onclick=()=>{Ki=!Ki,Bo(),Ki&&Mr();try{localStorage.setItem("ki-rush-score",Ki?"1":"0")}catch{}};I("soundBtn").onclick=()=>{qi=!qi,Bo(),qi||Er("select");try{localStorage.setItem("ki-rush-mute",qi?"1":"0")}catch{}};async function l0(){var t,e;try{document.fullscreenElement?await document.exitFullscreen():document.webkitFullscreenElement?document.webkitExitFullscreen():document.documentElement.requestFullscreen?await document.documentElement.requestFullscreen():(e=(t=document.documentElement).webkitRequestFullscreen)==null||e.call(t)}catch{xe&&xe.tip("Fullscreen unavailable")}}document.fullscreenEnabled||document.webkitFullscreenEnabled||(I("fsBtn").hidden=!0);I("fsBtn").onclick=l0;window.addEventListener("resize",sa);document.addEventListener("fullscreenchange",()=>{sa(),He&&document.fullscreenElement&&Do()});window.addEventListener("contextmenu",t=>t.preventDefault());var oh='<div class="face"></div>';for(let[t,e]of hi.entries()){let i=document.createElement("button");i.className="card f"+t,i.innerHTML=oh+"<b><em>"+e.name+"</em></b>",i.title=e.name+" \xB7 "+e.move,i.onclick=()=>zo(t),I("roster").appendChild(i)}for(let t=0;t<33;t++){let e=document.createElement("i");e.style.cssText="--t:"+(1.7+Math.random()*3)+"s;--d:-"+Math.random()*5+"s;--s:"+(Math.random()*1.7+.52)+"em;top:"+Math.random()*108+"%;left:"+Math.random()*103+"%",I("specks").appendChild(e)}function zo(t,e=!0){Pt=t;let i=hi[t];e&&Er("select");for(let r=0;r<4;r++)I("roster").children[r].setAttribute("aria-pressed",String(t===r)),I("hero").children[r].classList.toggle("shown",t===r);I("app").style.setProperty("--accent",i.color),I("heroCaption").dataset.n=t,I("fighterTitle").textContent=i.name,I("powerName").textContent=i.move}function Tr(){var t,e;dh(),Zi(),Ji(),I("wipe").style.backgroundColor="transparent",Pt=(e=(t=xe==null?void 0:xe.hero)!=null?t:si==null?void 0:si.hero)!=null?e:Pt,xe=null,qt=!1,Aa(null),Sr(!1),I("match").hidden=!0,I("tools").hidden=!1,I("tools").classList.remove("paused"),I("titleScreen").hidden=!1,zo(Pt,!1),I("playBtn").querySelector("b").textContent=si?"Continue":"Start battle",I("newBtn").hidden=!si,si&&(I("newBtn").textContent="Stage 0"+(si.stage+1)+"   /   New game"),sa(),He&&Ht(I("roster").children[Pt])}var ah=t=>new Promise(e=>setTimeout(e,t)),An;function lh(){return An||(An=$c(I("scene")).then(t=>Cn=t).catch(t=>(console.error(t),An=null,null))),An}async function Dn(t){if(vi||!ko(()=>Dn(t)))return;if(vi=!0,Mr(),Er("start"),Ji(),Zi(),I("playBtn").querySelector("b").textContent="Loading\u2026",!await lh()){vi=!1,Tr(),br("error","Graphics","Loading failed","<p>Check your connection and reload the game.</p>",[["Reload",()=>location.reload()]]);return}I("wipe").className="run",await ah(203),dh();let e=Fn(innerWidth,innerHeight,He);xe=new Oa(Pt,t,Er,o0,kn(e.width,e.height).width),qt=!1,Sr(!1),Aa(xe),I("titleScreen").hidden=!0,I("tools").hidden=!0,I("tools").classList.remove("paused"),I("match").hidden=!1,Uo=-1,Lo=-1,Io=-1,sa(),gh(),Un=performance.now(),ra=0,vi=!1,(He&&!Je.id&&!Li||document.hidden)&&Ii(),await ah(299),I("wipe").className=""}I("playBtn").onclick=()=>Dn(si);I("newBtn").onclick=()=>br("reset","Campaign","New game?","<p>Starting over replaces your checkpoint in "+la[si.stage].name+".</p>",[["Start over",()=>Dn(null)],["Keep save",Zi]]);function br(t,e,i,r,a){vt=t,I("close").onclick=Ho,xe&&(I("tools").hidden=t!=="pause"),Je.reset(),I("panel").classList.toggle("guide",t==="guide"),I("panelKicker").textContent=e,I("panelTitle").textContent=i,I("panelContent").innerHTML=r,I("panelActions").textContent="",I("close").hidden=t==="over"||t==="error";for(let[o,[l,c]]of a.entries()){let h=document.createElement("button");h.className=o?"textBtn":"impact",o?h.textContent=l:h.innerHTML="<span><b>"+l+"</b></span>",h.onclick=c,I("panelActions").appendChild(h)}I("titleScreen").inert=!0,I("match").inert=!0,I("veil").hidden=!1,I("panel").scrollTop=0;let n=I("panelActions");(t==="reset"?n.lastElementChild:n.firstElementChild).focus({preventScroll:!0})}function Zi(){Je.reset(),vt="",I("veil").hidden=!0,I("titleScreen").inert=!1,I("match").inert=!1,document.activeElement instanceof HTMLButtonElement&&document.activeElement.blur()}function Ho(){vt==="guide"&&xe?Ii():vt==="pause"?Ua():vt!=="over"&&vt!=="error"&&(Zi(),He&&Ht(I("roster").children[Pt]))}I("close").onclick=Ho;function Vo(){let t=He&&!Li?[["pad","Move & fly","Stick / D-pad","Push up to fly. Flight uses ki."],["fire","Ki blast","RT","Hold to fire at the closest foe."],["jump","Jump","A","Jump once per press. Costs no ki."],["strike","Strike","X","Hold to combo and restore ki."],["dash","Dash","B","Dodge through an attack."],["bolt","Special","Y","Spend 50 ki on a signature attack."],["star","Switch","LB / RB","Cycle through your fighters."],["pause","Pause","Menu","A selects. B goes back."]]:[["pad","Move & fly","WASD / arrows","Push up to fly. Flight uses ki."],["fire","Ki blast","F","Hold to fire at the closest foe."],["jump","Jump","Space","Jump once per press. Costs no ki."],["strike","Strike","G","Hold for a 3-hit combo. Hits restore ki."],["dash","Dash","Shift","Dodge through enemy attacks."],["bolt","Special","R","Spend 50 ki on a signature attack."],["star","Switch","1\u20134 / Q",He?"HP and ki are shared.":"Tap a portrait. HP and ki are shared."],He?["pause","Pause","P / Esc","Enter selects. Esc goes back."]:["heart","Recovery","","Collect green HP and blue ki drops."]],e=(xe==null?void 0:xe.f)||hi[Pt],i=t.map(([r,a,n,s])=>"<div>"+Ln(r)+"<div><strong>"+a+" <em>"+n+"</em></strong><span>"+s+"</span></div></div>").join("");br("guide",He&&!Li?"Xbox controls":"Ki Rush","How to play",'<div class="guideGrid">'+i+'</div><p><strong style="color:'+e.color+'">'+e.name+" \xB7 "+e.move+"</strong> &nbsp; "+e.tip+"</p>",[["Got it",Ho]])}I("helpBtn").onclick=Vo;function Ii(){if(!xe||xe.over)return;xe.isBoss&&xe.mode==="play"&&xe.save(),qt=!0,Sr(!0),Ji(),I("tools").classList.add("paused"),I("tools").hidden=!1;let t=He&&!Li?'<span id="pauseStatus">'+No()+"</span>":"";br("pause","Stage 0"+(xe.stage+1)+"  /  "+xe.level.name,"Paused","<p>"+xe.level.goal+"."+t+"</p>",[["Resume",Ua],["How to play",Vo],["Fighter select",Tr]])}function Ua(){ko(Ua)&&(Ji(),Zi(),qt=!1,Sr(!1),I("tools").hidden=!0,I("tools").classList.remove("paused"),Un=performance.now(),ra=0,Mr())}I("pauseBtn").onclick=Ii;function ch(){ko(ch)&&(xe.respawn(),Ua())}function hh(){if(qt=!0,Sr(!0),Ji(),Pt=xe.hero,xe.over==="victory"){uh(xe);return}br("over","Stage 0"+(xe.stage+1)+"  /  "+xe.level.name,"Continue?","<p>Return to this fight with three lives. Enemies keep the damage you dealt.</p>",[["Continue fight",ch],["Fighter select",Tr]])}function uh(t){I("wipe").style.backgroundColor="transparent",I("titleScreen").hidden=I("match").hidden=I("tools").hidden=!0,I("victory").hidden=!1,I("winStats").hidden=I("fighterBtn").hidden=!t,I("winRibbon").hidden=!!t,I("replayBtn").querySelector("b").textContent=t?"Play again":"Back to title",t&&(I("winHero").textContent=t.f.name,I("winKills").textContent=t.kills,I("winLives").innerHTML=Ln("heart").repeat(t.lives),I("winLives").setAttribute("aria-label",String(t.lives)),Aa(null),Er("victory")),sa(),He?Ht(I("replayBtn")):I("winHeading").focus({preventScroll:!0})}function Go(t){I("victory").classList.toggle("artOnly",t),I("results").inert=t,I("artBtn").title=t?"Back to results":"View artwork",I("artBtn").setAttribute("aria-label",I("artBtn").title)}function dh(){if(I("victory").hidden)return;I("victory").hidden=!0,Go(!1);let t=new URL(location.href);t.searchParams.get("preview")==="victory"&&(t.searchParams.delete("preview"),history.replaceState(null,"",t))}I("artBtn").onclick=()=>Go(!I("results").inert);I("replayBtn").onclick=()=>{xe?Dn(null):Tr()};I("fighterBtn").onclick=Tr;function Ji(){Je.reset(),aa.clear(),na.clear(),In.clear(),Vt=null,Wo(0,0);for(let t of document.querySelectorAll("[data-act]"))t.classList.remove("held")}function Wo(t,e){let i=Math.max(1,Math.hypot(t,e));Ra=t/i,Ca=e/i,Math.abs(Ra)<.14&&(Ra=0),Math.abs(Ca)<.19&&(Ca=0),I("knob").style.transform="translate("+Ra*51+"%,"+Ca*51+"%)"}function fh(t){if((Vt==null?void 0:Vt.id)!==t.pointerId)return;let e=t.clientX-Vt.x,i=t.clientY-Vt.y,r=Vt.k;Wo(e/r,i/r)}I("padZone").onpointerdown=t=>{if(He||Vt||!xe||qt)return;t.preventDefault();let e=I("padZone"),i=I("stick").getBoundingClientRect();e.setPointerCapture(t.pointerId);let r=i.x+i.width/2,a=i.y+i.height/2,n=Math.hypot(r-t.clientX,a-t.clientY);Vt={x:n>i.width*.73?t.clientX:r,y:n>i.height*.73?t.clientY:a,k:i.width*.29,id:t.pointerId},fh(t)};I("padZone").onpointermove=fh;function c0(t){(Vt==null?void 0:Vt.id)===t.pointerId&&(Vt=null,Wo(0,0));let e=aa.get(t.pointerId);e&&(aa.delete(t.pointerId),[...aa.values()].includes(e)||e.classList.remove("held"))}for(let t of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(t,c0,!0);for(let t of document.querySelectorAll("[data-act]"))t.onpointerdown=e=>{He||!xe||qt||(e.preventDefault(),t.setPointerCapture(e.pointerId),aa.set(e.pointerId,t),t.classList.add("held"),na.add(t.dataset.act))};function Pn(t){xe.mode==="intro"?(Pt=t,xe.hero=t,xe.p.y=Ke-xe.f.height*.5,xe.save()):xe.switchTo(t)}function Ht(t){if(t){if(I("app").classList.add("navigating"),t.focus({preventScroll:!0}),t.parentNode===I("roster")){let e=Array.from(I("roster").children).indexOf(t);e!==Pt&&zo(e)}if(I("panel").contains(t)){let e=I("panel");e.scrollTop=t===I("close")?0:Math.max(0,t.offsetTop+t.offsetHeight-e.clientHeight+16)}}}document.addEventListener("pointerdown",()=>I("app").classList.remove("navigating"),!0);function h0(){let t=I("tools").hidden?[]:Array.from(I("tools").children).filter(e=>e.tagName==="BUTTON"&&!e.hidden&&!(vt==="pause"&&e===I("helpBtn")));if(vt){let e=Array.from(I("panelActions").children).map(i=>[i]);return vt==="pause"?e.unshift(t):I("close").hidden||e.unshift([I("close")]),e}return I("victory").hidden?[t,Array.from(I("roster").children),[I("playBtn")],...I("newBtn").hidden?[]:[[I("newBtn")]]]:I("results").inert?[[I("artBtn"),I("downloadArt")]]:[[I("replayBtn")],...I("fighterBtn").hidden?[]:[[I("fighterBtn")]],[I("artBtn")]]}function Pa(t,e=!1){if(vi)return;let i=!vt&&!xe&&I("victory").hidden,r=h0(),a=document.activeElement,n=r.findIndex(h=>h.includes(a));n<0&&(n=i?1:0);let s=r[n],o=s.indexOf(a),l=i&&n===1;if(o<0&&(o=l?Pt:0),t==="back"){vt?I("close").onclick():i?Ht(I("roster").children[Pt]):I("results").inert?(Go(!1),Ht(I("artBtn"))):Tr();return}if(t==="accept"||t==="menu"){if(t==="menu"&&vt==="pause"){Ua();return}if(t==="menu"&&!i)return;let h=s[o];i&&(t==="menu"||!e&&!r.some(u=>u.includes(a)))&&(h=I("playBtn")),e&&!He&&h===I("playBtn")?br("setup","Xbox controller","TV mode","<p>Play in landscape with your controller and hide the touch controls.</p>",[["Turn on TV mode",()=>{Zi(),Fo(!0),Ht(I("playBtn"))}],["Back",Zi]]):l&&h!==I("playBtn")?(h.click(),Ht(I("playBtn"))):h.click();return}let c=t==="left"||t==="up"?-1:1;if(t==="left"||t==="right"){if(i&&n===2){Ht(I("roster").children[(Pt+4+c)%4]);return}if(s.length>1){Ht(s[(o+s.length+c)%s.length]);return}}s=r[(n+r.length+c)%r.length],Ht(s[i&&s[0].parentNode===I("roster")?Pt:0])}function u0(t){if(document.hidden||!He&&(xe||!I("victory").hidden))return;let e=Je.available;if(Je.read(navigator,t),Je.lost||Je.joined||e!==Je.available){if(Je.joined&&(Li=!1),Oo(),I("pauseStatus")&&ia(I("pauseStatus"),No()),He&&Je.lost&&!qt&&xe&&!vi&&Ii(),Je.joined&&vt==="connect"){I("close").onclick(),Je.reset();return}if(Je.lost||Je.joined&&qt){Je.reset();return}}if(!Je.id||vi)return;let i=Je.pressed;if(vt||!xe||!I("victory").hidden){(i.accept||i.menu||i.special)&&Mr(),i.back?Pa("back",!0):i.menu?Pa("menu",!0):i.accept?Pa("accept",!0):i.special&&!vt&&I("victory").hidden?Vo():Je.nav&&Pa(Je.nav,!0);return}if(i.menu){Ii();return}(i.prev||i.next)&&Pn((xe.hero+(i.next?1:3))%4),Je.queue(na)}var Rn={KeyF:"fire",KeyJ:"fire",Space:"jump",KeyG:"strike",KeyK:"strike",KeyR:"special",KeyL:"special",ShiftLeft:"dash",ShiftRight:"dash"},d0={13:"Enter",27:"Escape",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",461:"Escape",10009:"Escape"},f0={ArrowLeft:"left",ArrowRight:"right",ArrowUp:"up",ArrowDown:"down",Enter:"accept",NumpadEnter:"accept",Escape:"back",BrowserBack:"back",GoBack:"back"};function ph(t){return d0[t.keyCode]||(t.code&&t.code!=="Unidentified"?t.code:t.key)||""}window.addEventListener("keydown",t=>{if(t.altKey||t.ctrlKey||t.metaKey||vi)return;Mr();let e=ph(t),i=f0[e];if(!xe||vt||!I("victory").hidden){i||vt&&e==="KeyP"?(t.preventDefault(),(!t.repeat||e.startsWith("Arrow"))&&Pa(i||"back")):!vt&&!xe&&I("victory").hidden&&/^Digit[1-4]$/.test(e)&&Ht(I("roster").children[Number(e[5])-1]);return}if(e==="KeyP"||i==="back"||He&&i==="accept"){t.preventDefault(),t.repeat||Ii();return}if(/^Digit[1-4]$/.test(e)){Pn(Number(e[5])-1);return}if(e==="KeyQ"&&!t.repeat){Pn((xe.hero+1)%4);return}(e in Rn||e.startsWith("Arrow")||["KeyA","KeyS","KeyD","KeyW"].includes(e))&&(t.preventDefault(),In.add(e),!t.repeat&&Rn[e]&&na.add(Rn[e]))});window.addEventListener("keyup",t=>In.delete(ph(t)));function mh(){Ji(),xe&&!qt&&Ii()}window.addEventListener("blur",mh);document.addEventListener("visibilitychange",()=>{document.hidden&&mh(),Sr(qt)});function p0(){let t={x:Ra,y:Ca};He&&Je.id&&Je.apply(t);for(let e of In){(e==="ArrowRight"||e==="KeyD")&&(t.x=1),(e==="ArrowLeft"||e==="KeyA")&&(t.x=-1),(e==="ArrowUp"||e==="KeyW")&&(t.y=-1),(e==="ArrowDown"||e==="KeyS")&&(t.y=1);let i=Rn[e];i&&i!=="special"&&i!=="dash"&&(t[i]=!0)}for(let e of aa.values()){let i=e.dataset.act;i!=="special"&&i!=="dash"&&(t[i]=!0)}for(let e of na)t[e]=!0;return na.clear(),t}var Uo=-1,Lo=-1,Io=-1;function ia(t,e){t.textContent!==e&&(t.textContent=e)}function nh(t,e,i=!1){let r=e>0||i;t.classList.toggle("rest",r),t.classList.toggle("ready",!r),t.style.setProperty("--wait",(e*100).toFixed(1)+"%")}function gh(){let t=xe,e=t.p;I("match").classList.toggle("escaped",t.escape&&t.mode==="cleared"),t.hero!==Uo&&(Uo=t.hero,I("fighterName").textContent=t.f.name,I("profile").firstElementChild.className="frame f"+t.hero,I("switches").textContent="",hi.forEach((a,n)=>{if(n===t.hero)return;let s=document.createElement("button");s.className="switch f"+n,s.innerHTML=oh,s.title="Switch to "+a.name,s.setAttribute("aria-label",s.title),s.onclick=()=>Pn(n),I("switches").appendChild(s)}),I("specialBtn").setAttribute("aria-label",t.f.move)),Lo!==t.lives&&(Lo=t.lives,I("lives").innerHTML=Ln("heart").repeat(t.lives),I("lives").setAttribute("aria-label",t.lives+" lives")),Io!==t.stage&&(Io=t.stage,I("stageLabel").innerHTML="<b>0"+(t.stage+1)+"</b> / "+t.level.name,I("track").innerHTML="<i></i>".repeat(6),I("timer").hidden=!t.escape);let i=t.percentage;for(let[a,n]of[...I("track").children].entries()){let s=a===t.stage?(i*100).toFixed(1)+"%":a<t.stage?"100%":"0%";n.style.getPropertyValue("--done")!==s&&n.style.setProperty("--done",s)}t.escape&&ia(I("timer"),Math.ceil(t.deadline)+"s"),I("health").style.transform="scaleX("+e.hp*.01+")",I("health").classList.toggle("low",e.hp<27),I("energy").style.transform="scaleX("+e.ki*.01+")",nh(I(He?"tvSpecial":"specialBtn"),e.superCd/5.3,e.ki<50),nh(I(He?"tvDash":"dashBtn"),e.dashCd/1.06);let r=t.units.find(a=>a.boss);if(I("bossBox").hidden=!r||!!t.banner,r){let a=t.stage===3?"Twin Guard":r.type===6?"Frieza  /  Phase "+(1+r.phase):al[r.type];ia(I("bossName"),a),I("bossHealth").style.transform="scaleX("+t.remaining/t.total+")"}if(I("banner").hidden=!t.banner,t.banner)for(let[a,n]of[t.banner.kicker,t.banner.title,t.banner.sub].entries())ia(I("banner").children[a],n);if(I("moveHint").hidden=!t.clear||t.mode!=="play",I("toast").hidden=!t.hint||!!t.banner,t.hint){let a=t.hint.text;ia(I("toast"),He&&a==="Hold Blast to auto-aim"?Li?"Hold F to auto-aim":"Hold RT to auto-aim":a)}}var Un=performance.now(),ra=0;function vh(t){u0(t);let e=Math.max(0,Math.min((t-Un)*.001,.1));if(Un=t,xe&&!qt&&!vi){for(ra+=e;ra>=1/60;)xe.tick(1/60,p0()),ra-=1/60;let i=xe.mode==="cleared"?Ze(1-xe.wait/.32,0,1):xe.mode==="intro"?Ze((xe.wait-1.87)/.38,0,1):0;I("wipe").style.backgroundColor="rgba(3,19,37,"+i+")",Cn.render(xe,ra*60),gh(),Aa(xe),xe.over&&hh()}requestAnimationFrame(vh)}s0();Bo();Oo();Tr();He&&Do();requestAnimationFrame(vh);new URLSearchParams(location.search).get("preview")==="victory"&&uh(null);window.addEventListener("load",()=>{var t;(t=navigator.connection)!=null&&t.saveData||lh()},{once:!0});})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
