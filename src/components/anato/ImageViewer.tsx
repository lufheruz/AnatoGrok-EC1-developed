"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Minus, Plus, Maximize, Move } from "lucide-react";
import { cn } from "@/lib/utils";

interface ImageViewerProps {
  children: React.ReactNode;
  className?: string;
  minZoom?: number;
  maxZoom?: number;
}

/**
 * Visor de imagen con zoom (rueda del mouse o botones +/−) y pan (arrastrar).
 * Soporta touch en móvil.
 */
export function ImageViewer({
  children,
  className,
  minZoom = 1,
  maxZoom = 4,
}: ImageViewerProps) {
  const [zoom, setZoom] = useState(1);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0, posX: 0, posY: 0 });
  const containerRef = useRef<HTMLDivElement>(null);

  const clampZoom = useCallback(
    (z: number) => Math.min(maxZoom, Math.max(minZoom, z)),
    [minZoom, maxZoom]
  );

  const handleZoomIn = useCallback(() => {
    setZoom((z) => clampZoom(z + 0.4));
  }, [clampZoom]);

  const handleZoomOut = useCallback(() => {
    setZoom((z) => {
      const next = clampZoom(z - 0.4);
      if (next === 1) setPos({ x: 0, y: 0 });
      return next;
    });
  }, [clampZoom]);

  const handleReset = useCallback(() => {
    setZoom(1);
    setPos({ x: 0, y: 0 });
  }, []);

  const handleWheel = useCallback(
    (e: React.WheelEvent) => {
      e.preventDefault();
      const delta = e.deltaY > 0 ? -0.25 : 0.25;
      setZoom((z) => {
        const next = clampZoom(z + delta);
        if (next === 1) setPos({ x: 0, y: 0 });
        return next;
      });
    },
    [clampZoom]
  );

  // Pan con pointer events (mouse + touch)
  const handlePointerDown = useCallback(
    (e: React.PointerEvent) => {
      if (zoom === 1) return;
      (e.target as HTMLElement).setPointerCapture(e.pointerId);
      setIsDragging(true);
      dragStart.current = { x: e.clientX, y: e.clientY, posX: pos.x, posY: pos.y };
    },
    [zoom, pos.x, pos.y]
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - dragStart.current.x;
      const dy = e.clientY - dragStart.current.y;
      setPos({ x: dragStart.current.posX + dx, y: dragStart.current.posY + dy });
    },
    [isDragging]
  );

  const handlePointerUp = useCallback((e: React.PointerEvent) => {
    (e.target as HTMLElement).releasePointerCapture?.(e.pointerId);
    setIsDragging(false);
  }, []);

  // Doble clic = reset
  const handleDoubleClick = useCallback(() => {
    handleReset();
  }, [handleReset]);

  // Prevenir scroll de página al hacer zoom con rueda
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) < 1) return;
      e.preventDefault();
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, []);

  const canPan = zoom > 1;

  return (
    <div className={cn("relative", className)}>
      <div
        ref={containerRef}
        onWheel={handleWheel}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onDoubleClick={handleDoubleClick}
        className={cn(
          "relative h-full w-full overflow-hidden rounded-lg select-none touch-none",
          canPan ? "cursor-grab" : "cursor-zoom-in",
          isDragging && "cursor-grabbing"
        )}
        style={{ background: "oklch(0.08 0.02 200)" }}
      >
        <div
          className="absolute inset-0 flex items-center justify-center transition-transform duration-100 ease-out"
          style={{
            transform: `translate(${pos.x}px, ${pos.y}px) scale(${zoom})`,
            transformOrigin: "center center",
          }}
        >
          {children}
        </div>

        {/* Indicador de zoom */}
        <div className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-black/50 px-3 py-1 text-[10px] font-mono text-[oklch(0.85_0.14_190)] backdrop-blur-sm">
          {Math.round(zoom * 100)}%
        </div>

        {canPan && (
          <div className="pointer-events-none absolute top-2 left-1/2 -translate-x-1/2 flex items-center gap-1 rounded-full bg-black/50 px-2.5 py-1 text-[10px] font-mono text-[oklch(0.7_0.12_190)] backdrop-blur-sm">
            <Move className="h-3 w-3" /> Arrastra para mover
          </div>
        )}
      </div>

      {/* Controles de zoom */}
      <div className="absolute right-2 top-2 flex flex-col gap-1.5">
        <button
          onClick={handleZoomIn}
          className="neon-btn flex h-9 w-9 items-center justify-center rounded-md backdrop-blur-sm"
          aria-label="Acercar"
          title="Acercar (+)"
        >
          <Plus className="h-4 w-4" />
        </button>
        <button
          onClick={handleZoomOut}
          className="neon-btn flex h-9 w-9 items-center justify-center rounded-md backdrop-blur-sm"
          aria-label="Alejar"
          title="Alejar (−)"
        >
          <Minus className="h-4 w-4" />
        </button>
        <button
          onClick={handleReset}
          className="neon-btn flex h-9 w-9 items-center justify-center rounded-md backdrop-blur-sm"
          aria-label="Restablecer zoom"
          title="Restablecer (doble clic)"
        >
          <Maximize className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
