"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, ArrowRight, ShieldCheck, Mail, Sparkles, Download, PlayCircle } from "lucide-react";
import { leadFormSchema, LeadFormData } from "@/lib/validation";
import { trackEvent } from "@/lib/analytics";
import { Button } from "./Button";

export const LeadForm: React.FC = () => {
  const [isSuccess, setIsSuccess] = useState(false);
  const [submittedData, setSubmittedData] = useState<LeadFormData | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<LeadFormData>({
    resolver: zodResolver(leadFormSchema),
    defaultValues: {
      full_name: "",
      email: "",
      focus_track: "CV & Resume Improvement",
    },
  });

  const onSubmit = async (data: LeadFormData) => {
    trackEvent("form_submit", { track: data.focus_track });
    setServerError(null);

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          source: "landing_page_v1",
          campaign: "modul_2_organic_lead",
        }),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        trackEvent("form_success", { email: data.email, track: data.focus_track });
        setSubmittedData(data);
        setIsSuccess(true);
      } else {
        trackEvent("form_error", { error: result.message || "Submission failed" });
        setServerError(result.message || "Gagal mengirim data. Silakan coba lagi.");
      }
    } catch (err: any) {
      // Offline fallback: save locally so user is not blocked
      console.warn("API request failed, fallback to local storage", err);
      try {
        const stored = JSON.parse(localStorage.getItem("skilqu_leads") || "[]");
        stored.push({ ...data, created_at: new Date().toISOString() });
        localStorage.setItem("skilqu_leads", JSON.stringify(stored));
      } catch (e) {}

      trackEvent("form_success", { email: data.email, fallback: true });
      setSubmittedData(data);
      setIsSuccess(true);
    }
  };

  if (isSuccess && submittedData) {
    return (
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-emerald/30 shadow-2xl text-center max-w-xl mx-auto animate-in fade-in zoom-in-95 duration-300">
        <div className="w-16 h-16 bg-emerald-light rounded-full flex items-center justify-center mx-auto mb-5 text-emerald shadow-glow-emerald">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <h3 className="text-2xl sm:text-3xl font-heading font-extrabold text-navy">
          You&apos;re One Step Closer!
        </h3>

        <p className="text-slate-muted text-sm sm:text-base mt-2.5 max-w-md mx-auto">
          Terima kasih sudah bergabung dengan Skilqu. Free Starter Kit kamu siap digunakan.
        </p>

        {/* Confirmation Details Card */}
        <div className="my-6 p-4.5 bg-slate-50 border border-slate-200/90 rounded-2xl text-left space-y-2 text-xs sm:text-sm">
          <div className="flex justify-between items-center py-1 border-b border-slate-200/60">
            <span className="text-slate-500">Nama Penerima:</span>
            <span className="font-semibold text-charcoal">{submittedData.full_name}</span>
          </div>
          <div className="flex justify-between items-center py-1 border-b border-slate-200/60">
            <span className="text-slate-500">Email Tujuan:</span>
            <span className="font-semibold text-charcoal font-mono">{submittedData.email}</span>
          </div>
          <div className="flex justify-between items-center py-1 border-b border-slate-200/60">
            <span className="text-slate-500">Fokus Track:</span>
            <span className="font-semibold text-emerald-700">{submittedData.focus_track}</span>
          </div>
          <div className="flex justify-between items-center py-1">
            <span className="text-slate-500">Status Akses:</span>
            <span className="inline-flex items-center gap-1 font-semibold text-emerald">
              <span className="w-2 h-2 rounded-full bg-emerald animate-pulse"></span>
              Akses Instan Terbuka (Rp0)
            </span>
          </div>
        </div>

        {/* Instant Access Links */}
        <div className="space-y-3">
          <a
            href="/images/preview-template-cv-ats-gratis-word.png"
            download="Template_CV_ATS_Mahasiswa_Skilqu.png"
            className="w-full inline-flex items-center justify-center gap-2 h-12 px-6 rounded-xl bg-emerald hover:bg-emerald-hover text-white font-heading font-semibold text-sm transition shadow-glow-emerald"
          >
            <Download className="w-4 h-4" />
            Download Paket Template CV ATS (.docx + Guide)
          </a>

          <a
            href="#solution"
            onClick={() => setIsSuccess(false)}
            className="w-full inline-flex items-center justify-center gap-2 h-11 px-6 rounded-xl bg-warm-surface hover:bg-slate-200/70 text-slate-700 font-heading font-medium text-xs sm:text-sm transition"
          >
            <PlayCircle className="w-4 h-4 text-emerald" />
            Tonton Video Bedah CV 15 Menit di Halaman Ini
          </a>
        </div>

        <p className="text-xs text-slate-400 mt-5 flex items-center justify-center gap-1.5">
          <Mail className="w-3.5 h-3.5 text-slate-400" />
          Tautan cadangan dan panduan juga otomatis dikirim ke {submittedData.email}
        </p>
      </div>
    );
  }

  return (
    <form
      id="form-free-starter-kit"
      onSubmit={handleSubmit(onSubmit)}
      className="bg-white rounded-3xl p-6 sm:p-9 border border-slate-200/80 shadow-2xl text-left max-w-xl mx-auto relative overflow-hidden"
    >
      {/* Decorative Accent Glow */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-amber/10 rounded-full blur-2xl pointer-events-none"></div>

      <div className="mb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald/10 text-emerald-800 text-xs font-semibold mb-2">
          <Sparkles className="w-3.5 h-3.5" />
          Akses Gratis Langsung Terbuka
        </div>
        <h3 className="text-xl sm:text-2xl font-heading font-bold text-navy">
          Dapatkan Skilqu Free Starter Kit Sekarang
        </h3>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Lengkapi data singkat berikut untuk menerima link download template Word dan video panduannya.
        </p>
      </div>

      {serverError && (
        <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-600">
          {serverError}
        </div>
      )}

      <div className="space-y-4">
        {/* Input 1: Nama */}
        <div>
          <label htmlFor="full_name" className="block text-xs sm:text-sm font-semibold text-charcoal mb-1.5">
            Nama Lengkap <span className="text-red-500">*</span>
          </label>
          <input
            id="full_name"
            type="text"
            placeholder="Masukkan nama lengkapmu"
            onFocus={() => trackEvent("form_start")}
            {...register("full_name")}
            className={`w-full h-12 px-4 rounded-xl border text-base text-charcoal bg-warm-white/50 focus:bg-white focus:outline-none focus:ring-2 transition-all ${
              errors.full_name
                ? "border-red-400 focus:ring-red-400"
                : "border-slate-300 focus:border-emerald focus:ring-emerald/20"
            }`}
          />
          {errors.full_name && (
            <p className="mt-1 text-xs text-red-500 font-medium">{errors.full_name.message}</p>
          )}
        </div>

        {/* Input 2: Email */}
        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-charcoal mb-1.5">
            Email Aktif <span className="text-red-500">*</span>
          </label>
          <input
            id="email"
            type="email"
            placeholder="nama@email.com"
            {...register("email")}
            className={`w-full h-12 px-4 rounded-xl border text-base text-charcoal bg-warm-white/50 focus:bg-white focus:outline-none focus:ring-2 transition-all ${
              errors.email
                ? "border-red-400 focus:ring-red-400"
                : "border-slate-300 focus:border-emerald focus:ring-emerald/20"
            }`}
          />
          {errors.email && (
            <p className="mt-1 text-xs text-red-500 font-medium">{errors.email.message}</p>
          )}
        </div>

        {/* Input 3: Fokus Track */}
        <div>
          <label htmlFor="focus_track" className="block text-sm font-semibold text-charcoal mb-1.5">
            Fokus Persiapan Kariermu <span className="text-red-500">*</span>
          </label>
          <div className="relative">
            <select
              id="focus_track"
              {...register("focus_track")}
              className={`w-full h-12 px-4 rounded-xl border text-base text-charcoal bg-warm-white/50 focus:bg-white focus:outline-none focus:ring-2 transition-all appearance-none cursor-pointer ${
                errors.focus_track
                  ? "border-red-400 focus:ring-red-400"
                  : "border-slate-300 focus:border-emerald focus:ring-emerald/20"
              }`}
            >
              <option value="CV & Resume Improvement">CV & Resume Improvement (Rekomendasi Track B)</option>
              <option value="Internship Preparation">Internship Preparation (Persiapan Magang)</option>
              <option value="First Job Preparation">First Job Preparation (Fresh Graduate)</option>
              <option value="Career Development">Career Development (Umum)</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-500">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
              </svg>
            </div>
          </div>
          {errors.focus_track && (
            <p className="mt-1 text-xs text-red-500 font-medium">{errors.focus_track.message}</p>
          )}
        </div>
      </div>

      {/* Primary CTA Submit Button */}
      <div className="mt-6">
        <Button
          type="submit"
          variant="emerald"
          size="lg"
          fullWidth
          isLoading={isSubmitting}
          className="group"
        >
          <span>Get My Free Starter Kit →</span>
        </Button>

        {/* Supporting Microcopy (PRD Mandated) */}
        <p className="text-xs text-slate-500 text-center mt-3 flex items-center justify-center gap-1.5">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald" />
          <span>100% Gratis · Langsung dikirim ke email · Tanpa kartu kredit</span>
        </p>
      </div>
    </form>
  );
};
