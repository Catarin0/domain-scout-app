import { NextRequest, NextResponse } from 'next/server';
import { searchTrends } from '@/lib/tavily';
import { processTrends } from '@/lib/trend-engine';

export async function POST(req: NextRequest) {
  try {
    const { query } = await req.json();
    
    // Simulate thinking/delay for "realism"
    await new Promise(resolve => setTimeout(resolve, 1000));

    // 1. Search Tavily
    const searchResult = await searchTrends(query || 'emerging tech trends 2026');
    
    // 2. Process Results (extract keywords & generate domains)
    // Extract raw trends first for display
    const rawTrends = searchResult.results.map(r => r.title).slice(0, 3);
    
    // Generate domain variations
    const domainVariations = processTrends(searchResult);

    return NextResponse.json({
      success: true,
      data: {
        rawTrends,
        domainVariations
      }
    });
  } catch (error: any) {
    console.error('Trend Scout Error:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
