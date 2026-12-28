"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FolderKanban,
  ExternalLink,
  Eye,
  X,
  Layers,
  Globe,
  Heart,
  CalendarCheck,
  Gift,
  Store,
  MessageCircle,
  Film,
  Laptop,
} from "lucide-react";
import { cvData, ProjectCategory, ProjectItem } from "@/data/cvData";
import { TiltCard } from "./TiltCard";
import { ProtectedImage } from "./ProtectedImage";

const serviceIcons: Record<string, React.ComponentType<{ className?: string }>> = {
  "srv-wedding": Heart,
  "srv-formal": CalendarCheck,
  "srv-birthday": Gift,
  "srv-commercial": Store,
  "srv-editor": Film,
  "srv-remote-creative": Laptop,
};

const categories: ProjectCategory[] = [
  "Semua",
  "Desain Grafis",
  "Konten Media",
  "Editing Foto",
  "IT & Web",
];

interface PortfolioSectionProps {
  onOrderService?: (inquiryLabel: string) => void;
}

export function PortfolioSection({ onOrderService }: PortfolioSectionProps) {
  const [activeCategory, setActiveCategory] =
    useState<ProjectCategory>("Semua");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedProject]);

  const filteredProjects =
    activeCategory === "Semua"
      ? cvData.projects
      : cvData.projects.filter((p) => p.category === activeCategory);

  return (
    <section id="karya" className="relative mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#f2b705]/30 bg-[#f2b705]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#f2b705]">
            <FolderKanban className="h-3.5 w-3.5" />
            Portofolio &amp; Karya
          </span>
          <h2 className="mt-3 font-[family-name:var(--font-space)] text-3xl font-bold text-[#faf6ee] sm:text-4xl">
            Etalase Proyek Kreatif &amp; Digital
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[#9fb4c7]">
            Layanan pembuatan website custom (nikahan, acara formal, ucapan
            ulang tahun, dan komersial), jasa editor online/offline terjun
            langsung, remote working desain gambar &amp; video editing, serta
            portofolio proyek pilihan.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                activeCategory === cat
                  ? "bg-[#f2b705] text-[#0b1620] shadow-md shadow-[#f2b705]/20"
                  : "border border-white/15 bg-white/[0.06] text-slate-300 hover:border-white/30 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Jasa Pembuatan Website, Editor & Remote Work Showcase */}
      <div className="glass-surface mt-8 rounded-3xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-300/35 bg-cyan-400/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-cyan-200">
              <Globe className="h-3.5 w-3.5" />
              Open Order • Jasa Web, Editor &amp; Remote Work
            </span>
            <h3 className="mt-2 font-[family-name:var(--font-space)] text-xl font-bold text-[#faf6ee]">
              Pilihan Layanan Website, Editing &amp; Remote Kreatif
            </h3>
          </div>
          <span className="text-xs text-[#9fb4c7]">
            Online / Offline Terjun Langsung • Siap Remote Work
          </span>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {cvData.services.map((srv) => {
            const Icon = serviceIcons[srv.id] || Globe;
            return (
              <div
                key={srv.id}
                className="flex flex-col justify-between rounded-2xl border border-white/15 bg-[#0b1620]/75 p-4 transition hover:border-white/30"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/5"
                      style={{ color: srv.accentColor }}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span
                      className="rounded-full px-2.5 py-0.5 text-[10px] font-bold text-[#0b1620]"
                      style={{ backgroundColor: srv.accentColor }}
                    >
                      {srv.badge}
                    </span>
                  </div>
                  <h4 className="mt-3 font-[family-name:var(--font-space)] text-sm font-bold text-[#faf6ee]">
                    {srv.title}
                  </h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#c6d6e4]">
                    {srv.summary}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {srv.features.map((feat) => (
                      <span
                        key={feat}
                        className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[10px] text-[#d4e1ec]"
                      >
                        {feat}
                      </span>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    if (onOrderService) {
                      onOrderService(srv.inquiryLabel);
                    } else {
                      window.open(
                        `${cvData.profile.whatsappUrl}?text=${encodeURIComponent(
                          `Halo ${cvData.profile.shortName}, saya tertarik memesan jasa ${srv.inquiryLabel}.`
                        )}`,
                        "_blank",
                        "noopener,noreferrer"
                      );
                    }
                  }}
                  className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/10 px-3 py-2 text-xs font-semibold text-[#faf6ee] transition hover:border-amber-300/60 hover:bg-[#f2b705] hover:text-[#0b1620]"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  Pesan Layanan Ini
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Project 3D Tilt Cards */}
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {filteredProjects.map((project, idx) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: idx * 0.04 }}
          >
            <TiltCard
              glowColor={`${project.accentColor}28`}
              className="glass-surface group h-full rounded-3xl p-6"
            >
              {/* Visual Preview Area */}
              <div className="relative flex h-44 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-slate-900/90 to-slate-800/70">
                {project.image ? (
                  <ProtectedImage
                    src={project.image}
                    alt={project.title}
                    watermarkText="@SHADIQZX"
                    maxRenderWidth={640}
                    className="h-full w-full"
                    imgClassName="h-full w-full object-cover object-[50%_20%] transition duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex flex-col items-center px-6 text-center">
                    <div
                      className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/15 bg-white/5"
                      style={{ color: project.accentColor }}
                    >
                      <Layers className="h-6 w-6" />
                    </div>
                    <span className="mt-3 font-[family-name:var(--font-jetbrains)] text-[11px] uppercase tracking-widest text-[#9fb4c7]">
                      {project.isTemplate
                        ? "Slot Preview Karya • Siap Upload Gambar"
                        : project.category}
                    </span>
                  </div>
                )}

                <span
                  className="absolute left-3 top-3 z-20 rounded-full px-3 py-1 text-[11px] font-bold text-[#0b1620]"
                  style={{ backgroundColor: project.accentColor }}
                >
                  {project.category}
                </span>

                {project.isTemplate && (
                  <span className="absolute right-3 top-3 z-20 rounded-full border border-dashed border-white/30 bg-[#0b1620]/80 px-2.5 py-1 text-[10px] font-medium text-[#faf6ee]">
                    Template Awal
                  </span>
                )}
              </div>

              <div className="mt-5">
                <div className="flex items-center justify-between text-xs text-[#9fb4c7]">
                  <span>{project.clientOrContext}</span>
                  <span className="font-[family-name:var(--font-jetbrains)]">
                    {project.year}
                  </span>
                </div>
                <h3 className="mt-2 font-[family-name:var(--font-space)] text-xl font-bold text-[#faf6ee]">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#c6d6e4]">
                  {project.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] text-[#d4e1ec]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                <div className="mt-5 flex items-center gap-3 border-t border-white/10 pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-3.5 py-2 text-xs font-semibold text-[#faf6ee] transition hover:bg-[#f2b705] hover:text-[#0b1620]"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    Lihat Detail
                  </button>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2dd4bf] hover:underline"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Buka Tautan
                    </a>
                  )}
                </div>
              </div>
            </TiltCard>
          </motion.div>
        ))}
      </div>

      {/* Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-surface w-full max-w-xl rounded-3xl bg-slate-900/90 p-6 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span
                    className="inline-block rounded-full px-3 py-1 text-[11px] font-bold text-[#0b1620]"
                    style={{ backgroundColor: selectedProject.accentColor }}
                  >
                    {selectedProject.category} • {selectedProject.year}
                  </span>
                  <h3 className="mt-3 font-[family-name:var(--font-space)] text-2xl font-bold text-[#faf6ee]">
                    {selectedProject.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  aria-label="Tutup detail proyek"
                  className="rounded-xl border border-white/15 p-2 text-[#9fb4c7] hover:text-[#faf6ee]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {selectedProject.image && (
                <div className="mt-4 h-56 overflow-hidden rounded-2xl border border-white/10 bg-[#0b1620]">
                  <ProtectedImage
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    watermarkText="@SHADIQZX"
                    maxRenderWidth={800}
                    className="h-full w-full"
                    imgClassName="h-full w-full object-cover object-[50%_20%]"
                  />
                </div>
              )}

              <p className="mt-4 text-sm leading-relaxed text-[#d4e1ec]">
                {selectedProject.summary}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {selectedProject.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs text-[#d4e1ec]"
                  >
                    {tool}
                  </span>
                ))}
              </div>

              {selectedProject.liveUrl ? (
                <div className="mt-5 flex justify-end border-t border-white/10 pt-4">
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#f2b705] px-4 py-2.5 text-xs font-bold text-[#0b1620] hover:bg-[#ffc61a]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Lihat Proyek / Channel
                  </a>
                </div>
              ) : (
                <div className="mt-5 rounded-2xl border border-white/10 bg-[#0b1620]/70 p-4 text-xs text-[#9fb4c7]">
                  <div className="font-semibold text-[#faf6ee]">
                    Slot Siap Dilengkapi Gambar Karya Asli:
                  </div>
                  <p className="mt-1">
                    Tambahkan file desain/editing kamu ke{" "}
                    <code className="text-[#f2b705]">public/images/</code> lalu
                    perbarui di <code className="text-[#2dd4bf]">src/data/cvData.ts</code>.
                  </p>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
