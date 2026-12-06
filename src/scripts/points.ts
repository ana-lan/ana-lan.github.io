// Animated point clouds: hover previews on the landing page and headers on detail pages.
// <canvas data-points data-pattern="scan" data-color="#ffb35c" data-id="exp">
import { pattern, type PatternKind } from '../lib/patterns';

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

interface P { x: number; y: number; a: number; tx: number; ty: number; ta: number; ph: number }

class PointField {
  private ctx: CanvasRenderingContext2D;
  private pts: P[] = [];
  private color = '#eef0f5';
  private w = 0; private h = 0; private dpr = 1;
  private visible = true;

  constructor(private canvas: HTMLCanvasElement, private n: number) {
    this.ctx = canvas.getContext('2d')!;
    for (let i = 0; i < n; i++) {
      this.pts.push({ x: Math.random(), y: Math.random(), a: 0, tx: 0.5, ty: 0.5, ta: 0, ph: Math.random() * Math.PI * 2 });
    }
    this.set(canvas.dataset.pattern as PatternKind, canvas.dataset.color ?? this.color, reduce);
    new ResizeObserver(() => this.resize()).observe(canvas);
    new IntersectionObserver(([e]) => (this.visible = e.isIntersecting)).observe(canvas);
    this.resize();
    requestAnimationFrame((t) => this.frame(t));
  }

  set(kind: PatternKind, color: string, instant = false) {
    const target = pattern(kind, this.n);
    this.color = color;
    this.pts.forEach((p, i) => {
      p.tx = target[i].x; p.ty = target[i].y; p.ta = target[i].a;
      if (instant) { p.x = p.tx; p.y = p.ty; p.a = p.ta; }
    });
    if (reduce) this.draw(0);
  }

  private resize() {
    const r = this.canvas.getBoundingClientRect();
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.w = r.width; this.h = r.height;
    this.canvas.width = Math.round(r.width * this.dpr);
    this.canvas.height = Math.round(r.height * this.dpr);
    this.draw(0);
  }

  private frame(t: number) {
    if (this.visible && !reduce) {
      for (const p of this.pts) {
        p.x += (p.tx - p.x) * 0.07;
        p.y += (p.ty - p.y) * 0.07;
        p.a += (p.ta - p.a) * 0.07;
      }
      this.draw(t);
    }
    requestAnimationFrame((tt) => this.frame(tt));
  }

  private draw(t: number) {
    const { ctx, dpr } = this;
    ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    ctx.fillStyle = this.color;
    const pad = 10;
    for (const p of this.pts) {
      const dx = reduce ? 0 : Math.sin(t * 0.0007 + p.ph) * 0.006;
      const dy = reduce ? 0 : Math.cos(t * 0.0006 + p.ph) * 0.006;
      ctx.globalAlpha = Math.max(0, p.a);
      ctx.beginPath();
      ctx.arc((pad + (p.x + dx) * (this.w - pad * 2)) * dpr, (pad + (p.y + dy) * (this.h - pad * 2)) * dpr, 1.5 * dpr, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
}

const fields = new Map<string, PointField>();
document.querySelectorAll<HTMLCanvasElement>('canvas[data-points]').forEach((c) => {
  fields.set(c.dataset.id ?? '', new PointField(c, Number(c.dataset.count ?? 160)));
});

// Rows that drive a preview: data-preview="exp" data-pattern data-color data-name data-href
document.querySelectorAll<HTMLElement>('[data-preview]').forEach((row) => {
  const id = row.dataset.preview!;
  const activate = () => {
    const field = fields.get(id);
    if (!field) return;
    field.set(row.dataset.pattern as PatternKind, row.dataset.color!);
    document.querySelectorAll(`[data-preview="${id}"]`).forEach((r) => r.classList.toggle('is-active', r === row));
    const label = document.querySelector<HTMLAnchorElement>(`[data-preview-label="${id}"]`);
    if (label) { label.querySelector('.name')!.textContent = row.dataset.name ?? ''; label.href = row.dataset.href ?? '#'; }
  };
  row.addEventListener('mouseenter', activate);
  row.addEventListener('focus', activate);
});
