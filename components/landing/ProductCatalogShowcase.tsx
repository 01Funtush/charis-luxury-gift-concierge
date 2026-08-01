"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, Crown, Search, Filter, ExternalLink, Bookmark, Check, Gift } from "lucide-react";
import { LUXURY_PRODUCTS } from "@/lib/products-data";
import { ProductCategory, Product } from "@/types/product";
import { formatCurrency } from "@/lib/utils";
import { useUserStore } from "@/store/useUserStore";
import { ProductDetailModal } from "../products/ProductDetailModal";
import { GiftMessageWorkshop } from "../gift-message/GiftMessageWorkshop";
import { GoldButton } from "../ui/GoldButton";

export const ProductCatalogShowcase: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeMessageProduct, setActiveMessageProduct] = useState<Product | null>(null);

  const { saveGift, removeSavedGift, isGiftSaved } = useUserStore();

  const categories = [
    "All",
    "Horology",
    "High Jewelry",
    "Leather Goods",
    "Fragrance & Beauty",
    "Fine Spirits & Wine",
    "Home & Living",
    "Writing & Objets d'Art",
  ];

  const filteredProducts = LUXURY_PRODUCTS.filter((product) => {
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory;
    const matchesQuery =
      searchQuery === "" ||
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesQuery;
  }).slice(0, 8); // Display top 8 in showcase

  return (
    <section className="py-28 bg-wine-950 border-t border-gold-500/10 relative">
      <div className="max-w-7xl mx-auto px-6 space-y-12">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-wine-900 border border-gold-400/40 text-gold-300 text-xs tracking-widest uppercase">
            <Crown className="w-3.5 h-3.5 text-gold-400" />
            <span>Private Reserve Collection</span>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl text-champagne-50 font-light">
            Explore 40 Authenticated <br />
            <span className="italic gold-gradient-text">Luxury Masterpieces</span>
          </h2>
          <p className="text-champagne-200/70 text-xs md:text-sm font-sans font-light">
            Browse our authenticated archive from Rolex, Hermès, Cartier, Patek Philippe, Montblanc, and Baccarat — or let CHARIS curate them for you through conversation.
          </p>
        </div>

        {/* Filter Controls */}
        <div className="space-y-6">
          {/* Search Bar & Category Pills */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-gold-400/60 absolute left-3.5 top-3.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search Rolex, Hermès, Cartier..."
                className="w-full bg-wine-900/60 border border-gold-500/30 pl-10 pr-4 py-2.5 text-xs text-champagne-100 placeholder:text-champagne-300/30 focus:outline-none focus:border-gold-400 font-sans"
              />
            </div>

            <div className="flex flex-wrap gap-2 justify-center md:justify-end">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 text-[10px] uppercase tracking-wider font-sans border transition-all ${
                    selectedCategory === cat
                      ? "bg-gold-500/20 border-gold-400 text-gold-200 font-semibold shadow-gold-sm"
                      : "bg-wine-900/40 border-wine-800 text-champagne-300/60 hover:text-champagne-100"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Grid of Product Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => {
                const saved = isGiftSaved(product.id);

                return (
                  <motion.div
                    key={product.id}
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.4 }}
                    className="glass-panel border border-gold-500/20 glass-card-hover flex flex-col justify-between overflow-hidden group"
                  >
                    {/* Image */}
                    <div className="relative h-56 overflow-hidden border-b border-gold-500/20">
                      <img
                        src={product.primaryImage}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-95"
                      />
                      {product.badge && (
                        <span className="absolute top-3 left-3 px-2.5 py-0.5 bg-wine-950/90 text-gold-300 text-[9px] uppercase tracking-widest border border-gold-400/40 font-sans">
                          {product.badge}
                        </span>
                      )}
                    </div>

                    {/* Meta */}
                    <div className="p-5 space-y-3 font-sans text-xs flex-1 flex flex-col justify-between">
                      <div>
                        <span className="text-[10px] text-gold-400 uppercase tracking-widest block">
                          {product.brand}
                        </span>
                        <h3 className="font-serif text-base text-champagne-50 truncate font-normal mt-0.5">
                          {product.name}
                        </h3>
                        <p className="text-[11px] text-champagne-200/60 line-clamp-2 font-light mt-1">
                          {product.description}
                        </p>
                      </div>

                      <div className="pt-2 border-t border-wine-800 flex items-center justify-between">
                        <span className="font-serif text-sm text-gold-300 font-light">
                          {formatCurrency(product.price, product.currency)}
                        </span>
                        <span className="text-[9px] text-champagne-300/50 uppercase tracking-wider">
                          {product.craftsmanship.origin}
                        </span>
                      </div>
                    </div>

                    {/* Action controls */}
                    <div className="p-4 pt-0 grid grid-cols-2 gap-2 border-t border-wine-800/40 pt-3">
                      <button
                        onClick={() => setSelectedProduct(product)}
                        className="py-2 bg-wine-900 border border-gold-500/30 text-gold-300 hover:bg-gold-500/10 text-[10px] uppercase tracking-widest font-sans flex items-center justify-center gap-1 transition-colors"
                      >
                        <ExternalLink className="w-3 h-3" />
                        Details
                      </button>

                      <button
                        onClick={() => (saved ? removeSavedGift(product.id) : saveGift(product))}
                        className={`py-2 border text-[10px] uppercase tracking-widest font-sans flex items-center justify-center gap-1 transition-colors ${
                          saved
                            ? "bg-gold-500/20 border-gold-400 text-gold-300"
                            : "bg-wine-950 border-gold-500/30 text-champagne-200 hover:border-gold-400"
                        }`}
                      >
                        {saved ? (
                          <>
                            <Check className="w-3 h-3 text-gold-400" />
                            Saved
                          </>
                        ) : (
                          <>
                            <Bookmark className="w-3 h-3 text-gold-400" />
                            Save
                          </>
                        )}
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </div>

        {/* Modal triggers */}
        {selectedProduct && (
          <ProductDetailModal
            product={selectedProduct}
            onClose={() => setSelectedProduct(null)}
            onOpenMessageWorkshop={(p) => setActiveMessageProduct(p)}
          />
        )}

        {activeMessageProduct && (
          <GiftMessageWorkshop
            product={activeMessageProduct}
            onClose={() => setActiveMessageProduct(null)}
          />
        )}
      </div>
    </section>
  );
};
