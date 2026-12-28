"use client";

import React, { useEffect, useRef } from "react";
import type { GyroVector } from "@/hooks/useMobileGyro";

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
  maxTilt?: number;
  gyroActive?: boolean;
  gyroVectorRef?: React.RefObject<GyroVector>;
}

/**
 * Reusable interactive 3D Glassmorphism tilt card with zero-rerender DOM updates.
 * Supports desktop pointer hover and mobile hardware gyroscope tilt + holographic sheen.
 */
export function TiltCard({
  children,
  className = "",
  glowColor = "rgba(34, 211, 238, 0.22)",
  maxTilt = 8,
  gyroActive = false,
  gyroVectorRef,
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);
  const pointerRafRef = useRef<number>(0);

  useEffect(() => {
    const card = cardRef.current;
    const spot = spotlightRef.current;
    const sheen = sheenRef.current;
    if (!card || !spot || !sheen) return;

    if (!gyroActive) {
      card.style.transform = "perspective(1100px) rotateX(0deg) rotateY(0deg)";
      spot.style.opacity = "0";
      sheen.style.opacity = "0";
      return;
    }

    let rafId = 0;
    const current = { x: 0, y: 0 };

    const tick = () => {
      if (document.hidden) {
        rafId = 0;
        return;
      }

      const gv = gyroVectorRef?.current;
      const targetX = gv?.active ? gv.x : 0;
      const targetY = gv?.active ? gv.y : 0;

      current.x += (targetX - current.x) * 0.16;
      current.y += (targetY - current.y) * 0.16;

      const rotateY = current.x * maxTilt;
      const rotateX = -current.y * maxTilt;
      const sx = 50 + current.x * 42;
      const sy = 50 + current.y * 42;
      const tiltMag = Math.min(1, Math.hypot(current.x, current.y));

      card.style.transform = `perspective(1100px) rotateX(${rotateX.toFixed(
        2
      )}deg) rotateY(${rotateY.toFixed(2)}deg)`;
      spot.style.opacity = (0.35 + tiltMag * 0.65).toFixed(2);
      spot.style.background = `radial-gradient(400px circle at ${sx.toFixed(
        1
      )}% ${sy.toFixed(1)}%, ${glowColor}, transparent 62%)`;

      const bandPos = 50 + current.x * 28 + current.y * 10;
      sheen.style.opacity = (0.28 + tiltMag * 0.62).toFixed(2);
      sheen.style.background = `linear-gradient(125deg, transparent ${(
        bandPos - 28
      ).toFixed(1)}%, rgba(255,255,255,${(0.08 + tiltMag * 0.14).toFixed(
        3
      )}) ${(bandPos - 4).toFixed(1)}%, rgba(34,211,238,${(
        0.07 +
        tiltMag * 0.13
      ).toFixed(3)}) ${(bandPos + 6).toFixed(1)}%, transparent ${(
        bandPos + 30
      ).toFixed(1)}%)`;

      rafId = requestAnimationFrame(tick);
    };

    const handleVisibility = () => {
      if (!document.hidden && !rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    document.addEventListener("visibilitychange", handleVisibility);
    rafId = requestAnimationFrame(tick);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [gyroActive, gyroVectorRef, maxTilt, glowColor]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (gyroActive) return;
    if (
      typeof window !== "undefined" &&
      !window.matchMedia("(pointer: fine)").matches
    ) {
      return;
    }

    const clientX = e.clientX;
    const clientY = e.clientY;
    if (pointerRafRef.current) return;

    pointerRafRef.current = requestAnimationFrame(() => {
      pointerRafRef.current = 0;
      const el = cardRef.current;
      const spot = spotlightRef.current;
      if (!el || !spot) return;
      const rect = el.getBoundingClientRect();
      const px = (clientX - rect.left) / Math.max(rect.width, 1);
      const py = (clientY - rect.top) / Math.max(rect.height, 1);

      const rotateY = (px - 0.5) * (maxTilt * 2);
      const rotateX = (0.5 - py) * (maxTilt * 2);

      el.style.transform = `perspective(1100px) rotateX(${rotateX.toFixed(
        2
      )}deg) rotateY(${rotateY.toFixed(2)}deg)`;
      spot.style.opacity = "1";
      spot.style.background = `radial-gradient(420px circle at ${(
        px * 100
      ).toFixed(1)}% ${(py * 100).toFixed(1)}%, ${glowColor}, transparent 60%)`;
    });
  };

  const handleMouseLeave = () => {
    if (gyroActive) return;
    if (pointerRafRef.current) {
      cancelAnimationFrame(pointerRafRef.current);
      pointerRafRef.current = 0;
    }
    if (cardRef.current) {
      cardRef.current.style.transform =
        "perspective(1100px) rotateX(0deg) rotateY(0deg)";
    }
    if (spotlightRef.current) {
      spotlightRef.current.style.opacity = "0";
    }
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: "perspective(1100px) rotateX(0deg) rotateY(0deg)",
      }}
      className={`relative overflow-hidden ${
        gyroActive ? "" : "transition-transform duration-200 ease-out"
      } ${className}`}
    >
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{ opacity: 0 }}
      />
      <div
        ref={sheenRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{ opacity: 0 }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
