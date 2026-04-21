"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

type LineMesh = {
  baseX: number;
  yValues: Float32Array;
  currentX: Float32Array;
  positions: Float32Array;
  geometry: THREE.BufferGeometry;
  line: THREE.Line;
  seed: number;
  seed2: number;
};

const BASE_BACKGROUND = 0x111111;
const LINE_COLOR = new THREE.Color("#d9dddb");

const getMeshConfig = (width: number) => {
  if (width < 640) {
    return { lineCount: 34, pointsPerLine: 92, radiusPx: 122, dpr: 1.2 };
  }

  if (width < 1024) {
    return { lineCount: 48, pointsPerLine: 108, radiusPx: 138, dpr: 1.4 };
  }

  return { lineCount: 68, pointsPerLine: 132, radiusPx: 162, dpr: 1.65 };
};

export function HeroInteractiveBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return;
    }

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
      powerPreference: "high-performance"
    });

    renderer.setClearColor(BASE_BACKGROUND, 1);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, -10, 10);
    camera.position.z = 1;

    const lines: LineMesh[] = [];

    const pointerTarget = new THREE.Vector2(0, 0);
    const pointerCurrent = new THREE.Vector2(0, 0);

    let width = 1;
    let height = 1;
    let pointerActive = false;
    let interactionLevel = 0;
    let interactionRadiusSq = 1;
    let rafId = 0;

    const clearLines = () => {
      for (let index = 0; index < lines.length; index += 1) {
        const item = lines[index];
        scene.remove(item.line);
        item.geometry.dispose();
      }
      lines.length = 0;
    };

    const buildLines = () => {
      clearLines();

      const { lineCount, pointsPerLine } = getMeshConfig(width);
      const spacing = width / (lineCount - 1);
      const minY = -height * 0.5;
      const maxY = height * 0.5;
      const stepY = (maxY - minY) / (pointsPerLine - 1);

      const material = new THREE.LineBasicMaterial({
        color: LINE_COLOR,
        transparent: true,
        opacity: 0.2,
        blending: THREE.NormalBlending,
        depthWrite: false,
        depthTest: false
      });

      for (let lineIndex = 0; lineIndex < lineCount; lineIndex += 1) {
        const baseX = -width * 0.5 + lineIndex * spacing;
        const yValues = new Float32Array(pointsPerLine);
        const currentX = new Float32Array(pointsPerLine);
        const positions = new Float32Array(pointsPerLine * 3);

        for (let pointIndex = 0; pointIndex < pointsPerLine; pointIndex += 1) {
          const y = minY + pointIndex * stepY;
          yValues[pointIndex] = y;
          currentX[pointIndex] = baseX;

          const i3 = pointIndex * 3;
          positions[i3] = baseX;
          positions[i3 + 1] = y;
          positions[i3 + 2] = 0;
        }

        const geometry = new THREE.BufferGeometry();
        geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

        const line = new THREE.Line(geometry, material);
        scene.add(line);

        lines.push({
          baseX,
          yValues,
          currentX,
          positions,
          geometry,
          line,
          seed: lineIndex * 0.37,
          seed2: lineIndex * 0.21
        });
      }
    };

    const updateCamera = () => {
      camera.left = -width * 0.5;
      camera.right = width * 0.5;
      camera.top = height * 0.5;
      camera.bottom = -height * 0.5;
      camera.updateProjectionMatrix();
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);

      const config = getMeshConfig(width);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, config.dpr));
      renderer.setSize(width, height, false);

      interactionRadiusSq = config.radiusPx * config.radiusPx;

      updateCamera();
      buildLines();
    };

    const setPointerFromClient = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;

      const isInside = x >= 0 && x <= rect.width && y >= 0 && y <= rect.height;
      pointerActive = isInside;

      if (!isInside) {
        return;
      }

      pointerTarget.set(x - width * 0.5, height * 0.5 - y);
    };

    const onPointerMove = (event: PointerEvent) => {
      setPointerFromClient(event.clientX, event.clientY);
    };

    const onTouchMove = (event: TouchEvent) => {
      const touch = event.touches[0];
      if (!touch) {
        return;
      }

      setPointerFromClient(touch.clientX, touch.clientY);
    };

    const onPointerLeave = () => {
      pointerActive = false;
    };

    const clock = new THREE.Clock();

    const render = () => {
      const time = clock.getElapsedTime();

      pointerCurrent.lerp(pointerTarget, pointerActive ? 0.19 : 0.06);
      interactionLevel += ((pointerActive ? 1 : 0) - interactionLevel) * 0.085;

      for (let lineIndex = 0; lineIndex < lines.length; lineIndex += 1) {
        const lineMesh = lines[lineIndex];

        for (let pointIndex = 0; pointIndex < lineMesh.yValues.length; pointIndex += 1) {
          const y = lineMesh.yValues[pointIndex];

          const wavePrimary = Math.sin(y * 0.013 + time * 0.19 + lineMesh.seed) * 2.8;
          const waveSecondary = Math.sin(y * 0.028 - time * 0.13 + lineMesh.seed2) * 1.5;
          const baseOffset = wavePrimary + waveSecondary;

          const baseX = lineMesh.baseX + baseOffset;
          const dx = baseX - pointerCurrent.x;
          const dy = y - pointerCurrent.y;
          const distSq = dx * dx + dy * dy;

          let influence = 0;
          if (distSq < interactionRadiusSq) {
            influence = Math.exp(-distSq / interactionRadiusSq) * interactionLevel;
          }

          const repel = (dx / (Math.sqrt(distSq) + 1)) * influence * 34;
          const localCurve = Math.sin(dy * 0.035 + time * 0.9 + lineMesh.seed) * influence * 7.5;

          const targetX = baseX + repel + localCurve;
          lineMesh.currentX[pointIndex] += (targetX - lineMesh.currentX[pointIndex]) * 0.095;

          const i3 = pointIndex * 3;
          lineMesh.positions[i3] = lineMesh.currentX[pointIndex];
          lineMesh.positions[i3 + 1] = y;
        }

        lineMesh.geometry.attributes.position.needsUpdate = true;
      }

      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(render);
    };

    resize();

    if (reducedMotion) {
      renderer.render(scene, camera);
    } else {
      rafId = window.requestAnimationFrame(render);
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      window.addEventListener("pointerleave", onPointerLeave);
      window.addEventListener("touchmove", onTouchMove, { passive: true });
      window.addEventListener("touchend", onPointerLeave, { passive: true });
    }

    window.addEventListener("resize", resize);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onPointerLeave);

      clearLines();
      renderer.dispose();
    };
  }, [reducedMotion]);

  return (
    <div className="absolute inset-0 z-0 h-full w-full overflow-hidden" aria-hidden>
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}
