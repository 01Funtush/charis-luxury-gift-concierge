import { Product } from "./product";
import { ConsultationSession, GiftMessage } from "./consultation";

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  membershipTier: "Member" | "Privé" | "Atelier Sovereign";
  joinedDate: string;
}

export interface SavedGift {
  id: string;
  product: Product;
  savedAt: string;
  notes?: string;
  giftMessage?: GiftMessage;
}

export interface UserState {
  user: UserProfile | null;
  isAuthenticated: boolean;
  savedGifts: SavedGift[];
  consultationHistory: ConsultationSession[];
  theme: "dark" | "light";
}
