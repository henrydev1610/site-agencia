"use client";

import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

type MeshPoint = {
  x0: number;
  y0: number;
  x: number;
  y: number;
};

const INTERACTION_RADIUS = 150;

export function HeroInteractiveCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    const context = canvas.getContext("2d", { alpha: true });
    if (!context) {
      return;
    }

    const points: MeshPoint[] = [];
    let rows = 0;
    let cols = 0;
    let rafId = 0;
    let width = 0;
    let height = 0;
    let spacingX = 28;
    let spacingY = 28;

    const pointer = {
      x: -9999,
      y: -9999,
      active: false
    };

    const getDensity = () => {
      if (window.innerWidth < 640) {
        return 42;
      }

      if (window.innerWidth < 1024) {
        return 34;
      }

      return 28;
    };

    const setup = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);

      const ratio = Math.min(window.devicePixelRatio || 1, 1.8);
      canvas.width = Math.floor(width * ratio);
      canvas.height = Math.floor(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);

      const density = getDensity();
      spacingX = density;
      spacingY = density;

      cols = Math.ceil(width / spacingX) + 1;
      rows = Math.ceil(height / spacingY) + 1;

      points.length = 0;
      for (let row = 0; row < rows; row += 1) {
        for (let col = 0; col < cols; col += 1) {
          const x0 = col * spacingX;
          const y0 = row * spacingY;
          const jitter = Math.sin((row + 1) * (col + 1) * 0.013) * 1.4;
          points.push({
            x0,
            y0,
            x: x0 + jitter,
            y: y0 - jitter
          });
        }
      }
    };

    const onPointerMove = (event: MouseEvent | TouchEvent) => {
      const rect = canvas.getBoundingClientRect();
      const point = "touches" in event ? event.touches[0] : event;

      if (!point) {
        return;
      }

      pointer.x = point.clientX - rect.left;
      pointer.y = point.clientY - rect.top;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const draw = () => {
      context.clearRect(0, 0, width, height);

      const radius = INTERACTION_RADIUS;
      const radiusSq = radius * radius;
      const repelStrength = reducedMotion ? 12 : 28;
      const spring = reducedMotion ? 0.14 : 0.1;

      for (let index = 0; index < points.length; index += 1) {
        const point = points[index];
        let targetX = point.x0;
        let targetY = point.y0;

        if (pointer.active) {
          const dx = point.x0 - pointer.x;
          const dy = point.y0 - pointer.y;
          const distanceSq = dx * dx + dy * dy;

          if (distanceSq < radiusSq) {
            const distance = Math.sqrt(distanceSq) || 1;
            const strength = (1 - distance / radius) ** 2;
            targetX += (dx / distance) * strength * repelStrength;
            targetY += (dy / distance) * strength * repelStrength;
          }
        }

        point.x += (targetX - point.x) * spring;
        point.y += (targetY - point.y) * spring;
      }

      context.strokeStyle = "rgba(126, 158, 136, 0.11)";
      context.lineWidth = 1;
      context.beginPath();

      for (let row = 0; row < rows; row += 1) {
        for (let col = 0; col < cols; col += 1) {
          const current = points[row * cols + col];
          if (!current) {
            continue;
          }

          if (col + 1 < cols) {
            const right = points[row * cols + col + 1];
            if (right) {
              context.moveTo(current.x, current.y);
              context.lineTo(right.x, right.y);
            }
          }

          if (row + 1 < rows) {
            const below = points[(row + 1) * cols + col];
            if (below) {
              context.moveTo(current.x, current.y);
              context.lineTo(below.x, below.y);
            }
          }
        }
      }

      context.stroke();

      context.fillStyle = "rgba(255, 255, 255, 0.08)";
      for (let index = 0; index < points.length; index += 1) {
        const point = points[index];
        context.fillRect(point.x - 0.75, point.y - 0.75, 1.5, 1.5);
      }

      rafId = window.requestAnimationFrame(draw);
    };

    setup();
    draw();

    window.addEventListener("resize", setup);
    window.addEventListener("mousemove", onPointerMove, { passive: true });
    window.addEventListener("touchmove", onPointerMove, { passive: true });
    window.addEventListener("mouseleave", onPointerLeave);
    window.addEventListener("touchend", onPointerLeave, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", setup);
      window.removeEventListener("mousemove", onPointerMove);
      window.removeEventListener("touchmove", onPointerMove);
      window.removeEventListener("mouseleave", onPointerLeave);
      window.removeEventListener("touchend", onPointerLeave);
    };
  }, [reducedMotion]);

  return <canvas ref={canvasRef} aria-hidden className="hero-canvas pointer-events-none absolute inset-0 h-full w-full" />;
}
