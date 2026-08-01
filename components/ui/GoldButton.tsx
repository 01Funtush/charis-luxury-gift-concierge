"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface GoldButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onDrag" | "onDragStart" | "onDragEnd" | "onAnimationStart"> {
  variant?: "solid" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
  icon?: React.ReactNode;
}

export const GoldButton: React.FC<GoldButtonProps> = ({
  variant = "solid",
  size = "md",
  children,
  icon,
  className,
  ...props
}) => {
  const sizeClasses = {
    sm: "px-4 py-2 text-xs tracking-widest uppercase",
    md: "px-6 py-3 text-sm tracking-widest uppercase font-medium",
    lg: "px-8 py-4 text-base tracking-widest uppercase font-semibold",
  };

  const variantClasses = {
    solid:
      "bg-gold-gradient text-wine-950 shadow-gold-sm hover:shadow-gold-glow hover:brightness-110 font-bold border border-gold-400/40",
    outline:
      "bg-wine-900/40 border border-gold-500/50 text-gold-300 hover:bg-gold-500/10 hover:border-gold-400 hover:text-gold-200",
    ghost:
      "bg-transparent text-gold-300 hover:text-gold-100 hover:bg-wine-800/40 border border-transparent",
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        "relative inline-flex items-center justify-center rounded-none font-serif transition-all duration-300 cursor-pointer disabled:opacity-50 disabled:pointer-events-none group overflow-hidden",
        sizeClasses[size],
        variantClasses[variant],
        className
      )}
      {...props}
    >
      <span className="relative z-10 flex items-center gap-2">
        {children}
        {icon && <span className="transition-transform duration-300 group-hover:translate-x-1">{icon}</span>}
      </span>
      {variant === "solid" && (
        <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
      )}
    </motion.button>
  );
};
