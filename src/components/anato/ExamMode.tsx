"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Home,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  RotateCcw,
  Trophy,
  Clock,
  ZoomIn,
} from "lucide-react";
import {
  TOPIC_META,
  selectExamPlates,
  type Plate,
  type PlatePoint,
} from "@/lib/anatomy-data";
import {
  validateAnswer,
  generateSynonyms,
  type ValidationResult,
} from "@/lib/validation";
import { addExamRecord, type ExamRecord } from "@/lib/storage";
import { sounds } from "@/lib/sounds";
import { DriveImage } from "./DriveImage";
import { ImageViewer } from "./ImageViewer";
import { QuestionTimer } from "./QuestionTimer";
import { StartCountdown } from "./StartCountdown";
import { FeedbackCard } from "./FeedbackCard";
import { ImageLightbox } from "./ImageLightbox";

type Phase = "countdown" | "questions" | "review";

interface ExamModeProps {
  onExit: () => void;
}

interface PointResult {
  letter: string;
  point: PlatePoint;
  userAnswer: string;
  result: ValidationResult;
  expired: boolean;
}

interface PlateResult {
  plate: Plate;
  points: PointResult[];
}

function plateKey(plate: Plate): string {
  return plate.id;
}

export function ExamMode({ onExit }: ExamModeProps) {
  const [phase, setPhase] = useState<Phase>("countdown");
  const [plates, setPlates] = useState<Plate[]>(() => selectExamPlates());
  const [currentIndex, setCurrentIndex] = useState(0);
  // Respuestas del usuario: plateId -> letter -> respuesta
  const [answers, setAnswers] = useState<Record<string, Record<string, string>>>({});
  const [results, setResults] = useState<PlateResult[]>([]);
  const [savedRecord, setSavedRecord] = useState<ExamRecord | null>(null);
  const firstInputRef = useRef<HTMLTextAreaElement>(null);

  const current = plates[currentIndex];
  const total = plates.length;

  const buildResults = useCallback((): PlateResult[] => {
    return plates.map((plate) => {
      const plateAnswers = answers[plate.id] ?? {};
      const points: PointResult[] = plate.points.map((pt) => {
        const ua = plateAnswers[pt.letter] ?? "";
        const syns = generateSynonyms(pt.answer);
        const res = validateAnswer(ua, pt.answer, syns);
        return {
          letter: pt.letter,
          point: pt,
          userAnswer: ua,
          result: res,
          expired: ua.trim() === "",
        };
      });
      return { plate, points };
    });
  }, [plates, answers]);

  const finalizeExam = useCallback(() => {
    const completed = buildResults();
    // Calcular score sobre todos los puntos individuales
    const allPoints = completed.flatMap((p) => p.points);
    const correct = allPoints.filter((e) => e.result.level === "CORRECTA").length;
    const partial = allPoints.filter((e) => e.result.level === "PARCIAL").length;
    const incorrect = allPoints.filter((e) => e.result.level === "INCORRECTA").length;
    const score = Math.round(
      allPoints.reduce(
        (acc, e) => acc + (e.result.level === "CORRECTA" ? 100 : e.result.score),
        0
      ) / Math.max(1, allPoints.length)
    );
    const rec: ExamRecord = {
      date: new Date().toISOString(),
      total: allPoints.length,
      correct,
      partial,
      incorrect,
      score,
      details: allPoints.map((e) => ({
        questionId: `${e.letter}_${e.point.questionText}`,
        userAnswer: e.userAnswer,
        correctAnswer: e.point.answer,
        level: e.result.level,
        score: e.result.score,
      })),
    };
    setResults(completed);
    setSavedRecord(rec);
    addExamRecord(rec);
    sounds.finish();
    setPhase("review");
  }, [buildResults]);

  const goNext = useCallback(() => {
    sounds.next();
    if (currentIndex + 1 >= total) {
      finalizeExam();
    } else {
      setCurrentIndex((i) => i + 1);
    }
  }, [currentIndex, total, finalizeExam]);

  useEffect(() => {
    if (phase === "questions" && firstInputRef.current) {
      firstInputRef.current.focus();
    }
  }, [currentIndex, phase]);

  if (phase === "countdown") {
    return (
      <div className="relative min-h-[60vh]">
        <StartCountdown onDone={() => setPhase("questions")} />
      </div>
    );
  }

  if (phase === "review") {
    return (
      <ExamReview
        results={results}
        record={savedRecord}
        onExit={onExit}
        onRetry={() => {
          setPlates(selectExamPlates());
          setAnswers({});
          setResults([]);
          setCurrentIndex(0);
          setSavedRecord(null);
          setPhase("countdown");
        }}
      />
    );
  }

  // phase === "questions"
  const plate = current;
  const setPointAnswer = (letter: string, value: string) => {
    setAnswers((prev) => ({
      ...prev,
      [plate.id]: { ...(prev[plate.id] ?? {}), [letter]: value },
    }));
  };

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-6">
      {/* Top bar */}
      <div className="mb-4 flex items-center justify-between gap-3">
        <button
          onClick={() => {
            sounds.click();
            onExit();
          }}
          className="neon-btn flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs"
        >
          <Home className="h-3.5 w-3.5" /> Salir
        </button>
        <div className="flex items-center gap-2 font-mono text-xs text-[oklch(0.75_0.12_190)]">
          <span className="neon-text font-bold">EXAMEN EC1</span>
          <span className="text-muted-foreground">·</span>
          <span>
            Placa {currentIndex + 1}/{total}
          </span>
        </div>
        <QuestionTimer
          key={plateKey(plate)}
          resetKey={plateKey(plate)}
          total={40}
          onExpire={goNext}
        />
      </div>

      <ProgressBar current={currentIndex + 1} total={total} plates={plates} answers={answers} />

      <AnimatePresence mode="wait">
        <motion.div
          key={plateKey(plate)}
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -40 }}
          transition={{ duration: 0.3 }}
          className="mt-5 grid gap-5 lg:grid-cols-2"
        >
          {/* Imagen (carga UNA vez por placa, sirve para todos los puntos) */}
          <div className="neon-panel neon-scanline overflow-hidden rounded-xl lg:sticky lg:top-4 lg:self-start">
            <div className="flex items-center justify-between border-b border-[oklch(0.5_0.12_190_/_30%)] px-4 py-2.5">
              <div className="flex items-center gap-2">
                <span
                  className="rounded px-2 py-0.5 font-mono text-[10px] font-bold"
                  style={{
                    background: `${TOPIC_META[plate.topic].color}22`,
                    color: TOPIC_META[plate.topic].color,
                    border: `1px solid ${TOPIC_META[plate.topic].color}55`,
                  }}
                >
                  {TOPIC_META[plate.topic].label}
                </span>
                <span className="font-mono text-[10px] text-muted-foreground">
                  Placa P{plate.num} · {plate.points.length} punto(s)
                </span>
              </div>
            </div>
            <ImageViewer className="aspect-square w-full">
              <DriveImage
                src={plate.imagePath}
                alt={`Placa anatómica ${plate.num} - ${plate.topic}`}
              />
            </ImageViewer>
            <div className="border-t border-[oklch(0.5_0.12_190_/_30%)] px-4 py-2">
              <p className="font-mono text-[10px] text-muted-foreground">
                Rueda del mouse o +/− para zoom · Arrastra para mover · Doble clic para restablecer
              </p>
            </div>
          </div>

          {/* Preguntas (todos los puntos de la placa, juntos) */}
          <div className="neon-panel flex flex-col rounded-xl p-5">
            <div className="mb-2 flex items-center justify-between">
              <span className="font-mono text-[10px] tracking-wider text-[oklch(0.7_0.12_190)]">
                {plate.points.length} PREGUNTA(S) EN ESTA PLACA
              </span>
              <span className="font-mono text-[10px] text-muted-foreground">
                Responde todas
              </span>
            </div>

            <div className="flex-1 space-y-3">
              {plate.points.map((pt, idx) => {
                const val = answers[plate.id]?.[pt.letter] ?? "";
                return (
                  <div
                    key={pt.letter}
                    className="rounded-xl border border-[oklch(0.5_0.12_190_/_30%)] bg-[oklch(0.13_0.02_200_/_50%)] p-3"
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg font-mono text-xs font-black"
                        style={{
                          background: `${TOPIC_META[plate.topic].color}22`,
                          color: TOPIC_META[plate.topic].color,
                          border: `1px solid ${TOPIC_META[plate.topic].color}55`,
                        }}
                      >
                        {pt.letter.toUpperCase()}
                      </span>
                      <span className="rounded bg-[oklch(0.3_0.06_190_/_50%)] px-2 py-0.5 font-mono text-[10px] font-bold text-[oklch(0.8_0.15_190)]">
                        {pt.tipo.toUpperCase()}
                      </span>
                      {pt.color && (
                        <span className="font-mono text-[10px] text-muted-foreground">
                          {pt.color}
                        </span>
                      )}
                    </div>
                    <p className="mt-1.5 text-lg font-bold neon-text-soft">
                      {pt.questionText}
                    </p>
                    <p className="text-[11px] text-muted-foreground">
                      Observa el punto{" "}
                      <span className="font-bold text-[oklch(0.8_0.13_190)]">
                        {pt.letter.toUpperCase()}
                      </span>
                      {pt.color ? ` (color ${pt.color.toLowerCase()})` : ""} en la imagen.
                    </p>
                    <textarea
                      ref={idx === 0 ? firstInputRef : undefined}
                      value={val}
                      onChange={(e) => setPointAnswer(pt.letter, e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
                          e.preventDefault();
                          goNext();
                        }
                      }}
                      placeholder="Escribe tu respuesta…"
                      rows={2}
                      className="neon-input mt-2 w-full resize-none rounded-lg p-2.5 text-sm"
                    />
                  </div>
                );
              })}
            </div>

            <p className="mt-2 font-mono text-[9px] text-muted-foreground">
              Tip: Ctrl/Cmd + Enter para enviar · El tiempo avanza automáticamente
            </p>

            <div className="mt-4 flex items-center justify-between gap-3">
              <span className="font-mono text-[10px] text-muted-foreground">
                Placa {currentIndex + 1} de {total}
              </span>
              <button
                onClick={goNext}
                className="neon-btn-solid flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm"
              >
                {currentIndex + 1 >= total ? "Finalizar y revisar" : "Siguiente"}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function ProgressBar({
  current,
  total,
  plates,
  answers,
}: {
  current: number;
  total: number;
  plates: Plate[];
  answers: Record<string, Record<string, string>>;
}) {
  return (
    <div className="flex items-center gap-2">
      <div className="relative h-2.5 flex-1 overflow-hidden rounded-full bg-[oklch(0.18_0.03_200)]">
        <motion.div
          className="absolute inset-y-0 left-0 rounded-full"
          style={{
            background: "linear-gradient(90deg, oklch(0.7 0.16 190), oklch(0.8 0.15 165))",
            boxShadow: "0 0 12px oklch(0.8 0.16 190 / 60%)",
          }}
          initial={false}
          animate={{ width: `${(current / total) * 100}%` }}
          transition={{ type: "spring", stiffness: 200, damping: 28 }}
        />
      </div>
      <div className="flex gap-1">
        {plates.map((p, i) => {
          const plateAns = answers[p.id] ?? {};
          const answered = p.points.some((pt) => (plateAns[pt.letter] ?? "").trim());
          const isCurrent = i === current - 1;
          const isDone = i < current - 1;
          return (
            <div
              key={p.id}
              title={`Placa ${i + 1} · ${TOPIC_META[p.topic].short}`}
              className="h-2 w-2 rounded-full transition-all"
              style={{
                background: isCurrent
                  ? "oklch(0.85 0.17 190)"
                  : isDone
                  ? answered
                    ? "oklch(0.7 0.16 150)"
                    : "oklch(0.6 0.1 190 / 50%)"
                  : "oklch(0.3 0.05 190)",
                boxShadow: isCurrent ? "0 0 8px oklch(0.85 0.17 190 / 70%)" : undefined,
              }}
            />
          );
        })}
      </div>
    </div>
  );
}

