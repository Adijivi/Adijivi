import { Product } from '@/types/product';

export const productsDatabase: Product[] = [
  // Electronics - Top Sellers
  {
    id: 'elec-001',
    name: 'Apple AirPods Pro (2nd Generation)',
    description: 'Active Noise Cancellation, Adaptive Transparency, Personalized Spatial Audio',
    price: 199.99,
    originalPrice: 249.99,
    rating: 4.8,
    reviews: 45230,
    image: 'https://images.unsplash.com/photo-1606841837239-c5a1a4a07af7?w=400&h=400&fit=crop',
    category: 'Electronics',
    site: 'Amazon',
    inStock: true,
    topSeller: true,
    trending: true,
    features: ['Active Noise Cancellation', 'Up to 6 hours listening time', 'MagSafe charging case', 'Sweat and water resistant']
  },
  {
    id: 'elec-002',
    name: 'Samsung 65" QLED 4K Smart TV',
    description: 'Quantum HDR, Alexa Built-in, Object Tracking Sound',
    price: 897.99,
    originalPrice: 1299.99,
    rating: 4.6,
    reviews: 12450,
    image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=400&h=400&fit=crop',
    category: 'Electronics',
    site: 'BestBuy',
    inStock: true,
    topSeller: true,
    features: ['4K UHD Resolution', 'Quantum HDR', 'Smart TV with Alexa', 'Gaming Mode']
  },
  {
    id: 'elec-003',
    name: 'Sony WH-1000XM5 Wireless Headphones',
    description: 'Industry Leading Noise Canceling, 30hr Battery, Multipoint Connection',
    price: 349.99,
    originalPrice: 399.99,
    rating: 4.9,
    reviews: 28900,
    image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=400&h=400&fit=crop',
    category: 'Electronics',
    site: 'Amazon',
    inStock: true,
    topSeller: true,
    trending: true,
    features: ['Industry-leading noise canceling', '30-hour battery life', 'Multipoint connection', 'Premium sound quality']
  },
  {
    id: 'elec-004',
    name: 'iPad Air 11" M2 Chip',
    description: 'Liquid Retina Display, 128GB, Wi-Fi 6E, Touch ID',
    price: 599.00,
    rating: 4.7,
    reviews: 8920,
    image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&h=400&fit=crop',
    category: 'Electronics',
    site: 'Target',
    inStock: true,
    trending: true,
    features: ['M2 chip', '11-inch Liquid Retina display', 'All-day battery life', 'Apple Pencil support']
  },
  {
    id: 'elec-005',
    name: 'Logitech MX Master 3S Wireless Mouse',
    description: 'Ergonomic, 8K DPI, Quiet Clicks, USB-C Charging',
    price: 99.99,
    rating: 4.8,
    reviews: 15670,
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=400&fit=crop',
    category: 'Electronics',
    site: 'Amazon',
    inStock: true,
    topSeller: true,
    features: ['8K DPI sensor', 'Quiet clicks', 'Ergonomic design', '70-day battery life']
  },

  // Fashion - Top Sellers
  {
    id: 'fash-001',
    name: "Levi's 501 Original Fit Jeans",
    description: 'Classic straight leg jeans, button fly, multiple washes available',
    price: 59.99,
    originalPrice: 79.99,
    rating: 4.5,
    reviews: 34200,
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400&h=400&fit=crop',
    category: 'Fashion',
    site: 'Amazon',
    inStock: true,
    topSeller: true,
    features: ['100% Cotton', 'Button fly', 'Classic fit', 'Multiple sizes']
  },
  {
    id: 'fash-002',
    name: 'Nike Air Max 270 Sneakers',
    description: 'Max Air cushioning, breathable mesh upper, iconic style',
    price: 149.99,
    rating: 4.7,
    reviews: 22100,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop',
    category: 'Fashion',
    site: 'eBay',
    inStock: true,
    topSeller: true,
    trending: true,
    features: ['Max Air cushioning', 'Breathable mesh', 'Rubber outsole', 'Iconic design']
  },
  {
    id: 'fash-003',
    name: 'Carhartt Relaxed Fit Heavyweight Hoodie',
    description: 'Midweight fleece, adjustable hood, front hand warmer pocket',
    price: 54.99,
    rating: 4.8,
    reviews: 18900,
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=400&fit=crop',
    category: 'Fashion',
    site: 'Walmart',
    inStock: true,
    topSeller: true,
    features: ['Midweight fleece', 'Adjustable hood', 'Kangaroo pocket', 'Durable construction']
  },

  // Home - Top Sellers
  {
    id: 'home-001',
    name: 'Instant Pot Duo 7-in-1 Electric Pressure Cooker',
    description: '6 Quart, 14 One-Touch Programs, Stainless Steel',
    price: 89.99,
    originalPrice: 129.99,
    rating: 4.7,
    reviews: 125000,
    image: 'https://images.unsplash.com/photo-1585515320310-259814833e62?w=400&h=400&fit=crop',
    category: 'Home',
    site: 'Amazon',
    inStock: true,
    topSeller: true,
    trending: true,
    features: ['7-in-1 functionality', '6 quart capacity', '14 smart programs', 'Stainless steel']
  },
  {
    id: 'home-002',
    name: 'Dyson V15 Detect Cordless Vacuum',
    description: 'Laser dust detection, LCD screen, 60 minutes runtime',
    price: 649.99,
    originalPrice: 749.99,
    rating: 4.6,
    reviews: 8920,
    image: 'https://images.unsplash.com/photo-1558317374-067fb5f30001?w=400&h=400&fit=crop',
    category: 'Home',
    site: 'BestBuy',
    inStock: true,
    topSeller: true,
    features: ['Laser dust detection', 'LCD screen', '60 min runtime', 'Whole-machine filtration']
  },
  {
    id: 'home-003',
    name: 'Ninja Professional Blender',
    description: '1000W, 72oz pitcher, Total Crushing Technology',
    price: 79.99,
    rating: 4.7,
    reviews: 45600,
    image: 'https://images.unsplash.com/photo-1570222094114-d054a817e56b?w=400&h=400&fit=crop',
    category: 'Home',
    site: 'Walmart',
    inStock: true,
    topSeller: true,
    features: ['1000W motor', '72oz capacity', 'Total Crushing blades', 'BPA-free']
  },
  {
    id: 'home-004',
    name: 'Keurig K-Elite Coffee Maker',
    description: 'Single Serve, Iced Coffee Setting, 75oz Reservoir',
    price: 139.99,
    originalPrice: 189.99,
    rating: 4.5,
    reviews: 32100,
    image: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400&h=400&fit=crop',
    category: 'Home',
    site: 'Target',
    inStock: true,
    trending: true,
    features: ['Iced coffee setting', '75oz water reservoir', '5 brew sizes', 'Strong brew option']
  },

  // Beauty - Top Sellers
  {
    id: 'beauty-001',
    name: 'CeraVe Moisturizing Cream',
    description: 'Daily Face and Body Moisturizer, Hyaluronic Acid, 19oz',
    price: 18.99,
    rating: 4.6,
    reviews: 67800,
    image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&h=400&fit=crop',
    category: 'Beauty',
    site: 'Amazon',
    inStock: true,
    topSeller: true,
    features: ['Hyaluronic acid', 'Ceramides', 'Fragrance-free', 'Non-comedogenic']
  },
  {
    id: 'beauty-002',
    name: 'Revlon One-Step Hair Dryer & Volumizer',
    description: 'Hot Air Brush, Oval Brush Design, 1100W',
    price: 39.99,
    originalPrice: 59.99,
    rating: 4.4,
    reviews: 89200,
    image: 'https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=400&h=400&fit=crop',
    category: 'Beauty',
    site: 'Walmart',
    inStock: true,
    topSeller: true,
    trending: true,
    features: ['2-in-1 dryer & volumizer', 'Ionic technology', 'Oval brush design', '1100W power']
  },

  // Sports - Top Sellers
  {
    id: 'sport-001',
    name: 'Bowflex SelectTech 552 Adjustable Dumbbells',
    description: 'Adjusts from 5 to 52.5 lbs, Space-Saving Design',
    price: 349.00,
    originalPrice: 429.00,
    rating: 4.7,
    reviews: 12400,
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=400&h=400&fit=crop',
    category: 'Sports',
    site: 'Amazon',
    inStock: true,
    topSeller: true,
    features: ['5-52.5 lbs range', '15 weight settings', 'Space-saving', 'Durable construction']
  },
  {
    id: 'sport-002',
    name: 'Fitbit Charge 6 Fitness Tracker',
    description: 'Heart Rate, GPS, Sleep Tracking, 7-Day Battery',
    price: 159.95,
    rating: 4.5,
    reviews: 23100,
    image: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=400&h=400&fit=crop',
    category: 'Sports',
    site: 'BestBuy',
    inStock: true,
    topSeller: true,
    trending: true,
    features: ['Built-in GPS', 'Heart rate monitoring', 'Sleep tracking', '7-day battery']
  },

  // Books - Top Sellers
  {
    id: 'book-001',
    name: 'Atomic Habits by James Clear',
    description: 'An Easy & Proven Way to Build Good Habits & Break Bad Ones',
    price: 16.99,
    originalPrice: 27.00,
    rating: 4.8,
    reviews: 156000,
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=400&fit=crop',
    category: 'Books',
    site: 'Amazon',
    inStock: true,
    topSeller: true,
    trending: true,
    features: ['Hardcover', '320 pages', 'Self-help', 'Bestseller']
  },
  {
    id: 'book-002',
    name: 'The Psychology of Money by Morgan Housel',
    description: 'Timeless lessons on wealth, greed, and happiness',
    price: 14.99,
    originalPrice: 24.00,
    rating: 4.7,
    reviews: 89400,
    image: 'https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=400&h=400&fit=crop',
    category: 'Books',
    site: 'Amazon',
    inStock: true,
    topSeller: true,
    features: ['Paperback', '256 pages', 'Finance', 'Bestseller']
  },

  // Toys - Top Sellers
  {
    id: 'toy-001',
    name: 'LEGO Star Wars Millennium Falcon',
    description: 'Ultimate Collector Series, 7541 Pieces, Ages 16+',
    price: 849.99,
    rating: 4.9,
    reviews: 5600,
    image: 'https://images.unsplash.com/photo-1587654780291-39c9404d746b?w=400&h=400&fit=crop',
    category: 'Toys',
    site: 'Target',
    inStock: true,
    topSeller: true,
    features: ['7541 pieces', 'Detailed interior', 'Display stand', 'Minifigures included']
  },
  {
    id: 'toy-002',
    name: 'Nintendo Switch OLED Model',
    description: '7-inch OLED Screen, Enhanced Audio, 64GB Storage',
    price: 349.99,
    rating: 4.8,
    reviews: 34200,
    image: 'https://images.unsplash.com/photo-1578303512597-81e6cc155b3e?w=400&h=400&fit=crop',
    category: 'Toys',
    site: 'BestBuy',
    inStock: true,
    topSeller: true,
    trending: true,
    features: ['7-inch OLED screen', 'Enhanced audio', '64GB storage', 'Adjustable stand']
  }
];

export function getTopSellers(limit: number = 10): Product[] {
  return productsDatabase
    .filter(p => p.topSeller)
    .sort((a, b) => b.reviews - a.reviews)
    .slice(0, limit);
}

export function getTrendingProducts(limit: number = 10): Product[] {
  return productsDatabase
    .filter(p => p.trending)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, limit);
}

export function getProductsByCategory(category: string, limit: number = 20): Product[] {
  if (category === 'All') {
    return productsDatabase.slice(0, limit);
  }
  return productsDatabase
    .filter(p => p.category === category)
    .slice(0, limit);
}

export function searchProducts(query: string): Product[] {
  const lowerQuery = query.toLowerCase();
  return productsDatabase.filter(p => 
    p.name.toLowerCase().includes(lowerQuery) ||
    p.description.toLowerCase().includes(lowerQuery) ||
    p.category.toLowerCase().includes(lowerQuery) ||
    p.features.some(f => f.toLowerCase().includes(lowerQuery))
  );
}

export function getProductById(id: string): Product | undefined {
  return productsDatabase.find(p => p.id === id);
}

export function getProductsBySite(site: string): Product[] {
  return productsDatabase.filter(p => p.site === site);
}
