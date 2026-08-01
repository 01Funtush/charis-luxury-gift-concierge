# CHARIS – Luxury AI Gift Concierge

> **CHARIS** is an AI-powered luxury gifting concierge engineered to deliver bespoke, conversational gift discovery inspired by world-renowned haute couture and horology houses (Rolex, Hermès, Cartier, Montblanc, Patek Philippe, Dior, Creed, Baccarat).

---

## Technical Stack

- **Frontend**: Next.js 15 (App Router), React 19, TypeScript (Strict Mode)
- **Styling**: Tailwind CSS, Deep Wine & Burgundy Palette (`#1A030A`, `#2A0812`, `#3B0B19`), Luxury Gold Accents (`#D4AF37`, `#E5C158`), Glassmorphism
- **Animations**: Framer Motion (Page transitions, typewriter streaming, card reveals, floating elements)
- **Icons**: Lucide React
- **State Management**: Zustand with persistent storage for auth, active consultation context, and saved gift vault
- **AI Architecture**: Integrated Ollama API (`http://localhost:11434`) supporting open-source LLMs (Qwen2.5, Mistral, Gemma, Phi, DeepSeek) + CHARIS Heuristic Concierge Fallback Engine
- **Database**: MongoDB (Mongoose ORM) with in-memory zero-config fallback store

---

## System Architecture

```
                                  ┌───────────────────────────────┐
                                  │      CHARIS Next.js 15 App    │
                                  └───────────────┬───────────────┘
                                                  │
                 ┌────────────────────────────────┴────────────────────────────────┐
                 │                                                                 │
                 ▼                                                                 ▼
   ┌───────────────────────────┐                                     ┌───────────────────────────┐
   │     Frontend Client       │                                     │      Backend API Layer    │
   │  - Conversational Studio  │                                     │  - /api/chat              │
   │  - Bespoke Message Cards  │                                     │  - /api/recommendations   │
   │  - Product Detail Modals  │                                     │  - /api/products          │
   │  - Member Dashboard       │                                     │  - /api/history           │
   └─────────────┬─────────────┘                                     └─────────────┬─────────────┘
                 │                                                                 │
                 ▼                                                                 ▼
   ┌───────────────────────────┐                                     ┌───────────────────────────┐
   │     Zustand Store         │                                     │  AI Concierge Services    │
   │  - User Session           │                                     │  - Ollama Local LLM API   │
   │  - Context Score Meter    │                                     │  - Prompt Synthesis       │
   │  - Saved Gifts Vault      │                                     │  - Heuristic Engine       │
   └───────────────────────────┘                                     └───────────────────────────┘
```

---

## Getting Started

### 1. Installation

Install all required dependencies:

```bash
npm install
```

### 2. Running Locally

Launch the Next.js development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view CHARIS.

---

## Environment Variables (Optional)

Create a `.env.local` file in the root directory if configuring external MongoDB or custom Ollama hosts:

```env
# Optional MongoDB URI (Falls back to zero-config in-memory store if omitted)
MONGODB_URI=mongodb://localhost:27017/charis

# Optional Ollama Configuration (Defaults to http://localhost:11434 and qwen2.5)
OLLAMA_HOST=http://localhost:11434
OLLAMA_MODEL=qwen2.5
```

---

## Open-Source LLM Integration (Ollama)

CHARIS is built without proprietary OpenAI dependencies. It directly queries Ollama running open-source models:

- **Qwen2.5** (Preferred)
- **Mistral**
- **Gemma**
- **Phi-3**
- **DeepSeek-R1**

To run with Ollama locally:
1. Install Ollama from [ollama.com](https://ollama.com).
2. Run `ollama pull qwen2.5`.
3. Ensure Ollama is running (`ollama serve`).

*Note: If Ollama is not detected, CHARIS automatically routes requests through its built-in rule-based concierge engine, ensuring 100% reliable execution in any environment.*

---

## Features

1. **Luxury Editorial Design**: Deep wine backgrounds, gold borders, glassmorphism, Cormorant Garamond typography.
2. **Conversational Consultation**: Asks 1 question at a time, evaluating 7 context dimensions without static forms.
3. **Synthesis Meter**: Real-time context score progress bar tracking information completeness.
4. **40 Curated Luxury Products**: Rich metadata covering Horology, High Jewelry, Leather Goods, Spirits, Fragrances, and Writing Instruments from Rolex, Hermès, Cartier, Patek Philippe, Montblanc, etc.
5. **3 Bespoke Recommendations**: Includes personalized rationale, emotional meaning, craftsmanship specs, packaging details, and estimated delivery timelines.
6. **AI Gift Message Workshop**: Custom card studio for drafting recipient gift cards in 6 distinct tones (Elegant, Romantic, Formal, Warm, Friendly, Luxury) with instant copy functionality.
7. **Privé Member Dashboard**: Save gifts to your private vault, review past consultations, and track member tier.
