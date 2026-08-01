"use client";

import React from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

export const TestimonialsSection: React.FC = () => {
  const testimonials = [
    {
      quote:
        "CHARIS understood the emotional nuance of my wife's 40th birthday in a way no human personal shopper ever has. The recommendation of the Cartier Panthère necklace was breathtaking.",
      author: "Julian Rothschild",
      title: "Managing Partner, Geneva",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&auto=format&fit=crop",
    },
    {
      quote:
        "Finding a gift for a mentor who owns everything felt impossible. CHARIS asked 4 probing questions and identified the Montblanc Solitaire Calligraphy Pen. Absolutely brilliant.",
      author: "Victoria Sterling",
      title: "Art Patron & Collector, London",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300&auto=format&fit=crop",
    },
    {
      quote:
        "The AI gift message generator crafted a card that brought my husband to tears on our 15th anniversary. Truly luxury concierge service reinvented for the digital age.",
      author: "Camilla von Bismarck",
      title: "Architectural Digest Top 100",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=300&auto=format&fit=crop",
    },
  ];

  return (
    <section className="py-28 bg-wine-950 border-t border-gold-500/10">
      <div className="max-w-7xl mx-auto px-6 space-y-16">
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <span className="text-xs uppercase tracking-[0.3em] text-gold-400 font-sans block">
            Patron Reflections
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-champagne-50 font-light">
            Endorsed By Connoisseurs
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              viewport={{ once: true }}
              className="glass-panel p-8 rounded-none border border-gold-500/20 glass-card-hover flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <Quote className="w-8 h-8 text-gold-400/40" />
                <p className="font-serif text-base text-champagne-100 italic leading-relaxed">
                  "{t.quote}"
                </p>
              </div>

              <div className="flex items-center gap-4 pt-4 border-t border-wine-800">
                <img
                  src={t.avatar}
                  alt={t.author}
                  className="w-10 h-10 rounded-full object-cover border border-gold-400/50"
                />
                <div>
                  <span className="font-serif text-sm text-champagne-50 block font-normal">
                    {t.author}
                  </span>
                  <span className="text-[10px] text-gold-400 tracking-wider uppercase font-sans block">
                    {t.title}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
