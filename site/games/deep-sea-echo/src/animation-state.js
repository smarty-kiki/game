export const STATES={idle:{loop:true},walk:{loop:true},run:{loop:true},guard:{loop:true},stop:{duration:13/30},attack:{duration:25/30},attack2:{duration:26/30},attack3:{duration:28/30},cast:{duration:1.15},airattack:{duration:.9},burst:{duration:1.25},rush:{duration:.8},dodge:{duration:1.3},jump:{duration:1},heal:{duration:1.8},hit:{duration:.6},death:{duration:2.2},death_back:{duration:1.5},death_knees:{duration:3.5}};
const dead=s=>s.startsWith('death');
export class CharacterStateMachine{
 constructor(adapter){this.adapter=adapter;this.state='idle';this.elapsed=0;this.speed=0;adapter.play('idle',0,true);}
 enter(name,fade=.15){if(!STATES[name])throw Error(`Unknown state ${name}`);this.state=name;this.elapsed=0;this.adapter.play(name,fade,!!STATES[name].loop);}
 trigger(name){if(!STATES[name]||dead(this.state))return false;if(dead(name)){this.enter(name,.12);return true;}if(name==='hit'){if(this.invulnerable)return false;this.enter(name,.08);return true;}if(STATES[this.state].duration&&this.state!=='stop')return false;this.enter(name,name==='dodge'?.06:.1);return true;}
 update(dt,speed=0){this.speed=speed;this.elapsed+=dt;if(dead(this.state)||this.state==='guard')return;const def=STATES[this.state];if(this.state==='stop'&&speed>.1){this.enter(speed>.65?'run':'walk',.12);return;}if(def.duration&&this.elapsed<def.duration)return;const next=speed>.65?'run':speed>.06?'walk':'idle';if(next==='idle'&&['walk','run'].includes(this.state)){this.enter('stop',.12);return;}if(this.state!==next)this.enter(next,.12);}
 reset(){this.speed=0;this.enter('idle',.1);}
 get movementLocked(){return ['attack','attack2','attack3','cast','airattack','burst','rush','heal','hit','death','death_back','death_knees','guard'].includes(this.state);}
 get invulnerable(){return this.state==='dodge'&&this.elapsed>=.08&&this.elapsed<.94;}
}
