"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface DriveImageProps {
  src: string;
  alt: string;
  className?: string;
  /** Punto resaltado (para mostrar badge) */
  highlightLetter?: string;
  highlightColor?: string;
}

/**
 * Muestra una imagen real del Drive (optimizada WebP local) con:
 * - Lazy loading nativo (loading="lazy")
 * - Placeholder neón mientras carga
 * - Decoding async para no bloquear render
 * - Fade-in al cargar
 * - Detección de imágenes en caché (img.complete) para evitar quedarse en "CARGANDO"
 */
export function DriveImage({
  src,
  alt,
  className,
  highlightLetter,
  highlightColor,
}: DriveImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  // Al cambiar src: resetear estado y comprobar si ya está en caché/completa
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setLoaded(false);
    setError(false);
    // Si la imagen ya está completa (caché del navegador), marcar como cargada
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setLoaded(true);
    }
  }, [src]);

  // Ref callback: detecta imágenes completas justo al montar el <img>
  const imgCallbackRef = (img: HTMLImageElement | null) => {
    imgRef.current = img;
    if (img && img.complete && img.naturalWidth > 0 && !loaded) {
      setLoaded(true);
    }
  };

  return (
    <div className={cn("relative h-full w-full overflow-hidden", className)}>
      {/* Placeholder neón mientras carga */}
      {!loaded && !error && (
        <div className="absolute inset-0 flex items-center justify-center bg-[oklch(0.1_0.02_200)]">
          <div className="flex flex-col items-center gap-2">
            <div className="relative h-10 w-10">
              <div className="absolute inset-0 rounded-full border-2 border-[oklch(0.6_0.12_190_/_30%)]" />
              <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-[oklch(0.85_0.17_190)]" style={{ animationDuration: "0.9s" }} />
            </div>
            <span className="font-mono text-[10px] tracking-widest text-[oklch(0.7_0.12_190)]">
              CARGANDO…
            </span>
          </div>
        </div>
      )}

      {error ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-[oklch(0.1_0.02_200)] p-4 text-center">
          <span className="font-mono text-xs text-[oklch(0.8_0.15_25)]">⚠ No se pudo cargar</span>
          <span className="text-[10px] text-muted-foreground break-all">{src.split("/").pop()}</span>
        </div>
      ) : (
        <img
          ref={imgCallbackRef}
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setError(true)}
          draggable={false}
          className={cn(
            "h-full w-full object-contain transition-opacity duration-300",
            loaded ? "opacity-100" : "opacity-0"
          )}
          style={{ filter: "drop-shadow(0 0 12px oklch(0.6 0.14 190 / 25%))" }}
        />
      )}

      {/* Badge del punto resaltado */}
      {highlightLetter && loaded && (
        <div
          className="pointer-events-none absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full font-mono text-sm font-black"
          style={{
            background: highlightColor
              ? `oklch(0.7 0.18 ${colorToHue(highlightColor)} / 85%)`
              : "oklch(0.7 0.18 190 / 85%)",
            color: "oklch(0.1 0.02 200)",
            border: `1.5px solid ${highlightColor || "oklch(0.85 0.17 190)"}`,
            boxShadow: `0 0 16px ${highlightColor || "oklch(0.85 0.17 190 / 60%)"}`,
          }}
        >
          {highlightLetter.toUpperCase()}
        </div>
      )}
    </div>
  );
}

/** Convierte un nombre de color a un hue aproximado para oklch. */
function colorToHue(color?: string): number {
  if (!color) return 190;
  const c = color.toLowerCase();
  const map: Record<string, number> = {
    rojo: 25,
    azul: 240,
    celeste: 200,
    verde: 150,
    morado: 300,
    fucsia: 330,
    rosado: 350,
    blanco: 0,
  };
  for (const k of Object.keys(map)) {
    if (c.includes(k)) return map[k];
  }
  return 190;
}
