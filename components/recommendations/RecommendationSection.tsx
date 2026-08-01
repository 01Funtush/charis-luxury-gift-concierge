"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  Crown,
  Heart,
  Bookmark,
  ExternalLink,
  Gift,
  Share2,
  Check,
  Award,
  Truck,
  Box,
} from "lucide-react";
import { ProductRecommendation, Product } from "@/types/product";
import { formatCurrency } from "@/lib/utils";
import { useUserStore } from "@/store/useUserStore";
import { ProductDetailModal } from "../products/ProductDetailModal";
import { GiftMessageWorkshop } from "../gift-message/GiftMessageWorkshop";
import { GoldButton } from "../ui/GoldButton";

interface RecommendationSectionProps {
  recommendations: ProductRecommendation[];
}

export const RecommendationSection: React.FC<RecommendationSectionProps> = ({
  recommendations,
}) => {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeMessageProduct, setActiveMessageProduct] = useState<Product | null>(null);
  const [sharedId, setSharedId] = useState<string | null>(null);

  const { saveGift, removeSavedGift, isGiftSaved } = useUserStore();

  if (!recommendations || recommendations.length === 0) return null;

  const handleShare = (productId: string) => {
    navigator.clipboard.writeText(`${window.location.origin}/recommendations?id=${productId}`);
    setSharedId(productId);
    setTimeout(() => setSharedId(null), 2000);
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="space-y-12 pt-8"
    >
      {/* Section Header */}
      <div className="glass-panel p-8 border border-gold-400/30 text-center space-y-4 relative overflow-hidden">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-wine-900 border border-gold-400/40 text-gold-300 text-xs tracking-widest uppercase">
          <Crown className="w-3.5 h-3.5 text-gold-400" />
          <span>Curated Private Reserve</span>
        </div>
        <h2 className="font-serif text-3xl md:text-5xl text-champagne-50 font-light">
          Your Bespoke <span className="italic text-gold-300">Recommendations</span>
        </h2>
        <p className="text-xs md:text-sm text-champagne-200/80 font-sans max-w-xl mx-auto leading-relaxed">
          Based on your intimate consultation, CHARIS has selected three extraordinary creations from our partner luxury houses.
        </p>
      </div>

      {/* Recommendations Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {recommendations.map((rec, index) => {
          const product = rec.product;
          const saved = isGiftSaved(product.id);

          return (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="glass-panel border border-gold-500/30 glass-card-hover flex flex-col justify-between relative overflow-hidden group"
            >
              {/* Top Score Badge */}
              <div className="absolute top-4 left-4 z-10">
                <span className="px-3 py-1 bg-wine-950/90 text-gold-300 text-[10px] uppercase tracking-widest border border-gold-400/40 shadow-lg font-sans font-bold">
                  {rec.recommendationReason.matchScore}% Match
                </span>
              </div>

              {/* Product Image */}
              <div className="relative h-64 overflow-hidden border-b border-gold-500/20">
                <img
                  src={product.primaryImage}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-wine-950 via-transparent to-transparent opacity-80" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="text-[10px] text-gold-400 uppercase tracking-widest font-sans block">
                    {product.brand}
                  </span>
                  <h3 className="font-serif text-xl text-champagne-50 truncate font-normal">
                    {product.name}
                  </h3>
                  <span className="text-sm text-gold-300 font-serif block font-light">
                    {formatCurrency(product.price, product.currency)}
                  </span>
                </div>
              </div>

              {/* Card Rationale & Details */}
              <div className="p-6 space-y-4 font-sans text-xs flex-1">
                {/* Why Selected */}
                <div className="space-y-1.5">
                  <span className="text-[10px] uppercase tracking-widest text-gold-400 font-bold block flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-gold-400" />
                    Why CHARIS Selected This
                  </span>
                  <p className="text-champagne-100 font-light leading-relaxed text-xs">
                    {rec.recommendationReason.whySelected}
                  </p>
                </div>

                {/* Emotional Meaning */}
                <div className="space-y-1 bg-wine-900/40 p-3 border border-gold-500/20">
                  <span className="text-[9px] uppercase tracking-widest text-gold-300/80 font-bold block">
                    Emotional Meaning
                  </span>
                  <p className="text-champagne-200/80 italic font-serif text-xs">
                    "{rec.recommendationReason.emotionalImpact}"
                  </p>
                </div>

                {/* Packaging & Shipping */}
                <div className="pt-2 text-[10px] text-champagne-300/60 space-y-1">
                  <div className="flex items-center gap-2">
                    <Box className="w-3.5 h-3.5 text-gold-400" />
                    <span>{product.packagingDetails}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Truck className="w-3.5 h-3.5 text-gold-400" />
                    <span>{product.estimatedDelivery}</span>
                  </div>
                </div>
              </div>

              {/* Card Action Controls */}
              <div className="p-6 pt-0 space-y-2 border-t border-wine-800/60 pt-4">
                <GoldButton
                  size="sm"
                  className="w-full"
                  onClick={() => setSelectedProduct(product)}
                  icon={<ExternalLink className="w-3.5 h-3.5" />}
                >
                  View Full Product Details
                </GoldButton>

                <div className="flex gap-2">
                  <button
                    onClick={() => setActiveMessageProduct(product)}
                    className="flex-1 py-2 bg-wine-900 border border-gold-500/30 text-gold-300 hover:bg-gold-500/10 text-[10px] uppercase tracking-widest font-sans flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Gift className="w-3.5 h-3.5" />
                    Gift Message
                  </button>

                  <button
                    onClick={() => (saved ? removeSavedGift(product.id) : saveGift(product))}
                    className={`p-2 border text-[10px] transition-colors ${
                      saved
                        ? "bg-gold-500/20 border-gold-400 text-gold-300"
                        : "bg-wine-950 border-gold-500/30 text-champagne-200 hover:border-gold-400"
                    }`}
                    title={saved ? "Saved in Vault" : "Save to Vault"}
                  >
                    <Bookmark className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => handleShare(product.id)}
                    className="p-2 bg-wine-950 border border-gold-500/30 text-champagne-200 hover:text-gold-300 transition-colors"
                    title="Share Recommendation"
                  >
                    {sharedId === product.id ? <Check className="w-4 h-4 text-gold-400" /> : <Share2 className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Product Modal */}
      {selectedProduct && (
        <ProductDetailModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onOpenMessageWorkshop={(p) => setActiveMessageProduct(p)}
        />
      )}

      {/* Gift Message Workshop Modal */}
      {activeMessageProduct && (
        <GiftMessageWorkshop
          product={activeMessageProduct}
          onClose={() => setActiveMessageProduct(null)}
        />
      )}
    </motion.section>
  );
};
