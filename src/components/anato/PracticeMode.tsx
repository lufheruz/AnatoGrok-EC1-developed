"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Home,
  Brain,
  Shuffle,
  CheckCircle2,
  RotateCcw,
} from "lucide-react";
import {
  getPlatesByTopic,
  TOPIC_META,
  type Plate,
  type PlatePoint,
  type Topic,
} from "@/lib/anatomy-data";
import {
  validateAnswer,
  generateSynonyms,
  type ValidationResult,
} from "@/lib/validation";
import { recordPractice } from "@/lib/storage";
import { sounds } from "@/lib/sounds";
import { DriveImage } from "./DriveImage";
import { ImageViewer } from "./ImageViewer";
import { FeedbackCard } from "./FeedbackCard";

interface PracticeModeProps {
  initialTopic?: Topic | null;
  onExit: () => void;
}

type Stage = "answering" | "review";

interface PointReview {
  letter: string;
  point: PlatePoint;
  userAnswer: string;
  result: ValidationResult;
}

export function PracticeMode({ initialTopic, onExit }: PracticeModeProps) {
  const [topic, setTopic] = useState<Topic | null>(initialTopic ?? null);
  const [plateList, setPlateList] = useState<Plate[]>(() =>
    initialTopic ? shuffle(getPlatesByTopic(initialTopic)) : []
  );
  const [index, setIndex] = useState(0);
  // Respuestas de la placa actual: letter -> respuesta
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [reviews, setReviews] = useState<PointReview[] | null>(null);
  const [stage, setStage] = useState<Stage>("answering");
  const [stats, setStats] = useState({ correct: 0, total: 0 });
  const firstInputRef = useRef<HTMLTextAreaElement>(null);

  const startTopic = (t: Topic) => {
    sounds.click();
    setTopic(t);
    setPlateList(shuffle(getPlatesByTopic(t)));
    setIndex(0);
    setAnswers({});
    setReviews(null);
    setStage("answering");
    setStats({ correct: 0, total: 0 });
  };

  const current = plateList[index];

  const handleSubmit = () => {
    if (!current) return;
    const pr: PointReview[] = current.points.map((pt) => {
      const ua = answers[pt.letter] ?? "";
      const syns = generateSynonyms(pt.answer);
      const res = validateAnswer(ua, pt.answer, syns);
      return { letter: pt.letter, point: pt, userAnswer: ua, result: res };
    });
    setReviews(pr);
    setStage("review");
    const correctCount = pr.filter((p) => p.result.level === "CORRECTA").length;
    const isPlateCorrect = correctCount === pr.length;
    recordPractice(current.topic, isPlateCorrect);
    setStats((s) => ({
      correct: s.correct + correctCount,
      total: s.total + pr.length,
    }));
    if (isPlateCorrect) sounds.correct();
    else if (correctCount > 0) sounds.partial();
    else sounds.incorrect();
  };

  const handleNext = () => {
    sounds.next();
    if (index + 1 >= plateList.length) {
      setPlateList(shuffle(plateList));
      setIndex(0);
    } else {
      setIndex((i) => i + 1);
    }
    setAnswers({});
    setReviews(null);
    setStage("answering");
    setTimeout(() => firstInputRef.current?.focus(), 50);
  };

  if (!topic) {
    return <TopicSelect onPick={startTopic} onExit={onExit} />;
  }

  if (!current) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 text-center">
        <p className="text-muted-foreground">No hay placas disponibles.</p>
        <button onClick={onExit} className="neon-btn mt-4 rounded-lg px-4 py-2">
          Volver
        </button>
      </div>
    );
  }

  const plate = current;
  const setPointAnswer = (letter: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [letter]: value }));
  };

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-6">
      {/* Top bar */}
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              sounds.click();
              setTopic(null);
              setPlateList([]);
            }}
            className="neon-btn flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Temas
          </button>
          <button
            onClick={() => {
              sounds.click();
              onExit();
            }}
            className="neon-btn flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs"
          >
            <Home className="h-3.5 w-3.5" /> Inicio
          </button>
        </div>
        <div className="flex items-center gap-2">
          <span
            className="rounded px-2 py-1 font-mono text-[10px] font-bold"
            style={{
              background: `${TOPIC_META[topic].color}22`,
              color: TOPIC_META[topic].color,
              border: `1px solid ${TOPIC_META[topic].color}55`,
            }}
          >
            {TOPIC_META[topic].label}
          </span>
          <span className="hidden font-mono text-[10px] text-muted-foreground sm:inline">
            Sin límite de tiempo
          </span>
        </div>
      </div>

      {/* Stats bar */}
      <div className="neon-panel mb-4 flex items-center justify-between rounded-xl px-4 py-2.5">
        <div className="flex items-center gap-4 font-mono text-xs">
          <span className="text-muted-foreground">
            Placa <span className="neon-text font-bold">{(index % plateList.length) + 1}</span>/{plateList.length}
          </span>
          <span className="text-muted-foreground">
            Aciertos:{" "}
            <span className="font-bold text-[oklch(0.8_0.16_150)]">{stats.correct}</span>/{stats.total}
          </span>
        </div>
        <button
          onClick={() => startTopic(topic)}
          className="neon-btn flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs"
        >
          <Shuffle className="h-3.5 w-3.5" /> Mezclar
        </button>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={plate.id + stage}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          transition={{ duration: 0.28 }}
          className="grid gap-5 lg:grid-cols-2"
        >
          {/* Imagen (carga UNA vez por placa) */}
          <div className="neon-panel neon-scanline overflow-hidden rounded-xl lg:sticky lg:top-4 lg:self-start">
            <div className="flex items-center justify-between border-b border-[oklch(0.5_0.12_190_/_30%)] px-4 py-2.5">
              <span className="font-mono text-[10px] text-muted-foreground">
                P{plate.num} · {plate.points.length} punto(s)
              </span>
            </div>
            <ImageViewer className="aspect-square w-full">
              <DriveImage
                src={plate.imagePath}
                alt={`Placa anatómica ${plate.num}`}
              />
            </ImageViewer>
            <div className="border-t border-[oklch(0.5_0.12_190_/_30%)] px-4 py-2">
              <p className="font-mono text-[10px] text-muted-foreground">
                Zoom: rueda del mouse o +/− · Pan: arrastrar · Doble clic: restablecer
              </p>
            </div>
          </div>

          {/* Preguntas (todos los puntos juntos) */}
          <div className="neon-panel flex flex-col rounded-xl p-5">
            <div className="mb-2 flex items-center justify-between">
              <span className="font-mono text-[10px] tracking-wider text-[oklch(0.7_0.12_190)]">
                {plate.points.length} PREGUNTA(S) EN ESTA PLACA
              </span>
            </div>

            <div className="flex-1 space-y-3">
              {plate.points.map((pt, idx) => {
                const val = answers[pt.letter] ?? "";
                const review = reviews?.find((r) => r.letter === pt.letter);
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
                      disabled={stage === "review"}
                      onChange={(e) => setPointAnswer(pt.letter, e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && (e.metaKey || e.ctrlKey) && stage === "answering") {
                          e.preventDefault();
                          handleSubmit();
                        }
                      }}
                      placeholder="Escribe tu respuesta…"
                      rows={2}
                      className="neon-input mt-2 w-full resize-none rounded-lg p-2.5 text-sm disabled:opacity-60"
                    />
                    {review && stage === "review" && (
                      <div className="mt-2">
                        <FeedbackCard
                          result={review.result}
                          correctAnswer={pt.answer}
                          userAnswer={review.userAnswer}
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-4 pt-2">
              {stage === "answering" ? (
                <button
                  onClick={handleSubmit}
                  className="neon-btn-solid flex w-full items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm"
                >
                  <CheckCircle2 className="h-4 w-4" /> Comprobar respuestas
                </button>
              ) : (
                <button
                  onClick={handleNext}
                  className="neon-btn-solid flex w-full items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm"
                >
                  {index + 1 >= plateList.length ? (
                    <>
                      <RotateCcw className="h-4 w-4" /> Reiniciar lista
                    </>
                  ) : (
                    <>
                      Siguiente placa <ArrowRight className="h-4 w-4" />
                    </>
                  )}
                </button>
              )}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

function TopicSelect({
  onPick,
  onExit,
}: {
  onPick: (t: Topic) => void;
  onExit: () => void;
}) {
  const topics: Topic[] = ["HOMBRO_Y_AXILA", "BRAZO", "ANTEBRAZO"];
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6">
      <div className="mb-6 flex items-center justify-between">
        <button
          onClick={() => {
            sounds.click();
            onExit();
          }}
          className="neon-btn flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs"
        >
          <Home className="h-3.5 w-3.5" /> Inicio
        </button>
        <span className="font-mono text-xs text-[oklch(0.75_0.12_190)]">MODO PRÁCTICA</span>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="neon-panel rounded-2xl p-6 text-center"
      >
        <Brain className="mx-auto h-10 w-10 text-[oklch(0.8_0.15_190)]" />
        <h2 className="mt-2 font-mono text-2xl font-bold neon-text">Elige un tema</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Practica sin límite de tiempo con retroalimentación inmediata.
        </p>
      </motion.div>

      <div className="mt-6 space-y-3">
        {topics.map((t, i) => (
          <motion.button
            key={t}
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.08 }}
            onClick={() => onPick(t)}
            className="neon-panel neon-glow-hover flex w-full items-center gap-4 rounded-xl p-5 text-left"
            style={{ borderColor: `${TOPIC_META[t].color}44` }}
          >
            <div
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl font-mono text-xl font-black"
              style={{
                background: `${TOPIC_META[t].color}1a`,
                color: TOPIC_META[t].color,
                border: `1px solid ${TOPIC_META[t].color}55`,
                boxShadow: `0 0 18px ${TOPIC_META[t].color}33`,
              }}
            >
              {getPlatesByTopic(t).length}
            </div>
            <div className="min-w-0 flex-1">
              <h3
                className="font-mono text-lg font-bold"
                style={{ color: TOPIC_META[t].color }}
              >
                {TOPIC_META[t].label}
              </h3>
              <p className="text-xs text-muted-foreground">{TOPIC_META[t].description}</p>
            </div>
            <ArrowRight className="h-5 w-5 text-[oklch(0.7_0.12_190)]" />
          </motion.button>
        ))}
      </div>
    </div>
  );
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
