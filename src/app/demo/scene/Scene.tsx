'use client';
// "Aftenen bliver til" — a fine-dining place setting that assembles as you scroll through the four steps of a
// private-chef evening. One GSAP timeline (scrubbed by ScrollTrigger over the story section) animates Three.js
// objects directly (no React state in the loop). Text lives in the DOM (Story.tsx); this canvas is decorative.
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type RefObject } from 'react';
import * as THREE from 'three';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ContactShadows, Environment, Lightformer, MeshReflectorMaterial, PerformanceMonitor, RoundedBox } from '@react-three/drei';
import { EffectComposer, Bloom, DepthOfField, Vignette, ToneMapping } from '@react-three/postprocessing';
import { ToneMappingMode, type DepthOfFieldEffect } from 'postprocessing';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  latheGeo, chargerProfile, plateProfile, rimRing, wineGlassProfile, wineInner, innerRadiusAt, tumblerProfile,
  candleHolderProfile, clocheProfile, forkGeometry, knifeGeometry, spoonGeometry, leafGeometry, guideGeometries,
} from './geometry';
import { glowTexture, flameTexture, steamTexture, menuTexture, searTexture, poolTexture, bokehTexture } from './textures';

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

export type SceneProps = { sectionRef: RefObject<HTMLElement | null>; mobile: boolean; reduced: boolean; onReady: () => void };
type SettingProps = SceneProps & { focus: THREE.Vector3 };

