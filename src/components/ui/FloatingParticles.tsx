"use client";

import React from "react";
import { motion } from "framer-motion";

export const FloatingParticles: React.FC = () => {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      {Array.from({ length: 15 }).map((_, i) => {
        const size = Math.random() * 4 + 2; // size between 2px and 6px
        const startX = Math.random() * 100;
        const duration = Math.random() * 8 + 8; // duration between 8s and 16s
        const delay = Math.random() * 5;
        return (
          <motion.div
            key={i}
            className="absolute rounded-full bg-purple-500/10 dark:bg-purple-500/20"
            style={{
              width: size,
              height: size,
              left: `${startX}%`,
              bottom: "-5%",
            }}
            animate={{
              y: [0, -1100],
              x: [0, Math.random() * 80 - 40],
              opacity: [0, 0.6, 0],
            }}
            transition={{
              duration: duration,
              repeat: Infinity,
              delay: delay,
              ease: "linear",
            }}
          />
        );
      })}
    </div>
  );
};
