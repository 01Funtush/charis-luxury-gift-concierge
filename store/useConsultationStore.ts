import { create } from "zustand";
import { Message, ConsultationContext, ContextScore } from "@/types/consultation";
import { ProductRecommendation } from "@/types/product";
import { evaluateContextScore, generateConciergeResponse, generateRecommendations } from "@/lib/ai-engine";
import { useUserStore } from "./useUserStore";

interface ConsultationStoreState {
  sessionId: string;
  messages: Message[];
  context: ConsultationContext;
  contextScore: ContextScore;
  recommendations: ProductRecommendation[];
  isThinking: boolean;
  isComplete: boolean;
  activeOptions: string[];

  // Actions
  startNewConsultation: () => void;
  sendMessage: (text: string) => Promise<void>;
  selectOption: (optionText: string) => Promise<void>;
}

export const useConsultationStore = create<ConsultationStoreState>((set, get) => ({
  sessionId: `session-${Date.now()}`,
  messages: [
    {
      id: "msg-welcome",
      role: "assistant",
      content: "Welcome to CHARIS. I am your private luxury gift concierge. To begin curating an extraordinary gesture, whom are we honoring today?",
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      suggestedOptions: ["My Spouse / Partner", "My Father", "My Mother", "An Executive Colleague", "A Close Friend"],
    },
  ],
  context: {},
  contextScore: {
    recipient: false,
    relationship: false,
    occasion: false,
    budget: false,
    personality: false,
    interests: false,
    emotionalImpact: false,
    overallScore: 0,
  },
  recommendations: [],
  isThinking: false,
  isComplete: false,
  activeOptions: ["My Spouse / Partner", "My Father", "My Mother", "An Executive Colleague", "A Close Friend"],

  startNewConsultation: () => {
    const newSessionId = `session-${Date.now()}`;
    const initialMessage: Message = {
      id: `msg-${Date.now()}`,
      role: "assistant",
      content: "Welcome to CHARIS. I am your private luxury gift concierge. To begin curating an extraordinary gesture, whom are we honoring today?",
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      suggestedOptions: ["My Spouse / Partner", "My Father", "My Mother", "An Executive Colleague", "A Close Friend"],
    };

    set({
      sessionId: newSessionId,
      messages: [initialMessage],
      context: {},
      contextScore: evaluateContextScore({}),
      recommendations: [],
      isThinking: false,
      isComplete: false,
      activeOptions: initialMessage.suggestedOptions || [],
    });
  },

  sendMessage: async (text: string) => {
    if (!text.trim() || get().isThinking) return;

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      role: "user",
      content: text.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    const updatedMessages = [...get().messages, userMsg];
    set({
      messages: updatedMessages,
      isThinking: true,
      activeOptions: [],
    });

    // Simulate AI thinking and typewriter response
    setTimeout(async () => {
      const response = await generateConciergeResponse(updatedMessages, get().context);
      const assistantMsg: Message = {
        id: `assistant-${Date.now()}`,
        role: "assistant",
        content: response.text,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        suggestedOptions: response.options,
      };

      const newScore = evaluateContextScore(response.updatedContext);
      let recs: ProductRecommendation[] = get().recommendations;
      let completeStatus = response.isComplete || newScore.overallScore >= 80;

      if (completeStatus && recs.length === 0) {
        recs = generateRecommendations(response.updatedContext);
      }

      set({
        messages: [...updatedMessages, assistantMsg],
        context: response.updatedContext,
        contextScore: newScore,
        recommendations: recs,
        isThinking: false,
        isComplete: completeStatus,
        activeOptions: response.options || [],
      });

      // Save consultation session to user history
      useUserStore.getState().addConsultationToHistory({
        id: get().sessionId,
        title: response.updatedContext.occasion 
          ? `${response.updatedContext.recipient || "Gift"} – ${response.updatedContext.occasion}` 
          : "Bespoke Consultation",
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        status: completeStatus ? "completed" : "in_progress",
        messages: [...updatedMessages, assistantMsg],
        context: response.updatedContext,
        contextScore: newScore,
        recommendations: recs,
      });
    }, 1200);
  },

  selectOption: async (optionText: string) => {
    await get().sendMessage(optionText);
  },
}));
