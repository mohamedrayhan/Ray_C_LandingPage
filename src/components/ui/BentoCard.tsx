"use client";

import React from "react";
import { GlassCard } from "./GlassCard";

interface BentoCardProps {
  title: string;
  description?: string;
  badge?: string;
  icon?: React.ReactNode;
  span?: string;
  children?: React.ReactNode;
}

export const BentoCard: React.FC<BentoCardProps> = ({
  title,
  description,
  badge,
  icon,
  span = "col-span-1",
  children,
}) => {
  return (
    <GlassCard className={`${span} p-6 sm:p-8 flex flex-col justify-between h-full`}>
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          {icon && <div className="text-purple-400">{icon}</div>}
          {badge && (
            <span className="text-[10px] font-bold uppercase tracking-wider text-purple-400 bg-purple-950/20 border border-purple-500/10 px-2 py-0.5 rounded-full">
              {badge}
            </span>
          )}
        </div>
        <div>
          <h4 className="text-lg sm:text-xl font-bold text-foreground tracking-tight">{title}</h4>
          {description && (
            <p className="text-xs sm:text-sm text-muted mt-1 leading-relaxed">{description}</p>
          )}
        </div>
      </div>
      {children && (
        <div className="mt-4 flex-1 flex items-center justify-center overflow-hidden rounded-xl">
          {children}
        </div>
      )}
    </GlassCard>
  );
};
