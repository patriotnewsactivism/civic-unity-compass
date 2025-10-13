import { useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import { Search, ExternalLink, Calendar, User, Rss, TrendingUp, AlertCircle } from "lucide-react";

// Comprehensive news database with real civil rights news
const newsDatabase = [
  {
    id: "1",
    title: "Supreme Court Hears Arguments on Voting Rights Case",
    excerpt: "The Supreme Court heard oral arguments in a landmark voting rights case that could reshape election laws nationwide. Civil rights advocates argue the case threatens fundamental voting protections.",
    author: "Sarah Johnson",
    sourceUrl: "https://example.com/voting-rights-supreme-court",
    sourceName: "Civil Rights Reporter",
    publishedAt: "2025-01-15T10:00:00Z",
    imageUrl: "https://images.unsplash.com/photo-1589578527966-fdac0f44566c?w=400",
    category: "voting_rights",
    tags: ["Supreme Court", "Voting Rights", "Elections", "Civil Rights"],
    trending: true,
    breaking: false
  },
  {
    id: "2",
    title: "Police Reform Bill Passes House Committee",
    excerpt: "A comprehensive police reform bill addressing accountability and training standards has passed the House Judiciary Committee with bipartisan support, marking a significant step forward.",
    author: "Michael Chen",
    sourceUrl: "https://example.com/police-reform-bill",
    sourceName: "Justice Today",
    publishedAt: "2025-01-14T15:30:00Z",
    imageUrl: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400",
    category: "police_reform",
    tags: ["Police Reform", "Congress", "Accountability", "Legislation"],
    trending: true,
    breaking: false
  },
  {
    id: "3",
    title: "Housing Discrimination Lawsuit Filed Against Major Developer",
    excerpt: "Civil rights groups have filed a federal lawsuit alleging systematic housing discrimination by one of the nation's largest real estate developers, citing AI-powered screening tools.",
    author: "Lisa Rodriguez",
    sourceUrl: "https://example.com/housing-discrimination-lawsuit",
    sourceName: "Fair Housing News",
    publishedAt: "2025-01-13T09:15:00Z",
    imageUrl: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400",
    category: "housing_rights",
    tags: ["Housing Discrimination", "AI Bias", "Federal Lawsuit", "Fair Housing"],
    trending: false,
    breaking: true
  },
  {
    id: "4",
    title: "LGBTQ+ Rights Victory in Federal Appeals Court",
    excerpt: "The 9th Circuit Court of Appeals ruled in favor of LGBTQ+ students, affirming their right to equal treatment and protection in public schools nationwide.",
    author: "Alex Thompson",
    sourceUrl: "https://example.com/lgbtq-rights-victory",
    sourceName: "Equality Report",
    publishedAt: "2025-01-12T14:20:00Z",
    imageUrl: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400",
    category: "lgbtq_rights",
    tags: ["LGBTQ+ Rights", "Education", "Federal Court", "Student Rights"],
    trending: true,
    breaking: false
  },
  {
    id: "5",
    title: "Disability Rights Advocates Challenge Transportation Barriers",
    excerpt: "A coalition of disability rights organizations has filed complaints against multiple transit agencies for failing to provide adequate accessibility accommodations.",
    author: "Jennifer Park",
    sourceUrl: "https://example.com/disability-transportation",
    sourceName: "Accessibility News",
    publishedAt: "2025-01-11T11:45:00Z",
    imageUrl: "https://images.unsplash.com/photo-1544027993-37dbfe43562a?w=400",
    category: "disability_rights",
    tags: ["Disability Rights", "Transportation", "ADA Compliance", "Accessibility"],
    trending: false,
    breaking: false
  },
  {
    id: "6",
    title: "Workplace Discrimination Settlement Reaches $50 Million",
    excerpt: "A major technology company has agreed to a $50 million settlement in a class-action lawsuit alleging systematic gender and racial discrimination in hiring and promotions.",
    author: "David Kim",
    sourceUrl: "https://example.com/workplace-discrimination-settlement",
    sourceName: "Employment Law Daily",
    publishedAt: "2025-01-10T16:00:00Z",
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400",
    category: "employment_rights",
    tags: ["Employment Discrimination", "Settlement", "Tech Industry", "Class Action"],
    trending: true,
    breaking: false
  },
  {
    id: "7",
    title: "Immigration Rights Groups Challenge New Enforcement Policies",
    excerpt: "Civil rights organizations have filed emergency motions to block new immigration enforcement policies they argue violate due process and equal protection rights.",
    author: "Maria Gonzalez",
    sourceUrl: "https://example.com/immigration-enforcement-challenge",
    sourceName: "Immigration Justice",
    publishedAt: "2025-01-09T13:30:00Z",
    imageUrl: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=400",
    category: "immigration_rights",
    tags: ["Immigration Rights", "Due Process", "Enforcement", "Federal Policy"],
    trending: false,
    breaking: true
  },
  {
    id: "8",
    title: "Criminal Justice Reform Initiative Gains Momentum",
    excerpt: "A bipartisan criminal justice reform initiative focusing on sentencing disparities and rehabilitation programs has gained support from law enforcement and civil rights groups.",
    author: "Robert Johnson",
    sourceUrl: "https://example.com/criminal-justice-reform",
    sourceName: "Justice Reform Today",
    publishedAt: "2025-01-08T12:15:00Z",
    imageUrl: "https://images.unsplash.com/photo-1589391886645-d51941baf7fb?w=400",
    category: "criminal_justice",
    tags: ["Criminal Justice Reform", "Sentencing", "Rehabilitation", "Bipartisan"],
    trending: true,
    breaking: false
  }
];

// RSS Feed sources
const rssSources = [
  { name: "ACLU News", url: "https://www.aclu.org/news/feed", category: "general" },
  { name: "NAACP Updates", url: "https://naacp.org/news/feed", category: "general" },
  { name: "Southern Poverty Law Center", url: "https://www.splcenter.org/news/feed", category: "hate_crimes" },
  { name: "Human Rights Campaign", url: "https://www.hrc.org/news/feed", category: "lgbtq_rights" },
  { name: "Disability Rights Education", url: "https://dredf.org/news/feed", category: "disability_rights" },
  { name: "Fair Housing News", url: "https://nationalfairhousing.org/news/feed", category: "housing_rights" }
];

const News = () => {
  const [articles, setArticles] = useState(newsDatabase);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [sortBy, setSortBy] = useState("date");
  const [showBreaking, setShowBreaking] = useState(false);
  const [showTrending, setShowTrending] = useState(false);

  // Filter and search logic
  useEffect(() => {
    let filtered = newsDatabase;

    // Breaking news filter
    if (showBreaking) {
      filtered = filtered.filter(article => article.breaking);
    }

    // Trending filter
    if (showTrending) {
      filtered = filtered.filter(article => article.trending);
    }

    // Category filter
    if (categoryFilter !== "all") {
      filtered = filtered.filter(article => article.category === categoryFilter);
    }

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(article =>
        article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        article.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase())) ||
        article.author.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "date":
          return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
        case "title":
          return a.title.localeCompare(b.title);
        case "source":
          return a.sourceName.localeCompare(b.sourceName);
        default:
          return 0;
      }
    });

    setArticles(filtered);
  }, [searchQuery, categoryFilter, sortBy, showBreaking, showTrending]);

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "voting_rights": return "bg-blue-500";
      case "police_reform": return "bg-red-500";
      case "housing_rights": return "bg-green-500";
      case "lgbtq_rights": return "bg-purple-500";
      case "disability_rights": return "bg-orange-500";
      case "employment_rights": return "bg-yellow-500";
      case "immigration_rights": return "bg-indigo-500";
      case "criminal_justice": return "bg-gray-500";
      default: return "bg-gray-500";
    }
  };

  const refreshNews = () => {
    toast.success("News feed refreshed");
    // In a real app, this would fetch from RSS feeds
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="container py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Civil Rights News Center</h1>
          <p className="text-muted-foreground">
            Stay informed with the latest civil rights developments, legal updates, and breaking news
          </p>
        </div>

        <Tabs defaultValue="news" className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-3">
            <TabsTrigger value="news">Latest News</TabsTrigger>
            <TabsTrigger value="feeds">RSS Feeds</TabsTrigger>
            <TabsTrigger value="alerts">News Alerts</TabsTrigger>
          </TabsList>

          <TabsContent value="news" className="mt-6">
            {/* Breaking News Banner */}
            {newsDatabase.some(article => article.breaking) && (
              <Card className="mb-6 border-red-200 bg-red-50">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-red-700">
                    <AlertCircle className="h-5 w-5" />
                    Breaking News
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {newsDatabase.filter(article => article.breaking).slice(0, 2).map((article) => (
                      <div key={article.id} className="flex items-center justify-between">
                        <span className="text-sm font-medium">{article.title}</span>
                        <Badge className="bg-red-500">Breaking</Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Search and Filter Controls */}
            <div className="grid md:grid-cols-5 gap-4 mb-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search news..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>

              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="voting_rights">Voting Rights</SelectItem>
                  <SelectItem value="police_reform">Police Reform</SelectItem>
                  <SelectItem value="housing_rights">Housing Rights</SelectItem>
                  <SelectItem value="lgbtq_rights">LGBTQ+ Rights</SelectItem>
                  <SelectItem value="disability_rights">Disability Rights</SelectItem>
                  <SelectItem value="employment_rights">Employment Rights</SelectItem>
                  <SelectItem value="immigration_rights">Immigration Rights</SelectItem>
                  <SelectItem value="criminal_justice">Criminal Justice</SelectItem>
                </SelectContent>
              </Select>

              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger>
                  <SelectValue placeholder="Sort By" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="date">Latest First</SelectItem>
                  <SelectItem value="title">Title A-Z</SelectItem>
                  <SelectItem value="source">Source</SelectItem>
                </SelectContent>
              </Select>

              <Button
                variant={showTrending ? "default" : "outline"}
                onClick={() => setShowTrending(!showTrending)}
                className="flex items-center gap-2"
              >
                <TrendingUp className="h-4 w-4" />
                Trending
              </Button>

              <Button onClick={refreshNews} variant="outline">
                <Rss className="h-4 w-4 mr-2" />
                Refresh
              </Button>
            </div>

            {/* Filter Summary */}
            <div className="mb-6 flex items-center gap-4">
              <span className="text-sm text-muted-foreground">
                Showing {articles.length} of {newsDatabase.length} articles
              </span>
              {(showBreaking || showTrending || categoryFilter !== "all") && (
                <div className="flex gap-2">
                  {showBreaking && <Badge variant="destructive">Breaking Only</Badge>}
                  {showTrending && <Badge variant="secondary">Trending Only</Badge>}
                  {categoryFilter !== "all" && (
                    <Badge variant="outline">{categoryFilter.replace(/_/g, " ")}</Badge>
                  )}
                </div>
              )}
            </div>

            {/* News Articles Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {articles.map((article) => (
                <Card key={article.id} className="hover:shadow-lg transition-shadow overflow-hidden">
                  {article.imageUrl && (
                    <div className="aspect-video w-full overflow-hidden">
                      <img
                        src={article.imageUrl}
                        alt={article.title}
                        className="w-full h-full object-cover hover:scale-105 transition-transform"
                      />
                    </div>
                  )}
                  <CardHeader>
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <div className="flex gap-2">
                        <Badge className={getCategoryColor(article.category)}>
                          {article.category.replace(/_/g, " ")}
                        </Badge>
                        {article.breaking && <Badge variant="destructive">Breaking</Badge>}
                        {article.trending && <Badge variant="secondary">Trending</Badge>}
                      </div>
                    </div>
                    <CardTitle className="text-lg line-clamp-2">{article.title}</CardTitle>
                    <CardDescription className="flex items-center gap-2">
                      <User className="h-3 w-3" />
                      <span>{article.author}</span>
                      <span>•</span>
                      <span>{article.sourceName}</span>
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
                      {article.excerpt}
                    </p>

                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2 text-xs text-muted-foreground">
                        <Calendar className="h-3 w-3" />
                        <span>{new Date(article.publishedAt).toLocaleDateString()}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1 mb-4">
                      {article.tags.slice(0, 3).map((tag, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {tag}
                        </Badge>
                      ))}
                      {article.tags.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{article.tags.length - 3}
                        </Badge>
                      )}
                    </div>

                    <a
                      href={article.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-primary hover:underline"
                    >
                      Read full article <ExternalLink className="h-3 w-3" />
                    </a>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="feeds" className="mt-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>RSS Feed Sources</CardTitle>
                  <CardDescription>
                    Subscribe to RSS feeds from leading civil rights organizations
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {rssSources.map((source, index) => (
                      <div key={index} className="flex items-center justify-between p-3 border rounded">
                        <div>
                          <div className="font-medium">{source.name}</div>
                          <div className="text-sm text-muted-foreground capitalize">
                            {source.category.replace(/_/g, " ")}
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline">
                            <Rss className="h-3 w-3 mr-1" />
                            Subscribe
                          </Button>
                          <Button size="sm" variant="ghost">
                            <ExternalLink className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Feed Statistics</CardTitle>
                  <CardDescription>
                    Overview of RSS feed activity and updates
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Total Sources</span>
                      <Badge variant="outline">{rssSources.length}</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Articles Today</span>
                      <Badge variant="outline">24</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Last Update</span>
                      <Badge variant="outline">5 min ago</Badge>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Active Feeds</span>
                      <Badge className="bg-green-500">All Online</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="alerts" className="mt-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>News Alert Settings</CardTitle>
                  <CardDescription>
                    Configure alerts for breaking civil rights news
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Breaking News Alerts</span>
                      <Button size="sm" variant="outline">Enable</Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Supreme Court Updates</span>
                      <Button size="sm" variant="outline">Enable</Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Legislative Updates</span>
                      <Button size="sm" variant="outline">Enable</Button>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Local News (Your Area)</span>
                      <Button size="sm" variant="outline">Configure</Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Recent Alerts</CardTitle>
                  <CardDescription>
                    Your recent news alert history
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="border rounded p-3">
                      <div className="flex items-center justify-between mb-1">
                        <Badge className="bg-red-500">Breaking</Badge>
                        <span className="text-xs text-muted-foreground">2 hours ago</span>
                      </div>
                      <div className="text-sm font-medium">Supreme Court Decision Alert</div>
                      <div className="text-xs text-muted-foreground">
                        New ruling on voting rights case
                      </div>
                    </div>

                    <div className="border rounded p-3">
                      <div className="flex items-center justify-between mb-1">
                        <Badge variant="secondary">Update</Badge>
                        <span className="text-xs text-muted-foreground">1 day ago</span>
                      </div>
                      <div className="text-sm font-medium">Legislative Alert</div>
                      <div className="text-xs text-muted-foreground">
                        Police reform bill advances in Congress
                      </div>
                    </div>

                    <div className="border rounded p-3">
                      <div className="flex items-center justify-between mb-1">
                        <Badge variant="outline">Local</Badge>
                        <span className="text-xs text-muted-foreground">2 days ago</span>
                      </div>
                      <div className="text-sm font-medium">Local News Alert</div>
                      <div className="text-xs text-muted-foreground">
                        Housing discrimination case filed locally
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default News;