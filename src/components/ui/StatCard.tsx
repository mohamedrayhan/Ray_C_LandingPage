"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { GlassCard } from "./GlassCard";

interface StatCardProps {
  value: number;
  suffix?: string;
  label: string;
  sublabel?: string;
}

export const StatCard: React.FC<StatCardProps> = ({
  value,
  suffix = "",
  label,
  sublabel,
}) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const end = value;
    const duration = 2000; // 2 seconds
    const incrementTime = Math.max(Math.floor(duration / end), 15);
    
    const timer = setInterval(() => {
      start += Math.ceil(end / 100); // Step sizes
      if (start >= end) {
        clearInterval(timer);
        setCount(end);
      } else {
        setCount(start);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [isInView, value]);

  return (
    <div ref={ref}>
      <GlassCard className="p-6 sm:p-8 text-center flex flex-col justify-center h-full">
        <span className="text-4xl sm:text-5xl font-extrabold text-purple-400 tracking-tight">
          {count.toLocaleString()}{suffix}
        </span>
        <h4 className="text-base sm:text-lg font-bold text-foreground mt-2">{label}</h4>
        {sublabel && <p className="text-xs sm:text-sm text-muted mt-1">{sublabel}</p>}
      </GlassCard>
    </div>
  );
};
