"use client";
import { useEffect, useRef } from "react";
export function GoldDust() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let disposed = false;
    let stop: (() => void) | undefined;
    async function update() {
      stop?.();
      stop = undefined;
      if (!el || reduced.matches) return;
      const context = el.getContext("webgl2", {
        alpha: true,
        antialias: false,
        premultipliedAlpha: false,
      });
      if (!context) return;
      try {
        const { mountDust } = await import("./dust");
        if (!disposed && !reduced.matches && !stop) stop = mountDust(el, context);
      } catch (error) {
        console.warn("金色光粒子不可用，保留静态背景", error);
      }
    }
    reduced.addEventListener("change", update);
    update();
    return () => {
      disposed = true;
      reduced.removeEventListener("change", update);
      stop?.();
    };
  }, []);
  return <canvas ref={canvas} aria-hidden="true" />;
}
