import { Message, ContextScore, ConsultationContext, GiftMessageTone } from "@/types/consultation";
import { Product, ProductRecommendation } from "@/types/product";
import { LUXURY_PRODUCTS } from "./products-data";
import { CHARIS_SYSTEM_PROMPT, CHARIS_GIFT_MESSAGE_PROMPT } from "./prompts";

const OLLAMA_HOST = process.env.OLLAMA_HOST || "http://localhost:11434";
const OLLAMA_MODEL = process.env.OLLAMA_MODEL || "qwen2.5";

// Evaluates the current state of information gathered
export function evaluateContextScore(context: ConsultationContext): ContextScore {
  const hasRecipient = !!context.recipient;
  const hasRelationship = !!context.relationship;
  const hasOccasion = !!context.occasion;
  const hasBudget = !!context.budget || !!context.minBudget;
  const hasPersonality = (context.personality && context.personality.length > 0) || false;
  const hasInterests = (context.interests && context.interests.length > 0) || false;
  const hasEmotionalImpact = !!context.emotionalImpact || !!context.luxuryPreference;

  let points = 0;
  if (hasRecipient) points += 20;
  if (hasRelationship) points += 20;
  if (hasOccasion) points += 20;
  if (hasBudget) points += 15;
  if (hasPersonality) points += 10;
  if (hasInterests) points += 10;
  if (hasEmotionalImpact) points += 5;

  return {
    recipient: hasRecipient,
    relationship: hasRelationship,
    occasion: hasOccasion,
    budget: hasBudget,
    personality: hasPersonality,
    interests: hasInterests,
    emotionalImpact: hasEmotionalImpact,
    overallScore: Math.min(points, 100),
  };
}

// Extracted Intent Parser from User Messages
export function extractContextFromMessages(messages: Message[]): ConsultationContext {
  const context: ConsultationContext = {
    personality: [],
    interests: [],
  };

  const fullText = messages
    .filter((m) => m.role === "user")
    .map((m) => m.content.toLowerCase())
    .join(" ");

  // Recipient matching
  if (fullText.includes("wife") || fullText.includes("husband") || fullText.includes("spouse") || fullText.includes("partner")) {
    context.recipient = fullText.includes("wife") ? "Wife" : fullText.includes("husband") ? "Husband" : "Spouse";
    context.relationship = "Spouse / Life Partner";
  } else if (fullText.includes("father") || fullText.includes("dad")) {
    context.recipient = "Father";
    context.relationship = "Father";
  } else if (fullText.includes("mother") || fullText.includes("mom")) {
    context.recipient = "Mother";
    context.relationship = "Mother";
  } else if (fullText.includes("friend") || fullText.includes("best friend")) {
    context.recipient = "Close Friend";
    context.relationship = "Close Friend";
  } else if (fullText.includes("colleague") || fullText.includes("boss") || fullText.includes("executive") || fullText.includes("mentor")) {
    context.recipient = "Executive Mentor";
    context.relationship = "Professional Mentor";
  }

  // Occasion matching
  if (fullText.includes("anniversary")) context.occasion = "Wedding Anniversary";
  else if (fullText.includes("birthday") || fullText.includes("50th") || fullText.includes("40th")) context.occasion = "Milestone Birthday";
  else if (fullText.includes("promotion") || fullText.includes("executive")) context.occasion = "Executive Promotion";
  else if (fullText.includes("wedding")) context.occasion = "Wedding Celebration";
  else if (fullText.includes("retirement")) context.occasion = "Retirement Honor";
  else if (fullText.includes("housewarming") || fullText.includes("estate")) context.occasion = "New Home / Estate";

  // Budget matching
  if (fullText.includes("100k") || fullText.includes("50k") || fullText.includes("above 25,000") || fullText.includes("ultra luxury")) {
    context.budget = "Over $25,000";
    context.minBudget = 25000;
    context.maxBudget = 100000;
  } else if (fullText.includes("10,000") || fullText.includes("15,000") || fullText.includes("5,000") || fullText.includes("10k") || fullText.includes("5k")) {
    context.budget = "$5,000 – $25,000";
    context.minBudget = 5000;
    context.maxBudget = 25000;
  } else if (fullText.includes("1,000") || fullText.includes("2,000") || fullText.includes("3,000") || fullText.includes("1k")) {
    context.budget = "$1,000 – $5,000";
    context.minBudget = 1000;
    context.maxBudget = 5000;
  } else if (fullText.includes("under 1000") || fullText.includes("500")) {
    context.budget = "Under $1,000";
    context.minBudget = 200;
    context.maxBudget = 1000;
  }

  // Personality / Aesthetic matching
  if (fullText.includes("minimal") || fullText.includes("quiet luxury") || fullText.includes("understated")) {
    context.personality?.push("Minimalist", "Discreet");
    context.luxuryPreference = "Quiet Luxury";
  }
  if (fullText.includes("bold") || fullText.includes("glamorous") || fullText.includes("iconic")) {
    context.personality?.push("Bold", "Glamorous");
    context.luxuryPreference = "Iconic Prestige";
  }
  if (fullText.includes("watch") || fullText.includes("horology") || fullText.includes("timepiece")) {
    context.interests?.push("Horology", "Watches");
  }
  if (fullText.includes("wine") || fullText.includes("whisky") || fullText.includes("spirits") || fullText.includes("champagne")) {
    context.interests?.push("Fine Wine & Spirits");
  }
  if (fullText.includes("fashion") || fullText.includes("leather") || fullText.includes("handbag")) {
    context.interests?.push("Haute Leather Goods");
  }

  // Emotional Impact
  if (fullText.includes("awe") || fullText.includes("breathtaking") || fullText.includes("unforgettable")) {
    context.emotionalImpact = "Profound Awe & Wonder";
  } else if (fullText.includes("intimate") || fullText.includes("romantic") || fullText.includes("devotion")) {
    context.emotionalImpact = "Intimate Devotion";
  } else if (fullText.includes("respect") || fullText.includes("gratitude") || fullText.includes("honor")) {
    context.emotionalImpact = "Reverent Gratitude";
  }

  return context;
}

