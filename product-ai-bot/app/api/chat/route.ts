import { NextRequest, NextResponse } from 'next/server';
import { searchProducts, getTopSellers, getTrendingProducts, getProductsByCategory, getProductsBySite } from '@/lib/products-db';
import { Product } from '@/types/product';

export async function POST(request: NextRequest) {
  try {
    const { message, category } = await request.json();
    
    const lowerMessage = message.toLowerCase();
    let products: Product[] = [];
    let responseMessage = '';

    // Analyze the user's query and provide appropriate response
    if (lowerMessage.includes('top seller') || lowerMessage.includes('best selling') || lowerMessage.includes('top selling')) {
      products = getTopSellers(6);
      responseMessage = `Here are the top-selling products${category !== 'All' ? ` in ${category}` : ' across all categories'}. These items have the highest number of reviews and ratings:`;
    } 
    else if (lowerMessage.includes('trending') || lowerMessage.includes('popular') || lowerMessage.includes('hot')) {
      products = getTrendingProducts(6);
      responseMessage = `🔥 Here are the trending products right now! These items are gaining popularity fast:`;
    }
    else if (lowerMessage.includes('electronics') || lowerMessage.includes('tech') || lowerMessage.includes('gadget')) {
      products = getProductsByCategory('Electronics', 6);
      responseMessage = `💻 Here are the top electronics and tech products. From headphones to smart TVs, these are highly rated:`;
    }
    else if (lowerMessage.includes('fashion') || lowerMessage.includes('clothing') || lowerMessage.includes('shoes') || lowerMessage.includes('apparel')) {
      products = getProductsByCategory('Fashion', 6);
      responseMessage = `👕 Check out these popular fashion items! From classic jeans to trendy sneakers:`;
    }
    else if (lowerMessage.includes('home') || lowerMessage.includes('kitchen') || lowerMessage.includes('appliance')) {
      products = getProductsByCategory('Home', 6);
      responseMessage = `🏠 Here are the best home and kitchen products. These essentials are customer favorites:`;
    }
    else if (lowerMessage.includes('beauty') || lowerMessage.includes('cosmetic') || lowerMessage.includes('skincare')) {
      products = getProductsByCategory('Beauty', 6);
      responseMessage = `💄 Discover these top beauty and skincare products:`;
    }
    else if (lowerMessage.includes('sports') || lowerMessage.includes('fitness') || lowerMessage.includes('workout')) {
      products = getProductsByCategory('Sports', 6);
      responseMessage = `⚽ Here are the best sports and fitness products to help you stay active:`;
    }
    else if (lowerMessage.includes('book')) {
      products = getProductsByCategory('Books', 6);
      responseMessage = `📚 Check out these bestselling books:`;
    }
    else if (lowerMessage.includes('toy') || lowerMessage.includes('game')) {
      products = getProductsByCategory('Toys', 6);
      responseMessage = `🎮 Here are the top toys and games:`;
    }
    else if (lowerMessage.includes('amazon')) {
      products = getProductsBySite('Amazon').slice(0, 6);
      responseMessage = `Here are top products available on Amazon:`;
    }
    else if (lowerMessage.includes('ebay')) {
      products = getProductsBySite('eBay').slice(0, 6);
      responseMessage = `Here are top products available on eBay:`;
    }
    else if (lowerMessage.includes('walmart')) {
      products = getProductsBySite('Walmart').slice(0, 6);
      responseMessage = `Here are top products available on Walmart:`;
    }
    else if (lowerMessage.includes('target')) {
      products = getProductsBySite('Target').slice(0, 6);
      responseMessage = `Here are top products available on Target:`;
    }
    else if (lowerMessage.includes('bestbuy') || lowerMessage.includes('best buy')) {
      products = getProductsBySite('BestBuy').slice(0, 6);
      responseMessage = `Here are top products available on BestBuy:`;
    }
    else if (lowerMessage.includes('compare') || lowerMessage.includes('comparison')) {
      products = getTopSellers(6);
      responseMessage = `I can help you compare products! Here are some top-rated items across different sites. You can see prices, ratings, and features to make the best choice:`;
    }
    else if (lowerMessage.includes('deal') || lowerMessage.includes('discount') || lowerMessage.includes('sale')) {
      products = getTopSellers(6).filter(p => p.originalPrice);
      responseMessage = `💰 Great news! Here are products currently on sale with significant discounts:`;
    }
    else if (lowerMessage.includes('headphone') || lowerMessage.includes('earbuds') || lowerMessage.includes('airpods')) {
      products = searchProducts('headphone');
      responseMessage = `🎧 Here are the best headphones and earbuds available. These offer excellent sound quality and features:`;
    }
    else if (lowerMessage.includes('tv') || lowerMessage.includes('television')) {
      products = searchProducts('tv');
      responseMessage = `📺 Check out these top-rated TVs with stunning picture quality:`;
    }
    else if (lowerMessage.includes('coffee') || lowerMessage.includes('keurig')) {
      products = searchProducts('coffee');
      responseMessage = `☕ Here are the best coffee makers for your morning brew:`;
    }
    else if (lowerMessage.includes('vacuum') || lowerMessage.includes('dyson')) {
      products = searchProducts('vacuum');
      responseMessage = `🧹 These are the top-rated vacuum cleaners:`;
    }
    else if (lowerMessage.includes('fitness') || lowerMessage.includes('tracker') || lowerMessage.includes('fitbit')) {
      products = searchProducts('fitness');
      responseMessage = `⌚ Here are the best fitness trackers to monitor your health:`;
    }
    else {
      // General search
      products = searchProducts(message);
      if (products.length > 0) {
        products = products.slice(0, 6);
        responseMessage = `I found ${products.length} products matching "${message}". Here are the top results:`;
      } else {
        products = getTopSellers(6);
        responseMessage = `I couldn't find specific products for "${message}", but here are some top-selling items you might be interested in. Try asking about:\n\n• Specific categories (electronics, fashion, home)\n• Product types (headphones, TVs, coffee makers)\n• Shopping sites (Amazon, eBay, Walmart)\n• "Top sellers" or "trending products"`;
      }
    }

    return NextResponse.json({
      message: responseMessage,
      products: products
    });
  } catch (error) {
    console.error('Chat API error:', error);
    return NextResponse.json(
      { message: 'Sorry, I encountered an error processing your request.', products: [] },
      { status: 500 }
    );
  }
}
