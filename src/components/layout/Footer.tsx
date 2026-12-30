"use client";

import React from "react";
import { ArrowUp, Mail, Shield, CheckCircle2 } from "lucide-react";

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-navy-deep text-slate-400 text-sm border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12 pb-12 border-b border-slate-800">
          {/* Col 1: Brand */}
          <div className="md:col-span-1 space-y-4">
            <div className="flex items-center gap-1 font-heading text-2xl font-black tracking-tight text-white">
              <span>skilqu</span>
              <span className="w-2 h-2 rounded-full bg-emerald"></span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Jembatan persiapan karier paling praktis dan terjangkau untuk mahasiswa Indonesia menuju pekerjaan pertama.
            </p>
            <div className="pt-2 text-xs text-slate-500 font-mono">
              Designed for Mobile-First · ITS Digital Marketing 2026
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h4 className="font-heading font-semibold text-white text-sm mb-3 tracking-wider uppercase">
              Program Belajar
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <a href="#hero" className="hover:text-emerald transition">
                  Free Starter Kit (Rp0)
                </a>
              </li>
              <li>
                <a href="#solution" className="hover:text-emerald transition">
                  Template CV ATS Microsoft Word
                </a>
              </li>
              <li>
                <a href="#solution" className="hover:text-emerald transition">
                  Video Bedah CV 15 Menit
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-emerald transition">
                  Skilqu Pass (Rp49.000/bln)
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Resources & Compliance */}
          <div>
            <h4 className="font-heading font-semibold text-white text-sm mb-3 tracking-wider uppercase">
              Tentang Skilqu
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              <li>
                <a href="#faq" className="hover:text-emerald transition">
                  Pertanyaan Sering Ditanyakan (FAQ)
                </a>
              </li>
              <li>
                <a href="#problem" className="hover:text-emerald transition">
                  Mengapa Sistem ATS Menolak CV
                </a>
              </li>
              <li>
                <span className="hover:text-white transition cursor-pointer">
                  Kebijakan Privasi (Privacy Policy)
                </span>
              </li>
              <li>
                <span className="hover:text-white transition cursor-pointer">
                  Syarat & Ketentuan (Terms)
                </span>
              </li>
            </ul>
          </div>

          {/* Col 4: Trust & Contact */}
          <div className="space-y-3">
            <h4 className="font-heading font-semibold text-white text-sm mb-3 tracking-wider uppercase">
              Kontak Tim Growth
            </h4>
            <p className="text-xs text-slate-400">
              Punya pertanyaan seputar materi atau ingin berkolaborasi?
            </p>
            <div className="flex items-center gap-2 text-xs text-slate-300 font-mono">
              <Mail className="w-4 h-4 text-emerald" />
              <span>tim-kelompok6@skilqu.id</span>
            </div>
            <div className="pt-2 flex items-center gap-1.5 text-xs text-slate-400">
              <Shield className="w-3.5 h-3.5 text-amber" />
              <span>Data pribadi dilindungi & tidak diperjualbelikan.</span>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 Skilqu Technologies. Hak cipta dilindungi undang-undang.</p>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-slate-400 hover:text-white transition py-1 px-3 rounded-lg bg-slate-900 border border-slate-800"
          >
            <span>Kembali ke Atas</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
