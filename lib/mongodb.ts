import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;

interface GlobalMongoose {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

declare global {
  // eslint-disable-next-line no-var
  var mongoose: GlobalMongoose | undefined;
}

let cached: GlobalMongoose = global.mongoose || { conn: null, promise: null };

if (!global.mongoose) {
  global.mongoose = cached;
}

export async function connectToDatabase() {
  if (!MONGODB_URI) {
    // If no URI is provided, log fallback mode
    return null;
  }

  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
    };

    cached.promise = mongoose.connect(MONGODB_URI, opts).then((m) => m);
  }

  try {
    cached.conn = await cached.promise;
  } catch (e) {
    cached.promise = null;
    console.warn("MongoDB connection failed, falling back to in-memory store:", e);
    return null;
  }

  return cached.conn;
}

// In-Memory Database Fallback for instant zero-config prototype runtime
class InMemoryDatabase {
  private users: Map<string, any> = new Map();
  private consultations: Map<string, any> = new Map();
  private savedGifts: Map<string, any> = new Map();
  private messages: Map<string, any> = new Map();

  constructor() {
    // Seed initial demo user
    this.users.set("user-prive-01", {
      id: "user-prive-01",
      name: "Victoria Sterling",
      email: "victoria.sterling@charis.luxury",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop",
      membershipTier: "Privé",
      joinedDate: "2024-01-15",
    });
  }

  // User Methods
  getUser(id: string) { return this.users.get(id) || null; }
  saveUser(user: any) { this.users.set(user.id, user); return user; }

  // Consultation History
  getConsultations(userId: string) {
    return Array.from(this.consultations.values())
      .filter(c => c.userId === userId || !userId)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  getConsultation(id: string) { return this.consultations.get(id) || null; }
  saveConsultation(session: any) { this.consultations.set(session.id, session); return session; }

  // Saved Gifts
  getSavedGifts(userId: string) {
    return Array.from(this.savedGifts.values())
      .filter(g => g.userId === userId || !userId);
  }
  
  saveGift(gift: any) { this.savedGifts.set(gift.id, gift); return gift; }
  removeGift(giftId: string) { this.savedGifts.delete(giftId); return true; }
}

export const inMemoryDb = new InMemoryDatabase();
