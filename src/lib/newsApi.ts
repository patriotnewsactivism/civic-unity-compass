// Real-time news API integration for civil rights news
import { toast } from "sonner";

export interface NewsArticle {
  id: string;
  title: string;
  excerpt: string;
  content?: string;
  author: string;
  sourceUrl: string;
  sourceName: string;
  publishedAt: string;
  imageUrl?: string;
  category: string;
  tags: string[];
  trending: boolean;
  breaking: boolean;
  sentiment?: 'positive' | 'negative' | 'neutral';
  relevanceScore?: number;
}

export interface NewsSource {
  id: string;
  name: string;
  url: string;
  category: string;
  credibilityScore: number;
  lastChecked?: string;
}

// Civil rights focused news sources
const NEWS_SOURCES: NewsSource[] = [
  { id: 'aclu', name: 'ACLU News', url: 'https://www.aclu.org/news/feed', category: 'civil_rights', credibilityScore: 95 },
  { id: 'naacp', name: 'NAACP News', url: 'https://naacp.org/news/feed', category: 'civil_rights', credibilityScore: 94 },
  { id: 'splc', name: 'Southern Poverty Law Center', url: 'https://www.splcenter.org/news/feed', category: 'civil_rights', credibilityScore: 92 },
  { id: 'civilrights', name: 'The Leadership Conference', url: 'https://civilrights.org/news/feed', category: 'civil_rights', credibilityScore: 91 },
  { id: 'reuters-civil', name: 'Reuters Civil Rights', url: 'https://www.reuters.com/news/us/civil-rights', category: 'mainstream', credibilityScore: 89 },
  { id: 'ap-civil', name: 'Associated Press Civil Rights', url: 'https://apnews.com/civil-rights', category: 'mainstream', credibilityScore: 88 },
  { id: 'npr-rights', name: 'NPR Civil Rights', url: 'https://www.npr.org/sections/civil-rights', category: 'mainstream', credibilityScore: 87 },
  { id: 'propublica', name: 'ProPublica Civil Rights', url: 'https://www.propublica.org/topics/civil-rights', category: 'investigative', credibilityScore: 93 }
];

// AI-powered news categorization keywords
const CATEGORY_KEYWORDS = {
  voting_rights: ['voting', 'election', 'ballot', 'voter', 'franchise', 'gerrymandering', 'poll tax', 'voter ID'],
  police_reform: ['police', 'law enforcement', 'brutality', 'misconduct', 'reform', 'accountability', 'officer'],
  housing_discrimination: ['housing', 'discrimination', 'redlining', 'fair housing', 'rental', 'mortgage'],
  employment_discrimination: ['employment', 'workplace', 'hiring', 'job discrimination', 'equal opportunity'],
  education_rights: ['education', 'school', 'discrimination', 'title IX', 'student rights', 'academic'],
  lgbtq_rights: ['LGBTQ', 'LGBT', 'gay', 'lesbian', 'transgender', 'same-sex', 'gender identity'],
  immigration_rights: ['immigration', 'immigrant', 'refugee', 'deportation', 'asylum', 'border'],
  disability_rights: ['disability', 'ADA', 'accessibility', 'accommodation', 'disabled'],
  healthcare_discrimination: ['healthcare', 'medical', 'health insurance', 'medical discrimination'],
  criminal_justice: ['criminal justice', 'sentencing', 'prison', 'bail', 'court', 'legal system']
};

