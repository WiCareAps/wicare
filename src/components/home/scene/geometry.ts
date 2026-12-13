// Procedural tableware for the demo scene (metres). No downloaded models: every piece is a lathe profile or an
// extruded 2D outline, so the scene has no asset licences and loads with the JS.
import * as THREE from 'three';
import { mergeGeometries, mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

type P = [number, number][];
const lathe = (pts: P, seg = 96) => new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), seg);

// Navy glazed charger, Ø32 cm. Well top at y = 0.006 (the plate sits there).
export const chargerProfile: P = [
  [0, 0.006], [0.128, 0.006], [0.142, 0.0095], [0.152, 0.0122], [0.159, 0.0124], [0.1605, 0.0112],
  [0.1595, 0.0085], [0.15, 0.0045], [0.135, 0.0012], [0.11, 0], [0, 0],
];

// White porcelain dinner plate, Ø27 cm. Well top at y = 0.011.
export const plateProfile: P = [
  [0, 0.011], [0.066, 0.011], [0.078, 0.0125], [0.092, 0.0165], [0.112, 0.0205], [0.128, 0.0232],
  [0.1348, 0.0236], [0.1356, 0.0222], [0.1335, 0.0205], [0.118, 0.0178], [0.094, 0.0108],
  [0.078, 0.0062], [0.068, 0.0045], [0.066, 0.0005], [0.06, 0], [0.057, 0.0038], [0, 0.0038],
];

// Thin silver ring that sits on the charger rim.
export const rimRing = () => new THREE.TorusGeometry(0.1585, 0.0012, 10, 160);

// Wine glass ~21 cm. Outer surface up the stem and bowl, then the inner bowl back down.
export const wineGlassProfile: P = [
  [0, 0], [0.036, 0], [0.0372, 0.0016], [0.031, 0.0042], [0.012, 0.0072], [0.0052, 0.012],
  [0.0042, 0.03], [0.0042, 0.088], [0.0065, 0.096], [0.02, 0.106], [0.036, 0.124], [0.0438, 0.148],
  [0.0428, 0.176], [0.0372, 0.203], [0.0362, 0.2075], [0.0352, 0.2072], [0.0356, 0.203],
  [0.0412, 0.176], [0.0422, 0.148], [0.0345, 0.126], [0.019, 0.109], [0, 0.1015],
];
// Inner volume of the bowl (for the wine). y from 0.1015 to 0.2.
export const wineInner: P = [
  [0, 0.1015], [0.019, 0.109], [0.0345, 0.126], [0.0418, 0.148], [0.0408, 0.176], [0.0352, 0.2], [0, 0.2],
];
export function innerRadiusAt(y: number) {
  const pts = wineInner.slice(0, -1);
  if (y <= pts[0][1]) return 0;
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1];
    const [x1, y1] = pts[i];
    if (y <= y1) return x0 + ((y - y0) / (y1 - y0)) * (x1 - x0);
  }
  return pts[pts.length - 1][0];
}

// Water tumbler ~10 cm.
export const tumblerProfile: P = [
  [0, 0], [0.031, 0], [0.0322, 0.0025], [0.0352, 0.096], [0.0342, 0.0975], [0.0332, 0.0955],
  [0.0302, 0.007], [0, 0.007],
];

// Silver candle holder ~7 cm.
export const candleHolderProfile: P = [
  [0, 0], [0.032, 0], [0.033, 0.003], [0.028, 0.0065], [0.012, 0.014], [0.0085, 0.022], [0.0075, 0.052],
  [0.011, 0.058], [0.02, 0.0625], [0.0215, 0.066], [0.0195, 0.0675], [0.0125, 0.0665], [0, 0.0665],
];

