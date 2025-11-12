# 🛍️ AI Shopping Assistant Bot

An intelligent AI-powered shopping assistant that helps users discover top-selling products and essentials across major e-commerce platforms including Amazon, eBay, Walmart, Target, and BestBuy.

![AI Shopping Assistant](https://img.shields.io/badge/Next.js-16.0-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8?style=for-the-badge&logo=tailwind-css)

## ✨ Features

### 🤖 AI Chat Interface
- Natural language product queries
- Intelligent product recommendations
- Context-aware responses
- Real-time chat interaction

### 🏆 Product Discovery
- **Top Sellers**: Browse best-selling products by category
- **Trending Products**: Discover what's hot right now
- **Multi-Site Search**: Find products across Amazon, eBay, Walmart, Target, and BestBuy
- **Category Filtering**: Electronics, Fashion, Home, Beauty, Sports, Books, and Toys

### 💬 Smart Queries
The AI bot understands various types of queries:
- "Show me top sellers"
- "What are the best headphones?"
- "Find trending electronics"
- "Compare fitness trackers"
- "Show me deals on Amazon"
- "Best home products"

### 📊 Product Information
Each product displays:
- Product name and description
- Current price and original price (with discount %)
- Star ratings and review counts
- Availability status
- E-commerce site source
- Product images
- Top Seller and Trending badges

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Navigate to the project directory:**
```bash
cd product-ai-bot
```

2. **Install dependencies:**
```bash
npm install
```

3. **Run the development server:**
```bash
npm run dev
```

4. **Open your browser:**
Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 🏗️ Project Structure

```
product-ai-bot/
├── app/
│   ├── api/
│   │   ├── chat/
│   │   │   └── route.ts          # AI chat endpoint
│   │   └── products/
│   │       ├── top/
│   │       │   └── route.ts      # Top sellers API
│   │       └── trending/
│   │           └── route.ts      # Trending products API
│   ├── page.tsx                  # Main application page
│   └── layout.tsx                # Root layout
├── components/
│   ├── ChatMessage.tsx           # Chat message component
│   ├── ProductCard.tsx           # Product display card
│   ├── CategoryFilter.tsx        # Category filter buttons
│   └── ProductGrid.tsx           # Product grid sidebar
├── lib/
│   └── products-db.ts            # Product database & utilities
├── types/
│   └── product.ts                # TypeScript interfaces
└── public/                       # Static assets
```

## 🎨 Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Custom React components
- **Data Visualization**: Recharts
- **Image Optimization**: Next.js Image component

## 🔧 API Endpoints

### POST /api/chat
Handles AI chat interactions and product queries.

**Request:**
```json
{
  "message": "Show me top sellers",
  "category": "Electronics"
}
```

**Response:**
```json
{
  "message": "Here are the top-selling products...",
  "products": [...]
}
```

### GET /api/products/top
Retrieves top-selling products.

**Query Parameters:**
- `category`: Filter by category (optional)

### GET /api/products/trending
Retrieves trending products.

**Query Parameters:**
- `category`: Filter by category (optional)

## 💡 Usage Examples

### Chat Queries
```
User: "Show me top sellers"
Bot: Returns top-selling products across all categories

User: "What are the best headphones?"
Bot: Returns headphone products with ratings and prices

User: "Find trending electronics"
Bot: Returns trending electronics products

User: "Show me deals"
Bot: Returns products with discounts
```

### Category Filtering
Click on any category button to filter products:
- 🛍️ All
- 💻 Electronics
- 👕 Fashion
- 🏠 Home
- 💄 Beauty
- ⚽ Sports
- 📚 Books
- 🎮 Toys

### View Switching
Toggle between:
- **Top Sellers**: Most reviewed and highest-rated products
- **Trending**: Currently popular products

## 🎯 Key Features Explained

### Intelligent Product Search
The AI bot analyzes user queries and returns relevant products based on:
- Keywords (headphones, TV, coffee maker, etc.)
- Categories (electronics, fashion, home, etc.)
- Shopping sites (Amazon, eBay, Walmart, etc.)
- Product attributes (top seller, trending, deals, etc.)

### Multi-Site Aggregation
Products are sourced from:
- 🟦 Amazon
- 🟨 eBay
- 🟦 Walmart
- 🔴 Target
- 🟨 BestBuy

### Real-Time Updates
- Instant chat responses
- Dynamic product filtering
- Smooth category switching
- Responsive UI updates

## 🔮 Future Enhancements

- [ ] Real web scraping integration
- [ ] User authentication and saved searches
- [ ] Price tracking and alerts
- [ ] Product comparison tool
- [ ] Wishlist functionality
- [ ] Advanced filtering (price range, ratings, etc.)
- [ ] Integration with actual e-commerce APIs
- [ ] Machine learning for personalized recommendations
- [ ] Voice search capability
- [ ] Mobile app version

## 📝 Database Structure

The application uses a mock product database with 20+ products across 7 categories. Each product includes:

```typescript
interface Product {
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
```

## 🎨 Design Features

- **Modern Gradient UI**: Beautiful blue-to-purple gradients
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Smooth Animations**: Hover effects and transitions
- **Clean Typography**: Easy-to-read fonts and spacing
- **Intuitive Layout**: Chat on left, products on right
- **Visual Badges**: Top Seller, Trending, and discount indicators
- **High-Quality Images**: Product images from Unsplash

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- Product images from [Unsplash](https://unsplash.com)
- Built with [Next.js](https://nextjs.org)
- Styled with [Tailwind CSS](https://tailwindcss.com)
- Icons and emojis for visual enhancement

## 📞 Support

For questions or support, please open an issue in the repository.

---

**Built with ❤️ using Next.js, TypeScript, and Tailwind CSS**
