"use client";

import React from "react";
import { Card } from "@/components/ui/Card";
import { FileX, GraduationCap, Bookmark, ArrowDownRight, AlertCircle } from "lucide-react";

export const ProblemSection: React.FC = () => {
  const problems = [
    {
      number: "01",
      icon: <FileX className="w-6 h-6 text-red-500" />,
      tag: "CV Doesn't Pass",
      title: "CV kamu belum ATS-friendly",
      description:
        "Format CV yang kurang tepat berisiko membuat informasi penting sulit terbaca oleh sistem rekrutmen.",
      detail:
        "Desain terlalu banyak grafik, tabel dua kolom, atau font aneh membuat mesin scanner gagal membaca keahlianmu.",
    },
    {
      number: "02",
      icon: <GraduationCap className="w-6 h-6 text-amber" />,
      tag: "Experience Gap",
      title: "Pengalaman kerja masih minim",
      description:
        "Organisasi, kepanitiaan, dan proyek sebenarnya punya nilai. Kamu hanya perlu tahu cara menuliskannya.",
      detail:
        "Banyak mahasiswa merasa 'nggak punya pengalaman', padahal pengalaman kepanitiaan bisa diubah jadi poin pencapaian profesional.",
    },
    {
      number: "03",
      icon: <Bookmark className="w-6 h-6 text-blue-500" />,
      tag: "Information Overload",
      title: "Kebanyakan save, sedikit praktik",
      description:
        "Sudah menyimpan puluhan tips CV di Instagram, tetapi masih bingung harus mulai dari mana.",
      detail:
        "Scrolling tips di media sosial sering kali berbelit-belit dan tanpa file contoh langsung yang siap dipakai di laptopmu.",
    },
  ];

  return (
    <section id="problem" className="py-14 sm:py-24 bg-warm-surface/60 relative scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-50 border border-red-200/60 text-red-700 text-xs font-heading font-semibold mb-2.5">
            <AlertCircle className="w-3.5 h-3.5" />
            <span>Problem &amp; Agitation</span>
          </div>

          <h2 className="text-2xl sm:text-3xl md:text-4xl font-heading font-black text-navy tracking-tight leading-snug">
            Udah Kirim CV Berkali-kali, Tapi Belum Ada Panggilan?
          </h2>

          <p className="mt-2 text-xs sm:text-sm font-heading font-semibold text-emerald-800">
            CV Tanpa Pengalaman Kerja dan Organisasi: Cara Mengubah Kepanitiaan Jadi Poin CV
          </p>

          <p className="mt-3 text-sm sm:text-base text-slate-muted leading-relaxed">
            Mungkin masalahnya bukan kemampuanmu. Bisa jadi cara kamu menyajikan pengalaman belum menunjukkan potensi yang sebenarnya.
          </p>
        </div>

        {/* 3 Problem Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {problems.map((p, idx) => (
            <Card
              key={idx}
              className="p-6 sm:p-8 flex flex-col justify-between group hover:border-slate-300 transition-all bg-white"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-warm-surface flex items-center justify-center transition-transform group-hover:scale-110">
                    {p.icon}
                  </div>
                  <span className="font-mono text-xs font-bold text-slate-400">
                    {p.number}
                  </span>
                </div>

                <span className="text-[11px] font-mono font-bold tracking-wider uppercase text-slate-500 mb-1.5 block">
                  {p.tag}
                </span>

                <h3 className="text-lg sm:text-xl font-heading font-bold text-navy mb-3 group-hover:text-emerald transition-colors">
                  &ldquo;{p.title}&rdquo;
                </h3>

                <p className="text-sm sm:text-base text-charcoal font-medium leading-relaxed mb-3">
                  {p.description}
                </p>

                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                  {p.detail}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center gap-1.5 text-xs font-heading font-semibold text-amber">
                <span>Skilqu Solves This</span>
                <ArrowDownRight className="w-3.5 h-3.5" />
              </div>
            </Card>
          ))}
        </div>

        {/* Closing Statement (PRD Mandated) */}
        <div className="mt-14 p-6 sm:p-8 rounded-3xl bg-navy text-white text-center max-w-2xl mx-auto shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald/10 rounded-full blur-xl pointer-events-none"></div>
          <p className="font-heading font-bold text-lg sm:text-xl md:text-2xl tracking-tight text-white">
            &ldquo;Your experience matters. Learn how to present it.&rdquo;
          </p>
          <p className="text-xs sm:text-sm text-slate-300 mt-2">
            Pengalaman kepanitiaanmu berharga. Di Skilqu, kami bantu mengubahnya menjadi bahasa yang dimengerti HR &amp; mesin ATS.
          </p>
        </div>
      </div>
    </section>
  );
};
