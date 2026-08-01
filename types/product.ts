export type ProductCategory = 
  | "Horology" 
  | "High Jewelry" 
  | "Leather Goods" 
  | "Fragrance & Beauty" 
  | "Fine Spirits & Wine" 
  | "Home & Living" 
  | "Writing & Objets d'Art";

export interface ProductCraftsmanship {
  materials: string[];
  artisans: string;
  origin: string;
  hoursToCraft: number;
}

export interface ProductSymbolism {
  primaryMeaning: string;
  emotionalResonance: string;
  heritageStory: string;
}

export interface TargetProfile {
  relationships: string[];
  occasions: string[];
  personalities: string[];
  minBudget: number;
  maxBudget: number;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  currency: string;
  category: ProductCategory;
  subtitle: string;
  description: string;
  primaryImage: string;
  galleryImages: string[];
  craftsmanship: ProductCraftsmanship;
  symbolism: ProductSymbolism;
  packagingDetails: string;
  estimatedDelivery: string;
  badge?: string;
  targetProfile: TargetProfile;
  inStock: boolean;
}

export interface RecommendationReason {
  whySelected: string;
  emotionalImpact: string;
  luxuryStory: string;
  matchScore: number; // 0 to 100
}

export interface ProductRecommendation {
  product: Product;
  recommendationReason: RecommendationReason;
}
