"use client";

import React from "react";
import { Loader2 } from "lucide-react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "emerald" | "amber" | "navy" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
  fullWidth?: boolean;
  children: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = "emerald",
      size = "md",
      isLoading = false,
      fullWidth = false,
      children,
      className = "",
      disabled,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      "inline-flex items-center justify-center font-heading font-semibold transition-all duration-200 active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed select-none rounded-xl";

    const variantStyles = {
      emerald:
        "bg-emerald hover:bg-emerald-hover text-white shadow-glow-emerald hover:shadow-lg focus:ring-emerald",
      amber:
        "bg-amber hover:bg-amber-hover text-navy font-bold shadow-glow-amber hover:shadow-lg focus:ring-amber",
      navy: "bg-navy hover:bg-navy-midnight text-white shadow-md focus:ring-navy",
      outline:
        "border border-slate-300 hover:border-navy text-charcoal hover:bg-warm-surface focus:ring-navy",
      ghost: "text-slate-muted hover:text-charcoal hover:bg-slate-100/60 focus:ring-slate-300",
    };

    const sizeStyles = {
      sm: "h-9 px-3.5 text-xs tracking-wide",
      md: "h-12 px-6 text-sm md:text-base",
      lg: "h-14 px-8 text-base md:text-lg tracking-tight",
    };

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={`
          ${baseStyles}
          ${variantStyles[variant]}
          ${sizeStyles[size]}
          ${fullWidth ? "w-full" : ""}
          ${className}
        `}
        {...props}
      >
        {isLoading ? (
          <>
            <Loader2 className="w-5 h-5 mr-2 animate-spin" />
            <span>Memproses...</span>
          </>
        ) : (
          children
        )}
      </button>
    );
  }
);

Button.displayName = "Button";
