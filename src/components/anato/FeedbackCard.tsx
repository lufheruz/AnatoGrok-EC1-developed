"use client";

import { motion } from "framer-motion";
import { LEVEL_META, type ValidationLevel, type ValidationResult } from "@/lib/validation";
import { CheckCircle2, AlertTriangle, XCircle, Lightbulb } from "lucide-react";

interface FeedbackCardProps {
  result: ValidationResult;
  correctAnswer: string;
  hint?: string;
  userAnswer?: string;
}

const ICONS: Record<ValidationLevel, React.ElementType> = {
  CORRECTA: CheckCircle2,
  PARCIAL: AlertTriangle,
  INCORRECTA: XCircle,
};

export function FeedbackCard({ result, correctAnswer, hint, userAnswer }: FeedbackCardProps) {
  const meta = LEVEL_META[result.level];
  const Icon = ICONS[result.level];

  return (
    <motion.div
      initial={{ opacity: 0, y: 14, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: "spring", stiffness: 320, damping: 26 }}
      className="rounded-xl p-4 neon-scanline"
      style={{
        background: `linear-gradient(135deg, ${meta.color}1a, transparent 70%)`,
        border: `1px solid ${meta.color}66`,
        boxShadow: `0 0 0 1px ${meta.color}22 inset, 0 0 26px ${meta.glow}`,
      }}
    >
      <div className="flex items-start gap-3">
        <div
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg"
          style={{ background: `${meta.color}22`, border: `1px solid ${meta.color}66` }}
        >
          <Icon className="h-6 w-6" style={{ color: meta.color }} />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="font-mono text-xs font-bold tracking-widest"
              style={{ color: meta.color, textShadow: `0 0 8px ${meta.glow}` }}
            >
              {meta.label}
            </span>
            <span
              className="rounded-full px-2 py-0.5 font-mono text-[10px] font-bold"
              style={{ background: `${meta.color}22`, color: meta.color, border: `1px solid ${meta.color}55` }}
            >
              {result.score}% acierto
            </span>
          </div>
          <p className="mt-1.5 text-sm text-foreground/90">{result.feedback}</p>

          {userAnswer && userAnswer.trim() && (
            <p className="mt-2 text-xs text-muted-foreground">
              <span className="font-mono text-[oklch(0.7_0.12_190)]">Tu respuesta:</span>{" "}
              <span className="italic">“{userAnswer}”</span>
            </p>
          )}

          <div
            className="mt-3 rounded-lg p-2.5"
            style={{ background: `${meta.color}14`, border: `1px solid ${meta.color}40` }}
          >
            <p className="text-xs font-semibold" style={{ color: meta.color }}>
              Respuesta correcta
            </p>
            <p className="text-sm font-bold text-foreground">{correctAnswer}</p>
          </div>

          {result.recommendation && (
            <div className="mt-2 flex items-start gap-1.5">
              <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[oklch(0.8_0.15_90)]" />
              <p className="text-xs text-muted-foreground">{result.recommendation}</p>
            </div>
          )}

          {hint && (
            <div className="mt-2 flex items-start gap-1.5">
              <Lightbulb className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[oklch(0.75_0.14_190)]" />
              <p className="text-xs text-muted-foreground">
                <span className="font-semibold text-[oklch(0.8_0.13_190)]">Tip: </span>
                {hint}
              </p>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
