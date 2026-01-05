// Products data for beauty e-commerce

export const products = [
  // Shampoo Products
  {
    _id: 'shampoo-1',
    name: 'Organic Coconut Shampoo',
    category: 'shampoo',
    price: 299,
    originalPrice: 399,
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400',
    rating: 4.5,
    volume: '250ml',
    badge: 'Bestseller',
    details: '100% natural coconut extract for deep cleansing and nourishment',
    description: 'Our Organic Coconut Shampoo is enriched with natural coconut oil and extracts that deeply cleanse your hair while providing essential nutrients. Perfect for all hair types, it removes dirt and excess oil without stripping natural moisture.',
    benefits: ['Deep Cleansing', 'Natural Ingredients', 'Suitable for All Hair Types', 'No Parabens'],
    ingredients: 'Coconut Oil, Aloe Vera, Vitamin E, Natural Extracts',
    stock: 50,
    reviews: 125
  },
  {
    _id: 'shampoo-2',
    name: 'Keratin Repair Shampoo',
    category: 'shampoo',
    price: 449,
    originalPrice: 599,
    image: 'https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=400',
    rating: 4.7,
    volume: '300ml',
    badge: 'New',
    details: 'Professional keratin formula for damaged hair repair',
    description: 'Advanced keratin formula that repairs damaged hair from root to tip. Restores strength, shine, and manageability to your hair.',
    benefits: ['Repairs Damage', 'Adds Shine', 'Strengthens Hair', 'Professional Formula'],
    ingredients: 'Keratin, Argan Oil, Protein Complex, Vitamins',
    stock: 30,
    reviews: 89
  },
  {
    _id: 'shampoo-3',
    name: 'Anti-Dandruff Shampoo',
    category: 'shampoo',
    price: 349,
    originalPrice: 449,
    image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400',
    rating: 4.3,
    volume: '200ml',
    badge: 'Popular',
    details: 'Fights dandruff and soothes scalp irritation',
    description: 'Effective anti-dandruff formula that eliminates flakes and soothes scalp. Contains natural tea tree oil and zinc pyrithione.',
    benefits: ['Fights Dandruff', 'Soothes Scalp', 'Prevents Itching', 'Long-lasting Freshness'],
    ingredients: 'Tea Tree Oil, Zinc Pyrithione, Menthol, Natural Extracts',
    stock: 45,
    reviews: 156
  },
  {
    _id: 'shampoo-4',
    name: 'Volume Boost Shampoo',
    category: 'shampoo',
    price: 399,
    originalPrice: 499,
    image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=400',
    rating: 4.6,
    volume: '250ml',
    badge: null,
    details: 'Adds volume and body to fine, limp hair',
    description: 'Specially formulated to add volume and body to fine hair. Creates fuller, thicker-looking hair with every wash.',
    benefits: ['Adds Volume', 'Thickens Hair', 'Lightweight Formula', 'Long-lasting Hold'],
    ingredients: 'Biotin, Collagen, Natural Proteins, Volumizing Agents',
    stock: 40,
    reviews: 98
  },
  {
    _id: 'shampoo-5',
    name: 'Color Protect Shampoo',
    category: 'shampoo',
    price: 499,
    originalPrice: 649,
    image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=400',
    rating: 4.8,
    volume: '300ml',
    badge: 'Premium',
    details: 'Protects colored hair from fading and damage',
    description: 'Advanced color protection formula that locks in color vibrancy and prevents fading. Gentle on colored hair.',
    benefits: ['Color Protection', 'Prevents Fading', 'UV Protection', 'Gentle Formula'],
    ingredients: 'UV Filters, Color Lock Technology, Natural Oils, Antioxidants',
    stock: 25,
    reviews: 67
  },

  // Hair Oil Products
  {
    _id: 'oil-1',
    name: 'Coconut Hair Oil',
    category: 'hair-oil',
    price: 199,
    originalPrice: 299,
    image: 'https://images.unsplash.com/photo-1612817288484-6f916006741a?w=400',
    rating: 4.6,
    volume: '200ml',
    badge: 'Bestseller',
    details: 'Pure coconut oil for deep hair nourishment',
    description: '100% pure coconut oil extracted from fresh coconuts. Deeply nourishes hair, promotes growth, and prevents split ends.',
    benefits: ['Deep Nourishment', 'Hair Growth', 'Prevents Split Ends', 'Natural Moisture'],
    ingredients: '100% Pure Coconut Oil',
    stock: 60,
    reviews: 234
  },
  {
    _id: 'oil-2',
    name: 'Argan Oil Treatment',
    category: 'hair-oil',
    price: 599,
    originalPrice: 799,
    image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400',
    rating: 4.9,
    volume: '100ml',
    badge: 'Premium',
    details: 'Moroccan argan oil for luxurious hair care',
    description: 'Premium Moroccan argan oil that transforms dry, damaged hair into silky, smooth locks. Rich in vitamin E and antioxidants.',
    benefits: ['Intense Moisture', 'Repairs Damage', 'Adds Shine', 'Smooths Frizz'],
    ingredients: 'Pure Argan Oil, Vitamin E, Antioxidants',
    stock: 35,
    reviews: 145
  },
  {
    _id: 'oil-3',
    name: 'Amla Hair Oil',
    category: 'hair-oil',
    price: 249,
    originalPrice: 349,
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400',
    rating: 4.5,
    volume: '200ml',
    badge: 'Traditional',
    details: 'Traditional amla oil for hair growth and strength',
    description: 'Traditional formula with amla (Indian gooseberry) that promotes hair growth, prevents premature graying, and strengthens hair.',
    benefits: ['Hair Growth', 'Prevents Graying', 'Strengthens Hair', 'Traditional Formula'],
    ingredients: 'Amla Extract, Coconut Oil, Natural Herbs',
    stock: 50,
    reviews: 189
  },
  {
    _id: 'oil-4',
    name: 'Castor Oil',
    category: 'hair-oil',
    price: 179,
    originalPrice: 249,
    image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=400',
    rating: 4.4,
    volume: '200ml',
    badge: null,
    details: 'Pure castor oil for hair growth and thickness',
    description: 'Pure castor oil known for promoting hair growth and adding thickness. Rich in ricinoleic acid and omega-6 fatty acids.',
    benefits: ['Hair Growth', 'Adds Thickness', 'Natural Formula', 'Affordable'],
    ingredients: '100% Pure Castor Oil',
    stock: 55,
    reviews: 167
  },

  // Conditioner Products
  {
    _id: 'conditioner-1',
    name: 'Smooth & Silky Conditioner',
    category: 'conditioner',
    price: 349,
    originalPrice: 449,
    image: 'https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=400',
    rating: 4.7,
    volume: '250ml',
    badge: 'Bestseller',
    details: 'Makes hair smooth, silky, and manageable',
    description: 'Deep conditioning formula that transforms rough, tangled hair into smooth, silky locks. Easy to comb and style.',
    benefits: ['Smooth Hair', 'Easy Combing', 'Adds Shine', 'Detangles'],
    ingredients: 'Silicone, Natural Oils, Proteins, Moisturizers',
    stock: 45,
    reviews: 198
  },
  {
    _id: 'conditioner-2',
    name: 'Intensive Repair Conditioner',
    category: 'conditioner',
    price: 499,
    originalPrice: 649,
    image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=400',
    rating: 4.8,
    volume: '300ml',
    badge: 'Premium',
    details: 'Repairs severely damaged and frizzy hair',
    description: 'Intensive repair formula for severely damaged hair. Restores elasticity, reduces breakage, and repairs split ends.',
    benefits: ['Repairs Damage', 'Reduces Breakage', 'Restores Elasticity', 'Long-lasting'],
    ingredients: 'Keratin, Argan Oil, Protein Complex, Repair Agents',
    stock: 30,
    reviews: 112
  },
  {
    _id: 'conditioner-3',
    name: 'Volume Boost Conditioner',
    category: 'conditioner',
    price: 399,
    originalPrice: 499,
    image: 'https://images.unsplash.com/photo-1612817288484-6f916006741a?w=400',
    rating: 4.5,
    volume: '250ml',
    badge: null,
    details: 'Adds volume without weighing hair down',
    description: 'Lightweight formula that adds volume and body to fine hair without making it heavy or greasy.',
    benefits: ['Adds Volume', 'Lightweight', 'No Residue', 'Long-lasting Volume'],
    ingredients: 'Biotin, Volumizing Agents, Light Proteins',
    stock: 40,
    reviews: 87
  },

  // Hair Mask Products
  {
    _id: 'mask-1',
    name: 'Deep Conditioning Hair Mask',
    category: 'hair-mask',
    price: 599,
    originalPrice: 799,
    image: 'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=400',
    rating: 4.9,
    volume: '200ml',
    badge: 'Premium',
    details: 'Intensive deep conditioning treatment',
    description: 'Weekly deep conditioning mask that penetrates deep into hair shaft. Restores moisture, shine, and softness.',
    benefits: ['Deep Conditioning', 'Restores Moisture', 'Adds Shine', 'Weekly Treatment'],
    ingredients: 'Argan Oil, Shea Butter, Keratin, Natural Oils',
    stock: 25,
    reviews: 156
  },
  {
    _id: 'mask-2',
    name: 'Keratin Hair Mask',
    category: 'hair-mask',
    price: 699,
    originalPrice: 899,
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400',
    rating: 4.8,
    volume: '250ml',
    badge: 'Professional',
    details: 'Professional keratin treatment at home',
    description: 'Salon-quality keratin treatment mask. Smooths frizz, adds shine, and makes hair more manageable.',
    benefits: ['Smooths Frizz', 'Adds Shine', 'Professional Quality', 'Long-lasting'],
    ingredients: 'Keratin Complex, Natural Proteins, Smoothing Agents',
    stock: 20,
    reviews: 98
  },

  // Hair Serum Products
  {
    _id: 'serum-1',
    name: 'Frizz Control Serum',
    category: 'serum',
    price: 449,
    originalPrice: 599,
    image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=400',
    rating: 4.7,
    volume: '100ml',
    badge: 'Bestseller',
    details: 'Controls frizz and adds shine instantly',
    description: 'Lightweight serum that instantly tames frizz and flyaways. Adds shine without making hair greasy.',
    benefits: ['Frizz Control', 'Adds Shine', 'Lightweight', 'Instant Results'],
    ingredients: 'Silicone, Argan Oil, Smoothing Agents',
    stock: 50,
    reviews: 223
  },
  {
    _id: 'serum-2',
    name: 'Heat Protectant Serum',
    category: 'serum',
    price: 549,
    originalPrice: 699,
    image: 'https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=400',
    rating: 4.6,
    volume: '100ml',
    badge: 'Essential',
    details: 'Protects hair from heat styling damage',
    description: 'Essential serum that protects hair from heat damage caused by blow dryers, straighteners, and curling irons.',
    benefits: ['Heat Protection', 'Prevents Damage', 'Adds Shine', 'Lightweight'],
    ingredients: 'Heat Shield Technology, Natural Oils, UV Filters',
    stock: 35,
    reviews: 134
  },

  // Hair Treatment Products
  {
    _id: 'treatment-1',
    name: 'Hair Growth Treatment',
    category: 'treatment',
    price: 799,
    originalPrice: 999,
    image: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=400',
    rating: 4.8,
    volume: '150ml',
    badge: 'Premium',
    details: 'Advanced formula for hair growth and thickness',
    description: 'Advanced treatment that stimulates hair follicles, promotes growth, and adds thickness to thin hair.',
    benefits: ['Hair Growth', 'Adds Thickness', 'Stimulates Follicles', 'Clinical Formula'],
    ingredients: 'Biotin, Minoxidil Alternative, Natural Extracts, Vitamins',
    stock: 28,
    reviews: 189
  },
  {
    _id: 'treatment-2',
    name: 'Anti-Hair Fall Treatment',
    category: 'treatment',
    price: 699,
    originalPrice: 899,
    image: 'https://images.unsplash.com/photo-1612817288484-6f916006741a?w=400',
    rating: 4.7,
    volume: '150ml',
    badge: 'Popular',
    details: 'Reduces hair fall and strengthens roots',
    description: 'Effective treatment that reduces hair fall by strengthening hair roots and improving scalp health.',
    benefits: ['Reduces Hair Fall', 'Strengthens Roots', 'Improves Scalp Health', 'Visible Results'],
    ingredients: 'Onion Extract, Biotin, Natural Proteins, Vitamins',
    stock: 32,
    reviews: 167
  }
];

// Helper function to get products by category
export const getProductsByCategory = (category) => {
  return products.filter(product => product.category === category);
};

// Helper function to get product by ID
export const getProductById = (id) => {
  return products.find(product => product._id === id);
};

// Helper function to get related products
export const getRelatedProducts = (productId, limit = 4) => {
  const product = getProductById(productId);
  if (!product) return [];
  
  return products
    .filter(p => p.category === product.category && p._id !== productId)
    .slice(0, limit);
};


