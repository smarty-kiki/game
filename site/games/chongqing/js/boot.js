// 进门先看一眼这台设备（第五段加的）：是不是手机、有没有 WebGL2、内存大概多少，再决定
//   · 桌面：照旧，高画质，自己飞；
//   · 手机和平板：用「低」画质（贴图小一半、没有环境光遮蔽和路面反光），直接进自动游览，手指拖动转镜头；
//   · 带不动的（没有 WebGL2、软件渲染、内存太小、上次打开时浏览器撑不住了）：不硬跑，显示一页「建议用电脑打开」，带一张截图和一个「仍然试试」。
// 网址参数：mobile=1 / 0 强制当成手机 / 桌面；q=low 强制低画质；gate=1 强制显示「建议用电脑打开」那一页（截图、测试用）。
const Q = new URLSearchParams(location.search), $ = id => document.getElementById(id);
const ua = navigator.userAgent || '', touch = (window.matchMedia && matchMedia('(pointer: coarse)').matches) || navigator.maxTouchPoints > 1;
const mobile = Q.get('mobile') === '1' || (Q.get('mobile') !== '0' && touch && (/Mobi|Android|iPhone|iPad|iPod/i.test(ua) || Math.min(screen.width, screen.height) < 820));
/* 来源识别（11/18 Gary：「游戏本身做一下来源识别」）：这个人是从哪儿点进来的。先看网址上的 utm_source / from / ref，没有就看上一页的域名，再没有算直接打开。
   记在这一次会话里（window.__src），计时赛往服务器报成绩时带上（js/race.js），页面上去情报站的链接也带着它。游戏自己不另外往外发请求。 */
