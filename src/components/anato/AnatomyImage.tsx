"use client";

import { memo } from "react";
import type { PlatePoint, Topic } from "@/lib/anatomy-data";

interface AnatomyImageProps {
  topic: Topic;
  points: PlatePoint[];
  highlightLetter?: string;
  showLabels?: boolean;
  className?: string;
}

/**
 * Ilustración anatómica estilizada en neón.
 * Genera un diagrama base según el tema (hombro/brazo/antebrazo) y superpone
 * los puntos etiquetados (a, b, c). Representa las imágenes del Drive.
 */
function AnatomyImageBase({
  topic,
  points,
  highlightLetter,
  showLabels = true,
  className,
}: AnatomyImageProps) {
  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="xMidYMid meet"
      className={className}
      role="img"
      aria-label={`Ilustración anatómica de ${topic}`}
    >
      <defs>
        <radialGradient id="bgGlow" cx="50%" cy="40%" r="70%">
          <stop offset="0%" stopColor="oklch(0.3 0.1 190 / 35%)" />
          <stop offset="100%" stopColor="transparent" />
        </radialGradient>
        <linearGradient id="boneGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="oklch(0.4 0.06 190)" />
          <stop offset="100%" stopColor="oklch(0.22 0.04 195)" />
        </linearGradient>
        <filter id="neonBlur" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="0.8" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <rect x="0" y="0" width="100" height="100" fill="url(#bgGlow)" />
      {/* grid sutil */}
      <g stroke="oklch(0.5 0.08 190 / 10%)" strokeWidth="0.15">
        {Array.from({ length: 10 }).map((_, i) => (
          <line key={`v${i}`} x1={i * 10} y1="0" x2={i * 10} y2="100" />
        ))}
        {Array.from({ length: 10 }).map((_, i) => (
          <line key={`h${i}`} x1="0" y1={i * 10} x2="100" y2={i * 10} />
        ))}
      </g>

      {topic === "HOMBRO_Y_AXILA" && <ShoulderSkeleton />}
      {topic === "BRAZO" && <ArmSkeleton />}
      {topic === "ANTEBRAZO" && <ForearmSkeleton />}

      {/* Puntos etiquetados */}
      {points.map((p) => {
        const isHi = p.letter === highlightLetter;
        const color = isHi ? "oklch(0.85 0.2 50)" : "oklch(0.85 0.17 190)";
        return (
          <g key={p.letter} filter="url(#neonBlur)">
            {isHi && (
              <circle cx={p.x} cy={p.y} r="5.5" fill="none" stroke={color} strokeWidth="0.5" opacity="0.6">
                <animate attributeName="r" values="4;6.5;4" dur="1.6s" repeatCount="indefinite" />
                <animate attributeName="opacity" values="0.7;0.2;0.7" dur="1.6s" repeatCount="indefinite" />
              </circle>
            )}
            <circle
              cx={p.x}
              cy={p.y}
              r={isHi ? 3 : 2.2}
              fill={isHi ? "oklch(0.9 0.18 55)" : "oklch(0.82 0.16 190)"}
              stroke={color}
              strokeWidth="0.6"
            />
            <text
              x={p.x}
              y={p.y + 1.2}
              textAnchor="middle"
              fontSize="3.4"
              fontWeight="800"
              fill={isHi ? "oklch(0.15 0.02 200)" : "oklch(0.1 0.02 200)"}
              fontFamily="var(--font-geist-mono), monospace"
            >
              {p.letter.toUpperCase()}
            </text>
            {showLabels && (
              <text
                x={p.x}
                y={p.y - 4}
                textAnchor="middle"
                fontSize="2.4"
                fill={isHi ? "oklch(0.9 0.16 55)" : "oklch(0.8 0.12 190 / 85%)"}
                fontFamily="var(--font-geist-sans), sans-serif"
              >
                {p.label}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

function ShoulderSkeleton() {
  return (
    <g filter="url(#neonBlur)">
      {/* Clavícula */}
      <path d="M22 28 Q40 22 58 30" fill="none" stroke="oklch(0.75 0.12 190)" strokeWidth="2.2" strokeLinecap="round" />
      {/* Escápula */}
      <path
        d="M40 24 Q60 22 66 38 Q64 52 50 54 Q40 50 38 38 Z"
        fill="url(#boneGrad)"
        stroke="oklch(0.7 0.13 190)"
        strokeWidth="1.4"
        opacity="0.85"
      />
      {/* Espina de la escápula */}
      <path d="M40 34 Q56 32 66 40" fill="none" stroke="oklch(0.8 0.14 190)" strokeWidth="1.2" />
      {/* Acromion */}
      <circle cx="64" cy="36" r="2" fill="oklch(0.7 0.13 190)" />
      {/* Coracoides */}
      <path d="M52 34 Q53 40 50 43" fill="none" stroke="oklch(0.75 0.13 190)" strokeWidth="1.2" />
      {/* Húmero proximal */}
      <path d="M62 38 Q66 50 64 64" fill="none" stroke="oklch(0.72 0.12 190)" strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="63" cy="40" r="3.2" fill="url(#boneGrad)" stroke="oklch(0.72 0.12 190)" strokeWidth="1" />
      {/* Costilla indicación */}
      <path d="M20 50 Q40 56 60 52" fill="none" stroke="oklch(0.5 0.08 190 / 55%)" strokeWidth="1" strokeDasharray="2 2" />
      {/* Trapecio silueta */}
      <path d="M30 22 Q50 16 70 24" fill="none" stroke="oklch(0.6 0.1 190 / 45%)" strokeWidth="1" />
      {/* Deltoides silueta */}
      <path d="M58 32 Q72 44 66 60" fill="none" stroke="oklch(0.6 0.1 190 / 45%)" strokeWidth="1" />
    </g>
  );
}

function ArmSkeleton() {
  return (
    <g filter="url(#neonBlur)">
      {/* Húmero diáfisis */}
      <path d="M50 18 L52 60" fill="none" stroke="oklch(0.72 0.12 190)" strokeWidth="2.6" strokeLinecap="round" />
      <circle cx="50" cy="20" r="3" fill="url(#boneGrad)" stroke="oklch(0.72 0.12 190)" strokeWidth="1" />
      {/* Epicóndilos */}
      <circle cx="46" cy="60" r="2.2" fill="oklch(0.68 0.1 190)" />
      <circle cx="56" cy="60" r="2.2" fill="oklch(0.68 0.1 190)" />
      {/* Tróclea/cúpula */}
      <path d="M44 60 Q50 66 58 60" fill="url(#boneGrad)" stroke="oklch(0.7 0.12 190)" strokeWidth="1" />
      {/* Radio/cúbito inicio */}
      <path d="M46 62 L45 82" fill="none" stroke="oklch(0.68 0.11 190 / 80%)" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M55 62 L56 82" fill="none" stroke="oklch(0.68 0.11 190 / 80%)" strokeWidth="1.8" strokeLinecap="round" />
      {/* Bíceps silueta */}
      <path d="M46 24 Q50 38 54 24" fill="none" stroke="oklch(0.6 0.1 190 / 45%)" strokeWidth="1" />
      {/* Tríceps silueta */}
      <path d="M54 24 Q58 42 54 56" fill="none" stroke="oklch(0.6 0.1 190 / 45%)" strokeWidth="1" />
      {/* Coracoides */}
      <path d="M50 18 Q52 14 48 12" fill="none" stroke="oklch(0.7 0.13 190)" strokeWidth="1" />
    </g>
  );
}

function ForearmSkeleton() {
  return (
    <g filter="url(#neonBlur)">
      {/* Epitróclea/epicóndilo */}
      <circle cx="40" cy="16" r="2.4" fill="oklch(0.68 0.1 190)" />
      <circle cx="58" cy="16" r="2.4" fill="oklch(0.68 0.1 190)" />
      <path d="M38 16 Q49 12 60 16" fill="none" stroke="oklch(0.72 0.12 190)" strokeWidth="2" />
      {/* Radio (lateral) */}
      <path d="M58 18 Q56 50 54 80" fill="none" stroke="oklch(0.72 0.12 190)" strokeWidth="2.2" strokeLinecap="round" />
      {/* Cúbito (medial) */}
      <path d="M40 18 Q42 50 44 80" fill="none" stroke="oklch(0.7 0.12 190)" strokeWidth="2.2" strokeLinecap="round" />
      {/* Olécranon */}
      <circle cx="40" cy="15" r="1.6" fill="oklch(0.7 0.13 190)" />
      {/* Muñeca */}
      <path d="M44 80 Q49 84 54 80" fill="none" stroke="oklch(0.68 0.11 190)" strokeWidth="1.6" />
      {/* Metacarpianos */}
      <path d="M46 82 L46 92 M50 82 L50 92 M53 82 L53 92" fill="none" stroke="oklch(0.6 0.1 190 / 70%)" strokeWidth="1" />
      {/* Flexores silueta (anterior) */}
      <path d="M40 22 Q49 40 58 22" fill="none" stroke="oklch(0.6 0.1 190 / 40%)" strokeWidth="1" />
      {/* Extensor silueta */}
      <path d="M58 22 Q56 50 54 70" fill="none" stroke="oklch(0.6 0.1 190 / 40%)" strokeWidth="0.8" strokeDasharray="2 2" />
    </g>
  );
}

export const AnatomyImage = memo(AnatomyImageBase);
