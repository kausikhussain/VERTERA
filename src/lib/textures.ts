import * as THREE from 'three';

type TextureKey =
  | 'travertine'
  | 'calacatta'
  | 'walnut'
  | 'oakParquet'
  | 'boucle'
  | 'corridorCarpet'
  | 'waterNormal';

const cache = new Map<TextureKey, THREE.CanvasTexture>();

function createCanvas(size = 512): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('2D canvas unavailable');
  return [canvas, ctx];
}

function finalizeTexture(
  key: TextureKey,
  canvas: HTMLCanvasElement,
  repeatX = 1,
  repeatY = 1,
  isColor = true
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  cache.set(key, tex);
  return tex;
}

export function getArchitecturalTexture(key: TextureKey): THREE.CanvasTexture | null {
  if (typeof document === 'undefined') return null;
  const existing = cache.get(key);
  if (existing) return existing;

  const [canvas, ctx] = createCanvas(512);

  if (key === 'travertine') {
    ctx.fillStyle = '#ddd3c4';
    ctx.fillRect(0, 0, 512, 512);
    for (let y = 0; y < 512; y += 2) {
      const band = Math.sin(y * 0.045) * 10 + Math.cos(y * 0.13) * 6;
      const tone = 212 + Math.round(band);
      ctx.fillStyle = `rgba(${tone}, ${tone - 10}, ${tone - 25}, 0.45)`;
      ctx.fillRect(0, y, 512, 2);
    }
    for (let i = 0; i < 420; i++) {
      ctx.fillStyle = i % 2 === 0 ? 'rgba(130, 114, 94, 0.14)' : 'rgba(255, 250, 242, 0.18)';
      ctx.fillRect((i * 73) % 512, (i * 197) % 512, 18 + (i % 40), 2);
    }
    return finalizeTexture(key, canvas, 2, 2, true);
  }

  if (key === 'calacatta') {
    ctx.fillStyle = '#f1eee9';
    ctx.fillRect(0, 0, 512, 512);
    for (let v = 0; v < 26; v++) {
      ctx.beginPath();
      let x = (v * 57) % 512;
      let y = 0;
      ctx.moveTo(x, y);
      for (let step = 0; step <= 16; step++) {
        y = step * 32;
        x += Math.sin(step * 0.9 + v) * 28;
        ctx.lineTo(x, y);
      }
      ctx.strokeStyle = v % 3 === 0 ? 'rgba(98, 72, 78, 0.26)' : 'rgba(148, 134, 122, 0.16)';
      ctx.lineWidth = v % 4 === 0 ? 3.2 : 1.4;
      ctx.stroke();
    }
    return finalizeTexture(key, canvas, 2, 2, true);
  }

  if (key === 'walnut') {
    ctx.fillStyle = '#473022';
    ctx.fillRect(0, 0, 512, 512);
    for (let x = 0; x < 512; x += 16) {
      ctx.fillStyle = x % 32 === 0 ? 'rgba(30, 18, 12, 0.42)' : 'rgba(92, 65, 45, 0.25)';
      ctx.fillRect(x, 0, 3, 512);
      ctx.fillStyle = 'rgba(28, 16, 10, 0.22)';
      ctx.fillRect(x + 6, 0, 1, 512);
    }
    return finalizeTexture(key, canvas, 3, 1, true);
  }

  if (key === 'oakParquet') {
    ctx.fillStyle = '#9c7853';
    ctx.fillRect(0, 0, 512, 512);
    const plankW = 64;
    const plankH = 256;
    for (let gx = 0; gx < 512; gx += plankW) {
      for (let gy = 0; gy < 512; gy += plankH) {
        const offset = (gx / plankW) % 2 === 0 ? 0 : 96;
        const py = (gy + offset) % 512;
        const shade = ((gx * 7 + gy * 13) % 24) - 12;
        ctx.fillStyle = `rgb(${156 + shade}, ${120 + shade}, ${82 + shade})`;
        ctx.fillRect(gx + 1, py + 1, plankW - 2, plankH - 2);
        ctx.strokeStyle = 'rgba(65, 44, 24, 0.35)';
        ctx.lineWidth = 1.2;
        ctx.strokeRect(gx, py, plankW, plankH);
      }
    }
    return finalizeTexture(key, canvas, 4, 4, true);
  }

  if (key === 'boucle') {
    ctx.fillStyle = '#ede7dc';
    ctx.fillRect(0, 0, 512, 512);
    for (let y = 0; y < 512; y += 6) {
      for (let x = 0; x < 512; x += 6) {
        const bright = ((x * 31 + y * 17) % 18) - 9;
        ctx.fillStyle = `rgba(${225 + bright}, ${218 + bright}, ${205 + bright}, 0.6)`;
        ctx.fillRect(x, y, 4, 4);
      }
    }
    return finalizeTexture(key, canvas, 5, 5, true);
  }

  if (key === 'corridorCarpet') {
    ctx.fillStyle = '#2d2926';
    ctx.fillRect(0, 0, 512, 512);
    for (let y = 0; y < 512; y += 32) {
      ctx.strokeStyle = 'rgba(184, 152, 98, 0.16)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(512, y);
      ctx.stroke();
    }
    for (let x = 0; x < 512; x += 64) {
      ctx.strokeStyle = 'rgba(214, 198, 170, 0.08)';
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 512);
      ctx.stroke();
    }
    return finalizeTexture(key, canvas, 6, 2, true);
  }

  // Water ripple bump/normal texture
  ctx.fillStyle = 'rgb(128, 128, 255)';
  ctx.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += 4) {
    for (let x = 0; x < 512; x += 4) {
      const dx = Math.sin(x * 0.06 + y * 0.03) * 32;
      const dy = Math.cos(y * 0.07 - x * 0.025) * 32;
      ctx.fillStyle = `rgb(${128 + Math.round(dx)}, ${128 + Math.round(dy)}, 240)`;
      ctx.fillRect(x, y, 4, 4);
    }
  }
  return finalizeTexture(key, canvas, 5, 5, false);
}