// Generates next conversational response from CHARIS AI Concierge
export async function generateConciergeResponse(
  messages: Message[],
  currentContext: ConsultationContext
): Promise<{ text: string; options?: string[]; updatedContext: ConsultationContext; isComplete: boolean }> {
  const context = { ...currentContext, ...extractContextFromMessages(messages) };
  const score = evaluateContextScore(context);

  // Try calling local Ollama if reachable
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 3000); // 3 sec connection probe

    const res = await fetch(`${OLLAMA_HOST}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: controller.signal,
      body: JSON.stringify({
        model: OLLAMA_MODEL,
        messages: [
          { role: "system", content: CHARIS_SYSTEM_PROMPT },
          ...messages.map((m) => ({ role: m.role, content: m.content })),
        ],
        stream: false,
      }),
    });
    clearTimeout(timeoutId);

    if (res.ok) {
      const data = await res.json();
      const text = data.message?.content || "";
      if (text) {
        return {
          text,
          updatedContext: context,
          isComplete: score.overallScore >= 75,
        };
      }
    }
  } catch (_err) {
    // Graceful fallback to CHARIS Heuristic Concierge Engine
  }

  // Fallback Engine with Conversational Intelligence Steps
  const userMessageCount = messages.filter((m) => m.role === "user").length;

  if (userMessageCount === 0) {
    return {
      text: "Welcome to CHARIS. I am your private gifting concierge. To begin curating an extraordinary gesture, whom are we honoring today?",
      options: ["My Spouse / Partner", "My Father", "My Mother", "An Executive Colleague", "A Close Friend"],
      updatedContext: context,
      isComplete: false,
    };
  }

  if (!context.recipient || !context.relationship) {
    return {
      text: "Splendid. Could you share the nature of your relationship and the special occasion we are commemorating?",
      options: ["Milestone Anniversary", "Significant Birthday", "Executive Promotion", "Expression of Deep Gratitude", "Wedding Celebration"],
      updatedContext: context,
      isComplete: false,
    };
  }

  if (!context.occasion) {
    return {
      text: `Honoring your ${context.recipient.toLowerCase()} is a noble gesture. What is the occasion or milestone that marks this occasion?`,
      options: ["Wedding Anniversary", "Milestone Birthday", "Executive Achievement", "Spontaneous Romance", "Housewarming"],
      updatedContext: context,
      isComplete: false,
    };
  }

  if (!context.budget) {
    return {
      text: "To tailor our selections with absolute precision, what investment range do you envision for this masterpiece?",
      options: ["Over $25,000 (Ultra Luxury)", "$5,000 – $25,000 (Haute Prestige)", "$1,000 – $5,000 (Bespoke Classic)", "Under $1,000 (Refined Gesture)"],
      updatedContext: context,
      isComplete: false,
    };
  }

  if (!context.luxuryPreference || (context.personality && context.personality.length === 0)) {
    return {
      text: `Which design philosophy best resonates with your ${context.recipient.toLowerCase()}'s personal style and essence?`,
      options: ["Understated Quiet Luxury", "Bold Iconic Prestige", "Artisan Heritage & Horology", "Sensory & High Gastronomy"],
      updatedContext: context,
      isComplete: false,
    };
  }

  if (!context.emotionalImpact) {
    return {
      text: "Lastly, what emotional impact do you desire them to feel upon unboxing this creation?",
      options: ["Profound Awe & Reverence", "Intimate Warmth & Devotion", "Triumphant Recognition", "Enchanting Delight"],
      updatedContext: context,
      isComplete: false,
    };
  }

  // Final Context Completion
  return {
    text: `Thank you for sharing these intimate details. I have synthesized your requirements: honoring your ${context.recipient} for a ${context.occasion} within the ${context.budget} tier. Allow me a moment to curate three bespoke recommendations from our private reserve.`,
    options: [],
    updatedContext: context,
    isComplete: true,
  };
}

