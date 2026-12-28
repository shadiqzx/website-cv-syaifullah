"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Award, ExternalLink, ShieldCheck, ZoomIn, X, Calendar, Hash, Lock } from "lucide-react";
import {
  cvData,
  CertificateCategory,
  CertificateItem,
} from "@/data/cvData";
import { TiltCard } from "./TiltCard";
import { ProtectedImage } from "./ProtectedImage";

const certCategories: CertificateCategory[] = [
  "Semua",
  "AI & Automation",
  "Cyber Security",
  "Prestasi & Kampus",
];

export function CertificatesSection() {
  const [filter, setFilter] = useState<CertificateCategory>("Semua");
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(
    null
  );

  useEffect(() => {
    if (!selectedCert) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedCert(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedCert]);

  const visibleCertificates =
    filter === "Semua"
      ? cvData.certificates
      : cvData.certificates.filter((c) => c.category === filter);

  const countForCategory = (cat: CertificateCategory) =>
    cat === "Semua"
      ? cvData.certificates.length
      : cvData.certificates.filter((c) => c.category === cat).length;

  return (
    <section
      id="sertifikat"
      className="relative mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12"
    >
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#2dd4bf]/30 bg-[#2dd4bf]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#2dd4bf]">
            <Award className="h-3.5 w-3.5" />
            Sertifikat &amp; Prestasi ({cvData.certificates.length})
          </span>
          <h2 className="mt-3 font-[family-name:var(--font-space)] text-3xl font-bold text-[#faf6ee] sm:text-4xl">
            Lisensi, Sertifikasi &amp; Penghargaan
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[#9fb4c7]">
            Klik sertifikat untuk memperbesar detailnya. Dilengkapi proteksi
            tampilan &amp; watermark untuk mencegah pengunduhan gambar secara langsung.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {certCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                filter === cat
                  ? "bg-[#2dd4bf] text-[#0b1620] shadow-md shadow-[#2dd4bf]/20"
                  : "border border-white/15 bg-white/[0.06] text-slate-300 hover:border-white/30 hover:text-white"
              }`}
            >
              {cat} ({countForCategory(cat)})
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visibleCertificates.map((cert, idx) => (
          <motion.div
            key={cert.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: Math.min(idx * 0.03, 0.2) }}
          >
            <TiltCard
              glowColor="rgba(45, 212, 191, 0.18)"
              className="glass-surface group flex h-full flex-col justify-between rounded-3xl p-4"
            >
              <div>
                {/* Protected Certificate Thumbnail */}
                <button
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  className="relative block aspect-[16/11] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0b1620] text-left focus:outline-none focus:ring-2 focus:ring-[#2dd4bf]"
                >
                  {cert.image ? (
                    <ProtectedImage
                      src={cert.image}
                      alt={cert.title}
                      watermarkText="SYAIFULLAH ASSHADIQ • CV"
                      maxRenderWidth={540}
                      className="h-full w-full"
                      imgClassName="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-[#2dd4bf]">
                      <ShieldCheck className="h-8 w-8" />
                    </div>
                  )}

                  <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-[#0b1620]/80 via-transparent to-transparent opacity-70 transition group-hover:opacity-90" />

                  <span className="absolute left-2.5 top-2.5 z-20 rounded-full bg-[#0b1620]/85 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#2dd4bf]">
                    {cert.category}
                  </span>

                  <span className="absolute right-2.5 top-2.5 z-20 rounded-full border border-white/15 bg-[#0b1620]/85 px-2.5 py-1 font-[family-name:var(--font-jetbrains)] text-[10px] font-semibold text-[#f2b705]">
                    {cert.year}
                  </span>

                  <span className="absolute bottom-2.5 right-2.5 z-20 inline-flex items-center gap-1 rounded-full bg-[#f2b705] px-2.5 py-1 text-[10px] font-bold text-[#0b1620] opacity-0 shadow-lg transition duration-300 group-hover:opacity-100">
                    <ZoomIn className="h-3 w-3" />
                    Perbesar
                  </span>
                </button>

                <div className="px-1 pt-4">
                  <h3 className="font-[family-name:var(--font-space)] text-base font-bold leading-snug text-[#faf6ee]">
                    {cert.title}
                  </h3>
                  <p className="mt-1.5 text-xs font-medium text-[#2dd4bf]">
                    {cert.issuer}
                  </p>
                  <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-[#9fb4c7]">
                    {cert.description}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-white/10 px-1 pt-3">
                <button
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  className="text-xs font-semibold text-[#f2b705] hover:underline"
                >
                  Lihat Detail &amp; Foto →
                </button>
                {cert.date && (
                  <span className="font-[family-name:var(--font-jetbrains)] text-[10px] text-[#9fb4c7]">
                    {cert.date}
                  </span>
                )}
              </div>
            </TiltCard>
          </motion.div>
        ))}
      </div>

      {/* Certificate Zoom Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-surface max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-3xl bg-slate-900/95 p-5 shadow-2xl sm:p-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#2dd4bf]">
                    {selectedCert.category} • {selectedCert.year}
                  </span>
                  <h3 className="mt-1 font-[family-name:var(--font-space)] text-xl font-bold text-[#faf6ee] sm:text-2xl">
                    {selectedCert.title}
                  </h3>
                  <p className="mt-0.5 text-sm font-medium text-[#f2b705]">
                    {selectedCert.issuer}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  aria-label="Tutup modal sertifikat"
                  className="shrink-0 rounded-xl border border-white/15 p-2 text-[#9fb4c7] transition hover:border-white/30 hover:text-[#faf6ee]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {selectedCert.image && (
                <div className="mt-4 overflow-hidden rounded-2xl border border-white/10 bg-[#0b1620]">
                  <ProtectedImage
                    src={selectedCert.image}
                    alt={selectedCert.title}
                    watermarkText="SYAIFULLAH ASSHADIQ • CV"
                    maxRenderWidth={1280}
                    className="w-full"
                    imgClassName="max-h-[60vh] w-full object-contain"
                  />
                </div>
              )}

              <p className="mt-4 text-sm leading-relaxed text-[#d4e1ec]">
                {selectedCert.description}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-[#9fb4c7]">
                {selectedCert.date && (
                  <span className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#0b1620]/70 px-3 py-1.5">
                    <Calendar className="h-3.5 w-3.5 text-[#2dd4bf]" />
                    {selectedCert.date}
                  </span>
                )}
                {selectedCert.certificateId && (
                  <span className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-[#0b1620]/70 px-3 py-1.5 font-[family-name:var(--font-jetbrains)]">
                    <Hash className="h-3.5 w-3.5 text-[#f2b705]" />
                    ID: {selectedCert.certificateId}
                  </span>
                )}
                <span className="inline-flex items-center gap-1.5 rounded-xl border border-amber-300/25 bg-amber-400/10 px-3 py-1.5 text-amber-200">
                  <Lock className="h-3.5 w-3.5" />
                  Dilindungi Watermark &amp; Anti-Save
                </span>
                {selectedCert.credentialUrl && (
                  <a
                    href={selectedCert.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[#2dd4bf]/30 bg-[#2dd4bf]/10 px-3 py-1.5 font-semibold text-[#2dd4bf] hover:bg-[#2dd4bf]/20"
                  >
                    Verifikasi Kredensial
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
