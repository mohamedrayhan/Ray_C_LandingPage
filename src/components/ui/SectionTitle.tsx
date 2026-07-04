"use client";

import React from "react";
import { motion } from "framer-motion";

interface SectionTitleProps {
  badge?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
}

export const SectionTitle: React.FC<SectionTitleProps> = ({
  badge,
  title,
  subtitle,
  align = "center",
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`max-w-3xl mb-12 sm:mb-16 space-y-4 ${
        align === "center" ? "mx-auto text-center" : "text-left"
      }`}
    >
      {badge && (
        <span className="inline-block px-3 py-1 text-xs font-bold uppercase tracking-wider text-purple-400 bg-purple-950/20 border border-purple-500/10 rounded-full">
          {badge}
        </span>
      )}
      <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-foreground leading-[1.1]">
        {title}
      </h2>
      {subtitle && (
        <p className="text-base sm:text-xl text-muted leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};
