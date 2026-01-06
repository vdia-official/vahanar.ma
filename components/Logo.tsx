
import React from 'react';

export const Logo: React.FC<{ className?: string; color?: string }> = ({ className = "h-8", color = "#D4873B" }) => {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <svg viewBox="0 0 100 100" className="h-full w-auto fill-current" style={{ color }}>
        <path d="M20,10 L45,85 L55,85 L80,10 L65,10 L50,65 L35,10 Z" />
        <path d="M52,40 C65,25 90,20 95,45 C95,60 80,75 55,82 C65,70 70,55 52,40 Z" opacity="0.8" />
        <path d="M52,40 C60,32 75,30 80,45 C80,55 70,65 52,70" opacity="0.6" />
      </svg>
      <span className="font-bold text-2xl tracking-tighter" style={{ color: color === "#FFFFFF" ? "#FFFFFF" : "#0A1520" }}>
        VAHANAR
      </span>
    </div>
  );
};
