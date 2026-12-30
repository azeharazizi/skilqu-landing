"use client";

import React, { useState, useEffect } from "react";
import { IntroScreen } from "@/components/intro/IntroScreen";
import { Navbar } from "@/components/layout/Navbar";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProblemSection } from "@/components/sections/ProblemSection";
import { SolutionSection } from "@/components/sections/SolutionSection";
import { TrustSection } from "@/components/sections/TrustSection";
import { FinalCTASection } from "@/components/sections/FinalCTASection";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  const [showIntro, setShowIntro] = useState(true);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const seen = sessionStorage.getItem("skilqu_intro_seen");
    if (seen === "true") {
      setShowIntro(false);
    }
  }, []);

  return (
    <>
      {/* Cinematic Intro Screen */}
      {isMounted && showIntro && (
        <IntroScreen onComplete={() => setShowIntro(false)} />
      )}

      {/* Main Website Content */}
      <div className="relative min-h-screen flex flex-col">
        <Navbar />

        <main className="flex-1">
          {/* Section 01: Hero (Above the Fold) */}
          <HeroSection />

          {/* Section 02: Problem & Agitation */}
          <ProblemSection />

          {/* Section 03: Solution & What You Get */}
          <SolutionSection />

          {/* Section 04: Trust, Preview & FAQ */}
          <TrustSection />

          {/* Section 05: Final CTA & Lead Capture */}
          <FinalCTASection />
        </main>

        <Footer />
      </div>
    </>
  );
}
