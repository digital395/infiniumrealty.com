'use client';

import { memo, useEffect, useRef } from 'react';

interface Building {
  x: number;
  z: number;
  w: number;
  d: number;
  h: number;
  dist: number;
}
interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  z: number;
  r: number;
  p: number;
  s: number;
  sx: number;
  sy: number;
}

/** Seeded PRNG so the city is the same on every visit */
function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const CITY: Building[] = (() => {
  const rnd = mulberry32(2026);
  const out: Building[] = [];
  for (let i = -3; i <= 3; i++) {
    for (let j = -3; j <= 3; j++) {
      if ((i === 0 && j === 0) || rnd() < 0.18) continue;
      const dist = Math.hypot(i, j);
      const boost = 1 + Math.max(0, 1 - dist / 4.2) * 1.8;
      out.push({
        x: i * 1.3 + (rnd() - 0.5) * 0.2,
        z: j * 1.3 + (rnd() - 0.5) * 0.2,
        w: 0.6 + rnd() * 0.3,
        d: 0.6 + rnd() * 0.3,
        h: (0.5 + rnd() * 1.1) * boost,
        dist,
      });
    }
  }
  out.push({ x: 0, z: 0, w: 0.9, d: 0.9, h: 5, dist: 5 });
  return out;
})();

/** Smaller scene for phones: fewer buildings to sort, fill and stroke */
const CITY_LITE = CITY.filter((b) => b.dist <= 3.3 || b.h >= 5);

/** Vertex bits: 1 = +x, 2 = top, 4 = +z */
const FACES = [
  { idx: [1, 3, 7, 5], n: [1, 0, 0] },
  { idx: [0, 2, 6, 4], n: [-1, 0, 0] },
  { idx: [4, 6, 7, 5], n: [0, 0, 1] },
  { idx: [0, 2, 3, 1], n: [0, 0, -1] },
  { idx: [2, 3, 7, 6], n: [0, 1, 0] },
] as const;

const GROUND_Y = -1.6;
const TAU = Math.PI * 2;
const DEPTH = 18;
const LINK_BUCKETS = 10;
const LINK_MAX_ALPHA = 0.22;
const PIXEL_BUDGET = 2.2e6;
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const easeOutCubic = (v: number) => 1 - Math.pow(1 - v, 3);
const easeOutBack = (v: number) => 1 + 2.2 * Math.pow(v - 1, 3) + 1.2 * Math.pow(v - 1, 2);

function circleTable(steps: number) {
  const cos = new Float64Array(steps + 1);
  const sin = new Float64Array(steps + 1);
  for (let i = 0; i <= steps; i++) {
    const a = (i / steps) * TAU;
    cos[i] = Math.cos(a);
    sin[i] = Math.sin(a);
  }
  return { cos, sin };
}
const RING_96 = circleTable(96);
const RING_72 = circleTable(72);

