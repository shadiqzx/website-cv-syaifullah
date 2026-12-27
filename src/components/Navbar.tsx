"use client";

import React, { useState } from "react";
import { Menu, X, Printer, Box, FileText } from "lucide-react";
import { cvData } from "@/data/cvData";

interface NavbarProps {
  quickCvMode: boolean;
  onToggleQuickCv: () => void;
}

const navLinks = [
  { href: "#tentang", label: "Tentang" },
  { href: "#pengalaman", label: "Pengalaman" },
  { href: "#karya", label: "Karya" },
  { href: "#sertifikat", label: "Sertifikat" },
  { href: "#keahlian", label: "Keahlian" },
  { href: "#kontak", label: "Kontak" },
];

export function Navbar({ quickCvMode, onToggleQuickCv }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handlePrint = () => {
    window.print();
  };

  return (
    <header className="no-print sticky top-0 z-50 border-b border-white/10 bg-[#0b1620]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
        <a
          href="#"
          className="group flex shrink-0 items-center gap-2.5 whitespace-nowrap font-[family-name:var(--font-space)] text-lg font-bold tracking-tight"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#f2b705] to-[#d99b00] text-sm font-extrabold text-[#0b1620] shadow-md transition group-hover:scale-105">
            {cvData.profile.brandMark}
          </span>
          <span className="hidden text-[#faf6ee] sm:inline lg:hidden xl:inline">
            {cvData.profile.fullName}
          </span>
          <span className="hidden text-[#faf6ee] lg:inline xl:hidden">
            {cvData.profile.shortName}
          </span>
        </a>

        {!quickCvMode && (
          <nav className="hidden items-center gap-5 whitespace-nowrap lg:flex xl:gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#9fb4c7] transition hover:text-[#f2b705]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={onToggleQuickCv}
            className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border px-3 py-2 text-xs font-semibold transition ${
              quickCvMode
                ? "border-[#2dd4bf]/60 bg-[#2dd4bf]/15 text-[#2dd4bf]"
                : "border-white/15 bg-white/5 text-[#faf6ee] hover:border-[#f2b705]/50 hover:text-[#f2b705]"
            }`}
          >
            {quickCvMode ? (
              <>
                <Box className="h-3.5 w-3.5 shrink-0" />
                Mode 3D Studio
              </>
            ) : (
              <>
                <FileText className="h-3.5 w-3.5 shrink-0" />
                Mode HR Ringkas
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl bg-[#f2b705] px-3.5 py-2 text-xs font-bold text-[#0b1620] shadow-lg shadow-[#f2b705]/15 transition hover:bg-[#ffc61a]"
          >
            <Printer className="h-3.5 w-3.5 shrink-0" />
            <span className="hidden sm:inline lg:hidden xl:inline">
              Cetak / Simpan PDF
            </span>
            <span className="sm:hidden lg:inline xl:hidden">PDF</span>
          </button>

          {!quickCvMode && (
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle menu navigasi"
              className="rounded-xl border border-white/15 p-2 text-[#faf6ee] lg:hidden"
            >
              {menuOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          )}
        </div>
      </div>

      {/* Mobile & Tablet Nav Drawer */}
      {!quickCvMode && menuOpen && (
        <div className="border-t border-white/10 bg-[#0e1c28] px-4 py-4 lg:hidden">
          <div className="grid grid-cols-2 gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-sm font-medium text-[#faf6ee] hover:border-[#f2b705]/40 hover:text-[#f2b705]"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
