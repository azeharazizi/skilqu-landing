"use client";

import React, { useState, useEffect } from "react";
import { trackEvent } from "@/lib/analytics";
import { Button } from "@/components/ui/Button";
import { Menu, X, ArrowUpRight } from "lucide-react";

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (section: string) => {
    setMobileMenuOpen(false);
  };

  const handleCtaClick = () => {
    trackEvent("navbar_cta_click");
    setMobileMenuOpen(false);
    const formElement = document.getElementById("form-free-starter-kit");
    if (formElement) {
      formElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? "bg-warm-white/90 backdrop-blur-md shadow-sm border-b border-slate-200/80 py-3"
          : "bg-transparent py-4 sm:py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a
            href="#hero"
            onClick={() => handleNavClick("hero")}
            className="flex items-center gap-1 font-heading text-2xl font-black tracking-tight text-navy group"
          >
            <span>skilqu</span>
            <span className="w-2 h-2 rounded-full bg-emerald transition-transform group-hover:scale-125"></span>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-heading font-medium text-slate-muted">
            <a
              href="#hero"
              onClick={() => handleNavClick("hero")}
              className="hover:text-navy transition-colors"
            >
              Home
            </a>
            <a
              href="#problem"
              onClick={() => handleNavClick("problem")}
              className="hover:text-navy transition-colors"
            >
              Masalah CV
            </a>
            <a
              href="#solution"
              onClick={() => handleNavClick("solution")}
              className="hover:text-navy transition-colors"
            >
              What&apos;s Inside
            </a>
            <a
              href="#trust"
              onClick={() => handleNavClick("trust")}
              className="hover:text-navy transition-colors"
            >
              Preview CV
            </a>
            <a
              href="#pricing"
              onClick={() => handleNavClick("pricing")}
              className="hover:text-navy transition-colors"
            >
              Skilqu Pass
            </a>
            <a
              href="#faq"
              onClick={() => handleNavClick("faq")}
              className="hover:text-navy transition-colors"
            >
              FAQ
            </a>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Button
              variant="emerald"
              size="sm"
              onClick={handleCtaClick}
              className="text-xs font-bold shadow-sm"
            >
              <span>Get Free Kit</span>
              <ArrowUpRight className="w-3.5 h-3.5 ml-1" />
            </Button>
          </div>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-charcoal hover:text-navy rounded-xl focus:outline-none"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-xl border-b border-slate-200 px-5 py-6 shadow-xl animate-in slide-in-from-top-4 duration-200">
          <nav className="flex flex-col gap-4 text-base font-heading font-semibold text-charcoal">
            <a
              href="#hero"
              onClick={() => handleNavClick("hero")}
              className="py-1 text-slate-700 hover:text-emerald"
            >
              Home
            </a>
            <a
              href="#problem"
              onClick={() => handleNavClick("problem")}
              className="py-1 text-slate-700 hover:text-emerald"
            >
              Masalah CV Mahasiswa
            </a>
            <a
              href="#solution"
              onClick={() => handleNavClick("solution")}
              className="py-1 text-slate-700 hover:text-emerald"
            >
              What&apos;s Inside (Free Starter Kit)
            </a>
            <a
              href="#trust"
              onClick={() => handleNavClick("trust")}
              className="py-1 text-slate-700 hover:text-emerald"
            >
              Preview Template CV Word
            </a>
            <a
              href="#pricing"
              onClick={() => handleNavClick("pricing")}
              className="py-1 text-slate-700 hover:text-emerald"
            >
              Skilqu Pass (Rp49rb/bln)
            </a>
            <a
              href="#faq"
              onClick={() => handleNavClick("faq")}
              className="py-1 text-slate-700 hover:text-emerald"
            >
              FAQ
            </a>

            <div className="pt-2">
              <Button
                variant="emerald"
                size="md"
                fullWidth
                onClick={handleCtaClick}
              >
                Get Free Kit (Rp0)
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
