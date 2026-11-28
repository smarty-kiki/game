// 二维码（第八段，成绩卡用）：自己写的最小实现，只管「一小段网址 → 黑白方格」。字节模式、纠错等级 M、版本 1 到 5（最多 84 个字节）。
// 没有引库：成绩卡上只印一个固定的网址，用不着整套。算出来的码拿 macOS 自带的识别器验过（tools/qr_check.sh）。
const EC = [null, [1, 16, 10], [1, 28, 16], [1, 44, 26], [2, 32, 18], [2, 43, 24]];      // 每个版本：几块、每块几个数据字、几个纠错字
const EXP = new Uint8Array(512), LOG = new Uint8Array(256); { let x = 1; for (let i = 0; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x & 256) x ^= 0x11d; } for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255]; }
const mul = (a, b) => a && b ? EXP[LOG[a] + LOG[b]] : 0;
function rs(data, n) {      // 里德-所罗门纠错字
  let g = [1]; for (let i = 0; i < n; i++) { const t = new Array(g.length + 1).fill(0); for (let j = 0; j < g.length; j++) { t[j] ^= g[j]; t[j + 1] ^= mul(g[j], EXP[i]); } g = t; }
  const r = new Array(n).fill(0); for (const d of data) { const f = d ^ r.shift(); r.push(0); for (let j = 0; j < n; j++) r[j] ^= mul(g[j + 1], f); } return r;
}
export function qrMatrix(text) {
  const bytes = Array.from(new TextEncoder().encode(text)); let v = 1; while (v <= 5 && EC[v][0] * EC[v][1] - 2 < bytes.length) v++; if (v > 5) return null;
  const [nb, nd, ne] = EC[v], total = nb * nd, bits = []; const put = (val, n) => { for (let i = n - 1; i >= 0; i--) bits.push((val >> i) & 1); };
  put(4, 4); put(bytes.length, 8); for (const b of bytes) put(b, 8); for (let i = 0; i < 4 && bits.length < total * 8; i++) bits.push(0); while (bits.length % 8) bits.push(0);
  const cw = []; for (let i = 0; i < bits.length; i += 8) cw.push(parseInt(bits.slice(i, i + 8).join(''), 2)); for (let k = 0; cw.length < total; k++) cw.push(k % 2 ? 0x11 : 0xec);
  const blocks = [], ecs = []; for (let b = 0; b < nb; b++) { const d = cw.slice(b * nd, (b + 1) * nd); blocks.push(d); ecs.push(rs(d, ne)); }
  const out = []; for (let i = 0; i < nd; i++) for (const b of blocks) out.push(b[i]); for (let i = 0; i < ne; i++) for (const e of ecs) out.push(e[i]);
  const n = 17 + 4 * v, M = Array.from({ length: n }, () => new Array(n).fill(false)), F = Array.from({ length: n }, () => new Array(n).fill(false));
  const set = (x, y, d) => { if (x >= 0 && y >= 0 && x < n && y < n) { M[y][x] = d; F[y][x] = true; } };
  for (const [cx, cy] of [[3, 3], [n - 4, 3], [3, n - 4]]) for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) { const d = Math.max(Math.abs(dx), Math.abs(dy)); set(cx + dx, cy + dy, d !== 2 && d !== 4); }
  for (let i = 0; i < n; i++) { if (!F[6][i]) set(i, 6, i % 2 === 0); if (!F[i][6]) set(6, i, i % 2 === 0); }
  if (v >= 2) for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) set(n - 7 + dx, n - 7 + dy, Math.max(Math.abs(dx), Math.abs(dy)) !== 1);
  const fmt = mask => { const data = mask; let rem = data; for (let i = 0; i < 10; i++) rem = (rem << 1) ^ ((rem >>> 9) * 0x537); const b = ((data << 10) | rem) ^ 0x5412, bit = i => ((b >>> i) & 1) === 1;      // 纠错等级 M 的两位是 00
    for (let i = 0; i <= 5; i++) set(8, i, bit(i)); set(8, 7, bit(6)); set(8, 8, bit(7)); set(7, 8, bit(8)); for (let i = 9; i < 15; i++) set(14 - i, 8, bit(i));
    for (let i = 0; i < 8; i++) set(n - 1 - i, 8, bit(i)); for (let i = 8; i < 15; i++) set(8, n - 15 + i, bit(i)); set(8, n - 8, true); };
  fmt(0);      // 先把格式信息的位置占上
  let i = 0; for (let right = n - 1; right >= 1; right -= 2) { if (right === 6) right = 5; for (let vert = 0; vert < n; vert++) for (let j = 0; j < 2; j++) { const x = right - j, up = ((right + 1) & 2) === 0, y = up ? n - 1 - vert : vert; if (!F[y][x] && i < out.length * 8) { M[y][x] = ((out[i >>> 3] >>> (7 - (i & 7))) & 1) === 1; i++; } } }
  const MASK = [(x, y) => (x + y) % 2 === 0, (x, y) => y % 2 === 0, (x, y) => x % 3 === 0, (x, y) => (x + y) % 3 === 0, (x, y) => (Math.floor(x / 3) + Math.floor(y / 2)) % 2 === 0, (x, y) => x * y % 2 + x * y % 3 === 0, (x, y) => (x * y % 2 + x * y % 3) % 2 === 0, (x, y) => ((x + y) % 2 + x * y % 3) % 2 === 0];
  const apply = m => { for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (!F[y][x] && MASK[m](x, y)) M[y][x] = !M[y][x]; };
  const penalty = () => { let p = 0; for (let y = 0; y < n; y++) for (const row of [M[y], M.map(r => r[y])]) { let run = 1; for (let x = 1; x < n; x++) { if (row[x] === row[x - 1]) { run++; if (run === 5) p += 3; else if (run > 5) p++; } else run = 1; } }
    for (let y = 0; y < n - 1; y++) for (let x = 0; x < n - 1; x++) if (M[y][x] === M[y][x + 1] && M[y][x] === M[y + 1][x] && M[y][x] === M[y + 1][x + 1]) p += 3; let dark = 0; for (const r of M) for (const c of r) if (c) dark++; return p + Math.floor(Math.abs(dark * 20 / (n * n) - 10)) * 10; };
  let best = 0, bp = 1e9; for (let m = 0; m < 8; m++) { apply(m); fmt(m); const p = penalty(); if (p < bp) { bp = p; best = m; } apply(m); }
  apply(best); fmt(best); return M;
}
// 画到画布上：(x, y) 是左上角，size 是连白边在内的边长
export function drawQR(g, text, x, y, size) {
  const M = qrMatrix(text); if (!M) return false; const n = M.length, q = 3, u = size / (n + q * 2);
  g.fillStyle = '#fff'; g.fillRect(x, y, size, size); g.fillStyle = '#111'; for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) if (M[j][i]) g.fillRect(Math.floor(x + (i + q) * u), Math.floor(y + (j + q) * u), Math.ceil(u), Math.ceil(u)); return true;
}
