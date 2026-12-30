"use client";

import React, { useState } from "react";
import { CheckCircle2, FileText, Maximize2, Minimize2, Sparkles, Download } from "lucide-react";
import { Button } from "./Button";

export const CVPreview: React.FC = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [activeHighlight, setActiveHighlight] = useState<"all" | "header" | "experience" | "skills">("all");

  return (
    <div className="relative w-full max-w-4xl mx-auto">
      {/* Interactive Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-3 bg-white border border-slate-200/90 rounded-2xl shadow-sm mb-4">
        <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-muted">
          <FileText className="w-4 h-4 text-emerald" />
          <span className="font-semibold text-charcoal">Dokumen Microsoft Word ATS (.docx)</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-xs text-slate-muted mr-1 hidden sm:inline">Highlight:</span>
          <button
            onClick={() => setActiveHighlight("all")}
            className={`px-2.5 py-1 text-xs rounded-lg font-medium transition ${
              activeHighlight === "all" ? "bg-navy text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            Semua
          </button>
          <button
            onClick={() => setActiveHighlight("experience")}
            className={`px-2.5 py-1 text-xs rounded-lg font-medium transition ${
              activeHighlight === "experience"
                ? "bg-emerald text-white"
                : "bg-emerald/10 text-emerald-800 hover:bg-emerald/20"
            }`}
          >
            Action Verbs
          </button>
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-1.5 text-slate-500 hover:text-charcoal hover:bg-slate-100 rounded-lg transition ml-1"
            title={isExpanded ? "Perkecil Preview" : "Perbesar Preview"}
          >
            {isExpanded ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Simulated Document Viewer */}
      <div
        className={`bg-white rounded-2xl border border-slate-300 shadow-premium overflow-hidden transition-all duration-300 ${
          isExpanded ? "max-h-[850px]" : "max-h-[520px]"
        } overflow-y-auto`}
      >
        {/* Document Header Bar */}
        <div className="bg-slate-50 px-6 py-3 border-b border-slate-200 flex items-center justify-between text-xs text-slate-500 sticky top-0 z-10">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
            <span className="font-mono text-slate-700">Template_CV_ATS_Mahasiswa_Skilqu.docx</span>
          </div>
          <span className="bg-emerald/10 text-emerald-700 px-2.5 py-0.5 rounded-full font-semibold font-mono">
            ATS Score: 98/100
          </span>
        </div>

        {/* Real Document Content Canvas */}
        <div className="p-6 sm:p-10 font-sans text-charcoal bg-white">
          {/* Resume Header */}
          <div
            className={`pb-4 border-b-2 border-charcoal transition-all ${
              activeHighlight === "header" ? "bg-amber-light/30 p-3 rounded-lg" : ""
            }`}
          >
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-charcoal">NADYA PUTRI</h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Surabaya, Jawa Timur · 0812-3456-7890 · nadya.putri@email.com · linkedin.com/in/nadyaputri
            </p>
          </div>

          {/* Section: Professional Summary */}
          <div className="mt-5">
            <h4 className="text-xs sm:text-sm font-bold tracking-wider uppercase text-charcoal border-b border-slate-200 pb-1">
              RINGKASAN PROFESIONAL
            </h4>
            <p className="text-xs sm:text-sm text-slate-700 mt-2 leading-relaxed">
              Mahasiswa tingkat akhir jurusan Sistem Informasi yang proaktif dengan keahlian dalam analisis data, manajemen operasional acara, dan komunikasi lintas tim. Berpengalaman memimpin 15+ anggota panitia dan mengoordinasikan acara berskala kampus hingga 300+ peserta dengan target 100% tercapai tepat waktu.
            </p>
          </div>

          {/* Section: Experience with Action Verbs */}
          <div className="mt-6">
            <h4 className="text-xs sm:text-sm font-bold tracking-wider uppercase text-charcoal border-b border-slate-200 pb-1">
              PENGALAMAN ORGANISASI & KEPANITIAAN
            </h4>

            <div className="mt-3">
              <div className="flex justify-between items-baseline text-xs sm:text-sm">
                <span className="font-bold text-charcoal">Koordinator Divisi Acara & Logistik</span>
                <span className="text-slate-500">Agu 2025 – Nov 2025</span>
              </div>
              <p className="text-xs text-slate-600 italic">Seminar Nasional Inovasi Teknologi 2025 · Surabaya</p>

              <ul className="mt-2.5 space-y-2 text-xs sm:text-sm text-slate-700">
                <li className="flex items-start gap-2">
                  <span className="text-emerald font-bold mt-0.5">•</span>
                  <span>
                    <strong
                      className={`${
                        activeHighlight === "experience" || activeHighlight === "all"
                          ? "bg-emerald/20 text-emerald-950 px-1 rounded"
                          : ""
                      }`}
                    >
                      Coordinated
                    </strong>{" "}
                    operasional 15 panitia lintas divisi dalam menyusun alur acara dan mitigasi risiko kegiatan kampus.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald font-bold mt-0.5">•</span>
                  <span>
                    <strong
                      className={`${
                        activeHighlight === "experience" || activeHighlight === "all"
                          ? "bg-emerald/20 text-emerald-950 px-1 rounded"
                          : ""
                      }`}
                    >
                      Executed
                    </strong>{" "}
                    jadwal acara seminar 3 sesi dengan total 320+ peserta mahasiswa secara on-schedule tanpa kendala teknis.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald font-bold mt-0.5">•</span>
                  <span>
                    <strong
                      className={`${
                        activeHighlight === "experience" || activeHighlight === "all"
                          ? "bg-emerald/20 text-emerald-950 px-1 rounded"
                          : ""
                      }`}
                    >
                      Facilitated
                    </strong>{" "}
                    komunikasi intensif dengan 4 pembicara industri dan 6 mitra sponsor dengan tingkat kepuasan 94%.
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Section: Education */}
          <div className="mt-6">
            <h4 className="text-xs sm:text-sm font-bold tracking-wider uppercase text-charcoal border-b border-slate-200 pb-1">
              PENDIDIKAN
            </h4>
            <div className="mt-2.5 flex flex-col sm:flex-row sm:justify-between sm:items-baseline text-xs sm:text-sm gap-0.5 sm:gap-2">
              <span className="font-bold text-charcoal">S1 Sistem Informasi — Institut Teknologi Sepuluh Nopember</span>
              <span className="text-slate-500 font-mono">2022 – Sekarang (IPK: 3.72)</span>
            </div>
          </div>

          {/* Section: Skills */}
          <div className="mt-6">
            <h4 className="text-xs sm:text-sm font-bold tracking-wider uppercase text-charcoal border-b border-slate-200 pb-1">
              KEAHLIAN & KOMPETENSI
            </h4>
            <p className="text-xs sm:text-sm text-slate-700 mt-2">
              <strong>Hard Skills:</strong> Microsoft Word ATS Formatting, Microsoft Excel (VLOOKUP, XLOOKUP, Pivot), Data Analysis Dasar, Project Management.
            </p>
            <p className="text-xs sm:text-sm text-slate-700 mt-1">
              <strong>Soft Skills:</strong> Team Leadership, Cross-Functional Collaboration, Problem Solving, Public Speaking.
            </p>
          </div>
        </div>

        {/* Bottom Banner */}
        <div className="bg-warm-surface p-4 sm:p-5 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-amber" />
            <span className="text-xs sm:text-sm text-slate-700 font-medium">
              Format .docx ini 100% bisa langsung diedit di laptopmu tanpa aplikasi tambahan.
            </span>
          </div>
          <a
            href="#form-free-starter-kit"
            className="text-xs sm:text-sm font-heading font-semibold text-emerald hover:text-emerald-hover flex items-center gap-1"
          >
            <Download className="w-3.5 h-3.5" />
            Unduh Sekarang (Rp0)
          </a>
        </div>
      </div>
    </div>
  );
};