const HeroCanvas = memo(function HeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d', { desynchronized: true });
    if (!canvas || !ctx) return;

    const animate = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const gold = getComputedStyle(canvas).color;
    const navy = canvas.parentElement
      ? getComputedStyle(canvas.parentElement).backgroundColor
      : '#0b1b3a';

    let w = 0;
    let h = 0;
    let raf = 0;
    let time = 0;
    let last = 0;
    let nextDue = 0;
    let ready = false;
    let inView = true;
    let lite = false;
    let quality = 1;
    let frameMs = 1000 / 60;
    let costEma = 0;
    let gapEma = 0;
    let sampled = 0;
    const mouse = { x: 0, y: 0, sx: 0, sy: 0, active: false, power: 0 };
    const pointer = { cx: 0, cy: 0, moved: false };
    let particles: Particle[] = [];
    let city: Building[] = CITY;

    /* Pre-rendered cursor glow: one drawImage instead of 6 gradient fills per frame */
    const GLOW = 256;
    const glow = document.createElement('canvas');
    glow.width = GLOW;
    glow.height = GLOW;
    {
      const g = glow.getContext('2d');
      if (g) {
        const grad = g.createRadialGradient(GLOW / 2, GLOW / 2, 0, GLOW / 2, GLOW / 2, GLOW / 2);
        grad.addColorStop(0, gold);
        grad.addColorStop(1, 'transparent');
        g.fillStyle = grad;
        g.fillRect(0, 0, GLOW, GLOW);
      }
    }

    /* ---------- Scratch memory (no per-frame allocation) ---------- */
    let cx = 0;
    let cy = 0;
    let F = 1;
    let cA = 1;
    let sA = 0;
    let cT = 1;
    let sT = 0;
    let rX = 0;
    let rY = 0;
    let rZ = 0;
    let sX = 0;
    let sY = 0;

    const vrx = new Float64Array(8);
    const vry = new Float64Array(8);
    const vrz = new Float64Array(8);
    const vsx = new Float64Array(8);
    const vsy = new Float64Array(8);
    const nX = new Float64Array(5);
    const nY = new Float64Array(5);
    const nZ = new Float64Array(5);
    const visible = new Uint8Array(5);
    const zc = new Float64Array(CITY.length);
    let order = city.map((_, i) => i);
    const byDepth = (p: number, q: number) => zc[q] - zc[p];
    const buckets: number[][] = Array.from({ length: LINK_BUCKETS }, () => []);

    const project = (x: number, y: number, z: number) => {
      const x1 = x * cA + z * sA;
      const z1 = -x * sA + z * cA;
      rX = x1;
      rY = y * cT + z1 * sT;
      rZ = -y * sT + z1 * cT;
      const s = F / (DEPTH + rZ);
      sX = cx + rX * s;
      sY = cy - rY * s;
    };

    const ringPath = (r: number, table: { cos: Float64Array; sin: Float64Array }) => {
      const n = table.cos.length;
      ctx.beginPath();
      for (let i = 0; i < n; i++) {
        project(table.cos[i] * r, GROUND_Y, table.sin[i] * r);
        if (i) ctx.lineTo(sX, sY);
        else ctx.moveTo(sX, sY);
      }
    };

    const addFace = (f: number) => {
      const idx = FACES[f].idx;
      ctx.moveTo(vsx[idx[0]], vsy[idx[0]]);
      ctx.lineTo(vsx[idx[1]], vsy[idx[1]]);
      ctx.lineTo(vsx[idx[2]], vsy[idx[2]]);
      ctx.lineTo(vsx[idx[3]], vsy[idx[3]]);
      ctx.closePath();
    };

    /* ---------- Particles ---------- */
    const updateParticles = (t: number, dt: number) => {
      const offX = (mouse.sx - w / 2) / w;
      const offY = (mouse.sy - h / 2) / h;
      const radius = Math.max(110, Math.min(190, w * 0.14));
      const k = dt * 60;
      const damp = Math.pow(0.92, k);
      const pushing = mouse.power > 0.01;
      const wobble = t * 0.5;

      for (let i = 0; i < particles.length; i++) {
        const s = particles[i];
        if (animate) {
          s.y -= s.s * s.z * k;
          s.x += Math.sin(wobble + s.p) * 0.06 * s.z * k;

          if (pushing) {
            const dx = s.sx - mouse.sx;
            const dy = s.sy - mouse.sy;
            const d2 = dx * dx + dy * dy;
            if (d2 < radius * radius && d2 > 0.01) {
              const d = Math.sqrt(d2);
              const q = 1 - d / radius;
              const f = q * q * 1.35 * s.z * mouse.power * k;
              s.vx += ((dx - dy * 0.35) / d) * f;
              s.vy += ((dy + dx * 0.35) / d) * f;
            }
          }

          s.x += s.vx * k;
          s.y += s.vy * k;
          s.vx *= damp;
          s.vy *= damp;

          if (s.y < -8) {
            s.y = h + 8;
            s.x = Math.random() * w;
          } else if (s.y > h + 8) s.y = -8;
          if (s.x < -8) s.x = w + 8;
          else if (s.x > w + 8) s.x = -8;
        }
        s.sx = s.x - offX * 38 * s.z;
        s.sy = s.y - offY * 26 * s.z;
      }
    };

    const flushBuckets = (count: number, maxAlpha: number) => {
      for (let b = 0; b < count; b++) {
        const seg = buckets[b];
        if (!seg.length) continue;
        ctx.globalAlpha = ((b + 0.5) / count) * maxAlpha;
        ctx.beginPath();
        for (let i = 0; i < seg.length; i += 4) {
          ctx.moveTo(seg[i], seg[i + 1]);
          ctx.lineTo(seg[i + 2], seg[i + 3]);
        }
        ctx.stroke();
        seg.length = 0;
      }
    };

    const drawLinks = () => {
      const maxD = Math.max(80, Math.min(120, w * 0.09));
      const maxD2 = maxD * maxD;
      const n = particles.length;

      for (let i = 0; i < n; i++) {
        const a = particles[i];
        for (let j = i + 1; j < n; j++) {
          const b = particles[j];
          const dx = a.sx - b.sx;
          if (dx > maxD || dx < -maxD) continue;
          const dy = a.sy - b.sy;
          const d2 = dx * dx + dy * dy;
          if (d2 < maxD2) {
            const alpha = (1 - d2 / maxD2) * Math.min(a.z, b.z);
            const bi = Math.min(LINK_BUCKETS - 1, (alpha * LINK_BUCKETS) | 0);
            buckets[bi].push(a.sx, a.sy, b.sx, b.sy);
          }
        }
      }

      ctx.strokeStyle = gold;
      ctx.lineWidth = 0.6;
      flushBuckets(LINK_BUCKETS, LINK_MAX_ALPHA);

      // Cursor lines, batched into 5 proximity bands instead of one stroke each
      if (mouse.power > 0.01) {
        const reach = maxD * 1.5;
        const reach2 = reach * reach;
        const BANDS = 5;
        for (let i = 0; i < n; i++) {
          const a = particles[i];
          const dx = a.sx - mouse.sx;
          const dy = a.sy - mouse.sy;
          const d2 = dx * dx + dy * dy;
          if (d2 < reach2) {
            const near = 1 - Math.sqrt(d2) / reach;
            const bi = Math.min(BANDS - 1, (near * BANDS) | 0);
            buckets[bi].push(a.sx, a.sy, mouse.sx, mouse.sy);
          }
        }
        flushBuckets(BANDS, 0.4 * mouse.power);
      }
    };

    const drawParticles = (t: number, minZ: number, maxZ: number) => {
      ctx.fillStyle = gold;
      const pushing = mouse.power > 0.01;
      for (let i = 0; i < particles.length; i++) {
        const s = particles[i];
        if (s.z < minZ || s.z >= maxZ) continue;
        const twinkle = 0.5 + 0.5 * Math.sin(t * 0.9 + s.p);
        let boost = 0;
        if (pushing) {
          const dx = s.sx - mouse.sx;
          const dy = s.sy - mouse.sy;
          if (dx < 200 && dx > -200 && dy < 200 && dy > -200) {
            boost = Math.max(0, 1 - Math.sqrt(dx * dx + dy * dy) / 200) * 0.5 * mouse.power;
          }
        }
        ctx.globalAlpha = Math.min(1, (0.18 + 0.4 * twinkle) * (0.5 + s.z * 0.6) + boost);
        ctx.beginPath();
        ctx.arc(s.sx, s.sy, s.r * (0.6 + s.z * 0.7) * (1 + boost * 0.8), 0, TAU);
        ctx.fill();
      }
    };

    /* ---------- Main draw ---------- */
    const draw = (t: number, dt: number) => {
      ctx.clearRect(0, 0, w, h);

      const follow = (1 - Math.pow(0.001, dt)) * 0.6;
      mouse.sx += ((mouse.active ? mouse.x : w / 2) - mouse.sx) * follow;
      mouse.sy += ((mouse.active ? mouse.y : h / 2) - mouse.sy) * follow;
      mouse.power += ((mouse.active ? 1 : 0) - mouse.power) * (1 - Math.pow(0.01, dt));
      const px = (mouse.sx - w / 2) / w;
      const py = (mouse.sy - h / 2) / h;

      const intro = animate ? easeOutCubic(clamp01(t / 2.2)) : 1;
      cx = lite ? w / 2 : w * 0.7;
      cy = h * 0.56;
      const unit = lite ? Math.min(w * 0.13, h * 0.11) : Math.min(w * 0.07, h * 0.13);
      F = unit * DEPTH * (0.82 + 0.18 * intro);
      const A = 0.6 + t * 0.1 + px * 1.2 + (1 - intro) * 0.9;
      const T = 0.55 + py * 0.18 + (1 - intro) * 0.12;
      cA = Math.cos(A);
      sA = Math.sin(A);
      cT = Math.cos(T);
      sT = Math.sin(T);

      for (let f = 0; f < 5; f++) {
        const n = FACES[f].n;
        const x1 = n[0] * cA + n[2] * sA;
        const z1 = -n[0] * sA + n[2] * cA;
        nX[f] = x1;
        nY[f] = n[1] * cT + z1 * sT;
        nZ[f] = -n[1] * sT + z1 * cT;
      }

      const scanY = ((t * 0.35) % 1) * 5.6;

      updateParticles(t, dt);

      if (mouse.power > 0.01) {
        const size = 420;
        ctx.globalAlpha = 0.09 * mouse.power;
        ctx.drawImage(glow, mouse.sx - size / 2, mouse.sy - size / 2, size, size);
      }

      drawLinks();
      drawParticles(t, 0, 0.8);

      // Ground grid + plot boundary
      const groundIn = animate ? easeOutCubic(clamp01((t - 0.05) / 1.1)) : 1;
      ctx.lineWidth = 0.7;
      ctx.strokeStyle = gold;
      ctx.globalAlpha = 0.16 * groundIn;
      const reach = 5.2 * groundIn;
      ctx.beginPath();
      for (let k = -4; k <= 3; k++) {
        const g = (k + 0.5) * 1.3;
        project(-reach, GROUND_Y, g);
        ctx.moveTo(sX, sY);
        project(reach, GROUND_Y, g);
        ctx.lineTo(sX, sY);
        project(g, GROUND_Y, -reach);
        ctx.moveTo(sX, sY);
        project(g, GROUND_Y, reach);
        ctx.lineTo(sX, sY);
      }
      ctx.stroke();

      ctx.setLineDash([4, 7]);
      ctx.lineDashOffset = -t * 12;
      ctx.globalAlpha = 0.4 * groundIn;
      ringPath(5.8 * groundIn, RING_96);
      ctx.stroke();
      ctx.setLineDash([]);

      if (animate && !lite && t > 1.2) {
        const rk = (t * 0.28) % 1;
        ctx.lineWidth = 1.1;
        ctx.globalAlpha = (1 - rk) * (1 - rk) * 0.5;
        ringPath(rk * 5.8, RING_72);
        ctx.stroke();
      }

      // Buildings, far to near
      for (let i = 0; i < city.length; i++) {
        const b = city[i];
        const y = b.h / 2 + GROUND_Y;
        const z1 = -b.x * sA + b.z * cA;
        zc[i] = -y * sT + z1 * cT;
      }
      order.sort(byDepth);

      let hasTower = false;
      let towerX = 0;
      let towerY = 0;

      for (let oi = 0; oi < order.length; oi++) {
        const bi = order[oi];
        const b = city[bi];
        const hero = b.h >= 5;
        const delay = hero ? 1.1 : 0.2 + b.dist * 0.11;
        const rise = animate ? easeOutBack(clamp01((t - delay) / (hero ? 1.5 : 0.9))) : 1;
        if (rise <= 0.001) continue;
        const bh = b.h * rise;

        for (let i = 0; i < 8; i++) {
          project(
            b.x + (i & 1 ? b.w : -b.w) / 2,
            (i & 2 ? bh : 0) + GROUND_Y,
            b.z + (i & 4 ? b.d : -b.d) / 2,
          );
          vrx[i] = rX;
          vry[i] = rY;
          vrz[i] = rZ;
          vsx[i] = sX;
          vsy[i] = sY;
        }

        const depthAlpha = Math.max(0.3, Math.min(1, 1 - (zc[bi] + 5) / 14));
        const fade = clamp01(rise * 1.6);
        const scanned = lite ? 0 : clamp01(1 - Math.abs(scanY - bh * 0.5) / 3) * 0.5;

        let count = 0;
        for (let f = 0; f < 5; f++) {
          const c = FACES[f].idx[0];
          const show = nX[f] * vrx[c] + nY[f] * vry[c] + nZ[f] * (vrz[c] + DEPTH) < 0;
          visible[f] = show ? 1 : 0;
          if (show) count++;
        }
        if (!count) continue;

        // 1) navy base (also hides what is behind)
        ctx.beginPath();
        for (let f = 0; f < 5; f++) if (visible[f]) addFace(f);
        ctx.globalAlpha = 1;
        ctx.fillStyle = navy;
        ctx.fill();

        // 2) gold tint
        ctx.fillStyle = gold;
        ctx.beginPath();
        let sides = false;
        for (let f = 0; f < 4; f++)
          if (visible[f]) {
            addFace(f);
            sides = true;
          }
        if (sides) {
          ctx.globalAlpha = 0.05 + scanned * 0.06;
          ctx.fill();
        }
        if (visible[4]) {
          ctx.beginPath();
          addFace(4);
          ctx.globalAlpha = 0.14 + scanned * 0.1;
          ctx.fill();
        }

        // 3) outline
        ctx.beginPath();
        for (let f = 0; f < 5; f++) if (visible[f]) addFace(f);
        ctx.strokeStyle = gold;
        ctx.lineWidth = hero ? 1.4 : 1;
        ctx.globalAlpha = depthAlpha * fade;
        ctx.stroke();

        if (hero) {
          project(b.x, bh + GROUND_Y, b.z);
          hasTower = true;
          towerX = sX;
          towerY = sY;
        }
      }

      if (hasTower) {
        const pulse = 0.5 + 0.5 * Math.sin(t * 2.4);
        ctx.fillStyle = gold;
        ctx.globalAlpha = 0.12 + 0.12 * pulse;
        ctx.beginPath();
        ctx.arc(towerX, towerY, 9 + pulse * 7, 0, TAU);
        ctx.fill();
      }

      // Scan plane
      const y = scanY + GROUND_Y;
      ctx.beginPath();
      project(-5.2, y, -5.2);
      ctx.moveTo(sX, sY);
      project(5.2, y, -5.2);
      ctx.lineTo(sX, sY);
      project(5.2, y, 5.2);
      ctx.lineTo(sX, sY);
      project(-5.2, y, 5.2);
      ctx.lineTo(sX, sY);
      ctx.closePath();
      ctx.strokeStyle = gold;
      ctx.lineWidth = 1;
      ctx.globalAlpha = 0.3 * (1 - scanY / 6.5);
      ctx.stroke();
      ctx.fillStyle = gold;
      ctx.globalAlpha = 0.04;
      ctx.fill();

      drawParticles(t, 0.8, 2);
      ctx.globalAlpha = 1;
    };

    const resize = () => {
      const nw = canvas.clientWidth;
      const nh = canvas.clientHeight;
      if (!nw || !nh) return;

      const mobile = nw < 768;
      if (mobile !== lite || !order.length) {
        lite = mobile;
        city = mobile ? CITY_LITE : CITY;
        order = city.map((_, i) => i);
      }

      const dprCap = mobile ? 1.5 : 1.75;
      const dpr =
        Math.min(window.devicePixelRatio || 1, dprCap, Math.sqrt(PIXEL_BUDGET / (nw * nh))) *
        quality;
      const rebuild = nw !== w;
      w = nw;
      h = nh;
      const bw = Math.round(w * dpr);
      const bh = Math.round(h * dpr);
      if (canvas.width !== bw || canvas.height !== bh) {
        canvas.width = bw;
        canvas.height = bh;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      if (rebuild) {
        mouse.sx = w / 2;
        mouse.sy = h / 2;
        const max = mobile ? 28 : 56;
        const count = Math.round(Math.min(max, Math.max(22, (w * h) / 14000)));
        particles = Array.from({ length: count }, () => {
          const x = Math.random() * w;
          const y = Math.random() * h;
          return {
            x,
            y,
            sx: x,
            sy: y,
            vx: 0,
            vy: 0,
            z: 0.25 + Math.random() * 0.75,
            r: Math.random() * 1.3 + 0.6,
            p: Math.random() * TAU,
            s: Math.random() * 0.3 + 0.1,
          };
        });
      }
      if (ready) draw(animate ? time : 0, 0.016);
    };

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);

      if (now < nextDue - 1) return;
      nextDue += frameMs;
      if (nextDue < now) nextDue = now + frameMs * 0.5;

      if (pointer.moved) {
        pointer.moved = false;
        const r = canvas.getBoundingClientRect();
        const x = pointer.cx - r.left;
        const y = pointer.cy - r.top;
        mouse.active = x >= 0 && x <= w && y >= 0 && y <= h;
        mouse.x = x;
        mouse.y = y;
      }

      const gap = now - last;
      const dt = Math.max(0, Math.min(gap / 1000, 0.05));
      last = now;
      time += dt;

      const t0 = performance.now();
      draw(time, dt);
      const cost = performance.now() - t0;

      // Adaptive quality: lower resolution first, then drop to 30fps
      costEma = costEma ? costEma * 0.92 + cost * 0.08 : cost;
      gapEma = gapEma ? gapEma * 0.92 + gap * 0.08 : gap;
      sampled++;
      if (sampled > 90 && (costEma > 9 || gapEma > frameMs * 1.4)) {
        if (quality > 0.56) {
          quality = Math.max(0.55, quality - 0.15);
          resize();
        } else if (frameMs < 30) {
          frameMs = 1000 / 30;
        }
        sampled = 0;
        costEma = 0;
        gapEma = 0;
      }
    };

    const start = () => {
      if (!ready || raf || !animate || !inView || document.hidden) return;
      last = performance.now();
      nextDue = last;
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const onMove = (e: PointerEvent) => {
      if (!inView || e.pointerType === 'touch') return;
      pointer.cx = e.clientX;
      pointer.cy = e.clientY;
      pointer.moved = true;
    };
    const onLeave = () => {
      mouse.active = false;
      pointer.moved = false;
    };
    const onVisibility = () => (document.hidden ? stop() : start());

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    const intersectionObserver = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView) start();
      else {
        stop();
        mouse.active = false;
        pointer.moved = false;
      }
    });
    intersectionObserver.observe(canvas);
    if (animate) {
      window.addEventListener('pointermove', onMove, { passive: true });
      document.documentElement.addEventListener('mouseleave', onLeave);
    }
    document.addEventListener('visibilitychange', onVisibility);

    const boot = () => {
      ready = true;
      resize();

      if (!animate) {
        draw(0, 0.016);
      }

      start();
    };

    const hasRIC = 'requestIdleCallback' in window;

    const idleId = hasRIC
      ? window.requestIdleCallback(boot, { timeout: 400 })
      : window.setTimeout(boot, 200);

    return () => {
      if (hasRIC) {
        window.cancelIdleCallback(idleId as number);
      } else {
        window.clearTimeout(idleId);
      }

      stop();
      resizeObserver.disconnect();
      intersectionObserver.disconnect();

      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="text-brand-gold pointer-events-none absolute inset-0 h-full w-full opacity-50 md:opacity-100"
    />
  );
});

export default HeroCanvas;
