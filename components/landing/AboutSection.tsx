"use client";

import React from "react";
import { motion } from "framer-motion";
import { Gem, Compass, ShieldCheck, Heart } from "lucide-react";

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-28 bg-wine-950 border-t border-b border-gold-500/10 relative">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        {/* Editorial Text Column */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="lg:col-span-7 space-y-6"
        >
          <span className="text-xs uppercase tracking-[0.3em] text-gold-400 font-sans block">
            The Philosophy of CHARIS
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-champagne-50 font-light leading-tight">
            Luxury Gifting is Not Browsing Products. <br />
            It is <span className="italic text-gold-300">Understanding Emotion.</span>
          </h2>
          <p className="text-champagne-200/80 font-light leading-relaxed text-sm md:text-base space-y-4">
            Traditional e-commerce overwhelms you with endless grids of items, detached from the intimacy of your relationship. CHARIS flips this paradigm completely. 
          </p>
          <p className="text-champagne-200/70 font-light leading-relaxed text-sm">
            Modeled after the world’s most discreet private advisors at Hermès, Rolex, and Cartier, CHARIS engages in a thoughtful dialogue. We measure not just budget and item category, but emotional resonance, heritage, personal love language, and legacy.
          </p>

          <div className="grid grid-cols-2 gap-6 pt-6 border-t border-wine-800">
            <div className="space-y-2">
              <span className="font-serif text-3xl text-gold-300 font-light block">40+</span>
              <span className="text-xs uppercase tracking-widest text-champagne-200/70 block">
                Curated Luxury Houses
              </span>
            </div>
            <div className="space-y-2">
              <span className="font-serif text-3xl text-gold-300 font-light block">100%</span>
              <span className="text-xs uppercase tracking-widest text-champagne-200/70 block">
                Conversational Intelligence
              </span>
            </div>
          </div>
        </motion.div>

        {/* Visual Showcase Card */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="lg:col-span-5 relative"
        >
          <div className="glass-panel p-8 rounded-none border border-gold-400/20 shadow-2xl relative space-y-6">
            <div className="w-12 h-12 rounded-full bg-gold-500/10 border border-gold-400/30 flex items-center justify-center">
              <Gem className="w-6 h-6 text-gold-400" />
            </div>
            <blockquote className="font-serif text-lg text-champagne-100 italic leading-relaxed">
              "A true luxury gift is never measured by price alone, but by how deeply it communicates that the recipient is known, revered, and loved."
            </blockquote>
            <div className="border-t border-wine-800 pt-4 flex items-center justify-between text-xs text-gold-300">
              <span className="uppercase tracking-widest font-sans">The CHARIS Atelier Creed</span>
              <span className="font-serif italic text-champagne-300/60">Paris • Geneva • New York</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
