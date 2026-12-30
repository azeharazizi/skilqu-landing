"use client";

import React from "react";

export interface TabItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
}

interface TabsProps {
  tabs: TabItem[];
  activeTab: string;
  onChange: (id: string) => void;
  className?: string;
}

export const Tabs: React.FC<TabsProps> = ({
  tabs,
  activeTab,
  onChange,
  className = "",
}) => {
  return (
    <div
      className={`inline-flex p-1.5 rounded-2xl bg-slate-100/90 border border-slate-200/60 max-w-full overflow-x-auto no-scrollbar ${className}`}
      role="tablist"
    >
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(tab.id)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-heading font-medium transition-all duration-200 whitespace-nowrap select-none ${
              isActive
                ? "bg-white text-navy font-semibold shadow-sm border border-slate-200/60"
                : "text-slate-muted hover:text-charcoal hover:bg-white/50"
            }`}
          >
            {tab.icon && (
              <span className={isActive ? "text-emerald" : "text-slate-400"}>
                {tab.icon}
              </span>
            )}
            {tab.label}
          </button>
        );
      })}
    </div>
  );
};
