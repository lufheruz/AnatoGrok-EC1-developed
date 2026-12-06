"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { X, ZoomIn } from "lucide-react";
import { ImageViewer } from "./ImageViewer";
import { DriveImage } from "./DriveImage";

interface ImageLightboxProps {
  src: string;
  alt: string;
  open: boolean;
  onClose: () => void;
  /** Etiqueta opcional del punto (badge) */
  highlightLetter?: string;
  highlightColor?: string;
  /** Título opcional arriba */
  title?: string;
}

/**
 * Modal fullscreen para ver una imagen anatómica grande con zoom/pan.
 * Se cierra con Esc o clic en el backdrop / botón X.
 */
export function ImageLightbox({
  src,
  alt,
  open,
  onClose,
  highlightLetter,
  highlightColor,
  title,
}: ImageLightboxProps) {
  // Cerrar con tecla Esc
  useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    // Bloquear scroll del body
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handler);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] flex flex-col bg-[oklch(0.05_0.02_200_/_96%)] backdrop-blur-md"
      onClick={onClose}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between border-b border-[oklch(0.5_0.12_190_/_25%)] px-4 py-3"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2">
          <ZoomIn className="h-4 w-4 text-[oklch(0.8_0.15_190)]" />
          <span className="font-mono text-xs text-[oklch(0.8_0.13_190)]">
            {title ?? "Visor de imagen"}
          </span>
        </div>
        <button
          onClick={onClose}
          className="neon-btn flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs"
          aria-label="Cerrar visor"
        >
          <X className="h-4 w-4" /> Cerrar
        </button>
      </div>

      {/* Imagen con zoom/pan */}
      <div
        className="relative flex-1 p-3 sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto h-full max-w-4xl overflow-hidden rounded-xl neon-border-strong">
          <ImageViewer className="h-full w-full">
            <DriveImage
              src={src}
              alt={alt}
              highlightLetter={highlightLetter}
              highlightColor={highlightColor}
            />
          </ImageViewer>
        </div>
      </div>

      {/* Footer hint */}
      <div
        className="border-t border-[oklch(0.5_0.12_190_/_25%)] px-4 py-2 text-center"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="font-mono text-[10px] text-muted-foreground">
          Rueda del mouse o +/− para zoom · Arrastra para mover · Doble clic para restablecer · Esc para cerrar
        </p>
      </div>
    </motion.div>
  );
}
