"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home,
  Images,
  Table2,
  Network,
  HeartPulse,
  Lightbulb,
  Search,
  ChevronDown,
  Eye,
  EyeOff,
  ZoomIn,
} from "lucide-react";
import {
  PLATES,
  TOPIC_META,
  type Plate,
  type Topic,
} from "@/lib/anatomy-data";
import { MUSCLE_TABLES, MNEMONICS } from "@/lib/study-data";
import { sounds } from "@/lib/sounds";
import { DriveImage } from "./DriveImage";
import { ImageLightbox } from "./ImageLightbox";
import { cn } from "@/lib/utils";

type Tab = "repo" | "tables" | "plexus" | "arteries" | "mnemonics";

interface StudyZoneProps {
  onExit: () => void;
}

export function StudyZone({ onExit }: StudyZoneProps) {
  const [tab, setTab] = useState<Tab>("repo");

  const tabs: { id: Tab; label: string; icon: React.ElementType }[] = [
    { id: "repo", label: "Repositorio", icon: Images },
    { id: "tables", label: "Tablas de músculos", icon: Table2 },
    { id: "plexus", label: "Plexo braquial", icon: Network },
    { id: "arteries", label: "Arterias", icon: HeartPulse },
    { id: "mnemonics", label: "Mnemotécnicas", icon: Lightbulb },
  ];

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6">
      <div className="mb-4 flex items-center justify-between gap-3">
        <button
          onClick={() => {
            sounds.click();
            onExit();
          }}
          className="neon-btn flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs"
        >
          <Home className="h-3.5 w-3.5" /> Inicio
        </button>
        <span className="font-mono text-xs text-[oklch(0.75_0.12_190)]">ZONA DE ESTUDIO</span>
      </div>

      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="neon-panel rounded-2xl p-4 sm:p-5"
      >
        <h1 className="font-mono text-2xl font-bold neon-text sm:text-3xl">Solucionario EC1</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Repositorio completo con las {PLATES.length} placas del Drive ({PLATES.reduce((a, p) => a + p.points.length, 0)} preguntas),
          más tablas de músculos, esquemas y mnemotécnicas del miembro superior.
        </p>
      </motion.div>

      {/* Tabs */}
      <div className="mt-4 flex flex-wrap gap-2">
        {tabs.map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => {
                sounds.click();
                setTab(t.id);
              }}
              className={cn(
                "flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium transition-all",
                active ? "neon-btn-solid" : "neon-btn"
              )}
            >
              <Icon className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{t.label}</span>
              <span className="sm:hidden">{t.label.split(" ")[0]}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-5">
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
          >
            {tab === "repo" && <Repository />}
            {tab === "tables" && <MuscleTables />}
            {tab === "plexus" && <PlexusSchema />}
            {tab === "arteries" && <ArterySchema />}
            {tab === "mnemonics" && <Mnemonics />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

// ===================== Repositorio =====================
function Repository() {
  const [filter, setFilter] = useState<Topic | "ALL">("ALL");
  const [query, setQuery] = useState("");
  const [revealed, setRevealed] = useState<Set<string>>(new Set());
  const [lightboxPlate, setLightboxPlate] = useState<Plate | null>(null);

  const filtered = PLATES.filter((p) => {
    if (filter !== "ALL" && p.topic !== filter) return false;
    if (query) {
      const qn = query.toLowerCase();
      const inPoints = p.points.some(
        (pt) =>
          pt.answer.toLowerCase().includes(qn) ||
          pt.tipo.toLowerCase().includes(qn)
      );
      const inName = p.filename.toLowerCase().includes(qn);
      return inPoints || inName;
    }
    return true;
  });

  const toggleReveal = (id: string) => {
    sounds.click();
    setRevealed((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div>
      {/* Filtros */}
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="flex flex-wrap gap-2">
          <FilterChip active={filter === "ALL"} onClick={() => setFilter("ALL")} label={`Todas (${PLATES.length})`} />
          {(["HOMBRO_Y_AXILA", "BRAZO", "ANTEBRAZO"] as Topic[]).map((t) => (
            <FilterChip
              key={t}
              active={filter === t}
              onClick={() => setFilter(t)}
              label={`${TOPIC_META[t].short} (${PLATES.filter((p) => p.topic === t).length})`}
              color={TOPIC_META[t].color}
            />
          ))}
        </div>
        <div className="relative sm:ml-auto sm:w-64">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar estructura…"
            className="neon-input w-full rounded-lg py-2 pl-9 pr-3 text-sm"
          />
        </div>
      </div>

      {/* Grid de placas */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((plate) => {
          const show = revealed.has(plate.id);
          return (
            <motion.div
              layout
              key={plate.id}
              className="neon-panel overflow-hidden rounded-xl"
              style={{ borderColor: `${TOPIC_META[plate.topic].color}33` }}
            >
              <div className="flex items-center justify-between border-b border-[oklch(0.5_0.12_190_/_25%)] px-3 py-2">
                <span
                  className="rounded px-1.5 py-0.5 font-mono text-[9px] font-bold"
                  style={{
                    background: `${TOPIC_META[plate.topic].color}22`,
                    color: TOPIC_META[plate.topic].color,
                  }}
                >
                  {TOPIC_META[plate.topic].short}
                </span>
                <span className="font-mono text-[9px] text-muted-foreground">
                  P{plate.num} · {plate.points.length} pts
                </span>
              </div>
              <button
                onClick={() => {
                  sounds.click();
                  setLightboxPlate(plate);
                }}
                className="group relative aspect-square w-full overflow-hidden bg-[oklch(0.08_0.02_200)] transition-all hover:shadow-[0_0_20px_oklch(0.8_0.16_190_/_35%)]"
                aria-label={`Ver imagen de la placa ${plate.num} en grande`}
              >
                <DriveImage
                  src={plate.imagePath}
                  alt={`Placa anatómica ${plate.num} - ${plate.topic}`}
                />
                <div className="pointer-events-none absolute inset-0 flex items-end justify-center bg-gradient-to-t from-[oklch(0.05_0.02_200_/_85%)] via-transparent to-transparent pb-2 opacity-0 transition-opacity group-hover:opacity-100">
                  <span className="flex items-center gap-1 rounded-full bg-[oklch(0.15_0.03_200_/_90%)] px-2.5 py-1 font-mono text-[9px] font-bold text-[oklch(0.85_0.15_190)]">
                    <ZoomIn className="h-3 w-3" /> Ver grande
                  </span>
                </div>
              </button>
              <div className="p-3">
                {/* Mostrar cada punto de la placa */}
                <div className="space-y-1.5">
                  {plate.points.map((pt) => (
                    <div key={pt.letter} className="rounded-lg border border-[oklch(0.4_0.08_190_/_25%)] bg-[oklch(0.13_0.02_200_/_50%)] p-2">
                      <div className="flex items-center gap-1.5">
                        <span
                          className="flex h-5 w-5 items-center justify-center rounded font-mono text-[10px] font-bold"
                          style={{
                            background: pt.color
                              ? `${TOPIC_META[plate.topic].color}33`
                              : "oklch(0.3 0.05 190 / 50%)",
                            color: TOPIC_META[plate.topic].color,
                          }}
                        >
                          {pt.letter.toUpperCase()}
                        </span>
                        <span className="rounded bg-[oklch(0.3_0.06_190_/_50%)] px-1.5 py-0.5 font-mono text-[9px] text-[oklch(0.8_0.13_190)]">
                          {pt.tipo}
                        </span>
                        {pt.color && (
                          <span className="font-mono text-[9px] text-muted-foreground">
                            {pt.color}
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-[11px] text-foreground/70">
                        <span className="text-[oklch(0.75_0.12_190)]">{pt.questionText}</span>
                      </p>
                      <AnimatePresence>
                        {show && (
                          <motion.p
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="mt-1 overflow-hidden text-sm font-bold"
                            style={{ color: TOPIC_META[plate.topic].color }}
                          >
                            → {pt.answer}
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>
                  ))}
                </div>

                <button
                  onClick={() => toggleReveal(plate.id)}
                  className="mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-lg border border-[oklch(0.5_0.12_190_/_40%)] bg-[oklch(0.15_0.03_200_/_60%)] py-1.5 text-[11px] font-medium text-[oklch(0.8_0.13_190)] transition-colors hover:bg-[oklch(0.2_0.05_190_/_60%)]"
                >
                  {show ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                  {show ? "Ocultar respuestas" : "Mostrar respuestas"}
                </button>
                <p className="mt-1.5 break-all font-mono text-[8px] leading-tight text-muted-foreground/60">
                  {plate.filename}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
      {filtered.length === 0 && (
        <p className="py-12 text-center text-sm text-muted-foreground">
          No se encontraron resultados para “{query}”.
        </p>
      )}

      {/* Lightbox para ver la imagen grande con zoom/pan */}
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

function FilterChip({
  active,
  onClick,
  label,
  color,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  color?: string;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "rounded-full px-3 py-1.5 text-xs font-medium transition-all",
        active ? "neon-btn-solid" : "neon-btn"
      )}
      style={active && color ? { background: color, color: "oklch(0.12 0.03 200)" } : undefined}
    >
      {label}
    </button>
  );
}

// ===================== Tablas de músculos =====================
function MuscleTables() {
  const [open, setOpen] = useState<string>(MUSCLE_TABLES[0].region);
  return (
    <div className="space-y-3">
      {MUSCLE_TABLES.map((table) => {
        const isOpen = open === table.region;
        return (
          <div
            key={table.region}
            className="neon-panel overflow-hidden rounded-xl"
            style={{ borderColor: `${table.color}33` }}
          >
            <button
              onClick={() => {
                sounds.click();
                setOpen(isOpen ? "" : table.region);
              }}
              className="flex w-full items-center justify-between px-4 py-3"
            >
              <span className="font-mono text-sm font-bold" style={{ color: table.color }}>
                {table.region}
              </span>
              <span className="flex items-center gap-2">
                <span className="font-mono text-[10px] text-muted-foreground">
                  {table.muscles.length} músculos
                </span>
                <ChevronDown
                  className={cn("h-4 w-4 transition-transform", isOpen && "rotate-180")}
                  style={{ color: table.color }}
                />
              </span>
            </button>
            <AnimatePresence>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="overflow-x-auto neon-scroll">
                    <table className="w-full text-left text-xs">
                      <thead>
                        <tr className="border-y border-[oklch(0.5_0.12_190_/_30%)] bg-[oklch(0.15_0.03_200_/_60%)]">
                          <th className="px-3 py-2 font-mono text-[10px] font-bold text-[oklch(0.8_0.13_190)]">Músculo</th>
                          <th className="px-3 py-2 font-mono text-[10px] font-bold text-[oklch(0.8_0.13_190)]">Origen</th>
                          <th className="px-3 py-2 font-mono text-[10px] font-bold text-[oklch(0.8_0.13_190)]">Inserción</th>
                          <th className="px-3 py-2 font-mono text-[10px] font-bold text-[oklch(0.8_0.13_190)]">Inervación</th>
                          <th className="px-3 py-2 font-mono text-[10px] font-bold text-[oklch(0.8_0.13_190)]">Acción</th>
                        </tr>
                      </thead>
                      <tbody>
                        {table.muscles.map((m) => (
                          <tr
                            key={m.name}
                            className="border-b border-[oklch(0.4_0.08_190_/_20%)] transition-colors hover:bg-[oklch(0.18_0.04_200_/_50%)]"
                          >
                            <td className="px-3 py-2 font-semibold text-foreground align-top">{m.name}</td>
                            <td className="px-3 py-2 text-foreground/80 align-top">{m.origin}</td>
                            <td className="px-3 py-2 text-foreground/80 align-top">{m.insertion}</td>
                            <td className="px-3 py-2 text-foreground/80 align-top">{m.innervation}</td>
                            <td className="px-3 py-2 text-foreground/80 align-top">{m.action}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

// ===================== Plexo braquial =====================
function PlexusSchema() {
  const roots = ["C5", "C6", "C7", "C8", "T1"];
  const trunks = [
    { name: "Tronco superior", x: 28 },
    { name: "Tronco medio", x: 50 },
    { name: "Tronco inferior", x: 72 },
  ];
  return (
    <div className="neon-panel rounded-2xl p-4 sm:p-6">
      <h2 className="font-mono text-lg font-bold neon-text">Esquema del plexo braquial</h2>
      <p className="mt-1 text-xs text-muted-foreground">
        5 raíces (C5-T1) → 3 troncos → 6 divisiones (3 anteriores + 3 posteriores) → 3 cordones → 5 ramas terminales principales.
      </p>
      <div className="mt-4 overflow-x-auto neon-scroll">
        <svg viewBox="0 0 800 460" className="w-full min-w-[640px]" style={{ maxHeight: 520 }}>
          <defs>
            <linearGradient id="plexGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="oklch(0.85 0.17 190)" />
              <stop offset="100%" stopColor="oklch(0.75 0.16 165)" />
            </linearGradient>
            <filter id="plexGlow"><feGaussianBlur stdDeviation="2.5" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
          </defs>

          {roots.map((r, i) => {
            const x = 60 + i * 36;
            return (
              <g key={r}>
                <text x={x} y={28} textAnchor="middle" fontSize="14" fontWeight="700" fill="oklch(0.85 0.16 190)">{r}</text>
                <line x1={x} y1={38} x2={x} y2={90} stroke="oklch(0.7 0.14 190)" strokeWidth="2.5" filter="url(#plexGlow)" />
                <circle cx={x} cy={42} r="4" fill="oklch(0.85 0.17 190)" />
              </g>
            );
          })}

          <line x1="60" y1="90" x2="224" y2="120" stroke="oklch(0.6 0.1 190)" strokeWidth="1.6" />
          <line x1="96" y1="90" x2="224" y2="120" stroke="oklch(0.6 0.1 190)" strokeWidth="1.6" />
          <line x1="132" y1="90" x2="400" y2="120" stroke="oklch(0.6 0.1 190)" strokeWidth="1.6" />
          <line x1="168" y1="90" x2="576" y2="120" stroke="oklch(0.6 0.1 190)" strokeWidth="1.6" />
          <line x1="204" y1="90" x2="576" y2="120" stroke="oklch(0.6 0.1 190)" strokeWidth="1.6" />

          {trunks.map((t) => (
            <g key={t.name}>
              <line x1={t.x * 8} y1={120} x2={t.x * 8} y2={190} stroke="url(#plexGrad)" strokeWidth="3" filter="url(#plexGlow)" />
              <text x={t.x * 8} y={112} textAnchor="middle" fontSize="11" fill="oklch(0.8 0.14 190)">{t.name}</text>
            </g>
          ))}

          {trunks.map((t) => {
            const x = t.x * 8;
            return (
              <g key={`div-${t.name}`}>
                <line x1={x} y1={190} x2={x - 24} y2={240} stroke="oklch(0.65 0.1 190)" strokeWidth="1.8" />
                <line x1={x} y1={190} x2={x + 24} y2={240} stroke="oklch(0.6 0.1 190)" strokeWidth="1.8" strokeDasharray="3 2" />
              </g>
            );
          })}
          <text x={150} y={225} fontSize="10" fill="oklch(0.75 0.13 150)">Anteriores (sólido)</text>
          <text x={560} y={225} fontSize="10" fill="oklch(0.75 0.13 90)">Posteriores (punteado)</text>

          {[
            { name: "Cordón lateral", x: 250, color: "oklch(0.8 0.15 150)" },
            { name: "Cordón medial", x: 430, color: "oklch(0.8 0.15 200)" },
            { name: "Cordón posterior", x: 600, color: "oklch(0.8 0.16 40)" },
          ].map((c) => (
            <g key={c.name}>
              <line x1={c.x} y1={250} x2={c.x} y2={320} stroke={c.color} strokeWidth="3" filter="url(#plexGlow)" />
              <text x={c.x} y={270} textAnchor="middle" fontSize="11" fill={c.color}>{c.name}</text>
            </g>
          ))}

          {[
            { name: "Musculocutáneo", x: 200, color: "oklch(0.85 0.17 190)", origin: "C5-C6 (C7)" },
            { name: "Mediano", x: 330, color: "oklch(0.82 0.15 200)", origin: "C5-T1 (C6-C8)" },
            { name: "Ulnar", x: 450, color: "oklch(0.8 0.16 165)", origin: "C8-T1 (C7)" },
            { name: "Axilar", x: 560, color: "oklch(0.85 0.17 90)", origin: "C5-C6" },
            { name: "Radial", x: 660, color: "oklch(0.8 0.18 25)", origin: "C5-T1 (C6-C8)" },
          ].map((b) => (
            <g key={b.name}>
              <line x1={b.x} y1={320} x2={b.x} y2={390} stroke={b.color} strokeWidth="2.5" filter="url(#plexGlow)" />
              <circle cx={b.x} cy={395} r="5" fill={b.color} />
              <text x={b.x} y={418} textAnchor="middle" fontSize="11" fontWeight="700" fill={b.color}>{b.name}</text>
              <text x={b.x} y={432} textAnchor="middle" fontSize="9" fill="oklch(0.85 0.14 190)" fontWeight="700">
                {b.origin}
              </text>
            </g>
          ))}

          <line x1="250" y1="320" x2="200" y2="390" stroke="oklch(0.5 0.08 190)" strokeWidth="1.2" />
          <line x1="250" y1="320" x2="330" y2="390" stroke="oklch(0.5 0.08 190)" strokeWidth="1.2" />
          <line x1="430" y1="320" x2="330" y2="390" stroke="oklch(0.5 0.08 190)" strokeWidth="1.2" />
          <line x1="430" y1="320" x2="450" y2="390" stroke="oklch(0.5 0.08 190)" strokeWidth="1.2" />
          <line x1="600" y1="320" x2="560" y2="390" stroke="oklch(0.5 0.08 190)" strokeWidth="1.2" />
          <line x1="600" y1="320" x2="660" y2="390" stroke="oklch(0.5 0.08 190)" strokeWidth="1.2" />
        </svg>
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <InfoBox color="oklch(0.85 0.17 190)" title="Raíces" text="Ramas anteriores de C5, C6, C7, C8 y T1" />
        <InfoBox color="oklch(0.8 0.15 150)" title="Troncos" text="Superior (C5-C6), Medio (C7), Inferior (C8-T1)" />
        <InfoBox color="oklch(0.8 0.16 40)" title="Cordones" text="Lateral, Medial y Posterior (por su relación con la arteria axilar)" />
      </div>

      {/* Tabla de origen radicular de las ramas terminales */}
      <div className="mt-5 overflow-hidden rounded-xl border border-[oklch(0.5_0.12_190_/_30%)]">
        <div className="border-b border-[oklch(0.5_0.12_190_/_30%)] bg-[oklch(0.15_0.03_200_/_60%)] px-4 py-2">
          <p className="font-mono text-xs font-bold text-[oklch(0.85_0.14_190)]">
            ORIGEN RADICULAR DE LAS RAMAS TERMINALES
          </p>
        </div>
        <div className="overflow-x-auto neon-scroll">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-[oklch(0.5_0.12_190_/_30%)] bg-[oklch(0.13_0.02_200_/_50%)]">
                <th className="px-3 py-2 font-mono text-[10px] font-bold text-[oklch(0.8_0.13_190)]">Rama terminal</th>
                <th className="px-3 py-2 font-mono text-[10px] font-bold text-[oklch(0.8_0.13_190)]">Origen radicular</th>
                <th className="px-3 py-2 font-mono text-[10px] font-bold text-[oklch(0.8_0.13_190)]">Cordón de origen</th>
                <th className="px-3 py-2 font-mono text-[10px] font-bold text-[oklch(0.8_0.13_190)]">Inervación principal</th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: "Nervio musculocutáneo", root: "C5-C6 (C7)", cord: "Lateral", inn: "Músculos anteriores del brazo (bíceps, braquial, coracobraquial)" },
                { name: "Nervio mediano", root: "C5-T1 (C6-C8)", cord: "Lateral + Medial", inn: "Flexores del antebrazo y músculos tenar" },
                { name: "Nervio ulnar (cubital)", root: "C8-T1 (C7)", cord: "Medial", inn: "Músculos hipotenar e intrínsecos de la mano" },
                { name: "Nervio axilar", root: "C5-C6", cord: "Posterior", inn: "Deltoides y redondo menor" },
                { name: "Nervio radial", root: "C5-T1 (C6-C8)", cord: "Posterior", inn: "Extensores del brazo, antebrazo y mano" },
              ].map((r) => (
                <tr
                  key={r.name}
                  className="border-b border-[oklch(0.4_0.08_190_/_20%)] transition-colors hover:bg-[oklch(0.18_0.04_200_/_50%)]"
                >
                  <td className="px-3 py-2 font-semibold text-foreground align-top">{r.name}</td>
                  <td className="px-3 py-2 align-top">
                    <span className="rounded bg-[oklch(0.3_0.06_190_/_50%)] px-2 py-0.5 font-mono text-[10px] font-bold text-[oklch(0.85_0.15_190)]">
                      {r.root}
                    </span>
                  </td>
                  <td className="px-3 py-2 text-foreground/80 align-top">{r.cord}</td>
                  <td className="px-3 py-2 text-foreground/80 align-top">{r.inn}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function InfoBox({ color, title, text }: { color: string; title: string; text: string }) {
  return (
    <div className="rounded-lg p-3" style={{ background: `${color}14`, border: `1px solid ${color}44` }}>
      <p className="font-mono text-xs font-bold" style={{ color }}>{title}</p>
      <p className="mt-1 text-xs text-muted-foreground">{text}</p>
    </div>
  );
}

// ===================== Arterias =====================
function ArterySchema() {
  const steps = [
    { name: "Arteria subclavia", level: "Cuello/raíz", color: "oklch(0.85 0.17 190)" },
    { name: "Arteria axilar", level: "Axila (3 partes)", color: "oklch(0.82 0.16 165)" },
    { name: "Arteria braquial", level: "Brazo", color: "oklch(0.8 0.15 200)" },
    { name: "Arteria radial + ulnar", level: "Antebrazo", color: "oklch(0.82 0.15 90)" },
    { name: "Arcos palmares", level: "Mano", color: "oklch(0.8 0.18 25)" },
  ];
  return (
    <div className="neon-panel rounded-2xl p-4 sm:p-6">
      <h2 className="font-mono text-lg font-bold neon-text">Diagrama de arterias del miembro superior</h2>
      <p className="mt-1 text-xs text-muted-foreground">
        Trayecto continuo desde la subclavia hasta los arcos palmares superficial y profundo.
      </p>

      <div className="mt-5 grid gap-4 lg:grid-cols-2">
        <div className="relative">
          <svg viewBox="0 0 320 460" className="w-full" style={{ maxHeight: 520 }}>
            <defs>
              <linearGradient id="artGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="oklch(0.85 0.17 190)" />
                <stop offset="50%" stopColor="oklch(0.82 0.16 165)" />
                <stop offset="100%" stopColor="oklch(0.8 0.18 25)" />
              </linearGradient>
              <filter id="artGlow"><feGaussianBlur stdDeviation="2.5" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
            </defs>
            <path d="M160 40 Q170 110 160 180 Q150 260 165 340 Q155 400 160 440" fill="none" stroke="url(#artGrad)" strokeWidth="6" strokeLinecap="round" filter="url(#artGlow)" />
            <path d="M165 340 L120 400" fill="none" stroke="oklch(0.82 0.15 90)" strokeWidth="4" strokeLinecap="round" filter="url(#artGlow)" />
            <path d="M165 340 L210 400" fill="none" stroke="oklch(0.82 0.15 90)" strokeWidth="4" strokeLinecap="round" filter="url(#artGlow)" />
            <path d="M120 400 Q165 420 210 400" fill="none" stroke="oklch(0.8 0.18 25)" strokeWidth="3" filter="url(#artGlow)" />
            <path d="M125 415 Q165 432 205 415" fill="none" stroke="oklch(0.78 0.17 25)" strokeWidth="2.5" filter="url(#artGlow)" />

            {[
              { y: 40, label: "Subclavia" },
              { y: 130, label: "Axilar" },
              { y: 230, label: "Braquial" },
              { y: 340, label: "Bifurcación" },
              { y: 420, label: "Arcos palmares" },
            ].map((n) => (
              <g key={n.label}>
                <circle cx={n.y === 340 ? 165 : 160} cy={n.y} r="6" fill="oklch(0.85 0.17 190)" filter="url(#artGlow)" />
                <text x={185} y={n.y + 4} fontSize="12" fill="oklch(0.85 0.14 190)" fontWeight="700">{n.label}</text>
              </g>
            ))}
          </svg>
        </div>

        <div className="flex flex-col justify-center gap-2">
          {steps.map((s, i) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
              className="flex items-center gap-3 rounded-lg p-3"
              style={{ background: `${s.color}14`, border: `1px solid ${s.color}44` }}
            >
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-mono text-xs font-black" style={{ background: s.color, color: "oklch(0.12 0.03 200)" }}>
                {i + 1}
              </div>
              <div>
                <p className="text-sm font-bold" style={{ color: s.color }}>{s.name}</p>
                <p className="text-xs text-muted-foreground">{s.level}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <InfoBox color="oklch(0.82 0.16 165)" title="Arteria axilar — 3 partes" text="Dividida por el pectoral menor: 1ª parte (medial), 2ª (detrás), 3ª (lateral). Ramas: torácica superior, toracoacromial, torácica lateral, subescapular, circunflejas humerales." />
        <InfoBox color="oklch(0.8 0.15 200)" title="Arteria braquial" text="Continúa de la axilar. Ramas: humeral profunda, colaterales ulnar superior/inferior, nutricia y la bifurcación en radial/ulnar a nivel del cuello del radio." />
      </div>
    </div>
  );
}

// ===================== Mnemotécnicas =====================
function Mnemonics() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {MNEMONICS.map((m, i) => (
        <motion.div
          key={m.title}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.05 }}
          className="neon-panel neon-glow-hover rounded-xl p-4"
          style={{ borderColor: `${m.color}44` }}
        >
          <div className="flex items-center gap-2">
            <Lightbulb className="h-4 w-4" style={{ color: m.color }} />
            <span className="font-mono text-[10px] uppercase tracking-wider" style={{ color: m.color }}>
              {m.topic}
            </span>
          </div>
          <h3 className="mt-1 text-sm font-semibold text-foreground">{m.title}</h3>
          <p className="mt-2 font-mono text-lg font-black" style={{ color: m.color, textShadow: `0 0 10px ${m.color}55` }}>
            “{m.mnemonic}”
          </p>
          <p className="mt-1 text-xs text-muted-foreground">{m.meaning}</p>
        </motion.div>
      ))}
    </div>
  );
}
