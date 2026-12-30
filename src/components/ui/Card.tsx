"use client";

import React from "react";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "elevated" | "surface" | "navy";
  hoverable?: boolean;
  children: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({
  variant = "default",
  hoverable = true,
  children,
  className = "",
  ...props
}) => {
  const baseStyles = "rounded-2xl transition-all duration-300 relative overflow-hidden";

  const variantStyles = {
    default: "bg-white border border-slate-200/80 shadow-premium",
    elevated: "bg-white border border-slate-200 shadow-premium-lg",
    surface: "bg-warm-surface/70 border border-slate-200/60 shadow-sm",
    navy: "bg-navy-midnight border border-white/10 text-white shadow-xl",
  };

  const hoverStyles = hoverable
    ? "hover:-translate-y-1 hover:shadow-premium-hover hover:border-slate-300"
    : "";

  return (
    <div
      className={`${baseStyles} ${variantStyles[variant]} ${hoverStyles} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};
