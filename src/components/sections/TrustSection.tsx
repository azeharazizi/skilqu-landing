"use client";

import React from "react";
import { trackEvent } from "@/lib/analytics";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import {
  Clock,
  FileCheck2,
  Compass,
  CheckCircle,
  HelpCircle,
  Sparkles,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";

export const TrustSection: React.FC = () => {
  const trustIndicators = [
    {
      icon: <Clock className="w-6 h-6 text-emerald" />,
      title: "15-Minute Learning",
      description: "Kurikulum dirancang mikro agar mahasiswa bisa belajar di sela-sela skripsi dan kuliah.",
    },
    {
      icon: <FileCheck2 className="w-6 h-6 text-blue-500" />,
      title: "Editable Word Template",
      description: "Format file .docx asli tanpa sistem software rumit atau lock berlangganan rahasia.",
    },
    {
      icon: <Compass className="w-6 h-6 text-amber" />,
      title: "Beginner-Friendly Guide",
      description: "Panduan langsung ke inti masalah, tanpa jargon HR rumit yang membingungkan pemula.",
    },
  ];

  const faqItems = [
    {
      id: "faq-1",
      question: "Apakah template CV ini benar-benar gratis?",
      answer: "Ya. Kamu bisa mendapatkan Free Starter Kit tanpa biaya dan tanpa perlu memasukkan kartu kredit.",
    },
    {
      id: "faq-2",
      question: "Apakah template bisa diedit?",
      answer: "Bisa. Template tersedia dalam format Microsoft Word (.docx), sehingga kamu dapat menyesuaikan informasi dan desain sesuai kebutuhan.",
    },
    {
      id: "faq-3",
      question: "Saya belum punya pengalaman kerja. Apakah tetap bisa menggunakan template ini?",
      answer: "Tentu. Materinya dirancang untuk membantu mahasiswa menyusun pengalaman organisasi, kepanitiaan, proyek, dan aktivitas akademik menjadi informasi yang lebih profesional.",
    },
    {
      id: "faq-4",
      question: "Apakah CV saya dijamin lolos ATS?",
      answer: "Tidak ada template yang bisa menjamin lolos ATS atau diterima perusahaan. Namun, struktur template dirancang agar informasi lebih mudah dibaca oleh sistem dan recruiter.",
    },
    {
      id: "faq-5",
      question: "Berapa lama waktu untuk mempelajari materinya?",
      answer: "Video utama berdurasi sekitar 15 menit. Kamu bisa langsung mempraktikkan materi menggunakan template yang disediakan.",
    },
    {
      id: "faq-6",
      question: "Apakah saya harus berlangganan Skilqu Pass?",
      answer: "Tidak. Free Starter Kit dapat diakses secara gratis. Skilqu Pass merupakan opsi terpisah untuk pengguna yang ingin mendapatkan layanan premium.",
    },
    {
      id: "faq-7",
      question: "Apakah saya bisa berhenti berlangganan?",
      answer: "Sesuai ketentuan layanan Skilqu Pass, pengguna dapat membatalkan langganan melalui mekanisme yang disediakan.",
    },
  ];

  const handlePricingCta = () => {
    trackEvent("skilqu_pass_click");
    const formElement = document.getElementById("form-free-starter-kit");
    if (formElement) {
      formElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="trust" className="py-14 sm:py-24 bg-warm-surface/50 relative scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 4.1 Trust Indicators */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald/10 border border-emerald/20 text-emerald-800 text-xs font-heading font-semibold mb-2.5">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Pondasi &amp; Komitmen Skilqu</span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-black text-navy tracking-tight leading-snug">
            Start Small. Build Something Better.
          </h2>

          <p className="mt-3 text-sm sm:text-base text-slate-muted leading-relaxed">
            Kami percaya persiapan karier yang baik tidak harus rumit, membingungkan, atau mahal.
          </p>
        </div>

        {/* 3 Trust Indicator Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-8 mb-16 sm:mb-24">
          {trustIndicators.map((t, idx) => (
            <div
              key={idx}
              className="p-6 sm:p-8 rounded-3xl bg-white border border-slate-200/80 shadow-premium flex flex-col items-start text-left"
            >
              <div className="w-12 h-12 rounded-2xl bg-warm-surface flex items-center justify-center mb-5">
                {t.icon}
              </div>
              <h3 className="text-lg sm:text-xl font-heading font-bold text-navy mb-2">
                {t.title}
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {t.description}
              </p>
            </div>
          ))}
        </div>

        {/* 4.3 Skilqu Pass Pricing Card */}
        <div id="pricing" className="mb-24">
          <div className="max-w-xl mx-auto bg-gradient-to-b from-navy-midnight to-navy text-white rounded-3xl p-8 sm:p-12 border border-slate-700/80 shadow-2xl relative overflow-hidden text-center">
            {/* Top Amber Badge */}
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-amber text-navy text-[11px] font-heading font-black tracking-wider uppercase mb-5 shadow-sm">
              <Sparkles className="w-3 h-3" />
              <span>LEVEL UP YOUR CAREER</span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-heading font-black text-white tracking-tight">
              Ready to Go Beyond the Basics?
            </h3>

            <p className="text-xs sm:text-sm text-slate-300 mt-3 leading-relaxed max-w-md mx-auto">
              Dapatkan akses lebih luas untuk mengembangkan skill dan mempersiapkan kariermu bersama Skilqu.
            </p>

            {/* Price tag */}
            <div className="my-8 py-5 border-y border-white/10 flex items-center justify-center gap-1">
              <span className="text-3xl sm:text-4xl md:text-5xl font-heading font-black text-white">
                Rp49.000
              </span>
              <span className="text-slate-400 text-sm sm:text-base font-normal">/ bulan</span>
            </div>

            {/* Benefits list */}
            <div className="space-y-3 text-left max-w-md mx-auto mb-8 text-xs sm:text-sm text-slate-200">
              <div className="flex items-start gap-2.5">
                <CheckCircle className="w-4 h-4 text-emerald shrink-0 mt-0.5" />
                <span>Akses fitur premium Skilqu sesuai paket yang tersedia.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle className="w-4 h-4 text-emerald shrink-0 mt-0.5" />
                <span>Materi pengembangan karier lanjutan (Excel Kerja &amp; Interview Prep).</span>
              </div>
              <div className="flex items-start gap-2.5">
                <CheckCircle className="w-4 h-4 text-emerald shrink-0 mt-0.5" />
                <span>Pengalaman belajar yang lebih lengkap dengan bank soal tes kerja.</span>
              </div>
            </div>

            {/* CTA Button */}
            <Button
              variant="amber"
              size="lg"
              fullWidth
              onClick={handlePricingCta}
              className="text-base font-bold shadow-glow-amber mb-3"
            >
              <span>Explore Skilqu Pass</span>
              <ArrowRight className="w-4 h-4 ml-1.5" />
            </Button>

            {/* Supporting Copy */}
            <p className="text-xs text-slate-400 font-medium">
              &ldquo;Coba gratis terlebih dahulu. Batalkan kapan saja dalam 1 klik.&rdquo;
            </p>
          </div>
        </div>

        {/* 4.4 FAQ Accordion */}
        <div id="faq" className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-xs font-heading font-semibold mb-2">
              <HelpCircle className="w-3.5 h-3.5 text-slate-500" />
              <span>Tanya Jawab</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-heading font-black text-navy tracking-tight">
              Got Questions? We&apos;ve Got Answers.
            </h3>
            <p className="text-xs sm:text-sm text-slate-muted mt-2">
              Semua hal penting seputar Skilqu Free Starter Kit dan cara pakainya.
            </p>
          </div>

          <Accordion items={faqItems} />
        </div>
      </div>
    </section>
  );
};
