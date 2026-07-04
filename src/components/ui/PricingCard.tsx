"use client";

import React from "react";
import { Check } from "lucide-react";
import { GlassCard } from "./GlassCard";
import { Button } from "./Button";

interface PricingCardProps {
  title: string;
  price: string;
  period?: string;
  description: string;
  features: string[];
  buttonText: string;
  isPopular?: boolean;
}

export const PricingCard: React.FC<PricingCardProps> = ({
  title,
  price,
  period = "/month",
  description,
  features,
  buttonText,
  isPopular = false,
}) => {
  return (
    <div className={`relative h-full flex flex-col ${isPopular ? "scale-105 z-10" : ""}`}>
      {/* Animated glowing border for the popular Pro card */}
      {isPopular && (
        <div className="absolute -inset-[1px] bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-600 rounded-[17px] blur-[2px] opacity-75 animate-pulse" />
      )}
      <GlassCard className="p-8 flex flex-col h-full justify-between relative bg-card">
        {isPopular && (
          <span className="absolute top-4 right-4 text-[9px] font-extrabold uppercase tracking-widest text-white bg-purple-600 border border-purple-500/10 px-2.5 py-1 rounded-full shadow-lg">
            Most Popular
          </span>
        )}
        
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-bold text-foreground">{title}</h3>
            <p className="text-xs text-muted mt-1">{description}</p>
          </div>

          <div className="flex items-baseline">
            <span className="text-4xl sm:text-5xl font-extrabold text-foreground tracking-tight">{price}</span>
            {price !== "Custom" && <span className="text-xs text-muted ml-1.5">{period}</span>}
          </div>

          <ul className="space-y-3.5 text-xs text-muted">
            {features.map((f, i) => (
              <li key={i} className="flex items-center gap-2">
                <Check className="w-4 h-4 text-purple-400 shrink-0" />
                <span>{f}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8">
          <Button
            variant={isPopular ? "primary" : "outline"}
            className="w-full"
          >
            {buttonText}
          </Button>
        </div>
      </GlassCard>
    </div>
  );
};
