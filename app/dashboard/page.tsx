"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Crown,
  Sparkles,
  Bookmark,
  Clock,
  Plus,
  Trash2,
  ExternalLink,
  ChevronRight,
  Gift,
  Award,
  BookOpen,
  LogOut,
} from "lucide-react";
import { useUserStore } from "@/store/useUserStore";
import { useConsultationStore } from "@/store/useConsultationStore";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { GoldButton } from "@/components/ui/GoldButton";
import { ProductDetailModal } from "@/components/products/ProductDetailModal";
import { Product } from "@/types/product";

export default function DashboardPage() {
  const router = useRouter();
  const { user, isAuthenticated, savedGifts, consultationHistory, removeSavedGift, logout } = useUserStore();
  const { startNewConsultation } = useConsultationStore();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/auth");
    }
  }, [isAuthenticated, router]);

  const handleStartNew = () => {
    startNewConsultation();
  };

  const handleLogout = () => {
    logout();
    router.push("/auth");
  };

  return (
    <div className="min-h-screen bg-wine-950 text-champagne-50 flex flex-col justify-between pt-28 pb-16">
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 w-full space-y-12 my-6">
        {/* Welcome Header Banner */}
        <section className="glass-panel p-8 md:p-10 border border-gold-400/30 relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-wine-900 border border-gold-400/40 text-gold-300 text-xs tracking-widest uppercase">
              <Crown className="w-3.5 h-3.5 text-gold-400" />
              <span>{user?.membershipTier || "Privé Member"}</span>
            </div>
            <h1 className="font-serif text-3xl md:text-5xl text-champagne-50 font-light">
              Welcome back, <span className="italic text-gold-300">{user?.name.split(" ")[0] || "Patron"}</span>
            </h1>
            <p className="text-xs text-champagne-200/70 font-sans max-w-xl">
              Your private sanctuary for managing luxury gifting consultations, reviewing past recommendations, and curating your personal vault.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3">
            <Link href="/concierge" onClick={handleStartNew}>
              <GoldButton size="lg" icon={<Sparkles className="w-4 h-4" />}>
                Start New Consultation
              </GoldButton>
            </Link>

            <button
              onClick={handleLogout}
              className="px-5 py-4 border border-rose-800/60 bg-wine-950/80 hover:bg-rose-950/40 text-rose-300 hover:text-rose-100 text-xs tracking-widest uppercase font-sans flex items-center justify-center gap-2 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span>Sign Out</span>
            </button>
          </div>
        </section>

        {/* Metrics Grid */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass-panel p-6 border border-gold-500/20 flex items-center gap-5">
            <div className="w-12 h-12 rounded-full bg-wine-900 border border-gold-400/40 flex items-center justify-center text-gold-400">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <span className="font-serif text-3xl text-gold-300 font-light block">
                {consultationHistory.length}
              </span>
              <span className="text-xs text-champagne-200/70 uppercase tracking-widest block font-sans">
                Consultations Completed
              </span>
            </div>
          </div>

          <div className="glass-panel p-6 border border-gold-500/20 flex items-center gap-5">
            <div className="w-12 h-12 rounded-full bg-wine-900 border border-gold-400/40 flex items-center justify-center text-gold-400">
              <Bookmark className="w-6 h-6" />
            </div>
            <div>
              <span className="font-serif text-3xl text-gold-300 font-light block">
                {savedGifts.length}
              </span>
              <span className="text-xs text-champagne-200/70 uppercase tracking-widest block font-sans">
                Saved Vault Gifts
              </span>
            </div>
          </div>

          <div className="glass-panel p-6 border border-gold-500/20 flex items-center gap-5">
            <div className="w-12 h-12 rounded-full bg-wine-900 border border-gold-400/40 flex items-center justify-center text-gold-400">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <span className="font-serif text-3xl text-gold-300 font-light block">
                Privé
              </span>
              <span className="text-xs text-champagne-200/70 uppercase tracking-widest block font-sans">
                Active Member Tier
              </span>
            </div>
          </div>
        </section>

        {/* Previous Consultations & Saved Gifts Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Previous Consultations List */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center justify-between border-b border-wine-800 pb-4">
              <h2 className="font-serif text-2xl text-champagne-100 font-light flex items-center gap-2">
                <Clock className="w-5 h-5 text-gold-400" />
                Previous Consultations
              </h2>
              <Link href="/concierge" onClick={handleStartNew} className="text-xs text-gold-300 hover:underline uppercase tracking-widest">
                + New Consultation
              </Link>
            </div>

            {consultationHistory.length === 0 ? (
              <div className="glass-panel p-8 text-center space-y-4 border border-gold-500/10">
                <p className="text-xs text-champagne-200/60 font-sans">
                  You have not initiated any consultations yet.
                </p>
                <Link href="/concierge" onClick={handleStartNew}>
                  <GoldButton size="sm" icon={<Sparkles className="w-3.5 h-3.5" />}>
                    Begin First Consultation
                  </GoldButton>
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {consultationHistory.map((item) => (
                  <div
                    key={item.id}
                    className="glass-panel p-6 border border-gold-500/20 glass-card-hover flex items-center justify-between"
                  >
                    <div className="space-y-1">
                      <span className="font-serif text-lg text-champagne-50 font-normal block">
                        {item.title}
                      </span>
                      <div className="flex items-center gap-4 text-[10px] text-champagne-300/60 uppercase tracking-wider font-sans">
                        <span>{new Date(item.createdAt).toLocaleDateString()}</span>
                        <span>•</span>
                        <span className="text-gold-400 font-bold">{item.status}</span>
                        <span>•</span>
                        <span>{item.recommendations?.length || 0} Recommendations</span>
                      </div>
                    </div>

                    <Link href="/concierge">
                      <button className="p-2 border border-gold-500/30 text-gold-300 hover:bg-gold-500/10 transition-colors">
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Saved Vault Gifts Grid */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex items-center justify-between border-b border-wine-800 pb-4">
              <h2 className="font-serif text-2xl text-champagne-100 font-light flex items-center gap-2">
                <Bookmark className="w-5 h-5 text-gold-400" />
                Saved Gift Vault
              </h2>
              <span className="text-xs text-champagne-300/60 uppercase tracking-widest font-sans">
                {savedGifts.length} Saved Items
              </span>
            </div>

            {savedGifts.length === 0 ? (
              <div className="glass-panel p-8 text-center space-y-4 border border-gold-500/10">
                <p className="text-xs text-champagne-200/60 font-sans">
                  Your vault is currently empty. Save recommendations during your concierge consultations to view them here.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {savedGifts.map((saved) => (
                  <div
                    key={saved.id}
                    className="glass-panel p-4 border border-gold-500/20 glass-card-hover space-y-3 relative group"
                  >
                    <div className="relative h-40 overflow-hidden border border-gold-500/20">
                      <img
                        src={saved.product.primaryImage}
                        alt={saved.product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <button
                        onClick={() => removeSavedGift(saved.product.id)}
                        className="absolute top-2 right-2 p-1.5 bg-wine-950/80 text-rose-300 hover:text-rose-100 border border-wine-800"
                        title="Remove from Vault"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div>
                      <span className="text-[10px] text-gold-400 uppercase tracking-widest block font-sans">
                        {saved.product.brand}
                      </span>
                      <h4 className="font-serif text-sm text-champagne-50 truncate">
                        {saved.product.name}
                      </h4>
                      <span className="text-xs text-gold-300 font-sans block mt-0.5">
                        ${saved.product.price.toLocaleString()} USD
                      </span>
                    </div>

                    <button
                      onClick={() => setSelectedProduct(saved.product)}
                      className="w-full py-2 bg-wine-900 border border-gold-500/30 text-gold-300 hover:bg-gold-500/10 text-[10px] uppercase tracking-widest font-sans flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <ExternalLink className="w-3 h-3" />
                      View Details
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Product Details Modal */}
        {selectedProduct && (
          <ProductDetailModal
            product={selectedProduct}
            onClose={() => setSelectedProduct(null)}
          />
        )}
      </main>

      <Footer />
    </div>
  );
}
