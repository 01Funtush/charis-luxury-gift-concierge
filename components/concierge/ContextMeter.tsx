"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles, CheckCircle2, Circle } from "lucide-react";
import { ContextScore } from "@/types/consultation";

interface ContextMeterProps {
  score: ContextScore;
}

export const ContextMeter: React.FC<ContextMeterProps> = ({ score }) => {
  const items = [
    { label: "Recipient", done: score.recipient },
    { label: "Relationship", done: score.relationship },
    { label: "Occasion", done: score.occasion },
    { label: "Budget Tier", done: score.budget },
    { label: "Personality & Aesthetic", done: score.personality },
    { label: "Emotional Impact", done: score.emotionalImpact },
  ];

  return (
    <div className="glass-panel p-4 border border-gold-500/20 space-y-3 font-sans text-xs">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-gold-400" />
          <span className="font-serif text-sm text-champagne-100 uppercase tracking-widest font-normal">
            Synthesis Meter
          </span>
        </div>
        <span className="text-gold-300 font-bold tracking-widest">
          {score.overallScore}% Context Gathered
        </span>
      </div>

      {/* Progress Bar */}
      <div className="h-1.5 w-full bg-wine-950 border border-wine-800 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${score.overallScore}%` }}
          transition={{ duration: 0.6 }}
          className="h-full bg-gold-gradient"
        />
      </div>

      {/* Dimension Chips */}
      <div className="flex flex-wrap gap-2 pt-1">
        {items.map((item, idx) => (
          <div
            key={idx}
            className={`flex items-center gap-1.5 px-2.5 py-1 text-[10px] uppercase tracking-wider border ${
              item.done
                ? "bg-gold-500/10 border-gold-400/50 text-gold-200 font-medium"
                : "bg-wine-950/60 border-wine-800 text-champagne-300/40"
            }`}
          >
            {item.done ? (
              <CheckCircle2 className="w-3 h-3 text-gold-400" />
            ) : (
              <Circle className="w-3 h-3 text-champagne-300/30" />
            )}
            <span>{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
