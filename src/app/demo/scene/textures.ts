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
  const [c, g] = canvas(64, 128);
  const grd = g.createRadialGradient(32, 84, 2, 32, 70, 52);
  grd.addColorStop(0, 'rgba(255,250,235,1)');
  grd.addColorStop(0.35, 'rgba(255,214,140,0.95)');
  grd.addColorStop(0.7, 'rgba(255,150,60,0.35)');
  grd.addColorStop(1, 'rgba(255,120,40,0)');
  g.fillStyle = grd;
  g.beginPath();
  g.moveTo(32, 4);
  g.bezierCurveTo(54, 50, 56, 96, 32, 124);
  g.bezierCurveTo(8, 96, 10, 50, 32, 4);
  g.fill();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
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
export async function menuTexture(): Promise<THREE.CanvasTexture> {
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
  g.fillText('Menu', W / 2, 330);
  g.fillStyle = '#3E7CA6';
  g.fillRect(W / 2 - 40, 372, 80, 2);
  const courses = ['Forret', 'Mellemret', 'Hovedret', 'Dessert'];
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
  const label = 'SAMMENSAT TIL JER';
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

// Fine navy linen weave (tiling) used as colour variation + bump on the tablecloth.
export function linenTexture() {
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
  t.repeat.set(300, 300);
  t.anisotropy = 8;
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Warm pool of candlelight on the cloth (additive decal).
export function poolTexture() {
  const [c, g] = canvas(256, 256);
  const grd = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  grd.addColorStop(0, 'rgba(255,176,100,0.55)');
  grd.addColorStop(0.35, 'rgba(255,150,80,0.22)');
  grd.addColorStop(0.7, 'rgba(255,130,70,0.06)');
  grd.addColorStop(1, 'rgba(255,120,60,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

// Out-of-focus light disc (soft body, slightly brighter rim) for the distant bokeh.
export function bokehTexture() {
  const [c, g] = canvas(128, 128);
  const grd = g.createRadialGradient(64, 64, 0, 64, 64, 62);
  grd.addColorStop(0, 'rgba(255,255,255,0.55)');
  grd.addColorStop(0.78, 'rgba(255,255,255,0.7)');
  grd.addColorStop(0.92, 'rgba(255,255,255,0.95)');
  grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd;
  g.beginPath();
  g.arc(64, 64, 62, 0, Math.PI * 2);
  g.fill();
  return new THREE.CanvasTexture(c);
}
