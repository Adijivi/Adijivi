import { NextRequest, NextResponse } from 'next/server';
import { getTrendingProducts, getProductsByCategory } from '@/lib/products-db';

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const category = searchParams.get('category') || 'All';
    
    let products;
    if (category === 'All') {
      products = getTrendingProducts(10);
    } else {
      products = getProductsByCategory(category, 20).filter(p => p.trending).slice(0, 10);
    }

    return NextResponse.json({ products });
  } catch (error) {
    console.error('Trending products API error:', error);
    return NextResponse.json({ products: [] }, { status: 500 });
  }
}
