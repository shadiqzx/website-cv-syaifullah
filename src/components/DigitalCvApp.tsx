"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  Box,
  Layers,
  MessageCircle,
  Globe,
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
import { useMobileGyro } from "@/hooks/useMobileGyro";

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
  const [selectedServiceInquiry, setSelectedServiceInquiry] = useState<string>(
    "Umum / Kerja & Kolaborasi"
  );
  const gyro = useMobileGyro(activeMenu === "beranda" && !quickCvMode);

  const { profile, highlights, services } = cvData;

  const handleOrderService = (inquiryLabel: string) => {
    setSelectedServiceInquiry(inquiryLabel);
    handleSelectMenu("kontak");
  };

  useEffect(() => {
    const syncFromHash = () => {
      if (window.location.hash) {
        setActiveMenu(parseHashToMenu(window.location.hash));
      }
    };
    const timer = window.setTimeout(syncFromHash, 0);
    window.addEventListener("hashchange", syncFromHash);
    const handleMediaBlock = (e: Event) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === "IMG" || target.tagName === "CANVAS")) {
        e.preventDefault();
      }
    };

    document.addEventListener("contextmenu", handleMediaBlock);
    document.addEventListener("dragstart", handleMediaBlock);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("hashchange", syncFromHash);
      document.removeEventListener("contextmenu", handleMediaBlock);
      document.removeEventListener("dragstart", handleMediaBlock);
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
    <div className="flex min-h-screen flex-col bg-[#050914] text-[#f8fafc]">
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
            {/* Zero-lag CSS radial aurora backdrop (no expensive GPU blur filters) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_45%_at_22%_12%,rgba(6,182,212,0.18),transparent_70%),radial-gradient(ellipse_55%_45%_at_82%_18%,rgba(99,102,241,0.18),transparent_70%),radial-gradient(ellipse_60%_40%_at_50%_88%,rgba(245,158,11,0.1),transparent_70%)]"
            />

            <AnimatePresence mode="wait">
              {activeMenu === "beranda" && (
                <motion.div
                  key="beranda"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.18 }}
                >
                  {/* HERO SECTION (MENU AWAL) */}
                  <section className="relative mx-auto max-w-6xl px-4 pb-10 pt-8 sm:px-6 lg:pt-12">
                    <div className="grid items-center gap-8 lg:grid-cols-12">
                      {/* Hero Copy */}
                      <div className="relative z-10 lg:col-span-6">
                        <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/35 bg-cyan-400/10 px-3.5 py-1.5 text-xs font-semibold text-cyan-200">
                          <Sparkles className="h-3.5 w-3.5 text-amber-300" />
                          <span>3D PBR Glassmorphism • Digital CV</span>
                        </div>

                        <h1 className="mt-4 bg-gradient-to-br from-white via-slate-100 to-cyan-200 bg-clip-text font-[family-name:var(--font-space)] text-4xl font-bold leading-[1.1] tracking-tight text-transparent sm:text-5xl lg:text-[3.4rem]">
                          {profile.fullName}
                        </h1>

                        <p className="mt-3 font-[family-name:var(--font-space)] text-base font-semibold text-cyan-300 sm:text-lg">
                          {profile.role}
                        </p>

                        <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                          {profile.tagline}
                        </p>

                        <div className="mt-5 flex flex-wrap gap-2">
                          {profile.subRoles.map((sub) => (
                            <span
                              key={sub}
                              className="rounded-xl border border-white/15 bg-white/[0.06] px-3 py-1 text-xs font-medium text-slate-100"
                            >
                              {sub}
                            </span>
                          ))}
                        </div>

                        <div className="mt-6 flex flex-wrap items-center gap-3">
                          <button
                            type="button"
                            onClick={() => handleSelectMenu("karya")}
                            className="inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-amber-300 to-amber-400 px-5 py-3 text-sm font-bold text-slate-950 shadow-[0_10px_30px_rgba(251,191,36,0.3)] transition hover:-translate-y-0.5 hover:brightness-110"
                          >
                            Lihat Karya
                            <ArrowRight className="h-4 w-4" />
                          </button>

                          <button
                            type="button"
                            onClick={() => handleSelectMenu("sertifikat")}
                            className="inline-flex items-center gap-2 rounded-2xl border border-cyan-300/40 bg-cyan-400/15 px-4 py-3 text-sm font-semibold text-cyan-200 transition hover:bg-cyan-400/25"
                          >
                            {cvData.certificates.length} Sertifikat
                          </button>

                          <button
                            type="button"
                            onClick={() => handleSelectMenu("kontak")}
                            className="inline-flex items-center gap-2 rounded-2xl border border-white/20 bg-white/[0.07] px-4 py-3 text-sm font-semibold text-white transition hover:border-amber-300/60 hover:text-amber-200"
                          >
                            <MessageCircle className="h-4 w-4" />
                            Kontak
                          </button>

                          <button
                            type="button"
                            onClick={() => setWireframeMode((prev) => !prev)}
                            className={`inline-flex items-center gap-1.5 rounded-2xl border px-3.5 py-3 text-xs font-semibold transition ${
                              wireframeMode
                                ? "border-cyan-300 bg-cyan-400/20 text-cyan-200"
                                : "border-white/15 bg-white/[0.06] text-slate-300 hover:text-white"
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

                      {/* Hero 3D PBR WebGL Stage + Floating 3D Glassmorphism ID Pass Card */}
                      <div className="relative lg:col-span-6">
                        <div className="glass-surface relative flex min-h-[465px] items-center justify-center rounded-[2.25rem] p-4">
                          <div className="absolute inset-0 overflow-hidden rounded-[2.25rem]">
                            <ThreeCanvas
                              wireframeMode={wireframeMode}
                              gyroVectorRef={gyro.vectorRef}
                            />
                          </div>

                          <div className="relative z-10 w-full pb-10 pt-1">
                            <HeroIdCard gyro={gyro} />
                          </div>

                          <div className="pointer-events-none absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2 text-[9.5px] font-medium uppercase tracking-wider text-slate-300/85 sm:text-[10px] sm:tracking-widest">
                            <span className="hidden lg:inline">
                              HD PBR Glass 3D • Gerakkan Kursor
                            </span>
                            <span className="lg:hidden">
                              {gyro.status === "active"
                                ? "Gyro 3D Aktif • Miringkan HP"
                                : "HD PBR Glass 3D • Kartu 3D"}
                            </span>
                            <span className="shrink-0">
                              <span className="hidden sm:inline">
                                Klik Putar 3D pada Kartu
                              </span>
                              <span className="sm:hidden">Ketuk Putar 3D</span>
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Compact Glass Highlights */}
                    <div className="mt-8 grid gap-3 sm:grid-cols-3">
                      {highlights.map((item) => (
                        <div
                          key={item.label}
                          className="glass-surface rounded-2xl px-4 py-3.5"
                        >
                          <div className="text-[11px] font-medium uppercase tracking-wider text-slate-300">
                            {item.label}
                          </div>
                          <div className="mt-0.5 font-[family-name:var(--font-space)] text-lg font-bold text-amber-300">
                            {item.value}
                          </div>
                          <div className="text-xs text-slate-200">
                            {item.detail}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Compact Creative & Web Service Quick-Order Strip */}
                    <div className="glass-surface mt-6 rounded-2xl p-4 sm:p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-200">
                          <Globe className="h-4 w-4 text-cyan-300" />
                          <span>Jasa Web, Editor &amp; Remote Work • Open Order</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleSelectMenu("karya")}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-amber-300 hover:underline"
                        >
                          Lihat Detail Layanan
                          <ArrowRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <div className="mt-3 grid grid-cols-2 gap-2.5 lg:grid-cols-3">
                        {services.map((srv) => (
                          <button
                            key={srv.id}
                            type="button"
                            onClick={() => handleOrderService(srv.inquiryLabel)}
                            className="flex flex-col justify-between rounded-xl border border-white/15 bg-white/[0.05] px-3.5 py-2.5 text-left transition hover:-translate-y-0.5 hover:border-cyan-300/60 hover:bg-cyan-400/10"
                          >
                            <span
                              className="text-[10px] font-bold uppercase tracking-wider"
                              style={{ color: srv.accentColor }}
                            >
                              {srv.badge}
                            </span>
                            <span className="mt-0.5 font-[family-name:var(--font-space)] text-xs font-bold text-white sm:text-sm">
                              {srv.shortTitle}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Quick Directory Glass Cards */}
                    <div className="mt-6">
                      <div className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-300">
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
                                className="glass-surface group flex flex-col justify-between rounded-2xl p-3.5 text-left transition hover:-translate-y-0.5 hover:border-cyan-300/50"
                              >
                                <div className="flex items-center justify-between">
                                  <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400/25 to-cyan-400/20 text-amber-300">
                                    <Icon className="h-4 w-4" />
                                  </span>
                                  <ArrowRight className="h-3.5 w-3.5 text-slate-300 transition group-hover:translate-x-0.5 group-hover:text-cyan-300" />
                                </div>
                                <div className="mt-3">
                                  <div className="font-[family-name:var(--font-space)] text-sm font-bold text-white">
                                    {item.label}
                                  </div>
                                  <div className="mt-0.5 text-[11px] text-slate-300">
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
                  transition={{ duration: 0.18 }}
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
                  transition={{ duration: 0.18 }}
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
                  transition={{ duration: 0.18 }}
                >
                  <PortfolioSection onOrderService={handleOrderService} />
                </motion.div>
              )}

              {activeMenu === "sertifikat" && (
                <motion.div
                  key="sertifikat"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.18 }}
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
                  transition={{ duration: 0.18 }}
                >
                  <ContactSection
                    selectedServiceInquiry={selectedServiceInquiry}
                    onSelectServiceInquiry={setSelectedServiceInquiry}
                  />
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
