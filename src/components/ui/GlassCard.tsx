"use client";

import React from "react";
import { motion } from "framer-motion";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  hoverGlow?: boolean;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className = "",
  onClick,
  hoverGlow = true,
}) => {
  return (
    <motion.div
      whileHover={onClick || hoverGlow ? { y: -6, scale: 1.01 } : {}}
      transition={{ duration: 0.3, ease: "easeOut" }}
      onClick={onClick}
      className={`relative rounded-2xl bg-[#ffffff]/60 dark:bg-[#16171d]/60 backdrop-blur-xl border border-border overflow-hidden shadow-sm dark:shadow-2xl/40 ${
        onClick ? "cursor-pointer" : ""
      } ${className}`}
    >
      {/* Background glow overlay on hover */}
      {hoverGlow && (
        <div className="absolute inset-0 opacity-0 hover:opacity-10 dark:hover:opacity-20 bg-gradient-to-tr from-purple-500/10 to-indigo-500/10 transition-opacity duration-300 pointer-events-none" />
      )}
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
};
