"use client";

import React from "react";
import { motion } from "framer-motion";
import { MessageSquare, Sparkles, Gift, ScrollText } from "lucide-react";

export const HowItWorksSection: React.FC = () => {
  const steps = [
    {
      num: "01",
      icon: <MessageSquare className="w-6 h-6 text-gold-400" />,
      title: "Intimate Conversational Intake",
      description:
        "No static forms or checkboxes. CHARIS asks one thoughtful follow-up question at a time to explore your recipient, closeness, and occasion.",
    },
    {
      num: "02",
      icon: <Sparkles className="w-6 h-6 text-gold-400" />,
      title: "Context & Emotional Synthesis",
      description:
        "Our open-source AI engine tracks 7 dimensions: relationship depth, lifestyle, love language, budget tier, aesthetic, and desired emotional impact.",
    },
    {
      num: "03",
      icon: <Gift className="w-6 h-6 text-gold-400" />,
      title: "Curated Recommendations",
      description:
        "Receive exactly 3 deeply tailored luxury gifts with brand heritage stories, craftsmanship notes, packaging specs, and emotional rationale.",
    },
    {
      num: "04",
      icon: <ScrollText className="w-6 h-6 text-gold-400" />,
      title: "Bespoke Gift Message Workshop",
      description:
        "Generate or refine a hand-written card message matched to your requested tone (Romantic, Elegant, Formal, Luxury).",
    },
  ];

  return (
    <section id="how-it-works" className="py-28 bg-radial-wine relative">
      <div className="max-w-7xl mx-auto px-6 space-y-16">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <span className="text-xs uppercase tracking-[0.3em] text-gold-400 font-sans block">
            The Bespoke Experience
          </span>
          <h2 className="font-serif text-4xl md:text-5xl text-champagne-50 font-light">
            How CHARIS Works
          </h2>
          <p className="text-champagne-200/70 text-sm font-light">
            A seamless four-step concierge journey crafted to eliminate guesswork and deliver breathtaking moments.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              viewport={{ once: true }}
              className="glass-panel p-8 rounded-none border border-gold-500/20 glass-card-hover relative flex flex-col justify-between"
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between border-b border-wine-800 pb-4">
                  <div className="w-10 h-10 rounded-full bg-wine-900 border border-gold-400/40 flex items-center justify-center">
                    {step.icon}
                  </div>
                  <span className="font-serif text-2xl text-gold-400/60 font-light tracking-widest">
                    {step.num}
                  </span>
                </div>
                <h3 className="font-serif text-xl text-champagne-50 font-normal">
                  {step.title}
                </h3>
                <p className="text-xs text-champagne-200/70 leading-relaxed font-sans font-light">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