export default function Scene(props: SceneProps) {
  const [dpr, setDpr] = useState(props.mobile ? 1.25 : 1.6);
  const [hq, setHq] = useState(!props.mobile);
  const [running, setRunning] = useState(true);
  const focus = useMemo(() => new THREE.Vector3(0.05, 0.22, -0.08), []);
  useEffect(() => {
    const el = props.sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver((e) => setRunning(e[e.length - 1].isIntersecting), { rootMargin: '10% 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, [props.sectionRef]);
  return (
    <Canvas
      dpr={dpr}
      frameloop={running ? 'always' : 'never'}
      camera={{ fov: 30, near: 0.01, far: 20, position: CAM.hero.p }}
      gl={{ antialias: false, powerPreference: 'high-performance', stencil: false }}
      onCreated={({ gl }) => {
        gl.localClippingEnabled = true;
        gl.toneMapping = THREE.NoToneMapping; // tone mapping happens in the post-processing chain
      }}
    >
      <PerformanceMonitor
        onDecline={() => {
          setDpr(1);
          setHq(false);
        }}
        onIncline={() => setDpr(props.mobile ? 1.5 : 1.75)}
      />
      <Setting {...props} focus={focus} />
      <Effects hq={hq} mobile={props.mobile} focus={focus} />
    </Canvas>
  );
}

// Cinematic finish: focus pulls (desktop), candle bloom, vignette, filmic tone mapping.
function Effects({ hq, mobile, focus }: { hq: boolean; mobile: boolean; focus: THREE.Vector3 }) {
  const dof = useRef<DepthOfFieldEffect>(null);
  useFrame(() => {
    if (dof.current && dof.current.target !== focus) dof.current.target = focus;
  });
  const fx = [
    hq ? <DepthOfField key="dof" ref={dof} focusDistance={1.4} focusRange={0.6} bokehScale={1.6} resolutionScale={0.5} /> : null,
    <Bloom key="bloom" mipmapBlur intensity={mobile ? 0.5 : 0.65} luminanceThreshold={2.4} luminanceSmoothing={0.15} radius={0.7} />,
    <Vignette key="vig" offset={0.24} darkness={0.7} />,
    <ToneMapping key="tm" mode={ToneMappingMode.ACES_FILMIC} />,
  ].filter(Boolean) as React.JSX.Element[];
  return <EffectComposer multisampling={mobile ? 0 : 4}>{fx}</EffectComposer>;
}

function backdropTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const g = c.getContext('2d') as CanvasRenderingContext2D;
  const lin = g.createLinearGradient(0, 0, 0, 512);
  lin.addColorStop(0, '#060c17');
  lin.addColorStop(0.45, '#0a1424');
  lin.addColorStop(1, '#0a1424');
  g.fillStyle = lin;
  g.fillRect(0, 0, 512, 512);
  const rad = g.createRadialGradient(330, 210, 10, 330, 210, 300);
  rad.addColorStop(0, 'rgba(70,105,160,0.22)');
  rad.addColorStop(1, 'rgba(70,105,160,0)');
  g.fillStyle = rad;
  g.fillRect(0, 0, 512, 512);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function Setting({ sectionRef, mobile, reduced, onReady, focus }: SettingProps) {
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
    const silver = new THREE.MeshStandardMaterial({ color: '#eef1f5', metalness: 1, roughness: 0.22, envMapIntensity: 2.2 });
    const porcelain = new THREE.MeshPhysicalMaterial({ color: '#efece6', roughness: 0.24, clearcoat: 0.45, clearcoatRoughness: 0.12, envMapIntensity: 0.7 });
    const navy = new THREE.MeshPhysicalMaterial({ color: '#1e3157', roughness: 0.28, metalness: 0.05, clearcoat: 1, clearcoatRoughness: 0.1 });
    const navyLine = new THREE.MeshStandardMaterial({ color: '#1B2B4A', roughness: 0.4 });
    const glass = mobile
      ? new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: 0.03, transparent: true, opacity: 0.2, clearcoat: 1, depthWrite: false })
      : new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: 0.02, transmission: 1, thickness: 0.004, ior: 1.5, clearcoat: 1, specularIntensity: 1, dispersion: 0.35, envMapIntensity: 1.4 });
    const wine = new THREE.MeshPhysicalMaterial({
      color: '#5a0c19', roughness: 0.08, clearcoat: 1, clippingPlanes: [clip],
      transmission: mobile ? 0 : 0.35, thickness: 0.05, attenuationColor: new THREE.Color('#4a0613'), attenuationDistance: 0.04,
    });
    const wineSurface = new THREE.MeshPhysicalMaterial({ color: '#3d0710', roughness: 0.03, clearcoat: 1, side: THREE.DoubleSide });
    const wax = new THREE.MeshPhysicalMaterial({ color: '#efe8dc', roughness: 0.48, sheen: 0.4, sheenColor: new THREE.Color('#fff3df'), envMapIntensity: 0.55 });
    const wick = new THREE.MeshStandardMaterial({ color: '#141414', roughness: 0.9 });
    const linen = new THREE.MeshStandardMaterial({ color: '#cfd8e4', roughness: 0.95, envMapIntensity: 0.45 });
    const paper = new THREE.MeshStandardMaterial({ color: '#e9e3d9', roughness: 0.9, envMapIntensity: 0.55 });
    const menuFace = new THREE.MeshStandardMaterial({ color: '#f2f0eb', roughness: 0.85, envMapIntensity: 0.55 });
    const scallop = new THREE.MeshPhysicalMaterial({ envMapIntensity: 0.6, color: '#f4e9d6', roughness: 0.3, clearcoat: 0.5, sheen: 0.4, sheenColor: new THREE.Color('#fff0e0') });
    const sear = new THREE.MeshPhysicalMaterial({ map: searTexture(), roughness: 0.62, clearcoat: 0.35, clearcoatRoughness: 0.4, envMapIntensity: 0.6 });
    const sauce = new THREE.MeshPhysicalMaterial({ color: '#e8d3a2', roughness: 0.1, clearcoat: 1, envMapIntensity: 0.6 });
    const oil = new THREE.MeshPhysicalMaterial({ color: '#3b6a20', roughness: 0.08, clearcoat: 1 });
    const leaf = new THREE.MeshStandardMaterial({ color: '#5c9a36', roughness: 0.55, side: THREE.DoubleSide });
    const cloth = new THREE.MeshStandardMaterial({ color: '#0a1324', roughness: 0.55, metalness: 0.2, envMapIntensity: 0.25 });
    const jus = new THREE.MeshPhysicalMaterial({ color: '#3d0f0b', roughness: 0.06, clearcoat: 1, clearcoatRoughness: 0.05 });
    const caviar = new THREE.MeshPhysicalMaterial({ color: '#0a0b0d', roughness: 0.12, clearcoat: 1, metalness: 0.2 });
    const violet = new THREE.MeshStandardMaterial({ color: '#8466cf', roughness: 0.5, side: THREE.DoubleSide });
    const petalWhite = new THREE.MeshStandardMaterial({ color: '#f3efe6', roughness: 0.5, side: THREE.DoubleSide });
    const yolk = new THREE.MeshStandardMaterial({ color: '#f2c94c', roughness: 0.6 });
    const poolMat = new THREE.MeshBasicMaterial({ map: poolTexture(), transparent: true, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
    const guideDash = new THREE.LineDashedMaterial({ color: '#6BA8CE', dashSize: 0.006, gapSize: 0.004, transparent: true, opacity: 0, depthWrite: false });
    const guideLine = new THREE.LineBasicMaterial({ color: '#6BA8CE', transparent: true, opacity: 0, depthWrite: false });
    return { silver, porcelain, navy, navyLine, glass, wine, wineSurface, wax, wick, linen, paper, menuFace, scallop, sear, sauce, oil, leaf, guideDash, guideLine, cloth, jus, caviar, violet, petalWhite, yolk, poolMat };
  }, [mobile, clip]);

  const guides = useMemo(() => {
    const c = new THREE.LineLoop(geo.circleGuide, mat.guideDash);
    c.computeLineDistances();
    const b = new THREE.Line(geo.baseGuide, mat.guideDash);
    b.computeLineDistances();
    const t = new THREE.LineSegments(geo.tickGuide, mat.guideLine);
    return [c, b, t];
  }, [geo, mat]);

  const tex = useMemo(() => ({ glow: glowTexture(), flame: flameTexture(), steam: steamTexture(), backdrop: backdropTexture() }), []);

  // Menu card face uses the site's fonts once they're loaded.
  useEffect(() => {
    let alive = true;
    menuTexture().then((t) => {
      if (!alive) return;
      mat.menuFace.map = t;
      mat.menuFace.needsUpdate = true;
    });
    return () => {
      alive = false;
    };
  }, [mat]);

  // Opaque backdrop (needed so glass transmission refracts the background, not black).
  useEffect(() => {
    scene.background = tex.backdrop;
    scene.fog = new THREE.Fog('#0a1424', 1.7, 4.4);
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
        void main(){ vec4 c = texture2D(uMap, gl_PointCoord); gl_FragColor = vec4(vec3(0.95,0.96,1.0), c.a * vA * uOpacity); }`,
      transparent: true,
      depthWrite: false,
    });
    return { g, m, seeds };
  }, [STEAM, tex]);

  // ----- far bokeh lights + candle-lit dust -----
  const atmos = useMemo(() => {
    const NB = mobile ? 14 : 22;
    const b = new THREE.BufferGeometry();
    const bp = new Float32Array(NB * 3);
    const bc = new Float32Array(NB * 3);
    const bs = new Float32Array(NB);
    const warmC = new THREE.Color('#ffb36b');
    const coolC = new THREE.Color('#8cc0e0');
    for (let i = 0; i < NB; i++) {
      bp.set([(Math.random() - 0.5) * 9, 0.05 + Math.random() * 0.8, -4.5 - Math.random() * 4], i * 3);
      const c = Math.random() < 0.62 ? warmC : coolC;
      bc.set([c.r, c.g, c.b], i * 3);
      bs[i] = 0.07 + Math.random() * 0.16;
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
        tl.to(O(n).position, { x: pose.p[0], y: pose.p[1], z: pose.p[2], duration: dur, ease }, at);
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
        if (!mobile) ctl.shift.x = 1.0;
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
    if (candleLight.current) candleLight.current.intensity = 0.5 * f * ig * wv;
    const cg = outer.current.candle;
    if (cg) {
      cg.getWorldPosition(candleWorld);
      candleWorld.y += 0.19;
      if (pool.current) {
        pool.current.position.x = candleWorld.x;
        pool.current.position.z = candleWorld.z;
      }
    }
    mat.poolMat.opacity = (mobile ? 0.3 : 0.18) * ig * f * wv;
    const px = state.gl.domElement.height / (2 * Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)));
    atmos.dm.uniforms.uTime.value = t;
    atmos.dm.uniforms.uPx.value = px;
    atmos.dm.uniforms.uCandle.value.copy(candleWorld);
    atmos.dm.uniforms.uAmp.value = reduced ? 0 : ig * 0.7;
    atmos.bm.uniforms.uTime.value = t;
    atmos.bm.uniforms.uPx.value = px;
    atmos.bm.uniforms.uAmp.value = 0.06 + 0.12 * ig;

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
          al.setX(i, Math.sin(life * Math.PI) * 0.16);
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
      <Environment resolution={256} frames={1}>
        <Lightformer form="rect" intensity={2.4} position={[0, 3, 0.3]} rotation-x={Math.PI / 2} scale={[7, 5, 1]} />
        <Lightformer form="rect" intensity={2.2} color="#b9d8ee" position={[-3, 1.2, -0.5]} rotation-y={Math.PI / 2} scale={[4, 1.6, 1]} />
        <Lightformer form="rect" intensity={1.8} position={[3, 1.2, 0.8]} rotation-y={-Math.PI / 2} scale={[4, 1.2, 1]} />
        <Lightformer form="circle" intensity={1.6} color="#ffc48a" position={[2.5, 0.8, -2]} scale={[1.2, 1.2, 1]} />
        <Lightformer form="rect" intensity={1.4} position={[0, 0.9, 3]} scale={[5, 0.8, 1]} />
        <Lightformer form="rect" intensity={0.6} position={[0, -2, 0]} rotation-x={-Math.PI / 2} scale={[6, 6, 1]} />
      </Environment>
      <ambientLight intensity={0.18} />
      <directionalLight position={[-0.8, 2.2, 1.2]} intensity={1.15} color="#e7efff" />
      <directionalLight position={[1.5, 0.6, -1.5]} intensity={0.9} color="#6BA8CE" />
      <directionalLight position={[-1.2, 0.5, -2]} intensity={0.55} color="#8cc0e0" />

      <group ref={rig}>
      {/* Navy linen tablecloth, fading into the dark */}
      {mobile ? (
        <mesh geometry={geo.table} material={mat.cloth} rotation-x={flat} position-y={-0.0012} />
      ) : (
        <mesh geometry={geo.table} rotation-x={flat} position-y={-0.0012}>
          <MeshReflectorMaterial
            resolution={1024}
            blur={[420, 140]}
            mixBlur={1}
            mixStrength={1.6}
            mixContrast={1}
            depthScale={1.1}
            minDepthThreshold={0.35}
            maxDepthThreshold={1.3}
            roughness={0.85}
            metalness={0.35}
            color="#0a1426"
            mirror={0.55}
            envMapIntensity={0.15}
          />
        </mesh>
      )}
      <mesh ref={pool} geometry={geo.pool} material={mat.poolMat} rotation-x={flat} scale={1.5} position-y={-0.0006} />
      <points geometry={atmos.d} material={atmos.dm} frustumCulled={false} />
      {/* Charger */}
      <group ref={setOuter('charger')}>
        <group ref={setInner('charger')}>
          <mesh geometry={geo.charger} material={mat.navy} />
          <mesh geometry={geo.rim} material={mat.silver} rotation-x={flat} position-y={0.0118} />
        </group>
      </group>

      {/* Plate with the dish and its steam */}
      <group ref={setOuter('plate')}>
        <group ref={setInner('plate')}>
          <mesh geometry={geo.plate} material={mat.porcelain} />
          <mesh geometry={geo.plateBand} material={mat.navyLine} rotation-x={flat} position-y={0.0233} />
          <group ref={dish} position-y={0.011}>
            <mesh geometry={geo.sauce} material={mat.sauce} scale={[1, 1, 0.78]} position-y={0.0009} />
            {dishParts.scallops.map((p, i) => (
              <group key={i} position={[p[0], 0.0018, p[2]]}>
                <mesh geometry={geo.scallop} material={mat.scallop} />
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
          <RoundedBox args={[0.115, 0.012, 0.21]} radius={0.004} smoothness={3} material={mat.linen} />
        </group>
      </group>
      <group ref={setOuter('fork')}>
        <group ref={setInner('fork')}>
          <mesh geometry={geo.fork} material={mat.silver} rotation-x={flat} />
        </group>
      </group>
      <group ref={setOuter('knife')}>
        <group ref={setInner('knife')}>
          <mesh geometry={geo.knife} material={mat.silver} rotation-x={flat} />
        </group>
      </group>
      <group ref={setOuter('spoon')}>
        <group ref={setInner('spoon')}>
          <mesh geometry={geo.spoon} material={mat.silver} rotation-x={flat} />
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
          <mesh geometry={geo.holder} material={mat.silver} />
          <mesh geometry={geo.wax} material={mat.wax} position-y={0.0665 + 0.056} />
          <mesh geometry={geo.wick} material={mat.wick} position-y={0.0665 + 0.112 + 0.003} />
          <sprite ref={flameGlow} position-y={0.192}>
            <spriteMaterial map={tex.glow} color="#ffb067" transparent opacity={0.4} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
          </sprite>
          <sprite ref={flameCore} position-y={0.1905}>
            <spriteMaterial map={tex.flame} color={[6, 4.6, 2.8]} transparent blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />
          </sprite>
          <pointLight ref={candleLight} position-y={0.2} color="#ffae63" intensity={0.55} distance={1.6} decay={2} />
        </group>
      </group>

      {/* Menu card */}
      <group ref={setOuter('menu')}>
        <group ref={setInner('menu')}>
          <mesh material={[mat.paper, mat.paper, mat.paper, mat.paper, mat.menuFace, mat.paper]}>
            <boxGeometry args={[0.1, 0.15, 0.0022]} />
          </mesh>
        </group>
      </group>

      {/* Cloche */}
      <group ref={cloche}>
        <mesh geometry={geo.cloche} material={mat.silver} />
        <mesh geometry={geo.knobNeck} material={mat.silver} position-y={0.115} />
        <mesh geometry={geo.knob} material={mat.silver} position-y={0.126} scale={[1, 0.8, 1]} />
      </group>

      {/* Precision guides */}
      {guides.map((o, i) => (
        <primitive key={i} object={o} />
      ))}

      <points geometry={atmos.b} material={atmos.bm} frustumCulled={false} />
      <ContactShadows position={[0, -0.0004, 0]} scale={1.4} far={0.5} blur={2.4} opacity={0.75} resolution={mobile ? 256 : 512} color="#02060d" />
      </group>
    </>
  );
}
