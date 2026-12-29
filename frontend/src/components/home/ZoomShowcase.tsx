"use client";

import { Children, useEffect, useRef, type ReactNode } from "react";

const CARD = 0.28; // card size in the three-card view (1 = full screen)
const GAP = 160; // space between panels, in full-size px
const BACKGROUNDS = ["#010536", "#f7fcff", "#0077b6"];
const HASHES: Record<string, number> = { "#home": 0, "#about": 1, "#courses": 2 };

const clamp = (v: number) => Math.min(1, Math.max(0, v));
// smootherstep: zero speed and zero acceleration at both ends
const ease = (v: number) => { const t = clamp(v); return t * t * t * (t * (t * 6 - 15) + 10); };
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const SMOOTHING = 130; // ms; higher = softer, more "liquid" glide

type Step = { len: number; idx: number; move: boolean };

export default function ZoomShowcase({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const items = Children.toArray(children);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const stage = el.firstElementChild as HTMLElement;
    const panels = Array.from(stage.children) as HTMLElement[];
    const inners = panels.map((p) => p.firstElementChild as HTMLElement);
    const rings = panels.map((p) => p.lastElementChild as HTMLElement);
    const last = panels.length - 1;

    // Measured once per layout, so scrolling never forces a reflow
    let steps: Step[] = [];
    let extra: number[] = [];
    let W = 0, H = 0, start = 0, total = 0;
    let current = 0, frame = 0, prevTime = 0;

    el.dataset.on = "true";
    const target = () => Math.min(total, Math.max(0, window.scrollY - start));

    const draw = (position: number) => {
      let left = position;
      let n = 0;
      while (n < steps.length - 1 && left > steps[n].len) left -= steps[n++].len;
      const { len, idx, move } = steps[n];
      const u = clamp(left / len);

      // A move is one continuous gesture: zoom out, slide the highlight, zoom in
      const z = !move ? 1 : u < 0.5 ? 1 - ease(u / 0.46) : ease((u - 0.54) / 0.46);
      const sel = !move ? idx : idx - 1 + ease((u - 0.28) / 0.44);
      const view = move && u < 0.5 ? idx - 1 : idx;
      const s = mix(CARD, 1, z);
      const centre = mix(last / 2, view, z);

      panels.forEach((panel, i) => {
        const active = clamp(1 - Math.abs(sel - i));
        const lift = 1 + 0.1 * active * (1 - z);
        const x = (i - centre) * (W + GAP) * s;
        panel.style.transform = `translate3d(${x}px,0,0) scale(${s * lift})`;
        panel.style.opacity = String(mix(mix(0.45, 1, active), 1, z));
        panel.style.zIndex = active > 0.5 ? "2" : "1";
        panel.style.pointerEvents = z > 0.99 && i === view ? "auto" : "none";
        panel.toggleAttribute("data-card", z < 0.995);
        // Freeze looping animations and blurs while a panel is moving or hidden
        panel.toggleAttribute("data-still", z < 0.995 || i !== view);
        rings[i].style.opacity = String(active * (1 - z));

        let pan = 0;
        if (i === view) pan = !move ? u : u < 0.5 ? z : 0;
        inners[i].style.transform = `translate3d(0,${-pan * extra[i]}px,0)`;
      });
    };

    const tick = (now: number) => {
      const dt = Math.min(now - prevTime, 50);
      prevTime = now;
      const goal = target();
      current += (goal - current) * (1 - Math.exp(-dt / SMOOTHING)); // same feel at 60 or 120 Hz
      const done = Math.abs(goal - current) < 0.5;
      if (done) current = goal;
      draw(current);
      frame = done ? 0 : requestAnimationFrame(tick);
      el.toggleAttribute("data-moving", !done);
    };

    const onScroll = () => {
      if (frame) return;
      prevTime = performance.now();
      frame = requestAnimationFrame(tick);
    };

    const layout = () => {
      W = stage.clientWidth;
      H = window.innerHeight;
      stage.style.height = `${H}px`;
      extra = inners.map((n) => Math.max(0, n.offsetHeight - H));
      steps = [];
      for (let i = 0; i <= last; i++) {
        if (i > 0) steps.push({ len: H * 1.8, idx: i, move: true });
        steps.push({ len: H * 0.45 + extra[i], idx: i, move: false });
      }
      total = steps.reduce((n, s) => n + s.len, 0);
      el.style.height = `${total + H}px`;
      start = el.getBoundingClientRect().top + window.scrollY;
      current = target();
      draw(current);
    };

    // In-page links (#about, #courses) jump to the matching full-screen view
    const onClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement).closest("a");
      const i = HASHES[link?.getAttribute("href") ?? ""];
      if (i === undefined) return;
      e.preventDefault();
      const at = steps.findIndex((s) => s.idx === i && !s.move);
      const offset = steps.slice(0, at).reduce((n, s) => n + s.len, 0);
      window.scrollTo({ top: start + offset + 1, behavior: "smooth" });
    };

    const resize = new ResizeObserver(layout);
    [document.body, ...inners].forEach((n) => resize.observe(n));
    window.addEventListener("resize", layout);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("click", onClick, true);
    layout();

    return () => {
      resize.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", layout);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("click", onClick, true);
      delete el.dataset.on;
      el.style.height = stage.style.height = "";
      [...panels, ...inners].forEach((n) => n.removeAttribute("style"));
      panels.forEach((p, i) => (p.style.background = BACKGROUNDS[i % BACKGROUNDS.length]));
    };
  }, []);

  return (
    <div ref={root} className="zoom">
      <div className="zoom-stage">
        {items.map((child, i) => (
          <div key={i} className="zoom-panel" style={{ background: BACKGROUNDS[i % BACKGROUNDS.length] }}>
            <div className="zoom-inner">{child}</div>
            <div className="zoom-ring" aria-hidden="true" />
          </div>
        ))}
      </div>
      <style>{`
        .zoom[data-on] .zoom-stage { position: sticky; top: 0; overflow: hidden; background: #000033; }
        .zoom[data-on] .zoom-panel { position: absolute; inset: 0; overflow: hidden; display: flex; flex-direction: column; justify-content: safe center; contain: layout paint; backface-visibility: hidden; }
        .zoom[data-on][data-moving] .zoom-panel, .zoom[data-on][data-moving] .zoom-inner { will-change: transform, opacity; }
        .zoom[data-on] .zoom-panel[data-card] { border-radius: ${20 / CARD}px; }
        .zoom[data-on] .zoom-inner { flex-shrink: 0; }
        .zoom-ring { position: absolute; inset: 0; z-index: 50; opacity: 0; pointer-events: none; border: ${4 / CARD}px solid #00bfff; border-radius: inherit; }
        .zoom[data-on] .zoom-panel[data-still] * { animation-play-state: paused !important; backdrop-filter: none !important; -webkit-backdrop-filter: none !important; }
      `}</style>
    </div>
  );
}