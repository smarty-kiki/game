// I4 decoder and navigation revision e742f77ffd
// 下载素材，报进度。全部同源、用 fetch 取，贴图走 createImageBitmap（线上的 CSP 不许 blob: 图片地址）。
import {packedAssets} from './r7_stream.js?v=540a81c8f0';
import * as THREE from '../lib/three.module.js';
import { RGBELoader } from '../lib/addons/loaders/RGBELoader.js';
import { GLTFLoader } from '../lib/addons/loaders/GLTFLoader.js';

const LABEL = [['hero/', '楼的立面、车和路面的贴图'], ['tex/', '路面、墙面、地面的贴图'], ['sky/', '天空'], ['lm/', '烘好的光照'], ['veg/', '树'], ['snd/', '声音'], ['mdl/', '车和人的模型']];
/* 第八段：素材的地址。assets/index.json 里是每个文件的内容哈希（tools/build_index.py 写的），取的时候带上 ?v=哈希：
   服务器对带 v= 的回一年不变的缓存，内容一变哈希就变。js/props.js 取 assets2/ 也走这个。没有 index.json（本机临时改素材）就不带，照样能跑 */
let HASH = null;
export const assetUrl = p => { p = p.replace(/^\.\//, ''); const h = HASH && HASH[p]; return './' + p + (h ? '?v=' + h : ''); };
window.__assetUrl = assetUrl;
/* 下载一个文件，拿到全部字节。断在半路（连接被重置、内容没下全）、15 秒一个字节都没来（卡住），都算这一次失败，等一下从头再下，最多 tries 次。
   Gary 11/16 傍晚两次打开都是「没能加载出来」：原来只在 fetch 本身失败时重试，内容读到一半断了不重试，几十个文件里断一个整个游戏就起不来；卡住了也没有超时，会一直等。
   onBytes(n)：收到 n 个字节报一次，进度条跟着字节走；重下之前报 -1，前面算进去的要扣掉 */
export async function grab(url, opt = {}, onBytes = () => {}, tries = 6) {
  let last = null;
  for (let k = 0; k < tries; k++) {
    if (k) { onBytes(-1); await new Promise(r => setTimeout(r, Math.min(700 * 2 ** (k - 1), 6000))); }
    const ac = new AbortController(); let t = 0; const arm = () => { clearTimeout(t); t = setTimeout(() => ac.abort(), 15000); };
    try {
      arm(); const r = await fetch(url, { ...opt, signal: ac.signal });
      if (!r.ok) { clearTimeout(t); last = new Error(r.status + ' ' + url); if (r.status === 404) break; continue; }
      const rd = r.body.getReader(), parts = []; let n = 0;
      for (;;) { arm(); const { done, value } = await rd.read(); if (done) break; parts.push(value); n += value.length; onBytes(value.length); }
      clearTimeout(t); const out = new Uint8Array(n); let o = 0; for (const p of parts) { out.set(p, o); o += p.length; } return out.buffer;
    } catch (e) { clearTimeout(t); last = e; }
  }
  throw last || new Error('下载失败 ' + url);
}
const mime = u => { u = u.split('?')[0]; return /\.png$/.test(u) ? 'image/png' : /\.webp$/.test(u) ? 'image/webp' : /\.jpe?g$/.test(u) ? 'image/jpeg' : /\.json$/.test(u) ? 'application/json' : 'application/octet-stream'; };
/* 和 fetch 回来的一样用（.json() .blob() .arrayBuffer()），只是字节已经全部下完、断了重下过。js/props.js 取 assets2/ 也走它 */
const grabOrigin = async (url, opt, onBytes, tries) => new Response(new Blob([await grab(url, opt, onBytes, tries)], { type: mime(url) }));
/* PLAY/ARCHIVE 镜像：原站指向腾讯云上海对象存储的大陆 CDN 回源已停用；全部素材改为从本镜像同源读取。
   The original China-mainland CDN fallback is disabled in this mirror; every asset is fetched from the same origin. */
export const grabRes = async (url, opt, onBytes, tries) => grabOrigin(url, opt?.later ? {} : opt, onBytes, tries);
window.__grabRes = grabRes;
const grabFirst = (url, onBytes) => grabRes(url, {}, onBytes);
// Three shares Source across clones, but copies the mip array and GL format.
// Track the temporary low-res views until this particular image has upgraded.
function trackUpgrade(texture) {
  const views = new Set();
  function track(view) {
    views.add(view);
    view.clone = function () { return track(THREE.Texture.prototype.clone.call(this)); };
    return view;
  }
  track(texture);
  return (next, keepTracking=false) => {
    for (const view of views) view.dispose();
    for (const view of views) {
      // The material keeps the same Texture, UV transform and sampling settings.
      Object.setPrototypeOf(view, Object.getPrototypeOf(next));
      if (next.isCompressedTexture) view.isCompressedTexture = true;
      else delete view.isCompressedTexture;
      view.source = next.source;
      view.mipmaps = next.mipmaps;
      view.userData.normalXY = !!next.userData.normalXY;
      view.format = next.format;
      view.type = next.type;
      view.flipY = next.flipY;
      view.generateMipmaps = next.generateMipmaps && view.minFilter !== THREE.LinearFilter;
      if(!keepTracking)delete view.clone;
      view.needsUpdate = true;
    }
    if(!keepTracking)views.clear();
  };
}

const sizeOf = entry => typeof entry === 'number' ? entry : entry.bytes;
const imageFile = f => /\.(jpg|jpeg|png|webp)$/i.test(f);
let meshDecoder;
async function parseModel(buffer) {
  const jsonSize = new DataView(buffer).getUint32(12, true);
  const header = JSON.parse(new TextDecoder().decode(new Uint8Array(buffer, 20, jsonSize)));
  const loader = new GLTFLoader();
  if (header.extensionsRequired?.includes('EXT_meshopt_compression')) {
    try {
      meshDecoder ||= import('../lib/meshopt_decoder.module.js?v=e742f77ffd').then(async ({MeshoptDecoder}) => {
        if (!MeshoptDecoder.supported) throw Error('WebAssembly unavailable');
        await MeshoptDecoder.ready;
        return MeshoptDecoder;
      });
      loader.setMeshoptDecoder(await meshDecoder);
    } catch (cause) {
      window.__boot?.fail('model');
      throw Object.assign(Error('Meshopt model decoder unavailable', {cause}), {code:'meshopt'});
    }
  }
  return loader.parseAsync(buffer, '');
}
let ktx = null;
async function setupTextureLoader(low) {
  const flag = new URLSearchParams(location.search).get('ktx');
  if (flag === '0' || (!low && flag !== '1')) return;
  const caps = window.__boot?.probe.textureCaps;
  if (caps && Object.values(caps).some(Boolean)) {
    try { ktx = await import('./ktx.js?v=540a81c8f0'); return; }
    catch (error) { console.info('KTX2 fallback:', error.message); return; }
  }
  console.info('KTX2 fallback: GPU compression unavailable');
}

async function readTexture(src, entry, fetchFile, flip = true, progress = () => {}) {
  if (ktx && entry?.ktx2) {
    const dir = src.slice(0, src.indexOf('/') + 1);
    try {
      const r = await fetchFile(assetUrl(dir + entry.ktx2.path), progress);
      const pixels = /\/(?:lm\/ground_(?:day|night)|hero\/(?:conc|lz_podium))\.jpg$/.test(src);
      const buffer = await r.arrayBuffer();
      if (buffer.byteLength !== entry.ktx2.bytes) throw Error('Unexpected KTX2 length');
      const texture = await ktx.compressedTexture(buffer, window.__boot.probe.textureCaps, pixels);
      texture.userData.normalXY = !!entry.ktx2.normalXY;
      return texture;
    } catch (error) {
      progress(-1);
      console.info('KTX2 fallback:', src, error.message);
    }
  }
  const r = await fetchFile(assetUrl(src), progress);
  const bitmap = await createImageBitmap(await r.blob(), flip ? {imageOrientation:'flipY'} : {});
  const texture = new THREE.Texture(bitmap);
  texture.flipY = flip;
  texture.needsUpdate = true;
  return texture;
}
const grabLater = (url, progress) => grabRes(url, { later: true }, progress, 3);
// The normal title screen can fetch and decode while the world modules load.
// Main attaches its progress display to the same promise when it evaluates.
export function interactiveAssets(low,onProgress) {
  return loadAssets(onProgress,f=>!low || !/^mdl\/car_a\.(?:glb|bin)$/.test(f),low,{interactive:true});
}
export async function loadAssets(onProgress, want = () => true, low = false, opt = {}) {
  const query = new URLSearchParams(location.search);
  const phoneTextures = low || query.get('ktx') === '1';
  const useMini = !opt.full && !query.get('full');
  const manifest = async path => await window.__boot?.manifests?.get(path) || grabRes(path, {cache:'no-cache'}).then(r=>r.json());
  const [index, man, min, lo] = await Promise.all([
    manifest('./assets/index.json').catch(()=>({})), manifest('./assets/manifest.json'),
    useMini ? manifest('./assets_min/manifest.json').catch(()=>({})) : {},
    phoneTextures ? manifest('./assets_lo/manifest.json').catch(()=>({})) : {},
    setupTextureLoader(low)
  ]);
  HASH=index.h || {};
  const streamCatalog = grabRes(assetUrl('assets_min/stream/catalog.json'), {}, undefined, 1)
    .then(r=>r.json()).catch(()=>({}));
  const packed=packedAssets(await streamCatalog,HASH,path=>grabRes(assetUrl(path),{priority:path.startsWith('assets_min/')?'high':'auto'},undefined,1));
  const regionalResponse = async path => await packed.member(path,path,mime(path)) || grabRes(assetUrl(path));

  for (const f in lo) if (f in man) man[f] = lo[f];
  const legacy = query.get('ktx') === '0' && query.get('adapt') === '0';
  const opening = low && opt.interactive && !opt.full && !query.has('full') && !legacy ? await import('./opening.js?v=540a81c8f0') : null;
  const files = Object.keys(man).filter(want), HV2 = new URLSearchParams(location.search).get('hydv') === '1' ? /^(mdl\/hyd(data)?\.bin|lm\/hyd_(day|dusk|night)\.jpg)$/ : null,      /* 第八段·画面 round-v75：round-v78 起默认就是重建的那一版洪崖洞；hydv=1 时模型和光照图从 assets_hyd1/ 取，回到重建前那一版（这个目录不进清单，默认不下载，电脑和手机都取这一份原尺寸的） */
    full = f => HV2 && HV2.test(f) ? 'assets_hyd1/' + f : (f in lo ? 'assets_lo/' : 'assets/') + f, first = f => f in min && !(HV2 && HV2.test(f)) ? 'assets_min/' + f : full(f);
  const fullEntry = f => HV2 && HV2.test(f) ? sizeOf(man[f]) : man[f];
  const firstEntry = f => first(f).startsWith('assets_min/') ? min[f] : fullEntry(f);
  const downloadSize = entry => ktx && entry?.ktx2 ? entry.ktx2.bytes : sizeOf(entry);
  const deferred = f => !!opening && (f in opening.previews || f === 'mdl/liziba.bin' || f === 'sky/day.bin');
  const later = files.filter(f => deferred(f) || f in min);
  const total = files.reduce((sum, f) => sum + (deferred(f) ? 0 : downloadSize(firstEntry(f))), 0);
  const texOf = {}, swaps = {};
  const A = { tex: {}, sky: {}, lm: {}, veg: {}, snd: {}, mdl: {}, hero: {}, bytes: total, files: files.length, low, upgraded: 0, pending: later.length, bytesLater: later.reduce((s, f) => s + downloadSize(fullEntry(f)), 0) };
  if (opening) A.opening = opening;
  if (opt.interactive) {
    A.afterStart = new Promise(resolve => { A.releaseOpening = resolve; });
    A.sceneryGate = new Promise(resolve => { A.sceneryRelease = resolve; });
  }
  A.regionalResponse=regionalResponse;
  A.stageRegion=files=>packed.stage(files.map(([src,entry])=>ktx && entry?.ktx2 ? 'assets2/'+entry.ktx2.path : 'assets2/'+src));
  const bundledOpening=opt.interactive && useMini && !query.has('hydv') &&
    (!phoneTextures || (opening && ktx));
  const firstFetch=async (url,progress) => {
    const path=url.split('?')[0].replace(/^\.\//,'');
    const item=bundledOpening && await packed.member(path,path,mime(path));
    if(!item) return grabFirst(url,progress);
    progress?.(Number(item.headers.get('Content-Length')));
    return item;
  };
  const facadeFiles=['hyd2_wall','hyd2_wall_e','hyd2_wall_nh','hyd2_white','hyd2_white_e','hyd2_white_nh','hyd3_wall','hyd3_white'];
  if(opt.interactive) {
    A.firstFacade=Promise.all(facadeFiles.map(async key=>{
      const file=key+'.jpg';
      const r=await packed.member('opening/'+file,'assets2/lo/'+file,'image/webp');
      if(!r)return [file,null];
      const bitmap=await createImageBitmap(await r.blob(),{imageOrientation:'flipY'});
      const t=new THREE.Texture(bitmap); t.needsUpdate=true;
      return [file,t];
    })).then(Object.fromEntries).catch(()=>({}));
  }
  A.phoneTextures = phoneTextures; A.parseModel = parseModel; A.trackUpgrade = trackUpgrade;
  A.readTexture = (src, entry, flip) => readTexture(src, entry, url => regionalResponse(url.split('?')[0].replace(/^\.\//,'')), flip);
  let done = 0, moving = 0, shown = 0, label = '';
  const tell = () => { const now = performance.now(); if (now - shown < 120) return; shown = now; const b = done + moving; onProgress(Math.min(b / total, 0.999), `正在下载：${label}（${(b / 1e6).toFixed(1)} / ${(total / 1e6).toFixed(1)} MB）`); };
  const one = async f => {
    label = (LABEL.find(l => f.startsWith(l[0])) || [0, '素材'])[1];
    shown = 0; tell();
    let got = 0;
    const progress = d => { if (d < 0) { moving -= got; got = 0; } else { moving += d; got += d; } tell(); };
    const src = first(f), entry = firstEntry(f);
    if (deferred(f) && f === 'mdl/liziba.bin') return;
    if (deferred(f) && f === 'sky/day.bin') { A.sky.day = opening.daySky(); return; }
    const texture = imageFile(f) ? (deferred(f) ? await opening.thumbnail(f) : await readTexture(src, entry, firstFetch, true, progress)) : null;
    const res = texture ? null : await firstFetch(assetUrl(src), progress);
    moving -= got;
    const name = f.split('/').pop().replace(/\.\w+$/, '');
    /* .bin：模型、天空的 HDR、大一点的 json 都改成了这个扩展名（Cloudflare 默认不缓存 .glb、.hdr，每次回源到美国）。是什么看内容开头：glTF、#?RADIANCE、{ 或 [ */
    let bin = null, kind = ''; if (f.endsWith('.bin')) { bin = await res.arrayBuffer(); const b = new Uint8Array(bin, 0, Math.min(4, bin.byteLength)), h4 = String.fromCharCode(...b); kind = h4 === 'glTF' ? 'glb' : h4.startsWith('#?') ? 'hdr' : 'json'; }
    if (f.endsWith('.hdr') || kind === 'hdr') {
      const d = new RGBELoader().parse(bin || await res.arrayBuffer());
      const t = new THREE.DataTexture(d.data, d.width, d.height, THREE.RGBAFormat, d.type); t.colorSpace = THREE.LinearSRGBColorSpace; t.minFilter = t.magFilter = THREE.LinearFilter; t.generateMipmaps = false; t.flipY = true;
      t.mapping = THREE.EquirectangularReflectionMapping; t.needsUpdate = true; A.sky[name] = t;
    } else if (texture) {
      const t = texOf[f] = texture;
      if (f in min || deferred(f)) swaps[f] = trackUpgrade(t);
      if (f.startsWith('tex/')) { const m = name.match(/^(.*)_([dna])$/); t.colorSpace = m[2] === 'd' ? THREE.SRGBColorSpace : THREE.NoColorSpace; (A.tex[m[1]] ||= {})[m[2]] = t; }
      else if (f.startsWith('hero/')) { t.colorSpace = name.endsWith('_r') || name.endsWith('_nh') ? THREE.NoColorSpace : THREE.SRGBColorSpace; t.anisotropy = 8; t.wrapS = t.wrapT = THREE.RepeatWrapping; A.hero[name] = t; }
      else if (f.startsWith('sky/')) { t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; t.wrapT = THREE.ClampToEdgeWrapping; t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; A.sky[name] = t; }      // 黄昏、夜里的天：普通图片（只有地平线以上的半张）
      else if (f.startsWith('lm/')) { t.colorSpace = THREE.SRGBColorSpace; t.channel = 1; t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; A.lm[name] = t; }
      else { t.colorSpace = THREE.SRGBColorSpace; A.veg[name] = t; }
    } else if (/\.(mp3|ogg|wav|m4a)$/.test(f)) A.snd[name] = await res.arrayBuffer();
    else if (f.endsWith('.glb') || kind === 'glb') A.mdl[name] = (await parseModel(bin || await res.arrayBuffer())).scene;
    else if (f.endsWith('.json')) A[name] = await res.json();
    else if (kind === 'json') A[name] = JSON.parse(new TextDecoder().decode(bin));
    if (!deferred(f)) done += downloadSize(entry);
  };
  // Start independent packs together; image decode still uses the bounded workers below.
  if (bundledOpening) for (const f of files) {
    if(deferred(f)) continue;
    const src=first(f), e=firstEntry(f);
    const path=ktx && e?.ktx2 ? src.slice(0,src.indexOf('/')+1)+e.ktx2.path : src;
    packed.prefetch(path);
  }
  const queue = files.slice(); await Promise.all(Array.from({ length: low ? 3 : 6 }, async () => { while (queue.length) await one(queue.shift()); }));
  packed.releaseOpening();
  onProgress(1, '正在搭城市…');
  /* 后台补高清：眼前先看到的先下（开场是黄昏的洪崖洞），一张一张换。换的是同一个贴图对象里的图，用它的材质不用动；图大了以后先 dispose 再传，不然尺寸对不上。
     order(f) 越小越先；busy() 返回 true 时先等一等（比如正在拍照定格）。全部换完 A.pending 归零 */
  let stationModel;
  A.ensureStationModel = async () => {
    if(!deferred('mdl/liziba.bin') || A.mdl.liziba)return;
    return stationModel ||= (async()=>{
      const response=await grabLater(assetUrl(full('mdl/liziba.bin')));
      const {scene}=await parseModel(await response.arrayBuffer());
      A.installStation(scene);
      A.mdl.liziba=scene;
    })().catch(error=>{stationModel=null;throw error;});
  };
  A.upgrade = async ({ busy = () => false, onStep = () => {} } = {}) => {
    if (A.afterStart) await A.afterStart;
    const rank = f => (/hyd/.test(f) ? 0 : 3) + (/dusk/.test(f) ? 0 : /night/.test(f) ? 4 : 2) + (f.startsWith('veg/') ? -1 : f.startsWith('lm/') ? 0 : f.startsWith('hero/') ? 1 : 2) + (/_nh\.|_r\.|_n\./.test(f) ? 3 : 0);
    // Rebuild the daytime environment after the dusk tour textures; the station can arrive immediately.
    const priority = f => f === 'sky/day.bin' ? 20 : texOf[f] ? rank(f) : -1;
    const list = later.filter(f => texOf[f] || deferred(f)).sort((a, b) => priority(a) - priority(b)); let qi = 0;
    const worker = async () => { while (qi < list.length) {
        while (A.localLoading?.()) await new Promise(r=>setTimeout(r,100));
        if(qi>=list.length) return;
        const f = list[qi++]; let ok = false;
        for (let k = 0; k < 3 && !ok; k++) {
          try {
            if (f === 'mdl/liziba.bin') {
              await A.ensureStationModel(); ok = true; continue;
            }
            if (f === 'sky/day.bin') {
              const hdr = new RGBELoader().parse(await grab(assetUrl(full(f)), {}, undefined, 3));
              const t = A.sky.day; t.dispose(); t.image = {data:hdr.data,width:hdr.width,height:hdr.height}; t.needsUpdate=true;
              A.refreshDaySky(); ok = true; continue;
            }
            const next = await readTexture(full(f), fullEntry(f), grabLater);
            while (busy() || A.localLoading?.()) await new Promise(r => setTimeout(r, 150));
            const t = texOf[f], old = t.image;
            if (swaps[f]) swaps[f](next);
            else { t.dispose(); t.image = next.image; t.needsUpdate = true; }
            if (old?.close) setTimeout(() => old.close(), 2000);
            ok = true;
          } catch (e) { await new Promise(r => setTimeout(r, 800 * (k + 1))); }
        }
        A.pending--; if (ok) A.upgraded++; onStep(f, ok); await new Promise(r2 => setTimeout(r2, 120)); } };
    /* 第四轮：周边那批模型（assets2）没摆上之前，高清贴图只留一路慢慢补，带宽让给周边；摆上了（或等满 60 秒）再三路全开 */
    const gate = Promise.race([A.sceneryGate, new Promise(r => setTimeout(r, 60000))]);
    await Promise.all(Array.from({ length: low ? 2 : 3 }, (_, k) => k ? gate.then(worker) : worker())); return A.upgraded;
  };
  return A;
}
