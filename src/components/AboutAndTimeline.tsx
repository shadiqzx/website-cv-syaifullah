"use client";

import React from "react";
import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Layers, Sparkles, MapPin, Camera, ArrowUpRight } from "lucide-react";
import { cvData, withBasePath } from "@/data/cvData";
import { TiltCard } from "./TiltCard";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

export function AboutSection() {
  const { profile, highlights, galleryPhotos } = cvData;

  return (
    <section id="tentang" className="relative mx-auto max-w-6xl px-4 pb-8 pt-8 sm:px-6 sm:pt-10">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        variants={fadeUp}
        className="mb-10"
      >
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#f2b705]/30 bg-[#f2b705]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#f2b705]">
          <Sparkles className="h-3.5 w-3.5" />
          Tentang Saya
        </span>
        <h2 className="mt-3 font-[family-name:var(--font-space)] text-3xl font-bold text-[#faf6ee] sm:text-4xl">
          Perpaduan Visual Kreatif &amp; Logika Informatika
        </h2>
      </motion.div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Main Bio Bento */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          variants={fadeUp}
          className="lg:col-span-7"
        >
          <TiltCard className="h-full rounded-3xl border border-white/10 bg-[#122332]/80 p-7 backdrop-blur-md">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#2dd4bf]">
                <Layers className="h-4 w-4" />
                Profil Singkat
              </div>
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] font-medium text-[#f2b705]">
                {profile.nickname}
              </span>
            </div>
            <div className="mt-4 space-y-4 text-base leading-relaxed text-[#d4e1ec]">
              {profile.aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5 text-xs text-[#9fb4c7]">
              <span className="inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-1.5">
                <MapPin className="h-3.5 w-3.5 text-[#f2b705]" />
                {profile.locationPublic}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-xl border border-[#2dd4bf]/25 bg-[#2dd4bf]/10 px-3 py-1.5 text-[#2dd4bf]">
                {profile.availability}
              </span>
            </div>
          </TiltCard>
        </motion.div>

        {/* Highlight Bento Stack */}
        <div className="grid gap-4 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1">
          {highlights.map((item, idx) => (
            <motion.div
              key={item.label}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.12 + idx * 0.08 }}
              variants={fadeUp}
            >
              <TiltCard
                glowColor={
                  idx === 1
                    ? "rgba(45, 212, 191, 0.18)"
                    : "rgba(242, 183, 5, 0.18)"
                }
                className="rounded-3xl border border-white/10 bg-[#122332]/75 p-5 backdrop-blur-md"
              >
                <div className="text-xs font-medium uppercase tracking-wider text-[#9fb4c7]">
                  {item.label}
                </div>
                <div className="mt-1.5 font-[family-name:var(--font-space)] text-2xl font-bold text-[#f2b705]">
                  {item.value}
                </div>
                <div className="mt-1 text-sm text-[#d4e1ec]">{item.detail}</div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Curated Social Photos Bento Strip */}
      {galleryPhotos.length > 0 && (
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          variants={fadeUp}
          className="mt-6 rounded-3xl border border-white/10 bg-[#122332]/65 p-6 backdrop-blur-md"
        >
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#f2b705]">
              <Camera className="h-4 w-4" />
              Galeri Momen &amp; Aktivitas (@poelnextdoor)
            </div>
            <a
              href="https://www.instagram.com/poelnextdoor/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#2dd4bf] hover:underline"
            >
              Lihat Instagram
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            {galleryPhotos.map((photo) => (
              <a
                key={photo.id}
                href={photo.sourceUrl}
                target="_blank"
                rel="noreferrer"
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#0b1620]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={withBasePath(photo.src)}
                    alt={photo.caption}
                    loading="lazy"
                    className="h-full w-full object-cover object-[50%_25%] transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex items-center justify-between gap-2 px-3.5 py-2.5 text-xs">
                  <span className="font-medium text-[#faf6ee]">
                    {photo.caption}
                  </span>
                  <span className="text-[10px] text-[#9fb4c7]">
                    {photo.sourceLabel}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </motion.div>
      )}
    </section>
  );
}

export function TimelineSection() {
  const { experiences, educations } = cvData;

  return (
    <section
      id="pengalaman"
      className="relative mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12"
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        variants={fadeUp}
        className="mb-12"
      >
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#2dd4bf]/30 bg-[#2dd4bf]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#2dd4bf]">
          <Briefcase className="h-3.5 w-3.5" />
          Rekam Jejak
        </span>
        <h2 className="mt-3 font-[family-name:var(--font-space)] text-3xl font-bold text-[#faf6ee] sm:text-4xl">
          Pengalaman Kerja &amp; Pendidikan
        </h2>
      </motion.div>

      <div className="grid gap-10 lg:grid-cols-2">
        {/* Experience Column */}
        <div>
          <div className="mb-6 flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#f2b705]/15 text-[#f2b705]">
              <Briefcase className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-[family-name:var(--font-space)] text-xl font-bold text-[#faf6ee]">
                Pengalaman Kerja
              </h3>
              <p className="text-xs text-[#9fb4c7]">
                Riwayat peran di industri kreatif &amp; media
              </p>
            </div>
          </div>

          <div className="relative space-y-6 border-l border-white/15 pl-6">
            {experiences.map((exp, idx) => (
              <motion.div
                key={exp.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                variants={fadeUp}
                className="relative"
              >
                <span className="absolute -left-[31px] top-6 h-3.5 w-3.5 rounded-full border-2 border-[#0b1620] bg-[#f2b705] shadow-[0_0_12px_#f2b705]" />
                <TiltCard className="rounded-3xl border border-white/10 bg-[#122332]/85 p-6 backdrop-blur-md">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-[#f2b705]/15 px-3 py-1 font-[family-name:var(--font-jetbrains)] text-xs font-semibold text-[#f2b705]">
                      {exp.period}
                    </span>
                    <span className="text-xs text-[#9fb4c7]">{exp.type}</span>
                  </div>
                  <h4 className="mt-3 font-[family-name:var(--font-space)] text-lg font-bold text-[#faf6ee]">
                    {exp.role}
                  </h4>
                  <p className="text-sm font-medium text-[#2dd4bf]">
                    {exp.company}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#c6d6e4]">
                    {exp.summary}
                  </p>
                  <ul className="mt-4 space-y-2 text-xs leading-relaxed text-[#9fb4c7]">
                    {exp.highlights.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#f2b705]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-[#d4e1ec]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Education Column */}
        <div>
          <div className="mb-6 flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#2dd4bf]/15 text-[#2dd4bf]">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-[family-name:var(--font-space)] text-xl font-bold text-[#faf6ee]">
                Riwayat Pendidikan
              </h3>
              <p className="text-xs text-[#9fb4c7]">
                Jalur akademik Teknologi Informasi &amp; Jaringan
              </p>
            </div>
          </div>

          <div className="relative space-y-6 border-l border-white/15 pl-6">
            {educations.map((edu, idx) => (
              <motion.div
                key={edu.id}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                variants={fadeUp}
                className="relative"
              >
                <span className="absolute -left-[31px] top-6 h-3.5 w-3.5 rounded-full border-2 border-[#0b1620] bg-[#2dd4bf] shadow-[0_0_12px_#2dd4bf]" />
                <TiltCard
                  glowColor="rgba(45, 212, 191, 0.16)"
                  className="rounded-3xl border border-white/10 bg-[#122332]/85 p-6 backdrop-blur-md"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-[#2dd4bf]/15 px-3 py-1 font-[family-name:var(--font-jetbrains)] text-xs font-semibold text-[#2dd4bf]">
                      {edu.period}
                    </span>
                    <span className="rounded-full border border-white/10 px-2.5 py-0.5 text-[11px] text-[#9fb4c7]">
                      {edu.status}
                    </span>
                  </div>
                  <h4 className="mt-3 font-[family-name:var(--font-space)] text-lg font-bold text-[#faf6ee]">
                    {edu.institution}
                  </h4>
                  <p className="text-sm font-medium text-[#f2b705]">
                    {edu.major}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#c6d6e4]">
                    {edu.notes}
                  </p>
                </TiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
