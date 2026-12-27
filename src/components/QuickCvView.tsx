"use client";

import React from "react";
import { Printer, Mail, Phone, MapPin } from "lucide-react";
import { cvData } from "@/data/cvData";

/**
 * Clean 1-page ATS / HR-friendly CV layout, also used as the A4 print layout.
 */
export function QuickCvView({ isPrintOnly = false }: { isPrintOnly?: boolean }) {
  const { profile, experiences, educations, skills, certificates } = cvData;

  return (
    <div
      className={
        isPrintOnly
          ? "hidden print:block print-only-container"
          : "mx-auto max-w-4xl px-4 py-10 sm:px-6"
      }
    >
      {!isPrintOnly && (
        <div className="no-print mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#2dd4bf]/30 bg-[#122332] px-5 py-3.5 text-xs text-[#d4e1ec]">
          <span>
            <strong>Mode HR Ringkas Aktif:</strong> Tampilan bersih satu halaman
            untuk rekruter &amp; siap cetak menjadi file PDF.
          </span>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#f2b705] px-3.5 py-2 font-bold text-[#0b1620] hover:bg-[#ffc61a]"
          >
            <Printer className="h-3.5 w-3.5" />
            Cetak / Simpan PDF
          </button>
        </div>
      )}

      <article className="rounded-2xl bg-white p-8 text-slate-900 shadow-2xl sm:p-10 print:rounded-none print:p-0 print:shadow-none">
        {/* Header */}
        <header className="border-b-2 border-slate-900 pb-5">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-950">
            {profile.fullName}
          </h1>
          <p className="mt-1 text-base font-semibold text-slate-700">
            {profile.role}
          </p>
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-xs text-slate-600">
            <span className="inline-flex items-center gap-1.5">
              <Phone className="h-3.5 w-3.5 text-slate-800" />
              {profile.phoneDisplay}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Mail className="h-3.5 w-3.5 text-slate-800" />
              {profile.email}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-slate-800" />
              {isPrintOnly ? profile.fullAddressForPrint : profile.locationPublic}
            </span>
          </div>
        </header>

        {/* Ringkasan */}
        <section className="mt-5">
          <h2 className="border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-widest text-slate-800">
            Ringkasan Profil
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
            {profile.aboutParagraphs.join(" ")}
          </p>
        </section>

        {/* Pengalaman */}
        <section className="mt-5">
          <h2 className="border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-widest text-slate-800">
            Pengalaman Kerja
          </h2>
          <div className="mt-3 space-y-4">
            {experiences.map((exp) => (
              <div key={exp.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-bold text-slate-900">
                    {exp.role} —{" "}
                    <span className="font-semibold text-slate-700">
                      {exp.company}
                    </span>
                  </h3>
                  <span className="text-xs font-semibold text-slate-600">
                    {exp.period}
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-700">{exp.summary}</p>
                <ul className="mt-1.5 list-disc space-y-1 pl-5 text-xs text-slate-700">
                  {exp.highlights
                    .filter((item) => !item.startsWith("Slot terbuka:"))
                    .map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Pendidikan */}
        <section className="mt-5">
          <h2 className="border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-widest text-slate-800">
            Pendidikan
          </h2>
          <div className="mt-3 space-y-3">
            {educations.map((edu) => (
              <div
                key={edu.id}
                className="flex flex-wrap items-baseline justify-between gap-2"
              >
                <div>
                  <h3 className="text-sm font-bold text-slate-900">
                    {edu.institution}
                  </h3>
                  <p className="text-xs text-slate-700">
                    {edu.major} ({edu.status})
                  </p>
                </div>
                <span className="text-xs font-semibold text-slate-600">
                  {edu.period}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Keahlian */}
        <section className="mt-5">
          <h2 className="border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-widest text-slate-800">
            Keahlian
          </h2>
          <div className="mt-2.5 grid gap-2 sm:grid-cols-2">
            {skills.map((skill) => (
              <div key={skill.name} className="text-xs text-slate-700">
                <strong className="text-slate-900">{skill.name}</strong> —{" "}
                {skill.level}
              </div>
            ))}
          </div>
        </section>

        {/* Sertifikat (hanya tampilkan yang bukan template saat print/view) */}
        {certificates.some((c) => !c.isTemplate) && (
          <section className="mt-5">
            <h2 className="border-b border-slate-300 pb-1 text-xs font-bold uppercase tracking-widest text-slate-800">
              Sertifikat &amp; Prestasi
            </h2>
            <ul className="mt-2.5 list-disc space-y-1 pl-5 text-xs text-slate-700">
              {certificates
                .filter((c) => !c.isTemplate)
                .map((cert) => (
                  <li key={cert.id}>
                    <strong>{cert.title}</strong> — {cert.issuer} ({cert.year})
                  </li>
                ))}
            </ul>
          </section>
        )}
      </article>
    </div>
  );
}
