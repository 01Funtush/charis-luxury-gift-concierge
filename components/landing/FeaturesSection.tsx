"use client";

import React from "react";
import { motion } from "framer-motion";
import { Cpu, ShieldCheck, HeartHandshake, Sparkles, Box, RefreshCw } from "lucide-react";

export const FeaturesSection: React.FC = () => {
  const features = [
    {
      icon: <Cpu className="w-5 h-5 text-gold-400" />,
      title: "Open-Source AI Architecture",
      desc: "Powered by Ollama integration supporting local models (Qwen2.5, Mistral, Gemma, Phi, DeepSeek) ensuring complete privacy and fast local inference.",
    },
    {
      icon: <HeartHandshake className="w-5 h-5 text-gold-400" />,
      title: "Emotional Intelligence Scoring",
      desc: "Analyzes underlying emotional intent, love language, closeness tier, and milestone magnitude instead of superficial keywords.",
    },
    {
      icon: <Box className="w-5 h-5 text-gold-400" />,
      title: "Haute Packaging & Delivery",
      desc: "Every item comes wrapped in brand original silk ribbons, hand-lacquered cases, and is delivered via armored courier.",
    },
    {
      icon: <Sparkles className="w-5 h-5 text-gold-400" />,
      title: "Bespoke Card Studio",
      desc: "Craft and polish handwritten calligraphic gift cards with tone customization (Elegant, Romantic, Formal, Luxury).",
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-gold-400" />,
      title: "Verified Brand Provenance",
      desc: "Direct access to authenticated stock from Rolex, Hermès, Cartier, Patek Philippe, Baccarat, and Creed.",
    },
    {
      icon: <RefreshCw className="w-5 h-5 text-gold-400" />,
      title: "Dynamic Consultation Memory",
      desc: "Persists your previous consultations and saved favorites in your private member dashboard.",
    },
  ];

  return (
    <section className="py-28 bg-wine-950 border-t border-gold-500/10">
      <div className="max-w-7xl mx-auto px-6 space-y-16">
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <span className="text-xs uppercase tracking-[0.3em] text-gold-400 font-sans block">
            Engineered For Excellence
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-champagne-50 font-light">
            Privé Concierge Features
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
              className="p-6 bg-wine-900/40 border border-gold-500/20 glass-card-hover space-y-4"
            >
              <div className="w-10 h-10 rounded-full bg-wine-800 border border-gold-400/30 flex items-center justify-center">
                {feat.icon}
              </div>
              <h3 className="font-serif text-lg text-champagne-100 font-normal">
                {feat.title}
              </h3>
              <p className="text-xs text-champagne-200/70 leading-relaxed font-sans font-light">
                {feat.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
