"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Award, ExternalLink, ShieldCheck, X } from "lucide-react";
import { cvData, CertificateCategory, CertificateItem, withBasePath } from "@/data/cvData";
import { TiltCard } from "./TiltCard";

const certCategories: CertificateCategory[] = [
  "Semua",
  "Desain & Media",
  "Teknologi / IT",
  "Prestasi",
];

export function CertificatesSection() {
  const [filter, setFilter] = useState<CertificateCategory>("Semua");
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(
    null
  );

  const visibleCertificates =
    filter === "Semua"
      ? cvData.certificates
      : cvData.certificates.filter((c) => c.category === filter);

  return (
    <section
      id="sertifikat"
      className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6"
    >
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#2dd4bf]/30 bg-[#2dd4bf]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#2dd4bf]">
            <Award className="h-3.5 w-3.5" />
            Sertifikat &amp; Prestasi
          </span>
          <h2 className="mt-3 font-[family-name:var(--font-space)] text-3xl font-bold text-[#faf6ee] sm:text-4xl">
            Lisensi, Sertifikasi &amp; Penghargaan
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[#9fb4c7]">
            Galeri khusus untuk menampung koleksi sertifikat kompetensi dan
            piagam prestasi kamu dengan filter kategori dan tampilan zoom.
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
                  : "border border-white/10 bg-[#122332]/80 text-[#9fb4c7] hover:border-white/25 hover:text-[#faf6ee]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {visibleCertificates.map((cert, idx) => (
          <motion.div
            key={cert.id}
            layout
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, delay: idx * 0.06 }}
          >
            <TiltCard
              glowColor="rgba(45, 212, 191, 0.18)"
              className="flex h-full flex-col justify-between rounded-3xl border border-white/10 bg-[#122332]/85 p-6 backdrop-blur-md"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#2dd4bf]/30 bg-[#2dd4bf]/10 text-[#2dd4bf]">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-[family-name:var(--font-jetbrains)] text-[11px] text-[#f2b705]">
                    {cert.year}
                  </span>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-white/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#faf6ee]">
                    {cert.category}
                  </span>
                  {cert.isTemplate && (
                    <span className="rounded-md border border-dashed border-[#f2b705]/40 px-2 py-0.5 text-[10px] text-[#f2b705]">
                      Slot Siap Diisi
                    </span>
                  )}
                </div>

                <h3 className="mt-3 font-[family-name:var(--font-space)] text-lg font-bold text-[#faf6ee]">
                  {cert.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-[#2dd4bf]">
                  {cert.issuer}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#c6d6e4]">
                  {cert.description}
                </p>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                <button
                  type="button"
                  onClick={() => setSelectedCert(cert)}
                  className="text-xs font-semibold text-[#f2b705] hover:underline"
                >
                  Detail Sertifikat →
                </button>
                {cert.credentialUrl && (
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-[#9fb4c7] hover:text-[#faf6ee]"
                  >
                    Verifikasi
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            </TiltCard>
          </motion.div>
        ))}
      </div>

      {/* Certificate Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-3xl border border-white/15 bg-[#122332] p-6 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#2dd4bf]">
                    {selectedCert.category} • {selectedCert.year}
                  </span>
                  <h3 className="mt-1 font-[family-name:var(--font-space)] text-xl font-bold text-[#faf6ee]">
                    {selectedCert.title}
                  </h3>
                  <p className="text-sm text-[#f2b705]">{selectedCert.issuer}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCert(null)}
                  className="rounded-xl border border-white/15 p-2 text-[#9fb4c7] hover:text-[#faf6ee]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {selectedCert.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={withBasePath(selectedCert.image)}
                  alt={selectedCert.title}
                  className="mt-4 max-h-72 w-full rounded-2xl border border-white/10 object-contain bg-[#0b1620]"
                />
              ) : (
                <div className="mt-4 flex h-40 items-center justify-center rounded-2xl border border-dashed border-white/15 bg-[#0b1620]/70 p-4 text-center text-xs text-[#9fb4c7]">
                  Scan / gambar sertifikat bisa ditampilkan di sini setelah file
                  ditaruh di <code className="mx-1 text-[#f2b705]">public/images/</code>{" "}
                  dan ditambahkan ke <code className="mx-1 text-[#2dd4bf]">certificates</code> di{" "}
                  <code className="mx-1 text-[#f2b705]">cvData.ts</code>.
                </div>
              )}

              <p className="mt-4 text-sm leading-relaxed text-[#d4e1ec]">
                {selectedCert.description}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
