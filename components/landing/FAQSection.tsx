"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, HelpCircle } from "lucide-react";

export const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: "How does CHARIS differ from traditional e-commerce search?",
      a: "Traditional e-commerce forces you to filter products by category or price keywords. CHARIS conducts a one-on-one conversational consultation, understanding relationship intimacy, love language, milestone magnitude, and emotional intent before synthesizing recommendations.",
    },
    {
      q: "Which AI models power CHARIS?",
      a: "CHARIS runs on open-source LLMs via Ollama locally (such as Qwen2.5, Mistral, Gemma, Phi, and DeepSeek) with zero external dependency or OpenAI API reliance. It includes a built-in heuristic concierge engine for instant execution in any environment.",
    },
    {
      q: "Are the curated products authentic and in stock?",
      a: "Yes. All items featured in CHARIS recommendations are sourced directly from verified official luxury ateliers including Rolex, Hermès, Cartier, Montblanc, Patek Philippe, Dior, and Baccarat with guaranteed certificates of provenance.",
    },
    {
      q: "Can CHARIS compose custom gift messages for the card?",
      a: "Absolutely. CHARIS includes a dedicated AI Gift Message Workshop that generates, refines, and formats calligraphic card messages in custom tones including Romantic, Formal, Elegant, and Luxury.",
    },
    {
      q: "Is user privacy and consultation data protected?",
      a: "Yes. CHARIS prioritizes complete discretion. All consultation data is stored locally in your browser and encrypted session store without selling data to third parties.",
    },
  ];

  return (
    <section className="py-28 bg-radial-wine border-t border-gold-500/10">
      <div className="max-w-4xl mx-auto px-6 space-y-12">
        <div className="text-center space-y-4">
          <span className="text-xs uppercase tracking-[0.3em] text-gold-400 font-sans block flex items-center justify-center gap-2">
            <HelpCircle className="w-4 h-4 text-gold-400" />
            Inquiries & Assistance
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-champagne-50 font-light">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="glass-panel border border-gold-500/20 rounded-none overflow-hidden transition-colors"
            >
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full p-6 text-left flex items-center justify-between font-serif text-lg text-champagne-100 font-normal focus:outline-none"
              >
                <span>{faq.q}</span>
                <ChevronDown
                  className={`w-5 h-5 text-gold-400 transition-transform duration-300 ${
                    openIndex === idx ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {openIndex === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6 text-xs text-champagne-200/80 leading-relaxed font-sans font-light border-t border-wine-800 pt-4">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
