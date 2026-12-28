"use client";

import React from "react";
import {
  Printer,
  Box,
  FileText,
  Home,
  User,
  Briefcase,
  FolderKanban,
  Award,
  Mail,
} from "lucide-react";
import { cvData } from "@/data/cvData";
import { ProtectedImage } from "./ProtectedImage";

export type MenuId =
  | "beranda"
  | "profil"
  | "karir"
  | "karya"
  | "sertifikat"
  | "kontak";

export const MENU_ITEMS: {
  id: MenuId;
  label: string;
  mobileLabel: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    id: "beranda",
    label: "Beranda",
    mobileLabel: "Beranda",
    description: "Hero 3D & Ringkasan",
    icon: Home,
  },
  {
    id: "profil",
    label: "Profil & Skill",
    mobileLabel: "Profil",
    description: "Tentang, Foto & Keahlian",
    icon: User,
  },
  {
    id: "karir",
    label: "Karir & Studi",
    mobileLabel: "Karir",
    description: "Pengalaman & Pendidikan",
    icon: Briefcase,
  },
  {
    id: "karya",
    label: "Karya & Jasa",
    mobileLabel: "Karya",
    description: "Portofolio & Jasa Pembuatan Web",
    icon: FolderKanban,
  },
  {
    id: "sertifikat",
    label: "Sertifikat",
    mobileLabel: "Sertifikat",
    description: `${cvData.certificates.length} Sertifikat & Prestasi`,
    icon: Award,
  },
  {
    id: "kontak",
    label: "Kontak",
    mobileLabel: "Kontak",
    description: "WhatsApp, Email & Sosmed",
    icon: Mail,
  },
];

interface NavbarProps {
  activeMenu: MenuId;
  onSelectMenu: (menu: MenuId) => void;
  quickCvMode: boolean;
  onToggleQuickCv: () => void;
}

export function Navbar({
  activeMenu,
  onSelectMenu,
  quickCvMode,
  onToggleQuickCv,
}: NavbarProps) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <header className="no-print sticky top-0 z-50 border-b border-white/15 bg-slate-950/75 shadow-[0_8px_28px_rgba(0,0,0,0.45)] backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <button
          type="button"
          onClick={() => {
            if (quickCvMode) onToggleQuickCv();
            onSelectMenu("beranda");
          }}
          className="group flex shrink-0 items-center gap-2.5 whitespace-nowrap text-left font-[family-name:var(--font-space)] text-lg font-bold tracking-tight"
        >
          <span className="flex h-9 w-9 shrink-0 overflow-hidden rounded-xl border border-cyan-300/40 bg-[#090d19] shadow-[0_0_20px_rgba(34,211,238,0.3)] transition group-hover:scale-105 group-hover:border-amber-300/70 sm:h-10 sm:w-10">
            <ProtectedImage
              src={cvData.profile.logoImage}
              alt={`${cvData.profile.fullName} — Logo ${cvData.profile.brandMark}`}
              maxRenderWidth={128}
              className="h-full w-full"
              imgClassName="h-full w-full object-cover"
            />
          </span>
          <span className="text-sm text-white sm:text-base lg:hidden xl:inline">
            {cvData.profile.fullName}
          </span>
          <span className="hidden text-base text-white lg:inline xl:hidden">
            {cvData.profile.shortName}
          </span>
        </button>

        {!quickCvMode && (
          <nav
            aria-label="Menu utama"
            className="hidden items-center gap-1.5 whitespace-nowrap rounded-2xl border border-white/15 bg-white/[0.06] p-1 shadow-inner lg:flex"
          >
            {MENU_ITEMS.map((item) => {
              const isActive = activeMenu === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectMenu(item.id)}
                  aria-current={isActive ? "page" : undefined}
                  className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                    isActive
                      ? "bg-gradient-to-r from-amber-300 to-amber-400 text-slate-950 shadow-[0_4px_16px_rgba(251,191,36,0.35)]"
                      : "text-slate-300 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        )}

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onToggleQuickCv}
            className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border px-3 py-2 text-xs font-semibold transition ${
              quickCvMode
                ? "border-cyan-300/60 bg-cyan-400/20 text-cyan-200"
                : "border-white/20 bg-white/[0.08] text-white hover:border-cyan-300/50 hover:text-cyan-200"
            }`}
          >
            {quickCvMode ? (
              <>
                <Box className="h-3.5 w-3.5 shrink-0" />
                <span>Mode 3D</span>
              </>
            ) : (
              <>
                <FileText className="h-3.5 w-3.5 shrink-0" />
                <span className="hidden sm:inline">Mode HR Ringkas</span>
                <span className="sm:hidden">Mode HR</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-gradient-to-r from-amber-300 to-amber-400 px-3 py-2 text-xs font-bold text-slate-950 shadow-[0_8px_20px_rgba(251,191,36,0.28)] transition hover:brightness-110"
          >
            <Printer className="h-3.5 w-3.5 shrink-0" />
            <span className="hidden xl:inline">Cetak / Simpan PDF</span>
            <span className="xl:hidden">PDF</span>
          </button>
        </div>
      </div>
    </header>
  );
}

interface MobileBottomNavProps {
  activeMenu: MenuId;
  onSelectMenu: (menu: MenuId) => void;
}

export function MobileBottomNav({
  activeMenu,
  onSelectMenu,
}: MobileBottomNavProps) {
  return (
    <nav
      aria-label="Navigasi menu mobile"
      className="no-print fixed inset-x-0 bottom-0 z-50 border-t border-white/20 bg-slate-950/85 px-1.5 pb-[max(0.4rem,env(safe-area-inset-bottom))] pt-1.5 shadow-[0_-10px_30px_rgba(0,0,0,0.6)] backdrop-blur-md lg:hidden"
    >
      <div className="mx-auto grid max-w-lg grid-cols-6 gap-1">
        {MENU_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeMenu === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectMenu(item.id)}
              aria-current={isActive ? "page" : undefined}
              className={`flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[10px] font-semibold transition ${
                isActive
                  ? "border border-amber-300/35 bg-gradient-to-b from-amber-400/20 to-cyan-400/10 text-amber-300 shadow-inner"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" />
              <span className="truncate">{item.mobileLabel}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
