import { COPY } from './copy.js?v=13';

// The heads-up display. Thin lines at the edges of the picture; nothing sits on the fight itself.
const $ = (s) => document.querySelector(s);
const css = (n) => '#' + n.toString(16).padStart(6, '0');

export class Hud {
  constructor() {
    document.querySelectorAll('[data-copy]').forEach((e) => { const v = e.dataset.copy.split('.').reduce((o, k) => (o ? o[k] : null), COPY); if (v) e.textContent = v; });
    $('#keys').innerHTML = COPY.keys.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('');
    $('#combatHint').innerHTML = COPY.hint.map(([k, v]) => `<span><kbd>${k}</kbd>${v}</span>`).join('');
    for (const b of document.querySelectorAll('[data-difficulty]')) b.textContent = COPY.difficulty[b.dataset.difficulty].name;
    this.el = { player: $('#playerHud'), hp: $('#hpFill'), hpTrail: $('#hpTrail'), energy: $('#energyFill'), boss: $('#bossFill'), bossTrail: $('#bossTrail'), bossHud: $('#bossHud'), dmg: $('#bossDmg'), pips: $('#heals'), skill: $('#skill'), toast: $('#toast'), banner: $('#banner'), hint: $('#combatHint'), tell: $('#tell') };
    this.dmg = 0; this.dmgT = 0; this.toastT = 0; this.bannerT = 0; this.lastBoss = 1;
  }
  start(player, boss) {
    const root = document.documentElement.style;
    root.setProperty('--me', css(player.p.color)); root.setProperty('--foe', css(boss.p.color));
    $('#playerName').textContent = player.p.name; $('#bossName').textContent = boss.p.name; $('#bossTitle').textContent = boss.p.title;
    this.dmg = 0; this.dmgT = 0; this.el.dmg.classList.remove('on'); this.el.bossHud.classList.remove('two'); this.el.tell.textContent = '';
    for (const e of [this.el.hp, this.el.hpTrail, this.el.boss, this.el.bossTrail]) e.style.width = '100%';
  }
  update(player, boss, playTime) {
    const e = this.el, hp = player.hp / player.max, bp = boss.hp / boss.max;
    e.hp.style.width = e.hpTrail.style.width = hp * 100 + '%';
    e.boss.style.width = e.bossTrail.style.width = bp * 100 + '%';
    e.energy.style.width = player.energy + '%';
    e.player.classList.toggle('low', hp < 0.3); e.player.classList.toggle('spent', player.energy < 18);
    e.player.setAttribute('aria-label', `生命 ${player.hp} / ${player.max}`);
    e.bossHud.classList.toggle('two', boss.phase === 2);
    for (let i = 0; i < 3; i++) e.pips.children[i].classList.toggle('used', i >= player.heal);
    e.skill.style.setProperty('--p', 1 - player.cd / 4); e.skill.classList.toggle('ready', player.cd <= 0);
    e.hint.classList.toggle('gone', playTime > 8);
    if (!boss.move) e.tell.textContent = '';
  }
  /** Damage to the boss gathers into one number, shown at the end of the bar while the blows keep coming. */
  hit(n) { this.dmg += n; this.dmgT = 1.8; this.el.dmg.textContent = this.dmg; this.el.dmg.classList.add('on'); }
  hint(text, seconds = 2.2) { this.el.toast.textContent = text; this.el.toast.classList.add('on'); this.toastT = seconds; }
  banner(title, sub = '', seconds = 2.6) {
    const b = this.el.banner; b.querySelector('h2').textContent = title; b.querySelector('p').textContent = sub;
    b.classList.remove('on'); void b.offsetWidth; b.classList.add('on'); this.bannerT = seconds;
  }
  /** Timers, every frame whatever the mode. */
  tick(dt) {
    if (this.dmgT > 0 && (this.dmgT -= dt) <= 0) { this.dmg = 0; this.el.dmg.classList.remove('on'); }
    if (this.toastT > 0 && (this.toastT -= dt) <= 0) this.el.toast.classList.remove('on');
    if (this.bannerT > 0 && (this.bannerT -= dt) <= 0) this.el.banner.classList.remove('on');
  }
  clear() { this.toastT = this.bannerT = 0; this.el.toast.classList.remove('on'); this.el.banner.classList.remove('on'); }
}
