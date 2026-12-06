"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { HomeScreen, type Mode } from "@/components/anato/HomeScreen";
import { ExamMode } from "@/components/anato/ExamMode";
import { PracticeMode } from "@/components/anato/PracticeMode";
import { StudyZone } from "@/components/anato/StudyZone";
import type { Topic } from "@/lib/anatomy-data";
import { Github, Dna, Zap } from "lucide-react";

export default function Home() {
  const [mode, setMode] = useState<Mode>("home");
  const [practiceTopic, setPracticeTopic] = useState<Topic | null>(null);

  const goHome = () => {
    setMode("home");
    setPracticeTopic(null);
  };

  const selectMode = (m: Mode) => {
    if (m === "practice") {
      // ir a selección de tema dentro del modo práctica
      setPracticeTopic(null);
    }
    setMode(m);
  };

  const startPractice = (t: Topic) => {
    setPracticeTopic(t);
    setMode("practice");
  };

  return (
    <div className="neon-grid-bg relative flex min-h-screen flex-col">
      {/* capa de viñeta */}
      <div className="pointer-events-none fixed inset-0 z-0 bg-gradient-to-b from-transparent via-transparent to-[oklch(0.07_0.02_200)]" />

      <main className="relative z-10 flex-1">
        <AnimatePresence mode="wait">
          {mode === "home" && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <HomeScreen onSelect={selectMode} onPracticeTopic={startPractice} />
            </motion.div>
          )}
          {mode === "exam" && (
            <motion.div
              key="exam"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <ExamMode onExit={goHome} />
            </motion.div>
          )}
          {mode === "practice" && (
            <motion.div
              key="practice"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <PracticeMode initialTopic={practiceTopic} onExit={goHome} />
            </motion.div>
          )}
          {mode === "study" && (
            <motion.div
              key="study"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <StudyZone onExit={goHome} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer sticky */}
      <footer className="relative z-10 mt-auto border-t border-[oklch(0.5_0.12_190_/_25%)] bg-[oklch(0.09_0.02_200_/_85%)] backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-3 text-center sm:flex-row sm:text-left">
          <div className="flex items-center gap-2">
            <Dna className="h-4 w-4 text-[oklch(0.8_0.15_190)]" />
            <span className="font-mono text-[11px] text-muted-foreground">
              <span className="neon-text font-bold">AnatoGrok</span> · Simulacro EC1 Miembro Superior
            </span>
          </div>
          <div className="flex items-center gap-3 font-mono text-[10px] text-muted-foreground">
            <span className="flex items-center gap-1">
              <Zap className="h-3 w-3 text-[oklch(0.8_0.15_190)]" />
              60 placas · 99 preguntas
            </span>
            <span className="hidden sm:inline">·</span>
            <span className="hidden sm:inline">Validación inteligente de 3 niveles</span>
            <span className="hidden sm:inline">·</span>
            <span className="hidden items-center gap-1 sm:flex">
              <Github className="h-3 w-3" />
              Diseño neón cyberpunk
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
