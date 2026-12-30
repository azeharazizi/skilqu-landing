"use client";

import React from "react";
import Image from "next/image";
import { trackEvent } from "@/lib/analytics";
import { Button } from "@/components/ui/Button";
import {
  ShieldCheck,
  CheckCircle2,
  PlayCircle,
  Sparkles,
  Clock,
  FileText,
  Star,
  ArrowRight,
} from "lucide-react";

export const HeroSection: React.FC = () => {
  const handleCtaClick = () => {
    trackEvent("hero_cta_click");
    const formElement = document.getElementById("form-free-starter-kit");
    if (formElement) {
      formElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative pt-20 pb-12 sm:pt-28 sm:pb-20 overflow-hidden bg-gradient-to-b from-warm-white via-white to-warm-surface/30"
    >
      {/* Background Subtle Gradient & Radial Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-[400px] radial-glow pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Main Hero Column */}
          <div className="lg:col-span-7 flex flex-col text-left">
            {/* Top Pill */}
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald/10 border border-emerald/20 text-emerald-800 text-xs font-heading font-semibold w-fit mb-3">
              <Sparkles className="w-3.5 h-3.5 text-emerald" />
              <span>Skilqu Free Starter Kit · Edisi Mahasiswa 2026</span>
            </div>

            {/* H1 Headline (WAJIB PERSIS MODUL 1: Minimal 24px - 28px di Layar HP) */}
            <h1 className="font-heading font-extrabold text-[25px] sm:text-4xl md:text-5xl text-navy tracking-tight leading-[1.25] mb-3">
              Template CV ATS Gratis{" "}
              <span className="text-emerald-800 block sm:inline">
                untuk Mahasiswa Tanpa Pengalaman
              </span>{" "}
              <span className="block text-slate-500 font-medium text-sm sm:text-lg mt-1">
                (Word + Video Bedah CV 15 Menit)
              </span>
            </h1>

            {/* Subheadline (Sesuai Modul: Minimal 15px - 16px di Layar HP) */}
            <p className="text-[15px] sm:text-base md:text-lg text-slate-600 leading-relaxed mb-5">
              Bikin CV profesional meskipun belum punya pengalaman kerja. Pelajari cara menyusun CV ATS-friendly lewat video 15 menit dan dapatkan template Microsoft Word gratis yang siap kamu gunakan.
            </p>

            {/* 1 Tombol CTA Utama Sesuai Modul (#10B981) + Microcopy Penenang */}
            <div className="mb-6">
              <Button
                variant="emerald"
                size="lg"
                fullWidth
                onClick={handleCtaClick}
                aria-label="Ambil Template CV ATS Gratis"
                className="group text-[15px] sm:text-base font-bold shadow-glow-emerald h-12 sm:h-13 rounded-xl sm:w-auto sm:px-8"
              >
                <span>Ambil Free Starter Kit (Rp0) →</span>
              </Button>

              <p className="text-xs text-slate-500 flex items-center gap-1.5 mt-2.5">
                <ShieldCheck className="w-4 h-4 text-emerald shrink-0" />
                <span>100% Gratis · Tanpa kartu kredit · Langsung ke email kamu</span>
              </p>
            </div>
          </div>

          {/* Right Column: Hero Visual Mockup Sesuai Modul */}
          <div className="lg:col-span-5 relative flex flex-col items-center">
            {/* Visual Document Showcase */}
            <div className="relative w-full max-w-sm sm:max-w-md group">
              <div className="relative rounded-2xl overflow-hidden border border-slate-200/90 shadow-premium transition-transform duration-300 group-hover:scale-[1.01] bg-white">
                <Image
                  src="/images/preview-template-cv-ats-gratis-word.png"
                  alt="Preview template CV ATS gratis format Word untuk mahasiswa tanpa pengalaman di Skilqu"
                  width={1200}
                  height={900}
                  priority
                  className="w-full h-auto object-cover"
                />
              </div>

              {/* Floating badges */}
              <div className="absolute -bottom-2.5 -left-2 bg-white/95 backdrop-blur-md border border-slate-200 py-1 px-2.5 rounded-xl shadow-md flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald shrink-0" />
                <span className="text-[11px] font-bold text-navy font-heading">
                  98.4% ATS Friendly
                </span>
              </div>

              <div className="absolute -top-2.5 -right-2 bg-navy text-white py-1 px-2.5 rounded-xl shadow-md flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-amber animate-pulse"></span>
                <span className="text-[11px] font-bold font-heading">Word .docx Siap Edit</span>
              </div>
            </div>

            {/* Editorial SEO Bridge (Modul 1 Blueprint 64 kata) */}
            <div className="mt-5 p-4 rounded-2xl bg-white/90 border border-slate-200 text-xs sm:text-sm text-slate-600 leading-relaxed shadow-xs text-left max-w-sm sm:max-w-md">
              <p>
                Baru dapat email penolakan padahal CV sudah dikirim ke belasan lowongan? Bisa jadi masalahnya bukan di kamu, tetapi di format CV yang tidak terbaca sistem ATS. Di halaman ini kamu bisa mengunduh <strong>template CV ATS gratis</strong> dalam format Word, lengkap dengan video 15 menit yang membedah cara mengubah pengalaman organisasi dan kepanitiaan menjadi poin CV yang dilirik HR, bahkan kalau kamu belum pernah kerja.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
