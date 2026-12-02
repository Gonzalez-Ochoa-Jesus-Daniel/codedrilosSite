"use client";

import { useEffect, useRef } from "react";

// Animated dot grid. Reacts to the pointer, pauses when the tab is hidden.
export function DotField({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)")
      .matches;

    let width = 0;
    let height = 0;
    let frame = 0;
    const pointer = { x: 0, y: 0, active: false };

    const GAP = 26;
    const REACH = 130;
    const BASE_RADIUS = 1.15;

    const resize = () => {
      // Cap DPR at 2, anything above is wasted pixels.
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * ratio));
      canvas.height = Math.max(1, Math.floor(height * ratio));
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    };

    const paint = (time: number) => {
      ctx.clearRect(0, 0, width, height);

      for (let y = GAP / 2; y < height; y += GAP) {
        for (let x = GAP / 2; x < width; x += GAP) {
          // Idle wave so the grid moves without a pointer.
          const wave =
            Math.sin(x * 0.014 + y * 0.02 + time * 0.0011) * 0.5 + 0.5;

          let scale = 0.55 + wave * 0.45;
          let alpha = 0.16 + wave * 0.12;
          let warmth = 0; // violet -> cyan near the pointer

          if (pointer.active) {
            const dx = x - pointer.x;
            const dy = y - pointer.y;
            const distance = Math.hypot(dx, dy);

            if (distance < REACH) {
              // Squared falloff = softer edge.
              const pull = (1 - distance / REACH) ** 2;
              scale += pull * 2.4;
              alpha += pull * 0.7;
              warmth = pull;
            }
          }

          const red = Math.round(157 + (54 - 157) * warmth);
          const green = Math.round(123 + (228 - 123) * warmth);
          const blue = Math.round(255 + (242 - 255) * warmth);

          ctx.beginPath();
          ctx.arc(x, y, BASE_RADIUS * scale, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${red}, ${green}, ${blue}, ${alpha})`;
          ctx.fill();
        }
      }
    };

    const loop = (time: number) => {
      paint(time);
      frame = requestAnimationFrame(loop);
    };

    const start = () => {
      if (frame || reduced) return;
      frame = requestAnimationFrame(loop);
    };

    const stop = () => {
      if (!frame) return;
      cancelAnimationFrame(frame);
      frame = 0;
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onVisibility = () => {
      if (document.hidden) stop();
      else start();
    };

    resize();
    if (reduced) {
      // Reduced motion: draw once, no loop.
      paint(0);
    } else {
      start();
    }

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      stop();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className={`pointer-events-none ${className ?? ""}`}
    />
  );
}
