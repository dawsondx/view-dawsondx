"use client";

import { useEffect, useRef } from "react";

interface EmberParticle {
  x: number;
  y: number;
  depth: number;
  size: number;
  speedY: number;
  driftAmp: number;
  driftSpeed: number;
  phase: number;
  breathSpeed: number;
  breathPhase: number;
  baseAlpha: number;
  toneIndex: number;
}

const EMBER_COUNT = 48;
const FRAME_INTERVAL_MS = 32;
const SPRITE_SIZE = 48;

const EMBER_TONES: ReadonlyArray<readonly [number, number, number]> = [
  [255, 193, 106], // Warm amber (--gold)
  [229, 149, 70], // Deep copper-amber
  [255, 224, 168], // Soft cream-gold
];

function createGlowSprite(rgb: readonly [number, number, number]): HTMLCanvasElement {
  const sprite = document.createElement("canvas");
  sprite.width = SPRITE_SIZE;
  sprite.height = SPRITE_SIZE;
  const ctx = sprite.getContext("2d");
  if (!ctx) return sprite;

  const half = SPRITE_SIZE / 2;
  const [r, g, b] = rgb;
  const gradient = ctx.createRadialGradient(half, half, 0, half, half, half);
  gradient.addColorStop(0, `rgba(255, 246, 224, 0.95)`);
  gradient.addColorStop(0.18, `rgba(${r}, ${g}, ${b}, 0.72)`);
  gradient.addColorStop(0.45, `rgba(${r}, ${g}, ${b}, 0.22)`);
  gradient.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);

  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, SPRITE_SIZE, SPRITE_SIZE);
  return sprite;
}

function createParticles(): EmberParticle[] {
  const particles: EmberParticle[] = [];
  for (let i = 0; i < EMBER_COUNT; i += 1) {
    const depth = 0.25 + Math.random() * 0.75;
    // Gently bias roughly half of particles toward the upper-left darkroom lamp spill.
    const biasedX = i % 2 === 0 ? Math.pow(Math.random(), 1.35) : Math.random();
    particles.push({
      x: biasedX,
      y: (i + Math.random()) / EMBER_COUNT,
      depth,
      size: 6 + depth * 11,
      speedY: 0.0055 + depth * 0.0095,
      driftAmp: 7 + depth * 15,
      driftSpeed: 0.2 + Math.random() * 0.35,
      phase: Math.random() * Math.PI * 2,
      breathSpeed: 0.35 + Math.random() * 0.55,
      breathPhase: Math.random() * Math.PI * 2,
      baseAlpha: 0.16 + depth * 0.34,
      toneIndex: i % EMBER_TONES.length,
    });
  }
  return particles;
}

export function NightEmbers() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const desktopQuery = window.matchMedia("(min-width: 901px)");
    const motionQuery = window.matchMedia("(prefers-reduced-motion: no-preference)");

    let stop: (() => void) | undefined;

    function mount(): () => void {
      const target = canvasRef.current;
      if (!target) return () => {};
      const ctx = target.getContext("2d");
      if (!ctx) return () => {};

      const sprites = EMBER_TONES.map((tone) => createGlowSprite(tone));
      const particles = createParticles();

      let width = 0;
      let height = 0;
      let dpr = 1;
      let playing = false;
      let visible = false;
      let frameId = 0;
      let lastDraw = 0;
      let prevTime = 0;
      let elapsed = 0;

      const pointer = { x: 0, y: 0 };
      const focus = { x: 0, y: 0 };

      function resize() {
        if (!target || !ctx) return;
        const rect = target.getBoundingClientRect();
        width = Math.max(1, rect.width);
        height = Math.max(1, rect.height);
        dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        target.width = Math.round(width * dpr);
        target.height = Math.round(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }

      function onPointerMove(event: PointerEvent) {
        if (window.innerWidth <= 0 || window.innerHeight <= 0) return;
        pointer.x = (event.clientX / window.innerWidth) * 2 - 1;
        pointer.y = (event.clientY / window.innerHeight) * 2 - 1;
      }

      function draw(now: number) {
        if (!playing || !ctx) return;

        if (now - lastDraw >= FRAME_INTERVAL_MS) {
          const dt = prevTime > 0 ? Math.min((now - prevTime) / 1000, 0.1) : 0.032;
          prevTime = now;
          lastDraw = now;
          elapsed += dt;

          focus.x += (pointer.x - focus.x) * 0.05;
          focus.y += (pointer.y - focus.y) * 0.05;

          ctx.clearRect(0, 0, width, height);
          ctx.globalCompositeOperation = "lighter";

          for (const particle of particles) {
            particle.y -= particle.speedY * dt;
            if (particle.y < -0.05) {
              particle.y = 1.05;
              particle.x = Math.random();
            }

            const verticalFade = Math.sin(Math.min(1, Math.max(0, particle.y)) * Math.PI);
            const breath = 0.45 + 0.55 * Math.sin(elapsed * particle.breathSpeed + particle.breathPhase);
            const alpha = particle.baseAlpha * verticalFade * breath;
            if (alpha <= 0.01) continue;

            const parallax = particle.depth - 0.45;
            const sway = Math.sin(elapsed * particle.driftSpeed + particle.phase) * particle.driftAmp;
            const drawX = particle.x * width + sway + focus.x * parallax * 26;
            const drawY = particle.y * height + focus.y * parallax * 16;
            const sprite = sprites[particle.toneIndex];
            const halfSize = particle.size * 0.5;

            ctx.globalAlpha = alpha;
            ctx.drawImage(sprite, drawX - halfSize, drawY - halfSize, particle.size, particle.size);
          }

          ctx.globalAlpha = 1;
          ctx.globalCompositeOperation = "source-over";
        }

        frameId = window.requestAnimationFrame(draw);
      }

      function syncPlayback() {
        const shouldRun = visible && !document.hidden;
        if (shouldRun === playing) return;
        playing = shouldRun;
        if (shouldRun) {
          prevTime = 0;
          frameId = window.requestAnimationFrame(draw);
        } else {
          window.cancelAnimationFrame(frameId);
          frameId = 0;
        }
      }

      resize();

      const resizeObserver = new ResizeObserver(resize);
      resizeObserver.observe(target);

      const intersectionObserver = new IntersectionObserver(([entry]) => {
        visible = Boolean(entry?.isIntersecting);
        syncPlayback();
      });
      intersectionObserver.observe(target);

      window.addEventListener("pointermove", onPointerMove, { passive: true });
      document.addEventListener("visibilitychange", syncPlayback);

      return () => {
        playing = false;
        window.cancelAnimationFrame(frameId);
        window.removeEventListener("pointermove", onPointerMove);
        document.removeEventListener("visibilitychange", syncPlayback);
        resizeObserver.disconnect();
        intersectionObserver.disconnect();
        ctx.clearRect(0, 0, width, height);
      };
    }

    function update() {
      stop?.();
      stop = undefined;
      if (desktopQuery.matches && motionQuery.matches) {
        stop = mount();
      }
    }

    desktopQuery.addEventListener("change", update);
    motionQuery.addEventListener("change", update);
    update();

    return () => {
      desktopQuery.removeEventListener("change", update);
      motionQuery.removeEventListener("change", update);
      stop?.();
    };
  }, []);

  return <canvas ref={canvasRef} className="night-embers" aria-hidden="true" />;
}
