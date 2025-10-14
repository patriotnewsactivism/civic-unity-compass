import { useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import AIAnalyticsDashboard from '@/components/AIAnalyticsDashboard';
import ProfessionalReporting from '@/components/ProfessionalReporting';
import CaseManagement from '@/components/CaseManagement';
import TeamCollaboration from '@/components/TeamCollaboration';
import SubscriptionManager from '@/components/SubscriptionManager';
import {
  LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import {
  TrendingUp, TrendingDown, AlertTriangle, Scale, MapPin, Users,
  Calendar, Target, Activity, BarChart3, PieChart as PieChartIcon,
  LineChart as LineChartIcon, Filter, Download, RefreshCw, Crown,
  Brain, FileText, Briefcase, CreditCard, CheckCircle
} from "lucide-react";

// Mock data for comprehensive analytics
const civilRightsMetrics = {
  overview: {
    totalCases: 1247,
    activeCases: 89,
    resolvedCases: 1158,
    averageResolutionTime: 180, // days
    successRate: 73.2,
    monthlyGrowth: 12.5
  },
  violationTypes: [
    { name: 'Police Misconduct', count: 432, percentage: 34.7, trend: 'up' },
    { name: 'Employment Discrimination', count: 298, percentage: 23.9, trend: 'down' },
    { name: 'Housing Discrimination', count: 187, percentage: 15.0, trend: 'up' },
    { name: 'Voting Rights', count: 156, percentage: 12.5, trend: 'up' },
    { name: 'Educational Discrimination', count: 89, percentage: 7.1, trend: 'stable' },
    { name: 'Healthcare Discrimination', count: 85, percentage: 6.8, trend: 'down' }
  ],
  geographicData: [
    { state: 'CA', cases: 234, population: 39538223, ratio: 5.92 },
    { state: 'TX', cases: 189, population: 29945493, ratio: 6.31 },
    { state: 'FL', cases: 156, population: 22610726, ratio: 6.90 },
    { state: 'NY', cases: 143, population: 20201249, ratio: 7.08 },
    { state: 'PA', cases: 98, population: 13002700, ratio: 7.54 },
    { state: 'IL', cases: 87, population: 12812508, ratio: 6.79 },
    { state: 'OH', cases: 76, population: 11808848, ratio: 6.44 },
    { state: 'GA', cases: 69, population: 10912876, ratio: 6.32 }
  ],
  timeSeriesData: [
    { month: 'Jan 2024', cases: 78, resolved: 45, success: 32 },
    { month: 'Feb 2024', cases: 82, resolved: 48, success: 34 },
    { month: 'Mar 2024', cases: 91, resolved: 52, success: 39 },
    { month: 'Apr 2024', cases: 87, resolved: 49, success: 36 },
    { month: 'May 2024', cases: 94, resolved: 56, success: 42 },
    { month: 'Jun 2024', cases: 103, resolved: 61, success: 47 },
    { month: 'Jul 2024', cases: 98, resolved: 58, success: 43 },
    { month: 'Aug 2024', cases: 106, resolved: 63, success: 48 },
    { month: 'Sep 2024', cases: 112, resolved: 67, success: 51 },
    { month: 'Oct 2024', cases: 118, resolved: 71, success: 54 },
    { month: 'Nov 2024', cases: 124, resolved: 74, success: 56 },
    { month: 'Dec 2024', cases: 131, resolved: 78, success: 59 }
  ],
  biasDetectionResults: [
    {
      category: 'Judicial Decisions',
      biasScore: 23.4,
      trend: 'improving',
      description: 'Algorithmic analysis of 500+ court decisions shows decreasing racial bias'
    },
    {
      category: 'Police Reports',
      biasScore: 67.8,
      trend: 'concerning',
      description: 'Language analysis reveals significant bias patterns in incident reports'
    },
    {
      category: 'Hiring Practices',
      biasScore: 45.2,
      trend: 'stable',
      description: 'Employment discrimination patterns remain consistent over past year'
    },
    {
      category: 'Educational Access',
      biasScore: 38.7,
      trend: 'improving',
      description: 'School disciplinary data shows gradual reduction in racial disparities'
    }
  ]
};

const COLORS = ['#3b82f6', '#ef4444', '#f59e0b', '#10b981', '#8b5cf6', '#f97316'];

const Analytics = () => {
  const [selectedTimeRange, setSelectedTimeRange] = useState('12m');
  const [selectedMetric, setSelectedMetric] = useState('all');
  const [isLoading, setIsLoading] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [isPremium, setIsPremium] = useState(false); // Simulate subscription status

  const handleRefreshData = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setLastUpdated(new Date());
    }, 2000);
  };

  const getBiasScoreColor = (score: number) => {
    if (score < 30) return 'text-green-600';
    if (score < 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getBiasScoreLevel = (score: number) => {
    if (score < 30) return 'Low Risk';
    if (score < 60) return 'Moderate Risk';
    return 'High Risk';
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Civil Rights Analytics & Intelligence</h1>
            <p className="text-muted-foreground">
              Advanced AI-powered insights for civil rights advocacy and case management
            </p>
          </div>
          <div className="flex gap-2">
            <Select value={selectedTimeRange} onValueChange={setSelectedTimeRange}>
              <SelectTrigger className="w-32">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1m">Last Month</SelectItem>
                <SelectItem value="3m">Last 3 Months</SelectItem>
                <SelectItem value="6m">Last 6 Months</SelectItem>
                <SelectItem value="12m">Last Year</SelectItem>
                <SelectItem value="all">All Time</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" onClick={handleRefreshData} disabled={isLoading}>
              <RefreshCw className={`h-4 w-4 mr-2 ${isLoading ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            {!isPremium && (
              <Button
                onClick={() => setIsPremium(true)}
                className="gap-2"
              >
                <Crown className="w-4 h-4" />
                Unlock Premium
              </Button>
            )}
          </div>
        </div>

        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full max-w-4xl grid-cols-6">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="ai-analytics" className="gap-2">
              <Brain className="w-4 h-4" />
              AI Analytics
            </TabsTrigger>
            <TabsTrigger value="reporting" className="gap-2">
              <FileText className="w-4 h-4" />
              Reporting
            </TabsTrigger>
            <TabsTrigger value="cases" className="gap-2">
              <Briefcase className="w-4 h-4" />
              Cases
            </TabsTrigger>
            <TabsTrigger value="team" className="gap-2">
              <Users className="w-4 h-4" />
              Team
            </TabsTrigger>
            <TabsTrigger value="subscription" className="gap-2">
              <CreditCard className="w-4 h-4" />
              Subscription
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            {/* Key Metrics Cards */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-muted-foreground">Total Cases</p>
                      <p className="text-2xl font-bold">{civilRightsMetrics.overview.totalCases.toLocaleString()}</p>
                    </div>
                    <Scale className="h-8 w-8 text-primary" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-muted-foreground">Active Cases</p>
                      <p className="text-2xl font-bold text-orange-600">{civilRightsMetrics.overview.activeCases}</p>
                    </div>
                    <Activity className="h-8 w-8 text-orange-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-muted-foreground">Success Rate</p>
                      <p className="text-2xl font-bold text-green-600">{civilRightsMetrics.overview.successRate}%</p>
                    </div>
                    <Target className="h-8 w-8 text-green-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-muted-foreground">Avg Resolution</p>
                      <p className="text-2xl font-bold">{civilRightsMetrics.overview.averageResolutionTime}d</p>
                    </div>
                    <Calendar className="h-8 w-8 text-blue-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-muted-foreground">Monthly Growth</p>
                      <p className="text-2xl font-bold text-green-600">+{civilRightsMetrics.overview.monthlyGrowth}%</p>
                    </div>
                    <TrendingUp className="h-8 w-8 text-green-600" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-muted-foreground">Last Updated</p>
                      <p className="text-sm font-medium">{lastUpdated.toLocaleTimeString()}</p>
                    </div>
                    <RefreshCw className="h-8 w-8 text-gray-600" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Violation Types Breakdown */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <PieChartIcon className="h-5 w-5" />
                  Civil Rights Violation Types
                </CardTitle>
                <CardDescription>Distribution of reported violations by category</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={civilRightsMetrics.violationTypes}
                          dataKey="count"
                          nameKey="name"
                          cx="50%"
                          cy="50%"
                          outerRadius={100}
                          label={({ percentage }) => `${percentage}%`}
                        >
                          {civilRightsMetrics.violationTypes.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                          ))}
                        </Pie>
                        <Tooltip />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="space-y-4">
                    {civilRightsMetrics.violationTypes.map((violation, index) => (
                      <div key={violation.name} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex items-center gap-3">
                          <div
                            className="w-4 h-4 rounded"
                            style={{ backgroundColor: COLORS[index % COLORS.length] }}
                          />
                          <div>
                            <p className="font-medium">{violation.name}</p>
                            <p className="text-sm text-muted-foreground">{violation.count} cases</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          {violation.trend === 'up' && <TrendingUp className="h-4 w-4 text-red-500" />}
                          {violation.trend === 'down' && <TrendingDown className="h-4 w-4 text-green-500" />}
                          <span className="text-sm font-medium">{violation.percentage}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="trends" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <LineChartIcon className="h-5 w-5" />
                  Case Trends Over Time
                </CardTitle>
                <CardDescription>Monthly case filing, resolution, and success rates</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-96">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={civilRightsMetrics.timeSeriesData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Line type="monotone" dataKey="cases" stroke="#3b82f6" strokeWidth={2} name="Cases Filed" />
                      <Line type="monotone" dataKey="resolved" stroke="#10b981" strokeWidth={2} name="Cases Resolved" />
                      <Line type="monotone" dataKey="success" stroke="#f59e0b" strokeWidth={2} name="Successful Outcomes" />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="geographic" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  Geographic Distribution
                </CardTitle>
                <CardDescription>Civil rights cases per capita by state</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-96 mb-6">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={civilRightsMetrics.geographicData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="state" />
                      <YAxis />
                      <Tooltip formatter={(value, name) => [
                        name === 'ratio' ? `${value} per 100K residents` : value,
                        name === 'ratio' ? 'Cases per capita' : 'Total Cases'
                      ]} />
                      <Bar dataKey="cases" fill="#3b82f6" name="Total Cases" />
                      <Bar dataKey="ratio" fill="#ef4444" name="Cases per 100K" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {civilRightsMetrics.geographicData.slice(0, 4).map((state) => (
                    <div key={state.state} className="p-4 border rounded-lg text-center">
                      <div className="text-2xl font-bold">{state.state}</div>
                      <div className="text-sm text-muted-foreground">{state.cases} cases</div>
                      <div className="text-xs text-muted-foreground">{state.ratio.toFixed(1)} per 100K</div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="bias-detection" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="h-5 w-5" />
                  AI-Powered Bias Detection
                </CardTitle>
                <CardDescription>
                  Machine learning analysis of institutional bias across civil rights data
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {civilRightsMetrics.biasDetectionResults.map((result, index) => (
                    <div key={result.category} className="p-4 border rounded-lg">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h4 className="font-semibold">{result.category}</h4>
                          <p className="text-sm text-muted-foreground">{result.description}</p>
                        </div>
                        <Badge variant={
                          result.trend === 'improving' ? 'default' :
                          result.trend === 'concerning' ? 'destructive' : 'secondary'
                        }>
                          {result.trend}
                        </Badge>
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="flex-1">
                          <div className="flex justify-between text-sm mb-1">
                            <span>Bias Score</span>
                            <span className={`font-bold ${getBiasScoreColor(result.biasScore)}`}>
                              {result.biasScore}% - {getBiasScoreLevel(result.biasScore)}
                            </span>
                          </div>
                          <Progress
                            value={result.biasScore}
                            className="h-2"
                          />
                        </div>

                        {result.trend === 'improving' && <TrendingDown className="h-5 w-5 text-green-500" />}
                        {result.trend === 'concerning' && <TrendingUp className="h-5 w-5 text-red-500" />}
                        {result.trend === 'stable' && <Activity className="h-5 w-5 text-gray-500" />}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 p-4 bg-muted rounded-lg">
                  <h4 className="font-semibold mb-2">AI Analysis Methodology</h4>
                  <ul className="text-sm space-y-1 text-muted-foreground">
                    <li>• Natural Language Processing analysis of legal documents and reports</li>
                    <li>• Statistical analysis of outcome disparities across demographic groups</li>
                    <li>• Machine learning pattern recognition for systemic bias identification</li>
                    <li>• Comparative analysis against historical civil rights benchmarks</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="predictions" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BarChart3 className="h-5 w-5" />
                  Predictive Analytics
                </CardTitle>
                <CardDescription>
                  AI-powered predictions and risk assessments for civil rights violations
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-4 border rounded-lg">
                    <h4 className="font-semibold mb-2">High-Risk Areas</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Los Angeles County, CA</span>
                        <Badge variant="destructive">High Risk</Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Harris County, TX</span>
                        <Badge variant="destructive">High Risk</Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Cook County, IL</span>
                        <Badge variant="secondary">Moderate Risk</Badge>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 border rounded-lg">
                    <h4 className="font-semibold mb-2">Predicted Case Volume</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Next Month</span>
                        <span className="font-medium">135-150 cases</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Next Quarter</span>
                        <span className="font-medium">400-450 cases</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Confidence Level</span>
                        <span className="font-medium text-green-600">87%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="ai-analytics" className="mt-8">
            <AIAnalyticsDashboard isPremium={isPremium} />
          </TabsContent>

          <TabsContent value="reporting" className="mt-8">
            <ProfessionalReporting isPremium={isPremium} />
          </TabsContent>

          <TabsContent value="cases" className="mt-8">
            <CaseManagement isPremium={isPremium} />
          </TabsContent>

          <TabsContent value="team" className="mt-8">
            <TeamCollaboration isPremium={isPremium} />
          </TabsContent>

          <TabsContent value="subscription" className="mt-8">
            <SubscriptionManager />
          </TabsContent>
        </Tabs>

        {!isPremium && (
          <Card className="mt-8 bg-gradient-to-r from-primary/5 to-accent/5 border-primary/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Crown className="w-6 h-6 text-primary" />
                Unlock the Full Power of Civil Rights Intelligence
              </CardTitle>
              <CardDescription className="text-base">
                Get access to advanced AI analytics, professional reporting, team collaboration,
                and comprehensive case management tools designed for serious civil rights advocacy.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-6 mb-6">
                <div className="text-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Brain className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">AI-Powered Insights</h3>
                  <p className="text-sm text-muted-foreground">
                    Predictive analytics, bias detection, and real-time sentiment monitoring
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <FileText className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">Professional Reports</h3>
                  <p className="text-sm text-muted-foreground">
                    PDF/Word exports, custom templates, and legal document generation
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Users className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold mb-2">Team Coordination</h3>
                  <p className="text-sm text-muted-foreground">
                    Secure messaging, task management, and role-based permissions
                  </p>
                </div>
              </div>

              <div className="text-center">
                <Button
                  size="lg"
                  onClick={() => setIsPremium(true)}
                  className="gap-2"
                >
                  <Crown className="w-5 h-5" />
                  Start Professional Trial
                </Button>
                <p className="text-sm text-muted-foreground mt-2">
                  14-day free trial • No credit card required • Cancel anytime
                </p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
};

export default Analytics;