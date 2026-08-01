"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { RecommendationSection } from "@/components/recommendations/RecommendationSection";
import { LUXURY_PRODUCTS } from "@/lib/products-data";
import { ProductRecommendation } from "@/types/product";
import { GoldButton } from "@/components/ui/GoldButton";
import { Sparkles } from "lucide-react";

export default function RecommendationsPage() {
  // Generate sample recommendations gallery from high-scoring items
  const demoRecs: ProductRecommendation[] = [
    {
      product: LUXURY_PRODUCTS[0], // Rolex Day-Date 40
      recommendationReason: {
        whySelected: "Commemorates executive achievements and lifelong legacy with 18 ct Everose Gold and olive green lacquer.",
        emotionalImpact: "An heirloom artifact commemorating monumental life achievements and timeless legacy.",
        luxuryStory: "Worn by visionaries, head of states, and pioneers since its introduction in 1956.",
        matchScore: 98,
      },
    },
    {
      product: LUXURY_PRODUCTS[1], // Hermès Birkin 35
      recommendationReason: {
        whySelected: "The pinnacle of leather artisanry. Created from supple Togo calfskin with signature saddle stitching.",
        emotionalImpact: "A sanctuary of personal style that matures with grace across generations.",
        luxuryStory: "Inspired by Jane Birkin on a flight from Paris to London in 1984.",
        matchScore: 96,
      },
    },
    {
      product: LUXURY_PRODUCTS[2], // Cartier Panthère Necklace
      recommendationReason: {
        whySelected: "Sculpted in fluid 18K yellow gold, set with glowing tsavorite garnet eyes and onyx nose detail.",
        emotionalImpact: "A bold expression of devotion that commands presence and exudes mystery.",
        luxuryStory: "First appearing in Cartier creations in 1914, championed by Jeanne Toussaint.",
        matchScore: 94,
      },
    },
  ];

  return (
    <div className="min-h-screen bg-wine-950 text-champagne-50 flex flex-col justify-between pt-28 pb-16">
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 w-full space-y-8 my-auto">
        <RecommendationSection recommendations={demoRecs} />

        <div className="text-center pt-8">
          <Link href="/concierge">
            <GoldButton size="lg" icon={<Sparkles className="w-4 h-4" />}>
              Start Your Custom AI Consultation
            </GoldButton>
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
