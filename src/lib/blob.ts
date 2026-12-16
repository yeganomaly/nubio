// Procedural "deformed blob" silhouette for the NUBIO character.
// Deterministic for a given seed (safe for SSR + static export), pure JS, no deps.

const TAU = Math.PI * 2;

export type BlobShape = {
  /** closed smooth SVG path in a 220×220 viewBox */
  d: string;
  /** top-left of the left eye (vertical pill eyes, 10.4 × 17.5, right eye sits at +28, -2) */
  face: { x: number; y: number };
  bbox: { minX: number; minY: number; maxX: number; maxY: number };
};

/** canonical mascot shape used for the logo, hero and favicon */
export const DEFAULT_BLOB_SEED = 4;

function mulberry32(a: number) {
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function angDiff(a: number, b: number) {
  let d = a - b;
  while (d > Math.PI) d -= TAU;
  while (d < -Math.PI) d += TAU;
  return d;
}

function catmullRom(pts: [number, number][], k = 1) {
  const n = pts.length;
  const f = (v: number) => v.toFixed(1);
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n];
    const p1 = pts[i];
    const p2 = pts[(i + 1) % n];
    const p3 = pts[(i + 2) % n];
    const c1: [number, number] = [
      p1[0] + ((p2[0] - p0[0]) / 6) * k,
      p1[1] + ((p2[1] - p0[1]) / 6) * k,
    ];
    const c2: [number, number] = [
      p2[0] - ((p3[0] - p1[0]) / 6) * k,
      p2[1] - ((p3[1] - p1[1]) / 6) * k,
    ];
    d += `C${f(c1[0])} ${f(c1[1])} ${f(c2[0])} ${f(c2[1])} ${f(p2[0])} ${f(p2[1])}`;
  }
  return `${d}Z`;
}

/**
 * One "deformed" organic silhouette: an ellipse pushed around by a few low-frequency
 * harmonics plus one stretched lobe (the "tail"), fitted into the 220 viewBox with a
 * 14px margin. Same seed → same shape.
 */
export function makeBlob(seed: number = DEFAULT_BLOB_SEED, n = 11): BlobShape {
  const rnd = mulberry32(seed);
  const cx = 110;
  const cy = 112;
  const rx = 56;
  const ry = 78;
  const h = [rnd(), rnd(), rnd(), rnd()];
  const tailAng = ((95 + rnd() * 40) * Math.PI) / 180;
  const tailStrength = 0.28 + rnd() * 0.22;

  const pts: [number, number][] = [];
  for (let i = 0; i < n; i++) {
    const t = (i / n) * TAU - Math.PI / 2;
    let wob =
      1 +
      0.13 * Math.sin(2 * t + h[0] * TAU) +
      0.1 * Math.sin(3 * t + h[1] * TAU) +
      0.07 * Math.sin(5 * t + h[2] * TAU) +
      0.05 * Math.sin(7 * t + h[3] * TAU);
    const d = angDiff(t, tailAng);
    wob += tailStrength * Math.exp(-(d * d) / (2 * 0.4 * 0.4));
    pts.push([cx + Math.cos(t) * rx * wob, cy + Math.sin(t) * ry * wob]);
  }

  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  for (const [x, y] of pts) {
    minX = Math.min(minX, x);
    maxX = Math.max(maxX, x);
    minY = Math.min(minY, y);
    maxY = Math.max(maxY, y);
  }
  const m = 14;
  const sc = Math.min((220 - 2 * m) / (maxX - minX), (220 - 2 * m) / (maxY - minY));
  const offX = 110 - ((minX + maxX) / 2) * sc;
  const offY = 110 - ((minY + maxY) / 2) * sc;
  const out: [number, number][] = pts.map(([x, y]) => [x * sc + offX, y * sc + offY]);

  // fit the eyes to the (point-cloud) centroid, slightly above centre
  let sx = 0;
  let sy = 0;
  for (const [x, y] of out) {
    sx += x;
    sy += y;
  }
  const cxm = sx / out.length;
  const cym = sy / out.length;

  const box = { minX: Infinity, minY: Infinity, maxX: -Infinity, maxY: -Infinity };
  for (const [x, y] of out) {
    box.minX = Math.min(box.minX, x);
    box.maxX = Math.max(box.maxX, x);
    box.minY = Math.min(box.minY, y);
    box.maxY = Math.max(box.maxY, y);
  }

  return {
    d: catmullRom(out),
    face: { x: cxm - 20, y: cym - 36 },
    bbox: {
      minX: Math.round(box.minX),
      minY: Math.round(box.minY),
      maxX: Math.round(box.maxX),
      maxY: Math.round(box.maxY),
    },
  };
}

export const DEFAULT_BLOB = makeBlob(DEFAULT_BLOB_SEED);
