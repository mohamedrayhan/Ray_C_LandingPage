"use client";

import React from "react";
import { LucideIcon } from "lucide-react";
import { GlassCard } from "./GlassCard";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  illustration?: React.ReactNode;
}

export const FeatureCard: React.FC<FeatureCardProps> = ({
  icon: Icon,
  title,
  description,
  illustration,
}) => {
  return (
    <GlassCard className="p-6 sm:p-8 flex flex-col h-full justify-between">
      <div className="space-y-4">
        <div className="inline-flex p-3 bg-purple-500/10 border border-purple-500/20 text-purple-400 rounded-xl">
          <Icon className="w-6 h-6" />
        </div>
        <h3 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight">{title}</h3>
        <p className="text-sm sm:text-base text-muted leading-relaxed">{description}</p>
      </div>
      {illustration && (
        <div className="mt-6 pt-4 border-t border-border/40 overflow-hidden rounded-xl">
          {illustration}
        </div>
      )}
    </GlassCard>
  );
};
