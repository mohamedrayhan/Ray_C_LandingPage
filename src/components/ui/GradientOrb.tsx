"use client";

import React from "react";
import { motion } from "framer-motion";

interface GradientOrbProps {
  className?: string;
  size?: string;
  color?: string;
}

export const GradientOrb: React.FC<GradientOrbProps> = ({
  className = "",
  size = "w-[30rem] h-[30rem]",
  color = "from-purple-500/20 to-indigo-500/20",
}) => {
  return (
    <motion.div
      animate={{
        scale: [1, 1.05, 0.95, 1],
        x: [0, 10, -10, 0],
        y: [0, -15, 15, 0],
      }}
      transition={{
        duration: 8,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className={`absolute rounded-full bg-gradient-to-tr filter blur-[80px] pointer-events-none z-0 ${size} ${color} ${className}`}
    />
  );
};
