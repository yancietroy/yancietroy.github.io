"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { assetPath } from "@/lib/assetPath";

const src = assetPath("/work/about/portrait.webp");

type Dot = { hx: number; hy: number; x: number; y: number; vx: number; vy: number; r: number; c: string };

/**
 * The portrait as a field of dots (after heyamit.dev). Dots scatter from the cursor and spring home.
 * Tap or click to swap to the photo.
 */
export function DitherPortrait() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    const ctx = el.getContext("2d");
    if (!ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dots: Dot[] = [];
    const mouse = { x: -999, y: -999 };
    let frame = 0;
    let size = 0;

    const image = new window.Image();
    image.src = src;
    image.onload = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      size = el.clientWidth;
      el.width = size * dpr;
      el.height = size * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Sample the face-centred square crop on a small grid.
      const grid = 76;
      const sample = document.createElement("canvas");
      sample.width = sample.height = grid;
      const sctx = sample.getContext("2d");
      if (!sctx) return;
      const side = Math.min(image.width, image.height);
      sctx.drawImage(image, (image.width - side) * 0.62, (image.height - side) * 0.35, side, side, 0, 0, grid, grid);
      const px = sctx.getImageData(0, 0, grid, grid).data;
      let lo = 1, hi = 0;
      const lum: number[] = [];
      for (let i = 0; i < grid * grid; i++) {
        const v = (0.299 * px[i * 4] + 0.587 * px[i * 4 + 1] + 0.114 * px[i * 4 + 2]) / 255;
        lum.push(v);
        lo = Math.min(lo, v);
        hi = Math.max(hi, v);
      }
      const step = size / grid;
      for (let y = 0; y < grid; y++) {
        for (let x = 0; x < grid; x++) {
          const v = (lum[y * grid + x] - lo) / Math.max(0.01, hi - lo);
          if (v < 0.18) continue;
          const hx = x * step + step / 2;
          const hy = y * step + step / 2;
          // Green on the left drifting to Fifi yellow on the right, brighter where the photo is lighter.
          const t = x / grid;
          const c = `rgb(${Math.round(127 + 128 * t)} ${Math.round(214 + 24 * t)} ${Math.round(160 - 8 * t)} / ${0.45 + v * 0.55})`;
          dots.push({ hx, hy, x: hx + (Math.random() - 0.5) * size, y: hy + (Math.random() - 0.5) * size, vx: 0, vy: 0, r: Math.max(0.5, v * step * 0.55), c });
        }
      }
      if (still) dots.forEach((d) => { d.x = d.hx; d.y = d.hy; });
      // Assemble when it scrolls into view, not while it's off screen.
      const observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        draw();
      }, { threshold: 0.4 });
      observer.observe(el);
    };

    const draw = () => {
      ctx.clearRect(0, 0, size, size);
      let moving = false;
      for (const d of dots) {
        if (!still) {
          const dx = d.x - mouse.x;
          const dy = d.y - mouse.y;
          const dist2 = dx * dx + dy * dy;
          if (dist2 < 1600) {
            const f = (1600 - dist2) / 1600;
            d.vx += (dx / Math.sqrt(dist2 + 0.01)) * f * 2.4;
            d.vy += (dy / Math.sqrt(dist2 + 0.01)) * f * 2.4;
          }
          d.vx = (d.vx + (d.hx - d.x) * 0.06) * 0.82;
          d.vy = (d.vy + (d.hy - d.y) * 0.06) * 0.82;
          d.x += d.vx;
          d.y += d.vy;
          if (Math.abs(d.vx) + Math.abs(d.vy) > 0.02) moving = true;
        }
        ctx.fillStyle = d.c;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      }
      // Sleep when everything has settled; pointer movement wakes it.
      frame = moving ? requestAnimationFrame(draw) : 0;
    };

    const wake = () => { if (!frame && !still) frame = requestAnimationFrame(draw); };
    const move = (event: PointerEvent) => {
      const box = el.getBoundingClientRect();
      mouse.x = event.clientX - box.left;
      mouse.y = event.clientY - box.top;
      wake();
    };
    const leave = () => { mouse.x = mouse.y = -999; wake(); };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <button
      type="button"
      onClick={() => setRevealed((r) => !r)}
      className="dither group relative block aspect-square w-full overflow-hidden rounded-[14px] border rule bg-[#0e0f11]"
      aria-label={revealed ? "Show the dot portrait" : "Show the photo of Troy"}
      data-revealed={revealed}
    >
      <Image src={src} alt="Yancie Troy Saludo" fill sizes="(max-width: 768px) 60vw, 300px" className="dither-photo object-cover object-[62%_35%]" />
      <canvas ref={canvas} className="dither-canvas absolute inset-0 h-full w-full" aria-hidden="true" />
      <span className="label absolute bottom-2 left-2 rounded bg-black/70 px-1.5 py-0.5 text-[0.62rem] text-white/80">
        {revealed ? "hi 👋" : "click me"}
      </span>
    </button>
  );
}
