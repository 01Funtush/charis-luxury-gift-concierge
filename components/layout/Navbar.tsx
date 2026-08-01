"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Crown, Sparkles, Menu, X, User, Heart, Compass, LogOut } from "lucide-react";
import { useUserStore } from "@/store/useUserStore";
import { GoldButton } from "../ui/GoldButton";

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { user, isAuthenticated, savedGifts, logout } = useUserStore();

  const handleLogoutRedirect = () => {
    logout();
    router.push("/auth");
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-wine-950/85 backdrop-blur-md border-b border-gold-500/20 py-3 shadow-2xl"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-full bg-wine-800 border border-gold-400/40 flex items-center justify-center shadow-gold-sm group-hover:border-gold-300 transition-colors">
            <Crown className="w-4 h-4 text-gold-400 group-hover:scale-110 transition-transform" />
          </div>
          <div>
            <span className="font-serif text-2xl tracking-[0.25em] font-light text-champagne-50 group-hover:text-gold-300 transition-colors">
              CHARIS
            </span>
            <span className="block text-[9px] tracking-[0.35em] text-gold-400/80 uppercase font-sans -mt-1">
              Luxury Concierge
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-xs tracking-[0.2em] uppercase font-sans">
          <Link
            href="/#about"
            className="text-champagne-200/80 hover:text-gold-300 transition-colors py-1 relative group"
          >
            About
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gold-400 group-hover:w-full transition-all duration-300" />
          </Link>
          <Link
            href="/#how-it-works"
            className="text-champagne-200/80 hover:text-gold-300 transition-colors py-1 relative group"
          >
            How it Works
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gold-400 group-hover:w-full transition-all duration-300" />
          </Link>
          <Link
            href="/#experience"
            className="text-champagne-200/80 hover:text-gold-300 transition-colors py-1 relative group"
          >
            Luxury Experience
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gold-400 group-hover:w-full transition-all duration-300" />
          </Link>
          <Link
            href="/dashboard"
            className={`text-champagne-200/80 hover:text-gold-300 transition-colors py-1 relative group flex items-center gap-1.5 ${
              pathname === "/dashboard" ? "text-gold-300 font-semibold" : ""
            }`}
          >
            Dashboard
            {savedGifts.length > 0 && (
              <span className="px-1.5 py-0.5 text-[9px] bg-gold-500/20 text-gold-300 border border-gold-400/30 rounded-full">
                {savedGifts.length}
              </span>
            )}
          </Link>
        </nav>

        {/* Action Controls */}
        <div className="hidden md:flex items-center gap-4">
          {isAuthenticated && user ? (
            <div className="relative group">
              <Link
                href="/dashboard"
                className="flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-wine-900/80 border border-gold-500/30 hover:border-gold-400 transition-colors text-xs text-champagne-100 shadow-gold-sm"
              >
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-6 h-6 rounded-full object-cover border border-gold-400/50"
                />
                <span className="font-serif text-sm text-gold-200">{user.name.split(" ")[0]}</span>
                <span className="px-1.5 py-0.5 text-[8px] bg-gold-500/20 text-gold-300 border border-gold-400/30 uppercase tracking-widest font-sans">
                  {user.membershipTier}
                </span>
              </Link>

              {/* Hover Dropdown Menu */}
              <div className="absolute right-0 top-full pt-2 w-56 opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-all duration-300 z-50">
                <div className="glass-panel p-3 border border-gold-400/30 shadow-2xl space-y-2 font-sans text-xs">
                  <div className="px-2 py-1.5 border-b border-wine-800">
                    <span className="font-serif text-sm text-champagne-50 block font-normal">{user.name}</span>
                    <span className="text-[10px] text-gold-400 uppercase tracking-wider block">{user.email}</span>
                  </div>
                  <Link
                    href="/dashboard"
                    className="block px-2 py-1.5 hover:bg-wine-900 text-champagne-200 hover:text-gold-200 transition-colors"
                  >
                    Dashboard & Saved Vault
                  </Link>
                  <Link
                    href="/concierge"
                    className="block px-2 py-1.5 hover:bg-wine-900 text-champagne-200 hover:text-gold-200 transition-colors"
                  >
                    AI Concierge Studio
                  </Link>
                  <button
                    onClick={handleLogoutRedirect}
                    className="w-full text-left px-2 py-1.5 border-t border-wine-800 text-rose-300 hover:text-rose-100 hover:bg-rose-950/40 flex items-center justify-between transition-colors mt-1"
                  >
                    <span>Sign Out</span>
                    <LogOut className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <Link href="/auth">
              <span className="text-xs text-champagne-200/80 hover:text-gold-300 tracking-widest uppercase transition-colors px-3 py-2">
                Sign In
              </span>
            </Link>
          )}

          <Link href="/concierge">
            <GoldButton size="sm" icon={<Sparkles className="w-3.5 h-3.5" />}>
              Start Concierge
            </GoldButton>
          </Link>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-champagne-100 p-2 focus:outline-none"
          aria-label="Toggle Navigation Menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6 text-gold-400" /> : <Menu className="w-6 h-6 text-gold-400" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-wine-950/95 border-b border-gold-500/30 px-6 py-6 space-y-4"
          >
            <Link
              href="/#about"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm tracking-widest text-champagne-100 uppercase py-2 border-b border-wine-800"
            >
              About CHARIS
            </Link>
            <Link
              href="/#how-it-works"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm tracking-widest text-champagne-100 uppercase py-2 border-b border-wine-800"
            >
              How it Works
            </Link>
            <Link
              href="/#experience"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm tracking-widest text-champagne-100 uppercase py-2 border-b border-wine-800"
            >
              Luxury Experience
            </Link>
            <Link
              href="/dashboard"
              onClick={() => setMobileMenuOpen(false)}
              className="block text-sm tracking-widest text-champagne-100 uppercase py-2 border-b border-wine-800"
            >
              Dashboard & Saved Gifts ({savedGifts.length})
            </Link>

            <div className="pt-2 flex flex-col gap-3">
              {!isAuthenticated ? (
                <Link href="/auth" onClick={() => setMobileMenuOpen(false)}>
                  <span className="block text-center text-xs tracking-widest uppercase text-champagne-200 py-3 border border-gold-500/30">
                    Sign In
                  </span>
                </Link>
              ) : (
                <button
                  onClick={() => {
                    handleLogoutRedirect();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full text-center text-xs tracking-widest uppercase text-rose-300 py-3 border border-rose-800/60 bg-rose-950/30 flex items-center justify-center gap-2"
                >
                  <LogOut className="w-4 h-4" />
                  Sign Out ({user?.name.split(" ")[0]})
                </button>
              )}
              <Link href="/concierge" onClick={() => setMobileMenuOpen(false)}>
                <GoldButton size="md" className="w-full" icon={<Sparkles className="w-4 h-4" />}>
                  Start Your Concierge
                </GoldButton>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
