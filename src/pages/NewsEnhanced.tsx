import { useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { toast } from "sonner";
import {
  Search, ExternalLink, Calendar, User, Rss, TrendingUp, AlertCircle,
  RefreshCw, Bell, Zap, Clock, Globe, Star, Eye
} from "lucide-react";
import { newsAPI, NewsArticle, NewsSource } from "@/lib/newsApi";

const NewsEnhanced = () => {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [breakingNews, setBreakingNews] = useState<NewsArticle[]>([]);
  const [sources, setSources] = useState<NewsSource[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedSource, setSelectedSource] = useState("all");
  const [realTimeEnabled, setRealTimeEnabled] = useState(false);
  const [lastRefresh, setLastRefresh] = useState(new Date());

  // Load initial data
  useEffect(() => {
    loadNewsData();
    setSources(newsAPI.getNewsSources());
  }, []);

  // Set up real-time monitoring
  useEffect(() => {
    if (realTimeEnabled) {
      const cleanup = newsAPI.startRealTimeMonitoring((newBreakingNews) => {
        setBreakingNews(newBreakingNews);
        if (newBreakingNews.length > 0) {
          toast.success(`${newBreakingNews.length} breaking news alert(s)!`);
        }
      });

      return cleanup;
    }
  }, [realTimeEnabled]);

  // Load news data
  const loadNewsData = async () => {
    setIsLoading(true);
    try {
      const [newsData, breaking] = await Promise.all([
        newsAPI.fetchNews({
          category: selectedCategory === 'all' ? undefined : selectedCategory,
          limit: 20,
          sources: selectedSource === 'all' ? [] : [selectedSource]
        }),
        newsAPI.fetchBreakingNews()
      ]);

      setArticles(newsData);
      setBreakingNews(breaking);
      setLastRefresh(new Date());
    } catch (error) {
      toast.error("Failed to load news data");
    } finally {
      setIsLoading(false);
    }
  };

  // Handle search
  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      loadNewsData();
      return;
    }

    setIsLoading(true);
    try {
      const searchResults = await newsAPI.searchNews(searchQuery, {
        category: selectedCategory === 'all' ? undefined : selectedCategory
      });
      setArticles(searchResults);
    } catch (error) {
      toast.error("Search failed");
    } finally {
      setIsLoading(false);
    }
  };

  // Handle category change
  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    if (!searchQuery.trim()) {
      setTimeout(() => loadNewsData(), 100);
    }
  };

  const formatTimeAgo = (dateString: string) => {
    const now = new Date();
    const published = new Date(dateString);
    const diffInMinutes = Math.floor((now.getTime() - published.getTime()) / (1000 * 60));

    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    return `${Math.floor(diffInMinutes / 1440)}d ago`;
  };

  const getCategoryColor = (category: string) => {
    const colors = {
      'voting_rights': 'bg-blue-100 text-blue-800',
      'police_reform': 'bg-red-100 text-red-800',
      'housing_discrimination': 'bg-orange-100 text-orange-800',
      'lgbtq_rights': 'bg-purple-100 text-purple-800',
      'employment_rights': 'bg-green-100 text-green-800',
      'immigration_rights': 'bg-yellow-100 text-yellow-800',
      'disability_rights': 'bg-indigo-100 text-indigo-800',
      'education_rights': 'bg-pink-100 text-pink-800'
    };
    return colors[category as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Civil Rights News Hub</h1>
            <p className="text-muted-foreground">
              Real-time civil rights news with AI-powered categorization and breaking alerts
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant={realTimeEnabled ? "default" : "outline"}
              size="sm"
              onClick={() => setRealTimeEnabled(!realTimeEnabled)}
            >
              <Bell className={`h-4 w-4 mr-2 ${realTimeEnabled ? 'animate-pulse' : ''}`} />
              Real-Time
            </Button>
            <Button variant="outline" size="sm" onClick={loadNewsData} disabled={isLoading}>
              <RefreshCw className={`h-4 w-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
          </div>
        </div>

        {/* Breaking News Banner */}
        {breakingNews.length > 0 && (
          <Alert className="mb-6 border-red-200 bg-red-50">
            <AlertCircle className="h-4 w-4 text-red-600" />
            <AlertTitle className="text-red-800">Breaking News</AlertTitle>
            <AlertDescription>
              <div className="space-y-2 mt-2">
                {breakingNews.slice(0, 2).map((article) => (
                  <div key={article.id} className="flex items-center justify-between">
                    <span className="text-red-700 font-medium">{article.title}</span>
                    <Button variant="ghost" size="sm" className="text-red-600 hover:text-red-800">
                      <ExternalLink className="h-3 w-3" />
                    </Button>
                  </div>
                ))}
              </div>
            </AlertDescription>
          </Alert>
        )}

        <Tabs defaultValue="news" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="news">Latest News</TabsTrigger>
            <TabsTrigger value="breaking">Breaking</TabsTrigger>
            <TabsTrigger value="sources">Sources</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="news" className="space-y-6">
            {/* Search and Filters */}
            <div className="flex gap-4 flex-wrap">
              <div className="flex-1 min-w-64">
                <div className="flex gap-2">
                  <Input
                    placeholder="Search civil rights news..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                  />
                  <Button onClick={handleSearch}>
                    <Search className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <Select value={selectedCategory} onValueChange={handleCategoryChange}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="All Categories" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="voting_rights">Voting Rights</SelectItem>
                  <SelectItem value="police_reform">Police Reform</SelectItem>
                  <SelectItem value="housing_discrimination">Housing Rights</SelectItem>
                  <SelectItem value="lgbtq_rights">LGBTQ+ Rights</SelectItem>
                  <SelectItem value="employment_rights">Employment Rights</SelectItem>
                  <SelectItem value="immigration_rights">Immigration Rights</SelectItem>
                  <SelectItem value="disability_rights">Disability Rights</SelectItem>
                  <SelectItem value="education_rights">Education Rights</SelectItem>
                </SelectContent>
              </Select>

              <Select value={selectedSource} onValueChange={setSelectedSource}>
                <SelectTrigger className="w-48">
                  <SelectValue placeholder="All Sources" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Sources</SelectItem>
                  {sources.map((source) => (
                    <SelectItem key={source.id} value={source.id}>
                      {source.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* News Articles */}
            {isLoading ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {Array.from({ length: 6 }).map((_, i) => (
                  <Card key={i} className="animate-pulse">
                    <CardHeader className="space-y-2">
                      <div className="h-4 bg-muted rounded w-3/4"></div>
                      <div className="h-3 bg-muted rounded w-1/2"></div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div className="h-3 bg-muted rounded"></div>
                        <div className="h-3 bg-muted rounded w-5/6"></div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {articles.map((article) => (
                  <Card key={article.id} className="hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex gap-2 mb-2 flex-wrap">
                            <Badge className={getCategoryColor(article.category)}>
                              {article.category.replace('_', ' ')}
                            </Badge>
                            {article.breaking && (
                              <Badge className="bg-red-100 text-red-800 animate-pulse">
                                <Zap className="h-3 w-3 mr-1" />
                                Breaking
                              </Badge>
                            )}
                            {article.trending && (
                              <Badge variant="outline">
                                <TrendingUp className="h-3 w-3 mr-1" />
                                Trending
                              </Badge>
                            )}
                          </div>
                          <CardTitle className="text-lg leading-tight">
                            {article.title}
                          </CardTitle>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <User className="h-3 w-3" />
                        <span>{article.author}</span>
                        <Clock className="h-3 w-3 ml-2" />
                        <span>{formatTimeAgo(article.publishedAt)}</span>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground text-sm mb-4 line-clamp-3">
                        {article.excerpt}
                      </p>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <Globe className="h-3 w-3" />
                          <span>{article.sourceName}</span>
                          {article.relevanceScore && (
                            <>
                              <Star className="h-3 w-3 ml-2" />
                              <span>{article.relevanceScore}% relevant</span>
                            </>
                          )}
                        </div>

                        <Button variant="ghost" size="sm" asChild>
                          <a
                            href={article.sourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1"
                          >
                            <Eye className="h-3 w-3" />
                            Read More
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </Button>
                      </div>

                      {article.tags && article.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-3">
                          {article.tags.slice(0, 3).map((tag) => (
                            <Badge key={tag} variant="secondary" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}

            {!isLoading && articles.length === 0 && (
              <div className="text-center py-12">
                <AlertCircle className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-lg font-semibold mb-2">No news found</h3>
                <p className="text-muted-foreground">
                  Try adjusting your search criteria or check back later for new articles.
                </p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="breaking" className="space-y-4">
            <div className="mb-4">
              <p className="text-sm text-muted-foreground">
                Last updated: {lastRefresh.toLocaleTimeString()}
              </p>
            </div>

            {breakingNews.length === 0 ? (
              <div className="text-center py-12">
                <Bell className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-lg font-semibold mb-2">No breaking news</h3>
                <p className="text-muted-foreground">
                  All caught up! We'll notify you when breaking news develops.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {breakingNews.map((article) => (
                  <Card key={article.id} className="border-red-200 bg-red-50">
                    <CardHeader>
                      <div className="flex items-center gap-2 mb-2">
                        <Badge className="bg-red-600 text-white animate-pulse">
                          <Zap className="h-3 w-3 mr-1" />
                          Breaking
                        </Badge>
                        <Badge className={getCategoryColor(article.category)}>
                          {article.category.replace('_', ' ')}
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          {formatTimeAgo(article.publishedAt)}
                        </span>
                      </div>
                      <CardTitle className="text-red-900">{article.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-red-800 mb-4">{article.excerpt}</p>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-red-700">
                          {article.sourceName} • {article.author}
                        </span>
                        <Button size="sm" className="bg-red-600 hover:bg-red-700">
                          <ExternalLink className="h-3 w-3 mr-1" />
                          Read Full Story
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="sources" className="space-y-4">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {sources.map((source) => (
                <Card key={source.id}>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <CardTitle className="text-base">{source.name}</CardTitle>
                      <Badge variant="outline">
                        {source.credibilityScore}% credible
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <p className="text-sm text-muted-foreground capitalize">
                        Category: {source.category.replace('_', ' ')}
                      </p>
                      <Button variant="outline" size="sm" className="w-full">
                        <Rss className="h-3 w-3 mr-2" />
                        Follow Source
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid md:grid-cols-4 gap-4">
              <Card>
                <CardContent className="pt-6">
                  <div className="text-2xl font-bold">{articles.length}</div>
                  <p className="text-xs text-muted-foreground">Total Articles</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <div className="text-2xl font-bold">{breakingNews.length}</div>
                  <p className="text-xs text-muted-foreground">Breaking News</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <div className="text-2xl font-bold">{sources.length}</div>
                  <p className="text-xs text-muted-foreground">News Sources</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <div className="text-2xl font-bold">
                    {articles.filter(a => a.trending).length}
                  </div>
                  <p className="text-xs text-muted-foreground">Trending</p>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>News Category Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Analytics dashboard showing distribution of news articles by category,
                  source credibility scores, and trending topics would be displayed here.
                </p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default NewsEnhanced;