function ExamReview({
  results,
  record,
  onExit,
  onRetry,
}: {
  results: PlateResult[];
  record: ExamRecord | null;
  onExit: () => void;
  onRetry: () => void;
}) {
  const allPoints = results.flatMap((r) => r.points);
  const correct = allPoints.filter((e) => e.result.level === "CORRECTA").length;
  const partial = allPoints.filter((e) => e.result.level === "PARCIAL").length;
  const incorrect = allPoints.filter((e) => e.result.level === "INCORRECTA").length;
  const score = record?.score ?? 0;
  const [lightboxPlate, setLightboxPlate] = useState<Plate | null>(null);

  const grade =
    score >= 90 ? "EXCELENTE" : score >= 75 ? "APROBADO" : score >= 60 ? "REGULAR" : "DESAPROBADO";
  const gradeColor =
    score >= 75 ? "oklch(0.8 0.16 150)" : score >= 60 ? "oklch(0.85 0.15 90)" : "oklch(0.75 0.2 25)";

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="neon-panel neon-scanline relative overflow-hidden rounded-2xl p-6 text-center sm:p-8"
      >
        <div
          className="absolute -top-20 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full opacity-30 blur-3xl"
          style={{ background: gradeColor }}
        />
        <Trophy className="mx-auto h-12 w-12" style={{ color: gradeColor }} />
        <p className="mt-2 font-mono text-[10px] tracking-[0.3em] text-muted-foreground">
          EXAMEN FINALIZADO · REVISIÓN
        </p>
        <h2 className="mt-1 font-mono text-4xl font-black" style={{ color: gradeColor, textShadow: `0 0 18px ${gradeColor}66` }}>
          {score}%
        </h2>
        <p className="font-mono text-sm font-bold" style={{ color: gradeColor }}>
          {grade}
        </p>

        <div className="mx-auto mt-6 grid max-w-md grid-cols-3 gap-3">
          <ReviewStat label="Correctas" value={correct} color="oklch(0.8 0.16 150)" icon={CheckCircle2} />
          <ReviewStat label="Parciales" value={partial} color="oklch(0.85 0.15 90)" icon={AlertTriangle} />
          <ReviewStat label="Incorrectas" value={incorrect} color="oklch(0.75 0.2 25)" icon={XCircle} />
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button onClick={onRetry} className="neon-btn-solid flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm">
            <RotateCcw className="h-4 w-4" /> Nuevo intento
          </button>
          <button onClick={onExit} className="neon-btn flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm">
            <Home className="h-4 w-4" /> Volver al inicio
          </button>
        </div>
      </motion.div>

      <h3 className="mt-8 mb-3 font-mono text-xs tracking-widest text-[oklch(0.75_0.12_190)]">
        DETALLE POR PLACA
      </h3>
      <div className="space-y-5">
        {results.map((pr, i) => {
          const plate = pr.plate;
          return (
            <div key={plate.id} className="neon-panel rounded-xl p-4">
              <div className="mb-3 flex items-center gap-2">
                <span className="font-mono text-[10px] text-muted-foreground">Placa {i + 1}</span>
                <span
                  className="rounded px-1.5 py-0.5 font-mono text-[9px] font-bold"
                  style={{
                    background: `${TOPIC_META[plate.topic].color}22`,
                    color: TOPIC_META[plate.topic].color,
                  }}
                >
                  {TOPIC_META[plate.topic].short}
                </span>
                <span className="font-mono text-[9px] text-muted-foreground">P{plate.num}</span>
              </div>
              <div className="flex flex-col gap-4 sm:flex-row">
                <button
                  onClick={() => {
                    sounds.click();
                    setLightboxPlate(plate);
                  }}
                  className="group relative h-40 w-40 shrink-0 overflow-hidden rounded-lg border border-[oklch(0.5_0.12_190_/_30%)] bg-[oklch(0.08_0.02_200)] transition-all hover:border-[oklch(0.8_0.15_190_/_60%)] hover:shadow-[0_0_20px_oklch(0.8_0.16_190_/_35%)] sm:h-48 sm:w-48"
                  aria-label={`Ver imagen de la placa ${plate.num} en grande`}
                >
                  <DriveImage
                    src={plate.imagePath}
                    alt={`Placa ${plate.num}`}
                  />
                  <div className="pointer-events-none absolute inset-0 flex items-end justify-center bg-gradient-to-t from-[oklch(0.05_0.02_200_/_85%)] via-transparent to-transparent pb-1.5 opacity-0 transition-opacity group-hover:opacity-100">
                    <span className="flex items-center gap-1 rounded-full bg-[oklch(0.15_0.03_200_/_90%)] px-2.5 py-1 font-mono text-[9px] font-bold text-[oklch(0.85_0.15_190)]">
                      <ZoomIn className="h-3 w-3" /> Ver grande
                    </span>
                  </div>
                </button>
                <div className="min-w-0 flex-1 space-y-3">
                  {pr.points.map((pt) => (
                    <div key={pt.letter}>
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className="flex h-6 w-6 items-center justify-center rounded font-mono text-[10px] font-bold"
                          style={{
                            background: `${TOPIC_META[plate.topic].color}22`,
                            color: TOPIC_META[plate.topic].color,
                          }}
                        >
                          {pt.letter.toUpperCase()}
                        </span>
                        <span className="rounded bg-[oklch(0.3_0.06_190_/_50%)] px-1.5 py-0.5 font-mono text-[9px] text-[oklch(0.8_0.15_190)]">
                          {pt.point.tipo}
                        </span>
                        {pt.expired && (
                          <span className="flex items-center gap-1 rounded bg-[oklch(0.6_0.2_25_/_30%)] px-1.5 py-0.5 font-mono text-[9px] text-[oklch(0.8_0.18_25)]">
                            <Clock className="h-2.5 w-2.5" /> Sin respuesta
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-sm font-medium text-foreground">
                        <span className="text-[oklch(0.8_0.13_190)]">{pt.point.questionText}</span>
                      </p>
                      <div className="mt-2">
                        <FeedbackCard
                          result={pt.result}
                          correctAnswer={pt.point.answer}
                          userAnswer={pt.userAnswer}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Lightbox para ver la imagen grande */}
      <ImageLightbox
        src={lightboxPlate?.imagePath ?? ""}
        alt={lightboxPlate ? `Placa ${lightboxPlate.num} - ${lightboxPlate.topic}` : ""}
        open={!!lightboxPlate}
        onClose={() => setLightboxPlate(null)}
        title={lightboxPlate ? `Placa P${lightboxPlate.num} · ${TOPIC_META[lightboxPlate.topic].label}` : undefined}
      />
    </div>
  );
}

function ReviewStat({
  label,
  value,
  color,
  icon: Icon,
}: {
  label: string;
  value: number;
  color: string;
  icon: React.ElementType;
}) {
  return (
    <div
      className="rounded-xl p-3"
      style={{ background: `${color}14`, border: `1px solid ${color}44` }}
    >
      <Icon className="mx-auto h-4 w-4" style={{ color }} />
      <p className="mt-1 font-mono text-2xl font-black" style={{ color }}>
        {value}
      </p>
      <p className="font-mono text-[9px] tracking-wider text-muted-foreground">{label}</p>
    </div>
  );
}
