// AnatoGrok - Sistema de validación inteligente de respuestas
// 3 niveles: CORRECTA, PARCIAL, INCORRECTA
// Case-insensitive + variaciones ortográficas menores

export type ValidationLevel = "CORRECTA" | "PARCIAL" | "INCORRECTA";

export interface ValidationResult {
  level: ValidationLevel;
  score: number; // 0-100
  matchedSynonym?: string;
  feedback: string;
  recommendation?: string;
}

/** Normaliza texto: minúsculas, sin acentos, sin signos, sin espacios múltiples. */
export function normalize(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // quita acentos
    .replace(/[ñ]/g, "n")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** Distancia de Levenshtein para variaciones ortográficas menores. */
function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;
  const dp: number[][] = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[m][n];
}

/** Similitud 0-1 basada en Levenshtein. */
function similarity(a: string, b: string): number {
  const maxLen = Math.max(a.length, b.length);
  if (maxLen === 0) return 1;
  return 1 - levenshtein(a, b) / maxLen;
}

/** Comprueba si una palabra del usuario es variación ortográfica de un término. */
function fuzzyMatch(user: string, target: string): boolean {
  if (user === target) return true;
  // tolerancia proporcional a la longitud
  const tol = target.length <= 4 ? 1 : target.length <= 8 ? 2 : 3;
  return levenshtein(user, target) <= tol;
}

const PARTIAL_TRIGGERS = [
  "aproximadamente",
  "casi",
  "falta especificidad",
  "parcial",
];

// Prefijos anatómicos cuya omisión sigue siendo correcta
const OPTIONAL_PREFIXES = [
  "nervio",
  "musculo",
  "músculo",
  "arteria",
  "vena",
  "vena ",
  "hueso",
  "articulacion",
  "articulación",
  "cabeza",
  "porcion",
  "porción",
  "tronco",
  "fasciculo",
  "fascículo",
  "rama",
  "ligamento",
];

// Equivalencias terminológicas (cada par es bidireccional)
const EQUIVALENCES: [string, string][] = [
  ["cubital", "ulnar"],
  ["circunflejo", "axilar"],
  ["musculocutaneo", "musculocutáneo"],
  ["esternocleidomastoideo", "ecm"],
  ["supraespinoso", "supraespinatus"],
  ["braquial", "del brazo"],
  ["antebraquial", "del antebrazo"],
  ["toracoacromial", "toracoacromial"],
  ["subclavio", "subclavio"],
  ["glenohumeral", "gleno humeral"],
  ["esternoclavicular", "esterno clavicular"],
  ["acromioclavicular", "acromio clavicular"],
];

/**
 * Genera sinónimos automáticamente a partir de la respuesta correcta.
 * - Quita prefijos opcionales (Nervio, Músculo, Arteria, Vena…)
 * - Aplica equivalencias terminológicas (cubital ↔ ulnar, etc.)
 */
export function generateSynonyms(answer: string): string[] {
  const norm = normalize(answer);
  if (!norm) return [];
  const syns = new Set<string>();
  syns.add(answer);

  // 1) Sin prefijos opcionales
  for (const prefix of OPTIONAL_PREFIXES) {
    const p = normalize(prefix);
    if (norm.startsWith(p + " ")) {
      syns.add(answer.slice(prefix.length).trim());
      // también aplicar equivalencias al resto
    }
  }

  // 2) Aplicar equivalencias sobre el texto normalizado y reconstruir
  const variants = new Set<string>([norm]);
  for (const [a, b] of EQUIVALENCES) {
    const na = normalize(a);
    const nb = normalize(b);
    const current = Array.from(variants);
    for (const v of current) {
      if (v.includes(na)) variants.add(v.replace(new RegExp(na, "g"), nb));
      if (v.includes(nb)) variants.add(v.replace(new RegExp(nb, "g"), na));
    }
  }
  for (const v of variants) {
    syns.add(v);
  }

  // 3) Variantes: sin "del", "de la", etc. (versiones compactas)
  const compact = norm.replace(/\b(de|del|de la|de el|y)\b/g, "").replace(/\s+/g, " ").trim();
  if (compact && compact !== norm) syns.add(compact);

  return Array.from(syns).filter((s) => s && s.length >= 3);
}

/**
 * Valida la respuesta del usuario contra la respuesta correcta y sus sinónimos.
 * CORRECTA solo cuando la respuesta coincide realmente (exacta, sinónimo o
 * variación ortográfica menor con la MISMA cantidad de palabras).
 */
