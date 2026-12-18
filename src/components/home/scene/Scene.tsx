'use client';
// "Aftenen bliver til" — a fine-dining place setting that assembles as you scroll through the four steps of a
// private-chef evening. One GSAP timeline (scrubbed by ScrollTrigger over the story section) animates Three.js
// objects directly (no React state in the loop). Text lives in the DOM (Story.tsx); this canvas is decorative.
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type RefObject } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer, RoundedBox, SoftShadows } from '@react-three/drei';
import { EffectComposer, Bloom, DepthOfField, Vignette, ToneMapping, N8AO } from '@react-three/postprocessing';
import { ShaderPass, ToneMappingMode, type DepthOfFieldEffect } from 'postprocessing';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  latheGeo, chargerProfile, plateProfile, rimRing, wineGlassProfile, wineInner, innerRadiusAt, tumblerProfile,
  candleHolderProfile, clocheProfile, forkGeometry, knifeGeometry, spoonGeometry, leafGeometry, guideGeometries,
} from './geometry';
import {
  glowTexture, flameTexture, steamTexture, menuTexture, searTexture, poolTexture, bokehTexture, woodTextures, waxGlowTexture,
  smudgeTexture, linenTexture,
} from './textures';

type V3 = [number, number, number];
type Pose = { p: V3; r: V3 };
type PieceName = 'charger' | 'plate' | 'napkin' | 'fork' | 'knife' | 'spoon' | 'wine' | 'water' | 'candle' | 'menu';
const PIECES: PieceName[] = ['charger', 'plate', 'napkin', 'fork', 'knife', 'spoon', 'wine', 'water', 'candle', 'menu'];

// Hero: everything floats apart in the dark, slowly turning.
const HERO: Record<PieceName, Pose> = {
  charger: { p: [-0.05, 0.18, -0.12], r: [1.15, 0.25, 0.35] },
  plate: { p: [0.1, 0.3, -0.03], r: [0.95, -0.35, -0.25] },
  napkin: { p: [0.3, 0.1, 0.03], r: [0.6, 0.7, 0.9] },
  fork: { p: [-0.16, 0.36, 0.06], r: [0.9, 0.5, -0.9] },
  knife: { p: [0.3, 0.34, -0.07], r: [0.7, -0.5, 1.25] },
  spoon: { p: [0.37, 0.2, -0.22], r: [1.0, 0.25, 0.6] },
  wine: { p: [0.17, 0.07, -0.3], r: [0.28, 0, -0.38] },
  water: { p: [-0.16, 0.05, -0.3], r: [-0.22, 0, 0.32] },
  candle: { p: [0.02, 0.0, -0.44], r: [0, 0, 0.04] },
  menu: { p: [-0.07, 0.43, -0.22], r: [0.25, 0.55, -0.18] },
};
// Final place setting (charger at the origin; the guest sits at +z).
const FINAL: Record<PieceName, Pose> = {
  charger: { p: [0, 0, 0], r: [0, 0, 0] },
  plate: { p: [0, 0.006, 0], r: [0, 0, 0] },
  napkin: { p: [-0.245, 0.006, 0.0], r: [0, 0, 0] },
  fork: { p: [-0.245, 0.0125, 0.1], r: [0, 0, 0] },
  knife: { p: [0.2, 0.0009, 0.1], r: [0, 0, 0] },
  spoon: { p: [0.236, 0.0009, 0.1], r: [0, 0, 0] },
  wine: { p: [0.2, 0, -0.215], r: [0, 0, 0] },
  water: { p: [0.112, 0, -0.262], r: [0, 0, 0] },
  candle: { p: [-0.205, 0, -0.27], r: [0, 0, 0] },
  menu: { p: [-0.065, 0.075, -0.305], r: [-0.17, 0.2, 0] },
};
const MENU_FRONT: Pose = { p: [0.02, 0.235, 0.32], r: [0.02, -0.24, 0.03] };

// Camera beats (position, look-at) and how far the setting sits left/right of the text (desktop).
const CAM = {
  hero: { p: [0.06, 0.46, 1.9] as V3, l: [0.04, 0.2, -0.08] as V3 },
  c1: { p: [0.08, 0.3, 1.16] as V3, l: [0.03, 0.22, 0.1] as V3 },
  c2: { p: [0.6, 0.78, 1.04] as V3, l: [0.02, 0.02, -0.08] as V3 },
  c3: { p: [0.27, 0.38, 0.56] as V3, l: [0.03, 0.05, -0.08] as V3 },
  c4: { p: [-0.04, 1.42, 0.5] as V3, l: [0, 0, -0.05] as V3 },
  fin: { p: [-0.45, 0.82, 1.06] as V3, l: [0.0, 0.02, -0.08] as V3 },
};

// Tea lights in amber votives further down the table (static; they become warm bokeh behind the setting).
const VOTIVES: { p: V3; ph: number }[] = [
  { p: [0.44, 0, -0.66], ph: 0.0 },
  { p: [-0.62, 0, -1.0], ph: 1.9 },
  { p: [1.02, 0, -1.48], ph: 3.4 },
  { p: [-1.35, 0, -2.1], ph: 5.1 },
  { p: [1.9, 0, -2.8], ph: 2.6 },
  { p: [-0.25, 0, -3.3], ph: 4.2 },
];

// QA switches (?tm=aces|agx|neutral, ?fx=0) — not linked anywhere, used for side-by-side screenshots.
function qa(name: string) {
  if (typeof window === 'undefined') return null;
  return new URLSearchParams(window.location.search).get(name);
}

export type SceneProps = {
  sectionRef: RefObject<HTMLElement | null>;
  mobile: boolean;
  reduced: boolean;
  /** Start on the cheaper rendering path (weak GPU, see gpu.ts). */
  lite?: boolean;
  locale?: string;
  onReady: () => void;
  /** Called whenever the quality level changes (3 = everything … 0 = lowest). */
  onQuality?: (level: number) => void;
  /** Still too slow at the lowest level: the page falls back to the still poster. */
  onFail?: () => void;
};
type SettingProps = Pick<SceneProps, 'sectionRef' | 'mobile' | 'reduced' | 'locale' | 'onReady'> & { focus: THREE.Vector3; lite: boolean };

// Quality levels (Dec 2026, "the 3D is slow on some computers"). The governor below steps down while the frame rate
// is low; each level is cheaper than the one above:
//   3  everything: contact occlusion (N8AO) + focus pulls (DoF), soft PCSS shadows, candle shadows, glass/wine
//      transmission, 4× MSAA
//   2  no AO/DoF, 2× MSAA (only the post-processing changes, so stepping 3 → 2 doesn't stall)
//   1  lite = the phone rendering path: no transmission, no PCSS/candle shadows (contact shadows instead), 1K shadow
//      map, 1K wood texture, no MSAA
//   0  lite at a lower resolution
//   below 0 → onFail (the still poster stays)
// Resolution follows a pixel budget per level instead of a fixed pixel ratio, so big/4K monitors don't render
// 3–6 million pixels through the post-processing chain, and 1× screens are no longer supersampled.
const BUDGET = [0.9e6, 1.4e6, 2.1e6, 2.1e6];
const MAX_DPR_DESKTOP = [0.85, 1, 1.25, 1.25];
const MAX_DPR_PHONE = [1, 1.25, 1.25, 1.25];
function dprFor(level: number, mobile: boolean) {
  if (typeof window === 'undefined') return 1;
  const w = window.innerWidth;
  const h = Math.min(window.innerHeight, 1600);
  const max = (mobile ? MAX_DPR_PHONE : MAX_DPR_DESKTOP)[level];
  const device = Math.max(1, window.devicePixelRatio || 1);
  return Math.max(0.5, Math.min(max, device, Math.sqrt(BUDGET[level] / (w * h))));
}

