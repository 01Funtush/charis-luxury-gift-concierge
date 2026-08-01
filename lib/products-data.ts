import { Product } from "@/types/product";

export const LUXURY_PRODUCTS: Product[] = [
  {
    id: "rolex-day-date-40",
    name: "Day-Date 40 Olive Green Dial",
    brand: "Rolex",
    price: 41500,
    currency: "USD",
    category: "Horology",
    subtitle: "18 ct Everose Gold with Fluted Bezel",
    description: "The ultimate timepiece of prestige. Features Rolex's distinctive olive green dial paired with an 18 ct Everose gold President bracelet and signature fluted bezel.",
    primaryImage: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1200&auto=format&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1547996160-81dfa63595aa?q=80&w=1200&auto=format&fit=crop"
    ],
    craftsmanship: {
      materials: ["18 ct Everose Gold", "Scratch-resistant Sapphire", "Olive Green Lacquer"],
      artisans: "Master Watchmakers in Geneva",
      origin: "Switzerland",
      hoursToCraft: 320
    },
    symbolism: {
      primaryMeaning: "Enduring Leadership & Sovereign Success",
      emotionalResonance: "An heirloom artifact commemorating monumental life achievements and timeless legacy.",
      heritageStory: "Worn by visionaries, head of states, and pioneers since its introduction in 1956."
    },
    packagingDetails: "Hand-lacquered green velvet display box with gold leaf monogramming and authenticity certificate.",
    estimatedDelivery: "Complimentary Armored Courier in 2-3 Business Days",
    badge: "Iconic Heirloom",
    targetProfile: {
      relationships: ["Spouse", "Father", "Business Partner", "Self"],
      occasions: ["Milestone Birthday", "Executive Promotion", "Anniversary", "Retirement"],
      personalities: ["Visionary", "Sophisticated", "Collector", "Ambitious"],
      minBudget: 25000,
      maxBudget: 100000
    },
    inStock: true
  },
  {
    id: "hermes-birkin-35-gold",
    name: "Birkin 35 Togo Gold Gold Hardware",
    brand: "Hermès",
    price: 24800,
    currency: "USD",
    category: "Leather Goods",
    subtitle: "Handcrafted Togo Calfskin with Gold Plated Hardware",
    description: "The pinnacle of leather artisanry. Created from supple Togo calfskin with signature saddle stitching and turn-lock clochette signature.",
    primaryImage: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=1200&auto=format&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=1200&auto=format&fit=crop"
    ],
    craftsmanship: {
      materials: ["Togo Calfskin", "24K Gold-Plated Brass Hardware", "Linen Thread"],
      artisans: "Single Master Artisan",
      origin: "Paris, France",
      hoursToCraft: 24
    },
    symbolism: {
      primaryMeaning: "Unrivaled Elegance & Timeless Artistry",
      emotionalResonance: "A sanctuary of personal style that matures with grace across generations.",
      heritageStory: "Inspired by Jane Birkin on a flight from Paris to London in 1984."
    },
    packagingDetails: "Signature Hermès orange box with silk ribbon, dust cover, and rain protector.",
    estimatedDelivery: "Concierge White-Glove Delivery in 1-2 Business Days",
    badge: "Ultra Exclusivity",
    targetProfile: {
      relationships: ["Spouse", "Mother", "Self"],
      occasions: ["Anniversary", "Milestone Birthday", "Mother's Day", "Special Celebration"],
      personalities: ["Connoisseur", "Fashion Icon", "Elegantly Discreet", "Art Collector"],
      minBudget: 15000,
      maxBudget: 50000
    },
    inStock: true
  },
  {
    id: "cartier-panthere-necklace",
    name: "Panthère de Cartier Necklace",
    brand: "Cartier",
    price: 36200,
    currency: "USD",
    category: "High Jewelry",
    subtitle: "18K Yellow Gold, Tsavorite Garnets, Onyx & Diamonds",
    description: "Cartier’s legendary panther motif sculpted in fluid 18K yellow gold, set with glowing tsavorite garnet eyes and onyx nose detail.",
    primaryImage: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=1200&auto=format&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=1200&auto=format&fit=crop"
    ],
    craftsmanship: {
      materials: ["18K Yellow Gold", "Tsavorite Garnets", "Onyx", "Brilliant-cut Diamonds"],
      artisans: "Cartier High Jewelry Studio",
      origin: "Paris, France",
      hoursToCraft: 180
    },
    symbolism: {
      primaryMeaning: "Fierce Grace, Sensuality & Magnetism",
      emotionalResonance: "A bold expression of devotion that commands presence and exudes mystery.",
      heritageStory: "First appearing in Cartier creations in 1914, championed by Jeanne Toussaint."
    },
    packagingDetails: "Guilloché red leather Cartier case tied with burgundy wax seal.",
    estimatedDelivery: "Insured Express Delivery in 2 Business Days",
    badge: "High Jewelry",
    targetProfile: {
      relationships: ["Spouse", "Partner"],
      occasions: ["Anniversary", "Valentine's Day", "Milestone Celebration"],
      personalities: ["Bold", "Glamorous", "Charismatic", "Romantic"],
      minBudget: 20000,
      maxBudget: 75000
    },
    inStock: true
  },
  {
    id: "montblanc-meisterstuck-solitaire",
    name: "Meisterstück Solitaire Calligraphy Gold Fountain Pen",
    brand: "Montblanc",
    price: 2450,
    currency: "USD",
    category: "Writing & Objets d'Art",
    subtitle: "Hand-burnished Gold Leaf Lacquer with 18K Flexible Nib",
    description: "An extraordinary writing instrument coated in real gold leaf lacquer under crystal clear resin, completed with a hand-carved 18K solid gold flexible nib.",
    primaryImage: "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?q=80&w=1200&auto=format&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?q=80&w=1200&auto=format&fit=crop"
    ],
    craftsmanship: {
      materials: ["24K Gold Leaf", "Precious Resin", "18K Gold Nib"],
      artisans: "Master Craftsmen in Hamburg",
      origin: "Germany",
      hoursToCraft: 45
    },
    symbolism: {
      primaryMeaning: "Power of the Written Word & Intellectual Legacy",
      emotionalResonance: "A catalyst for grand ideas, signing lifelong contracts and intimate correspondence.",
      heritageStory: "Celebrating 100 years of the iconic Meisterstück writing culture."
    },
    packagingDetails: "Black lacquered wooden presentation box with bottle of Royal Blue ink.",
    estimatedDelivery: "Complimentary Courier in 2-3 Business Days",
    badge: "Artisan Instrument",
    targetProfile: {
      relationships: ["Father", "Mentor", "Executive", "Spouse"],
      occasions: ["Promotion", "Graduation", "Book Publishing", "Retirement"],
      personalities: ["Intellectual", "Author", "Strategist", "Refined"],
      minBudget: 1500,
      maxBudget: 5000
    },
    inStock: true
  },
  {
    id: "creed-aventus-bespoke-flacon",
    name: "Creed Aventus 500ml Leather Flacon",
    brand: "Creed",
    price: 1350,
    currency: "USD",
    category: "Fragrance & Beauty",
    subtitle: "Hand-poured Millésime Fragrance in French Leather Case",
    description: "The ultimate sensual statement. A grand 500ml hand-blown glass decanter wrapped in hand-stitched French leather, housing Creed's legendary pineapple and birch scent.",
    primaryImage: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1200&auto=format&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1200&auto=format&fit=crop"
    ],
    craftsmanship: {
      materials: ["Hand-blown Glass", "French Calfskin", "Rare Botanical Oils"],
      artisans: "Master Perfumers in Fontainebleau",
      origin: "France",
      hoursToCraft: 30
    },
    symbolism: {
      primaryMeaning: "Triumphant Strength, Magnetism & Conquest",
      emotionalResonance: "An intoxicating scent signature that leaves an indelible aura of grandeur.",
      heritageStory: "Created to celebrate the strength and success of Emperor Napoleon."
    },
    packagingDetails: "Embossed gold crest luxury box with brass funnel and leather-bound atomizers.",
    estimatedDelivery: "Courier Express in 2 Business Days",
    badge: "Signature Scent",
    targetProfile: {
      relationships: ["Spouse", "Partner", "Self"],
      occasions: ["Birthday", "Anniversary", "Holiday Gift"],
      personalities: ["Confident", "Magnetic", "Dynamic", "Charismatic"],
      minBudget: 800,
      maxBudget: 3000
    },
    inStock: true
  },
  {
    id: "louis-vuitton-courrier-trunk",
    name: "Louis Vuitton Courrier Lozine 110 Trunk",
    brand: "Louis Vuitton",
    price: 42000,
    currency: "USD",
    category: "Leather Goods",
    subtitle: "Classic Monogram Canvas with Brass Hardware & Wood Framing",
    description: "The epitome of high luxury travel. Handcrafted poplar wood trunk covered in iconic Monogram canvas, trimmed with Lozine leather borders and solid brass locks.",
    primaryImage: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=1200&auto=format&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=1200&auto=format&fit=crop"
    ],
    craftsmanship: {
      materials: ["Poplar Wood", "Monogram Canvas", "Lozine Leather", "Solid Brass"],
      artisans: "Asnières-sur-Seine Historic Workshop",
      origin: "France",
      hoursToCraft: 220
    },
    symbolism: {
      primaryMeaning: "Art of Travel & Unrivaled Prestige",
      emotionalResonance: "A piece of living history that transforms any sanctuary into a palace of elegance.",
      heritageStory: "Created in the historic Asnières workshop where Louis Vuitton himself crafted trunks in 1859."
    },
    packagingDetails: "Custom protective velvet sheath and wooden crate transport.",
    estimatedDelivery: "Specialist Concierge Transport in 5-7 Days",
    badge: "Masterpiece Trunk",
    targetProfile: {
      relationships: ["Spouse", "Family", "Self"],
      occasions: ["Milestone Anniversary", "New Luxury Estate", "Lifetime Gift"],
      personalities: ["Art Collector", "World Traveler", "Esthete", "Legacy Creator"],
      minBudget: 30000,
      maxBudget: 100000
    },
    inStock: true
  },
  {
    id: "diptyque-le-grand-tour-candle",
    name: "Diptyque Le Grand Tour Giant Carousel Candle",
    brand: "Diptyque",
    price: 480,
    currency: "USD",
    category: "Home & Living",
    subtitle: "1.5kg Scented Wax with Hand-Forged Gold Spinning Chandelier",
    description: "A grand olfactory piece. 1.5kg of perfumed vegetable wax housed in a hand-blown amber glass vessel, topped with a delicate gold carousel that spins from the warm candle flame.",
    primaryImage: "https://images.unsplash.com/photo-1603006905003-be475563bc59?q=80&w=1200&auto=format&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1603006905003-be475563bc59?q=80&w=1200&auto=format&fit=crop"
    ],
    craftsmanship: {
      materials: ["Hand-blown Glass", "Pure Essential Oils", "Gilded Brass Carousel"],
      artisans: "Master Chandlers in Paris",
      origin: "France",
      hoursToCraft: 15
    },
    symbolism: {
      primaryMeaning: "Warmth, Atmospheric Serenity & Intimate Magic",
      emotionalResonance: "Enchants evening conversations with soft candlelight glow and soothing aromatic scents.",
      heritageStory: "Diptyque’s iconic Boulevard Saint-Germain scents crafted since 1961."
    },
    packagingDetails: "Illustrative archival gift box with velvet ribbon and snuffer.",
    estimatedDelivery: "Express Courier in 2 Business Days",
    badge: "Atmospheric Luxury",
    targetProfile: {
      relationships: ["Friend", "Colleague", "Host", "Spouse"],
      occasions: ["Housewarming", "Dinner Party", "Holiday", "Thank You"],
      personalities: ["Interior Lover", "Hygge Enthusiast", "Hostess", "Sensory Artiste"],
      minBudget: 300,
      maxBudget: 1000
    },
    inStock: true
  },
  {
    id: "tiffany-hardwear-link-bracelet",
    name: "Tiffany HardWear Heavy Link Bracelet",
    brand: "Tiffany & Co.",
    price: 9800,
    currency: "USD",
    category: "High Jewelry",
    subtitle: "Solid 18K Gold Gauged Links with Hidden Clasp",
    description: "Embodying the vibrant energy and architecture of New York City. Heavy gauge 18K yellow gold links engineered for fluid movement and dramatic luxury shine.",
    primaryImage: "https://images.unsplash.com/photo-1611591475155-4286fa7c2e60?q=80&w=1200&auto=format&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1611591475155-4286fa7c2e60?q=80&w=1200&auto=format&fit=crop"
    ],
    craftsmanship: {
      materials: ["Solid 18K Yellow Gold"],
      artisans: "Tiffany Jewelry Workshop",
      origin: "New York, USA",
      hoursToCraft: 40
    },
    symbolism: {
      primaryMeaning: "Unshakable Strength & Modern Elegance",
      emotionalResonance: "A daily armor of refined power and unconditional affection.",
      heritageStory: "Derived from an archival 1971 unisex bracelet from the Tiffany archives."
    },
    packagingDetails: "Iconic Tiffany Blue Box® with satin ribbon and suede travel pouch.",
    estimatedDelivery: "Overnight Delivery Available",
    badge: "Modern Classic",
    targetProfile: {
      relationships: ["Spouse", "Partner", "Self", "Daughter"],
      occasions: ["Anniversary", "Birthday", "Major Achievement"],
      personalities: ["Modernist", "Chic", "Urbanite", "Independent"],
      minBudget: 5000,
      maxBudget: 15000
    },
    inStock: true
  },
  {
    id: "jo-malone-townhouse-diffuser",
    name: "Jo Malone Townhouse Porcelain Diffuser",
    brand: "Jo Malone",
    price: 220,
    currency: "USD",
    category: "Home & Living",
    subtitle: "Unglazed Bisque Porcelain Vessel with Wild Berry Scent",
    description: "Crafted in ceramic-rich Stoke-on-Trent. A delicate textured porcelain diffuser shaped like a Georgian townhouse that infuses rooms with scents of Wild Berry and Bramble.",
    primaryImage: "https://images.unsplash.com/photo-1547887537-6158d64c35b3?q=80&w=1200&auto=format&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1547887537-6158d64c35b3?q=80&w=1200&auto=format&fit=crop"
    ],
    craftsmanship: {
      materials: ["Bisque Porcelain", "Essential Oils", "Rattan Reeds"],
      artisans: "Ceramic Masters in Staffordshire",
      origin: "United Kingdom",
      hoursToCraft: 12
    },
    symbolism: {
      primaryMeaning: "Refined Hospitality & English Country Heritage",
      emotionalResonance: "Fills living spaces with subtle, welcoming fragrance notes of timeless peace.",
      heritageStory: "Inspired by the classic architecture of London's historic townhouses."
    },
    packagingDetails: "Cream gift box with black grosgrain ribbon.",
    estimatedDelivery: "Standard Express 2-3 Days",
    badge: "Bespoke Home",
    targetProfile: {
      relationships: ["Friend", "Mother", "Client", "Sibling"],
      occasions: ["Thank You", "Housewarming", "Birthday"],
      personalities: ["Host", "Minimalist", "Homeowner", "Thoughtful"],
      minBudget: 150,
      maxBudget: 500
    },
    inStock: true
  },
  {
    id: "dior-lady-dior-medium",
    name: "Lady Dior Medium Bag Cannage Calfskin",
    brand: "Dior",
    price: 6500,
    currency: "USD",
    category: "Leather Goods",
    subtitle: "Black Cannage Quilted Lambskin with Pale Gold Charms",
    description: "An architectural icon of haute couture. Crafted in black lambskin with emblematic Cannage quilting and 'D.I.O.R.' pale gold metal charms.",
    primaryImage: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?q=80&w=1200&auto=format&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?q=80&w=1200&auto=format&fit=crop"
    ],
    craftsmanship: {
      materials: ["Quilted Lambskin", "Pale Gold-Finish Metal"],
      artisans: "Dior Atelier Florence",
      origin: "Italy",
      hoursToCraft: 18
    },
    symbolism: {
      primaryMeaning: "Royal Sophistication & Parisian Romance",
      emotionalResonance: "A jewel of leather craftsmanship designed to elevate any evening attire.",
      heritageStory: "Gifted to Princess Diana in 1995, instantly becoming an international fashion symbol."
    },
    packagingDetails: "Dior white gift box with woven golden thread bee charm.",
    estimatedDelivery: "Insured Courier in 2 Days",
    badge: "Haute Couture",
    targetProfile: {
      relationships: ["Spouse", "Partner", "Mother"],
      occasions: ["Anniversary", "Valentine's Day", "Birthday"],
      personalities: ["Romantic", "Sophisticated", "Fashion Devotee"],
      minBudget: 4000,
      maxBudget: 12000
    },
    inStock: true
  },
  {
    id: "patek-nautilus-5711",
    name: "Patek Philippe Nautilus Rose Gold 5711/1R",
    brand: "Patek Philippe",
    price: 85000,
    currency: "USD",
    category: "Horology",
    subtitle: "18K Rose Gold with Brown Graduated Dial",
    description: "The holy grail of luxury sports watches. Featuring a porthole case design, horizontal embossed dial, and integrated rose gold bracelet.",
    primaryImage: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1200&auto=format&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1200&auto=format&fit=crop"
    ],
    craftsmanship: {
      materials: ["18K Rose Gold", "Sapphire Crystal Case Back"],
      artisans: "Patek Philippe Master Horologists",
      origin: "Geneva, Switzerland",
      hoursToCraft: 400
    },
    symbolism: {
      primaryMeaning: "You never actually own a Patek Philippe. You merely look after it for the next generation.",
      emotionalResonance: "The ultimate statement of refined taste and family legacy.",
      heritageStory: "Designed by Gérald Genta in 1976."
    },
    packagingDetails: "High-gloss mahogany winding box with archives extract.",
    estimatedDelivery: "Vault Delivery in 1-2 Business Days",
    badge: "Collector Grail",
    targetProfile: {
      relationships: ["Spouse", "Self", "Father"],
      occasions: ["Lifetime Achievement", "50th Birthday", "Milestone Anniversary"],
      personalities: ["Ultimate Connoisseur", "Investor", "Industrialist"],
      minBudget: 50000,
      maxBudget: 200000
    },
    inStock: true
  },
  {
    id: "dom-perignon-p2-rose",
    name: "Dom Pérignon Rosé Vintage P2 2004 Champagne",
    brand: "Dom Pérignon",
    price: 1450,
    currency: "USD",
    category: "Fine Spirits & Wine",
    subtitle: "Plenitude 2 Maturation - 15 Years on Lees",
    description: "A champagne of intense vitality. Aged for over 15 years in the Hautvillers cellars to reach its Second Plénitude of radiance.",
    primaryImage: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=1200&auto=format&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=1200&auto=format&fit=crop"
    ],
    craftsmanship: {
      materials: ["Grand Cru Pinot Noir & Chardonnay"],
      artisans: "Chef de Cave Vincent Chaperon",
      origin: "Épernay, France",
      hoursToCraft: 131400 // 15 years
    },
    symbolism: {
      primaryMeaning: "The Thrill of Passion & Peak Excellence",
      emotionalResonance: "Transforms celebratory toasts into unforgettable sensorium experiences.",
      heritageStory: "Named after the Benedictine monk who pioneered champagne craftsmanship."
    },
    packagingDetails: "Dark bronze metallic presentation coffin case.",
    estimatedDelivery: "Temperature-Controlled Overnight Courier",
    badge: "Vintage Reserve",
    targetProfile: {
      relationships: ["Spouse", "Host", "Business Executive"],
      occasions: ["New Year's Eve", "Wedding Anniversary", "Major Deal Closing"],
      personalities: ["Epicurean", "Celebratory", "Connoisseur"],
      minBudget: 1000,
      maxBudget: 4000
    },
    inStock: true
  },
  {
    id: "baccarat-rouge-540-crystal",
    name: "Maison Francis Kurkdjian Baccarat Rouge 540 Extra-Large Crystal Bottling",
    brand: "Maison Francis Kurkdjian",
    price: 950,
    currency: "USD",
    category: "Fragrance & Beauty",
    subtitle: "200ml Extrait de Parfum in Gilded Flacon",
    description: "Luminous and intense. An olfactory alchemy where breezy jasmine notes and radiant saffron carry ambergris mineral facets and cedarwood scents.",
    primaryImage: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=1200&auto=format&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=1200&auto=format&fit=crop"
    ],
    craftsmanship: {
      materials: ["Natural Ambergris", "Egyptian Jasmine", "Moroccan Bitter Almond"],
      artisans: "Francis Kurkdjian",
      origin: "Paris, France",
      hoursToCraft: 48
    },
    symbolism: {
      primaryMeaning: "Enchanting Allure & Radiant Light",
      emotionalResonance: "An invisible coat of confidence that captivates every room.",
      heritageStory: "Created to celebrate the 250th anniversary of Baccarat crystal glassworks."
    },
    packagingDetails: "Deep red and gold leaf box with hand-numbered certificate.",
    estimatedDelivery: "Courier Express 2 Days",
    badge: "Hypnotic Alchemy",
    targetProfile: {
      relationships: ["Spouse", "Partner", "Self"],
      occasions: ["Birthday", "Anniversary", "Holiday"],
      personalities: ["Sensual", "Trendsetter", "Sophisticated"],
      minBudget: 500,
      maxBudget: 2000
    },
    inStock: true
  },
  {
    id: "bottega-veneta-cabat-tote",
    name: "Bottega Veneta Mini Cabat Intrecciato Tote",
    brand: "Bottega Veneta",
    price: 5200,
    currency: "USD",
    category: "Leather Goods",
    subtitle: "Double-Face Intrecciato Fettuce Lambskin in Deep Burgundy",
    description: "Unbranded luxury at its finest. Hand-woven without lining so the interior is as flawless as the exterior.",
    primaryImage: "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=1200&auto=format&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1590874103328-eac38a683ce7?q=80&w=1200&auto=format&fit=crop"
    ],
    craftsmanship: {
      materials: ["Nappa Lambskin Leather"],
      artisans: "Master Weavers in Montebello Vicentino",
      origin: "Veneto, Italy",
      hoursToCraft: 16
    },
    symbolism: {
      primaryMeaning: "Quiet Luxury — When your own initials are enough",
      emotionalResonance: "Subtle craftsmanship that speaks volumes without logos.",
      heritageStory: "The signature Intrecciato technique created by Bottega Veneta in 1966."
    },
    packagingDetails: "Textured linen dustbag and green magnetic display box.",
    estimatedDelivery: "Courier 2 Days",
    badge: "Quiet Luxury",
    targetProfile: {
      relationships: ["Spouse", "Mother", "Partner"],
      occasions: ["Anniversary", "Birthday", "Executive Milestone"],
      personalities: ["Discreet", "Minimalist", "Connoisseur"],
      minBudget: 3500,
      maxBudget: 10000
    },
    inStock: true
  },
  {
    id: "baccarat-harmonie-whisky-set",
    name: "Baccarat Harmonie Crystal Whisky Decanter Set",
    brand: "Baccarat",
    price: 2800,
    currency: "USD",
    category: "Home & Living",
    subtitle: "Hand-Cut Clear Crystal Decanter with 4 Tumblers",
    description: "Crafted from pure lead crystal. Vertical parallel cuts carve light into glowing rays when fine spirits are poured inside.",
    primaryImage: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=1200&auto=format&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=1200&auto=format&fit=crop"
    ],
    craftsmanship: {
      materials: ["Full Lead Crystal"],
      artisans: "Meilleurs Ouvriers de France",
      origin: "Baccarat, France",
      hoursToCraft: 35
    },
    symbolism: {
      primaryMeaning: "Refined Comradeship & Illumination",
      emotionalResonance: "Elevates quiet fireside conversations into cherished life memories.",
      heritageStory: "Baccarat has crafted crystal for kings and emperors since 1764."
    },
    packagingDetails: "Baccarat crimson red padded velvet box.",
    estimatedDelivery: "Fragile Express Courier",
    badge: "Crystal Heritage",
    targetProfile: {
      relationships: ["Father", "Spouse", "Mentor", "Executive"],
      occasions: ["Retirement", "Promotion", "Housewarming", "Father's Day"],
      personalities: ["Whisky Enthusiast", "Host", "Traditionalist"],
      minBudget: 1500,
      maxBudget: 5000
    },
    inStock: true
  },
  {
    id: "hermes-cashmere-silk-shawl",
    name: "Hermès Grand Apparat Cashmere Silk Shawl 140",
    brand: "Hermès",
    price: 1475,
    currency: "USD",
    category: "Leather Goods",
    subtitle: "70% Cashmere, 30% Silk Hand-Rolled Edge Shawl",
    description: "Spun from delicate Mongolian cashmere and mulberry silk, hand-printed with 42 distinct color screens portraying equestrian ceremonial harness adornments.",
    primaryImage: "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?q=80&w=1200&auto=format&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?q=80&w=1200&auto=format&fit=crop"
    ],
    craftsmanship: {
      materials: ["Mongolian Cashmere", "Mulberry Silk"],
      artisans: "Silk Screen Masters in Lyon",
      origin: "France",
      hoursToCraft: 80
    },
    symbolism: {
      primaryMeaning: "Warm Embrace & Artistic Sophistication",
      emotionalResonance: "Wraps the wearer in cocooning comfort and vibrant artistic expression.",
      heritageStory: "Hermès silk printing process pioneered in Lyon in 1937."
    },
    packagingDetails: "Classic orange round hat box with silk bow.",
    estimatedDelivery: "Courier Express in 2 Days",
    badge: "Textile Art",
    targetProfile: {
      relationships: ["Mother", "Spouse", "Grandmother"],
      occasions: ["Birthday", "Mother's Day", "Holiday"],
      personalities: ["Artistic", "Elegant", "Sophisticated"],
      minBudget: 800,
      maxBudget: 3000
    },
    inStock: true
  },
  {
    id: "rolex-submariner-date",
    name: "Rolex Submariner Date Yellow Gold 126618LB",
    brand: "Rolex",
    price: 39000,
    currency: "USD",
    category: "Horology",
    subtitle: "18 ct Yellow Gold with Royal Blue Cerachrom Bezel",
    description: "The archetypal divers' watch in solid 18 ct yellow gold. Features a royal blue sunray dial and blue scratchproof ceramic bezel.",
    primaryImage: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?q=80&w=1200&auto=format&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1547996160-81dfa63595aa?q=80&w=1200&auto=format&fit=crop"
    ],
    craftsmanship: {
      materials: ["18 ct Yellow Gold", "Cerachrom Bezel", "Chromalight Display"],
      artisans: "Rolex Geneva Horologists",
      origin: "Switzerland",
      hoursToCraft: 250
    },
    symbolism: {
      primaryMeaning: "Mastery of the Elements & Courage",
      emotionalResonance: "A testament to resilience and adventurous ambition.",
      heritageStory: "Unveiled in 1953 as the first watch waterproof to 100 meters."
    },
    packagingDetails: "Rolex wooden display case with green leatherette outer.",
    estimatedDelivery: "Insured Armored Transport",
    badge: "Maritime Icon",
    targetProfile: {
      relationships: ["Spouse", "Father", "Self"],
      occasions: ["40th Birthday", "Executive Promotion", "Anniversary"],
      personalities: ["Adventurer", "Bold Leader", "Horology Collector"],
      minBudget: 25000,
      maxBudget: 60000
    },
    inStock: true
  },
  {
    id: "cartier-love-bracelet-diamond",
    name: "Cartier LOVE Bracelet 4 Diamonds",
    brand: "Cartier",
    price: 12400,
    currency: "USD",
    category: "High Jewelry",
    subtitle: "18K Yellow Gold set with 4 Brilliant-Cut Diamonds",
    description: "The global icon of eternal commitment. Locked onto the wrist with its functional gold screwdriver, symbolizing unbreakable devotion.",
    primaryImage: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=1200&auto=format&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?q=80&w=1200&auto=format&fit=crop"
    ],
    craftsmanship: {
      materials: ["18K Yellow Gold", "0.42ct Brilliant Diamonds"],
      artisans: "Cartier High Jewelry Master",
      origin: "Paris, France",
      hoursToCraft: 30
    },
    symbolism: {
      primaryMeaning: "Unconditional Love & Infinite Bond",
      emotionalResonance: "A physical lock of devotion worn day and night close to the heart.",
      heritageStory: "Created in New York in 1969 by Aldo Cipullo."
    },
    packagingDetails: "Red Cartier box with vermeil screwdriver key.",
    estimatedDelivery: "Insured Express 2 Days",
    badge: "Eternal Devotion",
    targetProfile: {
      relationships: ["Spouse", "Partner"],
      occasions: ["Anniversary", "Engagement", "Valentine's Day"],
      personalities: ["Romantic", "Hopeless Romantic", "Classicist"],
      minBudget: 8000,
      maxBudget: 20000
    },
    inStock: true
  },
  {
    id: "chateau-margaux-2015",
    name: "Château Margaux Premier Grand Cru Classé 2015 (Case of 3)",
    brand: "Château Margaux",
    price: 4950,
    currency: "USD",
    category: "Fine Spirits & Wine",
    subtitle: "Historic 2015 Vintage Bottling in Original Wooden Crate",
    description: "One of the greatest Bordeaux vintages of the century. Notes of blackcurrant, violet petals, graphite, and velvety tannins with 50+ year aging capacity.",
    primaryImage: "https://images.unsplash.com/photo-1558001373-7b93ee48ffa0?q=80&w=1200&auto=format&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1558001373-7b93ee48ffa0?q=80&w=1200&auto=format&fit=crop"
    ],
    craftsmanship: {
      materials: ["Cabernet Sauvignon, Merlot, Petit Verdot"],
      artisans: "Estate Winemaker Philippe Bascaules",
      origin: "Margaux, Bordeaux, France",
      hoursToCraft: 87600
    },
    symbolism: {
      primaryMeaning: "Aristocratic Refinement & Timeless Patience",
      emotionalResonance: "Celebrates milestones with liquid history that deepens in complexity over decades.",
      heritageStory: "Classified as Premier Grand Cru in the historic 1855 Bordeaux classification."
    },
    packagingDetails: "Château branded solid pine wood wine crate with iron branding mark.",
    estimatedDelivery: "Climate-Controlled Cellar Direct Courier",
    badge: "Cellar Benchmark",
    targetProfile: {
      relationships: ["Father", "Spouse", "Business Mentor", "Wine Collector"],
      occasions: ["Child's Birth Year", "Wedding", "50th Anniversary"],
      personalities: ["Sommelier Spirit", "Cellar Collector", "Epicurean"],
      minBudget: 3000,
      maxBudget: 10000
    },
    inStock: true
  },
  {
    id: "diptyque-hourglass-diffuser",
    name: "Diptyque Baies Hourglass Diffuser",
    brand: "Diptyque",
    price: 230,
    currency: "USD",
    category: "Home & Living",
    subtitle: "Gilded Brass & Glass Olfactory Hourglass",
    description: "A patented gravity diffuser. Turn the glass vessel to release a slow drip infusion of blackcurrant leaves and Bulgarian roses.",
    primaryImage: "https://images.unsplash.com/photo-1603006905003-be475563bc59?q=80&w=1200&auto=format&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1603006905003-be475563bc59?q=80&w=1200&auto=format&fit=crop"
    ],
    craftsmanship: {
      materials: ["Cold-molded Glass", "Perforated Brass"],
      artisans: "Diptyque Atelier",
      origin: "Paris, France",
      hoursToCraft: 10
    },
    symbolism: {
      primaryMeaning: "Savoring Time & Scented Serenity",
      emotionalResonance: "Turns the passage of time into a scented visual ritual.",
      heritageStory: "Pioneered by Diptyque to revolutionize ambient home fragrance."
    },
    packagingDetails: "Monogrammed black gift box with gold foil lettering.",
    estimatedDelivery: "Standard Express 2 Days",
    badge: "Sensory Ritual",
    targetProfile: {
      relationships: ["Friend", "Colleague", "Host"],
      occasions: ["Housewarming", "Thank You", "Birthday"],
      personalities: ["Design Lover", "Sensory Artiste", "Relaxed"],
      minBudget: 150,
      maxBudget: 400
    },
    inStock: true
  },
  {
    id: "steinway-spirio-piano-accessory",
    name: "Steinway & Sons Crown Jewel Ebony Metronome",
    brand: "Steinway & Sons",
    price: 1850,
    currency: "USD",
    category: "Writing & Objets d'Art",
    subtitle: "Hand-crafted Macassar Ebony & Precision Mechanical Movement",
    description: "Crafted by Steinway artisans from Macassar ebony wood used in concert grand pianos. Driven by a Swiss mechanical movement.",
    primaryImage: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?q=80&w=1200&auto=format&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?q=80&w=1200&auto=format&fit=crop"
    ],
    craftsmanship: {
      materials: ["Macassar Ebony", "Polished Brass Mechanism"],
      artisans: "Steinway Woodcrafters",
      origin: "Hamburg, Germany",
      hoursToCraft: 28
    },
    symbolism: {
      primaryMeaning: "Harmonic Precision & Musical Passion",
      emotionalResonance: "Imparts rhythmic poise to creative study and musical performance.",
      heritageStory: "Steinway has built the world's finest pianos since 1853."
    },
    packagingDetails: "Navy blue velvet-lined box with lyre brass badge.",
    estimatedDelivery: "Insured Express Courier",
    badge: "Acoustic Art",
    targetProfile: {
      relationships: ["Spouse", "Child", "Mentor", "Self"],
      occasions: ["Recital Success", "Graduation", "Milestone Birthday"],
      personalities: ["Musician", "Composer", "Classical Music Lover"],
      minBudget: 1000,
      maxBudget: 3500
    },
    inStock: true
  },
  {
    id: "creed-silver-mountain-water",
    name: "Creed Silver Mountain Water 250ml Flacon",
    brand: "Creed",
    price: 670,
    currency: "USD",
    category: "Fragrance & Beauty",
    subtitle: "Crisp Swiss Alpine Inspired Eau de Parfum",
    description: "Capturing the purity of roaring alpine streams. Crisp green tea, juicy blackcurrant, bergamot, and sandalwood scents.",
    primaryImage: "https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=1200&auto=format&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=1200&auto=format&fit=crop"
    ],
    craftsmanship: {
      materials: ["French Mountain Spring Water", "Bergamot & Green Tea Essences"],
      artisans: "Olivier Creed 6th Generation",
      origin: "France",
      hoursToCraft: 20
    },
    symbolism: {
      primaryMeaning: "Alpine Purity & Invigorating Clarity",
      emotionalResonance: "A refreshing breath of clarity that rejuvenates mind and spirit.",
      heritageStory: "Inspired by Olivier Creed’s passion for skiing in the Swiss Alps."
    },
    packagingDetails: "White frosted bottle with silver cap in crest presentation packaging.",
    estimatedDelivery: "Express Courier in 2 Days",
    badge: "Fresh Essence",
    targetProfile: {
      relationships: ["Spouse", "Brother", "Friend"],
      occasions: ["Summer Birthday", "Anniversary", "Holiday"],
      personalities: ["Active", "Nature Enthusiast", "Crisp Style"],
      minBudget: 400,
      maxBudget: 1200
    },
    inStock: true
  },
  {
    id: "montblanc-149-gold-plated",
    name: "Montblanc Meisterstück 149 Gold-Coated Fountain Pen",
    brand: "Montblanc",
    price: 1020,
    currency: "USD",
    category: "Writing & Objets d'Art",
    subtitle: "Deep Black Precious Resin with Hand-crafted Au750 Gold Nib",
    description: "The grandest fountain pen in writing history. Known as 'The Diplomat', featuring a heavy precious resin barrel and two-tone gold nib.",
    primaryImage: "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?q=80&w=1200&auto=format&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?q=80&w=1200&auto=format&fit=crop"
    ],
    craftsmanship: {
      materials: ["Deep Black Resin", "Au750 18K Solid Gold Nib"],
      artisans: "Hamburg Nib Craftsmen",
      origin: "Germany",
      hoursToCraft: 30
    },
    symbolism: {
      primaryMeaning: "Authoritative Thought & Heritage Signing",
      emotionalResonance: "An indispensable tool for signing life milestones and personal memoirs.",
      heritageStory: "First crafted in 1952, remaining unchanged as the benchmark writing instrument."
    },
    packagingDetails: "Classic Montblanc black gift box with guarantee booklet.",
    estimatedDelivery: "Express 2 Days",
    badge: "Diplomatic Classic",
    targetProfile: {
      relationships: ["Father", "Mentor", "Graduate", "Executive"],
      occasions: ["Bar Admission", "Promotion", "Retirement"],
      personalities: ["Traditionalist", "Scholar", "Leader"],
      minBudget: 800,
      maxBudget: 2500
    },
    inStock: true
  },
  {
    id: "jo-malone-myrrh-tonka-cologne-intense",
    name: "Jo Malone Myrrh & Tonka Cologne Intense 100ml",
    brand: "Jo Malone",
    price: 220,
    currency: "USD",
    category: "Fragrance & Beauty",
    subtitle: "Rich Namibian Myrrh with Warm Almond and Vanilla Tonka",
    description: "Rich, potent resin of the Namibian myrrh tree, combined with warm almond and lush vanilla notes of tonka bean.",
    primaryImage: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1200&auto=format&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1200&auto=format&fit=crop"
    ],
    craftsmanship: {
      materials: ["Omumbiri Myrrh", "Tonka Bean", "Lavender"],
      artisans: "Jo Malone Fragrance House",
      origin: "United Kingdom",
      hoursToCraft: 14
    },
    symbolism: {
      primaryMeaning: "Opulent Comfort & Sensual Warmth",
      emotionalResonance: "Envelops the senses in a golden aura of soothing warmth.",
      heritageStory: "Sourced sustainably in partnership with the local Namibian community."
    },
    packagingDetails: "Black Cologne Intense box tied with cream silk bow.",
    estimatedDelivery: "Standard Express 2 Days",
    badge: "Warm Sensual",
    targetProfile: {
      relationships: ["Spouse", "Partner", "Self"],
      occasions: ["Winter Holiday", "Anniversary", "Romantic Evening"],
      personalities: ["Warm", "Cozy", "Sensual"],
      minBudget: 150,
      maxBudget: 400
    },
    inStock: true
  },
  {
    id: "hermes-kelly-pocket-organizer",
    name: "Hermès Kelly Pocket Compact Wallet Epsom",
    brand: "Hermès",
    price: 1850,
    currency: "USD",
    category: "Leather Goods",
    subtitle: "Epsom Calfskin in Gold with Palladium Touret Clasp",
    description: "Featuring the iconic Kelly turn-lock closure on a compact pocket wallet crafted from scratch-resistant Epsom leather.",
    primaryImage: "https://images.unsplash.com/photo-1627123424574-724758594e93?q=80&w=1200&auto=format&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1627123424574-724758594e93?q=80&w=1200&auto=format&fit=crop"
    ],
    craftsmanship: {
      materials: ["Epsom Calfskin", "Palladium Plated Hardware"],
      artisans: "Hermès Leathercraft Studio",
      origin: "France",
      hoursToCraft: 12
    },
    symbolism: {
      primaryMeaning: "Daily Precision & Architectural Grace",
      emotionalResonance: "A touch of French leather heritage for everyday life.",
      heritageStory: "Derived from the historic Kelly bag designed in the 1930s."
    },
    packagingDetails: "Orange Hermès gift box with tissue wrapping.",
    estimatedDelivery: "Courier 2 Days",
    badge: "Daily Heritage",
    targetProfile: {
      relationships: ["Spouse", "Sister", "Self"],
      occasions: ["Birthday", "Promotion", "Holiday"],
      personalities: ["Organized", "Chic", "Practical Luxury"],
      minBudget: 1200,
      maxBudget: 3000
    },
    inStock: true
  },
  {
    id: "cartier-tank-louis",
    name: "Cartier Tank Louis Cartier Watch Large",
    brand: "Cartier",
    price: 13800,
    currency: "USD",
    category: "Horology",
    subtitle: "18K Rose Gold with Sapphire Cabochon Crown & Alligator Strap",
    description: "The pure rectangular timepiece created by Louis Cartier. Clean Roman numerals, blue sword hands, and ruby-hued alligator leather strap.",
    primaryImage: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1200&auto=format&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1200&auto=format&fit=crop"
    ],
    craftsmanship: {
      materials: ["18K Rose Gold", "Sapphire Cabochon", "Semi-mat Alligator"],
      artisans: "Cartier Horlogerie Switzerland",
      origin: "La Chaux-de-Fonds, Switzerland",
      hoursToCraft: 120
    },
    symbolism: {
      primaryMeaning: "Pure Aesthetic Harmony & Intellectual Elegance",
      emotionalResonance: "Sits weightlessly on the wrist, exuding quiet intellectual poise.",
      heritageStory: "Inspired by the architectural lines of military tanks in 1917."
    },
    packagingDetails: "Red Cartier box with gold motif stamp.",
    estimatedDelivery: "Insured Courier Express",
    badge: "Horological Poetry",
    targetProfile: {
      relationships: ["Spouse", "Self", "Father"],
      occasions: ["Anniversary", "Milestone Birthday", "Wedding"],
      personalities: ["Intellectual", "Artiste", "Minimalist"],
      minBudget: 10000,
      maxBudget: 25000
    },
    inStock: true
  },
  {
    id: "louis-vuitton-horizon-55",
    name: "Louis Vuitton Horizon 55 Monogram Eclipse Luggage",
    brand: "Louis Vuitton",
    price: 3600,
    currency: "USD",
    category: "Leather Goods",
    subtitle: "Marc Newson Design Ultra-light Cabin Suitcase",
    description: "Designed by industrial designer Marc Newson. Features an external cane structure providing a completely flat internal cabin.",
    primaryImage: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=1200&auto=format&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=1200&auto=format&fit=crop"
    ],
    craftsmanship: {
      materials: ["Monogram Eclipse Canvas", "Aluminum Hardware", "Cowhide Trim"],
      artisans: "Louis Vuitton Luggage Workshop",
      origin: "France",
      hoursToCraft: 22
    },
    symbolism: {
      primaryMeaning: "Seamless Journey & Modern Innovation",
      emotionalResonance: "Glides effortlessly through international departure lounges.",
      heritageStory: "Modern evolution of Louis Vuitton's 1854 trunk making innovation."
    },
    packagingDetails: "Dust cover and monogram gift box with lock keys.",
    estimatedDelivery: "Express Courier 2 Days",
    badge: "Modern Travel",
    targetProfile: {
      relationships: ["Spouse", "Partner", "Executive"],
      occasions: ["Honeymoon", "Milestone Travel", "Promotion"],
      personalities: ["Frequent Flyer", "Executive", "Design Aficionado"],
      minBudget: 2500,
      maxBudget: 6000
    },
    inStock: true
  },
  {
    id: "macallan-30-sherry-oak",
    name: "The Macallan 30 Year Old Sherry Oak Single Malt",
    brand: "The Macallan",
    price: 5400,
    currency: "USD",
    category: "Fine Spirits & Wine",
    subtitle: "Matured exclusively in hand-picked sherry seasoned oak casks",
    description: "A single malt scotch whisky of rich mahogany color. Flavors of rich dried fruits, orange clove, nutmeg, and smoked wood.",
    primaryImage: "https://images.unsplash.com/photo-1527281400683-1aae777175f8?q=80&w=1200&auto=format&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1527281400683-1aae777175f8?q=80&w=1200&auto=format&fit=crop"
    ],
    craftsmanship: {
      materials: ["Highland Malted Barley", "Jerez Sherry Oak Casks"],
      artisans: "Master Whisky Maker Kirsteen Campbell",
      origin: "Speyside, Scotland",
      hoursToCraft: 262800 // 30 years
    },
    symbolism: {
      primaryMeaning: "Maturation, Wisdom & Sublime Depth",
      emotionalResonance: "A liquid masterpiece to mark three decades of achievement.",
      heritageStory: "Distilled at The Macallan Easter Elchies estate since 1824."
    },
    packagingDetails: "Solid oak wooden display chest with silver latch.",
    estimatedDelivery: "Armored Beverage Express",
    badge: "Whisky Royalty",
    targetProfile: {
      relationships: ["Father", "Spouse", "Executive Mentor"],
      occasions: ["60th Birthday", "Retirement", "Legacy Milestone"],
      personalities: ["Connoisseur", "Whisky Aficionado", "Patron"],
      minBudget: 3500,
      maxBudget: 12000
    },
    inStock: true
  },
  {
    id: "tiffany-victoria-diamond-pendant",
    name: "Tiffany Victoria Vine Pendant in Platinum",
    brand: "Tiffany & Co.",
    price: 8600,
    currency: "USD",
    category: "High Jewelry",
    subtitle: "Marquise and Round Brilliant Diamonds in Platinum",
    description: "Inspired by the organic patterns of delicate vines. Marquise diamonds sparkle with intense fire on a fluid platinum chain.",
    primaryImage: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=1200&auto=format&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=1200&auto=format&fit=crop"
    ],
    craftsmanship: {
      materials: ["Platinum 950", "1.12ct Total Marquise Diamonds"],
      artisans: "Tiffany Custom Setting Studio",
      origin: "New York, USA",
      hoursToCraft: 32
    },
    symbolism: {
      primaryMeaning: "Radiant Growth, Vitality & Pure Light",
      emotionalResonance: "Catches candlelight to illuminate intimate romantic dinners.",
      heritageStory: "The Victoria collection features Tiffany's distinctive marquise diamond cuts."
    },
    packagingDetails: "Classic Tiffany Blue Box® in velvet display casing.",
    estimatedDelivery: "Insured Overnight Delivery",
    badge: "Botanical Sparkle",
    targetProfile: {
      relationships: ["Spouse", "Fiancée", "Partner"],
      occasions: ["Wedding Anniversary", "Birthday", "Valentine's Day"],
      personalities: ["Romantic", "Gentle", "Graceful"],
      minBudget: 5000,
      maxBudget: 15000
    },
    inStock: true
  },
  {
    id: "dior-sauvage-elixir-crystal",
    name: "Dior Sauvage Elixir Baccarat Limited Edition Crystal Flacon",
    brand: "Dior",
    price: 1900,
    currency: "USD",
    category: "Fragrance & Beauty",
    subtitle: "Concentrated Elixir in Hand-Blown Baccarat Black Crystal",
    description: "An extraordinarily concentrated fragrance infused with spicy lavender, licorice notes, and sweet woods in a numbered black crystal decanter.",
    primaryImage: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=1200&auto=format&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=1200&auto=format&fit=crop"
    ],
    craftsmanship: {
      materials: ["Baccarat Black Crystal", "Nyons Organic Lavender"],
      artisans: "François Demachy",
      origin: "Grasse & Baccarat, France",
      hoursToCraft: 40
    },
    symbolism: {
      primaryMeaning: "Wild Instinct & Nocturnal Raw Power",
      emotionalResonance: "An intoxicating scent trail that evokes moonlight over desert canyons.",
      heritageStory: "Combining Dior fragrance craft with Baccarat 250-year glassblowing tradition."
    },
    packagingDetails: "Wooden lacquered presentation box with brass plate.",
    estimatedDelivery: "Express Courier in 2 Days",
    badge: "Limited Decanter",
    targetProfile: {
      relationships: ["Spouse", "Partner", "Self"],
      occasions: ["Birthday", "Milestone", "Holiday"],
      personalities: ["Bold", "Magnetic", "Enigmatic"],
      minBudget: 1200,
      maxBudget: 3500
    },
    inStock: true
  },
  {
    id: "chopard-happy-sport-watch",
    name: "Chopard Happy Sport Automatic 33mm",
    brand: "Chopard",
    price: 7800,
    currency: "USD",
    category: "Horology",
    subtitle: "Lucent Steel & 18K Rose Gold with 5 Dancing Diamonds",
    description: "Featuring five free-floating diamonds that dance between two sapphire crystals above a mother-of-pearl dial.",
    primaryImage: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1200&auto=format&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1200&auto=format&fit=crop"
    ],
    craftsmanship: {
      materials: ["Lucent Steel", "18K Rose Gold", "0.25ct Dancing Diamonds"],
      artisans: "Chopard Watchmakers in Fleurier",
      origin: "Switzerland",
      hoursToCraft: 85
    },
    symbolism: {
      primaryMeaning: "Joyful Freedom & Uninhibited Elegance",
      emotionalResonance: "Twirling diamonds bring a daily smile with every motion of the wrist.",
      heritageStory: "Created by Caroline Scheufele in 1993: 'Diamonds are happier when they are free.'"
    },
    packagingDetails: "Chopard navy box with certificate of authenticity.",
    estimatedDelivery: "Insured Express Courier",
    badge: "Dancing Joy",
    targetProfile: {
      relationships: ["Spouse", "Daughter", "Partner"],
      occasions: ["Birthday", "Graduation", "Anniversary"],
      personalities: ["Playful", "Joyful", "Charming"],
      minBudget: 5000,
      maxBudget: 12000
    },
    inStock: true
  },
  {
    id: "bang-olufsen-beolab-28",
    name: "Bang & Olufsen Beolab 28 Hi-Fi Wireless Speakers",
    brand: "Bang & Olufsen",
    price: 16500,
    currency: "USD",
    category: "Home & Living",
    subtitle: "Smoked Oak Wood Covers with Custom Anodized Aluminum Base",
    description: "An architectural pair of wireless floor-standing speakers. Motorized wooden louvres open gracefully when music starts playing.",
    primaryImage: "https://images.unsplash.com/photo-1545454675-3531b543be5d?q=80&w=1200&auto=format&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1545454675-3531b543be5d?q=80&w=1200&auto=format&fit=crop"
    ],
    craftsmanship: {
      materials: ["Danish Smoked Oak", "Anodized Aluminum", "Kvadrat Fabric"],
      artisans: "Acoustic Engineers in Struer",
      origin: "Denmark",
      hoursToCraft: 60
    },
    symbolism: {
      primaryMeaning: "Sonic Perfection & Kinetic Sculptural Beauty",
      emotionalResonance: "Fills living spaces with studio-grade sound and mesmerizes guests with opening wood louvres.",
      heritageStory: "B&O acoustic craftsmanship established in Struer Denmark in 1925."
    },
    packagingDetails: "Dual flight crates with professional installation service included.",
    estimatedDelivery: "Concierge Delivery & Setup in 3-5 Days",
    badge: "Kinetic Acoustics",
    targetProfile: {
      relationships: ["Spouse", "Self", "Executive Partner"],
      occasions: ["Estate Completion", "Milestone Birthday", "Retirement"],
      personalities: ["Audiophile", "Architect", "Design Perfectionist"],
      minBudget: 10000,
      maxBudget: 30000
    },
    inStock: true
  },
  {
    id: "rimowa-classic-cabin-silver",
    name: "RIMOWA Classic Cabin Aluminum Suitcase",
    brand: "RIMOWA",
    price: 1525,
    currency: "USD",
    category: "Leather Goods",
    subtitle: "High-grade Anodized Aluminum with Leather Handles",
    description: "Designed for discerning travelers. Iconic grooved aluminum shell with hand-stitched leather corner accents and TSA-approved locks.",
    primaryImage: "https://images.unsplash.com/photo-1565026057447-b88ef43e5933?q=80&w=1200&auto=format&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1565026057447-b88ef43e5933?q=80&w=1200&auto=format&fit=crop"
    ],
    craftsmanship: {
      materials: ["Anodized Aluminum Alloy", "Full-Grain Italian Leather"],
      artisans: "Cologne Metal Artisans",
      origin: "Germany",
      hoursToCraft: 18
    },
    symbolism: {
      primaryMeaning: "Unbreakable Endurance & Purposeful Travel",
      emotionalResonance: "Collects scratch patina and travel stamps like a badge of worldly honor.",
      heritageStory: "Engineered in Cologne since 1898, inspired by pioneer aviation aircraft."
    },
    packagingDetails: "RIMOWA signature dust sheath and leather luggage tag.",
    estimatedDelivery: "Express Courier 2 Days",
    badge: "Aviation Heritage",
    targetProfile: {
      relationships: ["Spouse", "Brother", "Colleague", "Self"],
      occasions: ["Graduation", "Promotion", "Bon Voyage"],
      personalities: ["Traveler", "Minimalist", "Pragmatist"],
      minBudget: 1000,
      maxBudget: 3000
    },
    inStock: true
  },
  {
    id: "goyard-st-louis-gm",
    name: "Goyard Saint Louis GM Tote Bag",
    brand: "Goyard",
    price: 2150,
    currency: "USD",
    category: "Leather Goods",
    subtitle: "Hand-painted Goyardine Canvas with Chevron Pattern",
    description: "Reversible lightweight tote bag made from natural hemp, cotton, and linen Goyardine canvas with detachable interior pochette.",
    primaryImage: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=1200&auto=format&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=1200&auto=format&fit=crop"
    ],
    craftsmanship: {
      materials: ["Goyardine Hemp-Cotton Canvas", "Chevroches Calfskin"],
      artisans: "Maison Goyard Paris",
      origin: "France",
      hoursToCraft: 14
    },
    symbolism: {
      primaryMeaning: "Understated Aristocracy & Artistic Utility",
      emotionalResonance: "Effortlessly elegant from Côte d'Azur beaches to Paris strolls.",
      heritageStory: "Maison Goyard was founded in 1853, predating Louis Vuitton by one year."
    },
    packagingDetails: "Yellow Goyard tissue box with ribbon.",
    estimatedDelivery: "Express Courier in 2 Days",
    badge: "Cult Classic",
    targetProfile: {
      relationships: ["Spouse", "Mother", "Partner"],
      occasions: ["Summer Vacation", "Mother's Day", "Birthday"],
      personalities: ["Discreet Connoisseur", "Chic Mother", "Resort Lover"],
      minBudget: 1500,
      maxBudget: 4000
    },
    inStock: true
  },
  {
    id: "grand-seiko-snowflake-sbga211",
    name: "Grand Seiko Heritage Snowflake SBGA211",
    brand: "Grand Seiko",
    price: 6200,
    currency: "USD",
    category: "Horology",
    subtitle: "High-Intensity Titanium with Spring Drive 9R65 Movement",
    description: "Capturing the texture of fresh snow on the Shinshu mountains. Powered by Grand Seiko's revolutionary Spring Drive movement with smooth gliding blue second hand.",
    primaryImage: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1200&auto=format&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1200&auto=format&fit=crop"
    ],
    craftsmanship: {
      materials: ["Zaratsu Polished Titanium", "Dual-Curved Sapphire"],
      artisans: "Shinshu Watch Studio",
      origin: "Nagano, Japan",
      hoursToCraft: 90
    },
    symbolism: {
      primaryMeaning: "Nature's Serenity & Horological Perfection",
      emotionalResonance: "Watch the glide second hand move without ticking noise, reflecting pure inner calm.",
      heritageStory: "Zaratsu hand-polishing creates mirror surfaces free from optical distortion."
    },
    packagingDetails: "Handmade Japanese paper box with dark blue cloth pouch.",
    estimatedDelivery: "Insured Express Courier",
    badge: "Zaratsu Polished",
    targetProfile: {
      relationships: ["Spouse", "Self", "Brother"],
      occasions: ["Birthday", "Career Triumph", "Anniversary"],
      personalities: ["Purist", "Engineering Mind", "Quiet Esthete"],
      minBudget: 4500,
      maxBudget: 10000
    },
    inStock: true
  },
  {
    id: "diptyque-philosykos-eau-de-parfum",
    name: "Diptyque Philosykos Eau de Parfum 75ml",
    brand: "Diptyque",
    price: 230,
    currency: "USD",
    category: "Fragrance & Beauty",
    subtitle: "Greens of Fig Tree Leaves, White Wood & Milky Sap",
    description: "An ode to the entire fig tree. Fresh green leaves, warm bark, and milky fig fruit inspired by hot summer strolls in Mount Pelion, Greece.",
    primaryImage: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=1200&auto=format&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?q=80&w=1200&auto=format&fit=crop"
    ],
    craftsmanship: {
      materials: ["Fig Leaf Absolute", "Cedarwood", "Black Pepper"],
      artisans: "Olivia Giacobetti",
      origin: "Paris, France",
      hoursToCraft: 12
    },
    symbolism: {
      primaryMeaning: "Mediterranean Sunshine & Poetic Nostalgia",
      emotionalResonance: "Transports thoughts to sun-drenched Greek orchards surrounded by sea breeze.",
      heritageStory: "Philosykos means 'friend of the fig tree' in Greek."
    },
    packagingDetails: "Iconic oval labeled box with tissue wrap.",
    estimatedDelivery: "Standard Express 2 Days",
    badge: "Poetic Botanical",
    targetProfile: {
      relationships: ["Friend", "Partner", "Self"],
      occasions: ["Summer Gift", "Birthday", "Just Because"],
      personalities: ["Poetic", "Nature Lover", "Bohemian Chic"],
      minBudget: 150,
      maxBudget: 400
    },
    inStock: true
  },
  {
    id: "cartier-santos-de-cartier-cufflinks",
    name: "Santos de Cartier Cufflinks in Sterling Silver & Palladium",
    brand: "Cartier",
    price: 850,
    currency: "USD",
    category: "High Jewelry",
    subtitle: "Sterling Silver with Palladium Finish & Screw Motifs",
    description: "Clean masculine elegance. Sterling silver cufflinks showcasing Cartier's iconic screw heads from the Santos watch collection.",
    primaryImage: "https://images.unsplash.com/photo-1611591475155-4286fa7c2e60?q=80&w=1200&auto=format&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1611591475155-4286fa7c2e60?q=80&w=1200&auto=format&fit=crop"
    ],
    craftsmanship: {
      materials: ["925 Sterling Silver", "Palladium Plating"],
      artisans: "Cartier Paris Studio",
      origin: "France",
      hoursToCraft: 15
    },
    symbolism: {
      primaryMeaning: "Architectural Precision & Executive Command",
      emotionalResonance: "Refines suit cuffs for pivotal negotiations and gala galas.",
      heritageStory: "Inspired by pioneer aviator Alberto Santos-Dumont in 1904."
    },
    packagingDetails: "Red Cartier wax-sealed box.",
    estimatedDelivery: "Express Courier 2 Days",
    badge: "Executive Seal",
    targetProfile: {
      relationships: ["Father", "Spouse", "Groom", "Executive"],
      occasions: ["Wedding", "Promotion", "Father's Day"],
      personalities: ["Sartorialist", "Executive", "Gentleman"],
      minBudget: 600,
      maxBudget: 2000
    },
    inStock: true
  },
  {
    id: "le-creuset-signature-cocotte-gold",
    name: "Le Creuset Enameled Cast Iron Signature Cocotte 6.7L Burgundy",
    brand: "Le Creuset",
    price: 460,
    currency: "USD",
    category: "Home & Living",
    subtitle: "Rhône Deep Wine Red Enamel with 24K Gold Knob",
    description: "The crown jewel of French culinary arts. Hand-cast iron coated in rich deep burgundy enamel, topped with a solid 24K gold-plated lid knob.",
    primaryImage: "https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?q=80&w=1200&auto=format&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1584269600464-37b1b58a9fe7?q=80&w=1200&auto=format&fit=crop"
    ],
    craftsmanship: {
      materials: ["Cast Iron", "Vitreous Enamel", "24K Gold Plated Stainless Steel"],
      artisans: "Master Molders in Fresnoy-le-Grand",
      origin: "France",
      hoursToCraft: 20
    },
    symbolism: {
      primaryMeaning: "Nourishing Comfort & Hearth Hospitality",
      emotionalResonance: "Gathers family around comforting homemade stews for generations.",
      heritageStory: "Cast in sand molds since 1925, each piece is uniquely individual."
    },
    packagingDetails: "French flagship gift box with care brochure.",
    estimatedDelivery: "Heavy Freight Express 2-3 Days",
    badge: "Culinary Heirloom",
    targetProfile: {
      relationships: ["Spouse", "Mother", "Newlyweds"],
      occasions: ["Wedding", "Housewarming", "Holiday Cooking"],
      personalities: ["Chef at Heart", "Family Center", "Gourmet Host"],
      minBudget: 300,
      maxBudget: 800
    },
    inStock: true
  },
  {
    id: "lalique-zeila-panther-crystal",
    name: "Lalique Zeila Panther Crystal Sculpture",
    brand: "Lalique",
    price: 2600,
    currency: "USD",
    category: "Writing & Objets d'Art",
    subtitle: "Hand-cut Satin-Finished and Polished Clear Crystal",
    description: "Designed by Marie-Claude Lalique in 1989. Captures a panther crouched to pounce, adorned with powerful muscle lines and satin crystal spots.",
    primaryImage: "https://images.unsplash.com/photo-1579783902614-a3fb3927b675?q=80&w=1200&auto=format&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1579783902614-a3fb3927b675?q=80&w=1200&auto=format&fit=crop"
    ],
    craftsmanship: {
      materials: ["Lalique Pure Crystal"],
      artisans: "Master Glassmakers in Wingen-sur-Moder",
      origin: "Alsace, France",
      hoursToCraft: 45
    },
    symbolism: {
      primaryMeaning: "Silent Power, Instinct & Sculptural Majesty",
      emotionalResonance: "A dramatic centerpiece for executive desks and private libraries.",
      heritageStory: "René Lalique revolutionized Art Nouveau glass artistry in the 1890s."
    },
    packagingDetails: "Lalique blue silk-lined chest.",
    estimatedDelivery: "White-Glove Fragile Express",
    badge: "Sculptural Crystal",
    targetProfile: {
      relationships: ["Father", "Spouse", "Executive", "Collector"],
      occasions: ["Corporate Milestone", "Retirement", "Anniversary"],
      personalities: ["Art Collector", "Power Player", "Aesthete"],
      minBudget: 1800,
      maxBudget: 6000
    },
    inStock: true
  },
  {
    id: "smythson-soho-leather-diary",
    name: "Smythson Soho Leather Weekly Diary 2026",
    brand: "Smythson",
    price: 395,
    currency: "USD",
    category: "Writing & Objets d'Art",
    subtitle: "Panama Featherweight Feather-Blue Gilded Edge Paper",
    description: "Bound in crossgrain lambskin leather. Filled with Smythson's signature watermarked featherweight blue paper and gilded edges.",
    primaryImage: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=1200&auto=format&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?q=80&w=1200&auto=format&fit=crop"
    ],
    craftsmanship: {
      materials: ["Panama Crossgrain Leather", "Smythson Blue Paper"],
      artisans: "Royal Warrant Bookbinders",
      origin: "United Kingdom",
      hoursToCraft: 8
    },
    symbolism: {
      primaryMeaning: "Intention, Organization & Mindful Future Planning",
      emotionalResonance: "Turns daily scheduling into a tactile pleasure of royal prestige.",
      heritageStory: "Smythson has held four Royal Warrants since 1964."
    },
    packagingDetails: "Nile blue box with gold foil logo.",
    estimatedDelivery: "Express Courier 2 Days",
    badge: "Royal Warrant",
    targetProfile: {
      relationships: ["Spouse", "Colleague", "Friend"],
      occasions: ["New Year", "Promotion", "Birthday"],
      personalities: ["Planner", "Organized", "Traditionalist"],
      minBudget: 250,
      maxBudget: 600
    },
    inStock: true
  },
  {
    id: "saint-laurent-le-5-a-7-bag",
    name: "Saint Laurent Le 5 À 7 Shoulder Bag in Smooth Leather",
    brand: "Saint Laurent",
    price: 2400,
    currency: "USD",
    category: "Leather Goods",
    subtitle: "Black Smooth Calfskin with Bronze YSL Hook Closure",
    description: "Sleek hobo shoulder bag with signature tab closure featuring the interlocking metal YSL monogram badge.",
    primaryImage: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?q=80&w=1200&auto=format&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?q=80&w=1200&auto=format&fit=crop"
    ],
    craftsmanship: {
      materials: ["Smooth Calfskin", "Bronze-toned Metal Hardware"],
      artisans: "Saint Laurent Atelier",
      origin: "Italy",
      hoursToCraft: 14
    },
    symbolism: {
      primaryMeaning: "Sensual Freedom & Parisian Evening Glamour",
      emotionalResonance: "Transition naturally from afternoon cocktails to late night galas.",
      heritageStory: "Named after the French expression for romantic late-afternoon rendezvous."
    },
    packagingDetails: "Black Saint Laurent dustbag and magnetic box.",
    estimatedDelivery: "Express Courier 2 Days",
    badge: "Night Glamour",
    targetProfile: {
      relationships: ["Spouse", "Partner", "Self"],
      occasions: ["Anniversary", "Birthday", "Romantic Trip"],
      personalities: ["Glamorous", "Trendy", "Confident"],
      minBudget: 1800,
      maxBudget: 4500
    },
    inStock: true
  },
  {
    id: "penhaligons-lord-george-eau-de-parfum",
    name: "Penhaligon's The Tragedy of Lord George Eau de Parfum",
    brand: "Penhaligon's",
    price: 315,
    currency: "USD",
    category: "Fragrance & Beauty",
    subtitle: "Port Wine, Shaving Soap, Tonka Bean & Stag Head Stopper",
    description: "A fragrance of aristocratic dignity. Warm brandy, amber, tonka bean, and shaving soap topped with a heavy polished brass stag head stopper.",
    primaryImage: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1200&auto=format&fit=crop",
    galleryImages: [
      "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=1200&auto=format&fit=crop"
    ],
    craftsmanship: {
      materials: ["Polished Brass Head", "Brandy & Tonka Absolute"],
      artisans: "Alberto Morillas",
      origin: "United Kingdom",
      hoursToCraft: 16
    },
    symbolism: {
      primaryMeaning: "Noble Tradition & Wit",
      emotionalResonance: "Adds a touch of theatrical British eccentricity to modern grooming.",
      heritageStory: "Part of Penhaligon's Portraits collection satirizing Victorian aristocracy."
    },
    packagingDetails: "Illustrative storybook box with ribbon latch.",
    estimatedDelivery: "Express Courier 2 Days",
    badge: "Eccentric Aristocrat",
    targetProfile: {
      relationships: ["Spouse", "Father", "Brother"],
      occasions: ["Birthday", "Holiday", "Anniversary"],
      personalities: ["Witty", "Gentleman", "Storyteller"],
      minBudget: 250,
      maxBudget: 600
    },
    inStock: true
  }
];
