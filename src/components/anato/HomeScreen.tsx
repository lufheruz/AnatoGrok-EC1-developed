"use client";

import { motion } from "framer-motion";
import {
  Brain,
  Timer,
  BookOpen,
  Trophy,
  Volume2,
  VolumeX,
  Activity,
  ChevronRight,
} from "lucide-react";
import { useEffect, useState } from "react";
import { TOPIC_META, PLATES, getPlatesByTopic, type Topic } from "@/lib/anatomy-data";
import { loadProgress, type ProgressState } from "@/lib/storage";
import { isSoundEnabled, setSoundEnabled, sounds } from "@/lib/sounds";

export type Mode = "home" | "exam" | "practice" | "study";

interface HomeScreenProps {
  onSelect: (mode: Mode) => void;
  onPracticeTopic: (topic: Topic) => void;
}

export function HomeScreen({ onSelect, onPracticeTopic }: HomeScreenProps) {
  const [progress, setProgress] = useState<ProgressState | null>(null);
  const [soundOn, setSoundOn] = useState(isSoundEnabled());
  const [hovered, setHovered] = useState<string | null>(null);

  useEffect(() => {
    // Carga diferida desde localStorage (cliente) para evitar hidratación incorrecta
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setProgress(loadProgress());
  }, []);

  const totalPlates = PLATES.length;
  const totalQuestions = PLATES.reduce((a, p) => a + p.points.length, 0);
  const lastExam = progress?.exams[0];
  const bestScore = progress?.bestScore ?? 0;

  const toggleSound = () => {
    const next = !soundOn;
    setSoundEnabled(next);
    setSoundOn(next);
    if (next) sounds.click();
  };

  const modes = [
    {
      id: "exam" as Mode,
      title: "MODO EXAMEN",
      subtitle: "EC1 · Miembro Superior",
      desc: "10 preguntas aleatorias (4 Hombro, 3 Brazo, 3 Antebrazo). Cuenta regresiva de 5s y 40s por pregunta. Revisión al final.",
      icon: Timer,
      color: "oklch(0.85 0.17 190)",
      cta: "Iniciar Examen",
    },
    {
      id: "practice" as Mode,
      title: "MODO PRÁCTICA",
      subtitle: "Sin límite de tiempo",
      desc: "Elige un tema y practica con retroalimentación inmediata después de cada pregunta. Avanza manualmente.",
      icon: Brain,
      color: "oklch(0.8 0.16 165)",
      cta: "Practicar",
    },
    {
      id: "study" as Mode,
      title: "ZONA DE ESTUDIO",
      subtitle: "Solucionario completo",
      desc: "Repositorio con las 60 imágenes, preguntas y respuestas. Tablas de músculos, plexo braquial, arterias y mnemotécnicas.",
      icon: BookOpen,
      color: "oklch(0.82 0.15 200)",
      cta: "Estudiar",
    },
  ];

  return (
    <div className="relative z-10 mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:py-16">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-[oklch(0.6_0.14_190_/_45%)] bg-[oklch(0.15_0.03_200_/_60%)] px-3 py-1 backdrop-blur-sm">
          <Activity className="h-3.5 w-3.5 text-[oklch(0.8_0.15_190)]" />
          <span className="font-mono text-[10px] tracking-[0.3em] text-[oklch(0.75_0.12_190)]">
            EVALUACIÓN CONTINUA 1 · MIEMBRO SUPERIOR
          </span>
        </div>
        <h1 className="font-mono text-5xl font-black tracking-tight sm:text-6xl lg:text-7xl">
          <span className="neon-text neon-flicker">ANATO</span>
          <span className="neon-text-soft">GROK</span>
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm text-muted-foreground sm:text-base">
          Simulacro interactivo de anatomía con diseño neón futurista. Entrena tu ojo clínico
          con imágenes rotuladas, validación inteligente y retroalimentación contextual.
        </p>

        <div className="mt-4 flex items-center justify-center gap-2">
          <button
            onClick={toggleSound}
            className="neon-btn flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs"
            aria-label={soundOn ? "Silenciar sonidos" : "Activar sonidos"}
          >
            {soundOn ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
            <span className="font-mono">{soundOn ? "SONIDO ON" : "SONIDO OFF"}</span>
          </button>
        </div>
      </motion.div>

      {/* Stats */}
      {progress && (lastExam || bestScore > 0) && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mx-auto mt-8 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4"
        >
          <StatCard label="Mejor puntaje" value={`${bestScore}%`} icon={Trophy} />
          <StatCard
            label="Examenes"
            value={`${progress.exams.length}`}
            icon={Timer}
          />
          <StatCard
            label="Placas / Preguntas"
            value={`${totalPlates}/${totalQuestions}`}
            icon={Brain}
          />
          <StatCard
            label="Temas vistos"
            value={`${progress.studySeen.length}`}
            icon={BookOpen}
          />
        </motion.div>
      )}

      {/* Mode cards */}
      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {modes.map((m, i) => {
          const Icon = m.icon;
          return (
            <motion.div
              key={m.id}
              role="button"
              tabIndex={0}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 + i * 0.1, type: "spring", stiffness: 200, damping: 22 }}
              onClick={() => {
                sounds.click();
                onSelect(m.id);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  sounds.click();
                  onSelect(m.id);
                }
              }}
              onMouseEnter={() => setHovered(m.id)}
              onMouseLeave={() => setHovered(null)}
              className="neon-panel neon-glow-hover group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl p-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[oklch(0.8_0.15_190)]"
              style={{ borderColor: hovered === m.id ? `${m.color}` : undefined }}
            >
              <div
                className="absolute -right-8 -top-8 h-32 w-32 rounded-full opacity-20 blur-2xl transition-opacity group-hover:opacity-40"
                style={{ background: m.color }}
              />
              <div
                className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl"
                style={{
                  background: `linear-gradient(135deg, ${m.color}33, transparent)`,
                  border: `1px solid ${m.color}66`,
                  boxShadow: `0 0 18px ${m.color}44`,
                }}
              >
                <Icon className="h-7 w-7" style={{ color: m.color }} />
              </div>
              <h3
                className="font-mono text-xl font-bold tracking-wide"
                style={{ color: m.color, textShadow: `0 0 10px ${m.color}55` }}
              >
                {m.title}
              </h3>
              <p className="mt-0.5 font-mono text-[10px] tracking-widest text-muted-foreground">
                {m.subtitle}
              </p>
              <p className="mt-3 flex-1 text-sm text-foreground/80">{m.desc}</p>

              {m.id === "exam" && (
                <div className="mt-4 rounded-lg border border-[oklch(0.6_0.14_190_/_35%)] bg-[oklch(0.12_0.02_200_/_60%)] p-3">
                  <p className="font-mono text-[10px] tracking-wider text-[oklch(0.7_0.12_190)]">
                    DISTRIBUCIÓN DEL EXAMEN
                  </p>
                  <div className="mt-2 space-y-1.5">
                    {(["HOMBRO_Y_AXILA", "BRAZO", "ANTEBRAZO"] as Topic[]).map((t, ti) => {
                      const count = [4, 3, 3][ti];
                      return (
                        <div key={t} className="flex items-center justify-between text-xs">
                          <span className="text-foreground/80">{TOPIC_META[t].label}</span>
                          <span
                            className="font-mono font-bold"
                            style={{ color: TOPIC_META[t].color }}
                          >
                            {count} preg.
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {m.id === "practice" && (
                <div className="mt-4 grid grid-cols-3 gap-2">
                  {(["HOMBRO_Y_AXILA", "BRAZO", "ANTEBRAZO"] as Topic[]).map((t) => (
                    <button
                      key={t}
                      onClick={(e) => {
                        e.stopPropagation();
                        sounds.click();
                        onPracticeTopic(t);
                      }}
                      className="neon-btn rounded-lg px-2 py-2 text-center"
                      style={{ borderColor: `${TOPIC_META[t].color}66` }}
                    >
                      <span
                        className="block font-mono text-[10px] font-bold"
                        style={{ color: TOPIC_META[t].color }}
                      >
                        {TOPIC_META[t].short}
                      </span>
                      <span className="block text-[9px] text-muted-foreground">
                        {getPlatesByTopic(t).length} placas
                      </span>
                    </button>
                  ))}
                </div>
              )}

              <div
                className="mt-5 flex items-center justify-between rounded-lg px-4 py-2.5 font-mono text-sm font-bold transition-all"
                style={{
                  background: `${m.color}1a`,
                  border: `1px solid ${m.color}55`,
                  color: m.color,
                }}
              >
                <span>{m.cta}</span>
                <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Topics overview */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-12"
      >
        <div className="neon-divider mb-6" />
        <div className="grid gap-4 md:grid-cols-3">
          {(["HOMBRO_Y_AXILA", "BRAZO", "ANTEBRAZO"] as Topic[]).map((t) => (
            <div
              key={t}
              className="neon-panel rounded-xl p-5"
              style={{ borderColor: `${TOPIC_META[t].color}44` }}
            >
              <div className="flex items-center justify-between">
                <h4
                  className="font-mono text-sm font-bold"
                  style={{ color: TOPIC_META[t].color }}
                >
                  {TOPIC_META[t].label}
                </h4>
                <span
                  className="rounded-full px-2 py-0.5 font-mono text-[10px] font-bold"
                  style={{
                    background: `${TOPIC_META[t].color}1a`,
                    color: TOPIC_META[t].color,
                    border: `1px solid ${TOPIC_META[t].color}44`,
                  }}
                >
                  {getPlatesByTopic(t).length} placas · {getPlatesByTopic(t).reduce((a, p) => a + p.points.length, 0)} preg.
                </span>
              </div>
              <p className="mt-2 text-xs text-muted-foreground">{TOPIC_META[t].description}</p>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}

function StatCard({
  label,
  value,
  icon: Icon,
}: {
  label: string;
  value: string;
  icon: React.ElementType;
}) {
  return (
    <div className="neon-panel rounded-xl p-3 text-center">
      <Icon className="mx-auto mb-1 h-4 w-4 text-[oklch(0.8_0.15_190)]" />
      <p className="font-mono text-lg font-black neon-text">{value}</p>
      <p className="font-mono text-[9px] tracking-wider text-muted-foreground">{label}</p>
    </div>
  );
}
