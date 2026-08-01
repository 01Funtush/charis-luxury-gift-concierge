import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ChatInterface } from "@/components/concierge/ChatInterface";

export const metadata = {
  title: "AI Gift Consultation Studio | CHARIS Luxury Concierge",
  description:
    "Experience an intimate conversational AI consultation with CHARIS to discover bespoke luxury gifts from Rolex, Hermès, Cartier, and Patek Philippe.",
};

export default function ConciergePage() {
  return (
    <div className="min-h-screen bg-wine-950 text-champagne-50 flex flex-col justify-between pt-24 pb-12">
      <Navbar />

      <main className="w-full my-auto">
        <ChatInterface />
      </main>

      <Footer />
    </div>
  );
}
