export interface TavilySearchResult {
  title: string;
  url: string;
  content: string;
  score: number;
  published_date?: string;
}

export interface TavilyResponse {
  query: string;
  results: TavilySearchResult[];
  images?: string[];
  answer?: string;
}

const TAVILY_API_KEY = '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';

export async function searchTrends(query: string = 'high growth tech trends 2026'): Promise<TavilyResponse> {
  if (!TAVILY_API_KEY) {
    throw new Error('Tavily API key is missing');
  }

  const response = await fetch('https://api.tavily.com/search', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      api_key: TAVILY_API_KEY,
      query,
      search_depth: 'basic',
      include_answer: true,
      max_results: 5,
    }),
  });

  if (!response.ok) {
    throw new Error(`Tavily API error: ${response.statusText}`);
  }

  return response.json();
}
