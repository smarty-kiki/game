export const ROLES = ['deepseek', 'claude'];
export const DIFFICULTIES = ['easy', 'normal', 'hell'];
export function formatTime(ms) {
  if (!Number.isFinite(ms) || ms < 0) return '—';
  const n = Math.round(ms);
  return `${Math.floor(n / 60000)}:${String(Math.floor(n / 1000) % 60).padStart(2, '0')}.${String(n % 1000).padStart(3, '0')}`;
}
// Wall-clock combat time, independent of rendering FPS, hit-stop and slow motion.
// Only mode=playing counts; pause, phase cinematics and the finale do not.
export class RunClock {
  constructor(now = () => performance.now()) { this.now = now; this.reset(); }
  reset() { this.elapsed = 0; this.since = null; }
  setPlaying(playing) {
    const now = this.now();
    if (this.since !== null) this.elapsed += now - this.since;
    this.since = playing ? now : null;
  }
  get milliseconds() { return Math.max(0, Math.round(this.elapsed + (this.since === null ? 0 : this.now() - this.since))); }
}
