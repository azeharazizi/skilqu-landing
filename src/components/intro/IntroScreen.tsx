"use client";

import React, { useEffect, useState } from "react";
import { Sparkles, ArrowRight } from "lucide-react";

interface IntroScreenProps {
  onComplete: () => void;
}

export const IntroScreen: React.FC<IntroScreenProps> = ({ onComplete }) => {
  const [stage, setStage] = useState<"enter" | "active" | "exit">("enter");
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Check if user has already seen intro in this session
    const seen = sessionStorage.getItem("skilqu_intro_seen");
    if (seen === "true") {
      onComplete();
      return;
    }

    // Check prefers-reduced-motion
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) {
      sessionStorage.setItem("skilqu_intro_seen", "true");
      onComplete();
      return;
    }

    setStage("active");

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setStage("exit");
          setTimeout(() => {
            sessionStorage.setItem("skilqu_intro_seen", "true");
            onComplete();
          }, 600);
          return 100;
        }
        return prev + 2;
      });
    }, 45); // ~2.5 - 3 seconds total

    return () => clearInterval(interval);
  }, [onComplete]);

  const handleSkip = () => {
    sessionStorage.setItem("skilqu_intro_seen", "true");
    setStage("exit");
    setTimeout(onComplete, 300);
  };

  const letters = ["s", "k", "i", "l", "q", "u"];

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-navy text-white transition-opacity duration-700 ${
        stage === "exit" ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {/* Skip Intro button */}
      <button
        onClick={handleSkip}
        className="absolute top-6 right-6 text-xs text-slate-400 hover:text-white px-3 py-1.5 rounded-full border border-slate-700/60 hover:border-slate-500 transition-all flex items-center gap-1.5"
      >
        <span>Lewati Intro</span>
        <ArrowRight className="w-3.5 h-3.5" />
      </button>

      {/* Radial soft glow */}
      <div className="absolute w-[500px] h-[500px] rounded-full bg-blue-600/15 blur-3xl pointer-events-none animate-pulse"></div>

      <div className="relative z-10 flex flex-col items-center text-center px-4">
        {/* Animated Brand Logo */}
        <div className="flex items-center text-5xl sm:text-7xl font-heading font-extrabold tracking-tight mb-4 select-none">
          {letters.map((char, index) => (
            <span
              key={index}
              style={{
                animationDelay: `${index * 120}ms`,
              }}
              className="inline-block transition-transform duration-500 hover:scale-110 text-white"
            >
              {char}
            </span>
          ))}
          <span className="w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-emerald ml-1 inline-block animate-ping"></span>
        </div>

        {/* Animated sweep line */}
        <div className="w-48 sm:w-64 h-[2px] bg-slate-800 rounded-full overflow-hidden mb-6 relative">
          <div
            className="h-full bg-gradient-to-r from-transparent via-emerald to-amber transition-all duration-100 ease-out"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        {/* Tagline */}
        <p className="font-heading text-sm sm:text-lg text-slate-300 font-medium tracking-wide max-w-md animate-in fade-in slide-in-from-bottom-2 duration-700">
          &ldquo;Your potential deserves a better start.&rdquo;
        </p>

        {/* Minimal progress indicator */}
        <div className="mt-8 flex items-center gap-2 text-xs text-slate-500 font-mono">
          <span>Memuat ekosistem karier</span>
          <span>{progress}%</span>
        </div>
      </div>
    </div>
  );
};
