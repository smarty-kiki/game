export const ATTACKS=[
 {state:'attack',label:'刺潮',duration:25/30,live:[.36,.63],chain:.64,cost:9,damage:1,lunge:.7},
 {state:'attack2',label:'断流',duration:26/30,live:[.36,.53],chain:.65,cost:11,damage:1.05,lunge:.6},
 {state:'attack3',label:'回澜',duration:28/30,live:[.38,.64],chain:.92,cost:15,damage:1.4,lunge:.82}
];
export const CLAUDE_ATTACKS=[
 {state:'attack',label:'日芒',duration:25/30,live:[.48,.55],chain:.65,cost:9,damage:.85,lunge:0,projectile:1},
 {state:'attack2',label:'双星',duration:26/30,live:[.53,.6],chain:.69,cost:11,damage:.5,lunge:0,projectile:2},
 {state:'attack3',label:'花冠',duration:28/30,live:[.49,.57],chain:.92,cost:15,damage:.48,lunge:0,projectile:3}
];
export const attacksFor=id=>id==='claude'?CLAUDE_ATTACKS:ATTACKS;
export const DIFFICULTIES={
 easy:{label:'简单',hp:1100,damage:.68,pace:1.3,combo:2,aggression:.35,recover:.95},
 normal:{label:'普通',hp:1500,damage:1,pace:1,combo:3,aggression:.65,recover:.65},
 hell:{label:'地狱',hp:2100,damage:1.3,pace:.85,combo:4,aggression:.95,recover:.4}
};
// Distance-gated sequences; no opaque input reading. Phase 2 unlocks aerial and
// delayed area follow-ups, but each sequence still ends in a punishable recovery.
export const PATTERNS={
 deepseek:[
  {id:'needle',phase:1,min:0,max:3,moves:['attack','attack2']},
  {id:'pursuit',phase:1,min:2,max:20,moves:['rush','attack']},
  {id:'breakwater',phase:1,min:0,max:20,moves:['cast','rush']},
  {id:'whale',phase:2,min:0,max:12,moves:['rush','attack2','airattack']},
  {id:'undertow',phase:2,min:0,max:5,moves:['burst','rush','attack3']},
  {id:'surge',phase:2,min:0,max:4,moves:['attack','attack2','attack3','cast']}
 ],
 claude:[
  {id:'starlight',phase:1,min:0,max:20,moves:['attack','attack2']},
  {id:'corona',phase:1,min:0,max:20,moves:['cast','attack']},
  {id:'repel',phase:1,min:0,max:3,moves:['burst']},
  {id:'judgment',phase:2,min:2,max:14,moves:['attack2','rush','cast']},
  {id:'garden',phase:2,min:0,max:10,moves:['cast','attack2','burst','attack3']},
  {id:'sunfall',phase:2,min:0,max:7,moves:['airattack','attack2','rush']}
 ]
};
export function choosePattern(id,phase,distance,last,difficulty,rng=Math.random){
 const candidates=PATTERNS[id].filter(p=>p.phase<=phase&&distance>=p.min&&distance<=p.max&&p.id!==last);
 const unlocked=PATTERNS[id].filter(p=>p.phase<=phase);
 const pool=candidates.length?candidates:[unlocked.reduce((a,b)=>b.max>a.max?b:a)];
 const p=pool[Math.min(pool.length-1,Math.floor(rng()*pool.length))];
 return {...p,moves:p.moves.slice(0,Math.min(DIFFICULTIES[difficulty].combo,phase===1?2:4))};
}
export const isAttack=state=>['attack','attack2','attack3','airattack','rush','burst'].includes(state);
export function curveValue(curve,t){if(t<=curve[0][0])return curve[0][1];for(let i=1;i<curve.length;i++){if(t<=curve[i][0]){const[a,x]=curve[i-1],[b,y]=curve[i];return x+(y-x)*(t-a)/(b-a);}}return curve.at(-1)[1];}
