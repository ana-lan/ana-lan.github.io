// Point-cloud shapes used by the hover previews and the project/experience page headers.
// Each pattern returns points in a 0..1 box with an alpha value.

export type PatternKind =
  | 'scan' | 'pulse' | 'limit' | 'graph' | 'compress' | 'split'
  | 'tokens' | 'flame' | 'stream' | 'cross' | 'cluster' | 'bars' | 'edges';

export interface Pt { x: number; y: number; a: number }

function rng(seed: number) {
  let s = seed % 2147483647 || 1;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

const cache = new Map<string, Pt[]>();

export function pattern(kind: PatternKind, n = 180): Pt[] {
  const key = `${kind}:${n}`;
  const hit = cache.get(key);
  if (hit) return hit;
  const r = rng(kind.length * 977 + kind.charCodeAt(0) * 31 + n);
  const out: Pt[] = [];
  for (let i = 0; i < n; i++) {
    let x = 0.5, y = 0.5, a = 0.8;
    switch (kind) {
      case 'scan': { // LiDAR rings in front of a vehicle
        const ring = 1 + Math.floor(r() * 6), ang = Math.PI * (0.08 + r() * 0.84);
        x = 0.5 + Math.cos(ang) * ring * 0.075; y = 0.95 - Math.sin(ang) * ring * 0.13; a = 1 - ring * 0.12; break;
      }
      case 'pulse': { // sensor rings around a centre
        const ring = 1 + Math.floor(r() * 4), ang = r() * Math.PI * 2;
        x = 0.5 + Math.cos(ang) * ring * 0.1; y = 0.5 + Math.sin(ang) * ring * 0.17; a = 1 - ring * 0.18; break;
      }
      case 'limit': { // requests hitting a wall, some bounced
        const passed = r() > 0.35;
        x = passed ? 0.08 + r() * 0.52 : 0.64 + r() * 0.3; y = 0.08 + r() * 0.84; a = passed ? 0.9 : 0.35; break;
      }
      case 'graph': { // nodes on a ring, a wave lighting some of them
        const node = Math.floor(r() * 8), ang = (node / 8) * Math.PI * 2;
        x = 0.5 + Math.cos(ang) * 0.32 + (r() - 0.5) * 0.07; y = 0.5 + Math.sin(ang) * 0.36 + (r() - 0.5) * 0.1; a = node < 3 ? 1 : 0.3; break;
      }
      case 'compress': { // big faded block becoming a small dense one
        const big = i < n * 0.6;
        x = big ? 0.06 + r() * 0.42 : 0.64 + r() * 0.2; y = big ? 0.12 + r() * 0.76 : 0.34 + r() * 0.32; a = big ? 0.22 : 1; break;
      }
      case 'split': { // one stream splitting into three lanes
        const lane = Math.floor(r() * 3), t = r();
        x = 0.06 + t * 0.88; y = t < 0.4 ? 0.5 : 0.5 + (lane - 1) * (t - 0.4) * 0.7; a = 0.4 + t * 0.6; break;
      }
      case 'tokens': { // a grid of tokens, some active
        const cols = 14;
        x = 0.07 + (i % cols) * (0.86 / (cols - 1)); y = 0.12 + Math.floor(i / cols) * 0.065; a = r() > 0.76 ? 1 : 0.16; break;
      }
      case 'flame': { // particles rising and narrowing
        const t = r();
        x = 0.5 + (r() - 0.5) * (1 - t) * 0.6; y = 0.94 - t * 0.82; a = 1 - t * 0.7; break;
      }
      case 'stream': { // a wavy stream flowing right
        const t = r();
        x = 0.05 + t * 0.9; y = 0.5 + Math.sin(t * 12) * 0.14 + (r() - 0.5) * 0.08; a = 0.4 + r() * 0.6; break;
      }
      case 'cross': { // two cost lines crossing
        const t = r(), lineA = r() > 0.5;
        x = 0.07 + t * 0.86; y = lineA ? 0.82 - t * 0.62 : 0.42 + t * 0.14; a = lineA ? 1 : 0.45; break;
      }
      case 'cluster': { // embedding clusters
        const c = [[0.25, 0.35], [0.62, 0.26], [0.5, 0.72]][Math.floor(r() * 3)];
        x = c[0] + (r() - 0.5) * 0.24; y = c[1] + (r() - 0.5) * 0.3; a = 0.5 + r() * 0.5; break;
      }
      case 'bars': { // score bars
        const b = Math.floor(r() * 6), h = [0.7, 0.45, 0.85, 0.3, 0.6, 0.75][b];
        x = 0.14 + b * 0.145 + (r() - 0.5) * 0.04; y = 0.92 - r() * h; a = 0.85; break;
      }
      case 'edges': { // texture lines sharpening into edges
        const ln = Math.floor(r() * 4), t = r();
        x = 0.05 + t * 0.9; y = 0.2 + ln * 0.2 + Math.sin(t * 9 + ln) * 0.06; a = ln % 2 ? 1 : 0.4; break;
      }
    }
    out.push({ x, y, a });
  }
  cache.set(key, out);
  return out;
}
