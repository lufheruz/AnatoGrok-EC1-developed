"use client";

import { useEffect, useRef, useState } from "react";
import { sounds } from "@/lib/sounds";
import { cn } from "@/lib/utils";

interface QuestionTimerProps {
  /** Segundos totales */
  total?: number;
  /** Se invoca al llegar a 0 */
  onExpire: () => void;
  /** Pausar el contador */
  paused?: boolean;
  /** key para reiniciar el contador al cambiar de pregunta */
  resetKey: string | number;
  size?: number;
}

type Stage = "green" | "yellow" | "red";

/**
 * Cronómetro regresivo animado de 40s con 3 etapas de color:
 *  - verde: 40 → 20s
 *  - amarillo: 20 → 10s
 *  - rojo: 10 → 0s
 * Avanza automáticamente (onExpire) al terminar el tiempo.
 */
export function QuestionTimer({
  total = 40,
  onExpire,
  paused = false,
  resetKey,
  size = 64,
}: QuestionTimerProps) {
  const [remaining, setRemaining] = useState(total);
  const expiredRef = useRef(false);
  const lastTick = useRef<number>(Date.now());

  // Reinicia al cambiar de pregunta
  useEffect(() => {
    setRemaining(total);
    expiredRef.current = false;
    lastTick.current = Date.now();
  }, [resetKey, total]);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      const now = Date.now();
      const dt = (now - lastTick.current) / 1000;
      lastTick.current = now;
      setRemaining((r) => {
        const next = Math.max(0, r - dt);
        if (next <= 0 && !expiredRef.current) {
          expiredRef.current = true;
          clearInterval(id);
          sounds.tickUrgent();
          setTimeout(() => onExpire(), 150);
          return 0;
        }
        // Sonidos de tick por etapa
        const prevStage = getStage(r);
        const nextStage = getStage(next);
        if (prevStage !== nextStage && next === Math.ceil(next)) {
          // cambio de etapa
        }
        if (nextStage === "red" && Math.ceil(next) !== Math.ceil(r)) {
          sounds.tickUrgent();
        } else if (Math.ceil(next) !== Math.ceil(r) && next > 0 && Math.ceil(next) % 5 === 0) {
          sounds.tick();
        }
        return next;
      });
    }, 200);
    return () => clearInterval(id);
  }, [paused, onExpire]);

  const stage: Stage = getStage(remaining);
  const colors: Record<Stage, { ring: string; text: string; glow: string }> = {
    green: {
      ring: "oklch(0.78 0.18 150)",
      text: "oklch(0.85 0.16 150)",
      glow: "oklch(0.78 0.18 150 / 60%)",
    },
    yellow: {
      ring: "oklch(0.82 0.17 90)",
      text: "oklch(0.9 0.15 90)",
      glow: "oklch(0.82 0.17 90 / 60%)",
    },
    red: {
      ring: "oklch(0.7 0.22 25)",
      text: "oklch(0.8 0.2 25)",
      glow: "oklch(0.7 0.22 25 / 70%)",
    },
  };

  const radius = size / 2 - 6;
  const circumference = 2 * Math.PI * radius;
  const progress = remaining / total;
  const offset = circumference * (1 - progress);

  return (
    <div
      className="relative flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="oklch(0.4 0.08 190 / 20%)"
          strokeWidth="4"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={colors[stage].ring}
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          style={{
            transition: "stroke-dashoffset 0.2s linear, stroke 0.4s ease",
            filter: `drop-shadow(0 0 6px ${colors[stage].glow})`,
          }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span
          className={cn(
            "font-mono font-black leading-none",
            stage === "red" && "neon-pulse"
          )}
          style={{
            color: colors[stage].text,
            fontSize: size * 0.3,
            textShadow: `0 0 8px ${colors[stage].glow}`,
          }}
        >
          {Math.ceil(remaining)}
        </span>
      </div>
    </div>
  );
}

function getStage(s: number): Stage {
  if (s > 20) return "green";
  if (s > 10) return "yellow";
  return "red";
}
