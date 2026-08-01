import { create } from "zustand";
import { persist } from "zustand/middleware";
import { UserProfile, SavedGift } from "@/types/user";
import { ConsultationSession } from "@/types/consultation";
import { Product } from "@/types/product";

interface UserState {
  user: UserProfile | null;
  isAuthenticated: boolean;
  savedGifts: SavedGift[];
  consultationHistory: ConsultationSession[];
  
  // Actions
  loginAsGuest: () => void;
  loginWithEmail: (email: string, name: string) => void;
  loginWithGoogle: () => void;
  logout: () => void;
  
  saveGift: (product: Product, notes?: string) => void;
  removeSavedGift: (productId: string) => void;
  isGiftSaved: (productId: string) => boolean;
  
  addConsultationToHistory: (session: ConsultationSession) => void;
}

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      savedGifts: [],
      consultationHistory: [],

      loginAsGuest: () => {
        const guestUser: UserProfile = {
          id: `guest-${Date.now()}`,
          name: "Honored Guest",
          email: "guest@charis.luxury",
          avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop",
          membershipTier: "Privé",
          joinedDate: new Date().toISOString().split("T")[0],
        };
        set({ user: guestUser, isAuthenticated: true });
      },

      loginWithEmail: (email: string, name: string) => {
        const user: UserProfile = {
          id: `user-${Date.now()}`,
          name: name || "Distinguished Member",
          email,
          avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop",
          membershipTier: "Privé",
          joinedDate: new Date().toISOString().split("T")[0],
        };
        set({ user, isAuthenticated: true });
      },

      loginWithGoogle: () => {
        const googleUser: UserProfile = {
          id: `google-${Date.now()}`,
          name: "Eleanor Vance",
          email: "eleanor.vance@gmail.com",
          avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop",
          membershipTier: "Atelier Sovereign",
          joinedDate: new Date().toISOString().split("T")[0],
        };
        set({ user: googleUser, isAuthenticated: true });
      },

      logout: () => {
        set({ user: null, isAuthenticated: false });
      },

      saveGift: (product: Product, notes?: string) => {
        const current = get().savedGifts;
        if (current.some((item) => item.product.id === product.id)) return;

        const newSaved: SavedGift = {
          id: `saved-${Date.now()}`,
          product,
          savedAt: new Date().toISOString(),
          notes: notes || "Curated during CHARIS Consultation",
        };
        set({ savedGifts: [newSaved, ...current] });
      },

      removeSavedGift: (productId: string) => {
        set({ savedGifts: get().savedGifts.filter((g) => g.product.id !== productId) });
      },

      isGiftSaved: (productId: string) => {
        return get().savedGifts.some((g) => g.product.id === productId);
      },

      addConsultationToHistory: (session: ConsultationSession) => {
        const filtered = get().consultationHistory.filter((s) => s.id !== session.id);
        set({ consultationHistory: [session, ...filtered] });
      },
    }),
    {
      name: "charis-user-storage",
    }
  )
);
