/**
 * FilamentTest.tr — 3D STL Bölücü & Geometri Motoru (Zero-Dependency ES Module)
 * - Binary & ASCII STL okuyucu / yazıcı
 * - Düzlem (X/Y/Z + serbest açılı) üçgen kesimi + watertight 2D kesit kapatma (Ear-Clipping + delik köprüleme)
 * - 2D kesit düzlemine gömülü silindirik/kare geçme pimi yuvaları (recessed dowel sockets) + basılabilir pim STL'i
 * - Yazıcı tablasına göre otomatik ızgara bölme (180/220/256/325/400 mm)
 * - Tam hacim (cm³) ve filament ağırlık hesabı + sıfır bağımlılıklı ZIP paketleyici
 */

const EPS = 1e-5;

// --- Vektör Yardımcıları ---
export function vSub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
export function vAdd(a, b) { return [a[0] + b[0], a[1] + b[1], a[2] + b[2]]; }
export function vScale(a, s) { return [a[0] * s, a[1] * s, a[2] * s]; }
export function vDot(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
export function vCross(a, b) {
  return [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0],
  ];
}
export function vLen(a) { return Math.hypot(a[0], a[1], a[2]); }
export function vNorm(a) {
  const l = vLen(a);
  return l > 1e-12 ? [a[0] / l, a[1] / l, a[2] / l] : [0, 0, 1];
}

// --- Sınır Kutusu & Hacim ---
export function computeBBox(tris) {
  if (!tris || tris.length < 9) {
    return { min: [0, 0, 0], max: [0, 0, 0], size: [0, 0, 0], center: [0, 0, 0] };
  }
  let minX = Infinity, minY = Infinity, minZ = Infinity;
  let maxX = -Infinity, maxY = -Infinity, maxZ = -Infinity;
  for (let i = 0; i < tris.length; i += 3) {
    const x = tris[i], y = tris[i + 1], z = tris[i + 2];
    if (x < minX) minX = x; if (x > maxX) maxX = x;
    if (y < minY) minY = y; if (y > maxY) maxY = y;
    if (z < minZ) minZ = z; if (z > maxZ) maxZ = z;
  }
  return {
    min: [minX, minY, minZ],
    max: [maxX, maxY, maxZ],
    size: [maxX - minX, maxY - minY, maxZ - minZ],
    center: [(minX + maxX) * 0.5, (minY + maxY) * 0.5, (minZ + maxZ) * 0.5],
  };
}

export function computeVolumeCm3(tris) {
  let vol6 = 0;
  for (let i = 0; i < tris.length; i += 9) {
    const x0 = tris[i], y0 = tris[i + 1], z0 = tris[i + 2];
    const x1 = tris[i + 3], y1 = tris[i + 4], z1 = tris[i + 5];
    const x2 = tris[i + 6], y2 = tris[i + 7], z2 = tris[i + 8];
    const cx = y1 * z2 - z1 * y2;
    const cy = z1 * x2 - x1 * z2;
    const cz = x1 * y2 - y1 * x2;
    vol6 += x0 * cx + y0 * cy + z0 * cz;
  }
  return Math.abs(vol6) / 6000.0; // mm³ -> cm³
}

export function centerAndDropToBed(tris) {
  const bb = computeBBox(tris);
  const out = new Float32Array(tris.length);
  const dx = -bb.center[0];
  const dy = -bb.center[1];
  const dz = -bb.min[2];
  for (let i = 0; i < tris.length; i += 3) {
    out[i] = tris[i] + dx;
    out[i + 1] = tris[i + 1] + dy;
    out[i + 2] = tris[i + 2] + dz;
  }
  return out;
}

