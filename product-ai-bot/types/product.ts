export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  category: string;
  site: 'Amazon' | 'eBay' | 'Walmart' | 'Target' | 'BestBuy';
  inStock: boolean;
  features: string[];
  topSeller?: boolean;
  trending?: boolean;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  products?: Product[];
  timestamp: Date;
}

export type Category = 'All' | 'Electronics' | 'Fashion' | 'Home' | 'Beauty' | 'Sports' | 'Books' | 'Toys';
