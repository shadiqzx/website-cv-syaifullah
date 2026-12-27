"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, Sparkles, Box, Layers, MessageCircle } from "lucide-react";
import { cvData } from "@/data/cvData";
import { Navbar } from "./Navbar";
import { ThreeCanvas } from "./ThreeCanvas";
import { HeroIdCard } from "./HeroIdCard";
import { AboutSection, TimelineSection } from "./AboutAndTimeline";
import { PortfolioSection } from "./PortfolioSection";
import { CertificatesSection } from "./CertificatesSection";
import { SkillsSection, ContactSection } from "./SkillsAndContact";
import { QuickCvView } from "./QuickCvView";

export function DigitalCvApp() {
  const [quickCvMode, setQuickCvMode] = useState(false);
  const [wireframeMode, setWireframeMode] = useState(false);

  const { profile } = cvData;

  return (
    <div className="min-h-screen bg-[#0b1620] text-[#faf6ee]">
      <Navbar
        quickCvMode={quickCvMode}
        onToggleQuickCv={() => setQuickCvMode((prev) => !prev)}
      />

      {quickCvMode ? (
        <main>
          <QuickCvView />
        </main>
      ) : (
        <>
          <main className="no-print studio-grid relative overflow-hidden">
            {/* Ambient radial glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-32 left-1/2 h-[540px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(242,183,5,0.12),rgba(45,212,191,0.06)_45%,transparent_70%)] blur-2xl"
            />

            {/* HERO SECTION WITH THREE.JS + 3D FLIP ID CARD */}
            <section className="relative mx-auto max-w-6xl px-4 pb-20 pt-10 sm:px-6 lg:pt-16">
              <div className="grid items-center gap-10 lg:grid-cols-12">
                {/* Hero Text */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55 }}
                  className="relative z-10 lg:col-span-6"
                >
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#f2b705]/30 bg-[#f2b705]/10 px-3.5 py-1.5 text-xs font-semibold text-[#f2b705]">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Digital Curriculum Vitae • 3D Interactive</span>
                  </div>

                  <h1 className="mt-5 font-[family-name:var(--font-space)] text-4xl font-bold leading-[1.1] tracking-tight text-[#faf6ee] sm:text-5xl lg:text-6xl">
                    {profile.fullName}
                  </h1>

                  <p className="mt-4 font-[family-name:var(--font-space)] text-lg font-semibold text-[#2dd4bf] sm:text-xl">
                    {profile.role}
                  </p>

                  <p className="mt-4 max-w-xl text-base leading-relaxed text-[#c6d6e4]">
                    {profile.tagline}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {profile.subRoles.map((sub) => (
                      <span
                        key={sub}
                        className="rounded-xl border border-white/10 bg-[#122332]/85 px-3 py-1.5 text-xs font-medium text-[#d4e1ec]"
                      >
                        {sub}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-wrap items-center gap-3.5">
                    <a
                      href="#karya"
                      className="inline-flex items-center gap-2 rounded-2xl bg-[#f2b705] px-5 py-3.5 text-sm font-bold text-[#0b1620] shadow-lg shadow-[#f2b705]/20 transition hover:-translate-y-0.5 hover:bg-[#ffc61a]"
                    >
                      Lihat Karya &amp; Sertifikat
                      <ArrowDownRight className="h-4 w-4" />
                    </a>

                    <a
                      href="#kontak"
                      className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-5 py-3.5 text-sm font-semibold text-[#faf6ee] transition hover:border-[#2dd4bf]/50 hover:text-[#2dd4bf]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      Hubungi Saya
                    </a>

                    <button
                      type="button"
                      onClick={() => setWireframeMode((prev) => !prev)}
                      className={`inline-flex items-center gap-1.5 rounded-2xl border px-4 py-3.5 text-xs font-semibold transition ${
                        wireframeMode
                          ? "border-[#2dd4bf] bg-[#2dd4bf]/15 text-[#2dd4bf]"
                          : "border-white/10 bg-[#122332]/80 text-[#9fb4c7] hover:text-[#faf6ee]"
                      }`}
                    >
                      {wireframeMode ? (
                        <>
                          <Layers className="h-3.5 w-3.5" />
                          3D Wireframe: ON
                        </>
                      ) : (
                        <>
                          <Box className="h-3.5 w-3.5" />
                          3D Wireframe: OFF
                        </>
                      )}
                    </button>
                  </div>
                </motion.div>

                {/* Hero 3D WebGL Stage + Floating 3D ID Pass Card */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.12 }}
                  className="relative lg:col-span-6"
                >
                  <div className="relative flex min-h-[490px] items-center justify-center rounded-[2rem] border border-white/10 bg-[#0e1b26]/70 p-4 shadow-2xl backdrop-blur-sm">
                    {/* Live Three.js WebGL 3D Canvas */}
                    <div className="absolute inset-0 overflow-hidden rounded-[2rem]">
                      <ThreeCanvas wireframeMode={wireframeMode} />
                    </div>

                    {/* Foreground Interactive 3D ID Card */}
                    <div className="relative z-10 w-full py-2">
                      <HeroIdCard />
                    </div>

                    <div className="pointer-events-none absolute bottom-3 left-4 right-4 flex items-center justify-between text-[10px] font-medium uppercase tracking-widest text-[#9fb4c7]/80">
                      <span>WebGL Three.js • Gerakkan Kursor</span>
                      <span>Klik Putar 3D pada Kartu</span>
                    </div>
                  </div>
                </motion.div>
              </div>
            </section>

            {/* MODULAR CV SECTIONS */}
            <AboutSection />
            <TimelineSection />
            <PortfolioSection />
            <CertificatesSection />
            <SkillsSection />
            <ContactSection />

            <footer className="border-t border-white/10 bg-[#081018] py-8 text-center text-xs text-[#9fb4c7]">
              <div className="mx-auto max-w-6xl px-4 sm:px-6">
                <p>
                  &copy; 2026 {profile.fullName} — Website
                  Digital Curriculum Vitae. Dibangun dengan Next.js, Tailwind CSS,
                  Framer Motion &amp; Three.js.
                </p>
              </div>
            </footer>
          </main>

          {/* Hidden clean printable CV available whenever user clicks PDF in 3D mode */}
          <QuickCvView isPrintOnly />
        </>
      )}
    </div>
  );
}
