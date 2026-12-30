"use client";

import React from "react";
import { LeadForm } from "@/components/ui/LeadForm";
import { Sparkles, ArrowDown } from "lucide-react";

export const FinalCTASection: React.FC = () => {
  return (
    <section
      id="register"
      className="py-16 sm:py-28 bg-navy text-white relative overflow-hidden scroll-mt-16"
    >
      {/* Decorative Radial Lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] radial-glow-navy pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-amber/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-amber text-xs font-heading font-semibold mb-3">
            <Sparkles className="w-3.5 h-3.5 text-amber" />
            <span>Final Step: Free Starter Kit</span>
          </div>

          <h2 className="text-2xl sm:text-4xl md:text-5xl font-heading font-black text-white tracking-tight leading-tight">
            Your Next Opportunity Starts With One Click.
          </h2>

          <p className="mt-2 text-xs sm:text-sm font-heading font-semibold text-emerald-400">
            Download Skilqu Free Starter Kit (Template CV ATS + Video 15 Menit)
          </p>

          <p className="mt-3 text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl mx-auto">
            Jangan tunggu sampai lowongan impian datang untuk mulai mempersiapkan CV. Ambil langkah pertamamu sekarang.
          </p>

          <div className="mt-6 flex items-center justify-center gap-2 text-xs text-slate-400 font-mono">
            <span>Isi formulir di bawah untuk akses langsung</span>
            <ArrowDown className="w-3.5 h-3.5 animate-bounce text-emerald" />
          </div>
        </div>

        {/* Lead Capture Form Component */}
        <div className="relative">
          <LeadForm />
        </div>
      </div>
    </section>
  );
};