// --- STL Okuyucu (Binary & ASCII) ---
export function parseSTL(arrayBuffer) {
  const dv = new DataView(arrayBuffer);
  if (arrayBuffer.byteLength >= 84) {
    const triCount = dv.getUint32(80, true);
    if (84 + triCount * 50 === arrayBuffer.byteLength && triCount > 0) {
      const tris = new Float32Array(triCount * 9);
      let off = 84;
      let idx = 0;
      for (let t = 0; t < triCount; t++) {
        off += 12; // normal atla
        for (let v = 0; v < 9; v++) {
          tris[idx++] = dv.getFloat32(off, true);
          off += 4;
        }
        off += 2; // attribute byte count
      }
      return { triangles: tris, count: triCount, format: "binary" };
    }
  }
  // ASCII STL fallback
  const text = new TextDecoder("utf-8").decode(arrayBuffer);
  const re = /vertex\s+([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s+([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s+([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)/g;
  const coords = [];
  let m;
  while ((m = re.exec(text)) !== null) {
    coords.push(parseFloat(m[1]), parseFloat(m[2]), parseFloat(m[3]));
  }
  const triCount = Math.floor(coords.length / 9);
  const tris = new Float32Array(coords.slice(0, triCount * 9));
  return { triangles: tris, count: triCount, format: "ascii" };
}

// --- Binary STL Yazıcı ---
export function writeBinarySTL(tris, label = "FilamentTest.tr STL Bolucu") {
  const count = Math.floor(tris.length / 9);
  const buf = new ArrayBuffer(84 + count * 50);
  const u8 = new Uint8Array(buf);
  const dv = new DataView(buf);
  const enc = new TextEncoder().encode(label.slice(0, 79));
  u8.set(enc, 0);
  dv.setUint32(80, count, true);
  let off = 84;
  for (let i = 0; i < count * 9; i += 9) {
    const a = [tris[i], tris[i + 1], tris[i + 2]];
    const b = [tris[i + 3], tris[i + 4], tris[i + 5]];
    const c = [tris[i + 6], tris[i + 7], tris[i + 8]];
    const n = vNorm(vCross(vSub(b, a), vSub(c, a)));
    dv.setFloat32(off, n[0], true);
    dv.setFloat32(off + 4, n[1], true);
    dv.setFloat32(off + 8, n[2], true);
    dv.setFloat32(off + 12, a[0], true);
    dv.setFloat32(off + 16, a[1], true);
    dv.setFloat32(off + 20, a[2], true);
    dv.setFloat32(off + 24, b[0], true);
    dv.setFloat32(off + 28, b[1], true);
    dv.setFloat32(off + 32, b[2], true);
    dv.setFloat32(off + 36, c[0], true);
    dv.setFloat32(off + 40, c[1], true);
    dv.setFloat32(off + 44, c[2], true);
    dv.setUint16(off + 48, 0, true);
    off += 50;
  }
  return u8;
}

// --- Basit Kutu / Silindir Oluşturucular (Demo & Pim Üretimi için) ---
function pushTri(arr, a, b, c) {
  arr.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]);
}

function pushBox(arr, x0, y0, z0, x1, y1, z1) {
  const v = [
    [x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0],
    [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1],
  ];
  const faces = [
    [0, 2, 1], [0, 3, 2], // -Z
    [4, 5, 6], [4, 6, 7], // +Z
    [0, 1, 5], [0, 5, 4], // -Y
    [2, 3, 7], [2, 7, 6], // +Y
    [0, 4, 7], [0, 7, 3], // -X
    [1, 2, 6], [1, 6, 5], // +X
  ];
  for (const [i, j, k] of faces) pushTri(arr, v[i], v[j], v[k]);
}

/** 320×96×72 mm ölçekli, 256mm tablaya sığmayan örnek 3D köprü/konsol modeli (watertight). */
export function makeDemoModel() {
  const arr = [];
  // Ana uzun gövde (320×80×42 mm)
  pushBox(arr, -160, -40, 0, 160, 40, 42);
  // Üst orta kule (120×64×30 mm, z: 42..72)
  pushBox(arr, -60, -32, 42, 60, 32, 72);
  // Sol & sağ kanat flanşları
  pushBox(arr, -160, -48, 0, -110, 48, 22);
  pushBox(arr, 110, -48, 0, 160, 48, 22);
  return centerAndDropToBed(new Float32Array(arr));
}

// --- 2D Düzlem Tabanı & Kontur İşleme ---
function makePlaneBasis(normal) {
  const n = vNorm(normal);
  const ref = Math.abs(n[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0];
  const u = vNorm(vCross(ref, n));
  const v = vNorm(vCross(n, u));
  return { n, u, v };
}

function project2D(p, origin, u, v) {
  const d = vSub(p, origin);
  return [vDot(d, u), vDot(d, v)];
}

function unproject3D(pt2, origin, u, v, n, offsetAlongN = 0) {
  return [
    origin[0] + u[0] * pt2[0] + v[0] * pt2[1] + n[0] * offsetAlongN,
    origin[1] + u[1] * pt2[0] + v[1] * pt2[1] + n[1] * offsetAlongN,
    origin[2] + u[2] * pt2[0] + v[2] * pt2[1] + n[2] * offsetAlongN,
  ];
}

function polyArea2D(loop) {
  let a = 0;
  for (let i = 0, n = loop.length; i < n; i++) {
    const p = loop[i], q = loop[(i + 1) % n];
    a += p[0] * q[1] - q[0] * p[1];
  }
  return a * 0.5;
}

function pointInPoly2D(pt, poly) {
  let inside = false;
  const x = pt[0], y = pt[1];
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0], yi = poly[i][1];
    const xj = poly[j][0], yj = poly[j][1];
    const intersect = (yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi + 1e-18) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

function distPointToSeg2D(pt, a, b) {
  const dx = b[0] - a[0], dy = b[1] - a[1];
  const l2 = dx * dx + dy * dy;
  if (l2 < 1e-12) return Math.hypot(pt[0] - a[0], pt[1] - a[1]);
  let t = ((pt[0] - a[0]) * dx + (pt[1] - a[1]) * dy) / l2;
  t = Math.max(0, Math.min(1, t));
  return Math.hypot(pt[0] - (a[0] + t * dx), pt[1] - (a[1] + t * dy));
}

function minDistToLoops(pt, loops) {
  let best = Infinity;
  for (const loop of loops) {
    for (let i = 0; i < loop.length; i++) {
      const d = distPointToSeg2D(pt, loop[i], loop[(i + 1) % loop.length]);
      if (d < best) best = d;
    }
  }
  return best;
}

function chainSegmentsToLoops(segments) {
  // segments: Array<[ [x0,y0], [x1,y1] ]>
  const snapKey = (p) => `${Math.round(p[0] * 1000)},${Math.round(p[1] * 1000)}`;
  const adj = new Map();
  const validSegs = [];
  for (const s of segments) {
    if (Math.hypot(s[1][0] - s[0][0], s[1][1] - s[0][1]) < 1e-4) continue;
    const idx = validSegs.length;
    validSegs.push(s);
    const k = snapKey(s[0]);
    if (!adj.has(k)) adj.set(k, []);
    adj.get(k).push(idx);
  }
  const used = new Uint8Array(validSegs.length);
  const loops = [];

  for (let i = 0; i < validSegs.length; i++) {
    if (used[i]) continue;
    used[i] = 1;
    const loop = [validSegs[i][0], validSegs[i][1]];
    const startKey = snapKey(loop[0]);
    let cur = loop[1];
    let guard = 0;
    while (guard++ < validSegs.length + 2) {
      const k = snapKey(cur);
      if (k === startKey && loop.length >= 3) {
        loop.pop(); // son nokta başlangıçla aynı
        break;
      }
      const cands = adj.get(k);
      let nextIdx = -1;
      if (cands) {
        for (const ci of cands) {
          if (!used[ci]) { nextIdx = ci; break; }
        }
      }
      if (nextIdx === -1) {
        // Yakın komşu tolerans araması (0.05 mm)
        let bestD = 0.05;
        for (let j = 0; j < validSegs.length; j++) {
          if (used[j]) continue;
          const d = Math.hypot(validSegs[j][0][0] - cur[0], validSegs[j][0][1] - cur[1]);
          if (d < bestD) { bestD = d; nextIdx = j; }
        }
      }
      if (nextIdx === -1) break;
      used[nextIdx] = 1;
      cur = validSegs[nextIdx][1];
      loop.push(cur);
    }
    if (loop.length >= 3 && Math.abs(polyArea2D(loop)) > 1e-3) {
      loops.push(simplifyCollinear2D(loop));
    }
  }
  return loops;
}

function simplifyCollinear2D(loop) {
  const out = [];
  const n = loop.length;
  for (let i = 0; i < n; i++) {
    const prev = loop[(i - 1 + n) % n];
    const curr = loop[i];
    const next = loop[(i + 1) % n];
    const cross = (curr[0] - prev[0]) * (next[1] - curr[1]) - (curr[1] - prev[1]) * (next[0] - curr[0]);
    const len = Math.hypot(next[0] - prev[0], next[1] - prev[1]);
    if (len > 1e-6 && Math.abs(cross) / len > 1e-4) {
      out.push(curr);
    }
  }
  return out.length >= 3 ? out : loop;
}

// --- Delik Köprüleme + Ear-Clipping 2D Üçgenleme ---
function segsIntersectStrict(a, b, c, d) {
  const ccw = (p1, p2, p3) => (p2[0] - p1[0]) * (p3[1] - p1[1]) - (p2[1] - p1[1]) * (p3[0] - p1[0]);
  const d1 = ccw(a, b, c), d2 = ccw(a, b, d);
  const d3 = ccw(c, d, a), d4 = ccw(c, d, b);
  return ((d1 > 1e-9 && d2 < -1e-9) || (d1 < -1e-9 && d2 > 1e-9)) &&
         ((d3 > 1e-9 && d4 < -1e-9) || (d3 < -1e-9 && d4 > 1e-9));
}

function mergeHoleIntoOuter(outer, hole) {
  // Hole'un en sağdaki (max X) noktasını bul ve dış çokgenin görünür tepe noktasına köprü kur
  let hIdx = 0;
  for (let i = 1; i < hole.length; i++) {
    if (hole[i][0] > hole[hIdx][0]) hIdx = i;
  }
  const hp = hole[hIdx];
  let bestIdx = 0;
  let bestDist = Infinity;
  for (let i = 0; i < outer.length; i++) {
    const op = outer[i];
    const d = Math.hypot(op[0] - hp[0], op[1] - hp[1]);
    if (d < bestDist) {
      // Köprü kenarı başka hiçbir kenarı kesmemeli
      let blocked = false;
      for (let e = 0; e < outer.length; e++) {
        const e2 = (e + 1) % outer.length;
        if (e === i || e2 === i) continue;
        if (segsIntersectStrict(hp, op, outer[e], outer[e2])) { blocked = true; break; }
      }
      if (!blocked) {
        for (let e = 0; e < hole.length; e++) {
          const e2 = (e + 1) % hole.length;
          if (e === hIdx || e2 === hIdx) continue;
          if (segsIntersectStrict(hp, op, hole[e], hole[e2])) { blocked = true; break; }
        }
      }
      if (!blocked) {
        bestDist = d;
        bestIdx = i;
      }
    }
  }
  // Köprüyü birleştir: outer[0..bestIdx] -> hole[hIdx..hIdx] -> outer[bestIdx..end]
  const merged = [];
  for (let i = 0; i <= bestIdx; i++) merged.push(outer[i]);
  for (let i = 0; i < hole.length; i++) merged.push(hole[(hIdx + i) % hole.length]);
  merged.push(hole[hIdx]);
  for (let i = bestIdx; i < outer.length; i++) merged.push(outer[i]);
  return merged;
}

function earClip2D(polyInput) {
  // polyInput: CCW oriented Array<[x, y]>
  const pts = polyInput.slice();
  if (polyArea2D(pts) < 0) pts.reverse();
  const idx = pts.map((_, i) => i);
  const tris = [];
  const cross2 = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
  const ptInTri = (p, a, b, c) => {
    const c1 = cross2(a, b, p), c2 = cross2(b, c, p), c3 = cross2(c, a, p);
    return c1 >= -1e-9 && c2 >= -1e-9 && c3 >= -1e-9;
  };

  let guard = 0;
  const maxGuard = idx.length * idx.length + 100;
  while (idx.length > 3 && guard++ < maxGuard) {
    let earFound = false;
    const m = idx.length;
    for (let i = 0; i < m; i++) {
      const i0 = idx[(i - 1 + m) % m];
      const i1 = idx[i];
      const i2 = idx[(i + 1) % m];
      const a = pts[i0], b = pts[i1], c = pts[i2];
      if (cross2(a, b, c) <= 1e-10) continue;
      let containsAny = false;
      for (let j = 0; j < m; j++) {
        const ij = idx[j];
        if (ij === i0 || ij === i1 || ij === i2) continue;
        const p = pts[ij];
        if ((p[0] === a[0] && p[1] === a[1]) || (p[0] === b[0] && p[1] === b[1]) || (p[0] === c[0] && p[1] === c[1])) continue;
        if (ptInTri(p, a, b, c)) { containsAny = true; break; }
      }
      if (!containsAny) {
        tris.push([a, b, c]);
        idx.splice(i, 1);
        earFound = true;
        break;
      }
    }
    if (!earFound) {
      // Dejenere durum fallback: en küçük pozitif kulağı kes
      let bestI = 0;
      for (let i = 0; i < idx.length; i++) {
        const a = pts[idx[(i - 1 + idx.length) % idx.length]];
        const b = pts[idx[i]];
        const c = pts[idx[(i + 1) % idx.length]];
        if (cross2(a, b, c) > 0) { bestI = i; break; }
      }
      const m2 = idx.length;
      tris.push([pts[idx[(bestI - 1 + m2) % m2]], pts[idx[bestI]], pts[idx[(bestI + 1) % m2]]]);
      idx.splice(bestI, 1);
    }
  }
  if (idx.length === 3) {
    tris.push([pts[idx[0]], pts[idx[1]], pts[idx[2]]]);
  }
  return tris;
}

// --- Geçme Pimi (Dowel) Konturu & Yuvası ---
function makePinContour2D(cx, cy, radius, shape = "circle", segments = 16) {
  const pts = [];
  if (shape === "square") {
    const r = radius;
    // CW (delik yönü)
    pts.push([cx - r, cy - r], [cx - r, cy + r], [cx + r, cy + r], [cx + r, cy - r]);
  } else {
    // CW (delik yönü)
    for (let i = 0; i < segments; i++) {
      const a = -(i / segments) * Math.PI * 2;
      pts.push([cx + Math.cos(a) * radius, cy + Math.sin(a) * radius]);
    }
  }
  return pts;
}

function findPinCentersInPolygon(outer, holes, count, minClearance) {
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  for (const p of outer) {
    if (p[0] < minX) minX = p[0]; if (p[0] > maxX) maxX = p[0];
    if (p[1] < minY) minY = p[1]; if (p[1] > maxY) maxY = p[1];
  }
  const allLoops = [outer, ...holes];
  const candidates = [];
  const steps = 16;
  for (let gx = 1; gx < steps; gx++) {
    for (let gy = 1; gy < steps; gy++) {
      const px = minX + ((maxX - minX) * gx) / steps;
      const py = minY + ((maxY - minY) * gy) / steps;
      const pt = [px, py];
      if (!pointInPoly2D(pt, outer)) continue;
      let inHole = false;
      for (const h of holes) {
        if (pointInPoly2D(pt, h)) { inHole = true; break; }
      }
      if (inHole) continue;
      const clr = minDistToLoops(pt, allLoops);
      if (clr >= minClearance) {
        candidates.push({ pt, clr });
      }
    }
  }
  if (!candidates.length) return [];
  // En geniş alana sahip ilk noktayı seç, sonrakileri maksimum mesafeli yay (farthest-point sampling)
  candidates.sort((a, b) => b.clr - a.clr);
  const chosen = [candidates[0].pt];
  const minSpacing = Math.max(minClearance * 2.8, 12.0);
  while (chosen.length < count) {
    let bestCand = null;
    let bestScore = -1;
    for (const c of candidates) {
      let minD = Infinity;
      for (const ch of chosen) {
        const d = Math.hypot(c.pt[0] - ch[0], c.pt[1] - ch[1]);
        if (d < minD) minD = d;
      }
      if (minD >= minSpacing && minD > bestScore) {
        bestScore = minD;
        bestCand = c.pt;
      }
    }
    if (!bestCand) break;
    chosen.push(bestCand);
  }
  return chosen;
}

/** Kesit düzlemine gömülü su geçirmez pim yuvası duvarı + tabanı ekler. */
function emitRecessedSocket(targetArr, holeLoopCW, origin, u, v, n, depthAlongN, flipWinding) {
  // holeLoopCW: CW 2D noktaları. depthAlongN > 0 ise +n içine, < 0 ise -n içine oyuk gider.
  const k = holeLoopCW.length;
  const topPts = holeLoopCW.map((p) => unproject3D(p, origin, u, v, n, 0));
  const botPts = holeLoopCW.map((p) => unproject3D(p, origin, u, v, n, depthAlongN));
  for (let i = 0; i < k; i++) {
    const j = (i + 1) % k;
    if (flipWinding) {
      pushTri(targetArr, topPts[i], botPts[i], botPts[j]);
      pushTri(targetArr, topPts[i], botPts[j], topPts[j]);
    } else {
      pushTri(targetArr, topPts[i], botPts[j], botPts[i]);
      pushTri(targetArr, topPts[i], topPts[j], botPts[j]);
    }
  }
  // Taban diski (merkez fanı)
  let cx = 0, cy = 0;
  for (const p of holeLoopCW) { cx += p[0]; cy += p[1]; }
  const center3 = unproject3D([cx / k, cy / k], origin, u, v, n, depthAlongN);
  for (let i = 0; i < k; i++) {
    const j = (i + 1) % k;
    if (flipWinding) {
      pushTri(targetArr, center3, botPts[j], botPts[i]);
    } else {
      pushTri(targetArr, center3, botPts[i], botPts[j]);
    }
  }
}

/** Basılabilir hizalama pimleri STL'i üretir (Z=0 tablasına yan yana dizilmiş). */
export function buildPrintablePinsSTL(pinsMeta) {
  if (!pinsMeta || !pinsMeta.length) return null;
  const arr = [];
  const spacing = 16;
  const cols = Math.ceil(Math.sqrt(pinsMeta.length));
  pinsMeta.forEach((pm, idx) => {
    const gx = (idx % cols) * spacing;
    const gy = Math.floor(idx / cols) * spacing;
    const r = pm.radius;
    const h = pm.height;
    const segs = pm.shape === "square" ? 4 : 20;
    const chamfer = Math.min(0.6, r * 0.25);
    const ring = (z, rad) => {
      const pts = [];
      for (let i = 0; i < segs; i++) {
        const ang = (i / segs) * Math.PI * 2 + (pm.shape === "square" ? Math.PI / 4 : 0);
        const rr = pm.shape === "square" ? rad * Math.SQRT2 : rad;
        pts.push([gx + Math.cos(ang) * rr, gy + Math.sin(ang) * rr, z]);
      }
      return pts;
    };
    const r0 = ring(0, r - chamfer);
    const r1 = ring(chamfer, r);
    const r2 = ring(h - chamfer, r);
    const r3 = ring(h, r - chamfer);
    const connect = (a, b) => {
      for (let i = 0; i < segs; i++) {
        const j = (i + 1) % segs;
        pushTri(arr, a[i], a[j], b[j]);
        pushTri(arr, a[i], b[j], b[i]);
      }
    };
    connect(r0, r1);
    connect(r1, r2);
    connect(r2, r3);
    // Alt & üst kapak
    const cBot = [gx, gy, 0];
    const cTop = [gx, gy, h];
    for (let i = 0; i < segs; i++) {
      const j = (i + 1) % segs;
      pushTri(arr, cBot, r0[j], r0[i]);
      pushTri(arr, cTop, r3[i], r3[j]);
    }
  });
  return centerAndDropToBed(new Float32Array(arr));
}

// --- Ana Düzlem Kesim Fonksiyonu ---
export function clipMeshByPlane(tris, planeOrigin, planeNormal, connectorOpts = null) {
  const { n, u, v } = makePlaneBasis(planeNormal);
  const posArr = [];
  const negArr = [];
  const cutSegs2D = [];

  const signedDist = (p) => vDot(vSub(p, planeOrigin), n);
  const lerpPt = (a, b, da, db) => {
    const t = da / (da - db);
    return [
      a[0] + (b[0] - a[0]) * t,
      a[1] + (b[1] - a[1]) * t,
      a[2] + (b[2] - a[2]) * t,
    ];
  };

  for (let i = 0; i < tris.length; i += 9) {
    const v0 = [tris[i], tris[i + 1], tris[i + 2]];
    const v1 = [tris[i + 3], tris[i + 4], tris[i + 5]];
    const v2 = [tris[i + 6], tris[i + 7], tris[i + 8]];
    const d0 = signedDist(v0);
    const d1 = signedDist(v1);
    const d2 = signedDist(v2);

    const p0 = d0 >= -EPS;
    const p1 = d1 >= -EPS;
    const p2 = d2 >= -EPS;

    if (p0 && p1 && p2) {
      pushTri(posArr, v0, v1, v2);
      continue;
    }
    if (!p0 && !p1 && !p2) {
      pushTri(negArr, v0, v1, v2);
      continue;
    }

    // Kesişen üçgeni 1 izole tepe + 2 aynı taraf tepe olarak döndür
    let pts = [v0, v1, v2];
    let ds = [d0, d1, d2];
    let ps = [p0, p1, p2];
    const posCount = (p0 ? 1 : 0) + (p1 ? 1 : 0) + (p2 ? 1 : 0);

    // İzole tepeyi index 0'a al (winding sırasını koruyarak cyclic shift)
    if (posCount === 1) {
      while (!ps[0]) {
        pts.push(pts.shift()); ds.push(ds.shift()); ps.push(ps.shift());
      }
      // pts[0] pozitif, pts[1] & pts[2] negatif
      const i01 = lerpPt(pts[0], pts[1], ds[0], ds[1]);
      const i02 = lerpPt(pts[0], pts[2], ds[0], ds[2]);
      pushTri(posArr, pts[0], i01, i02);
      pushTri(negArr, i01, pts[1], pts[2]);
      pushTri(negArr, i01, pts[2], i02);
      // Negatif kesit yüzü (+n yönüne bakan) için kenar yönü: i02 -> i01
      cutSegs2D.push([project2D(i02, planeOrigin, u, v), project2D(i01, planeOrigin, u, v)]);
    } else {
      // posCount === 2 -> negatif olan izole tepeyi index 0'a al
      while (ps[0]) {
        pts.push(pts.shift()); ds.push(ds.shift()); ps.push(ps.shift());
      }
      // pts[0] negatif, pts[1] & pts[2] pozitif
      const i01 = lerpPt(pts[0], pts[1], ds[0], ds[1]);
      const i02 = lerpPt(pts[0], pts[2], ds[0], ds[2]);
      pushTri(negArr, pts[0], i01, i02);
      pushTri(posArr, i01, pts[1], pts[2]);
      pushTri(posArr, i01, pts[2], i02);
      // Negatif kesit yüzü (+n yönüne bakan) için kenar yönü: i01 -> i02
      cutSegs2D.push([project2D(i01, planeOrigin, u, v), project2D(i02, planeOrigin, u, v)]);
    }
  }

  if (posArr.length === 0 || negArr.length === 0) {
    return {
      didSplit: false,
      pos: posArr.length ? new Float32Array(posArr) : new Float32Array(0),
      neg: negArr.length ? new Float32Array(negArr) : new Float32Array(0),
      pins: [],
    };
  }

  // Kesit düzlemini su geçirmez (watertight) kapat + isteğe bağlı geçme pimi yuvaları
  const loops = chainSegmentsToLoops(cutSegs2D);
  const outers = [];
  const holes = [];
  for (const lp of loops) {
    if (polyArea2D(lp) > 0) outers.push(lp);
    else holes.push(lp);
  }
  // Eğer tüm looplar CW çıktıysa yönü ters çevir
  if (outers.length === 0 && holes.length > 0) {
    for (const h of holes) outers.push(h.slice().reverse());
    holes.length = 0;
  }

  // Parça kalınlık kontrolü (pim yuvası ince duvardan taşmasın)
  const posBB = computeBBox(new Float32Array(posArr));
  const negBB = computeBBox(new Float32Array(negArr));
  const maxExtPos = Math.abs(vDot(vSub(posBB.max, planeOrigin), n));
  const maxExtNeg = Math.abs(vDot(vSub(planeOrigin, negBB.min), n));
  const safeHalfDepth = Math.max(0, Math.min(maxExtPos, maxExtNeg) - 2.0);

  const pinsGenerated = [];
  const wantPins = connectorOpts && connectorOpts.type && connectorOpts.type !== "none";
  const pinRadius = wantPins ? Math.max(1.5, Number(connectorOpts.diameter || 6) * 0.5) : 0;
  const pinTol = wantPins ? Math.max(0.05, Number(connectorOpts.tolerance || 0.2)) : 0;
  const pinHalfDepth = wantPins ? Math.min(safeHalfDepth, Math.max(2.5, Number(connectorOpts.depth || 10) * 0.5)) : 0;
  const pinCount = wantPins ? Math.max(1, Math.min(4, Number(connectorOpts.count || 2))) : 0;

  for (const outer of outers) {
    const myHoles = [];
    for (const h of holes) {
      if (pointInPoly2D(h[0], outer)) myHoles.push(h);
    }

    // Pim yuvalarını yerleştir
    const socketHoles = [];
    if (wantPins && pinHalfDepth >= 2.5) {
      const socketR = pinRadius + pinTol;
      const centers = findPinCentersInPolygon(outer, myHoles, pinCount, socketR + 1.8);
      for (const c of centers) {
        const sLoop = makePinContour2D(c[0], c[1], socketR, connectorOpts.type, 16);
        socketHoles.push(sLoop);
        myHoles.push(sLoop);
        pinsGenerated.push({
          radius: pinRadius,
          height: pinHalfDepth * 2 - 0.6, // 0.6mm taban boşluğu
          shape: connectorOpts.type,
        });
      }
    }

    // Delikleri max-X sırasına göre dış çokgene köprüle
    myHoles.sort((a, b) => Math.max(...b.map((p) => p[0])) - Math.max(...a.map((p) => p[0])));
    let poly = outer.slice();
    for (const h of myHoles) {
      poly = mergeHoleIntoOuter(poly, h);
    }

    const capTris2D = earClip2D(poly);
    for (const [a2, b2, c2] of capTris2D) {
      const a3 = unproject3D(a2, planeOrigin, u, v, n, 0);
      const b3 = unproject3D(b2, planeOrigin, u, v, n, 0);
      const c3 = unproject3D(c2, planeOrigin, u, v, n, 0);
      // neg yarı (+n yönüne bakan kapak): CCW (a3, b3, c3)
      pushTri(negArr, a3, b3, c3);
      // pos yarı (-n yönüne bakan kapak): ters sarım (a3, c3, b3)
      pushTri(posArr, a3, c3, b3);
    }

    // Her pim yuvası için iki yarıya da su geçirmez oyuk duvar + taban ekle
    for (const sLoop of socketHoles) {
      emitRecessedSocket(posArr, sLoop, planeOrigin, u, v, n, +pinHalfDepth, true);
      emitRecessedSocket(negArr, sLoop, planeOrigin, u, v, n, -pinHalfDepth, false);
    }
  }

  return {
    didSplit: true,
    pos: new Float32Array(posArr),
    neg: new Float32Array(negArr),
    pins: pinsGenerated,
  };
}

// --- Yazıcı Tablasına Göre Otomatik Izgara Bölme ---
export function autoGridSplit(tris, bedX, bedY, bedZ, connectorOpts = null) {
  const bb = computeBBox(tris);
  const nx = Math.max(1, Math.ceil(bb.size[0] / Math.max(10, bedX)));
  const ny = Math.max(1, Math.ceil(bb.size[1] / Math.max(10, bedY)));
  const nz = Math.max(1, Math.ceil(bb.size[2] / Math.max(10, bedZ)));

  let pieces = [tris];
  const allPins = [];

  const sliceAxis = (axisIdx, count, minVal, totalSize) => {
    if (count <= 1) return;
    const normal = [axisIdx === 0 ? 1 : 0, axisIdx === 1 ? 1 : 0, axisIdx === 2 ? 1 : 0];
    for (let k = 1; k < count; k++) {
      const cutPos = minVal + (totalSize * k) / count;
      const origin = [axisIdx === 0 ? cutPos : 0, axisIdx === 1 ? cutPos : 0, axisIdx === 2 ? cutPos : 0];
      const nextPieces = [];
      for (const pc of pieces) {
        const res = clipMeshByPlane(pc, origin, normal, connectorOpts);
        if (res.didSplit) {
          nextPieces.push(res.neg, res.pos);
          allPins.push(...res.pins);
        } else {
          nextPieces.push(pc);
        }
      }
      pieces = nextPieces;
    }
  };

  sliceAxis(0, nx, bb.min[0], bb.size[0]);
  sliceAxis(1, ny, bb.min[1], bb.size[1]);
  sliceAxis(2, nz, bb.min[2], bb.size[2]);

  return { pieces, grid: [nx, ny, nz], pins: allPins };
}

// --- Sıfır Bağımlılıklı ZIP Paketleyici (STORE / Method 0) ---
const CRC_TABLE = (() => {
  const t = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    t[i] = c >>> 0;
  }
  return t;
})();

function crc32(bytes) {
  let c = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

export function buildZip(files) {
  // files: Array<{ name: string, data: Uint8Array }>
  const enc = new TextEncoder();
  const localParts = [];
  const centralParts = [];
  let offset = 0;

  for (const f of files) {
    const nameBytes = enc.encode(f.name);
    const data = f.data;
    const crc = crc32(data);
    const size = data.length;

    const lh = new ArrayBuffer(30 + nameBytes.length);
    const ldv = new DataView(lh);
    ldv.setUint32(0, 0x04034b50, true);
    ldv.setUint16(4, 20, true);
    ldv.setUint16(6, 0x0800, true); // UTF-8
    ldv.setUint16(8, 0, true); // STORE
    ldv.setUint32(14, crc, true);
    ldv.setUint32(18, size, true);
    ldv.setUint32(22, size, true);
    ldv.setUint16(26, nameBytes.length, true);
    new Uint8Array(lh, 30).set(nameBytes);

    const ch = new ArrayBuffer(46 + nameBytes.length);
    const cdv = new DataView(ch);
    cdv.setUint32(0, 0x02014b50, true);
    cdv.setUint16(4, 20, true);
    cdv.setUint16(6, 20, true);
    cdv.setUint16(8, 0x0800, true);
    cdv.setUint16(10, 0, true);
    cdv.setUint32(16, crc, true);
    cdv.setUint32(20, size, true);
    cdv.setUint32(24, size, true);
    cdv.setUint16(28, nameBytes.length, true);
    cdv.setUint32(42, offset, true);
    new Uint8Array(ch, 46).set(nameBytes);

    localParts.push(new Uint8Array(lh), data);
    centralParts.push(new Uint8Array(ch));
    offset += lh.byteLength + size;
  }

  const centralSize = centralParts.reduce((s, p) => s + p.length, 0);
  const eocd = new ArrayBuffer(22);
  const edv = new DataView(eocd);
  edv.setUint32(0, 0x06054b50, true);
  edv.setUint16(8, files.length, true);
  edv.setUint16(10, files.length, true);
  edv.setUint32(12, centralSize, true);
  edv.setUint32(16, offset, true);

  const totalLen = offset + centralSize + 22;
  const out = new Uint8Array(totalLen);
  let pos = 0;
  for (const part of localParts) { out.set(part, pos); pos += part.length; }
  for (const part of centralParts) { out.set(part, pos); pos += part.length; }
  out.set(new Uint8Array(eocd), pos);
  return out;
}
