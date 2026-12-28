"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Cpu,
  Mail,
  Phone,
  MapPin,
  Copy,
  Check,
  Send,
  Wrench,
  ArrowUpRight,
} from "lucide-react";
import { cvData, SkillItem } from "@/data/cvData";
import { TiltCard } from "./TiltCard";

const levelBadgeClass: Record<SkillItem["level"], string> = {
  Mahir: "border-[#f2b705]/40 bg-[#f2b705]/15 text-[#f2b705]",
  "Menengah–Lanjut": "border-[#2dd4bf]/40 bg-[#2dd4bf]/15 text-[#2dd4bf]",
  Menengah: "border-sky-400/40 bg-sky-400/15 text-sky-300",
  Aktif: "border-emerald-400/40 bg-emerald-400/15 text-emerald-300",
  Dasar: "border-white/20 bg-white/10 text-[#d4e1ec]",
};

export function SkillsSection() {
  const categories: SkillItem["category"][] = [
    "Kreatif & Media",
    "Teknologi & IT",
    "F&B & Operasional",
    "Bahasa",
  ];

  return (
    <section
      id="keahlian"
      className="relative mx-auto max-w-6xl px-4 pb-10 pt-8 sm:px-6"
    >
      <div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#f2b705]/30 bg-[#f2b705]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#f2b705]">
          <Cpu className="h-3.5 w-3.5" />
          Kompetensi &amp; Keahlian
        </span>
        <h2 className="mt-3 font-[family-name:var(--font-space)] text-3xl font-bold text-[#faf6ee] sm:text-4xl">
          Keahlian Inti &amp; Perangkat Kerja
        </h2>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {categories.map((cat, cIdx) => {
          const items = cvData.skills.filter((s) => s.category === cat);
          return (
            <motion.div
              key={cat}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: cIdx * 0.04 }}
            >
              <TiltCard className="glass-surface h-full rounded-3xl p-6">
                <h3 className="font-[family-name:var(--font-space)] text-lg font-bold text-[#faf6ee]">
                  {cat}
                </h3>
                <div className="mt-5 space-y-4">
                  {items.map((skill) => (
                    <div
                      key={skill.name}
                      className="rounded-2xl border border-white/10 bg-[#0b1620]/60 p-4"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-sm font-semibold text-[#faf6ee]">
                          {skill.name}
                        </span>
                        <span
                          className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                            levelBadgeClass[skill.level]
                          }`}
                        >
                          {skill.level}
                        </span>
                      </div>
                      <p className="mt-2 text-xs leading-relaxed text-[#9fb4c7]">
                        {skill.description}
                      </p>
                    </div>
                  ))}
                </div>
              </TiltCard>
            </motion.div>
          );
        })}
      </div>

      {/* Modular Software/Tools Strip */}
      <div className="glass-surface mt-6 rounded-3xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <Wrench className="h-4 w-4 text-[#2dd4bf]" />
            <span className="font-[family-name:var(--font-space)] text-sm font-bold text-[#faf6ee]">
              Daftar Software &amp; Tools Spesifik
            </span>
          </div>
          {cvData.tools.length === 0 ? (
            <span className="text-xs text-[#9fb4c7]">
              {cvData.toolsPendingNote}
            </span>
          ) : (
            <div className="flex flex-wrap gap-2">
              {cvData.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-[#faf6ee]"
                >
                  {tool}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

interface ContactSectionProps {
  selectedServiceInquiry?: string;
  onSelectServiceInquiry?: (label: string) => void;
}

const GENERAL_TOPIC = "Umum / Kerja & Kolaborasi";

export function ContactSection({
  selectedServiceInquiry = GENERAL_TOPIC,
  onSelectServiceInquiry,
}: ContactSectionProps) {
  const { profile, socials, services } = cvData;
  const [copied, setCopied] = useState(false);
  const [waSent, setWaSent] = useState(false);
  const [senderName, setSenderName] = useState("");
  const [messageText, setMessageText] = useState("");
  const [localTopic, setLocalTopic] = useState(selectedServiceInquiry);

  const activeTopic = onSelectServiceInquiry
    ? selectedServiceInquiry
    : localTopic;
  const setActiveTopic = onSelectServiceInquiry || setLocalTopic;

  const topicOptions = [
    GENERAL_TOPIC,
    ...services.map((s) => s.inquiryLabel),
  ];

  const handleCopyEmail = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(profile.email);
      } else {
        const ta = document.createElement("textarea");
        ta.value = profile.email;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const handleSendViaWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const isWebOrder = activeTopic !== GENERAL_TOPIC;
    const defaultBody = isWebOrder
      ? `Saya tertarik bekerja sama / memesan layanan ${activeTopic}. Boleh info detail jadwal & estimasinya?`
      : "Saya tertarik berdiskusi mengenai profil CV kamu.";
    const topicPrefix = isWebOrder ? `[Minat Layanan: ${activeTopic}] ` : "";
    const text = `Halo ${profile.shortName}, saya ${
      senderName.trim() || "rekan/klien"
    }. ${topicPrefix}${messageText.trim() || defaultBody}`;
    setWaSent(true);
    setTimeout(() => setWaSent(false), 2500);
    window.open(
      `${profile.whatsappUrl}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section
      id="kontak"
      className="relative mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12"
    >
      <div className="glass-surface rounded-[2rem] p-7 sm:p-10">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#2dd4bf]/30 bg-[#2dd4bf]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#2dd4bf]">
              Mari Terhubung
            </span>
            <h2 className="mt-4 font-[family-name:var(--font-space)] text-3xl font-bold text-[#faf6ee] sm:text-4xl">
              Siap Berkolaborasi untuk Proyek atau Tim Anda
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#9fb4c7]">
              Silakan hubungi saya melalui email atau WhatsApp untuk kerja
              remote (desain gambar &amp; video editing), jasa editor online
              maupun terjun langsung (offline), pembuatan website custom,
              maupun kesempatan kerja/magang.
            </p>

            <div className="mt-7 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#0b1620]/70 p-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f2b705]/15 text-[#f2b705]">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-[#9fb4c7]">
                      Email
                    </div>
                    <div className="text-sm font-semibold text-[#faf6ee]">
                      {profile.email}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-[#faf6ee] transition hover:border-[#f2b705]/50 hover:text-[#f2b705]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#2dd4bf]" />
                      Tersalin
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Salin Email
                    </>
                  )}
                </button>
              </div>

              <a
                href={profile.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-2xl border border-white/10 bg-[#0b1620]/70 p-4 transition hover:border-[#2dd4bf]/50"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#2dd4bf]/15 text-[#2dd4bf]">
                    <Phone className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-[#9fb4c7]">
                      WhatsApp / Telepon
                    </div>
                    <div className="text-sm font-semibold text-[#faf6ee]">
                      {profile.phoneDisplay}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#2dd4bf]" />
              </a>

              <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-[#0b1620]/70 p-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-[#faf6ee]">
                  <MapPin className="h-4 w-4" />
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-[#9fb4c7]">
                    Domisili
                  </div>
                  <div className="text-sm font-semibold text-[#faf6ee]">
                    {profile.locationPublic}
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-6">
              <div className="text-xs font-medium uppercase tracking-wider text-[#9fb4c7]">
                Akun &amp; Media Sosial Resmi
              </div>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {socials.map((soc) => (
                  <a
                    key={soc.label}
                    href={soc.url}
                    target={soc.url === "#" ? undefined : "_blank"}
                    rel={soc.url === "#" ? undefined : "noreferrer"}
                    onClick={(e) => {
                      if (soc.url === "#") e.preventDefault();
                    }}
                    className={`flex items-center justify-between rounded-2xl border px-3.5 py-2.5 text-xs transition ${
                      soc.isPlaceholder
                        ? "border-dashed border-white/15 bg-white/[0.02] text-[#9fb4c7]"
                        : "border-white/15 bg-white/5 text-[#faf6ee] hover:border-[#f2b705]/50 hover:bg-[#122636]"
                    }`}
                  >
                    <div>
                      <div className="font-semibold text-[#faf6ee]">
                        {soc.label}
                      </div>
                      <div className="text-[11px] text-[#9fb4c7]">
                        {soc.handle}
                      </div>
                    </div>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#f2b705]" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Direct WhatsApp Message Composer */}
          <form
            onSubmit={handleSendViaWhatsApp}
            className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#0b1620]/70 p-6 lg:col-span-6"
          >
            <div>
              <h3 className="font-[family-name:var(--font-space)] text-xl font-bold text-[#faf6ee]">
                Kirim Pesan Cepat via WhatsApp
              </h3>
              <p className="mt-1 text-xs text-[#9fb4c7]">
                Tulis pesan singkat di bawah, lalu langsung terhubung ke chat
                WhatsApp saya.
              </p>

              <div className="mt-5 space-y-4">
                <div>
                  <span className="mb-1.5 block text-xs font-medium text-[#d4e1ec]">
                    Pilih Kebutuhan / Jasa / Remote Work
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {topicOptions.map((topic) => {
                      const isSelected = activeTopic === topic;
                      return (
                        <button
                          key={topic}
                          type="button"
                          onClick={() => setActiveTopic(topic)}
                          className={`rounded-xl border px-2.5 py-1.5 text-[11px] font-semibold transition ${
                            isSelected
                              ? "border-cyan-300 bg-cyan-400/20 text-cyan-200"
                              : "border-white/15 bg-white/[0.04] text-slate-300 hover:border-white/30 hover:text-white"
                          }`}
                        >
                          {topic}
                        </button>
                      );
                    })}
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="senderName"
                    className="mb-1.5 block text-xs font-medium text-[#d4e1ec]"
                  >
                    Nama / Perusahaan
                  </label>
                  <input
                    id="senderName"
                    type="text"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Contoh: Budi — Klien / HR Perusahaan"
                    className="w-full rounded-xl border border-white/15 bg-[#122332] px-4 py-2.5 text-sm text-[#faf6ee] placeholder:text-[#6e8599] focus:border-[#f2b705] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="messageText"
                    className="mb-1.5 block text-xs font-medium text-[#d4e1ec]"
                  >
                    Pesan
                  </label>
                  <textarea
                    id="messageText"
                    rows={4}
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    placeholder={
                      activeTopic !== GENERAL_TOPIC
                        ? `Halo Syaifullah, saya mau tanya jasa ${activeTopic} untuk tanggal/konsep...`
                        : "Halo Syaifullah, saya tertarik mengajak diskusi proyek atau lowongan kerja..."
                    }
                    className="w-full rounded-xl border border-white/15 bg-[#122332] px-4 py-2.5 text-sm text-[#faf6ee] placeholder:text-[#6e8599] focus:border-[#f2b705] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#f2b705] px-5 py-3 text-sm font-bold text-[#0b1620] shadow-lg shadow-[#f2b705]/20 transition hover:bg-[#ffc61a]"
            >
              <Send className="h-4 w-4" />
              {waSent ? "Membuka WhatsApp..." : "Kirim Pesan ke WhatsApp"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
