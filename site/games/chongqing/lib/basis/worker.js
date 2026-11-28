// A same-origin classic worker. The bundled Basis module is from three 0.170.0.
let modulePromise;
function basis() {
  if (!modulePromise) {
    importScripts('./basis_transcoder.js?v=e742f77ffd');
    modulePromise = BASIS({locateFile: name => new URL(name + '?v=e742f77ffd', self.location.href).href})
      .then(module => { module.initializeBasis(); return module; });
  }
  return modulePromise;
}
self.onmessage = async ({data: {id, buffer, caps, pixels}}) => {
  let file;
  try {
    const bytes = new Uint8Array(buffer);
    const magic = [0xab, 0x4b, 0x54, 0x58, 0x20, 0x32, 0x30, 0xbb, 0x0d, 0x0a, 0x1a, 0x0a];
    if (bytes.length < 80 || !magic.every((b, i) => bytes[i] === b)) throw Error('Invalid KTX2 header');
    const module = await basis();
    file = new module.KTX2File(bytes);
    if (!file.isValid() || !file.startTranscoding()) throw Error('Invalid Basis KTX2');
    const width = file.getWidth(), height = file.getHeight(), alpha = file.getHasAlpha();
    // Basis target codes and three/WebGL formats, matching r170 KTX2Loader.
    // WebGL BPTC rejects non-block-aligned base dimensions (e.g. 410×124).
    // ETC2 and ASTC accept the original dimensions including the edge blocks.
    const bc7 = caps.bc7 && width % 4 === 0 && height % 4 === 0;
    let target, format;
    if (caps.astc && (file.isUASTC() || !caps.etc && !bc7)) { target = 10; format = 37808; }
    else if (caps.etc && (file.isETC1S() || !bc7)) { target = alpha ? 1 : 0; format = alpha ? 37496 : 37492; }
    else if (bc7) { target = 7; format = 36492; }
    else throw Error('No GPU target for these dimensions');
    function transcode(level, code) {
      const dst = new Uint8Array(file.getImageTranscodedSizeInBytes(level, 0, 0, code));
      if (!file.transcodeImage(dst, level, 0, 0, code, 0, -1, -1)) throw Error('Cannot transcode mip '+level);
      return dst;
    }
    const mipmaps = [], transfer = [];
    for (let i = 0; i < file.getLevels(); i++) {
      const data = transcode(i, target);
      mipmaps.push({width: Math.max(1,width>>i), height: Math.max(1,height>>i), data});
      transfer.push(data.buffer);
    }
    let bitmap;
    if (pixels) {
      const rgba = transcode(0, 13);
      bitmap = await createImageBitmap(new ImageData(new Uint8ClampedArray(rgba.buffer), width, height));
      transfer.push(bitmap);
    }
    self.postMessage({id, width, height, format, mipmaps, bitmap}, transfer);
  } catch (err) {
    self.postMessage({id, error:String(err.message || err)});
  } finally {
    if (file) { file.close(); file.delete(); }
  }
};