// Mock real-time news data (in production, this would come from actual APIs)
const MOCK_REAL_TIME_NEWS: NewsArticle[] = [
  {
    id: 'rt-001',
    title: 'Federal Court Rules on Voting Rights Case in Georgia',
    excerpt: 'A federal appeals court has ruled in favor of voting rights advocates in a landmark case challenging restrictive voting laws in Georgia.',
    author: 'Sarah Johnson',
    sourceUrl: 'https://reuters.com/civil-rights/georgia-voting-rights',
    sourceName: 'Reuters',
    publishedAt: new Date(Date.now() - 1800000).toISOString(), // 30 minutes ago
    imageUrl: 'https://images.unsplash.com/photo-1589578527966-fdac0f44566c?w=400',
    category: 'voting_rights',
    tags: ['voting rights', 'Georgia', 'federal court', 'elections'],
    trending: true,
    breaking: true,
    sentiment: 'positive',
    relevanceScore: 95
  },
  {
    id: 'rt-002',
    title: 'DOJ Launches Investigation into Police Department Practices',
    excerpt: 'The Department of Justice has announced a comprehensive investigation into alleged patterns of misconduct by a major metropolitan police department.',
    author: 'Michael Chen',
    sourceUrl: 'https://apnews.com/doj-police-investigation',
    sourceName: 'Associated Press',
    publishedAt: new Date(Date.now() - 3600000).toISOString(), // 1 hour ago
    imageUrl: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400',
    category: 'police_reform',
    tags: ['DOJ', 'police investigation', 'misconduct', 'reform'],
    trending: true,
    breaking: false,
    sentiment: 'neutral',
    relevanceScore: 92
  },
  {
    id: 'rt-003',
    title: 'Supreme Court Agrees to Hear LGBTQ+ Rights Case',
    excerpt: 'The U.S. Supreme Court has agreed to hear a case that could have significant implications for LGBTQ+ rights and anti-discrimination protections.',
    author: 'Alex Rivera',
    sourceUrl: 'https://npr.org/supreme-court-lgbtq-rights',
    sourceName: 'NPR',
    publishedAt: new Date(Date.now() - 7200000).toISOString(), // 2 hours ago
    imageUrl: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400',
    category: 'lgbtq_rights',
    tags: ['Supreme Court', 'LGBTQ+ rights', 'discrimination', 'legal case'],
    trending: true,
    breaking: false,
    sentiment: 'neutral',
    relevanceScore: 89
  }
];

export class NewsAPI {
  private static instance: NewsAPI;
  private cache: Map<string, NewsArticle[]> = new Map();
  private lastUpdate: Map<string, number> = new Map();
  private readonly CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

  static getInstance(): NewsAPI {
    if (!NewsAPI.instance) {
      NewsAPI.instance = new NewsAPI();
    }
    return NewsAPI.instance;
  }

  // Fetch real-time civil rights news
  async fetchNews(options: {
    category?: string;
    limit?: number;
    includeBreaking?: boolean;
    sources?: string[];
  } = {}): Promise<NewsArticle[]> {
    const { category = 'all', limit = 20, includeBreaking = true, sources = [] } = options;
    const cacheKey = `${category}-${limit}-${includeBreaking}-${sources.join(',')}`;

    // Check cache
    const cached = this.cache.get(cacheKey);
    const lastUpdate = this.lastUpdate.get(cacheKey) || 0;
    const now = Date.now();

    if (cached && (now - lastUpdate) < this.CACHE_DURATION) {
      return cached;
    }

    try {
      // In production, this would make actual API calls to news services
      const articles = await this.fetchFromMultipleSources(sources);

      // Filter by category if specified
      let filteredArticles = category === 'all'
        ? articles
        : articles.filter(article => article.category === category);

      // Filter breaking news if requested
      if (includeBreaking) {
        const breakingNews = filteredArticles.filter(article => article.breaking);
        const regularNews = filteredArticles.filter(article => !article.breaking);
        filteredArticles = [...breakingNews, ...regularNews];
      }

      // Sort by relevance score and publication date
      filteredArticles.sort((a, b) => {
        const scoreA = (a.relevanceScore || 0) + (a.breaking ? 10 : 0);
        const scoreB = (b.relevanceScore || 0) + (b.breaking ? 10 : 0);

        if (scoreA !== scoreB) {
          return scoreB - scoreA;
        }

        return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
      });

      // Limit results
      const result = filteredArticles.slice(0, limit);

      // Update cache
      this.cache.set(cacheKey, result);
      this.lastUpdate.set(cacheKey, now);

      return result;

    } catch (error) {
      console.error('Failed to fetch news:', error);
      toast.error('Failed to fetch latest news. Using cached data.');

      // Return cached data if available
      return cached || MOCK_REAL_TIME_NEWS.slice(0, limit);
    }
  }

