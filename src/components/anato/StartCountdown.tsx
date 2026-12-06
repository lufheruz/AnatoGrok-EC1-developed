"use client";

import { useEffect, useState } from "react";
import { sounds } from "@/lib/sounds";

interface StartCountdownProps {
  onDone: () => void;
  seconds?: number;
}

/**
 * Cuenta regresiva inicial animada (5 segundos) con círculo neón cian que disminuye.
 */
export function StartCountdown({ onDone, seconds = 5 }: StartCountdownProps) {
  const [n, setN] = useState(seconds);

  useEffect(() => {
    if (n <= 0) {
      sounds.go();
      const t = setTimeout(onDone, 350);
      return () => clearTimeout(t);
    }
    sounds.countdown(n);
    const t = setTimeout(() => setN((v) => v - 1), 1000);
    return () => clearTimeout(t);
  }, [n, onDone]);

  const radius = 120;
  const circumference = 2 * Math.PI * radius;
  const progress = n / seconds;
  const offset = circumference * (1 - progress);

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[oklch(0.07_0.02_200)]/95 backdrop-blur-md">
      <div className="relative">
        <svg width="300" height="300" viewBox="0 0 300 300" className="max-w-[80vw] max-h-[60vh]">
          <defs>
            <linearGradient id="cdGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="oklch(0.9 0.17 190)" />
              <stop offset="100%" stopColor="oklch(0.75 0.16 165)" />
            </linearGradient>
            <filter id="cdGlow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur stdDeviation="6" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          {/* anillo base */}
          <circle
            cx="150"
            cy="150"
            r={radius}
            fill="none"
            stroke="oklch(0.4 0.08 190 / 25%)"
            strokeWidth="6"
          />
          {/* anillo de progreso que disminuye */}
          <circle
            cx="150"
            cy="150"
            r={radius}
            fill="none"
            stroke="url(#cdGrad)"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            transform="rotate(-90 150 150)"
            filter="url(#cdGlow)"
            style={{ transition: "stroke-dashoffset 1s linear" }}
          />
          {/* ticks */}
          {Array.from({ length: 60 }).map((_, i) => {
            const a = (i / 60) * Math.PI * 2;
            const r1 = radius + 14;
            const r2 = radius + (i % 5 === 0 ? 22 : 18);
            return (
              <line
                key={i}
                x1={150 + Math.cos(a) * r1}
                y1={150 + Math.sin(a) * r1}
                x2={150 + Math.cos(a) * r2}
                y2={150 + Math.sin(a) * r2}
                stroke="oklch(0.6 0.1 190 / 35%)"
                strokeWidth={i % 5 === 0 ? 1.2 : 0.5}
              />
            );
          })}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-[10px] font-mono tracking-[0.4em] text-[oklch(0.7_0.12_190)]">
            INICIANDO EXAMEN
          </span>
          <span
            key={n}
            className="animate-count neon-text font-mono text-[120px] font-black leading-none"
            style={{ filter: "drop-shadow(0 0 24px oklch(0.85 0.17 190 / 70%))" }}
          >
            {n === 0 ? "GO" : n}
          </span>
          <span className="text-xs font-mono text-[oklch(0.6_0.1_190)]">
            Preparando preguntas…
          </span>
        </div>
      </div>
    </div>
  );
}
