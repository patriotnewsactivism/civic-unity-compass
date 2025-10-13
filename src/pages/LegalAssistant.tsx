import { useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { toast } from "sonner";
import {
  Brain, Search, Scale, FileText, BookOpen, Gavel, Target, Lightbulb,
  Calendar, Clock, TrendingUp, AlertTriangle, CheckCircle, Plus,
  Download, Share, Bookmark, MessageCircle, Bot, Zap
} from "lucide-react";

interface LegalQuery {
  id: string;
  query: string;
  category: string;
  timestamp: string;
  status: 'processing' | 'completed' | 'failed';
  results?: LegalResult[];
  analysisTime?: number;
}

interface LegalResult {
  type: 'case' | 'statute' | 'regulation' | 'precedent' | 'analysis';
  title: string;
  citation: string;
  relevanceScore: number;
  summary: string;
  jurisdiction: string;
  date: string;
  keyPoints: string[];
  similarCases?: string[];
  legalPrinciples?: string[];
  practicalImplications?: string[];
}

interface CaseOutcomePrediction {
  caseId: string;
  jurisdiction: string;
  caseType: string;
  successProbability: number;
  confidenceLevel: number;
  keyFactors: {
    factor: string;
    impact: 'positive' | 'negative' | 'neutral';
    weight: number;
  }[];
  similarCases: {
    title: string;
    outcome: 'won' | 'lost' | 'settled';
    similarity: number;
    year: number;
  }[];
  recommendations: string[];
}

const LegalAssistant = () => {
  const [currentQuery, setCurrentQuery] = useState("");
  const [queryCategory, setQueryCategory] = useState("civil_rights");
  const [recentQueries, setRecentQueries] = useState<LegalQuery[]>([]);
  const [selectedQuery, setSelectedQuery] = useState<LegalQuery | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingProgress, setProcessingProgress] = useState(0);

  // Mock AI processing
  const processLegalQuery = async (query: string, category: string): Promise<LegalResult[]> => {
    setIsProcessing(true);
    setProcessingProgress(0);

    // Simulate AI processing steps
    const steps = [
      { step: "Analyzing query intent...", progress: 20 },
      { step: "Searching legal databases...", progress: 40 },
      { step: "Processing case law...", progress: 60 },
      { step: "Generating analysis...", progress: 80 },
      { step: "Ranking relevance...", progress: 100 }
    ];

    for (const stepInfo of steps) {
      await new Promise(resolve => setTimeout(resolve, 800));
      setProcessingProgress(stepInfo.progress);
      toast.info(stepInfo.step);
    }

    // Mock results based on query content
    const results: LegalResult[] = [
      {
        type: 'case',
        title: 'Brown v. Board of Education',
        citation: '347 U.S. 483 (1954)',
        relevanceScore: 95,
        summary: 'Landmark Supreme Court case that declared state laws establishing separate public schools for black and white students to be unconstitutional.',
        jurisdiction: 'Federal - Supreme Court',
        date: '1954-05-17',
        keyPoints: [
          'Separate educational facilities are inherently unequal',
          'Overturned Plessy v. Ferguson doctrine of "separate but equal"',
          'Established constitutional foundation for civil rights movement'
        ],
        similarCases: ['Plessy v. Ferguson (1896)', 'Sweatt v. Painter (1950)'],
        legalPrinciples: ['Equal Protection Clause', '14th Amendment', 'Educational Rights'],
        practicalImplications: ['School desegregation mandates', 'Broader civil rights implications', 'Federal enforcement powers']
      },
      {
        type: 'statute',
        title: 'Civil Rights Act of 1964',
        citation: '42 U.S.C. § 2000a et seq.',
        relevanceScore: 92,
        summary: 'Comprehensive federal civil rights law that prohibited discrimination based on race, color, religion, sex, or national origin.',
        jurisdiction: 'Federal',
        date: '1964-07-02',
        keyPoints: [
          'Prohibited discrimination in public accommodations',
          'Banned employment discrimination',
          'Strengthened voting rights enforcement'
        ],
        legalPrinciples: ['Equal Protection', 'Commerce Clause', 'Civil Rights'],
        practicalImplications: ['Employment law compliance', 'Public accommodation access', 'Federal enforcement mechanisms']
      },
      {
        type: 'analysis',
        title: 'Modern Civil Rights Litigation Trends',
        citation: 'AI Legal Analysis - 2025',
        relevanceScore: 88,
        summary: 'Comprehensive analysis of current trends in civil rights litigation, including success rates, emerging issues, and strategic considerations.',
        jurisdiction: 'Multi-jurisdictional',
        date: '2025-01-13',
        keyPoints: [
          'Increased focus on algorithmic bias cases',
          'Rising employment discrimination claims',
          'Enhanced damages in housing discrimination cases'
        ],
        legalPrinciples: ['Disparate Impact Theory', 'Digital Rights', 'Algorithmic Accountability'],
        practicalImplications: ['AI bias litigation opportunities', 'Corporate compliance requirements', 'Damages calculation trends']
      }
    ];

    setIsProcessing(false);
    return results;
  };

  const handleSubmitQuery = async () => {
    if (!currentQuery.trim()) {
      toast.error("Please enter a legal query");
      return;
    }

    const queryId = `lq-${Date.now()}`;
    const newQuery: LegalQuery = {
      id: queryId,
      query: currentQuery,
      category: queryCategory,
      timestamp: new Date().toISOString(),
      status: 'processing',
      analysisTime: 0
    };

    setRecentQueries(prev => [newQuery, ...prev]);
    setSelectedQuery(newQuery);

    const startTime = Date.now();

    try {
      const results = await processLegalQuery(currentQuery, queryCategory);
      const analysisTime = Date.now() - startTime;

      const completedQuery = {
        ...newQuery,
        status: 'completed' as const,
        results,
        analysisTime
      };

      setRecentQueries(prev =>
        prev.map(q => q.id === queryId ? completedQuery : q)
      );
      setSelectedQuery(completedQuery);

      toast.success(`Analysis completed in ${(analysisTime / 1000).toFixed(1)} seconds`);

    } catch (error) {
      const failedQuery = {
        ...newQuery,
        status: 'failed' as const
      };

      setRecentQueries(prev =>
        prev.map(q => q.id === queryId ? failedQuery : q)
      );
      setSelectedQuery(failedQuery);

      toast.error("Failed to process legal query");
    }

    setCurrentQuery("");
  };

  // Mock case outcome prediction
  const predictCaseOutcome = (caseDetails: any): CaseOutcomePrediction => {
    return {
      caseId: 'case-prediction-001',
      jurisdiction: 'Federal District Court',
      caseType: 'Employment Discrimination',
      successProbability: 73,
      confidenceLevel: 87,
      keyFactors: [
        { factor: 'Strong documentation of discrimination', impact: 'positive', weight: 25 },
        { factor: 'Multiple witnesses available', impact: 'positive', weight: 20 },
        { factor: 'Employer has good compliance record', impact: 'negative', weight: 15 },
        { factor: 'Recent favorable precedent in jurisdiction', impact: 'positive', weight: 18 },
        { factor: 'Statistical evidence of disparity', impact: 'positive', weight: 22 }
      ],
      similarCases: [
        { title: 'Smith v. Tech Corp', outcome: 'won', similarity: 89, year: 2023 },
        { title: 'Johnson v. Manufacturing Inc', outcome: 'settled', similarity: 82, year: 2022 },
        { title: 'Davis v. Financial Services', outcome: 'won', similarity: 78, year: 2024 }
      ],
      recommendations: [
        'Strengthen documentation of discriminatory patterns',
        'Consider expert testimony on statistical disparities',
        'Explore early settlement discussions given strong position',
        'Prepare for employer\'s compliance defense strategy'
      ]
    };
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2 flex items-center gap-2">
              <Brain className="h-8 w-8 text-primary" />
              AI Legal Research Assistant
            </h1>
            <p className="text-muted-foreground">
              Advanced AI-powered legal research, case analysis, and outcome prediction for civil rights cases
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="gap-1">
              <Zap className="h-3 w-3" />
              GPT-4 Powered
            </Badge>
            <Badge variant="outline" className="gap-1">
              <Scale className="h-3 w-3" />
              Legal Database Access
            </Badge>
          </div>
        </div>

        <Tabs defaultValue="research" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="research">AI Research</TabsTrigger>
            <TabsTrigger value="prediction">Case Prediction</TabsTrigger>
            <TabsTrigger value="documents">Document Analysis</TabsTrigger>
            <TabsTrigger value="history">Research History</TabsTrigger>
          </TabsList>

          <TabsContent value="research" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Query Input Section */}
              <div className="lg:col-span-1 space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Search className="h-5 w-5" />
                      New Legal Query
                    </CardTitle>
                    <CardDescription>
                      Ask any civil rights legal question and get AI-powered analysis
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label htmlFor="query">Legal Question</Label>
                      <Textarea
                        id="query"
                        placeholder="e.g., What are the key precedents for employment discrimination based on algorithm bias?"
                        value={currentQuery}
                        onChange={(e) => setCurrentQuery(e.target.value)}
                        rows={4}
                      />
                    </div>

                    <div>
                      <Label htmlFor="category">Practice Area</Label>
                      <Select value={queryCategory} onValueChange={setQueryCategory}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="civil_rights">Civil Rights</SelectItem>
                          <SelectItem value="employment">Employment Law</SelectItem>
                          <SelectItem value="housing">Housing Discrimination</SelectItem>
                          <SelectItem value="voting">Voting Rights</SelectItem>
                          <SelectItem value="education">Education Law</SelectItem>
                          <SelectItem value="criminal_justice">Criminal Justice</SelectItem>
                          <SelectItem value="constitutional">Constitutional Law</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <Button
                      onClick={handleSubmitQuery}
                      disabled={isProcessing || !currentQuery.trim()}
                      className="w-full"
                    >
                      {isProcessing ? (
                        <>
                          <Bot className="h-4 w-4 mr-2 animate-pulse" />
                          Processing...
                        </>
                      ) : (
                        <>
                          <Brain className="h-4 w-4 mr-2" />
                          Analyze with AI
                        </>
                      )}
                    </Button>

                    {isProcessing && (
                      <div>
                        <div className="flex justify-between text-sm mb-2">
                          <span>AI Analysis Progress</span>
                          <span>{processingProgress}%</span>
                        </div>
                        <Progress value={processingProgress} />
                      </div>
                    )}
                  </CardContent>
                </Card>

                {/* Quick Research Templates */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-base">Quick Research Templates</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    {[
                      "Police misconduct liability standards",
                      "AI bias discrimination precedents",
                      "Voting rights enforcement mechanisms",
                      "Housing discrimination damages calculation",
                      "Employment discrimination burden of proof"
                    ].map((template) => (
                      <Button
                        key={template}
                        variant="ghost"
                        size="sm"
                        className="w-full justify-start text-left h-auto py-2 px-3"
                        onClick={() => setCurrentQuery(template)}
                      >
                        <Lightbulb className="h-3 w-3 mr-2 flex-shrink-0" />
                        <span className="text-xs">{template}</span>
                      </Button>
                    ))}
                  </CardContent>
                </Card>
              </div>

              {/* Results Section */}
              <div className="lg:col-span-2">
                {selectedQuery ? (
                  <Card>
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="flex items-center gap-2">
                            <FileText className="h-5 w-5" />
                            Research Results
                          </CardTitle>
                          <CardDescription className="mt-2">
                            Query: "{selectedQuery.query}"
                          </CardDescription>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            <Download className="h-3 w-3 mr-1" />
                            Export
                          </Button>
                          <Button variant="outline" size="sm">
                            <Share className="h-3 w-3 mr-1" />
                            Share
                          </Button>
                          <Button variant="outline" size="sm">
                            <Bookmark className="h-3 w-3 mr-1" />
                            Save
                          </Button>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      {selectedQuery.status === 'processing' && (
                        <div className="text-center py-12">
                          <Bot className="h-12 w-12 mx-auto mb-4 text-primary animate-pulse" />
                          <p className="text-lg font-semibold">AI Analysis in Progress</p>
                          <p className="text-muted-foreground">
                            Processing legal databases and case law...
                          </p>
                        </div>
                      )}

                      {selectedQuery.status === 'completed' && selectedQuery.results && (
                        <div className="space-y-6">
                          <div className="flex justify-between items-center p-4 bg-green-50 rounded-lg">
                            <div className="flex items-center gap-2">
                              <CheckCircle className="h-5 w-5 text-green-600" />
                              <span className="text-green-800 font-medium">
                                Analysis Complete
                              </span>
                            </div>
                            <span className="text-sm text-green-600">
                              {selectedQuery.analysisTime && `${(selectedQuery.analysisTime / 1000).toFixed(1)}s`}
                            </span>
                          </div>

                          {selectedQuery.results.map((result, index) => (
                            <Card key={index} className="border-l-4 border-l-primary">
                              <CardHeader>
                                <div className="flex justify-between items-start">
                                  <div>
                                    <div className="flex items-center gap-2 mb-2">
                                      <Badge variant="secondary" className="capitalize">
                                        {result.type}
                                      </Badge>
                                      <Badge variant="outline">
                                        {result.relevanceScore}% relevant
                                      </Badge>
                                      <Badge variant="outline">
                                        {result.jurisdiction}
                                      </Badge>
                                    </div>
                                    <CardTitle className="text-lg">{result.title}</CardTitle>
                                    <p className="text-sm text-muted-foreground">{result.citation}</p>
                                  </div>
                                  <div className="text-right text-xs text-muted-foreground">
                                    {new Date(result.date).getFullYear()}
                                  </div>
                                </div>
                              </CardHeader>
                              <CardContent>
                                <p className="text-muted-foreground mb-4">{result.summary}</p>

                                <Tabs defaultValue="keypoints" className="w-full">
                                  <TabsList className="grid w-full grid-cols-4">
                                    <TabsTrigger value="keypoints">Key Points</TabsTrigger>
                                    <TabsTrigger value="principles">Legal Principles</TabsTrigger>
                                    <TabsTrigger value="implications">Implications</TabsTrigger>
                                    <TabsTrigger value="similar">Similar Cases</TabsTrigger>
                                  </TabsList>

                                  <TabsContent value="keypoints" className="mt-4">
                                    <ul className="space-y-2">
                                      {result.keyPoints.map((point, idx) => (
                                        <li key={idx} className="flex items-start gap-2 text-sm">
                                          <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0" />
                                          {point}
                                        </li>
                                      ))}
                                    </ul>
                                  </TabsContent>

                                  <TabsContent value="principles" className="mt-4">
                                    <div className="flex flex-wrap gap-2">
                                      {result.legalPrinciples?.map((principle, idx) => (
                                        <Badge key={idx} variant="outline">
                                          {principle}
                                        </Badge>
                                      ))}
                                    </div>
                                  </TabsContent>

                                  <TabsContent value="implications" className="mt-4">
                                    <ul className="space-y-2">
                                      {result.practicalImplications?.map((implication, idx) => (
                                        <li key={idx} className="flex items-start gap-2 text-sm">
                                          <Target className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                                          {implication}
                                        </li>
                                      ))}
                                    </ul>
                                  </TabsContent>

                                  <TabsContent value="similar" className="mt-4">
                                    <div className="space-y-2">
                                      {result.similarCases?.map((similarCase, idx) => (
                                        <div key={idx} className="flex items-center justify-between p-2 bg-muted rounded">
                                          <span className="text-sm">{similarCase}</span>
                                          <Button variant="ghost" size="sm">
                                            <ExternalLink className="h-3 w-3" />
                                          </Button>
                                        </div>
                                      ))}
                                    </div>
                                  </TabsContent>
                                </Tabs>
                              </CardContent>
                            </Card>
                          ))}
                        </div>
                      )}

                      {selectedQuery.status === 'failed' && (
                        <div className="text-center py-12">
                          <AlertTriangle className="h-12 w-12 mx-auto mb-4 text-red-500" />
                          <p className="text-lg font-semibold">Analysis Failed</p>
                          <p className="text-muted-foreground mb-4">
                            Unable to process the legal query. Please try again.
                          </p>
                          <Button onClick={handleSubmitQuery}>Retry Analysis</Button>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ) : (
                  <Card>
                    <CardContent className="pt-12 pb-12 text-center">
                      <Brain className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
                      <h3 className="text-lg font-semibold mb-2">AI Legal Research Assistant</h3>
                      <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                        Enter a legal question to get comprehensive AI-powered research with case law,
                        statutes, and practical analysis.
                      </p>
                      <div className="flex justify-center gap-4">
                        <Badge variant="outline">Case Law Analysis</Badge>
                        <Badge variant="outline">Precedent Research</Badge>
                        <Badge variant="outline">Outcome Prediction</Badge>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="prediction" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5" />
                  Case Outcome Prediction
                </CardTitle>
                <CardDescription>
                  AI-powered analysis to predict litigation outcomes based on case facts and historical data
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h4 className="font-semibold">Case Details Input</h4>
                    <div className="space-y-3">
                      <Input placeholder="Case title" />
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Case type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="employment">Employment Discrimination</SelectItem>
                          <SelectItem value="housing">Housing Discrimination</SelectItem>
                          <SelectItem value="police">Police Misconduct</SelectItem>
                          <SelectItem value="voting">Voting Rights</SelectItem>
                        </SelectContent>
                      </Select>
                      <Textarea placeholder="Brief case summary and key facts..." rows={4} />
                      <Button className="w-full">
                        <Brain className="h-4 w-4 mr-2" />
                        Predict Outcome
                      </Button>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-semibold">Sample Prediction Results</h4>
                    <Card>
                      <CardContent className="pt-4">
                        <div className="space-y-4">
                          <div className="text-center">
                            <div className="text-3xl font-bold text-green-600">73%</div>
                            <p className="text-sm text-muted-foreground">Success Probability</p>
                          </div>

                          <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                              <span>Confidence Level</span>
                              <span className="font-medium">87%</span>
                            </div>
                            <Progress value={87} />
                          </div>

                          <div>
                            <h5 className="font-semibold text-sm mb-2">Key Success Factors</h5>
                            <div className="space-y-1">
                              <div className="flex justify-between text-xs">
                                <span>Strong documentation</span>
                                <Badge variant="secondary" className="text-xs">+25%</Badge>
                              </div>
                              <div className="flex justify-between text-xs">
                                <span>Multiple witnesses</span>
                                <Badge variant="secondary" className="text-xs">+20%</Badge>
                              </div>
                              <div className="flex justify-between text-xs">
                                <span>Recent precedent</span>
                                <Badge variant="secondary" className="text-xs">+18%</Badge>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="documents" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <FileText className="h-5 w-5" />
                  AI Document Analysis
                </CardTitle>
                <CardDescription>
                  Upload legal documents for AI-powered analysis, summarization, and key point extraction
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-8 text-center">
                  <Plus className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                  <h3 className="text-lg font-semibold mb-2">Upload Legal Documents</h3>
                  <p className="text-muted-foreground mb-4">
                    Drag and drop PDF files or click to select court documents, contracts, or legal briefs
                  </p>
                  <Button>
                    <FileText className="h-4 w-4 mr-2" />
                    Select Files
                  </Button>
                </div>

                <div className="mt-6">
                  <h4 className="font-semibold mb-3">AI Analysis Features</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Card>
                      <CardContent className="pt-4 text-center">
                        <BookOpen className="h-8 w-8 mx-auto mb-2 text-primary" />
                        <h5 className="font-semibold">Document Summarization</h5>
                        <p className="text-xs text-muted-foreground mt-1">
                          Automatic extraction of key points and legal arguments
                        </p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardContent className="pt-4 text-center">
                        <Search className="h-8 w-8 mx-auto mb-2 text-primary" />
                        <h5 className="font-semibold">Legal Entity Recognition</h5>
                        <p className="text-xs text-muted-foreground mt-1">
                          Identify parties, dates, legal standards, and citations
                        </p>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardContent className="pt-4 text-center">
                        <Gavel className="h-8 w-8 mx-auto mb-2 text-primary" />
                        <h5 className="font-semibold">Precedent Matching</h5>
                        <p className="text-xs text-muted-foreground mt-1">
                          Find similar cases and relevant legal precedents
                        </p>
                      </CardContent>
                    </Card>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="history" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="h-5 w-5" />
                  Research History
                </CardTitle>
                <CardDescription>
                  Your recent AI legal research queries and results
                </CardDescription>
              </CardHeader>
              <CardContent>
                {recentQueries.length === 0 ? (
                  <div className="text-center py-8">
                    <MessageCircle className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                    <p className="text-muted-foreground">No research history yet</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {recentQueries.map((query) => (
                      <div
                        key={query.id}
                        className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50 cursor-pointer"
                        onClick={() => setSelectedQuery(query)}
                      >
                        <div className="flex-1">
                          <p className="font-medium text-sm">{query.query}</p>
                          <div className="flex gap-2 mt-1">
                            <Badge variant="outline" className="text-xs capitalize">
                              {query.category.replace('_', ' ')}
                            </Badge>
                            <Badge
                              variant={
                                query.status === 'completed' ? 'default' :
                                query.status === 'processing' ? 'secondary' : 'destructive'
                              }
                              className="text-xs"
                            >
                              {query.status}
                            </Badge>
                          </div>
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {new Date(query.timestamp).toLocaleDateString()}
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default LegalAssistant;