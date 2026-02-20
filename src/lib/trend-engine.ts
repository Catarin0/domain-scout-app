// Helper to extract potential keywords from text
function extractKeywords(text: string): string[] {
    // Basic extraction: find capitalized phrases or tech jargon
    // This is a heuristic. In a real scenario, NLP or LLM would be better.
    // For now, let's extract words that look like technologies (e.g., "AI", "Blockchain", "Quantum").
    
    const potential = text.match(/\b[A-Z][a-zA-Z0-9-]+\b/g) || [];
    return Array.from(new Set(potential)).filter(w => w.length > 2);
}

const DOMAIN_SUFFIXES = [
    'logic', 'hub', 'nodes', 'scout', 'flow', 'stack', 'base', 'core', 'net', 'sys', 'ops', 'lab', 'verse', 'grid', 'chain', 'mind', 'brain'
];

const DOMAIN_PREFIXES = [
    'open', 'hyper', 'meta', 'cyber', 'nano', 'quantum', 'super', 'giga', 'mega', 'ultra', 'smart', 'auto'
];

export function generateDomainVariations(trend: string): string[] {
    const cleanTrend = trend.toLowerCase().replace(/[^a-z0-9]/g, '');
    const variations: string[] = [];

    // 1. Suffix combinations
    DOMAIN_SUFFIXES.forEach(suffix => {
        variations.push(`${cleanTrend}-${suffix}`);
        variations.push(`${cleanTrend}${suffix}`);
    });

    // 2. Prefix combinations
    DOMAIN_PREFIXES.forEach(prefix => {
        variations.push(`${prefix}-${cleanTrend}`);
        variations.push(`${prefix}${cleanTrend}`);
    });

    // Shuffle and pick top 20
    return variations.sort(() => 0.5 - Math.random()).slice(0, 20);
}

export function processTrends(searchResponse: { results: Array<{ title: string; content: string }> }): string[] {
    const rawKeywords = new Set<string>();

    searchResponse.results.forEach(result => {
        // Extract from title
        const titleKeywords = extractKeywords(result.title);
        titleKeywords.forEach(k => rawKeywords.add(k));

        // Extract from content (just a few to avoid noise)
        const contentKeywords = extractKeywords(result.content.substring(0, 200));
        contentKeywords.forEach(k => rawKeywords.add(k));
    });

    const allVariations: string[] = [];
    rawKeywords.forEach(keyword => {
        const vars = generateDomainVariations(keyword);
        allVariations.push(...vars);
    });

    // Deduplicate and limit
    return Array.from(new Set(allVariations)).slice(0, 50); // Return up to 50 total candidates
}