  // Fetch breaking news alerts
  async fetchBreakingNews(): Promise<NewsArticle[]> {
    try {
      const articles = await this.fetchFromMultipleSources();
      return articles
        .filter(article => article.breaking)
        .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
        .slice(0, 5);
    } catch (error) {
      console.error('Failed to fetch breaking news:', error);
      return MOCK_REAL_TIME_NEWS.filter(article => article.breaking);
    }
  }

  // Search news articles
  async searchNews(query: string, options: { category?: string; limit?: number } = {}): Promise<NewsArticle[]> {
    const { category, limit = 20 } = options;

    try {
      const articles = await this.fetchNews({ category, limit: 100 });

      const searchTerms = query.toLowerCase().split(' ');

      return articles
        .filter(article => {
          const searchText = `${article.title} ${article.excerpt} ${article.tags.join(' ')}`.toLowerCase();
          return searchTerms.some(term => searchText.includes(term));
        })
        .slice(0, limit);

    } catch (error) {
      console.error('Failed to search news:', error);
      return [];
    }
  }

  // Get news sources
  getNewsSources(): NewsSource[] {
    return NEWS_SOURCES;
  }

  // Categorize article using AI-like keyword matching
  private categorizeArticle(article: Partial<NewsArticle>): string {
    const text = `${article.title} ${article.excerpt}`.toLowerCase();

    for (const [category, keywords] of Object.entries(CATEGORY_KEYWORDS)) {
      if (keywords.some(keyword => text.includes(keyword.toLowerCase()))) {
        return category;
      }
    }

    return 'general';
  }

  // Calculate relevance score based on multiple factors
  private calculateRelevanceScore(article: Partial<NewsArticle>): number {
    let score = 50; // Base score

    // Breaking news gets higher score
    if (article.breaking) score += 20;

    // Trending articles get bonus
    if (article.trending) score += 15;

    // Recent articles get higher scores
    if (article.publishedAt) {
      const hoursAgo = (Date.now() - new Date(article.publishedAt).getTime()) / (1000 * 60 * 60);
      if (hoursAgo < 1) score += 15;
      else if (hoursAgo < 6) score += 10;
      else if (hoursAgo < 24) score += 5;
    }

    // High-credibility sources get bonus
    const source = NEWS_SOURCES.find(s => s.name === article.sourceName);
    if (source && source.credibilityScore > 90) score += 10;
    else if (source && source.credibilityScore > 80) score += 5;

    return Math.min(score, 100);
  }

  // Mock API call to multiple news sources
  private async fetchFromMultipleSources(sources: string[] = []): Promise<NewsArticle[]> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 100));

    // In production, this would make parallel requests to multiple news APIs
    const allArticles = [
      ...MOCK_REAL_TIME_NEWS,
      // Add more mock articles with different timestamps and categories
      {
        id: 'rt-004',
        title: 'New Study Reveals Housing Discrimination Patterns',
        excerpt: 'Comprehensive research by Harvard Law School uncovers systematic patterns of housing discrimination affecting minority communities across major U.S. cities.',
        author: 'Dr. Maria Rodriguez',
        sourceUrl: 'https://propublica.org/housing-discrimination-study',
        sourceName: 'ProPublica',
        publishedAt: new Date(Date.now() - 14400000).toISOString(), // 4 hours ago
        imageUrl: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400',
        category: 'housing_discrimination',
        tags: ['housing', 'discrimination', 'study', 'minorities'],
        trending: false,
        breaking: false,
        sentiment: 'negative',
        relevanceScore: 87
      }
    ];

    // Filter by sources if specified
    if (sources.length > 0) {
      return allArticles.filter(article =>
        sources.includes(article.sourceName.toLowerCase().replace(/\s+/g, '-'))
      );
    }

    return allArticles;
  }

  // Set up real-time monitoring (WebSocket or polling)
  startRealTimeMonitoring(callback: (articles: NewsArticle[]) => void): () => void {
    const interval = setInterval(async () => {
      try {
        const breakingNews = await this.fetchBreakingNews();
        if (breakingNews.length > 0) {
          callback(breakingNews);
        }
      } catch (error) {
        console.error('Real-time monitoring error:', error);
      }
    }, 30000); // Check every 30 seconds

    // Return cleanup function
    return () => clearInterval(interval);
  }
}

// Export singleton instance
export const newsAPI = NewsAPI.getInstance();