"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Sparkles, RefreshCw, Crown, MessageSquare, Shield } from "lucide-react";
import { useConsultationStore } from "@/store/useConsultationStore";
import { TypewriterText } from "../ui/TypewriterText";
import { ContextMeter } from "./ContextMeter";
import { RecommendationSection } from "../recommendations/RecommendationSection";

export const ChatInterface: React.FC = () => {
  const [inputText, setInputText] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const {
    messages,
    contextScore,
    isThinking,
    isComplete,
    activeOptions,
    recommendations,
    sendMessage,
    selectOption,
    startNewConsultation,
  } = useConsultationStore();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isThinking, recommendations]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim() || isThinking) return;
    const text = inputText;
    setInputText("");
    await sendMessage(text);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Top Header Bar with Context Meter */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-4 flex items-center justify-between lg:justify-start gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-wine-900 border border-gold-400/40 flex items-center justify-center text-gold-400 shadow-gold-sm">
              <Crown className="w-5 h-5" />
            </div>
            <div>
              <span className="font-serif text-xl text-champagne-50 tracking-wider font-light block">
                CHARIS Concierge
              </span>
              <span className="text-[10px] text-gold-400 uppercase tracking-widest block font-sans">
                Open-Source LLM Active
              </span>
            </div>
          </div>

          <button
            onClick={startNewConsultation}
            className="p-2 border border-gold-500/30 text-champagne-200 hover:text-gold-300 bg-wine-950 text-xs font-sans uppercase tracking-widest flex items-center gap-1.5 transition-colors"
            title="Start New Consultation"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Reset</span>
          </button>
        </div>

        <div className="lg:col-span-8">
          <ContextMeter score={contextScore} />
        </div>
      </div>

      {/* Main Conversation Window */}
      <div className="glass-panel border border-gold-400/30 shadow-2xl p-4 sm:p-8 min-h-[500px] flex flex-col justify-between relative overflow-hidden">
        {/* Messages List Timeline */}
        <div className="space-y-6 overflow-y-auto max-h-[600px] pr-2 scrollbar-thin">
          <AnimatePresence initial={false}>
            {messages.map((msg, index) => {
              const isAssistant = msg.role === "assistant";
              const isLastAssistant = isAssistant && index === messages.length - 1;

              return (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  className={`flex flex-col ${isAssistant ? "items-start" : "items-end"}`}
                >
                  <div className="flex items-center gap-2 mb-1 text-[10px] text-champagne-300/50 uppercase tracking-widest font-sans">
                    {isAssistant ? (
                      <>
                        <Sparkles className="w-3 h-3 text-gold-400" />
                        <span className="text-gold-400 font-medium">CHARIS AI</span>
                      </>
                    ) : (
                      <span>Honored Patron</span>
                    )}
                    <span>•</span>
                    <span>{msg.timestamp}</span>
                  </div>

                  <div
                    className={`max-w-2xl p-5 text-sm leading-relaxed rounded-none font-sans ${
                      isAssistant
                        ? "bg-wine-900/80 border-l-2 border-gold-400 text-champagne-50 shadow-wine-card"
                        : "bg-gold-500/10 border border-gold-400/40 text-gold-100 self-end"
                    }`}
                  >
                    {isLastAssistant ? (
                      <TypewriterText text={msg.content} speed={14} />
                    ) : (
                      <p className="whitespace-pre-line">{msg.content}</p>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>

          {/* AI Thinking Indicator */}
          {isThinking && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex items-center gap-3 p-4 bg-wine-900/40 border-l-2 border-gold-400 text-gold-300 text-xs font-sans italic"
            >
              <Sparkles className="w-4 h-4 text-gold-400 animate-spin" />
              <span>CHARIS is synthesizing context and evaluating reserve items...</span>
            </motion.div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Option Pills (1-Click Responses) */}
        {!isComplete && activeOptions.length > 0 && !isThinking && (
          <div className="pt-6 space-y-2 border-t border-wine-800/80 mt-6">
            <span className="text-[10px] uppercase tracking-widest text-gold-400 font-sans block">
              Suggested Quick Responses
            </span>
            <div className="flex flex-wrap gap-2">
              {activeOptions.map((opt, idx) => (
                <button
                  key={idx}
                  onClick={() => selectOption(opt)}
                  className="px-4 py-2 bg-wine-900/90 border border-gold-500/30 hover:border-gold-400 text-gold-200 hover:text-gold-100 hover:bg-gold-500/10 text-xs font-sans transition-all duration-300 shadow-sm"
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Custom Input Form */}
        {!isComplete && (
          <form onSubmit={handleSubmit} className="pt-4 flex gap-3 mt-4">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              disabled={isThinking}
              placeholder="Type your response or details here..."
              className="flex-1 bg-wine-950 border border-gold-500/30 px-5 py-3.5 text-sm text-champagne-50 placeholder:text-champagne-300/30 focus:outline-none focus:border-gold-400 font-sans"
            />
            <button
              type="submit"
              disabled={isThinking || !inputText.trim()}
              className="px-6 py-3.5 bg-gold-gradient text-wine-950 font-bold uppercase tracking-widest text-xs font-serif flex items-center gap-2 hover:brightness-110 disabled:opacity-50 transition-all shadow-gold-sm"
            >
              <Send className="w-4 h-4" />
              <span className="hidden sm:inline">Send</span>
            </button>
          </form>
        )}
      </div>

      {/* Recommendations Display once consultation context is complete */}
      {isComplete && recommendations.length > 0 && (
        <RecommendationSection recommendations={recommendations} />
      )}
    </div>
  );
};