// Cloche (food dome) Ø24 cm, open at the bottom.
export const clocheProfile: P = [
  [0.0001, 0.112], [0.028, 0.109], [0.056, 0.099], [0.082, 0.082], [0.102, 0.06], [0.115, 0.036],
  [0.1205, 0.014], [0.1218, 0.0035], [0.1262, 0.0015], [0.1265, 0], [0.1195, 0], [0.1175, 0.012],
  [0.1125, 0.034], [0.1, 0.057], [0.08, 0.079], [0.055, 0.096], [0.028, 0.105], [0.0001, 0.108],
];

export const latheGeo = lathe;

// ---------- Cutlery (2D outlines, extruded, then bent like real flatware; y runs from handle end (0) to tip) ----------
const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
// Lift each vertex along the thickness axis (z before the mesh is laid flat) by f(y), then weld + smooth normals so
// the bevel reads as a rounded, polished edge instead of facets.
function finish(geo: THREE.BufferGeometry, f: (y: number) => number) {
  const p = geo.attributes.position as THREE.BufferAttribute;
  for (let i = 0; i < p.count; i++) p.setZ(i, p.getZ(i) + f(p.getY(i)));
  geo.deleteAttribute('uv');
  geo.deleteAttribute('normal');
  const m = mergeVertices(geo, 1e-6);
  m.computeVertexNormals();
  return m;
}
const bevel = { depth: 0.0022, bevelEnabled: true, bevelThickness: 0.0009, bevelSize: 0.0007, bevelSegments: 3, curveSegments: 18 };

function symmetricShape(right: P, tipBuilder?: (s: THREE.Shape) => void) {
  // right: half-width samples (x>0) from handle end to the start of the head; mirrored for the left edge.
  const s = new THREE.Shape();
  s.moveTo(0, -0.0015);
  s.quadraticCurveTo(right[0][0], -0.0015, right[0][0], right[0][1]);
  for (let i = 1; i < right.length; i++) {
    const [x, y] = right[i];
    const [px, py] = right[i - 1];
    s.quadraticCurveTo(px, (py + y) / 2, x, y);
  }
  if (tipBuilder) tipBuilder(s);
  for (let i = right.length - 1; i >= 1; i--) {
    const [x, y] = right[i - 1];
    const [nx, ny] = right[i];
    s.quadraticCurveTo(-nx, (ny + y) / 2, -x, y);
  }
  s.quadraticCurveTo(-right[0][0], -0.0015, 0, -0.0015);
  return s;
}

export function forkGeometry() {
  const right: P = [[0.0085, 0.004], [0.0105, 0.035], [0.0082, 0.075], [0.005, 0.104], [0.0042, 0.118], [0.008, 0.134], [0.0125, 0.15]];
  const tineTop = 0.2;
  const shape = symmetricShape(right, (s) => {
    // head: 4 tines between x = +0.0125 and -0.0125
    const w = 0.025;
    const n = 4;
    const gap = 0.0026;
    const tw = (w - gap * (n - 1)) / n;
    let x = 0.0125;
    s.lineTo(x, 0.158);
    for (let i = 0; i < n; i++) {
      s.lineTo(x - 0.0002, tineTop - 0.004);
      s.quadraticCurveTo(x - 0.0004, tineTop, x - tw / 2, tineTop);
      s.quadraticCurveTo(x - tw + 0.0004, tineTop, x - tw + 0.0002, tineTop - 0.004);
      x -= tw;
      if (i < n - 1) {
        s.lineTo(x, 0.164);
        s.quadraticCurveTo(x - gap / 2, 0.161, x - gap, 0.164);
        x -= gap;
      }
    }
    s.lineTo(-0.0125, 0.158);
  });
  // handle end rests on the cloth, the neck arches up, the tines curve back down
  return finish(new THREE.ExtrudeGeometry(shape, bevel), (y) => 0.0068 * smooth(0, 0.11, y) - 0.0052 * smooth(0.142, 0.2, y));
}

