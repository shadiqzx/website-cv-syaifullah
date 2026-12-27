"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { RotateCw, MapPin, Sparkles, Mail, Phone, CheckCircle2 } from "lucide-react";
import { cvData, withBasePath } from "@/data/cvData";
import { TiltCard } from "./TiltCard";

/**
 * Interactive 3D Flip ID Pass Card with mouse tilt and front/back reveal.
 */
export function HeroIdCard() {
  const [flipped, setFlipped] = useState(false);
  const [imgError, setImgError] = useState(false);
  const { profile } = cvData;
  const hasAvatar = Boolean(profile.avatarImage) && !imgError;

  return (
    <div className="relative mx-auto w-full max-w-[360px]">
      {/* Decorative Lanyard Clip */}
      <div className="mx-auto flex flex-col items-center">
        <div className="h-8 w-5 rounded-t-md bg-gradient-to-b from-[#f2b705] to-[#b8860b] shadow-md" />
        <div className="h-3 w-12 rounded-full border border-white/20 bg-[#162b3d] shadow-inner" />
      </div>

      <TiltCard
        maxTilt={10}
        glowColor="rgba(242, 183, 5, 0.22)"
        className="mt-1 rounded-3xl border border-white/15 bg-gradient-to-br from-[#162b3d]/95 via-[#10202e]/95 to-[#0b1620]/95 shadow-[0_25px_70px_-15px_rgba(0,0,0,0.75)] backdrop-blur-xl"
      >
        <div style={{ perspective: "1200px" }} className="p-6">
          <motion.div
            animate={{ rotateY: flipped ? 180 : 0 }}
            transition={{ duration: 0.65, type: "spring", stiffness: 180, damping: 20 }}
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
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-[#2dd4bf]/30 bg-[#2dd4bf]/10 px-3 py-1 text-[11px] font-medium text-[#2dd4bf]">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#2dd4bf]" />
                    CREATIVE PASS • 2026
                  </span>
                  <button
                    type="button"
                    onClick={() => setFlipped(true)}
                    title="Putar kartu untuk lihat kontak cepat"
                    className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-[#faf6ee] transition hover:border-[#f2b705]/60 hover:text-[#f2b705]"
                  >
                    <RotateCw className="h-3 w-3" />
                    Putar 3D
                  </button>
                </div>

                {/* Avatar or Stylized Monogram */}
                <div className="mt-5 flex items-center gap-4">
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border-2 border-[#f2b705]/60 bg-gradient-to-br from-[#1e394f] to-[#0e1b26] shadow-lg">
                    {hasAvatar ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={withBasePath(profile.avatarImage)}
                        alt={profile.fullName}
                        onError={() => setImgError(true)}
                        className="h-full w-full object-cover object-top"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center">
                        <span className="font-[family-name:var(--font-space)] text-2xl font-bold tracking-tight text-[#f2b705]">
                          SA
                        </span>
                        <span className="text-[9px] uppercase tracking-widest text-[#9fb4c7]">
                          Studio
                        </span>
                      </div>
                    )}
                  </div>
                  <div>
                    <h2 className="font-[family-name:var(--font-space)] text-xl font-bold leading-tight text-[#faf6ee]">
                      {profile.fullName}
                    </h2>
                    <p className="mt-1 text-xs font-medium text-[#f2b705]">
                      {profile.role}
                    </p>
                    <div className="mt-2 inline-flex items-center gap-1 text-[11px] text-[#9fb4c7]">
                      <MapPin className="h-3 w-3 text-[#2dd4bf]" />
                      <span>Kota Bekasi, ID</span>
                    </div>
                  </div>
                </div>

                {/* Focus Pills */}
                <div className="mt-6 space-y-2.5 rounded-2xl border border-white/10 bg-[#0b1620]/60 p-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#9fb4c7]">Bidang Utama</span>
                    <span className="font-semibold text-[#faf6ee]">
                      Media & Desain Grafis
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#9fb4c7]">Pendidikan</span>
                    <span className="font-semibold text-[#faf6ee]">
                      Teknik Informatika
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#9fb4c7]">Pengalaman</span>
                    <span className="font-semibold text-[#f2b705]">
                      CV. Darusyifa Int.
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                <div className="flex items-center gap-1.5 text-xs text-[#9fb4c7]">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#2dd4bf]" />
                  <span>Media Cetak & Digital</span>
                </div>
                <span className="font-[family-name:var(--font-jetbrains)] text-[11px] text-[#f2b705]/90">
                  #CV-DIGITAL
                </span>
              </div>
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
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#f2b705]">
                    <Sparkles className="h-3.5 w-3.5" />
                    KONTAK CEPAT
                  </span>
                  <button
                    type="button"
                    onClick={() => setFlipped(false)}
                    className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-[#faf6ee] transition hover:border-[#f2b705]/60 hover:text-[#f2b705]"
                  >
                    <RotateCw className="h-3 w-3" />
                    Kembali
                  </button>
                </div>

                <p className="mt-4 text-xs leading-relaxed text-[#9fb4c7]">
                  {profile.availability}. Hubungi langsung melalui WhatsApp atau
                  email untuk diskusi proyek, magang, maupun kesempatan kerja.
                </p>

                <div className="mt-5 space-y-3">
                  <a
                    href={profile.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#0b1620]/70 p-3.5 text-xs transition hover:border-[#2dd4bf]/50 hover:bg-[#122636]"
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#2dd4bf]/15 text-[#2dd4bf]">
                      <Phone className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-[10px] uppercase tracking-wider text-[#9fb4c7]">
                        WhatsApp / Telepon
                      </div>
                      <div className="font-semibold text-[#faf6ee]">
                        {profile.phoneDisplay}
                      </div>
                    </div>
                  </a>

                  <a
                    href={`mailto:${profile.email}`}
                    className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#0b1620]/70 p-3.5 text-xs transition hover:border-[#f2b705]/50 hover:bg-[#122636]"
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f2b705]/15 text-[#f2b705]">
                      <Mail className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-[10px] uppercase tracking-wider text-[#9fb4c7]">
                        Email Aktif
                      </div>
                      <div className="font-semibold text-[#faf6ee]">
                        {profile.email}
                      </div>
                    </div>
                  </a>
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3 text-center text-[11px] text-[#9fb4c7]">
                Aktif di{" "}
                <span className="font-semibold text-[#f2b705]">
                  IG @poelnextdoor
                </span>{" "}
                •{" "}
                <span className="font-semibold text-[#2dd4bf]">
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
