"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, Crown, Shield, ArrowRight, Star } from "lucide-react";
import { GoldButton } from "../ui/GoldButton";

export const HeroSection: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-28 pb-20 overflow-hidden bg-radial-wine">
      {/* Background Decorative Gold Orbs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-gold-glow pointer-events-none rounded-full blur-3xl opacity-60" />
      <div className="absolute top-1/3 left-10 w-72 h-72 bg-wine-600/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        {/* Hero Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-7 space-y-8 text-left"
        >
          {/* Luxury Badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-wine-900/80 border border-gold-400/40 text-gold-300 text-xs tracking-[0.25em] uppercase font-sans shadow-gold-sm">
            <Crown className="w-3.5 h-3.5 text-gold-400" />
            <span>The World's Premier AI Gift Concierge</span>
          </div>

          {/* Main Editorial Headline */}
          <h1 className="font-serif text-5xl md:text-7xl font-extralight text-champagne-50 leading-[1.1] tracking-tight">
            Curating Meaningful <br />
            <span className="font-normal italic gold-gradient-text">
              Luxury Gifts
            </span>{" "}
            Through AI
          </h1>

          {/* Subtitle */}
          <p className="text-base md:text-lg text-champagne-200/80 font-light leading-relaxed max-w-xl">
            Skip the endless product catalogs. Experience an intimate conversational consultation with CHARIS — your private concierge that synthesizes relationship, occasion, and emotional intent into exquisite bespoke recommendations.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
            <Link href="/concierge">
              <GoldButton size="lg" className="w-full sm:w-auto" icon={<ArrowRight className="w-4 h-4" />}>
                Start Your Concierge
              </GoldButton>
            </Link>

            <Link href="/#how-it-works">
              <button className="w-full sm:w-auto px-8 py-4 text-xs tracking-[0.2em] uppercase font-sans text-champagne-200 hover:text-gold-300 border border-gold-500/30 hover:border-gold-400/60 bg-wine-900/40 transition-colors">
                Discover The Process
              </button>
            </Link>
          </div>

          {/* Trust Indicators */}
          <div className="pt-6 border-t border-wine-800/60 flex items-center gap-8 text-xs text-champagne-300/70 font-sans">
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4 text-gold-400 fill-gold-400" />
              <span>Rolex, Hermès & Cartier Catalog</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-gold-400" />
              <span>Privé White-Glove Guarantee</span>
            </div>
          </div>
        </motion.div>

        {/* Hero Right Graphic / Interactive Preview Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="lg:col-span-5 relative"
        >
          <div className="relative mx-auto max-w-md glass-panel p-8 rounded-none border border-gold-400/30 shadow-2xl space-y-6 animate-float">
            {/* Header Badge */}
            <div className="flex items-center justify-between border-b border-gold-500/20 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gold-500/20 border border-gold-400/40 flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-gold-300" />
                </div>
                <div>
                  <span className="font-serif text-base text-champagne-100 block">CHARIS Concierge</span>
                  <span className="text-[10px] text-gold-400 uppercase tracking-widest block">Live Consultation</span>
                </div>
              </div>
              <span className="px-2 py-0.5 text-[9px] bg-wine-800 text-gold-300 border border-gold-500/30 uppercase tracking-widest">
                Active Context: 95%
              </span>
            </div>

            {/* Simulated Chat Dialogue */}
            <div className="space-y-4 text-xs font-sans">
              <div className="bg-wine-900/60 p-4 border-l-2 border-gold-400 text-champagne-100 space-y-1">
                <span className="text-[9px] text-gold-400 uppercase tracking-widest block">CHARIS AI</span>
                <p className="font-serif text-sm text-champagne-50 italic">
                  "For your spouse's 10th anniversary, considering her preference for understated quiet luxury, I recommend the Hermès Birkin in Togo Gold."
                </p>
              </div>

              {/* Sample Product Recommendation Card */}
              <div className="bg-wine-950/80 p-3 border border-gold-500/30 flex items-center gap-4">
                <img
                  src="https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=300&auto=format&fit=crop"
                  alt="Hermès Birkin"
                  className="w-16 h-16 object-cover border border-gold-400/40"
                />
                <div>
                  <span className="text-[10px] text-gold-400 tracking-widest uppercase block">Hermès Paris</span>
                  <span className="font-serif text-sm text-champagne-50 block font-medium">Birkin 35 Togo Gold</span>
                  <span className="text-xs text-gold-300 font-sans block">$24,800 USD</span>
                </div>
              </div>
            </div>

            {/* Bottom Interactive Tag */}
            <div className="pt-2 flex items-center justify-between text-[10px] uppercase tracking-widest text-champagne-300/60 border-t border-wine-800">
              <span>Open-Source LLM Architecture</span>
              <span className="text-gold-300 font-bold">Ollama / Qwen2.5</span>
            </div>
          </div>

          {/* Glowing Backlight */}
          <div className="absolute -inset-2 bg-gold-500/10 rounded-full blur-2xl -z-10" />
        </motion.div>
      </div>
    </section>
  );
};