export function knifeGeometry() {
  // Asymmetric: straight spine on +x, curved cutting edge on -x (faces the plate when placed right of it).
  const s = new THREE.Shape();
  s.moveTo(0, -0.0015);
  s.quadraticCurveTo(0.0088, -0.0015, 0.0088, 0.006);
  s.quadraticCurveTo(0.0102, 0.06, 0.0078, 0.108);
  s.quadraticCurveTo(0.0052, 0.114, 0.0055, 0.12); // bolster
  s.lineTo(0.0062, 0.205);
  s.quadraticCurveTo(0.006, 0.217, 0.0005, 0.219); // tip
  s.quadraticCurveTo(-0.0092, 0.2, -0.0098, 0.16);
  s.quadraticCurveTo(-0.0098, 0.13, -0.0058, 0.121);
  s.quadraticCurveTo(-0.0052, 0.114, -0.0078, 0.108);
  s.quadraticCurveTo(-0.0102, 0.06, -0.0088, 0.006);
  s.quadraticCurveTo(-0.0088, -0.0015, 0, -0.0015);
  // blade flat on the table, handle gently raised
  return finish(new THREE.ExtrudeGeometry(s, bevel), (y) => 0.0036 * smooth(0, 0.07, y) * (1 - smooth(0.1, 0.17, y)));
}

export function spoonGeometry() {
  // Handle (extruded + arched) joined to a real concave bowl (a thin half-ellipsoid). Render with a DoubleSide material.
  const right: P = [[0.0085, 0.004], [0.0105, 0.035], [0.0082, 0.075], [0.005, 0.106], [0.0042, 0.122]];
  const shape = symmetricShape(right, (s) => {
    s.quadraticCurveTo(0.0068, 0.13, 0.006, 0.137);
    s.quadraticCurveTo(0, 0.141, -0.006, 0.137);
    s.quadraticCurveTo(-0.0068, 0.13, -0.0042, 0.122);
  });
  const handle = finish(new THREE.ExtrudeGeometry(shape, bevel), (y) => 0.0062 * smooth(0, 0.11, y));
  const bowl = new THREE.SphereGeometry(1, 48, 14, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2);
  bowl.rotateX(Math.PI / 2);
  bowl.scale(0.0205, 0.036, 0.0074);
  bowl.translate(0, 0.168, 0.0088);
  bowl.deleteAttribute('uv');
  return mergeGeometries([handle, bowl]) as THREE.BufferGeometry;
}

// ---------- Small leaf for the micro-herbs ----------
export function leafGeometry() {
  const s = new THREE.Shape();
  s.moveTo(0, 0);
  s.quadraticCurveTo(0.0042, 0.004, 0, 0.0095);
  s.quadraticCurveTo(-0.0042, 0.004, 0, 0);
  return new THREE.ShapeGeometry(s, 8);
}

// ---------- Precision guides (drawn in during chapter 02) ----------
export function guideGeometries() {
  const circle: THREE.Vector3[] = [];
  for (let i = 0; i <= 160; i++) {
    const a = (i / 160) * Math.PI * 2;
    circle.push(new THREE.Vector3(Math.cos(a) * 0.182, 0.0008, Math.sin(a) * 0.182));
  }
  const circleGeo = new THREE.BufferGeometry().setFromPoints(circle);
  const baseZ = 0.1025;
  const base = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-0.31, 0.0008, baseZ), new THREE.Vector3(0.31, 0.0008, baseZ)]);
  const ticks: THREE.Vector3[] = [];
  [-0.245, 0.2, 0.236, 0].forEach((x) => {
    ticks.push(new THREE.Vector3(x, 0.0008, baseZ - 0.012), new THREE.Vector3(x, 0.0008, baseZ + 0.012));
  });
  // centre cross on the plate
  ticks.push(new THREE.Vector3(-0.012, 0.0008, 0), new THREE.Vector3(0.012, 0.0008, 0));
  ticks.push(new THREE.Vector3(0, 0.0008, -0.012), new THREE.Vector3(0, 0.0008, 0.012));
  const tickGeo = new THREE.BufferGeometry().setFromPoints(ticks);
  return { circleGeo, base, tickGeo };
}
