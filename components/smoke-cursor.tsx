"use client";

import { useEffect, useRef } from "react";

/**
 * Cursor de humo: estela suave azul/naranja que sigue al mouse.
 *
 * Decisiones de performance y accesibilidad:
 * - Un solo <canvas> fijo, sin dependencias.
 * - El bucle de animación solo corre mientras hay humo visible (se apaga solo).
 * - Límite de partículas y resolución (devicePixelRatio máx. 1.5).
 * - Desactivado en pantallas táctiles y con "reducir movimiento".
 * - pointer-events: none → nunca bloquea clics.
 */

type Puff = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  grow: number;
  life: number;
  maxLife: number;
  color: [number, number, number];
};

const BLUE: [number, number, number] = [61, 139, 255];
const ORANGE: [number, number, number] = [242, 106, 16];
const CYAN: [number, number, number] = [60, 200, 255];
const MAX_PUFFS = 140;

export function SmokeCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const canvas = canvasRef.current;
    if (!finePointer || reduced || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const puffs: Puff[] = [];
    let raf = 0;
    let running = false;
    let last = performance.now();
    let lastX = -1;
    let lastY = -1;
    let toggle = 0;

    const spawn = (x: number, y: number, dx: number, dy: number) => {
      const speed = Math.min(Math.hypot(dx, dy), 40);
      const count = speed > 12 ? 2 : 1;
      for (let i = 0; i < count; i++) {
        toggle++;
        // Mayormente azul, con toques naranjas cuando el movimiento es rápido
        const color = speed > 18 && toggle % 3 === 0 ? ORANGE : toggle % 5 === 0 ? ORANGE : BLUE;
        puffs.push({
          x: x + (Math.random() - 0.5) * 6,
          y: y + (Math.random() - 0.5) * 6,
          vx: dx * 0.04 + (Math.random() - 0.5) * 0.35,
          vy: dy * 0.04 - 0.25 - Math.random() * 0.35, // el humo sube
          r: 6 + Math.random() * 6,
          grow: 0.45 + Math.random() * 0.35,
          life: 0,
          maxLife: 900 + Math.random() * 700,
          color,
        });
      }
      if (puffs.length > MAX_PUFFS) puffs.splice(0, puffs.length - MAX_PUFFS);
      if (!running) {
        running = true;
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    let isDark = document.documentElement.classList.contains("dark");
    const themeObserver = new MutationObserver(() => {
      isDark = document.documentElement.classList.contains("dark");
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    const tick = (now: number) => {
      const dt = Math.min(now - last, 50);
      last = now;
      ctx.clearRect(0, 0, canvas.width / dpr, canvas.height / dpr);

      for (let i = puffs.length - 1; i >= 0; i--) {
        const p = puffs[i];
        p.life += dt;
        if (p.life >= p.maxLife) {
          puffs.splice(i, 1);
          continue;
        }
        const t = p.life / p.maxLife;
        p.x += p.vx * (dt / 16);
        p.y += p.vy * (dt / 16);
        p.vx *= 0.985;
        p.vy *= 0.985;
        p.r += p.grow * (dt / 16);

        // Aparece rápido y se desvanece lento. En oscuro el humo "brilla" (blend screen) y necesita más opacidad.
        const alpha = (t < 0.15 ? t / 0.15 : 1 - (t - 0.15) / 0.85) * (isDark ? 0.22 : 0.16);
        const [r, g, b] = isDark && p.color === BLUE ? CYAN : p.color;
        const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
        grad.addColorStop(0, `rgba(${r},${g},${b},${alpha})`);
        grad.addColorStop(0.5, `rgba(${r},${g},${b},${alpha * 0.45})`);
        grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (puffs.length) raf = requestAnimationFrame(tick);
      else running = false;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const dx = lastX < 0 ? 0 : e.clientX - lastX;
      const dy = lastY < 0 ? 0 : e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      if (Math.abs(dx) + Math.abs(dy) < 2) return;
      spawn(e.clientX, e.clientY, dx, dy);
    };

    const onLeave = () => {
      lastX = -1;
      lastY = -1;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      themeObserver.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-40 h-screen w-screen mix-blend-multiply dark:mix-blend-screen"
    />
  );
}
