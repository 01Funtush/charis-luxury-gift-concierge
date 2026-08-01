"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ShieldCheck,
  Award,
  Truck,
  Box,
  Heart,
  Bookmark,
  Sparkles,
  Check,
} from "lucide-react";
import { Product } from "@/types/product";
import { formatCurrency } from "@/lib/utils";
import { useUserStore } from "@/store/useUserStore";
import { GoldButton } from "../ui/GoldButton";

interface ProductDetailModalProps {
  product: Product;
  onClose: () => void;
  onOpenMessageWorkshop?: (product: Product) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onOpenMessageWorkshop,
}) => {
  const [activeImage, setActiveImage] = useState(
    product.galleryImages[0] || product.primaryImage
  );
  const { saveGift, removeSavedGift, isGiftSaved } = useUserStore();
  const saved = isGiftSaved(product.id);

  const toggleSave = () => {
    if (saved) {
      removeSavedGift(product.id);
    } else {
      saveGift(product);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-black/80 backdrop-blur-md overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="glass-panel max-w-4xl w-full border border-gold-400/40 shadow-2xl relative my-8 overflow-hidden"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 text-champagne-200 hover:text-gold-300 z-20 bg-wine-950/80 border border-wine-800"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 p-6 md:p-10">
            {/* Gallery Left */}
            <div className="md:col-span-6 space-y-4">
              <div className="relative h-80 md:h-[400px] border border-gold-500/30 overflow-hidden">
                <img
                  src={activeImage}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                {product.badge && (
                  <span className="absolute top-3 left-3 px-3 py-1 bg-wine-950/90 text-gold-300 text-[10px] uppercase tracking-widest border border-gold-400/40">
                    {product.badge}
                  </span>
                )}
              </div>

              {/* Thumbnails */}
              {product.galleryImages.length > 1 && (
                <div className="flex gap-3 overflow-x-auto pb-2">
                  {product.galleryImages.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveImage(img)}
                      className={`relative w-16 h-16 border overflow-hidden transition-colors ${
                        activeImage === img
                          ? "border-gold-400"
                          : "border-wine-800 opacity-60 hover:opacity-100"
                      }`}
                    >
                      <img
                        src={img}
                        alt=""
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Product Info Right */}
            <div className="md:col-span-6 space-y-6 text-champagne-100 font-sans">
              <div>
                <span className="text-xs uppercase tracking-[0.25em] text-gold-400 font-sans block">
                  {product.brand}
                </span>
                <h2 className="font-serif text-2xl md:text-3xl text-champagne-50 font-normal mt-1">
                  {product.name}
                </h2>
                <p className="text-xs text-champagne-200/70 mt-1 italic font-serif">
                  {product.subtitle}
                </p>
                <div className="text-2xl text-gold-300 font-serif font-light mt-3">
                  {formatCurrency(product.price, product.currency)}
                </div>
              </div>

              {/* Craftsmanship Specs */}
              <div className="bg-wine-900/60 p-4 border border-gold-500/20 space-y-2 text-xs">
                <span className="text-[10px] uppercase tracking-widest text-gold-400 font-bold block">
                  Craftsmanship & Provenance
                </span>
                <div className="grid grid-cols-2 gap-2 text-champagne-200/80">
                  <div>
                    <span className="text-champagne-300/50 block text-[9px] uppercase">
                      Origin:
                    </span>
                    {product.craftsmanship.origin}
                  </div>
                  <div>
                    <span className="text-champagne-300/50 block text-[9px] uppercase">
                      Artisans:
                    </span>
                    {product.craftsmanship.artisans}
                  </div>
                  <div className="col-span-2">
                    <span className="text-champagne-300/50 block text-[9px] uppercase">
                      Noble Materials:
                    </span>
                    {product.craftsmanship.materials.join(" • ")}
                  </div>
                </div>
              </div>

              {/* Heritage Story */}
              <div className="space-y-2 text-xs">
                <span className="text-[10px] uppercase tracking-widest text-gold-400 font-bold block">
                  Symbolic Meaning & Story
                </span>
                <p className="text-champagne-200/80 font-light leading-relaxed">
                  {product.symbolism.emotionalResonance}
                </p>
                <p className="text-champagne-300/60 font-serif italic text-xs pt-1">
                  "{product.symbolism.heritageStory}"
                </p>
              </div>

              {/* Packaging & Logistics */}
              <div className="space-y-2 text-xs border-t border-wine-800 pt-4 text-champagne-200/70">
                <div className="flex items-center gap-2">
                  <Box className="w-4 h-4 text-gold-400" />
                  <span>{product.packagingDetails}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-gold-400" />
                  <span>{product.estimatedDelivery}</span>
                </div>
              </div>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                {onOpenMessageWorkshop && (
                  <GoldButton
                    size="md"
                    className="flex-1"
                    onClick={() => {
                      onClose();
                      onOpenMessageWorkshop(product);
                    }}
                    icon={<Sparkles className="w-4 h-4" />}
                  >
                    Write AI Gift Message
                  </GoldButton>
                )}

                <button
                  onClick={toggleSave}
                  className={`px-4 py-3 text-xs tracking-widest uppercase font-sans border transition-colors flex items-center justify-center gap-2 ${
                    saved
                      ? "bg-gold-500/20 border-gold-400 text-gold-300"
                      : "bg-wine-950 border-gold-500/30 text-champagne-200 hover:border-gold-400"
                  }`}
                >
                  {saved ? (
                    <>
                      <Check className="w-4 h-4 text-gold-400" />
                      In Vault
                    </>
                  ) : (
                    <>
                      <Bookmark className="w-4 h-4 text-gold-400" />
                      Save To Vault
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