// Generate 3-5 Product Recommendations based on synthesized context
export function generateRecommendations(context: ConsultationContext): ProductRecommendation[] {
  let candidates = [...LUXURY_PRODUCTS];

  // Filter by budget if provided
  if (context.minBudget !== undefined && context.maxBudget !== undefined) {
    const budgetFiltered = candidates.filter(
      (p) => p.price >= (context.minBudget || 0) * 0.7 && p.price <= (context.maxBudget || 100000) * 1.3
    );
    if (budgetFiltered.length >= 3) {
      candidates = budgetFiltered;
    }
  }

  // Score candidate items
  const scored = candidates.map((product) => {
    let score = 50;

    // Recipient & Relationship score
    if (context.recipient && product.targetProfile.relationships.some((r) => r.toLowerCase().includes(context.recipient!.toLowerCase()))) {
      score += 20;
    }

    // Occasion score
    if (context.occasion && product.targetProfile.occasions.some((o) => o.toLowerCase().includes(context.occasion!.toLowerCase()))) {
      score += 20;
    }

    // Aesthetic match
    if (context.luxuryPreference) {
      if (context.luxuryPreference.includes("Quiet") && (product.badge?.includes("Quiet") || product.brand === "Hermès" || product.brand === "Bottega Veneta" || product.brand === "Grand Seiko")) {
        score += 15;
      }
      if (context.luxuryPreference.includes("Prestige") && (product.brand === "Rolex" || product.brand === "Patek Philippe" || product.brand === "Cartier" || product.brand === "Louis Vuitton")) {
        score += 15;
      }
    }

    return { product, score };
  });

  // Sort descending by score
  scored.sort((a, b) => b.score - a.score);

  // Return top 3 candidates with custom rationale
  return scored.slice(0, 3).map((item) => {
    const p = item.product;
    return {
      product: p,
      recommendationReason: {
        whySelected: `Selected specifically for your ${context.recipient || "recipient"} to commemorate their ${context.occasion || "milestone"}. Its ${p.craftsmanship.artisans} origin and ${p.craftsmanship.materials.join(", ")} align seamlessly with your vision.`,
        emotionalImpact: p.symbolism.emotionalResonance,
        luxuryStory: p.symbolism.heritageStory,
        matchScore: Math.min(98, item.score + Math.floor(Math.random() * 5)),
      },
    };
  });
}

// Generate AI Gift Message
export async function generateGiftMessage(
  recipientName: string,
  senderName: string,
  occasion: string,
  tone: GiftMessageTone
): Promise<string> {
  const tonesMap: Record<GiftMessageTone, string> = {
    Elegant: `To my dearest ${recipientName},\n\nOn this occasion of ${occasion}, may this token serve as a timeless testament to the grace, beauty, and wisdom you bring into my world.\n\nWith everlasting admiration,\n${senderName}`,
    Romantic: `My darling ${recipientName},\n\nEvery day with you is a gift beyond measure. On our ${occasion}, I offer this gift as a small mirror to the boundless love and devotion I carry for you.\n\nForever yours,\n${senderName}`,
    Formal: `Dear ${recipientName},\n\nIn celebration of your monumental ${occasion}, please accept this expression of utmost esteem and warm congratulations for your continued achievements.\n\nWith warm regards,\n${senderName}`,
    Warm: `Dearest ${recipientName},\n\nThinking of you on your ${occasion}! May your days be filled with endless joy, laughter, and light. Thank you for being such a wonderful presence in my life.\n\nWarmest affection,\n${senderName}`,
    Friendly: `Happy ${occasion}, ${recipientName}!\n\nHere’s to celebrating you and all the incredible memories we've shared. Hope this brings a bright smile to your day!\n\nCheers,\n${senderName}`,
    Luxury: `To ${recipientName},\n\nAn extraordinary gift for an extraordinary individual. May this piece accompany your journey with sovereign distinction and lasting legacy.\n\nWith highest compliments,\n${senderName}`,
  };

  return tonesMap[tone] || tonesMap.Elegant;
}
