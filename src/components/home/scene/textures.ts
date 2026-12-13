// Canvas-generated textures (no image downloads): soft glow for the candle flame, steam puff, and the menu card.
import * as THREE from 'three';

function canvas(w: number, h: number) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return [c, c.getContext('2d') as CanvasRenderingContext2D] as const;
}

export function glowTexture() {
  const [c, g] = canvas(128, 128);
  const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grd.addColorStop(0, 'rgba(255,255,255,1)');
  grd.addColorStop(0.25, 'rgba(255,255,255,0.55)');
  grd.addColorStop(0.6, 'rgba(255,255,255,0.12)');
  grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export function flameTexture() {
  // A real candle flame: white-hot core low down, amber body, a faint blue root at the wick.
  const [c, g] = canvas(64, 128);
  g.save();
  g.beginPath();
  g.moveTo(32, 2);
  g.bezierCurveTo(50, 46, 54, 92, 32, 124);
  g.bezierCurveTo(10, 92, 14, 46, 32, 2);
  g.clip();
  const body = g.createLinearGradient(0, 0, 0, 128);
  body.addColorStop(0, 'rgba(255,120,40,0)');
  body.addColorStop(0.22, 'rgba(255,150,60,0.55)');
  body.addColorStop(0.55, 'rgba(255,205,130,0.95)');
  body.addColorStop(0.86, 'rgba(255,236,190,1)');
  body.addColorStop(1, 'rgba(120,150,255,0.7)');
  g.fillStyle = body;
  g.fillRect(0, 0, 64, 128);
  const core = g.createRadialGradient(32, 92, 1, 32, 88, 22);
  core.addColorStop(0, 'rgba(255,255,248,1)');
  core.addColorStop(1, 'rgba(255,245,220,0)');
  g.fillStyle = core;
  g.fillRect(0, 0, 64, 128);
  g.restore();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Small deterministic RNG so the procedural textures look the same on every load.
function rng(seed: number) {
  let s = seed % 2147483647;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

// Oiled walnut tabletop: colour, roughness and bump from one grain field. Five boards per tile, grain along x.
// Growth rings are irregular (random width + contrast per ring), with fibres that follow the same flow, so the
// surface reads as real flat-sawn wood instead of stripes. The tile is 2 m × 1 m and wraps seamlessly.
export function woodTextures(mobile: boolean) {
  const W = mobile ? 1024 : 2048;
  const H = W / 2;
  const boards = 5;
  const bh = H / boards;
  const rand = rng(1337);
  const hash = (n: number) => {
    const x = Math.sin(n * 127.1 + 311.7) * 43758.5453;
    return x - Math.floor(x);
  };
  const B = Array.from({ length: boards }, (_, i) => ({
    tone: 0.86 + rand() * 0.24,
    f: 3.2 + rand() * 2.6, // rings across one board (≈ 4–6 cm apart)
    off: rand() * 50 + i * 100,
    p: [rand() * 6.283, rand() * 6.283, rand() * 6.283, rand() * 6.283],
    k: [1, 2 + Math.floor(rand() * 2), 4 + Math.floor(rand() * 3), 9 + Math.floor(rand() * 6)],
    a: [0.5 + rand() * 0.5, 0.25 + rand() * 0.2, 0.1 + rand() * 0.08, 0.03],
  }));
  // per-row fibre noise, looked up along the warped grain so fibres follow the rings
  const FIB = 4096;
  const fibre = new Float32Array(FIB);
  for (let i = 0; i < FIB; i++) fibre[i] = rand();
  const [cc, cg] = canvas(W, H);
  const [rc, rg] = canvas(W, H);
  const [bc, bg] = canvas(W, H);
  const col = cg.createImageData(W, H);
  const rou = rg.createImageData(W, H);
  const bum = bg.createImageData(W, H);
  const TAU = Math.PI * 2;
  for (let y = 0; y < H; y++) {
    const bi = Math.min(boards - 1, Math.floor(y / bh));
    const b = B[bi];
    const yy = (y - bi * bh) / bh;
    const edge = Math.min(y - bi * bh, (bi + 1) * bh - y);
    const seam = edge < 1 ? 0.45 : edge < 2.2 ? 0.8 : 1;
    for (let x = 0; x < W; x++) {
      const u = (x / W) * TAU;
      const warp =
        b.a[0] * Math.sin(u * b.k[0] + b.p[0] + yy * 1.1) +
        b.a[1] * Math.sin(u * b.k[1] + b.p[1] + yy * 2.3) +
        b.a[2] * Math.sin(u * b.k[2] + b.p[2] + yy * 5.0) +
        b.a[3] * Math.sin(u * b.k[3] + b.p[3]);
      const t = yy * b.f + warp + b.off;
      const ringId = Math.floor(t);
      const r = t - ringId;
      const amp = 0.35 + 0.65 * hash(ringId); // each ring has its own strength
      const late = Math.pow(Math.max(0, (r - 0.55) / 0.45), 2.2) * amp; // early wood light → late wood dark
      const fy = Math.floor((yy * bh * 1.6 + warp * 46 + bi * 517) % FIB + FIB) % FIB;
      const fib = fibre[fy] - 0.5;
      const streak = 0.04 * Math.sin(u * 3 + b.p[1] + yy * 9) + 0.03 * Math.sin(u * 7 + b.p[2]);
      const shade = b.tone * (1 - 0.24 * late + 0.09 * fib + streak) * seam;
      const i = (y * W + x) * 4;
      col.data[i] = 74 * shade;
      col.data[i + 1] = 51 * shade;
      col.data[i + 2] = 36 * shade;
      col.data[i + 3] = 255;
      const ro = 128 + 40 * late - 30 * fib + (seam < 1 ? 50 : 0);
      rou.data[i] = rou.data[i + 1] = rou.data[i + 2] = ro;
      rou.data[i + 3] = 255;
      const h = 170 - 30 * late + 26 * fib - (seam < 1 ? 110 : 0);
      bum.data[i] = bum.data[i + 1] = bum.data[i + 2] = h;
      bum.data[i + 3] = 255;
    }
  }
  cg.putImageData(col, 0, 0);
  rg.putImageData(rou, 0, 0);
  bg.putImageData(bum, 0, 0);
  // open pores: short dark dashes along the grain
  const pores = mobile ? 2200 : 7000;
  for (let n = 0; n < pores; n++) {
    const x = rand() * W;
    const y = rand() * H;
    const len = 2 + rand() * (mobile ? 5 : 10);
    cg.fillStyle = `rgba(20,12,8,${0.18 + rand() * 0.3})`;
    cg.fillRect(x, y, len, 1);
    rg.fillStyle = 'rgba(220,220,220,0.5)';
    rg.fillRect(x, y, len, 1);
    bg.fillStyle = 'rgba(60,60,60,0.45)';
    bg.fillRect(x, y, len, 1);
  }
  const mk = (c: HTMLCanvasElement, srgb: boolean) => {
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(20, 40); // plane is 40 m × 40 m → tile = 2 m × 1 m
    t.anisotropy = 8;
    if (srgb) t.colorSpace = THREE.SRGBColorSpace;
    return t;
  };
  return { map: mk(cc, true), roughnessMap: mk(rc, false), bumpMap: mk(bc, false) };
}

// Wax lit from within near the flame (used as the candle's emissive map; bright at the top of the side UVs).
export function waxGlowTexture() {
  const [c, g] = canvas(4, 256);
  const grd = g.createLinearGradient(0, 0, 0, 256);
  grd.addColorStop(0, 'rgba(255,255,255,1)');
  grd.addColorStop(0.1, 'rgba(255,255,255,0.55)');
  grd.addColorStop(0.32, 'rgba(255,255,255,0.12)');
  grd.addColorStop(0.6, 'rgba(255,255,255,0)');
  g.fillStyle = '#000';
  g.fillRect(0, 0, 4, 256);
  g.fillStyle = grd;
  g.fillRect(0, 0, 4, 256);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Faint fingerprints / polishing marks for metal and glaze roughness (grey = base roughness, lighter = rougher).
export function smudgeTexture(base = 70) {
  const [c, g] = canvas(256, 256);
  g.fillStyle = `rgb(${base},${base},${base})`;
  g.fillRect(0, 0, 256, 256);
  const rand = rng(42);
  for (let i = 0; i < 26; i++) {
    const x = rand() * 256;
    const y = rand() * 256;
    const r = 8 + rand() * 26;
    const grd = g.createRadialGradient(x, y, 0, x, y, r);
    grd.addColorStop(0, `rgba(255,255,255,${0.05 + rand() * 0.12})`);
    grd.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grd;
    g.fillRect(0, 0, 256, 256);
  }
  g.strokeStyle = 'rgba(255,255,255,0.05)';
  for (let i = 0; i < 160; i++) {
    const x = rand() * 256;
    const y = rand() * 256;
    g.beginPath();
    g.moveTo(x, y);
    g.lineTo(x + (rand() - 0.5) * 60, y + (rand() - 0.5) * 6);
    g.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  return t;
}

export function steamTexture() {
  const [c, g] = canvas(128, 128);
  for (let i = 0; i < 6; i++) {
    const x = 40 + Math.random() * 48;
    const y = 40 + Math.random() * 48;
    const r = 26 + Math.random() * 22;
    const grd = g.createRadialGradient(x, y, 0, x, y, r);
    grd.addColorStop(0, 'rgba(255,255,255,0.35)');
    grd.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grd;
    g.fillRect(0, 0, 128, 128);
  }
  return new THREE.CanvasTexture(c);
}

// Menu card face, drawn with the site's own fonts (Playfair Display + Inter via next/font CSS variables).
// Text of the menu card (Danish homepage / English /en/).
const MENU_TEXT = {
  da: { title: 'Menu', courses: ['Forret', 'Mellemret', 'Hovedret', 'Dessert'], foot: 'SAMMENSAT TIL JER' },
  en: { title: 'Menu', courses: ['Starter', 'Second course', 'Main course', 'Dessert'], foot: 'COMPOSED FOR YOU' },
};

export async function menuTexture(lang: 'da' | 'en' = 'da'): Promise<THREE.CanvasTexture> {
  const txt = MENU_TEXT[lang];
  try {
    await (document as Document & { fonts?: FontFaceSet }).fonts?.ready;
  } catch {}
  const css = getComputedStyle(document.body);
  const serif = css.getPropertyValue('--font-serif').trim() || 'Georgia, serif';
  const sans = css.getPropertyValue('--font-sans').trim() || 'system-ui, sans-serif';
  const W = 640;
  const H = 960;
  const [c, g] = canvas(W, H);
  // paper
  g.fillStyle = '#F7F4EE';
  g.fillRect(0, 0, W, H);
  const paper = g.createRadialGradient(W / 2, H / 2, 100, W / 2, H / 2, H * 0.75);
  paper.addColorStop(0, 'rgba(255,255,255,0.0)');
  paper.addColorStop(1, 'rgba(160,140,110,0.10)');
  g.fillStyle = paper;
  g.fillRect(0, 0, W, H);
  // border
  g.strokeStyle = 'rgba(27,43,74,0.55)';
  g.lineWidth = 2;
  g.strokeRect(34, 34, W - 68, H - 68);
  g.strokeStyle = 'rgba(27,43,74,0.25)';
  g.lineWidth = 1;
  g.strokeRect(44, 44, W - 88, H - 88);
  g.textAlign = 'center';
  // wordmark
  g.font = `700 44px ${sans}`;
  const wi = 'Wi';
  const care = 'Care';
  const wW = g.measureText(wi).width;
  const cW = g.measureText(care).width;
  const x0 = W / 2 - (wW + cW) / 2;
  g.textAlign = 'left';
  g.fillStyle = '#1B2B4A';
  g.fillText(wi, x0, 150);
  g.fillStyle = '#3E7CA6';
  g.fillText(care, x0 + wW, 150);
  g.textAlign = 'center';
  g.fillStyle = '#1B2B4A';
  g.font = `italic 400 120px ${serif}`;
  g.fillText(txt.title, W / 2, 330);
  g.fillStyle = '#3E7CA6';
  g.fillRect(W / 2 - 40, 372, 80, 2);
  const courses = txt.courses;
  g.fillStyle = '#1B2B4A';
  courses.forEach((t, i) => {
    g.font = `400 46px ${serif}`;
    g.fillText(t, W / 2, 480 + i * 92);
    g.font = `500 18px ${sans}`;
    g.fillStyle = 'rgba(27,43,74,0.55)';
    g.fillText('· · ·', W / 2, 508 + i * 92);
    g.fillStyle = '#1B2B4A';
  });
  g.font = `600 17px ${sans}`;
  g.fillStyle = 'rgba(27,43,74,0.7)';
  const label = txt.foot;
  // letter-spaced caps
  const spaced = label.split('').join(String.fromCharCode(8202));
  g.fillText(spaced, W / 2, H - 110);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

// Golden-brown sear for the scallops.
export function searTexture() {
  const [c, g] = canvas(128, 128);
  const grd = g.createRadialGradient(64, 64, 4, 64, 64, 64);
  grd.addColorStop(0, '#b97a34');
  grd.addColorStop(0.5, '#985a22');
  grd.addColorStop(0.85, '#6e3a14');
  grd.addColorStop(1, '#e6d3b5');
  g.fillStyle = grd;
  g.fillRect(0, 0, 128, 128);
  for (let i = 0; i < 260; i++) {
    g.fillStyle = `rgba(${90 + Math.random() * 60},${45 + Math.random() * 30},15,${Math.random() * 0.25})`;
    g.fillRect(Math.random() * 128, Math.random() * 128, 2, 2);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Fine linen weave (tiling), used as colour variation + bump on the napkin.
export function linenTexture(rx = 300, ry = 300) {
  const [c, g] = canvas(256, 256);
  g.fillStyle = '#c8c8c8';
  g.fillRect(0, 0, 256, 256);
  for (let y = 0; y < 256; y += 2) {
    g.fillStyle = `rgba(255,255,255,${0.05 + Math.random() * 0.1})`;
    g.fillRect(0, y, 256, 1);
  }
  for (let x = 0; x < 256; x += 2) {
    g.fillStyle = `rgba(0,0,0,${0.04 + Math.random() * 0.09})`;
    g.fillRect(x, 0, 1, 256);
  }
  for (let i = 0; i < 1400; i++) {
    g.fillStyle = `rgba(${Math.random() < 0.5 ? '255,255,255' : '0,0,0'},${Math.random() * 0.08})`;
    g.fillRect(Math.random() * 256, Math.random() * 256, 1 + Math.random() * 3, 1);
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(rx, ry);
  t.anisotropy = 8;
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Warm pool of candlelight on the cloth (additive decal).
export function poolTexture() {
  const [c, g] = canvas(256, 256);
  const grd = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  grd.addColorStop(0, 'rgba(255,170,90,0.6)');
  grd.addColorStop(0.35, 'rgba(255,140,70,0.24)');
  grd.addColorStop(0.7, 'rgba(255,130,70,0.06)');
  grd.addColorStop(1, 'rgba(255,120,60,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Out-of-focus light disc (soft body and edge) for the distant bokeh.
export function bokehTexture() {
  const [c, g] = canvas(128, 128);
  const grd = g.createRadialGradient(64, 64, 0, 64, 64, 62);
  grd.addColorStop(0, 'rgba(255,255,255,0.8)');
  grd.addColorStop(0.6, 'rgba(255,255,255,0.7)');
  grd.addColorStop(0.88, 'rgba(255,255,255,0.45)');
  grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd;
  g.beginPath();
  g.arc(64, 64, 62, 0, Math.PI * 2);
  g.fill();
  return new THREE.CanvasTexture(c);
}
