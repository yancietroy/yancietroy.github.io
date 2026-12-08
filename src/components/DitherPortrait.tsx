"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { assetPath } from "@/lib/assetPath";

const src = assetPath("/work/about/portrait.webp");

/** The portrait as a 1-bit dither. Hover (or tap) and the real photo comes through. */
export function DitherPortrait() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const image = new window.Image();
    image.src = src;
    image.onload = () => {
      const el = canvas.current;
      if (!el) return;
      const size = 160;
      el.width = size;
      el.height = size;
      const ctx = el.getContext("2d");
      if (!ctx) return;
      // Cover-crop to a square, biased to the face (matches the old object-position).
      const side = Math.min(image.width, image.height);
      const sx = (image.width - side) * 0.62;
      const sy = (image.height - side) * 0.35;
      ctx.drawImage(image, sx, sy, side, side, 0, 0, size, size);
      const data = ctx.getImageData(0, 0, size, size);
      const px = data.data;
      // Luminance, auto-levelled, then Floyd–Steinberg: keeps the face readable at this size.
      const lum = new Float32Array(size * size);
      let lo = 1, hi = 0;
      for (let i = 0; i < lum.length; i++) {
        const v = (0.299 * px[i * 4] + 0.587 * px[i * 4 + 1] + 0.114 * px[i * 4 + 2]) / 255;
        lum[i] = v;
        lo = Math.min(lo, v);
        hi = Math.max(hi, v);
      }
      for (let i = 0; i < lum.length; i++) lum[i] = Math.pow((lum[i] - lo) / Math.max(0.01, hi - lo), 0.85);
      for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
          const i = y * size + x;
          const on = lum[i] > 0.5;
          const err = lum[i] - (on ? 1 : 0);
          if (x + 1 < size) lum[i + 1] += (err * 7) / 16;
          if (y + 1 < size) {
            if (x > 0) lum[i + size - 1] += (err * 3) / 16;
            lum[i + size] += (err * 5) / 16;
            if (x + 1 < size) lum[i + size + 1] += err / 16;
          }
          // Lit pixels in Fifi yellow on near-black.
          px[i * 4] = on ? 255 : 14;
          px[i * 4 + 1] = on ? 238 : 15;
          px[i * 4 + 2] = on ? 152 : 17;
          px[i * 4 + 3] = 255;
        }
      }
      ctx.putImageData(data, 0, 0);
    };
  }, []);

  return (
    <button
      type="button"
      onClick={() => setRevealed((r) => !r)}
      onMouseLeave={() => setRevealed(false)}
      className="dither group relative block aspect-square w-full overflow-hidden rounded-[14px] border rule"
      aria-label={revealed ? "Show the dithered portrait" : "Show the photo of Troy"}
      data-revealed={revealed}
    >
      <Image src={src} alt="Yancie Troy Saludo" fill sizes="(max-width: 768px) 60vw, 300px" className="dither-photo object-cover object-[62%_35%]" />
      <canvas ref={canvas} className="dither-canvas absolute inset-0 h-full w-full" aria-hidden="true" />
      <span className="label absolute bottom-2 left-2 rounded bg-black/70 px-1.5 py-0.5 text-[0.62rem] text-white/80">
        {revealed ? "hi 👋" : "peek"}
      </span>
    </button>
  );
}
