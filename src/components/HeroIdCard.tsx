"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  RotateCw,
  MapPin,
  Sparkles,
  Mail,
  Phone,
  CheckCircle2,
  Compass,
  Crosshair,
} from "lucide-react";
import { cvData } from "@/data/cvData";
import { TiltCard } from "./TiltCard";
import { ProtectedImage } from "./ProtectedImage";
import type { MobileGyroState } from "@/hooks/useMobileGyro";

interface HeroIdCardProps {
  gyro?: MobileGyroState;
}

/**
 * Interactive 3D Glassmorphism Flip ID Pass Card with protected portrait and mobile gyro tilt.
 */
export function HeroIdCard({ gyro }: HeroIdCardProps) {
  const [flipped, setFlipped] = useState(false);
  const [imgError, setImgError] = useState(false);
  const { profile, certificates } = cvData;

  const gyroActive = gyro?.status === "active";
  const showGyroControl =
    Boolean(gyro?.isMobile) &&
    gyro?.status !== "unsupported" &&
    gyro?.status !== "checking";

  const cardPhoto = profile.outdoorPortraitImage || profile.avatarImage;
  const hasAvatar = Boolean(cardPhoto) && !imgError;

  return (
    <div className="relative mx-auto w-full max-w-[365px]">
      {/* Metallic Lanyard Clip */}
      <div className="mx-auto flex flex-col items-center">
        <div className="h-7 w-5 rounded-t-md bg-gradient-to-b from-amber-300 via-amber-500 to-amber-700 shadow-[0_4px_14px_rgba(245,158,11,0.45)]" />
        <div className="h-3 w-12 rounded-full border border-white/30 bg-white/15 shadow-inner" />
      </div>

      <TiltCard
        maxTilt={gyroActive ? 13 : 9}
        gyroActive={gyroActive}
        gyroVectorRef={gyro?.vectorRef}
        glowColor="rgba(34, 211, 238, 0.25)"
        className="mt-1 rounded-[1.85rem] border border-white/25 bg-gradient-to-br from-white/[0.14] via-slate-900/65 to-cyan-950/50 shadow-[0_24px_65px_-12px_rgba(6,182,212,0.28),0_18px_40px_-15px_rgba(0,0,0,0.85),inset_0_1px_1px_rgba(255,255,255,0.38)] backdrop-blur-md"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/70 to-transparent"
        />

        <div style={{ perspective: "1200px" }} className="p-6">
          <motion.div
            animate={{ rotateY: flipped ? 180 : 0 }}
            transition={{ duration: 0.55, type: "spring", stiffness: 200, damping: 22 }}
            style={{ transformStyle: "preserve-3d" }}
            className="relative min-h-[395px]"
          >
            {/* FRONT FACE */}
            <div
              style={{ backfaceVisibility: "hidden" }}
              className={`flex h-full flex-col justify-between ${
                flipped ? "pointer-events-none" : ""
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-300/40 bg-cyan-400/15 px-3 py-1 text-[11px] font-semibold text-cyan-200">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan-300" />
                    CREATIVE PASS • 2026
                  </span>
                  <button
                    type="button"
                    onClick={() => setFlipped(true)}
                    title="Putar kartu untuk lihat kontak cepat"
                    className="inline-flex items-center gap-1 rounded-full border border-white/25 bg-white/10 px-2.5 py-1 text-[11px] font-medium text-white transition hover:border-amber-300/70 hover:bg-amber-400/20 hover:text-amber-200"
                  >
                    <RotateCw className="h-3 w-3" />
                    Putar 3D
                  </button>
                </div>

                {/* Protected HD Portrait */}
                <div className="mt-5 flex items-center gap-4">
                  <div className="relative h-22 w-22 shrink-0 overflow-hidden rounded-2xl border-2 border-cyan-300/70 bg-gradient-to-br from-cyan-500/20 to-indigo-500/20 p-0.5 shadow-[0_10px_28px_-5px_rgba(34,211,238,0.4)]">
                    <div className="h-full w-full overflow-hidden rounded-[14px]">
                      {hasAvatar ? (
                        <ProtectedImage
                          src={cardPhoto}
                          alt={profile.fullName}
                          maxRenderWidth={420}
                          onErrorFallback={() => setImgError(true)}
                          className="h-full w-full"
                          imgClassName="h-full w-full object-cover object-[50%_20%]"
                        />
                      ) : (
                        <ProtectedImage
                          src={profile.logoImage}
                          alt="Logo SA"
                          maxRenderWidth={160}
                          className="h-full w-full"
                          imgClassName="h-full w-full object-cover"
                        />
                      )}
                    </div>
                  </div>
                  <div>
                    <h2 className="font-[family-name:var(--font-space)] text-xl font-bold leading-tight text-white">
                      {profile.fullName}
                    </h2>
                    <p className="mt-1 text-xs font-semibold text-amber-300">
                      Jasa Web, Desain Grafis &amp; Media
                    </p>
                    <div className="mt-2 inline-flex items-center gap-1 text-[11px] text-slate-200">
                      <MapPin className="h-3 w-3 text-cyan-300" />
                      <span>Kota Bekasi, ID</span>
                    </div>
                  </div>
                </div>

                {/* Creative Pass Focus Pills */}
                <div className="mt-6 space-y-2.5 rounded-2xl border border-white/15 bg-slate-950/35 p-4 shadow-inner">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="shrink-0 text-slate-300">Spesialisasi</span>
                    <span className="text-right font-semibold text-white">
                      Media, Desain &amp; Jasa Web
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="shrink-0 text-slate-300">Layanan Web</span>
                    <span className="text-right font-semibold text-cyan-200">
                      Nikahan, Formal, Ultah &amp; Bisnis
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="shrink-0 text-slate-300">Karya &amp; Prestasi</span>
                    <span className="text-right font-semibold text-amber-300">
                      E-KASRT • {certificates.length} Sertifikat
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-white/15 pt-4">
                <div className="flex items-center gap-1.5 text-xs text-slate-200">
                  <CheckCircle2 className="h-3.5 w-3.5 text-cyan-300" />
                  <span>Open Jasa Web &amp; Collab</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-6 w-6 overflow-hidden rounded-lg border border-cyan-300/40 bg-[#090d19] shadow-sm">
                    <ProtectedImage
                      src={profile.logoImage}
                      alt="Logo SA"
                      maxRenderWidth={96}
                      className="h-full w-full"
                      imgClassName="h-full w-full object-cover"
                    />
                  </div>
                  <span className="font-[family-name:var(--font-jetbrains)] text-[11px] font-semibold text-amber-300">
                    @SHADIQZX
                  </span>
                </div>
              </div>

              {showGyroControl && gyro && (
                <div className="mt-3">
                  {gyro.status === "needs-permission" && (
                    <button
                      type="button"
                      onClick={() => void gyro.requestPermissionAndStart()}
                      className="flex w-full items-center justify-center gap-2 rounded-xl border border-cyan-300/45 bg-cyan-400/15 px-3 py-2 text-[11px] font-semibold text-cyan-100 transition hover:bg-cyan-400/25 active:scale-[0.98]"
                    >
                      <Compass className="h-3.5 w-3.5 text-cyan-300" />
                      <span>Aktifkan Sensor Gyro 3D</span>
                    </button>
                  )}

                  {gyro.status === "active" && (
                    <div className="flex items-center justify-between gap-2 rounded-xl border border-cyan-300/35 bg-cyan-400/10 px-3 py-2 text-[11px]">
                      <span className="inline-flex items-center gap-1.5 font-semibold text-cyan-200">
                        <Compass className="h-3.5 w-3.5 text-cyan-300" />
                        <span>Gyro 3D Aktif</span>
                      </span>
                      <div className="flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={gyro.calibrate}
                          title="Reset titik tengah sudut HP"
                          className="inline-flex items-center gap-1 rounded-lg border border-white/20 bg-white/10 px-2 py-1 text-[10px] font-semibold text-white transition hover:border-amber-300/60 hover:text-amber-200 active:scale-95"
                        >
                          <Crosshair className="h-3 w-3" />
                          <span>Kalibrasi</span>
                        </button>
                        <button
                          type="button"
                          onClick={gyro.toggleGyro}
                          className="rounded-lg border border-cyan-300/45 bg-cyan-400/20 px-2 py-1 text-[10px] font-bold text-cyan-100 transition hover:bg-cyan-400/30 active:scale-95"
                        >
                          ON
                        </button>
                      </div>
                    </div>
                  )}

                  {gyro.status === "paused" && (
                    <div className="flex items-center justify-between gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-3 py-2 text-[11px]">
                      <span className="inline-flex items-center gap-1.5 font-medium text-slate-300">
                        <Compass className="h-3.5 w-3.5 text-slate-400" />
                        <span>Gyro 3D Dijeda</span>
                      </span>
                      <button
                        type="button"
                        onClick={gyro.toggleGyro}
                        className="rounded-lg border border-white/25 bg-white/10 px-2.5 py-1 text-[10px] font-bold text-white transition hover:border-cyan-300/60 hover:text-cyan-200 active:scale-95"
                      >
                        Aktifkan
                      </button>
                    </div>
                  )}

                  {gyro.status === "denied" && (
                    <div className="flex items-center justify-between gap-2 rounded-xl border border-amber-300/35 bg-amber-400/10 px-3 py-2 text-[10px] text-amber-100">
                      <span>Izin sensor gerak ditolak browser.</span>
                      <button
                        type="button"
                        onClick={() => void gyro.requestPermissionAndStart()}
                        className="shrink-0 rounded-lg border border-amber-300/50 bg-amber-400/20 px-2 py-1 font-semibold text-amber-200"
                      >
                        Coba Lagi
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* BACK FACE */}
            <div
              style={{
                backfaceVisibility: "hidden",
                transform: "rotateY(180deg)",
              }}
              className={`absolute inset-0 flex flex-col justify-between ${
                !flipped ? "pointer-events-none" : ""
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300">
                    <Sparkles className="h-3.5 w-3.5" />
                    KONTAK CEPAT
                  </span>
                  <button
                    type="button"
                    onClick={() => setFlipped(false)}
                    className="inline-flex items-center gap-1 rounded-full border border-white/25 bg-white/10 px-2.5 py-1 text-[11px] font-medium text-white transition hover:border-cyan-300/70 hover:text-cyan-200"
                  >
                    <RotateCw className="h-3 w-3" />
                    Kembali
                  </button>
                </div>

                <p className="mt-4 text-xs leading-relaxed text-slate-200">
                  {profile.availability}. Hubungi langsung melalui WhatsApp atau
                  email untuk diskusi proyek, magang, maupun kesempatan kerja.
                </p>

                <div className="mt-5 space-y-3">
                  <a
                    href={profile.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.08] p-3.5 text-xs transition hover:border-cyan-300/60 hover:bg-cyan-400/15"
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-400/20 text-cyan-300">
                      <Phone className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-[10px] uppercase tracking-wider text-slate-300">
                        WhatsApp / Telepon
                      </div>
                      <div className="font-semibold text-white">
                        {profile.phoneDisplay}
                      </div>
                    </div>
                  </a>

                  <a
                    href={`mailto:${profile.email}`}
                    className="flex items-center gap-3 rounded-2xl border border-white/15 bg-white/[0.08] p-3.5 text-xs transition hover:border-amber-300/60 hover:bg-amber-400/15"
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-400/20 text-amber-300">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-[10px] uppercase tracking-wider text-slate-300">
                        Email Aktif
                      </div>
                      <div className="font-semibold text-white">
                        {profile.email}
                      </div>
                    </div>
                  </a>
                </div>
              </div>

              <div className="rounded-xl border border-white/15 bg-white/[0.06] p-3 text-center text-[11px] text-slate-200">
                Aktif di{" "}
                <span className="font-semibold text-amber-300">
                  IG @poelnextdoor
                </span>{" "}
                •{" "}
                <span className="font-semibold text-cyan-300">
                  YT @ShadiqzxChannel
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </TiltCard>
    </div>
  );
}
