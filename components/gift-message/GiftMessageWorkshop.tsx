"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Sparkles,
  Copy,
  Check,
  RotateCcw,
  Feather,
  Heart,
  Send,
} from "lucide-react";
import { GiftMessageTone } from "@/types/consultation";
import { Product } from "@/types/product";
import { generateGiftMessage } from "@/lib/ai-engine";
import { GoldButton } from "../ui/GoldButton";

interface GiftMessageWorkshopProps {
  product?: Product | null;
  recipientNameDefault?: string;
  occasionDefault?: string;
  onClose: () => void;
}

export const GiftMessageWorkshop: React.FC<GiftMessageWorkshopProps> = ({
  product,
  recipientNameDefault = "",
  occasionDefault = "",
  onClose,
}) => {
  const [recipientName, setRecipientName] = useState(recipientNameDefault || "Victoria");
  const [senderName, setSenderName] = useState("Julian");
  const [occasion, setOccasion] = useState(occasionDefault || "Milestone Anniversary");
  const [selectedTone, setSelectedTone] = useState<GiftMessageTone>("Elegant");
  const [message, setMessage] = useState(
    `To my dearest ${recipientName || "Victoria"},\n\nOn this occasion of ${occasion || "our anniversary"}, may this token serve as a timeless testament to the grace, beauty, and wisdom you bring into my world.\n\nWith everlasting admiration,\n${senderName || "Julian"}`
  );
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  const tones: GiftMessageTone[] = [
    "Elegant",
    "Romantic",
    "Formal",
    "Warm",
    "Friendly",
    "Luxury",
  ];

  const handleGenerate = async (toneToUse: GiftMessageTone = selectedTone) => {
    setIsGenerating(true);
    setTimeout(async () => {
      const generated = await generateGiftMessage(
        recipientName || "Recipient",
        senderName || "Your Admirer",
        occasion || "Milestone Moment",
        toneToUse
      );
      setMessage(generated);
      setIsGenerating(false);
    }, 600);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(message);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-black/85 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="glass-panel max-w-3xl w-full border border-gold-400/40 shadow-2xl relative my-8 overflow-hidden"
        >
          {/* Close Header */}
          <div className="flex items-center justify-between p-6 border-b border-wine-800">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-wine-900 border border-gold-400/40 flex items-center justify-center text-gold-400">
                <Feather className="w-4 h-4" />
              </div>
              <div>
                <h3 className="font-serif text-xl text-champagne-50">
                  AI Gift Message Workshop
                </h3>
                <span className="text-[10px] text-gold-400 uppercase tracking-widest block font-sans">
                  Calligraphic Card Studio
                </span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 text-champagne-200 hover:text-gold-300 bg-wine-950 border border-wine-800"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6 md:p-8 grid grid-cols-1 md:grid-cols-12 gap-8">
            {/* Control Panel Left */}
            <div className="md:col-span-6 space-y-4 font-sans text-xs">
              {product && (
                <div className="bg-wine-900/60 p-3 border border-gold-500/20 flex items-center gap-3">
                  <img
                    src={product.primaryImage}
                    alt=""
                    className="w-12 h-12 object-cover border border-gold-400/30"
                  />
                  <div>
                    <span className="text-[9px] text-gold-400 uppercase tracking-widest block">
                      Accompanying Gift
                    </span>
                    <span className="font-serif text-xs text-champagne-50 truncate block">
                      {product.brand} – {product.name}
                    </span>
                  </div>
                </div>
              )}

              <div className="space-y-1">
                <label className="block text-[10px] uppercase tracking-widest text-gold-300">
                  Recipient Name
                </label>
                <input
                  type="text"
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  className="w-full bg-wine-950 border border-gold-500/30 px-3 py-2 text-champagne-100 focus:outline-none focus:border-gold-400"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-[10px] uppercase tracking-widest text-gold-300">
                  Your Signature Name
                </label>
                <input
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  className="w-full bg-wine-950 border border-gold-500/30 px-3 py-2 text-champagne-100 focus:outline-none focus:border-gold-400"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-[10px] uppercase tracking-widest text-gold-300">
                  Occasion
                </label>
                <input
                  type="text"
                  value={occasion}
                  onChange={(e) => setOccasion(e.target.value)}
                  className="w-full bg-wine-950 border border-gold-500/30 px-3 py-2 text-champagne-100 focus:outline-none focus:border-gold-400"
                />
              </div>

              {/* Tone Selection Pills */}
              <div className="space-y-1.5 pt-2">
                <label className="block text-[10px] uppercase tracking-widest text-gold-300">
                  Select Literary Tone
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {tones.map((t) => (
                    <button
                      key={t}
                      onClick={() => {
                        setSelectedTone(t);
                        handleGenerate(t);
                      }}
                      className={`px-3 py-1 text-[10px] uppercase tracking-wider border transition-colors ${
                        selectedTone === t
                          ? "bg-gold-500/20 border-gold-400 text-gold-200 font-semibold"
                          : "bg-wine-950 border-wine-800 text-champagne-300/60 hover:text-champagne-100"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-3">
                <GoldButton
                  size="md"
                  className="w-full"
                  onClick={() => handleGenerate()}
                  disabled={isGenerating}
                  icon={<Sparkles className="w-4 h-4" />}
                >
                  {isGenerating ? "Crafting Message..." : "Generate AI Message"}
                </GoldButton>
              </div>
            </div>

            {/* Handwritten Card Preview Right */}
            <div className="md:col-span-6 space-y-4">
              <span className="block text-[10px] uppercase tracking-widest text-gold-300 font-sans">
                Calligraphic Card Preview
              </span>

              {/* Card Container styled like heavy off-white parchment with gold foil border */}
              <div className="relative bg-[#F9F7F1] text-[#2C221E] p-6 md:p-8 shadow-2xl border-4 border-double border-[#C5A059] min-h-[280px] flex flex-col justify-between font-serif">
                {/* Gold Crest Top */}
                <div className="text-center pb-3 border-b border-[#D4AF37]/30">
                  <span className="text-[9px] tracking-[0.3em] uppercase text-[#856A25] font-sans block">
                    CHARIS PRIVÉ ATELIER
                  </span>
                </div>

                {/* Message Body */}
                <div className="py-4 text-sm md:text-base leading-relaxed whitespace-pre-line italic">
                  {message}
                </div>

                {/* Card Seal Bottom */}
                <div className="pt-3 border-t border-[#D4AF37]/30 flex items-center justify-between text-[9px] uppercase tracking-widest text-[#856A25] font-sans">
                  <span>Tone: {selectedTone}</span>
                  <span>Wax Sealed</span>
                </div>
              </div>

              {/* Copy / Regenerate Actions */}
              <div className="flex gap-3">
                <button
                  onClick={handleCopy}
                  className="flex-1 py-2.5 bg-wine-900 border border-gold-500/30 text-gold-300 hover:bg-gold-500/10 text-xs uppercase tracking-widest font-sans flex items-center justify-center gap-2 transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-gold-400" />
                      Copied To Clipboard
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      Copy Card Text
                    </>
                  )}
                </button>

                <button
                  onClick={() => handleGenerate()}
                  className="px-4 py-2.5 bg-wine-950 border border-gold-500/30 text-champagne-200 hover:text-gold-300 text-xs uppercase tracking-widest font-sans flex items-center justify-center gap-1.5 transition-colors"
                  title="Regenerate Message"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
