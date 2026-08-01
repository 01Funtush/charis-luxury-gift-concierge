import { ProductRecommendation } from "./product";

export type MessageRole = "assistant" | "user" | "system";

export interface Message {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: string;
  suggestedOptions?: string[];
  isStreaming?: boolean;
}

export interface ContextScore {
  recipient: boolean;
  relationship: boolean;
  occasion: boolean;
  budget: boolean;
  personality: boolean;
  interests: boolean;
  emotionalImpact: boolean;
  overallScore: number; // 0 to 100
}

export interface ConsultationContext {
  recipient?: string;
  relationship?: string;
  occasion?: string;
  budget?: string;
  minBudget?: number;
  maxBudget?: number;
  personality?: string[];
  interests?: string[];
  luxuryPreference?: string;
  emotionalImpact?: string;
}

export interface ConsultationSession {
  id: string;
  title: string;
  createdAt: string;
  updatedAt: string;
  status: "in_progress" | "completed";
  messages: Message[];
  context: ConsultationContext;
  contextScore: ContextScore;
  recommendations: ProductRecommendation[];
}

export type GiftMessageTone = "Elegant" | "Romantic" | "Formal" | "Warm" | "Friendly" | "Luxury";

export interface GiftMessage {
  id: string;
  recipientName: string;
  senderName: string;
  occasion: string;
  tone: GiftMessageTone;
  content: string;
  createdAt: string;
}
