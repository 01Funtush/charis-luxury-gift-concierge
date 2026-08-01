"use client";

import React from "react";
import Link from "next/link";
import { Crown, ArrowUpRight, ShieldCheck, Gem, Award } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-wine-950 border-t border-gold-500/20 text-champagne-200/70 pt-20 pb-12 relative overflow-hidden">
      {/* Background Gold Ambient Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10 mb-16">
        {/* Brand Statement */}
        <div className="md:col-span-2 space-y-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-wine-900 border border-gold-400/40 flex items-center justify-center">
              <Crown className="w-5 h-5 text-gold-400" />
            </div>
            <div>
              <span className="font-serif text-3xl tracking-[0.25em] font-light text-champagne-50">
                CHARIS
              </span>
              <span className="block text-[10px] tracking-[0.35em] text-gold-400 uppercase font-sans -mt-1">
                Luxury AI Gift Concierge
              </span>
            </div>
          </div>
          <p className="text-sm font-light leading-relaxed text-champagne-200/80 max-w-md">
            CHARIS redefines luxury gifting through conversational artificial intelligence, emotional intelligence, and hand-selected haute horology, fine jewelry, and rare leather artifacts.
          </p>
          <div className="flex items-center gap-6 pt-2 text-xs text-gold-300">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-gold-400" />
              <span>Armored Delivery</span>
            </div>
            <div className="flex items-center gap-2">
              <Gem className="w-4 h-4 text-gold-400" />
              <span>Guaranteed Provenance</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-gold-400" />
              <span>Privé White-Glove</span>
            </div>
          </div>
        </div>

        {/* Navigation Column */}
        <div className="space-y-4">
          <h4 className="font-serif text-sm tracking-[0.2em] text-gold-300 uppercase">
            Navigation
          </h4>
          <ul className="space-y-2.5 text-xs tracking-wider uppercase font-sans">
            <li>
              <Link href="/#about" className="hover:text-gold-200 transition-colors">
                About CHARIS
              </Link>
            </li>
            <li>
              <Link href="/#how-it-works" className="hover:text-gold-200 transition-colors">
                How It Works
              </Link>
            </li>
            <li>
              <Link href="/concierge" className="hover:text-gold-200 transition-colors">
                AI Concierge Studio
              </Link>
            </li>
            <li>
              <Link href="/dashboard" className="hover:text-gold-200 transition-colors">
                Member Dashboard
              </Link>
            </li>
          </ul>
        </div>

        {/* Private Reserve Column */}
        <div className="space-y-4">
          <h4 className="font-serif text-sm tracking-[0.2em] text-gold-300 uppercase">
            Curated Houses
          </h4>
          <p className="text-xs text-champagne-200/60 leading-relaxed">
            Rolex • Hermès • Cartier • Montblanc • Patek Philippe • Dior • Creed • Diptyque • Baccarat • Louis Vuitton
          </p>
          <div className="pt-2">
            <Link
              href="/concierge"
              className="inline-flex items-center gap-1 text-xs text-gold-300 hover:text-gold-100 uppercase tracking-widest group"
            >
              Begin Custom Consultation
              <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="max-w-7xl mx-auto px-6 border-t border-wine-800/60 pt-8 flex flex-col md:flex-row items-center justify-between text-[11px] text-champagne-300/40 tracking-wider">
        <p>© 2026 CHARIS Luxury AI Concierge. All Rights Reserved. Prototype Edition.</p>
        <div className="flex gap-6 mt-4 md:mt-0 uppercase">
          <span>Privacy Policy</span>
          <span>Terms of Concierge</span>
          <span>Security & Provenance</span>
        </div>
      </div>
    </footer>
  );
};