try { const k = 'cq.src'; let v = sessionStorage.getItem(k); if (!v) { v = Q.get('utm_source') || Q.get('from') || Q.get('ref') || ''; if (!v && document.referrer) { try { const h = new URL(document.referrer).hostname; if (h && h !== location.hostname) v = h; else if (h) v = 'site:' + (new URL(document.referrer).pathname.split('/')[1] || 'home'); } catch (e) { /* 上一页的地址读不了：不记 */ } } v = (v || 'direct').slice(0, 60).replace(/[^\w.:\-]/g, '_'); sessionStorage.setItem(k, v); } window.__src = v; } catch (e) { window.__src = 'direct'; }
const en = (Q.get('lang') || 'zh') === 'en';      /* PLAY/ARCHIVE 镜像默认简体中文；?lang=en 可用英文打开 */
function probe() {
  const r = { gl2: false, hf: false, maxTex: 0, renderer: '', soft: false, mem: navigator.deviceMemory || 0 };
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (gl) {
      r.gl2 = true; r.hf = !!(gl.getExtension('EXT_color_buffer_half_float') || gl.getExtension('EXT_color_buffer_float')); r.maxTex = gl.getParameter(gl.MAX_TEXTURE_SIZE);
      const d = gl.getExtension('WEBGL_debug_renderer_info'); r.renderer = String(d ? gl.getParameter(d.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER));
      r.soft = /swiftshader|llvmpipe|software|basic render/i.test(r.renderer);
      r.textureCaps = {
        astc: !!gl.getExtension('WEBGL_compressed_texture_astc'),
        etc: !!gl.getExtension('WEBGL_compressed_texture_etc'),
        bc7: !!gl.getExtension('EXT_texture_compression_bptc')
      };
      const l = gl.getExtension('WEBGL_lose_context'); if (l) l.loseContext();
    }
  } catch (e) { /* 当成没有 */ }
  return r;
}
const P = probe();
let crashed = false; try { const t = Number(sessionStorage.getItem('cq-boot') || 0); crashed = t > 0 && Date.now() - t < 6e5; } catch (e) { /* 隐私模式 */ }
// no：肯定跑不了；weak：多半带不动；ok
const verdict = !P.gl2 || !P.hf || P.maxTex < 2048 ? 'no' : (P.soft || (P.mem && P.mem < (mobile ? 3 : 4)) || crashed) ? 'weak' : 'ok';
const BOOT = window.__boot = { mobile, low: mobile || Q.get('q') === 'low', probe: P, verdict, crashed,
  alive() { try { sessionStorage.removeItem('cq-boot'); } catch (e) { /* 没事 */ } },      /* 游戏顺利跑了一阵以后叫一下：下次进来不再当成「上次撑不住了」 */
  fail(why) { gate(why); },
};
const TXT = {
  no: ['这台设备打不开这个页面', '它需要 WebGL2，这个浏览器没有或者被关掉了。请换一台电脑，用新一点的 Chrome、Edge 或 Safari 打开。', 'This device cannot run it', 'It needs WebGL2, which this browser does not have (or has turned off). Please open it on a computer with a recent Chrome, Edge or Safari.'],
  weak: ['建议用电脑打开', '这是一个画面比较重的 3D 页面，这台设备的显卡或内存多半带不动，硬开可能会很卡，或者把浏览器撑到闪退。用电脑打开是下面这个样子。', 'Best viewed on a computer', 'This is a heavy 3D page and this device will probably struggle: it may stutter, or the browser may run out of memory and reload. On a computer it looks like this.'],
  crashed: ['建议用电脑打开', '刚才打开的时候浏览器没撑住。这台设备多半带不动，用电脑打开是下面这个样子。', 'Best viewed on a computer', 'The browser gave up last time. This device probably cannot handle it. On a computer it looks like this.'],
  lost: ['显卡撑不住了', '画面太重，浏览器把 3D 画面停掉了。可以用低画质再开一次，或者换电脑打开。', 'The graphics context was lost', 'The scene was too heavy and the browser stopped the 3D view. You can retry in low quality, or open it on a computer.'],
  model: ['模型解码器加载失败', '请刷新重试，或使用支持 WebAssembly 的浏览器。', 'Model decoder failed to load', 'Refresh the page or use a browser with WebAssembly support.'],
  error: ['没能加载出来', '有文件下了好几次都没下完，多半是网络不稳。已经下好的浏览器记着，再试一次会快一些。', 'It failed to load', 'Something went wrong while downloading or starting up, most likely the network. You can try again.'],
};
function gate(why) {
  const t = TXT[why] || TXT.weak, g = $('gate'); $('load').classList.add('off'); g.classList.remove('off'); document.body.classList.add('gated');
  $('gate-title').textContent = t[en ? 2 : 0]; $('gate-text').textContent = t[en ? 3 : 1];
  const go = $('gate-go'), cp = $('gate-copy');
  go.textContent = why === 'lost' || why === 'error' ? (en ? 'Try again in low quality' : '用低画质再试一次') : (en ? 'Try anyway' : '仍然试试'); go.classList.toggle('off', why === 'no');
  go.onclick = () => { if (why === 'lost' || why === 'error') { const q = new URLSearchParams(location.search); q.set('q', 'low'); q.delete('gate'); location.search = q.toString(); return; } g.classList.add('off'); $('load').classList.remove('off'); document.body.classList.remove('gated'); BOOT.low = true; BOOT.forced = true; start(); };
  cp.textContent = en ? 'Copy the link' : '复制链接，回头用电脑开';
  cp.onclick = async () => { try { await navigator.clipboard.writeText(location.origin + location.pathname); cp.textContent = en ? 'Copied' : '已复制'; } catch (e) { cp.textContent = location.origin + location.pathname; } };
}
async function start() {
  try { sessionStorage.setItem('cq-boot', String(Date.now())); } catch (e) { /* 没事 */ }
  addEventListener('pagehide', BOOT.alive);      /* 正常刷新、关掉、跳走都会走到这里，把标记清掉；只有浏览器被撑到闪退时走不到，标记留着，下次进来就知道 */
  const engine=document.createElement('link');
  engine.rel='modulepreload'; engine.href=new URL('../lib/three.module.js',import.meta.url);
  document.head.append(engine);
  if([...Q.keys()].every(k=>['lang','cdn','q','force','mobile','from','ref'].includes(k) || k.startsWith('utm_'))){
    const files=['./assets/index.json','./assets/manifest.json','./assets_min/manifest.json'];
    if(BOOT.low || Q.get('q')==='low')files.push('./assets_lo/manifest.json');
    BOOT.manifests=new Map(files.map(path=>[path,fetch(path,{cache:'no-cache'}).then(r=>r.ok?r.json():null).catch(()=>null)]));
    BOOT.openingAssets=import('./assets.js?v=540a81c8f0').then(m=>m.interactiveAssets(BOOT.low || Q.get('q')==='low',(n,label)=>BOOT.progress?.(n,label)));
    BOOT.openingAssets.catch(()=>{}); // main reports failures through the device gate.
  }
  try { await import('./main.js?v=540a81c8f0'); } catch (e) { console.error(e); gate(e.code === 'meshopt' ? 'model' : 'error'); }
}
if (mobile) document.body.classList.add('mobile'); if (en) { document.body.classList.add('en'); document.documentElement.lang = 'en'; }
if (Q.get('gate') === '1') gate(Q.get('why') || 'weak'); else if (verdict !== 'ok' && !Q.has('view') && Q.get('force') !== '1') gate(verdict === 'no' ? 'no' : crashed ? 'crashed' : 'weak'); else start();
