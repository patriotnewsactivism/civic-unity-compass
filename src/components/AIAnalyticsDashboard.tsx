import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import AIDocumentAnalysis from './AIDocumentAnalysis';
import CaseOutcomePredictor from './CaseOutcomePredictor';
import {
  Brain, TrendingUp, AlertTriangle, MapPin, Clock, Users,
  BarChart3, PieChart, Activity, Target, Zap, Shield,
  Crown, Lock, Star, FileText, Upload, CheckCircle
} from 'lucide-react';

interface PredictionData {
  area: string;
  riskScore: number;
  confidence: number;
  factors: string[];
  timeframe: string;
}

interface BiasPattern {
  id: string;
  type: 'racial' | 'economic' | 'geographic';
  severity: 'low' | 'medium' | 'high' | 'critical';
  description: string;
  affectedCommunities: string[];
  evidenceCount: number;
  confidence: number;
}

interface SentimentData {
  source: string;
  sentiment: 'positive' | 'neutral' | 'negative';
  score: number;
  mentions: number;
  trending: boolean;
}

const AIAnalyticsDashboard = ({ isPremium = false }) => {
  const [predictions, setPredictions] = useState<PredictionData[]>([]);
  const [biasPatterns, setBiasPatterns] = useState<BiasPattern[]>([]);
  const [sentimentData, setSentimentData] = useState<SentimentData[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [activeAITool, setActiveAITool] = useState<string>('overview');

  useEffect(() => {
    // Simulate AI processing
    if (isPremium) {
      generateAIInsights();
    }
  }, [isPremium]);

  const generateAIInsights = () => {
    setIsProcessing(true);

    // Simulate AI processing delay
    setTimeout(() => {
      // Generate mock predictions
      const mockPredictions: PredictionData[] = [
        {
          area: "Downtown Los Angeles",
          riskScore: 87,
          confidence: 92,
          factors: ["Historical incident density", "Recent protest activity", "Economic stress indicators"],
          timeframe: "Next 48 hours"
        },
        {
          area: "South Chicago",
          riskScore: 74,
          confidence: 88,
          factors: ["Weather patterns", "Event scheduling", "Community tensions"],
          timeframe: "Next 72 hours"
        },
        {
          area: "Brooklyn Heights, NYC",
          riskScore: 45,
          confidence: 76,
          factors: ["Low historical incidents", "Stable community metrics"],
          timeframe: "Next week"
        }
      ];

      // Generate mock bias patterns
      const mockBiasPatterns: BiasPattern[] = [
        {
          id: "bias_1",
          type: "racial",
          severity: "high",
          description: "Disproportionate traffic stops in predominantly Black neighborhoods",
          affectedCommunities: ["South LA", "Compton", "Watts"],
          evidenceCount: 247,
          confidence: 94
        },
        {
          id: "bias_2",
          type: "economic",
          severity: "medium",
          description: "Higher arrest rates in lower-income areas for similar offenses",
          affectedCommunities: ["Downtown", "Skid Row"],
          evidenceCount: 156,
          confidence: 82
        },
        {
          id: "bias_3",
          type: "geographic",
          severity: "critical",
          description: "Significantly longer response times in specific zip codes",
          affectedCommunities: ["East LA", "South Central"],
          evidenceCount: 389,
          confidence: 97
        }
      ];

      // Generate mock sentiment data
      const mockSentimentData: SentimentData[] = [
        {
          source: "Twitter/X",
          sentiment: "negative",
          score: -0.7,
          mentions: 12450,
          trending: true
        },
        {
          source: "Facebook",
          sentiment: "negative",
          score: -0.5,
          mentions: 8920,
          trending: false
        },
        {
          source: "Reddit",
          sentiment: "negative",
          score: -0.8,
          mentions: 5670,
          trending: true
        },
        {
          source: "News Articles",
          sentiment: "neutral",
          score: -0.2,
          mentions: 234,
          trending: false
        }
      ];

      setPredictions(mockPredictions);
      setBiasPatterns(mockBiasPatterns);
      setSentimentData(mockSentimentData);
      setIsProcessing(false);
    }, 2000);
  };

  const getRiskColor = (score: number) => {
    if (score >= 80) return 'text-red-600 bg-red-50';
    if (score >= 60) return 'text-orange-600 bg-orange-50';
    if (score >= 40) return 'text-yellow-600 bg-yellow-50';
    return 'text-green-600 bg-green-50';
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-red-600';
      case 'high': return 'bg-red-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return 'text-green-600';
      case 'negative': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  if (!isPremium) {
    return (
      <Card className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 backdrop-blur-sm z-10" />
        <div className="absolute inset-0 flex items-center justify-center z-20">
          <div className="text-center p-8">
            <Crown className="w-16 h-16 mx-auto mb-4 text-primary" />
            <h3 className="text-2xl font-bold mb-2">Premium AI Analytics</h3>
            <p className="text-muted-foreground mb-4 max-w-md">
              Unlock advanced AI-powered insights including predictive analysis,
              bias pattern detection, document analysis, and case outcome prediction.
            </p>
            <div className="flex items-center justify-center gap-2 mb-4">
              <Star className="w-4 h-4 text-yellow-500" />
              <span className="text-sm font-medium">Professional Plan Required</span>
            </div>
            <Button className="gap-2">
              <Crown className="w-4 h-4" />
              Upgrade to Premium
            </Button>
          </div>
        </div>

        {/* Blurred preview content */}
        <CardHeader className="blur-sm">
          <CardTitle className="flex items-center gap-2">
            <Brain className="w-6 h-6" />
            AI Analytics Dashboard
          </CardTitle>
          <CardDescription>
            Advanced AI-powered insights and predictive analytics
          </CardDescription>
        </CardHeader>
        <CardContent className="blur-sm">
          <div className="grid md:grid-cols-3 gap-4 mb-6">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Risk Predictions</p>
                    <p className="text-2xl font-bold">12</p>
                  </div>
                  <Target className="w-8 h-8 text-primary" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Bias Patterns</p>
                    <p className="text-2xl font-bold">7</p>
                  </div>
                  <AlertTriangle className="w-8 h-8 text-red-600" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Sentiment Score</p>
                    <p className="text-2xl font-bold">-0.6</p>
                  </div>
                  <Activity className="w-8 h-8 text-red-500" />
                </div>
              </CardContent>
            </Card>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <Brain className="w-8 h-8" />
            AI Analytics Dashboard
            <Badge className="bg-gradient-to-r from-primary to-accent text-white">
              <Crown className="w-3 h-3 mr-1" />
              Premium
            </Badge>
          </h1>
          <p className="text-muted-foreground">
            Advanced AI-powered insights and predictive analytics for civil rights monitoring
          </p>
        </div>
        {isProcessing && (
          <div className="flex items-center gap-2 text-primary">
            <Zap className="w-4 h-4 animate-pulse" />
            <span className="text-sm">AI Processing...</span>
          </div>
        )}
      </div>

      {/* AI Tools Navigation */}
      <Card>
        <CardHeader>
          <CardTitle>AI-Powered Tools</CardTitle>
          <CardDescription>
            Click on any tool to access advanced AI capabilities
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-4 gap-4">
            <Button
              variant={activeAITool === 'overview' ? 'default' : 'outline'}
              className="h-auto p-4 flex-col gap-2"
              onClick={() => setActiveAITool('overview')}
            >
              <BarChart3 className="w-8 h-8" />
              <div className="text-center">
                <div className="font-medium">AI Overview</div>
                <div className="text-xs text-muted-foreground">Predictive insights</div>
              </div>
            </Button>

            <Button
              variant={activeAITool === 'document' ? 'default' : 'outline'}
              className="h-auto p-4 flex-col gap-2"
              onClick={() => setActiveAITool('document')}
            >
              <FileText className="w-8 h-8" />
              <div className="text-center">
                <div className="font-medium">Document Analysis</div>
                <div className="text-xs text-muted-foreground">AI-powered review</div>
              </div>
            </Button>

            <Button
              variant={activeAITool === 'predictor' ? 'default' : 'outline'}
              className="h-auto p-4 flex-col gap-2"
              onClick={() => setActiveAITool('predictor')}
            >
              <Target className="w-8 h-8" />
              <div className="text-center">
                <div className="font-medium">Case Predictor</div>
                <div className="text-xs text-muted-foreground">Outcome prediction</div>
              </div>
            </Button>

            <Button
              variant={activeAITool === 'bias' ? 'default' : 'outline'}
              className="h-auto p-4 flex-col gap-2"
              onClick={() => setActiveAITool('bias')}
            >
              <AlertTriangle className="w-8 h-8" />
              <div className="text-center">
                <div className="font-medium">Bias Detection</div>
                <div className="text-xs text-muted-foreground">Pattern analysis</div>
              </div>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* AI Tool Content */}
      {activeAITool === 'overview' && (
        <Tabs defaultValue="predictions" className="w-full">
          <TabsList className="grid w-full max-w-2xl grid-cols-3">
            <TabsTrigger value="predictions">Risk Predictions</TabsTrigger>
            <TabsTrigger value="patterns">Bias Analysis</TabsTrigger>
            <TabsTrigger value="sentiment">Social Sentiment</TabsTrigger>
          </TabsList>

          <TabsContent value="predictions" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5" />
                  Predictive Risk Analysis
                </CardTitle>
                <CardDescription>
                  AI-powered predictions of high-risk areas and timeframes based on historical data
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {predictions.map((prediction, index) => (
                    <div key={index} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <MapPin className="w-5 h-5 text-primary" />
                          <div>
                            <h3 className="font-semibold">{prediction.area}</h3>
                            <p className="text-sm text-muted-foreground">{prediction.timeframe}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className={`text-2xl font-bold px-3 py-1 rounded-full ${getRiskColor(prediction.riskScore)}`}>
                            {prediction.riskScore}%
                          </div>
                          <div className="text-xs text-muted-foreground mt-1">
                            {prediction.confidence}% confidence
                          </div>
                        </div>
                      </div>

                      <div className="mb-3">
                        <label className="text-sm font-medium text-muted-foreground">Risk Score</label>
                        <Progress value={prediction.riskScore} className="mt-1" />
                      </div>

                      <div>
                        <label className="text-sm font-medium text-muted-foreground">Contributing Factors</label>
                        <div className="flex flex-wrap gap-2 mt-2">
                          {prediction.factors.map((factor, i) => (
                            <Badge key={i} variant="outline" className="text-xs">
                              {factor}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="patterns" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5" />
                  Systematic Bias Detection
                </CardTitle>
                <CardDescription>
                  AI-identified patterns of potential discrimination in law enforcement practices
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {biasPatterns.map((pattern) => (
                    <div key={pattern.id} className="border rounded-lg p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge className={`${getSeverityColor(pattern.severity)} text-white`}>
                              {pattern.severity.toUpperCase()}
                            </Badge>
                            <Badge variant="outline" className="capitalize">
                              {pattern.type} bias
                            </Badge>
                            <span className="text-sm text-muted-foreground">
                              {pattern.confidence}% confidence
                            </span>
                          </div>
                          <h3 className="font-semibold mb-2">{pattern.description}</h3>
                          <div className="text-sm text-muted-foreground mb-3">
                            <strong>Evidence Count:</strong> {pattern.evidenceCount} incidents
                          </div>
                          <div>
                            <label className="text-sm font-medium text-muted-foreground">Affected Communities</label>
                            <div className="flex flex-wrap gap-2 mt-1">
                              {pattern.affectedCommunities.map((community, i) => (
                                <Badge key={i} variant="secondary" className="text-xs">
                                  {community}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="sentiment" className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="w-5 h-5" />
                  Social Media Sentiment Analysis
                </CardTitle>
                <CardDescription>
                  Real-time monitoring of public sentiment regarding civil rights issues
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-4">
                  {sentimentData.map((data, index) => (
                    <div key={index} className="border rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold">{data.source}</h3>
                          {data.trending && (
                            <Badge className="bg-red-500 text-white animate-pulse">
                              <TrendingUp className="w-3 h-3 mr-1" />
                              Trending
                            </Badge>
                          )}
                        </div>
                        <div className={`font-bold ${getSentimentColor(data.sentiment)}`}>
                          {data.score.toFixed(2)}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex justify-between items-center text-sm">
                          <span className="text-muted-foreground">Sentiment</span>
                          <Badge
                            variant="outline"
                            className={`capitalize ${getSentimentColor(data.sentiment)}`}
                          >
                            {data.sentiment}
                          </Badge>
                        </div>
                        <div className="flex justify-between items-center text-sm">
                          <span className="text-muted-foreground">Mentions</span>
                          <span className="font-medium">{data.mentions.toLocaleString()}</span>
                        </div>
                      </div>

                      <Progress
                        value={Math.abs(data.score) * 100}
                        className="mt-3"
                      />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      )}

      {activeAITool === 'document' && (
        <AIDocumentAnalysis />
      )}

      {activeAITool === 'predictor' && (
        <CaseOutcomePredictor />
      )}

      {activeAITool === 'bias' && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5" />
              Advanced Bias Detection Engine
            </CardTitle>
            <CardDescription>
              AI-powered analysis of systematic discrimination patterns
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-3">Detection Algorithms</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <div className="font-medium">Natural Language Processing</div>
                      <div className="text-sm text-muted-foreground">Analyzes text for biased language patterns</div>
                    </div>
                    <Badge className="bg-green-600 text-white">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Active
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <div className="font-medium">Statistical Disparity Analysis</div>
                      <div className="text-sm text-muted-foreground">Identifies outcome disparities across groups</div>
                    </div>
                    <Badge className="bg-green-600 text-white">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Active
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <div className="font-medium">Pattern Recognition</div>
                      <div className="text-sm text-muted-foreground">Detects systematic discrimination patterns</div>
                    </div>
                    <Badge className="bg-green-600 text-white">
                      <CheckCircle className="w-3 h-3 mr-1" />
                      Active
                    </Badge>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-3">Recent Analysis Results</h4>
                <div className="space-y-3">
                  {biasPatterns.slice(0, 3).map((pattern, index) => (
                    <div key={index} className="p-3 border rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <Badge className={`${getSeverityColor(pattern.severity)} text-white text-xs`}>
                          {pattern.severity}
                        </Badge>
                        <span className="text-xs text-muted-foreground">
                          {pattern.confidence}% confidence
                        </span>
                      </div>
                      <div className="text-sm">{pattern.description}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default AIAnalyticsDashboard;