import * as THREE from '../lib/three.module.js';

let worker, failed, sequence = 0;
const pending = new Map();
function decode(buffer, caps, pixels) {
  if (failed) throw failed;
  if (!worker) {
    worker = new Worker(new URL('../lib/basis/worker.js?v=e742f77ffd', import.meta.url));
    worker.onerror = event => {
      event.preventDefault();
      failed = Error(event.message || 'KTX2 worker failed');
      for (const task of pending.values()) task.reject(failed);
      pending.clear();
      worker.terminate();
    };
    worker.onmessage = ({data}) => {
      const task = pending.get(data.id);
      pending.delete(data.id);
      if (data.error) task.reject(Error(data.error));
      else task.resolve(data);
    };
  }
  return new Promise((resolve, reject) => {
    const id = ++sequence;
    pending.set(id, {resolve, reject});
    worker.postMessage({id, buffer, caps, pixels}, [buffer]);
  });
}

export async function compressedTexture(buffer, caps, pixels) {
  const r = await decode(buffer, caps, pixels);
  const texture = new THREE.CompressedTexture(r.mipmaps, r.width, r.height, r.format);
  // Four source images are also read by canvas2D (lighting probes / facade details).
  if (r.bitmap) texture.image = r.bitmap;
  texture.needsUpdate = true;
  return texture;
}
