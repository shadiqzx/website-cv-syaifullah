"use client";

import React, { useEffect, useRef, useState } from "react";
import { withBasePath } from "@/data/cvData";

interface ProtectedImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  watermarkText?: string;
  maxRenderWidth?: number;
  onErrorFallback?: () => void;
}

/**
 * Renders an image into an HTML5 <canvas> with optional baked watermark
 * and an anti-drag / anti-right-click overlay to deter casual downloading.
 */
export function ProtectedImage({
  src,
  alt,
  className = "",
  imgClassName = "h-full w-full object-cover",
  watermarkText,
  maxRenderWidth = 1000,
  onErrorFallback,
}: ProtectedImageProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!src) return;
    let cancelled = false;
    const img = new Image();
    img.crossOrigin = "anonymous";

    img.onload = () => {
      if (cancelled) return;
      const canvas = canvasRef.current;
      if (!canvas) return;

      const scale = Math.min(1, maxRenderWidth / Math.max(img.naturalWidth, 1));
      const targetW = Math.max(1, Math.round(img.naturalWidth * scale));
      const targetH = Math.max(1, Math.round(img.naturalHeight * scale));

      canvas.width = targetW;
      canvas.height = targetH;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.clearRect(0, 0, targetW, targetH);
      ctx.drawImage(img, 0, 0, targetW, targetH);

      if (watermarkText) {
        ctx.save();
        const fontSize = Math.max(13, Math.round(targetW * 0.026));
        ctx.font = `700 ${fontSize}px system-ui, sans-serif`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";

        // Subtle diagonal repeating watermark baked into canvas pixels
        ctx.translate(targetW / 2, targetH / 2);
        ctx.rotate(-Math.PI / 7);

        const stepX = Math.max(240, Math.round(targetW * 0.44));
        const stepY = Math.max(110, Math.round(targetH * 0.28));

        for (let y = -targetH; y <= targetH; y += stepY) {
          for (let x = -targetW; x <= targetW; x += stepX) {
            ctx.lineWidth = 2;
            ctx.strokeStyle = "rgba(15, 23, 42, 0.22)";
            ctx.strokeText(watermarkText, x, y);
            ctx.fillStyle = "rgba(255, 255, 255, 0.24)";
            ctx.fillText(watermarkText, x, y);
          }
        }
        ctx.restore();
      }

      setLoaded(true);
    };

    img.onerror = () => {
      if (!cancelled && onErrorFallback) {
        onErrorFallback();
      }
    };

    img.src = withBasePath(src);

    return () => {
      cancelled = true;
    };
  }, [src, watermarkText, maxRenderWidth, onErrorFallback]);

  const blockAction = (e: React.SyntheticEvent) => {
    e.preventDefault();
  };

  return (
    <div
      onContextMenu={blockAction}
      onDragStart={blockAction}
      className={`relative select-none overflow-hidden ${className}`}
      style={{
        WebkitUserSelect: "none",
        WebkitTouchCallout: "none",
      }}
    >
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 animate-pulse bg-slate-800/40"
        />
      )}

      <canvas
        ref={canvasRef}
        role="img"
        aria-label={alt}
        onContextMenu={blockAction}
        onDragStart={blockAction}
        className={`pointer-events-none block select-none ${imgClassName} ${
          loaded ? "opacity-100" : "opacity-0"
        } transition-opacity duration-300`}
      />

      {/* Transparent protective shield over canvas */}
      <div
        aria-hidden="true"
        onContextMenu={blockAction}
        onDragStart={blockAction}
        className="absolute inset-0 z-10 select-none bg-transparent"
      />
    </div>
  );
}
