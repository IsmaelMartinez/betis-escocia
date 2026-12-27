"use client";

import { useEffect, useRef } from "react";

interface Flake {
  x: number;
  y: number;
  radius: number;
  speed: number;
  phase: number;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  age: number;
  color: string;
}

const SPARK_LIFE = 1.6; // seconds
// Icy blue, so the flakes show on the white cards as well as on the tartan.
const SNOW_COLOR = "#cfe1f5";
// Tartán bético green, blue and purple, and Betis gold.
const SPARK_COLORS = ["#00954c", "#0065bd", "#6b2c91", "#d4af37"];

const random = (min: number, max: number) => min + Math.random() * (max - min);

/**
 * Light snow over the page, with small fireworks when asked. It sits under
 * the sticky header and lets every tap and click through. The bursts are
 * small, seconds apart and never flash the screen.
 */
export default function FestiveEffects({ fireworks }: { fireworks: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let width = 0;
    let height = 0;
    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * ratio;
      canvas.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const flakes: Flake[] = Array.from(
      { length: Math.min(70, Math.round((width * height) / 14_000)) },
      () => ({
        x: random(0, width),
        y: random(0, height),
        radius: random(1.5, 4),
        speed: random(25, 60),
        phase: random(0, Math.PI * 2),
      }),
    );
    let sparks: Spark[] = [];
    let nextBurst = 0.8;

    const burst = () => {
      const x = random(width * 0.12, width * 0.88);
      const y = random(height * 0.18, height * 0.5);
      const color =
        SPARK_COLORS[Math.floor(Math.random() * SPARK_COLORS.length)];
      const count = 48;
      for (let i = 0; i < count; i++) {
        const angle = (i / count) * Math.PI * 2;
        // An outer ring and a smaller inner one.
        const speed = i % 3 === 0 ? random(50, 80) : random(120, 150);
        sparks.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          age: 0,
          color,
        });
      }
    };

    let last: number | null = null;
    let frame = requestAnimationFrame(function draw(now) {
      // Cap the step so nothing jumps after the tab was in the background.
      const dt = last === null ? 0 : Math.min((now - last) / 1000, 0.05);
      last = now;
      ctx.clearRect(0, 0, width, height);

      ctx.fillStyle = SNOW_COLOR;
      for (const flake of flakes) {
        flake.y += flake.speed * dt;
        flake.phase += dt;
        if (flake.y > height + 5) {
          flake.y = -5;
          flake.x = random(0, width);
        }
        ctx.beginPath();
        ctx.arc(
          flake.x + Math.sin(flake.phase) * 12,
          flake.y,
          flake.radius,
          0,
          Math.PI * 2,
        );
        ctx.fill();
      }

      if (fireworks) {
        nextBurst -= dt;
        if (nextBurst <= 0) {
          burst();
          nextBurst = random(1.5, 3);
        }
        // The white edge keeps the brand colours visible on the tartan.
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = 1.5;
        sparks = sparks.filter((spark) => spark.age < SPARK_LIFE);
        for (const spark of sparks) {
          spark.age += dt;
          spark.vx *= 1 - 0.9 * dt;
          spark.vy = spark.vy * (1 - 0.9 * dt) + 45 * dt;
          spark.x += spark.vx * dt;
          spark.y += spark.vy * dt;
          ctx.globalAlpha = Math.max(0, 1 - (spark.age / SPARK_LIFE) ** 2);
          ctx.fillStyle = spark.color;
          ctx.beginPath();
          ctx.arc(spark.x, spark.y, 3, 0, Math.PI * 2);
          ctx.stroke();
          ctx.fill();
        }
        ctx.globalAlpha = 1;
      }

      frame = requestAnimationFrame(draw);
    });

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, [fireworks]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-testid="festive-effects"
      className="pointer-events-none fixed inset-0 z-40 h-full w-full"
    />
  );
}
