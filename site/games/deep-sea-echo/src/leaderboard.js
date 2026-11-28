import { RunClock, formatTime } from './leaderboard-core.js';
const BEST_KEY = 'deep-sea-echo-best';
const $ = id => document.getElementById(id);
const localRead = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } };
const localWrite = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch {} };
const label = { easy: '简单', normal: '普通', hell: '地狱' };

// 归档版移除了在线排行榜，只在本浏览器里保留每个方向、每种难度的最快击杀用时。
export class Leaderboards {
  constructor() {
    this.clock = new RunClock(); this.round = null;
    this.best = localRead(BEST_KEY, {});
    this.dialog = $('rankings');
    document.querySelectorAll('[data-rank-open]').forEach(button => button.addEventListener('click', () => this.open()));
    $('rankClose').onclick = () => this.dialog.close();
    this.dialog.addEventListener('keydown', e => e.stopPropagation());
    this.dialog.addEventListener('keyup', e => e.stopPropagation());
  }
  setMode(mode) { this.clock.setPlaying(mode === 'playing'); }
  begin(role, difficulty) {
    this.clock.reset();
    this.round = { role, difficulty, ms: 0, won: false, finished: false };
    $('runSummary').textContent = ''; $('runSubmitStatus').textContent = '';
  }
  finish(won) {
    const round = this.round; if (!round || round.finished) return;
    this.clock.setPlaying(false); round.ms = this.clock.milliseconds; round.won = won; round.finished = true;
    if (won) {
      const key = `${round.role}:${round.difficulty}`;
      this.best[key] = Math.min(this.best[key] ?? Infinity, round.ms);
      localWrite(BEST_KEY, this.best);
    }
    this.result();
  }
  result() {
    const r = this.round; if (!r?.finished) return;
    $('runSummary').textContent = `${r.won ? '击杀用时' : '战斗用时'} ${formatTime(r.ms)} · ${label[r.difficulty]}${r.won ? '' : ' · 阵亡不计入记录'}`;
    $('runSubmitStatus').textContent = r.won ? `本机最佳 ${formatTime(this.best[`${r.role}:${r.difficulty}`])}` : '';
  }
  open() {
    this.dialog.showModal();
    this.render('deepseek'); this.render('claude');
  }
  render(role) {
    const list = $(`${role}RankList`), best = this.best;
    list.replaceChildren();
    const hasBest = ['easy', 'normal', 'hell'].some(d => Number.isFinite(best[`${role}:${d}`]));
    $(`${role}RankBest`).textContent = hasBest ? '所有记录仅保存在本浏览器中。' : '尚无获胜记录，击败对手后会记下用时。';
    for (const difficulty of ['easy', 'normal', 'hell']) {
      const tr = document.createElement('tr');
      for (const text of [label[difficulty], formatTime(best[`${role}:${difficulty}`])]) {
        const td = document.createElement('td'); td.textContent = text; tr.append(td);
      }
      list.append(tr);
    }
  }
}

// 容器 API 属于平台外壳，归档版不需要。
export async function enterToy() {}
