export function canEvade(c){return c.dodgeCd<=0&&c.energy>=18&&!(c.fsm.state==='dodge'||c.fsm.state.startsWith('death'))&&!(c.move&&c.move.t<.16)&&!(c.fsm.state==='heal'&&c.fsm.elapsed<.25);}
export function isPerfectWindow(c){return c.fsm.invulnerable&&!c.perfect&&c.fsm.elapsed<=.48;}
export function airborneHeight(c){if(!['jump','airattack'].includes(c.fsm.state))return 0;const duration=c.fsm.state==='jump'?1:.9;return Math.sin(Math.PI*Math.min(1,c.fsm.elapsed/duration))*.85;}