export default function Scene(props: SceneProps) {
  const fixed = qa('hq') === '1'; // QA/poster renders: never step down (swiftshader is slow); ?3d=lite&hq=1 = lite, fixed
  const start = props.mobile || props.lite ? 1 : 3;
  const [level, setLevel] = useState(start);
  const [dpr, setDpr] = useState(() => dprFor(start, props.mobile));
  const [running, setRunning] = useState(true);
  const focus = useMemo(() => new THREE.Vector3(0.05, 0.22, -0.08), []);
  const { onQuality, onFail, mobile } = props;
  useEffect(() => {
    const el = props.sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver((e) => setRunning(e[e.length - 1].isIntersecting), { rootMargin: '10% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, [props.sectionRef]);
  useEffect(() => {
    const upd = () => setDpr(dprFor(level, mobile));
    upd();
    window.addEventListener('resize', upd);
    return () => window.removeEventListener('resize', upd);
  }, [level, mobile]);
  useEffect(() => {
    onQuality?.(level);
    (window as Window & { __wc3dLevel?: number }).__wc3dLevel = level; // read by the QA scripts
  }, [level, onQuality]);
  const lite = level <= 1 || mobile;
  return (
    <Canvas
      dpr={dpr}
      shadows
      frameloop={running ? 'always' : 'never'}
      camera={{ fov: 30, near: 0.01, far: 20, position: CAM.hero.p }}
      gl={{ antialias: false, powerPreference: 'high-performance', stencil: false }}
      onCreated={({ gl }) => {
        gl.localClippingEnabled = true;
        gl.toneMapping = THREE.NoToneMapping; // tone mapping happens in the post-processing chain
      }}
    >
      {!fixed && (
        <Governor
          level={level}
          onChange={(next) => {
            if (next < 0) onFail?.();
            else setLevel(next);
          }}
        />
      )}
      {/* PCSS stays identical at levels 3 and 2: changing it recompiles every material in one go (~0.5 s freeze) */}
      {!lite && <SoftShadows size={26} samples={10} focus={0.3} />}
      <Setting {...props} lite={lite} focus={focus} />
      <Effects hq={level >= 3} msaa={mobile || level <= 1 ? 0 : level === 2 ? 2 : 4} mobile={mobile} focus={focus} />
    </Canvas>
  );
}

// Frame-rate governor: measures fps in 1-second windows while the story is on screen and steps the quality down when
// it stays under 45 fps (two windows in a row). A level change gets two windows of grace (shaders recompile, render
// targets are rebuilt; the first mount gets four). Below 25 fps it jumps straight to the lite path; at the lite levels, under 20 fps twice → give
// up (poster). If a step down doesn't raise the frame rate and it's ≥ 26 fps, the browser is capping it (e.g. 30 fps
// in battery-saver mode) — then it stops stepping down instead of throwing quality away.
function Governor({ level, onChange }: { level: number; onChange: (next: number) => void }) {
  // First mount: 4 windows of grace (shaders compile, the environment map is rendered, the canvas fades in);
  // after a level change: 2.
  const st = useRef({ t: 0, n: 0, max: 0, grace: 4, low: 0, slow: 0, prev: 0, capped: false, huge: 0, first: true });
  useEffect(() => {
    const s = st.current;
    s.t = 0;
    s.n = 0;
    s.max = 0;
    s.grace = s.first ? 4 : 2;
    s.first = false;
    s.low = 0;
    s.slow = 0;
  }, [level]);
  useFrame((_, dt) => {
    const s = st.current;
    if (dt > 2) {
      // tab was hidden or the scene was paused off-screen: start a fresh window. Several multi-second frames in a row
      // with the tab visible mean the machine can't render this at all.
      s.t = 0;
      s.n = 0;
      s.max = 0;
      s.huge = document.hidden ? 0 : s.huge + 1;
      if (s.huge >= 3) onChange(-1);
      return;
    }
    s.huge = 0;
    s.t += dt;
    s.n += 1;
    s.max = Math.max(s.max, dt);
    if (s.t < 1) return;
    // Leave out the window's single longest frame: a one-off stall (a shader compiling the first time a dish appears)
    // shouldn't cost quality; a machine that is slow all the time is still slow without it.
    const fps = s.n > 1 ? (s.n - 1) / Math.max(1e-3, s.t - s.max) : s.n / s.t;
    s.t = 0;
    s.n = 0;
    s.max = 0;
    if (s.grace > 0) {
      s.grace -= 1;
      return;
    }
    if (fps >= 45) {
      s.low = 0;
      s.slow = 0;
      return;
    }
    if (level <= 1 && fps < 20) {
      s.slow += 1;
      if (s.slow >= 2) onChange(-1);
      return;
    }
    if (s.capped) return;
    if (s.prev && fps >= 26 && fps <= s.prev + 3) {
      s.capped = true; // stepping down didn't help: a frame-rate cap, not the GPU
      return;
    }
    s.low += 1;
    if (s.low < 2) return;
    s.prev = fps;
    onChange(fps < 25 && level > 1 ? 1 : level - 1);
  });
  return null;
}

// Cinematic finish: focus pulls (desktop), candle bloom, vignette, filmic tone mapping.
// Photographic finish: contact occlusion, focus pulls (desktop), candle bloom, vignette, AgX tone mapping (soft,
// film-like highlight roll-off — candle flames go to warm white instead of clipping to flat yellow).
function Effects({ hq, msaa, mobile, focus }: { hq: boolean; msaa: number; mobile: boolean; focus: THREE.Vector3 }) {
  const dof = useRef<DepthOfFieldEffect>(null);
  useFrame(() => {
    if (dof.current && dof.current.target !== focus) dof.current.target = focus;
  });
  const tmq = qa('tm');
  const mode = tmq === 'aces' ? ToneMappingMode.ACES_FILMIC : tmq === 'neutral' ? ToneMappingMode.NEUTRAL : ToneMappingMode.AGX;
  const fxOff = qa('fx') === '0';
  // Guard: a razor-sharp highlight can overflow the half-float buffer (Inf); bloom would then smear it into a black
  // frame. Clamp HDR (and drop NaNs) before anything else reads the image.
  const clampPass = useMemo(
    () =>
      new ShaderPass(
        new THREE.ShaderMaterial({
          uniforms: { inputBuffer: { value: null } },
          vertexShader: 'varying vec2 vUv; void main(){ vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 1.0, 1.0); }',
          fragmentShader:
            'uniform sampler2D inputBuffer; varying vec2 vUv; void main(){ vec4 c = texture2D(inputBuffer, vUv); ' +
            'if (any(isnan(c)) || c.r != c.r || c.g != c.g || c.b != c.b) c = vec4(0.0, 0.0, 0.0, 1.0); ' +
            'c.rgb = min(max(c.rgb, vec3(0.0)), vec3(40.0)); gl_FragColor = c; }',
          depthTest: false,
          depthWrite: false,
          toneMapped: false,
        }),
        'inputBuffer',
      ),
    [],
  );
  const fx = [
    <primitive key="clamp" object={clampPass} />,
    hq && !fxOff ? <N8AO key="ao" halfRes aoRadius={0.06} distanceFalloff={0.6} intensity={2.4} quality="medium" color="#140b06" /> : null,
    hq && !fxOff ? <DepthOfField key="dof" ref={dof} focusDistance={1.4} focusRange={0.4} bokehScale={2} resolutionScale={0.5} /> : null,
    qa('bl') === '0' ? null : <Bloom key="bloom" mipmapBlur intensity={mobile ? 0.55 : 0.7} luminanceThreshold={1.6} luminanceSmoothing={0.25} radius={0.72} />,
    <Vignette key="vig" offset={0.22} darkness={0.75} />,
    <ToneMapping key="tm" mode={mode} />,
  ].filter(Boolean) as React.JSX.Element[];
  return <EffectComposer multisampling={msaa}>{fx}</EffectComposer>;
}

function backdropTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const g = c.getContext('2d') as CanvasRenderingContext2D;
  const lin = g.createLinearGradient(0, 0, 0, 512);
  // A dark, warm dining room: near-black walls, an amber lamp glow off to the right, a fainter one to the left.
  lin.addColorStop(0, '#060403');
  lin.addColorStop(0.45, '#0d0907');
  lin.addColorStop(1, '#100b08');
  g.fillStyle = lin;
  g.fillRect(0, 0, 512, 512);
  const glow = (x: number, y: number, r: number, a: number) => {
    const rad = g.createRadialGradient(x, y, 4, x, y, r);
    rad.addColorStop(0, `rgba(255,158,82,${a})`);
    rad.addColorStop(1, 'rgba(255,158,82,0)');
    g.fillStyle = rad;
    g.fillRect(0, 0, 512, 512);
  };
  glow(360, 230, 280, 0.12);
  glow(90, 260, 200, 0.05);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function Setting({ sectionRef, mobile, reduced, locale = 'da', onReady, focus, lite }: SettingProps) {
  const { gl, scene, camera, size } = useThree();
  const cam = camera as THREE.PerspectiveCamera;

  // ----- refs: outer group = scroll pose (GSAP), inner group = idle float (useFrame) -----
  const outer = useRef<Record<PieceName, THREE.Group | null>>({} as Record<PieceName, THREE.Group | null>);
  const inner = useRef<Record<PieceName, THREE.Group | null>>({} as Record<PieceName, THREE.Group | null>);
  const cloche = useRef<THREE.Group>(null);
  const dish = useRef<THREE.Group>(null);
  const wineLiquid = useRef<THREE.Mesh>(null);
  const wineTop = useRef<THREE.Mesh>(null);
  const flameCore = useRef<THREE.Sprite>(null);
  const flameGlow = useRef<THREE.Sprite>(null);
  const candleLight = useRef<THREE.PointLight>(null);
  const steamPts = useRef<THREE.Points>(null);
  const readyOnce = useRef(false);
  const rig = useRef<THREE.Group>(null);
  const mouse = useRef({ x: 0, y: 0 });
  useEffect(() => {
    if (mobile || reduced) return;
    const on = (e: PointerEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', on, { passive: true });
    return () => window.removeEventListener('pointermove', on);
  }, [mobile, reduced]);

  // Values driven by the timeline and read every frame.
  const ctl = useMemo(
    () => ({
      look: new THREE.Vector3(...CAM.hero.l),
      shift: { x: mobile ? 0 : 0.6, y: mobile ? 0.42 : 0 },
      idle: { a: reduced ? 0 : 1 },
      fill: { level: 0.1015 },
      steam: { a: 0 },
      guides: { a: 0 },
      ignite: { v: reduced ? 1 : 0 },
      warm: { v: 1 },
    }),
    [mobile, reduced],
  );

  // ----- geometry & materials (built once) -----
  const geo = useMemo(() => {
    const g = guideGeometries();
    return {
      charger: latheGeo(chargerProfile, 128),
      plate: latheGeo(plateProfile, 128),
      rim: rimRing(),
      plateBand: new THREE.TorusGeometry(0.1305, 0.00065, 8, 160),
      wine: latheGeo(wineGlassProfile, 96),
      wineIn: latheGeo(wineInner, 72),
      disk: new THREE.CircleGeometry(1, 64),
      tumbler: latheGeo(tumblerProfile, 72),
      holder: latheGeo(candleHolderProfile, 64),
      wax: new THREE.CylinderGeometry(0.0105, 0.0108, 0.112, 40),
      wick: new THREE.CylinderGeometry(0.0007, 0.0007, 0.008, 6),
      cloche: latheGeo(clocheProfile, 128),
      knob: new THREE.SphereGeometry(0.011, 32, 16),
      knobNeck: new THREE.CylinderGeometry(0.004, 0.006, 0.01, 24),
      fork: forkGeometry(),
      knife: knifeGeometry(),
      spoon: spoonGeometry(),
      scallop: latheGeo([[0, 0], [0.0172, 0], [0.0178, 0.002], [0.0177, 0.0115], [0.0168, 0.014], [0.0152, 0.0147], [0, 0.0148]], 56),
      sear: new THREE.CircleGeometry(0.0158, 48),
      pearl: new THREE.SphereGeometry(0.00125, 12, 8),
      swoosh: (() => {
        const c = new THREE.CatmullRomCurve3([
          new THREE.Vector3(-0.082, 0, 0.018), new THREE.Vector3(-0.06, 0, 0.052), new THREE.Vector3(-0.02, 0, 0.068),
          new THREE.Vector3(0.03, 0, 0.066), new THREE.Vector3(0.07, 0, 0.05), new THREE.Vector3(0.086, 0, 0.03),
        ]);
        return new THREE.TubeGeometry(c, 80, 0.0032, 10, false);
      })(),
      petal: new THREE.CircleGeometry(0.0032, 20),
      bud: new THREE.SphereGeometry(0.0012, 10, 8),
      table: new THREE.PlaneGeometry(40, 40),
      pool: new THREE.PlaneGeometry(1, 1),
      sauce: new THREE.CylinderGeometry(0.058, 0.058, 0.0018, 72),
      dot: new THREE.SphereGeometry(0.0026, 16, 10),
      leaf: leafGeometry(),
      circleGuide: g.circleGeo,
      baseGuide: g.base,
      tickGuide: g.tickGeo,
    };
  }, []);

  const clip = useMemo(() => new THREE.Plane(new THREE.Vector3(0, -1, 0), 0), []);

  const mat = useMemo(() => {
    // Everything is tuned for one warm light source family: a 3000 K pendant overhead + candle flames (~1900 K).
    const smudge = smudgeTexture(70);
    smudge.repeat.set(2, 2);
    const silver = new THREE.MeshStandardMaterial({ color: '#f1ebe3', metalness: 1, roughness: 0.17, envMapIntensity: 1.7 });
    const silverDouble = silver.clone();
    silverDouble.side = THREE.DoubleSide;
    const brass = new THREE.MeshStandardMaterial({ color: '#d0a868', metalness: 1, roughness: 1, roughnessMap: smudge, envMapIntensity: 1.5 });
    const porcelain = new THREE.MeshPhysicalMaterial({ color: '#f5f0e7', roughness: 0.38, clearcoat: 0.9, clearcoatRoughness: 0.07, envMapIntensity: 0.85 });
    const navy = new THREE.MeshPhysicalMaterial({ color: '#1e2e50', roughness: 0.34, metalness: 0.02, clearcoat: 1, clearcoatRoughness: 0.1, envMapIntensity: 1.2 });
    const navyLine = new THREE.MeshStandardMaterial({ color: '#1B2B4A', roughness: 0.4 });
    const glass = lite
      ? new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: 0.04, transparent: true, opacity: 0.14, clearcoat: 1, clearcoatRoughness: 0.06, depthWrite: false, envMapIntensity: 0.9 })
      : new THREE.MeshPhysicalMaterial({
          color: '#ffffff', roughness: 0.015, transmission: 1, thickness: 0.004, ior: 1.5, clearcoat: 1, specularIntensity: 1,
          dispersion: 0.25, envMapIntensity: 1.3, attenuationColor: new THREE.Color('#eef3e8'), attenuationDistance: 0.6,
        });
    const wine = new THREE.MeshPhysicalMaterial({
      color: '#5c0a17', roughness: 0.06, clearcoat: 1, clippingPlanes: [clip],
      transmission: lite ? 0 : 0.4, thickness: 0.05, attenuationColor: new THREE.Color('#4a0613'), attenuationDistance: 0.035,
    });
    const wineSurface = new THREE.MeshPhysicalMaterial({ color: '#3a0710', roughness: 0.03, clearcoat: 1, side: THREE.DoubleSide });
    // Ivory wax that glows from inside near the flame (emissive driven per frame by the flicker).
    const wax = new THREE.MeshPhysicalMaterial({
      color: '#f2e7d3', roughness: 0.5, sheen: 0.5, sheenColor: new THREE.Color('#ffe7c4'), envMapIntensity: 0.5,
      emissive: new THREE.Color('#ff8a3a'), emissiveMap: waxGlowTexture(), emissiveIntensity: 0,
    });
    const wick = new THREE.MeshStandardMaterial({ color: '#141010', roughness: 0.9 });
    const weave = linenTexture(4, 7);
    const linen = new THREE.MeshStandardMaterial({ color: '#efe6d8', map: weave, bumpMap: weave, bumpScale: 0.25, roughness: 0.92, envMapIntensity: 0.4 });
    const paper = new THREE.MeshStandardMaterial({ color: '#eee5d4', roughness: 0.9, envMapIntensity: 0.5 });
    const menuFace = new THREE.MeshStandardMaterial({ color: '#f4ecdd', roughness: 0.85, envMapIntensity: 0.5 });
    const scallop = new THREE.MeshPhysicalMaterial({ envMapIntensity: 0.6, color: '#f6ead6', roughness: 0.32, clearcoat: 0.6, clearcoatRoughness: 0.2, sheen: 0.5, sheenColor: new THREE.Color('#fff0dc') });
    const sear = new THREE.MeshPhysicalMaterial({ map: searTexture(), roughness: 0.55, clearcoat: 0.5, clearcoatRoughness: 0.3, envMapIntensity: 0.6 });
    const sauce = new THREE.MeshPhysicalMaterial({ color: '#ead6a6', roughness: 0.1, clearcoat: 1, envMapIntensity: 0.7 });
    const oil = new THREE.MeshPhysicalMaterial({ color: '#3d6b1f', roughness: 0.06, clearcoat: 1 });
    const leaf = new THREE.MeshStandardMaterial({ color: '#5a9634', roughness: 0.5, side: THREE.DoubleSide });
    const cloth = new THREE.MeshStandardMaterial({ color: '#3a2618', roughness: 0.6, envMapIntensity: 0.3 });
    const jus = new THREE.MeshPhysicalMaterial({ color: '#3a0e09', roughness: 0.05, clearcoat: 1, clearcoatRoughness: 0.04 });
    const caviar = new THREE.MeshPhysicalMaterial({ color: '#0b0b0c', roughness: 0.1, clearcoat: 1, metalness: 0.2 });
    const violet = new THREE.MeshStandardMaterial({ color: '#8a68cf', roughness: 0.5, side: THREE.DoubleSide });
    const petalWhite = new THREE.MeshStandardMaterial({ color: '#f5efe3', roughness: 0.5, side: THREE.DoubleSide });
    const yolk = new THREE.MeshStandardMaterial({ color: '#f2c94c', roughness: 0.6 });
    const poolMat = new THREE.MeshBasicMaterial({ map: poolTexture(), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
    const votivePool = poolMat.clone();
    votivePool.opacity = 0.16;
    const votiveGlass = new THREE.MeshStandardMaterial({
      color: '#6b3d1c', emissive: new THREE.Color('#ff8a33'), emissiveIntensity: 0.35, roughness: 0.12, metalness: 0,
      transparent: true, opacity: 0.34, depthWrite: false, envMapIntensity: 1.4,
    });
    const guideDash = new THREE.LineDashedMaterial({ color: '#e2c48f', dashSize: 0.006, gapSize: 0.004, transparent: true, opacity: 0, depthWrite: false });
    const guideLine = new THREE.LineBasicMaterial({ color: '#e2c48f', transparent: true, opacity: 0, depthWrite: false });
    // Oiled walnut table (procedural grain; desktop gets a 2K tile).
    const w = woodTextures(lite);
    const wood = new THREE.MeshPhysicalMaterial({
      map: w.map, roughnessMap: w.roughnessMap, bumpMap: w.bumpMap, bumpScale: 0.3, roughness: 1,
      clearcoat: 0.25, clearcoatRoughness: 0.3, envMapIntensity: 0.4,
    });
    return {
      silver, silverDouble, brass, porcelain, navy, navyLine, glass, wine, wineSurface, wax, wick, linen, paper, menuFace, scallop, sear, sauce, oil,
      leaf, guideDash, guideLine, cloth, jus, caviar, violet, petalWhite, yolk, poolMat, votivePool, votiveGlass, wood,
    };
  }, [lite, clip]);

  const guides = useMemo(() => {
    const c = new THREE.LineLoop(geo.circleGuide, mat.guideDash);
    c.computeLineDistances();
    const b = new THREE.Line(geo.baseGuide, mat.guideDash);
    b.computeLineDistances();
    const t = new THREE.LineSegments(geo.tickGuide, mat.guideLine);
    return [c, b, t];
  }, [geo, mat]);

  const tex = useMemo(() => ({ glow: glowTexture(), flame: flameTexture(), steam: steamTexture(), backdrop: backdropTexture() }), []);

  // Materials are rebuilt when the quality governor switches to the lite path: free the old ones (and their textures).
  useEffect(
    () => () => {
      Object.values(mat).forEach((m) => {
        const mm = m as unknown as THREE.Material & Record<string, unknown>;
        ['map', 'roughnessMap', 'bumpMap', 'emissiveMap'].forEach((k) => {
          const t = mm[k];
          if (t instanceof THREE.Texture && t !== tex.glow && t !== tex.flame) t.dispose();
        });
        mm.dispose();
      });
    },
    [mat, tex],
  );

  // Menu card face uses the site's fonts once they're loaded.
  useEffect(() => {
    let alive = true;
    menuTexture(locale === 'da' ? 'da' : 'en').then((t) => {
      if (!alive) return;
      mat.menuFace.map?.dispose();
      mat.menuFace.map = t;
      mat.menuFace.needsUpdate = true;
    });
    return () => {
      alive = false;
    };
  }, [mat, locale]);

  // Opaque backdrop (needed so glass transmission refracts the background, not black).
  useEffect(() => {
    scene.background = tex.backdrop;
    scene.fog = new THREE.Fog('#0f0a07', 1.7, 4.8);
    return () => {
      scene.fog = null;
    };
  }, [scene, tex]);

  // ----- steam particles -----
  const STEAM = mobile ? 22 : 36;
  const steam = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(STEAM * 3), 3));
    g.setAttribute('aSize', new THREE.BufferAttribute(new Float32Array(STEAM), 1));
    g.setAttribute('aAlpha', new THREE.BufferAttribute(new Float32Array(STEAM), 1));
    const seeds = Array.from({ length: STEAM }, () => Math.random());
    const m = new THREE.ShaderMaterial({
      uniforms: { uMap: { value: tex.steam }, uOpacity: { value: 0 }, uPx: { value: 800 } },
      vertexShader: `attribute float aSize; attribute float aAlpha; varying float vA; uniform float uPx;
        void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); gl_PointSize = aSize * uPx / -mv.z; gl_Position = projectionMatrix * mv; vA = aAlpha; }`,
      fragmentShader: `uniform sampler2D uMap; uniform float uOpacity; varying float vA;
        void main(){ vec4 c = texture2D(uMap, gl_PointCoord); gl_FragColor = vec4(vec3(1.0,0.95,0.88), c.a * vA * uOpacity); }`,
      transparent: true,
      depthWrite: false,
    });
    return { g, m, seeds };
  }, [STEAM, tex]);

  // ----- far bokeh lights + candle-lit dust -----
  const atmos = useMemo(() => {
    const NB = mobile ? 5 : 8;
    const b = new THREE.BufferGeometry();
    const bp = new Float32Array(NB * 3);
    const bc = new Float32Array(NB * 3);
    const bs = new Float32Array(NB);
    // distant candles and lamps in the room — all warm, different colour temperatures
    const pal = ['#ffb36b', '#ffc78e', '#ff9b52', '#ffd6a6'].map((h) => new THREE.Color(h));
    for (let i = 0; i < NB; i++) {
      bp.set([(Math.random() - 0.5) * 10, 0.15 + Math.random() * 1.1, -5 - Math.random() * 4.5], i * 3);
      const c = pal[i % pal.length];
      bc.set([c.r, c.g, c.b], i * 3);
      bs[i] = 0.2 + Math.random() * 0.25;
    }
    b.setAttribute('position', new THREE.BufferAttribute(bp, 3));
    b.setAttribute('color', new THREE.BufferAttribute(bc, 3));
    b.setAttribute('aSize', new THREE.BufferAttribute(bs, 1));
    const bm = new THREE.ShaderMaterial({
      uniforms: { uMap: { value: bokehTexture() }, uPx: { value: 800 }, uTime: { value: 0 }, uAmp: { value: 0.0 } },
      vertexShader: `attribute float aSize; attribute vec3 color; varying vec3 vC; varying float vT; uniform float uPx; uniform float uTime;
        void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); gl_PointSize = aSize * uPx / -mv.z; gl_Position = projectionMatrix * mv; vC = color; vT = 0.75 + 0.25 * sin(uTime * 0.6 + position.x * 3.1 + position.y * 7.3); }`,
      fragmentShader: `uniform sampler2D uMap; uniform float uAmp; varying vec3 vC; varying float vT;
        void main(){ vec4 t = texture2D(uMap, gl_PointCoord); gl_FragColor = vec4(vC * t.rgb, t.a * uAmp * vT); }`,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    });
    const ND = mobile ? 40 : 90;
    const d = new THREE.BufferGeometry();
    const dp = new Float32Array(ND * 3);
    const dseed = new Float32Array(ND);
    for (let i = 0; i < ND; i++) {
      dp.set([(Math.random() - 0.5) * 1.1, Math.random() * 0.6, (Math.random() - 0.5) * 0.9 - 0.15], i * 3);
      dseed[i] = Math.random();
    }
    d.setAttribute('position', new THREE.BufferAttribute(dp, 3));
    d.setAttribute('aSeed', new THREE.BufferAttribute(dseed, 1));
    const dm = new THREE.ShaderMaterial({
      uniforms: { uTime: { value: 0 }, uPx: { value: 800 }, uCandle: { value: new THREE.Vector3() }, uAmp: { value: 0 } },
      vertexShader: `attribute float aSeed; uniform float uTime; uniform float uPx; uniform vec3 uCandle; varying float vA;
        void main(){
          vec3 p = position;
          float t = uTime * (0.012 + aSeed * 0.02);
          p.y = mod(p.y + t, 0.6);
          p.x += sin(uTime * 0.25 + aSeed * 40.0) * 0.03;
          p.z += cos(uTime * 0.21 + aSeed * 23.0) * 0.03;
          vec4 wp = modelMatrix * vec4(p, 1.0);
          float dist = distance(wp.xyz, uCandle);
          vA = smoothstep(0.42, 0.02, dist) * (0.3 + 0.7 * fract(aSeed * 13.7 + uTime * 0.15));
          vec4 mv = viewMatrix * wp;
          gl_PointSize = (0.0035 + aSeed * 0.004) * uPx / -mv.z;
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: `uniform float uAmp; varying float vA;
        void main(){ float r = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.0, r); gl_FragColor = vec4(1.0, 0.82, 0.6, a * vA * uAmp); }`,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    });
    return { b, bm, d, dm };
  }, [mobile]);
  const pool = useRef<THREE.Mesh>(null);
  const votiveRefs = useRef<(THREE.Group | null)[]>([]);
  const candleWorld = useMemo(() => new THREE.Vector3(), []);

  // ----- dish (seared scallops, beurre blanc, herb oil, micro-herbs) -----
  const dishParts = useMemo(() => {
    const scallops: V3[] = [[-0.034, 0, 0.012], [0.002, 0, -0.022], [0.036, 0, 0.014]];
    const dots: V3[] = Array.from({ length: 9 }, (_, i) => {
      const a = -0.4 + i * 0.36;
      return [Math.cos(a) * 0.066, 0, Math.sin(a) * 0.05 + 0.01];
    });
    const leaves = Array.from({ length: 7 }, (_, i) => {
      const s = scallops[i % 3];
      return { p: [s[0] + (Math.random() - 0.5) * 0.012, 0.0174, s[2] + (Math.random() - 0.5) * 0.01] as V3, r: [-1.1 + Math.random() * 0.5, Math.random() * 6.28, 0] as V3, s: 0.8 + Math.random() * 0.6 };
    });
    const pearls = scallops.flatMap((s, si) =>
      Array.from({ length: 7 }, (_, i) => {
        const a = (i / 7) * Math.PI * 2 + si;
        const r = i === 0 ? 0 : 0.0028;
        return [s[0] + Math.cos(a) * r + 0.002, 0.0178, s[2] + Math.sin(a) * r - 0.002] as V3;
      }),
    );
    const flowers = [
      { p: [-0.052, 0.0032, -0.018] as V3, white: false, r: 0.3 },
      { p: [0.056, 0.0032, -0.026] as V3, white: true, r: 1.1 },
      { p: [0.03, 0.0172, 0.009] as V3, white: false, r: 2.0 },
    ];
    return { scallops, dots, leaves, pearls, flowers };
  }, []);

  // ----- timeline -----
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const section = sectionRef.current;
    if (!section) return;
    const k = size.width / size.height < 1 ? 1 + (1 - size.width / size.height) * 1.05 : 1;
    const camPos = (b: { p: V3; l: V3 }) => {
      const p = new THREE.Vector3(...b.p);
      const l = new THREE.Vector3(...b.l);
      const v = p.sub(l).multiplyScalar(k).add(l);
      return { x: v.x, y: v.y, z: v.z };
    };
    const look = (b: { l: V3 }) => ({ x: b.l[0], y: b.l[1], z: b.l[2] });
    const sx = (v: number) => (mobile ? 0 : v);

    const ctx = gsap.context(() => {
      // initial (hero) pose
      PIECES.forEach((n) => {
        const o = outer.current[n];
        if (!o) return;
        o.position.set(...HERO[n].p);
        o.rotation.set(...HERO[n].r);
      });
      const h = camPos(CAM.hero);
      cam.position.set(h.x, h.y, h.z);
      ctl.look.set(...CAM.hero.l);
      cloche.current?.scale.setScalar(0.0001);
      cloche.current?.position.set(0, 0.6, 0);
      dish.current?.scale.setScalar(0.0001);

      focus.set(0.05, 0.22, -0.08);
      if (!reduced) gsap.to(ctl.ignite, { v: 1, duration: 2.6, delay: 0.4, ease: 'power2.out' });
      const tl = gsap.timeline({ paused: true, defaults: { ease: 'power2.inOut' } });
      const fz = (x: number, y: number, z: number, at: number, dur: number) => tl.to(focus, { x, y, z, duration: dur }, at);
      fz(0.02, 0.235, 0.32, 25, 80); // 01: the menu card
      fz(0, 0.02, -0.02, 150, 80); // 02: the setting
      fz(0, 0.03, 0, 270, 60); // 03: the dish
      tl.to(ctl.warm, { v: 1.3, duration: 70 }, 280);
      fz(0, 0.01, -0.03, 390, 80); // 04
      tl.to(ctl.warm, { v: 1.2, duration: 60 }, 420);
      const O = (n: PieceName) => outer.current[n] as THREE.Group;
      const to = (n: PieceName, pose: Pose, at: number, dur: number, ease = 'power3.inOut') => {
        // overshooting eases (back.out) only on x/z/rotation — height eases out so nothing dips through the table
        const yEase = ease.startsWith('back') ? 'power3.out' : ease;
        tl.to(O(n).position, { x: pose.p[0], z: pose.p[2], duration: dur, ease }, at);
        tl.to(O(n).position, { y: pose.p[1], duration: dur, ease: yEase }, at);
        tl.to(O(n).rotation, { x: pose.r[0], y: pose.r[1], z: pose.r[2], duration: dur, ease }, at);
      };

      // 01 Menuen — the menu card comes to the front
      tl.to(cam.position, { ...camPos(CAM.c1), duration: 90 }, 20);
      tl.to(ctl.look, { ...look(CAM.c1), duration: 90 }, 20);
      to('menu', MENU_FRONT, 25, 85, 'power2.inOut');
      tl.to(ctl.idle, { a: 0.55, duration: 90 }, 20);
      if (mobile) tl.to(ctl.shift, { y: 0.62, duration: 90 }, 20);
      tl.to(O('menu').rotation, { y: 0.14, duration: 40, ease: 'none' }, 110);

      // 02 Forberedelsen — everything lands in place, with precision guides
      tl.to(cam.position, { ...camPos(CAM.c2), duration: 85 }, 150);
      tl.to(ctl.look, { ...look(CAM.c2), duration: 85 }, 150);
      tl.to(ctl.shift, { x: sx(-0.9), duration: 85 }, 150);
      tl.to(ctl.idle, { a: 0, duration: 80 }, 150);
      to('menu', FINAL.menu, 150, 55);
      to('charger', FINAL.charger, 160, 50, 'back.out(1.25)');
      to('plate', FINAL.plate, 172, 48, 'back.out(1.2)');
      to('napkin', FINAL.napkin, 172, 42);
      to('fork', FINAL.fork, 186, 46, 'power4.inOut');
      to('knife', FINAL.knife, 192, 44, 'power4.inOut');
      to('spoon', FINAL.spoon, 198, 42, 'power4.inOut');
      to('water', FINAL.water, 196, 44);
      to('wine', FINAL.wine, 200, 44);
      to('candle', FINAL.candle, 204, 40);
      tl.to(ctl.guides, { a: 1, duration: 40, ease: 'power1.out' }, 218);

      // 03 Aftenen — wine is poured, the cloche arrives and lifts: dinner is served
      tl.to(cam.position, { ...camPos(CAM.c3), duration: 75 }, 270);
      tl.to(ctl.look, { ...look(CAM.c3), duration: 75 }, 270);
      tl.to(ctl.shift, { x: sx(0.66), duration: 75 }, 270);
      tl.to(ctl.guides, { a: 0.35, duration: 30 }, 270);
      tl.to(ctl.fill, { level: 0.146, duration: 50, ease: 'power1.inOut' }, 285);
      if (cloche.current && dish.current) {
        tl.set(cloche.current.scale, { x: 1, y: 1, z: 1 }, 289);
        tl.to(cloche.current.position, { y: 0.0285, duration: 32, ease: 'power3.out' }, 290);
        tl.set(dish.current.scale, { x: 1, y: 1, z: 1 }, 323);
        tl.to(cloche.current.position, { y: 0.4, x: 0.1, duration: 28, ease: 'power2.in' }, 330);
        tl.to(cloche.current.rotation, { z: -0.35, duration: 28, ease: 'power2.in' }, 330);
        tl.to(cloche.current.position, { y: 1.2, duration: 18, ease: 'power1.in' }, 358);
        tl.set(cloche.current.scale, { x: 0.0001, y: 0.0001, z: 0.0001 }, 377);
      }
      tl.to(ctl.steam, { a: 1, duration: 35 }, 335);

      // 04 Bagefter — the view lifts to a calm overhead
      tl.to(ctl.guides, { a: 0, duration: 30 }, 390);
      tl.to(cam.position, { ...camPos(CAM.c4), duration: 80 }, 390);
      tl.to(ctl.look, { ...look(CAM.c4), duration: 80 }, 390);
      tl.to(ctl.shift, { x: sx(-1.02), duration: 80 }, 390);
      tl.to(ctl.steam, { a: 0.35, duration: 40 }, 450);

      // Finale — the setting moves aside for the call to action
      tl.to(cam.position, { ...camPos(CAM.fin), duration: 75 }, 510);
      tl.to(ctl.look, { ...look(CAM.fin), duration: 75 }, 510);
      tl.to(ctl.shift, { x: sx(0.72), duration: 75 }, 510);
      tl.to({}, { duration: 1 }, 599);

      if (reduced) {
        // Reduced motion: no scroll-linked movement — show the finished, served table (final composition).
        tl.progress(1);
        ctl.steam.a = 0;
        if (!mobile) ctl.shift.x = 0.86;
        return;
      }
      ScrollTrigger.create({ trigger: section, start: 'top top', end: 'bottom bottom', scrub: mobile ? 0.8 : 1.2, animation: tl });
    });
    // shaders compiled up front to avoid a hitch on first reveal
    gl.compile(scene, camera);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mobile, reduced, focus]);

  // ----- per-frame: idle float, camera, candle, wine, steam -----
  const phases = useMemo(() => PIECES.map((_, i) => i * 1.7), []);
  const tmp = useMemo(() => new THREE.Vector3(), []);
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    const a = ctl.idle.a;
    PIECES.forEach((n, i) => {
      const g = inner.current[n];
      if (!g) return;
      const ph = phases[i];
      g.position.y = Math.sin(t * 0.7 + ph) * 0.012 * a;
      g.rotation.x = Math.sin(t * 0.5 + ph) * 0.09 * a;
      g.rotation.z = Math.cos(t * 0.45 + ph) * 0.07 * a;
      g.rotation.y = Math.sin(t * 0.3 + ph) * 0.12 * a;
    });

    if (rig.current) {
      rig.current.rotation.y += (mouse.current.x * 0.05 - rig.current.rotation.y) * 0.04;
      rig.current.rotation.x += (mouse.current.y * 0.025 - rig.current.rotation.x) * 0.04;
    }
    cam.lookAt(ctl.look);
    const w = state.size.width;
    const h = state.size.height;
    cam.setViewOffset(w, h, -ctl.shift.x * w * 0.26, ctl.shift.y * h * 0.2, w, h);

    // candle: ignition on load, flicker, warmth of the evening
    const ig = ctl.ignite.v;
    const wv = ctl.warm.v;
    const f = reduced ? 1 : 0.86 + 0.08 * Math.sin(t * 9.1) + 0.06 * Math.sin(t * 23.7 + 1.3);
    if (flameCore.current) flameCore.current.scale.set(0.011 * (2 - f) * ig, 0.03 * f * ig, 1);
    if (flameGlow.current) flameGlow.current.scale.setScalar(0.13 * f * ig * (0.8 + 0.2 * wv));
    if (candleLight.current) candleLight.current.intensity = 0.7 * f * ig * wv;
    mat.wax.emissiveIntensity = 0.9 * f * ig;
    votiveRefs.current.forEach((v, i) => {
      if (!v) return;
      const ph = VOTIVES[i].ph;
      const vf = reduced ? 1 : 0.86 + 0.08 * Math.sin(t * 8.3 + ph) + 0.06 * Math.sin(t * 19.1 + ph * 2.1);
      const core = v.children[0] as THREE.Sprite;
      const halo = v.children[1] as THREE.Sprite;
      core.scale.set(0.008 * (2 - vf) * ig, 0.022 * vf * ig, 1);
      halo.scale.setScalar(0.11 * vf * ig);
    });
    mat.votiveGlass.emissiveIntensity = 0.35 * ig;
    const cg = outer.current.candle;
    if (cg) {
      cg.getWorldPosition(candleWorld);
      candleWorld.y += 0.19;
      if (pool.current) {
        pool.current.position.x = candleWorld.x;
        pool.current.position.z = candleWorld.z;
      }
    }
    mat.poolMat.opacity = (mobile ? 0.22 : lite ? 0.14 : 0.1) * ig * f * wv;
    const px = state.gl.domElement.height / (2 * Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)));
    atmos.dm.uniforms.uTime.value = t;
    atmos.dm.uniforms.uPx.value = px;
    atmos.dm.uniforms.uCandle.value.copy(candleWorld);
    atmos.dm.uniforms.uAmp.value = reduced ? 0 : ig * 0.7;
    atmos.bm.uniforms.uTime.value = t;
    atmos.bm.uniforms.uPx.value = px;
    atmos.bm.uniforms.uAmp.value = 0.03 + 0.05 * ig;

    // wine: clip in world space at the glass's surface height
    const wg = outer.current.wine;
    if (wg && wineLiquid.current && wineTop.current) {
      wg.getWorldPosition(tmp);
      const lvl = ctl.fill.level;
      const on = lvl > 0.1035;
      wineLiquid.current.visible = on;
      wineTop.current.visible = on;
      clip.constant = tmp.y + lvl;
      wineTop.current.position.y = lvl;
      wineTop.current.scale.setScalar(Math.max(0.001, innerRadiusAt(lvl) * 0.985));
    }

    // guides
    mat.guideDash.opacity = 0.75 * ctl.guides.a;
    mat.guideLine.opacity = 0.9 * ctl.guides.a;

    // steam
    const sp = steamPts.current;
    if (sp) {
      const sa = ctl.steam.a;
      sp.visible = sa > 0.01;
      steam.m.uniforms.uOpacity.value = sa;
      steam.m.uniforms.uPx.value = state.gl.domElement.height / (2 * Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)));
      if (sp.visible) {
        const pos = steam.g.attributes.position as THREE.BufferAttribute;
        const sz = steam.g.attributes.aSize as THREE.BufferAttribute;
        const al = steam.g.attributes.aAlpha as THREE.BufferAttribute;
        for (let i = 0; i < STEAM; i++) {
          const s = steam.seeds[i];
          const life = (t * 0.16 + s) % 1;
          const spread = 1 + life * 2.2;
          pos.setXYZ(i, Math.sin(s * 40 + t * 0.7) * 0.012 * spread + (s - 0.5) * 0.03, life * 0.17, Math.cos(s * 23 + t * 0.6) * 0.01 * spread + (s - 0.5) * 0.02);
          sz.setX(i, 0.024 + life * 0.055);
          al.setX(i, Math.sin(life * Math.PI) * 0.09);
        }
        pos.needsUpdate = true;
        sz.needsUpdate = true;
        al.needsUpdate = true;
      }
    }

    if (!readyOnce.current) {
      readyOnce.current = true;
      requestAnimationFrame(() => onReady());
    }
  });

  const setOuter = (n: PieceName) => (g: THREE.Group | null) => {
    outer.current[n] = g;
  };
  const setInner = (n: PieceName) => (g: THREE.Group | null) => {
    inner.current[n] = g;
  };
  const flat = -Math.PI / 2;

  return (
    <>
      {/* Reflections: a warm room — the pendant overhead, lamps and other tables' candles around, one dim window. */}
      <Environment resolution={256} frames={1}>
        <color attach="background" args={['#0a0605']} />
        <Lightformer form="rect" intensity={1.7} color="#ffd8ad" position={[-0.5, 3, 0.6]} rotation-x={Math.PI / 2} scale={[2.6, 2.6, 1]} />
        <Lightformer form="ring" intensity={2.4} color="#ffd3a0" position={[-0.3, 2.4, 0.3]} rotation-x={Math.PI / 2} scale={0.7} />
        <Lightformer form="circle" intensity={6} color="#ffad5e" position={[2.6, 0.55, -2.4]} scale={0.32} />
        <Lightformer form="circle" intensity={5} color="#ff9e4d" position={[-2.8, 0.5, -1.8]} scale={0.28} />
        <Lightformer form="circle" intensity={4} color="#ffc27a" position={[0.7, 0.7, 3]} scale={0.4} />
        <Lightformer form="circle" intensity={3} color="#ffb870" position={[-1.6, 0.9, 2.6]} scale={0.3} />
        <Lightformer form="rect" intensity={0.55} color="#6a442a" position={[0, 0.8, -3.2]} scale={[7, 1.6, 1]} />
        <Lightformer form="rect" intensity={0.4} color="#5a3c28" position={[0, 0.8, 3.4]} rotation-y={Math.PI} scale={[7, 1.6, 1]} />
        <Lightformer form="rect" intensity={0.3} color="#8794ad" position={[3.2, 1.2, 0.5]} rotation-y={-Math.PI / 2} scale={[1.4, 2.2, 1]} />
      </Environment>
      <hemisphereLight args={['#4d3524', '#070403', 0.2]} />
      {/* Key: a warm 3000 K pendant above the table, casting soft contact-hardening shadows. */}
      <spotLight
        key={lite ? 'key-lite' : 'key-full'}
        position={[-0.5, 1.75, 0.5]}
        angle={0.44}
        penumbra={1}
        intensity={5.2}
        color="#ffd3a2"
        distance={6}
        decay={2}
        castShadow={qa('sp') !== '0'}
        shadow-mapSize={lite ? [1024, 1024] : [2048, 2048]}
        shadow-bias={-0.0004}
        shadow-normalBias={0.003}
        shadow-camera-near={0.6}
        shadow-camera-far={3.6}
      />
      {/* Warm back light (a lamp behind the table) for rims on glass, steam and silver. */}
      <directionalLight position={[0.9, 0.75, -1.7]} intensity={0.55} color="#ffbf86" />

      <group ref={rig}>
      {/* Oiled walnut table, fading into the dark room */}
      <mesh geometry={geo.table} material={mat.wood} rotation-x={flat} position-y={-0.0012} receiveShadow />
      <mesh ref={pool} geometry={geo.pool} material={mat.poolMat} rotation-x={flat} scale={1.5} position-y={-0.0006} />
      <points geometry={atmos.d} material={atmos.dm} frustumCulled={false} />
      {/* Charger */}
      <group ref={setOuter('charger')}>
        <group ref={setInner('charger')}>
          <mesh geometry={geo.charger} material={mat.navy} castShadow receiveShadow />
          <mesh geometry={geo.rim} material={mat.brass} rotation-x={flat} position-y={0.0118} />
        </group>
      </group>

      {/* Plate with the dish and its steam */}
      <group ref={setOuter('plate')}>
        <group ref={setInner('plate')}>
          <mesh geometry={geo.plate} material={mat.porcelain} castShadow receiveShadow />
          <mesh geometry={geo.plateBand} material={mat.navyLine} rotation-x={flat} position-y={0.0233} />
          <group ref={dish} position-y={0.011}>
            <mesh geometry={geo.sauce} material={mat.sauce} scale={[1, 1, 0.78]} position-y={0.0009} />
            {dishParts.scallops.map((p, i) => (
              <group key={i} position={[p[0], 0.0018, p[2]]}>
                <mesh geometry={geo.scallop} material={mat.scallop} castShadow receiveShadow />
                <mesh geometry={geo.sear} material={mat.sear} position-y={0.01485} rotation-x={flat} />
              </group>
            ))}
            {dishParts.pearls.map((p, i) => (
              <mesh key={`c${i}`} geometry={geo.pearl} material={mat.caviar} position={p} />
            ))}
            <mesh geometry={geo.swoosh} material={mat.jus} position-y={0.0012} scale={[1, 0.32, 1]} />
            {dishParts.flowers.map((f, i) => (
              <group key={`f${i}`} position={f.p} rotation={[0, f.r, 0]}>
                {[0, 1, 2, 3, 4].map((k) => (
                  <mesh key={k} geometry={geo.petal} material={f.white ? mat.petalWhite : mat.violet} rotation-x={flat + 0.18} position={[Math.cos((k / 5) * Math.PI * 2) * 0.0034, 0.0004, Math.sin((k / 5) * Math.PI * 2) * 0.0034]} scale={[0.85, 1.25, 1]} />
                ))}
                <mesh geometry={geo.bud} material={mat.yolk} position-y={0.0009} />
              </group>
            ))}
            {dishParts.dots.map((p, i) => (
              <mesh key={i} geometry={geo.dot} material={mat.oil} position={[p[0], 0.0021, p[2]]} scale={[1, 0.32, 1]} />
            ))}
            {dishParts.leaves.map((l, i) => (
              <mesh key={i} geometry={geo.leaf} material={mat.leaf} position={l.p} rotation={l.r} scale={l.s} />
            ))}
            <points ref={steamPts} geometry={steam.g} material={steam.m} position-y={0.018} frustumCulled={false} />
          </group>
        </group>
      </group>

      {/* Napkin + fork */}
      <group ref={setOuter('napkin')}>
        <group ref={setInner('napkin')}>
          <RoundedBox args={[0.115, 0.012, 0.21]} radius={0.004} smoothness={3} material={mat.linen} castShadow receiveShadow />
        </group>
      </group>
      <group ref={setOuter('fork')}>
        <group ref={setInner('fork')}>
          <mesh geometry={geo.fork} material={mat.silver} rotation-x={flat} castShadow />
        </group>
      </group>
      <group ref={setOuter('knife')}>
        <group ref={setInner('knife')}>
          <mesh geometry={geo.knife} material={mat.silver} rotation-x={flat} castShadow />
        </group>
      </group>
      <group ref={setOuter('spoon')}>
        <group ref={setInner('spoon')}>
          <mesh geometry={geo.spoon} material={mat.silverDouble} rotation-x={flat} castShadow />
        </group>
      </group>

      {/* Glasses */}
      <group ref={setOuter('wine')}>
        <group ref={setInner('wine')}>
          <mesh geometry={geo.wine} material={mat.glass} />
          <mesh ref={wineLiquid} geometry={geo.wineIn} material={mat.wine} scale={[0.985, 1, 0.985]} visible={false} />
          <mesh ref={wineTop} geometry={geo.disk} material={mat.wineSurface} rotation-x={flat} visible={false} />
        </group>
      </group>
      <group ref={setOuter('water')}>
        <group ref={setInner('water')}>
          <mesh geometry={geo.tumbler} material={mat.glass} />
        </group>
      </group>

      {/* Candle */}
      <group ref={setOuter('candle')}>
        <group ref={setInner('candle')}>
          <mesh geometry={geo.holder} material={mat.brass} castShadow />
          <mesh geometry={geo.wax} material={mat.wax} position-y={0.0665 + 0.056} />
          <mesh geometry={geo.wick} material={mat.wick} position-y={0.0665 + 0.112 + 0.003} />
          <sprite ref={flameGlow} position-y={0.192}>
            <spriteMaterial map={tex.glow} color="#ffb067" transparent opacity={0.4} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
          </sprite>
          <sprite ref={flameCore} position-y={0.1905}>
            <spriteMaterial map={tex.flame} color={[6, 4.6, 2.8]} transparent blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
          </sprite>
          <pointLight
            ref={candleLight}
            position-y={0.2}
            color="#ff9c4c"
            intensity={0.7}
            distance={1.8}
            decay={2}
            castShadow={!lite && qa('cs') !== '0'}
            shadow-mapSize={[512, 512]}
            shadow-radius={3}
            shadow-bias={-0.004}
            shadow-normalBias={0.005}
            shadow-camera-near={0.01}
            shadow-camera-far={1.8}
          />
        </group>
      </group>

      {/* Menu card */}
      <group ref={setOuter('menu')}>
        <group ref={setInner('menu')}>
          <mesh material={[mat.paper, mat.paper, mat.paper, mat.paper, mat.menuFace, mat.paper]} castShadow>
            <boxGeometry args={[0.1, 0.15, 0.0022]} />
          </mesh>
        </group>
      </group>

      {/* Cloche */}
      <group ref={cloche}>
        <mesh geometry={geo.cloche} material={mat.silver} castShadow />
        <mesh geometry={geo.knobNeck} material={mat.silver} position-y={0.115} />
        <mesh geometry={geo.knob} material={mat.silver} position-y={0.126} scale={[1, 0.8, 1]} />
      </group>

      {/* Precision guides */}
      {guides.map((o, i) => (
        <primitive key={i} object={o} />
      ))}

      {/* Tea lights further down the table */}
      {VOTIVES.map((v, i) => (
        <group key={`v${i}`} position={v.p}>
          <mesh geometry={geo.tumbler} material={mat.votiveGlass} scale={[0.82, 0.68, 0.82]} />
          <group ref={(g) => { votiveRefs.current[i] = g; }} position-y={0.045}>
            <sprite position-y={0.006}>
              <spriteMaterial map={tex.flame} color={[6, 4.4, 2.6]} transparent blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} fog={false} />
            </sprite>
            <sprite>
              <spriteMaterial map={tex.glow} color="#ffa458" transparent opacity={0.45} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} fog={false} />
            </sprite>
          </group>
          <mesh geometry={geo.pool} material={mat.votivePool} rotation-x={flat} scale={0.9} position-y={0.0003} />
        </group>
      ))}

      <points geometry={atmos.b} material={atmos.bm} frustumCulled={false} />
      {lite && qa('ct') !== '0' && <ContactShadows position={[0, -0.0004, 0]} scale={1.4} far={0.5} blur={2.4} opacity={0.7} resolution={256} color="#0a0503" />}
      </group>
    </>
  );
}
