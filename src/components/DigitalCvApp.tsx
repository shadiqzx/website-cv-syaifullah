"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  Box,
  Layers,
  MessageCircle,
} from "lucide-react";
import { cvData } from "@/data/cvData";
import { Navbar, MobileBottomNav, MENU_ITEMS, MenuId } from "./Navbar";
import { ThreeCanvas } from "./ThreeCanvas";
import { HeroIdCard } from "./HeroIdCard";
import { AboutSection, TimelineSection } from "./AboutAndTimeline";
import { PortfolioSection } from "./PortfolioSection";
import { CertificatesSection } from "./CertificatesSection";
import { SkillsSection, ContactSection } from "./SkillsAndContact";
import { QuickCvView } from "./QuickCvView";

const VALID_MENUS: Set<string> = new Set(MENU_ITEMS.map((m) => m.id));

function parseHashToMenu(hash: string): MenuId {
  const cleaned = hash.replace(/^#/, "").toLowerCase();
  if (cleaned === "tentang" || cleaned === "keahlian") return "profil";
  if (cleaned === "pengalaman") return "karir";
  if (VALID_MENUS.has(cleaned)) return cleaned as MenuId;
  return "beranda";
}

export function DigitalCvApp() {
  const [activeMenu, setActiveMenu] = useState<MenuId>("beranda");
  const [quickCvMode, setQuickCvMode] = useState(false);
  const [wireframeMode, setWireframeMode] = useState(false);

  const { profile, highlights } = cvData;

  useEffect(() => {
    const syncFromHash = () => {
      if (window.location.hash) {
        setActiveMenu(parseHashToMenu(window.location.hash));
      }
    };
    const timer = window.setTimeout(syncFromHash, 0);
    window.addEventListener("hashchange", syncFromHash);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("hashchange", syncFromHash);
    };
  }, []);

  const handleSelectMenu = (menu: MenuId) => {
    setActiveMenu(menu);
    if (typeof window !== "undefined") {
      const targetHash = menu === "beranda" ? "#beranda" : `#${menu}`;
      if (window.location.hash !== targetHash) {
        window.history.replaceState(null, "", targetHash);
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#0b1620] text-[#faf6ee]">
      <Navbar
        activeMenu={activeMenu}
        onSelectMenu={handleSelectMenu}
        quickCvMode={quickCvMode}
        onToggleQuickCv={() => setQuickCvMode((prev) => !prev)}
      />

      {quickCvMode ? (
        <main className="flex-1">
          <QuickCvView />
        </main>
      ) : (
        <>
          <main className="no-print studio-grid relative flex-1 overflow-x-hidden pb-24 lg:pb-8">
            {/* Ambient radial glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-32 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(242,183,5,0.12),rgba(45,212,191,0.06)_45%,transparent_70%)] blur-2xl"
            />

            <AnimatePresence mode="wait">
              {activeMenu === "beranda" && (
                <motion.div
                  key="beranda"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                >
                  {/* HERO SECTION (MENU AWAL) */}
                  <section className="relative mx-auto max-w-6xl px-4 pb-10 pt-8 sm:px-6 lg:pt-12">
                    <div className="grid items-center gap-8 lg:grid-cols-12">
                      {/* Hero Copy */}
                      <div className="relative z-10 lg:col-span-6">
                        <div className="inline-flex items-center gap-2 rounded-full border border-[#f2b705]/30 bg-[#f2b705]/10 px-3.5 py-1.5 text-xs font-semibold text-[#f2b705]">
                          <Sparkles className="h-3.5 w-3.5" />
                          <span>Digital Curriculum Vitae • 3D Interactive</span>
                        </div>

                        <h1 className="mt-4 font-[family-name:var(--font-space)] text-4xl font-bold leading-[1.1] tracking-tight text-[#faf6ee] sm:text-5xl lg:text-[3.4rem]">
                          {profile.fullName}
                        </h1>

                        <p className="mt-3 font-[family-name:var(--font-space)] text-base font-semibold text-[#2dd4bf] sm:text-lg">
                          {profile.role}
                        </p>

                        <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#c6d6e4] sm:text-base">
                          {profile.tagline}
                        </p>

                        <div className="mt-5 flex flex-wrap gap-2">
                          {profile.subRoles.map((sub) => (
                            <span
                              key={sub}
                              className="rounded-xl border border-white/10 bg-[#122332]/85 px-3 py-1 text-xs font-medium text-[#d4e1ec]"
                            >
                              {sub}
                            </span>
                          ))}
                        </div>

                        <div className="mt-6 flex flex-wrap items-center gap-3">
                          <button
                            type="button"
                            onClick={() => handleSelectMenu("karya")}
                            className="inline-flex items-center gap-2 rounded-2xl bg-[#f2b705] px-5 py-3 text-sm font-bold text-[#0b1620] shadow-lg shadow-[#f2b705]/20 transition hover:-translate-y-0.5 hover:bg-[#ffc61a]"
                          >
                            Lihat Karya
                            <ArrowRight className="h-4 w-4" />
                          </button>

                          <button
                            type="button"
                            onClick={() => handleSelectMenu("sertifikat")}
                            className="inline-flex items-center gap-2 rounded-2xl border border-[#2dd4bf]/40 bg-[#2dd4bf]/10 px-4 py-3 text-sm font-semibold text-[#2dd4bf] transition hover:bg-[#2dd4bf]/20"
                          >
                            {cvData.certificates.length} Sertifikat
                          </button>

                          <button
                            type="button"
                            onClick={() => handleSelectMenu("kontak")}
                            className="inline-flex items-center gap-2 rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-semibold text-[#faf6ee] transition hover:border-[#f2b705]/50 hover:text-[#f2b705]"
                          >
                            <MessageCircle className="h-4 w-4" />
                            Kontak
                          </button>

                          <button
                            type="button"
                            onClick={() => setWireframeMode((prev) => !prev)}
                            className={`inline-flex items-center gap-1.5 rounded-2xl border px-3.5 py-3 text-xs font-semibold transition ${
                              wireframeMode
                                ? "border-[#2dd4bf] bg-[#2dd4bf]/15 text-[#2dd4bf]"
                                : "border-white/10 bg-[#122332]/80 text-[#9fb4c7] hover:text-[#faf6ee]"
                            }`}
                          >
                            {wireframeMode ? (
                              <>
                                <Layers className="h-3.5 w-3.5" />
                                Wireframe: ON
                              </>
                            ) : (
                              <>
                                <Box className="h-3.5 w-3.5" />
                                Wireframe: OFF
                              </>
                            )}
                          </button>
                        </div>
                      </div>

                      {/* Hero 3D WebGL Stage + Floating 3D ID Pass Card */}
                      <div className="relative lg:col-span-6">
                        <div className="relative flex min-h-[455px] items-center justify-center rounded-[2rem] border border-white/10 bg-[#0e1b26]/70 p-4 shadow-2xl backdrop-blur-sm">
                          <div className="absolute inset-0 overflow-hidden rounded-[2rem]">
                            <ThreeCanvas wireframeMode={wireframeMode} />
                          </div>

                          <div className="relative z-10 w-full py-2">
                            <HeroIdCard />
                          </div>

                          <div className="pointer-events-none absolute bottom-3 left-4 right-4 flex items-center justify-between text-[10px] font-medium uppercase tracking-widest text-[#9fb4c7]/80">
                            <span>WebGL Three.js • Gerakkan Kursor</span>
                            <span>Klik Putar 3D pada Kartu</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Compact Highlights & Menu Launchpad */}
                    <div className="mt-8 grid gap-3 sm:grid-cols-3">
                      {highlights.map((item) => (
                        <div
                          key={item.label}
                          className="rounded-2xl border border-white/10 bg-[#122332]/75 px-4 py-3.5 backdrop-blur-md"
                        >
                          <div className="text-[11px] font-medium uppercase tracking-wider text-[#9fb4c7]">
                            {item.label}
                          </div>
                          <div className="mt-0.5 font-[family-name:var(--font-space)] text-lg font-bold text-[#f2b705]">
                            {item.value}
                          </div>
                          <div className="text-xs text-[#d4e1ec]">
                            {item.detail}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Quick Directory Cards to Jump Directly to Any Menu */}
                    <div className="mt-6">
                      <div className="mb-3 text-xs font-semibold uppercase tracking-widest text-[#9fb4c7]">
                        Pilih Menu untuk Melihat Detail
                      </div>
                      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                        {MENU_ITEMS.filter((m) => m.id !== "beranda").map(
                          (item) => {
                            const Icon = item.icon;
                            return (
                              <button
                                key={item.id}
                                type="button"
                                onClick={() => handleSelectMenu(item.id)}
                                className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#122332]/80 p-3.5 text-left transition hover:border-[#f2b705]/50 hover:bg-[#162b3d]"
                              >
                                <div className="flex items-center justify-between">
                                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#f2b705]/15 text-[#f2b705]">
                                    <Icon className="h-4 w-4" />
                                  </span>
                                  <ArrowRight className="h-3.5 w-3.5 text-[#9fb4c7] transition group-hover:translate-x-0.5 group-hover:text-[#f2b705]" />
                                </div>
                                <div className="mt-3">
                                  <div className="font-[family-name:var(--font-space)] text-sm font-bold text-[#faf6ee]">
                                    {item.label}
                                  </div>
                                  <div className="mt-0.5 text-[11px] text-[#9fb4c7]">
                                    {item.description}
                                  </div>
                                </div>
                              </button>
                            );
                          }
                        )}
                      </div>
                    </div>
                  </section>
                </motion.div>
              )}

              {activeMenu === "profil" && (
                <motion.div
                  key="profil"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                >
                  <AboutSection />
                  <SkillsSection />
                </motion.div>
              )}

              {activeMenu === "karir" && (
                <motion.div
                  key="karir"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                >
                  <TimelineSection />
                </motion.div>
              )}

              {activeMenu === "karya" && (
                <motion.div
                  key="karya"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                >
                  <PortfolioSection />
                </motion.div>
              )}

              {activeMenu === "sertifikat" && (
                <motion.div
                  key="sertifikat"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                >
                  <CertificatesSection />
                </motion.div>
              )}

              {activeMenu === "kontak" && (
                <motion.div
                  key="kontak"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                >
                  <ContactSection />
                </motion.div>
              )}
            </AnimatePresence>
          </main>

          <footer className="no-print border-t border-white/10 bg-[#081018] pb-24 pt-6 text-center text-xs text-[#9fb4c7] lg:pb-6">
            <div className="mx-auto max-w-6xl px-4 sm:px-6">
              <p>
                &copy; 2026 {profile.fullName} — Website Digital Curriculum Vitae.
                Dibangun dengan Next.js, Tailwind CSS, Framer Motion &amp; Three.js.
              </p>
            </div>
          </footer>

          <MobileBottomNav
            activeMenu={activeMenu}
            onSelectMenu={handleSelectMenu}
          />

          {/* Hidden clean printable CV available whenever user clicks PDF in 3D mode */}
          <QuickCvView isPrintOnly />
        </>
      )}
    </div>
  );
}
