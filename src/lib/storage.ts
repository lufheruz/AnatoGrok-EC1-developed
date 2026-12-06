// AnatoGrok - Persistencia de progreso en localStorage

const PREFIX = "anatogrok:";

export interface ExamRecord {
  date: string;
  total: number;
  correct: number;
  partial: number;
  incorrect: number;
  score: number;
  details: {
    questionId: string;
    userAnswer: string;
    correctAnswer: string;
    level: "CORRECTA" | "PARCIAL" | "INCORRECTA";
    score: number;
  }[];
}

export interface PracticeRecord {
  topic: string;
  attempted: number;
  correct: number;
  lastDate: string;
}

export interface ProgressState {
  exams: ExamRecord[];
  practice: Record<string, PracticeRecord>;
  studySeen: string[];
  bestScore: number;
}

const KEY = `${PREFIX}progress`;

export function loadProgress(): ProgressState {
  if (typeof window === "undefined") {
    return { exams: [], practice: {}, studySeen: [], bestScore: 0 };
  }
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { exams: [], practice: {}, studySeen: [], bestScore: 0 };
    const parsed = JSON.parse(raw) as ProgressState;
    return {
      exams: parsed.exams ?? [],
      practice: parsed.practice ?? {},
      studySeen: parsed.studySeen ?? [],
      bestScore: parsed.bestScore ?? 0,
    };
  } catch {
    return { exams: [], practice: {}, studySeen: [], bestScore: 0 };
  }
}

export function saveProgress(state: ProgressState): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // ignore quota errors
  }
}

export function addExamRecord(record: ExamRecord): ProgressState {
  const state = loadProgress();
  state.exams = [record, ...state.exams].slice(0, 20);
  if (record.score > state.bestScore) state.bestScore = record.score;
  saveProgress(state);
  return state;
}

export function recordPractice(topic: string, correct: boolean): ProgressState {
  const state = loadProgress();
  const prev = state.practice[topic] ?? { topic, attempted: 0, correct: 0, lastDate: "" };
  prev.attempted += 1;
  if (correct) prev.correct += 1;
  prev.lastDate = new Date().toISOString();
  state.practice[topic] = prev;
  saveProgress(state);
  return state;
}

export function markStudySeen(id: string): ProgressState {
  const state = loadProgress();
  if (!state.studySeen.includes(id)) {
    state.studySeen.push(id);
    saveProgress(state);
  }
  return state;
}

export function resetProgress(): ProgressState {
  const fresh: ProgressState = { exams: [], practice: {}, studySeen: [], bestScore: 0 };
  saveProgress(fresh);
  return fresh;
}