export function validateAnswer(
  userAnswer: string,
  correctAnswer: string,
  synonyms: string[] = []
): ValidationResult {
  const user = normalize(userAnswer);
  if (!user) {
    return {
      level: "INCORRECTA",
      score: 0,
      feedback: "No se ingresó ninguna respuesta.",
      recommendation: "Escribe tu respuesta antes de continuar.",
    };
  }

  const candidates = [correctAnswer, ...synonyms];
  const normalizedCandidates = candidates.map((c) => normalize(c));

  // 1) Coincidencia exacta normalizada → CORRECTA (100)
  for (let i = 0; i < normalizedCandidates.length; i++) {
    const cand = normalizedCandidates[i];
    if (!cand) continue;
    if (user === cand) {
      return {
        level: "CORRECTA",
        score: 100,
        matchedSynonym: candidates[i],
        feedback: "¡Respuesta correcta! Coincidencia exacta.",
      };
    }
  }

  // 2) Variación ortográfica menor (Levenshtein bajo sobre la cadena completa)
  //    solo si la longitud es similar y el # de palabras coincide → CORRECTA (90)
  const userWords = user.split(" ");
  for (let i = 0; i < normalizedCandidates.length; i++) {
    const cand = normalizedCandidates[i];
    if (!cand || cand.length < 4) continue;
    const candWords = cand.split(" ");
    // debe tener el mismo número de palabras (no aceptar respuestas incompletas)
    if (candWords.length !== userWords.length) continue;
    // cada palabra del candidato debe aparecer difusamente en el usuario (mismo orden)
    const allWordsMatch = candWords.every(
      (cw, idx) => fuzzyMatch(userWords[idx] ?? "", cw)
    );
    if (allWordsMatch) {
      return {
        level: "CORRECTA",
        score: 90,
        matchedSynonym: candidates[i],
        feedback: "¡Respuesta correcta! (con variación ortográfica menor)",
      };
    }
  }

  // 3) El usuario contiene el candidato completo (palabras adicionales de relleno)
  //    Solo si el candidato es sustancial (>= 8 chars) → CORRECTA (92)
  for (let i = 0; i < normalizedCandidates.length; i++) {
    const cand = normalizedCandidates[i];
    if (!cand || cand.length < 8) continue;
    if (user.includes(cand)) {
      return {
        level: "CORRECTA",
        score: 92,
        matchedSynonym: candidates[i],
        feedback: "¡Respuesta correcta!",
      };
    }
  }

  // 4) Similitud global muy alta → PARCIAL (casi correcta, error menor)
  let bestSim = 0;
  let bestCand = "";
  let bestCandRaw = correctAnswer;
  for (let i = 0; i < normalizedCandidates.length; i++) {
    const cand = normalizedCandidates[i];
    const sim = similarity(user, cand);
    if (sim > bestSim) {
      bestSim = sim;
      bestCand = cand;
      bestCandRaw = candidates[i];
    }
  }
  if (bestSim >= 0.8) {
    return {
      level: "PARCIAL",
      score: Math.round(bestSim * 100),
      matchedSynonym: bestCandRaw,
      feedback: "Respuesta parcial: muy cercana pero con errores menores.",
      recommendation: `Casi lo logras. Respuesta correcta: "${correctAnswer}".`,
    };
  }

  // 5) El usuario dio solo una parte significativa (palabra clave larga compartida)
  //    y similitud razonable → PARCIAL
  for (let i = 0; i < normalizedCandidates.length; i++) {
    const cand = normalizedCandidates[i];
    const candWords = cand.split(" ").filter((w) => w.length >= 5);
    const sharedLong = candWords.some((cw) => userWords.some((uw) => fuzzyMatch(uw, cw)));
    if (sharedLong && bestSim >= 0.55) {
      return {
        level: "PARCIAL",
        score: Math.round(bestSim * 100),
        matchedSynonym: bestCandRaw,
        feedback: "Respuesta parcial: identificaste parte del término pero falta especificidad.",
        recommendation: `Refuerza la precisión. Respuesta esperada: "${correctAnswer}".`,
      };
    }
  }

  // 6) Incorrecta
  return {
    level: "INCORRECTA",
    score: Math.round(bestSim * 40),
    feedback: "Respuesta incorrecta.",
    recommendation: `Revisa el tema. Respuesta correcta: "${correctAnswer}".`,
  };
}

export const LEVEL_META: Record<
  ValidationLevel,
  { label: string; color: string; glow: string; emoji: string }
> = {
  CORRECTA: { label: "RESPUESTA CORRECTA", color: "#22c55e", glow: "rgba(34,197,94,0.55)", emoji: "✓" },
  PARCIAL: { label: "RESPUESTA PARCIAL", color: "#eab308", glow: "rgba(234,179,8,0.55)", emoji: "≈" },
  INCORRECTA: { label: "RESPUESTA INCORRECTA", color: "#ef4444", glow: "rgba(239,68,68,0.55)", emoji: "✕" },
};
