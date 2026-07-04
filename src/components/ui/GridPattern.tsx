import React from "react";

export const GridPattern: React.FC = () => {
  return (
    <div className="absolute inset-0 w-full h-full opacity-[0.03] dark:opacity-[0.05] pointer-events-none z-0">
      <svg width="100%" height="100%">
        <defs>
          <pattern
            id="grid"
            width="40"
            height="40"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 40 0 L 0 0 0 40"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>
    </div>
  );
};
