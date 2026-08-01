"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Crown, Sparkles, Mail, Lock, User, ArrowRight, ShieldCheck } from "lucide-react";
import { useUserStore } from "@/store/useUserStore";
import { GoldButton } from "@/components/ui/GoldButton";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function AuthPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [activeTab, setActiveTab] = useState<"guest" | "email" | "google">("guest");

  const { loginAsGuest, loginWithEmail, loginWithGoogle } = useUserStore();

  const handleGuestLogin = () => {
    loginAsGuest();
    router.push("/concierge");
  };

  const handleEmailLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    loginWithEmail(email, name || "Distinguished Patron");
    router.push("/dashboard");
  };

  const handleGoogleLogin = () => {
    loginWithGoogle();
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen bg-radial-wine text-champagne-50 flex flex-col justify-between pt-28 pb-12">
      <Navbar />

      <main className="max-w-md mx-auto px-6 w-full my-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel p-8 md:p-10 border border-gold-400/30 shadow-2xl space-y-8 relative"
        >
          {/* Header */}
          <div className="text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-wine-900 border border-gold-400/40 flex items-center justify-center mx-auto">
              <Crown className="w-6 h-6 text-gold-400" />
            </div>
            <h1 className="font-serif text-3xl text-champagne-50 font-light tracking-wide">
              CHARIS Privé Sanctuary
            </h1>
            <p className="text-xs text-champagne-200/70 font-sans">
              Enter your private member portal to access bespoke AI concierge consultations and saved gift vaults.
            </p>
          </div>

          {/* Auth Method Selector */}
          <div className="flex border-b border-wine-800 text-xs font-sans tracking-widest uppercase">
            <button
              onClick={() => setActiveTab("guest")}
              className={`flex-1 py-3 text-center border-b-2 transition-colors ${
                activeTab === "guest"
                  ? "border-gold-400 text-gold-300 font-semibold"
                  : "border-transparent text-champagne-200/50 hover:text-champagne-100"
              }`}
            >
              Guest Entry
            </button>
            <button
              onClick={() => setActiveTab("email")}
              className={`flex-1 py-3 text-center border-b-2 transition-colors ${
                activeTab === "email"
                  ? "border-gold-400 text-gold-300 font-semibold"
                  : "border-transparent text-champagne-200/50 hover:text-champagne-100"
              }`}
            >
              Email Member
            </button>
            <button
              onClick={() => setActiveTab("google")}
              className={`flex-1 py-3 text-center border-b-2 transition-colors ${
                activeTab === "google"
                  ? "border-gold-400 text-gold-300 font-semibold"
                  : "border-transparent text-champagne-200/50 hover:text-champagne-100"
              }`}
            >
              Google Privé
            </button>
          </div>

          {/* Guest Mode */}
          {activeTab === "guest" && (
            <div className="space-y-6">
              <div className="bg-wine-900/60 p-4 border border-gold-500/20 text-xs text-champagne-200/80 leading-relaxed space-y-2">
                <span className="text-gold-400 font-bold block uppercase tracking-widest text-[10px]">
                  Instant Consultation Mode
                </span>
                <p>
                  Proceed immediately without creating a persistent account. You can save your consultation and gifts locally during your session.
                </p>
              </div>

              <GoldButton size="lg" className="w-full" onClick={handleGuestLogin} icon={<Sparkles className="w-4 h-4" />}>
                Continue As Honored Guest
              </GoldButton>
            </div>
          )}

          {/* Email Mode */}
          {activeTab === "email" && (
            <form onSubmit={handleEmailLogin} className="space-y-4 font-sans text-xs">
              <div className="space-y-1">
                <label className="block uppercase tracking-widest text-gold-300 text-[10px]">
                  Full Name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-gold-400/50 absolute left-3 top-3" />
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Victoria Sterling"
                    className="w-full bg-wine-950 border border-gold-500/30 pl-10 pr-4 py-3 text-champagne-100 placeholder:text-champagne-300/30 focus:outline-none focus:border-gold-400"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="block uppercase tracking-widest text-gold-300 text-[10px]">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-gold-400/50 absolute left-3 top-3" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="victoria@charis.luxury"
                    className="w-full bg-wine-950 border border-gold-500/30 pl-10 pr-4 py-3 text-champagne-100 placeholder:text-champagne-300/30 focus:outline-none focus:border-gold-400"
                  />
                </div>
              </div>

              <div className="pt-2">
                <GoldButton size="lg" className="w-full" type="submit" icon={<ArrowRight className="w-4 h-4" />}>
                  Access Privé Portal
                </GoldButton>
              </div>
            </form>
          )}

          {/* Google Mode */}
          {activeTab === "google" && (
            <div className="space-y-6 text-center">
              <p className="text-xs text-champagne-200/70 font-sans">
                Authenticate with your corporate or personal Google identity to sync consultations across devices.
              </p>

              <button
                onClick={handleGoogleLogin}
                className="w-full py-4 bg-white text-gray-900 font-sans font-medium text-xs uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-gray-100 transition-colors shadow-lg"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                  />
                </svg>
                Sign In With Google Privé
              </button>
            </div>
          )}

          {/* Footer note */}
          <div className="pt-4 border-t border-wine-800 text-center text-[10px] text-champagne-300/50 uppercase tracking-widest flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-gold-400" />
            <span>256-Bit Encrypted Concierge Security</span>
          </div>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}
