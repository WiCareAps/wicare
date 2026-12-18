// How much 3D a device gets on the homepage (Dec 2026). Runs before the 3D bundle is downloaded, so a weak or
// software-rendered machine never pays for it.
//   'off'  = no 3D: no WebGL, software rendering (SwiftShader, llvmpipe, Microsoft Basic Render…), or the scene was
//            too slow earlier in this visit. The still poster under the canvas stays.
//   'lite' = cheaper rendering (the phone path): integrated/mobile-class GPU, ≤ 4 CPU cores or ≤ 4 GB memory, or the
//            scene had to step down earlier in this visit.
//   'full' = everything; Scene.tsx still steps down on its own if the frame rate drops.
// QA overrides: ?3d=full|lite|off, and ?hq=1 (poster/screenshot renders: full quality, no stepping down).
export type Gpu3D = 'off' | 'lite' | 'full';

const KEY = 'wc3d';

export function override3d(): Gpu3D | null {
  if (typeof window === 'undefined') return null;
  const q = new URLSearchParams(window.location.search);
  const v = q.get('3d');
  if (v === 'off' || v === 'lite' || v === 'full') return v;
  if (q.get('hq') === '1') return 'full';
  return null;
}

export function remember3d(v: Gpu3D) {
  if (override3d()) return; // QA runs don't change what a real visit gets
  try {
    sessionStorage.setItem(KEY, v);
  } catch {}
}

export function probeGpu(): Gpu3D {
  const forced = override3d();
  if (forced) return forced;
  let saved: string | null = null;
  try {
    saved = sessionStorage.getItem(KEY);
  } catch {}
  if (saved === 'off') return 'off';

  let gl: WebGLRenderingContext | null = null;
  try {
    const c = document.createElement('canvas');
    // failIfMajorPerformanceCaveat: no context when the browser would fall back to software rendering.
    const opts: WebGLContextAttributes = { failIfMajorPerformanceCaveat: true };
    gl = (c.getContext('webgl2', opts) || c.getContext('webgl', opts)) as WebGLRenderingContext | null;
  } catch {}
  if (!gl) return 'off';

  let renderer = '';
  try {
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    renderer = String(gl.getParameter(ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER) || '').toLowerCase();
  } catch {}
  try {
    gl.getExtension('WEBGL_lose_context')?.loseContext();
  } catch {}
  if (/swiftshader|llvmpipe|softpipe|software|basic render/.test(renderer)) return 'off';

  const nav = navigator as Navigator & { deviceMemory?: number };
  const weakGpu = /(intel|mali|adreno|powervr|videocore|vivante|tegra)/.test(renderer) && !/\barc\b/.test(renderer);
  const weakHost = (nav.hardwareConcurrency || 8) <= 4 || (nav.deviceMemory || 8) <= 4;
  if (saved === 'lite' || weakGpu || weakHost) return 'lite';
  return 'full';
}
