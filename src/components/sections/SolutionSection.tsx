"use client";

import React, { useState } from "react";
import { Card } from "@/components/ui/Card";
import { Tabs } from "@/components/ui/Tabs";
import { CVPreview } from "@/components/ui/CVPreview";
import {
  PlayCircle,
  FileText,
  Zap,
  CheckCircle2,
  Clock,
  Sparkles,
  ArrowRight,
  ChevronRight,
  Layers,
  XCircle,
  Check,
} from "lucide-react";

export const SolutionSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState("cv");
  const [transformationView, setTransformationView] = useState<"before" | "after">("after");

  const components = [
    {
      num: "01",
      icon: <PlayCircle className="w-6 h-6 text-emerald" />,
      title: "Bedah CV Mahasiswa Minim Pengalaman",
      subtitle: "Video Crash Course",
      description:
        "Video pembelajaran 15 menit yang membahas struktur CV, cara menulis pengalaman organisasi, dan kesalahan yang perlu dihindari.",
      features: [
        "Durasi padat 15 menit (tanpa teori bertele-tele)",
        "Bahasa santai & mudah dimengerti mahasiswa",
        "Praktis dan langsung bisa diterapkan di laptopmu",
      ],
    },
    {
      num: "02",
      icon: <FileText className="w-6 h-6 text-blue-500" />,
      title: "Template CV ATS Microsoft Word",
      subtitle: "ATS CV Template",
      description:
        "Template CV profesional dengan struktur sederhana dan mudah diedit sesuai kebutuhanmu.",
      features: [
        "Format standar .docx (Microsoft Word)",
        "Mudah dikustomisasi tanpa perlu skill desain",
        "Struktur 100% ramah scanner ATS rekruter",
      ],
    },
    {
      num: "03",
      icon: <Zap className="w-6 h-6 text-amber" />,
      title: "Professional Action Verbs",
      subtitle: "Action Verbs List",
      description:
        "Kumpulan kata kerja profesional untuk membantu mengubah pengalaman organisasi dan kepanitiaan menjadi bullet points yang lebih kuat.",
      features: [
        "Daftar action verbs berdasarkan kategori fungsi",
        "Contoh penggunaan nyata sebelum vs sesudah",
        "Panduan formula menyusun bullet points terukur",
      ],
    },
  ];

  return (
    <section id="solution" className="py-14 sm:py-24 bg-white relative scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald/10 border border-emerald/20 text-emerald-800 text-xs font-heading font-semibold mb-2.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>The Solution: What You Get</span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-black text-navy tracking-tight leading-snug">
            Everything You Need to Build a Better CV.
          </h2>

          <p className="mt-2 text-xs sm:text-sm font-heading font-semibold text-emerald-800">
            Template CV ATS Word: Apa Saja yang Kamu Dapat di Free Starter Kit?
          </p>

          <p className="mt-3 text-sm sm:text-base text-slate-muted leading-relaxed">
            Mulai dari memahami struktur CV, menulis pengalaman, sampai menghasilkan CV yang lebih siap untuk proses rekrutmen.
          </p>
        </div>

        {/* 3 Premium Product Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-8 mb-14 sm:mb-20">
          {components.map((c, i) => (
            <Card
              key={i}
              className="p-6 sm:p-8 flex flex-col justify-between border-slate-200/80 hover:border-emerald/40 transition-all bg-white"
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-2xl bg-warm-surface flex items-center justify-center">
                    {c.icon}
                  </div>
                  <span className="font-mono text-xs font-bold text-slate-400">{c.num}</span>
                </div>

                <span className="text-[11px] font-mono font-bold tracking-wider uppercase text-emerald-700 mb-1 block">
                  {c.subtitle}
                </span>

                <h3 className="text-lg sm:text-xl font-heading font-bold text-navy mb-3">
                  {c.title}
                </h3>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-6">
                  {c.description}
                </p>

                <div className="pt-4 border-t border-slate-100 space-y-2.5">
                  <p className="text-xs font-bold font-heading text-navy uppercase tracking-wider">
                    Yang Kamu Dapatkan:
                  </p>
                  {c.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-2 text-xs text-slate-600">
                      <CheckCircle2 className="w-4 h-4 text-emerald shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-mono">
                <span>Free Starter Kit</span>
                <span className="font-bold text-emerald">Tersedia di Rp0</span>
              </div>
            </Card>
          ))}
        </div>

        {/* Interactive Preview Tabs */}
        <div className="mb-20 text-center">
          <div className="max-w-2xl mx-auto mb-8">
            <h3 className="text-xl sm:text-2xl font-heading font-bold text-navy">
              Eksplorasi Langsung Isi Paketnya
            </h3>
            <p className="text-xs sm:text-sm text-slate-muted mt-2">
              Klik tab di bawah untuk melihat cuplikan template, modul video, dan panduan kata kerja.
            </p>

            <div className="mt-5 flex justify-center">
              <Tabs
                tabs={[
                  { id: "cv", label: "Preview Template Word", icon: <FileText className="w-4 h-4" /> },
                  { id: "video", label: "Video Preview (15 Menit)", icon: <PlayCircle className="w-4 h-4" /> },
                  { id: "verbs", label: "Action Verbs List", icon: <Zap className="w-4 h-4" /> },
                ]}
                activeTab={activeTab}
                onChange={setActiveTab}
              />
            </div>
          </div>

          {/* Tab 1: CV Preview */}
          {activeTab === "cv" && (
            <div className="animate-in fade-in duration-300">
              <CVPreview />
            </div>
          )}

          {/* Tab 2: Video Preview */}
          {activeTab === "video" && (
            <div className="max-w-3xl mx-auto bg-navy text-white rounded-3xl p-6 sm:p-10 border border-slate-800 shadow-2xl text-left animate-in fade-in duration-300">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-emerald/20 text-emerald flex items-center justify-center">
                  <PlayCircle className="w-7 h-7" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-lg sm:text-xl text-white">
                    Video: Bedah CV Mahasiswa Minim Pengalaman
                  </h4>
                  <p className="text-xs text-slate-400 font-mono">Durasi: 15 Menit 42 Detik · Full HD 1080p</p>
                </div>
              </div>

              {/* Video Timeline Chapters */}
              <div className="space-y-3 my-6">
                <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between text-xs sm:text-sm">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-emerald font-bold">00:00 - 03:15</span>
                    <span>Anatomi CV ATS: Kenapa CV Kreatif Canva Sering Gagal di Scanner</span>
                  </div>
                  <span className="text-slate-400 font-mono text-xs hidden sm:inline">Bab 1</span>
                </div>

                <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between text-xs sm:text-sm">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-emerald font-bold">03:16 - 08:45</span>
                    <span>Mengubah Kegiatan Kepanitiaan Kampus Menjadi Poin Prestasi Kerja Terukur</span>
                  </div>
                  <span className="text-slate-400 font-mono text-xs hidden sm:inline">Bab 2</span>
                </div>

                <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between text-xs sm:text-sm">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-emerald font-bold">08:46 - 15:42</span>
                    <span>Live Editing di Microsoft Word: Step-by-Step Mengisi Template Skilqu</span>
                  </div>
                  <span className="text-slate-400 font-mono text-xs hidden sm:inline">Bab 3</span>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-xs text-slate-300">
                  Video lengkap dapat ditonton langsung setelah kamu mendaftarkan email.
                </p>
                <a
                  href="#form-free-starter-kit"
                  className="px-5 py-2.5 rounded-xl bg-emerald hover:bg-emerald-hover text-white text-xs sm:text-sm font-heading font-semibold transition"
                >
                  Tonton Video Sekarang →
                </a>
              </div>
            </div>
          )}

          {/* Tab 3: Action Verbs */}
          {activeTab === "verbs" && (
            <div className="max-w-3xl mx-auto bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/90 shadow-xl text-left animate-in fade-in duration-300">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-amber-light text-amber-hover flex items-center justify-center">
                  <Zap className="w-7 h-7" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-lg sm:text-xl text-navy">
                    Professional Action Verbs Guide
                  </h4>
                  <p className="text-xs text-slate-500">Kata kerja teruji yang paling sering dilirik recruiter</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-6">
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                  <h5 className="font-heading font-bold text-navy text-sm mb-2 text-emerald-800">
                    Kepemimpinan (Leadership)
                  </h5>
                  <ul className="text-xs space-y-1.5 text-slate-600 font-mono">
                    <li>• Coordinated</li>
                    <li>• Directed</li>
                    <li>• Spearheaded</li>
                    <li>• Orchestrated</li>
                  </ul>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                  <h5 className="font-heading font-bold text-navy text-sm mb-2 text-blue-800">
                    Eksekusi &amp; Operasional
                  </h5>
                  <ul className="text-xs space-y-1.5 text-slate-600 font-mono">
                    <li>• Executed</li>
                    <li>• Streamlined</li>
                    <li>• Engineered</li>
                    <li>• Implemented</li>
                  </ul>
                </div>

                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                  <h5 className="font-heading font-bold text-navy text-sm mb-2 text-amber-800">
                    Komunikasi &amp; Relasi
                  </h5>
                  <ul className="text-xs space-y-1.5 text-slate-600 font-mono">
                    <li>• Facilitated</li>
                    <li>• Negotiated</li>
                    <li>• Presented</li>
                    <li>• Liaised</li>
                  </ul>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-emerald/5 border border-emerald/20 text-xs text-emerald-900 leading-relaxed">
                <strong>Formula Skilqu:</strong> [Action Verb] + [Tugas/Objek Spesifik] + [Dampak/Metrik Angka]
              </div>
            </div>
          )}
        </div>

        {/* CV Transformation Experience (Before & After) */}
        <div className="mb-24 bg-slate-50 border border-slate-200/90 rounded-3xl p-6 sm:p-12">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-mono font-bold tracking-wider uppercase text-emerald-700 block mb-2">
              Transformasi Nyata
            </span>
            <h3 className="text-2xl sm:text-3xl font-heading font-bold text-navy">
              Contoh CV Tanpa Pengalaman Kerja: Sebelum vs Sesudah
            </h3>
            <p className="text-xs sm:text-sm text-slate-muted mt-2">
              Lihat Bedanya di Mata HRD &amp; Scanner ATS — Cara penulisan yang sama sekali berbeda mengubah pengalaman biasa menjadi pencapaian bernilai tinggi.
            </p>

            {/* Mobile Toggle */}
            <div className="sm:hidden mt-6 inline-flex p-1 bg-white border border-slate-200 rounded-xl">
              <button
                onClick={() => setTransformationView("before")}
                className={`px-4 py-1.5 text-xs font-semibold rounded-lg transition ${
                  transformationView === "before" ? "bg-red-500 text-white" : "text-slate-600"
                }`}
              >
                Before (Biasa)
              </button>
              <button
                onClick={() => setTransformationView("after")}
                className={`px-4 py-1.5 text-xs font-semibold rounded-lg transition ${
                  transformationView === "after" ? "bg-emerald text-white" : "text-slate-600"
                }`}
              >
                After (Skilqu ATS)
              </button>
            </div>
          </div>

          {/* Desktop Side-by-Side & Mobile Toggled */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
            {/* BEFORE Card */}
            <div
              className={`rounded-2xl p-6 sm:p-7 border bg-white shadow-xs ${
                transformationView === "before" ? "block" : "hidden sm:block"
              } border-red-200`}
            >
              <div className="flex items-center justify-between mb-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-100 text-red-700 text-xs font-bold font-mono">
                  <XCircle className="w-3.5 h-3.5" />
                  BEFORE (Penulisan Lama)
                </span>
                <span className="text-xs text-slate-400">Terlalu Pasif</span>
              </div>
              <blockquote className="text-base sm:text-lg font-serif italic text-slate-600 p-4 bg-slate-50 rounded-xl border border-slate-100">
                &ldquo;Menjadi panitia acara kampus dan membantu kegiatan.&rdquo;
              </blockquote>
              <ul className="mt-4 space-y-2 text-xs text-slate-500">
                <li className="flex items-center gap-1.5 text-red-500">
                  <span className="text-red-500 font-bold">✕</span>
                  <span>Tidak menjelaskan peran spesifik</span>
                </li>
                <li className="flex items-center gap-1.5 text-red-500">
                  <span className="text-red-500 font-bold">✕</span>
                  <span>Tidak ada angka atau skala dampak</span>
                </li>
                <li className="flex items-center gap-1.5 text-red-500">
                  <span className="text-red-500 font-bold">✕</span>
                  <span>Tidak memuat kata kunci teknis</span>
                </li>
              </ul>
            </div>

            {/* AFTER Card */}
            <div
              className={`rounded-2xl p-6 sm:p-7 border bg-white shadow-premium ${
                transformationView === "after" ? "block" : "hidden sm:block"
              } border-emerald/50 ring-1 ring-emerald/20`}
            >
              <div className="flex items-center justify-between mb-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-light text-emerald-900 text-xs font-bold font-mono">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald" />
                  AFTER (Standar Skilqu ATS)
                </span>
                <span className="text-xs text-emerald-700 font-bold">Action-Oriented</span>
              </div>
              <blockquote className="text-sm sm:text-base font-sans font-medium text-charcoal p-4 bg-emerald/5 rounded-xl border border-emerald/10 leading-relaxed">
                &ldquo;Coordinated cross-functional event operations involving 15 committee members and supported execution of a campus event attended by 300+ participants.&rdquo;
              </blockquote>
              <ul className="mt-4 space-y-2 text-xs text-slate-600">
                <li className="flex items-center gap-1.5 text-emerald-800">
                  <span className="text-emerald font-bold">✓</span>
                  <span>Dimulai dengan Action Verb kuat (&quot;Coordinated&quot;)</span>
                </li>
                <li className="flex items-center gap-1.5 text-emerald-800">
                  <span className="text-emerald font-bold">✓</span>
                  <span>Terukur: 15 panitia &amp; 300+ peserta</span>
                </li>
                <li className="flex items-center gap-1.5 text-emerald-800">
                  <span className="text-emerald font-bold">✓</span>
                  <span>Skor pembacaan ATS meningkat drastis</span>
                </li>
              </ul>
            </div>
          </div>

          <p className="text-[11px] text-slate-400 text-center mt-6">
            Catatan: contoh di atas merupakan ilustrasi panduan penulisan bullet point CV untuk mahasiswa.
          </p>
        </div>

        {/* Comparison Table (PRD Mandated) */}
        <div>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-mono font-bold tracking-wider uppercase text-slate-500 block mb-2">
              Perbandingan Solusi
            </span>
            <h3 className="text-2xl sm:text-3xl font-heading font-black text-navy">
              Kenapa Harus Mulai dari Skilqu?
            </h3>
            <p className="text-xs sm:text-sm text-slate-muted mt-2">
              Bandingkan langsung opsi belajar karier yang ada sebelum menentukan pilihanmu.
            </p>
          </div>

          {/* Mobile Swipe Hint */}
          <div className="sm:hidden flex items-center justify-center gap-1.5 text-xs text-emerald-800 font-medium mb-3 bg-emerald/5 py-1.5 px-3 rounded-full w-fit mx-auto border border-emerald/20">
            <span>← Geser tabel untuk melihat perbandingan →</span>
          </div>

          <div className="overflow-x-auto rounded-3xl border border-slate-200 shadow-premium bg-white">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50/80">
                  <th className="py-4.5 px-6 font-heading font-bold text-xs uppercase tracking-wider text-slate-500">
                    Feature
                  </th>
                  <th className="py-4.5 px-6 font-heading font-bold text-xs uppercase tracking-wider text-slate-500">
                    YouTube Gratis
                  </th>
                  <th className="py-4.5 px-6 font-heading font-bold text-xs uppercase tracking-wider text-slate-500">
                    Bootcamp Mahal
                  </th>
                  <th className="py-4.5 px-6 font-heading font-bold text-xs uppercase tracking-wider text-emerald-800 bg-emerald/10">
                    Skilqu
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
                <tr>
                  <td className="py-4 px-6 font-semibold text-charcoal">Video belajar</td>
                  <td className="py-4 px-6 text-slate-600">Ada (1-2 jam, acak)</td>
                  <td className="py-4 px-6 text-slate-600">Ada (berminggu-minggu)</td>
                  <td className="py-4 px-6 font-bold text-emerald-900 bg-emerald/5">15 menit to-the-point</td>
                </tr>
                <tr>
                  <td className="py-4 px-6 font-semibold text-charcoal">Template Word</td>
                  <td className="py-4 px-6 text-slate-600">Bervariasi / jarang ada</td>
                  <td className="py-4 px-6 text-slate-600">Bervariasi</td>
                  <td className="py-4 px-6 font-bold text-emerald-900 bg-emerald/5">Gratis (.docx siap edit)</td>
                </tr>
                <tr>
                  <td className="py-4 px-6 font-semibold text-charcoal">Action Verbs List</td>
                  <td className="py-4 px-6 text-slate-600">Terpisah / cari sendiri</td>
                  <td className="py-4 px-6 text-slate-600">Tergantung program</td>
                  <td className="py-4 px-6 font-bold text-emerald-900 bg-emerald/5">Termasuk di Starter Kit</td>
                </tr>
                <tr>
                  <td className="py-4 px-6 font-semibold text-charcoal">Praktis untuk pemula</td>
                  <td className="py-4 px-6 text-slate-600">Bervariasi (sering bingung)</td>
                  <td className="py-4 px-6 text-slate-600">Ya</td>
                  <td className="py-4 px-6 font-bold text-emerald-900 bg-emerald/5">Ya, dirancang buat mahasiswa</td>
                </tr>
                <tr>
                  <td className="py-4 px-6 font-semibold text-charcoal">Biaya awal</td>
                  <td className="py-4 px-6 text-slate-600">Gratis</td>
                  <td className="py-4 px-6 text-slate-600">Berbayar (Ratusan ribu - jutaan)</td>
                  <td className="py-4 px-6 font-bold text-emerald-900 bg-emerald/5">Gratis (Rp0)</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};
