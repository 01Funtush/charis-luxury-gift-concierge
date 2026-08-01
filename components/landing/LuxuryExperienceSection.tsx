"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Crown, Sparkles, ArrowRight } from "lucide-react";
import { GoldButton } from "../ui/GoldButton";

export const LuxuryExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="py-28 bg-radial-wine relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Editorial Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="lg:col-span-6 relative"
        >
          <div className="relative border border-gold-400/40 p-3 bg-wine-950/80 shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1200&auto=format&fit=crop"
              alt="Rolex Day-Date Everose Gold"
              className="w-full h-[450px] object-cover filter brightness-90"
            />
            <div className="absolute bottom-6 left-6 right-6 glass-panel p-6 border-l-2 border-gold-400">
              <span className="text-[10px] uppercase tracking-widest text-gold-400 font-sans block">
                Featured Masterpiece
              </span>
              <h4 className="font-serif text-xl text-champagne-50 font-normal">
                Rolex Day-Date 40 Olive Green Dial
              </h4>
              <p className="text-xs text-gold-300 font-sans mt-1">
                $41,500 USD • 18 ct Everose Gold
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right Content */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="lg:col-span-6 space-y-8"
        >
          <div className="space-y-4">
            <span className="text-xs uppercase tracking-[0.3em] text-gold-400 font-sans block flex items-center gap-2">
              <Crown className="w-4 h-4 text-gold-400" />
              Sovereign Distinction
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-champagne-50 font-light leading-tight">
              An Unboxing Experience <br />
              <span className="italic text-gold-300">That Captivates The Senses</span>
            </h2>
          </div>

          <p className="text-champagne-200/80 text-sm md:text-base font-light leading-relaxed">
            Every creation curated through CHARIS is delivered in its original hand-finished presentation box, accompanied by a calligraphic parchment card encased in hand-stamped sealing wax.
          </p>

          <ul className="space-y-4 text-xs font-sans text-champagne-100">
            <li className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-gold-400" />
              <span>Hand-stamped burgundy wax seals with custom initials</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-gold-400" />
              <span>Complimentary insured armored courier with scheduled arrival</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-gold-400" />
              <span>Official museum-grade certificate of origin & authenticity</span>
            </li>
          </ul>

          <div className="pt-4">
            <Link href="/concierge">
              <GoldButton size="lg" icon={<ArrowRight className="w-4 h-4" />}>
                Experience CHARIS
              </GoldButton>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
