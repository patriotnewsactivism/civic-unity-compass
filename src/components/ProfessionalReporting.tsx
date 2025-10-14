import { useState, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { usePoliceEvents } from '@/hooks/usePoliceEvents';
import { toast } from 'sonner';
import {
  FileText, Download, Printer, Mail, Share2, Calendar,
  MapPin, Clock, Users, AlertTriangle, Shield, Eye,
  Crown, Lock, Star, CheckCircle
} from 'lucide-react';

interface ReportTemplate {
  id: string;
  name: string;
  description: string;
  type: 'incident' | 'analysis' | 'summary' | 'legal';
  isPremium: boolean;
}

interface ReportData {
  title: string;
  author: string;
  organization: string;
  dateRange: {
    start: string;
    end: string;
  };
  executiveSummary: string;
  methodology: string;
  keyFindings: string[];
  recommendations: string[];
  includeCharts: boolean;
  includeMap: boolean;
  includeTimeline: boolean;
  confidentialityLevel: 'public' | 'internal' | 'confidential';
}

const ProfessionalReporting = ({ isPremium = false }) => {
  const { events } = usePoliceEvents();
  const [selectedTemplate, setSelectedTemplate] = useState<string>('');
  const [reportData, setReportData] = useState<ReportData>({
    title: '',
    author: '',
    organization: '',
    dateRange: {
      start: '',
      end: ''
    },
    executiveSummary: '',
    methodology: '',
    keyFindings: [],
    recommendations: [],
    includeCharts: true,
    includeMap: true,
    includeTimeline: true,
    confidentialityLevel: 'internal'
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [newFinding, setNewFinding] = useState('');
  const [newRecommendation, setNewRecommendation] = useState('');

  const reportTemplates: ReportTemplate[] = [
    {
      id: 'incident_summary',
      name: 'Incident Summary Report',
      description: 'Detailed analysis of specific civil rights incidents',
      type: 'incident',
      isPremium: false
    },
    {
      id: 'pattern_analysis',
      name: 'Pattern Analysis Report',
      description: 'AI-powered analysis of systematic patterns and trends',
      type: 'analysis',
      isPremium: true
    },
    {
      id: 'quarterly_summary',
      name: 'Quarterly Summary Report',
      description: 'Comprehensive quarterly overview with statistics',
      type: 'summary',
      isPremium: true
    },
    {
      id: 'legal_brief',
      name: 'Legal Brief Template',
      description: 'Professional legal document with case citations',
      type: 'legal',
      isPremium: true
    },
    {
      id: 'policy_impact',
      name: 'Policy Impact Assessment',
      description: 'Analysis of policy changes and their effectiveness',
      type: 'analysis',
      isPremium: true
    },
    {
      id: 'community_report',
      name: 'Community Transparency Report',
      description: 'Public-facing report for community stakeholders',
      type: 'summary',
      isPremium: false
    }
  ];

  const addFinding = () => {
    if (newFinding.trim()) {
      setReportData(prev => ({
        ...prev,
        keyFindings: [...prev.keyFindings, newFinding.trim()]
      }));
      setNewFinding('');
    }
  };

  const removeFinding = (index: number) => {
    setReportData(prev => ({
      ...prev,
      keyFindings: prev.keyFindings.filter((_, i) => i !== index)
    }));
  };

  const addRecommendation = () => {
    if (newRecommendation.trim()) {
      setReportData(prev => ({
        ...prev,
        recommendations: [...prev.recommendations, newRecommendation.trim()]
      }));
      setNewRecommendation('');
    }
  };

  const removeRecommendation = (index: number) => {
    setReportData(prev => ({
      ...prev,
      recommendations: prev.recommendations.filter((_, i) => i !== index)
    }));
  };

  const generateReport = async (format: 'pdf' | 'docx' | 'html') => {
    if (!isPremium) {
      toast.error('Premium subscription required for professional reporting');
      return;
    }

    setIsGenerating(true);

    // Simulate report generation
    setTimeout(() => {
      const filename = `civil_rights_report_${Date.now()}.${format}`;
      toast.success(`Report generated: ${filename}`, {
        description: `Professional ${format.toUpperCase()} report ready for download`,
        action: {
          label: 'Download',
          onClick: () => {
            // In a real app, this would trigger the actual download
            console.log('Downloading report:', filename);
          }
        }
      });
      setIsGenerating(false);
    }, 3000);
  };

  const getTemplateIcon = (type: string) => {
    switch (type) {
      case 'incident': return AlertTriangle;
      case 'analysis': return FileText;
      case 'summary': return Shield;
      case 'legal': return Scale;
      default: return FileText;
    }
  };

  const getConfidentialityColor = (level: string) => {
    switch (level) {
      case 'public': return 'bg-green-500';
      case 'internal': return 'bg-yellow-500';
      case 'confidential': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  if (!isPremium) {
    return (
      <Card className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 backdrop-blur-sm z-10" />
        <div className="absolute inset-0 flex items-center justify-center z-20">
          <div className="text-center p-8">
            <Crown className="w-16 h-16 mx-auto mb-4 text-primary" />
            <h3 className="text-2xl font-bold mb-2">Professional Reporting Suite</h3>
            <p className="text-muted-foreground mb-4 max-w-md">
              Generate professional-grade reports with AI insights, custom templates,
              and multiple export formats (PDF, Word, HTML).
            </p>
            <div className="grid grid-cols-2 gap-2 mb-4 text-sm">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span>PDF Export</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span>Legal Templates</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span>AI Insights</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span>Custom Branding</span>
              </div>
            </div>
            <Button className="gap-2">
              <Crown className="w-4 h-4" />
              Upgrade to Professional
            </Button>
          </div>
        </div>

        {/* Blurred preview */}
        <CardHeader className="blur-sm">
          <CardTitle>Professional Reporting Suite</CardTitle>
          <CardDescription>Generate comprehensive reports with AI insights</CardDescription>
        </CardHeader>
        <CardContent className="blur-sm">
          <div className="grid md:grid-cols-3 gap-4">
            {reportTemplates.slice(0, 3).map((template) => (
              <Card key={template.id}>
                <CardContent className="p-4">
                  <div className="text-center">
                    <FileText className="w-8 h-8 mx-auto mb-2" />
                    <h3 className="font-semibold">{template.name}</h3>
                    <p className="text-xs text-muted-foreground">{template.description}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <FileText className="w-8 h-8" />
            Professional Reporting Suite
            <Badge className="bg-gradient-to-r from-primary to-accent text-white">
              <Crown className="w-3 h-3 mr-1" />
              Premium
            </Badge>
          </h1>
          <p className="text-muted-foreground">
            Generate professional-grade reports with AI insights and custom templates
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={() => generateReport('pdf')}
            disabled={isGenerating}
            className="gap-2"
          >
            <Download className="w-4 h-4" />
            Export PDF
          </Button>
          <Button
            variant="outline"
            onClick={() => generateReport('docx')}
            disabled={isGenerating}
            className="gap-2"
          >
            <FileText className="w-4 h-4" />
            Export Word
          </Button>
        </div>
      </div>

      <Tabs defaultValue="templates" className="w-full">
        <TabsList className="grid w-full max-w-2xl grid-cols-3">
          <TabsTrigger value="templates">Report Templates</TabsTrigger>
          <TabsTrigger value="builder">Report Builder</TabsTrigger>
          <TabsTrigger value="preview">Preview & Export</TabsTrigger>
        </TabsList>

        <TabsContent value="templates" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Choose Report Template</CardTitle>
              <CardDescription>
                Select from professional templates designed for different use cases
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {reportTemplates.map((template) => {
                  const IconComponent = getTemplateIcon(template.type);
                  return (
                    <Card
                      key={template.id}
                      className={`cursor-pointer transition-all hover:shadow-md ${
                        selectedTemplate === template.id ? 'ring-2 ring-primary' : ''
                      } ${!template.isPremium || isPremium ? '' : 'opacity-50'}`}
                      onClick={() => {
                        if (template.isPremium && !isPremium) {
                          toast.error('Premium feature - upgrade required');
                          return;
                        }
                        setSelectedTemplate(template.id);
                      }}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-start gap-3">
                          <IconComponent className="w-8 h-8 text-primary flex-shrink-0" />
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <h3 className="font-semibold text-sm">{template.name}</h3>
                              {template.isPremium && (
                                <Crown className="w-3 h-3 text-yellow-500" />
                              )}
                            </div>
                            <p className="text-xs text-muted-foreground mb-2">
                              {template.description}
                            </p>
                            <Badge variant="outline" className="text-xs capitalize">
                              {template.type}
                            </Badge>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="builder" className="mt-6">
          <div className="grid lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Report Information</CardTitle>
                <CardDescription>Basic report details and metadata</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="title">Report Title *</Label>
                  <Input
                    id="title"
                    value={reportData.title}
                    onChange={(e) => setReportData(prev => ({ ...prev, title: e.target.value }))}
                    placeholder="Civil Rights Incident Analysis Report"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="author">Author</Label>
                    <Input
                      id="author"
                      value={reportData.author}
                      onChange={(e) => setReportData(prev => ({ ...prev, author: e.target.value }))}
                      placeholder="John Smith, Esq."
                    />
                  </div>
                  <div>
                    <Label htmlFor="organization">Organization</Label>
                    <Input
                      id="organization"
                      value={reportData.organization}
                      onChange={(e) => setReportData(prev => ({ ...prev, organization: e.target.value }))}
                      placeholder="ACLU Legal Team"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="start-date">Start Date</Label>
                    <Input
                      id="start-date"
                      type="date"
                      value={reportData.dateRange.start}
                      onChange={(e) => setReportData(prev => ({
                        ...prev,
                        dateRange: { ...prev.dateRange, start: e.target.value }
                      }))}
                    />
                  </div>
                  <div>
                    <Label htmlFor="end-date">End Date</Label>
                    <Input
                      id="end-date"
                      type="date"
                      value={reportData.dateRange.end}
                      onChange={(e) => setReportData(prev => ({
                        ...prev,
                        dateRange: { ...prev.dateRange, end: e.target.value }
                      }))}
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="confidentiality">Confidentiality Level</Label>
                  <Select
                    value={reportData.confidentialityLevel}
                    onValueChange={(value: any) => setReportData(prev => ({ ...prev, confidentialityLevel: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="public">Public</SelectItem>
                      <SelectItem value="internal">Internal Use</SelectItem>
                      <SelectItem value="confidential">Confidential</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Report Options</Label>
                  <div className="space-y-2 mt-2">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="charts"
                        checked={reportData.includeCharts}
                        onCheckedChange={(checked) => setReportData(prev => ({ ...prev, includeCharts: checked as boolean }))}
                      />
                      <Label htmlFor="charts" className="text-sm">Include Charts & Graphs</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="map"
                        checked={reportData.includeMap}
                        onCheckedChange={(checked) => setReportData(prev => ({ ...prev, includeMap: checked as boolean }))}
                      />
                      <Label htmlFor="map" className="text-sm">Include Interactive Map</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="timeline"
                        checked={reportData.includeTimeline}
                        onCheckedChange={(checked) => setReportData(prev => ({ ...prev, includeTimeline: checked as boolean }))}
                      />
                      <Label htmlFor="timeline" className="text-sm">Include Event Timeline</Label>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Report Content</CardTitle>
                <CardDescription>Key findings and recommendations</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="summary">Executive Summary</Label>
                  <Textarea
                    id="summary"
                    value={reportData.executiveSummary}
                    onChange={(e) => setReportData(prev => ({ ...prev, executiveSummary: e.target.value }))}
                    placeholder="Brief overview of the report's key points and conclusions..."
                    rows={4}
                  />
                </div>

                <div>
                  <Label>Key Findings</Label>
                  <div className="space-y-2">
                    <div className="flex gap-2">
                      <Input
                        value={newFinding}
                        onChange={(e) => setNewFinding(e.target.value)}
                        placeholder="Add a key finding..."
                        onKeyPress={(e) => e.key === 'Enter' && addFinding()}
                      />
                      <Button onClick={addFinding} size="sm">Add</Button>
                    </div>
                    <div className="space-y-1 max-h-32 overflow-y-auto">
                      {reportData.keyFindings.map((finding, index) => (
                        <div key={index} className="flex items-center gap-2 text-sm border rounded p-2">
                          <span className="flex-1">{finding}</span>
                          <Button
                            onClick={() => removeFinding(index)}
                            size="sm"
                            variant="ghost"
                            className="h-6 w-6 p-0 text-red-500"
                          >
                            ×
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <Label>Recommendations</Label>
                  <div className="space-y-2">
                    <div className="flex gap-2">
                      <Input
                        value={newRecommendation}
                        onChange={(e) => setNewRecommendation(e.target.value)}
                        placeholder="Add a recommendation..."
                        onKeyPress={(e) => e.key === 'Enter' && addRecommendation()}
                      />
                      <Button onClick={addRecommendation} size="sm">Add</Button>
                    </div>
                    <div className="space-y-1 max-h-32 overflow-y-auto">
                      {reportData.recommendations.map((rec, index) => (
                        <div key={index} className="flex items-center gap-2 text-sm border rounded p-2">
                          <span className="flex-1">{rec}</span>
                          <Button
                            onClick={() => removeRecommendation(index)}
                            size="sm"
                            variant="ghost"
                            className="h-6 w-6 p-0 text-red-500"
                          >
                            ×
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="preview" className="mt-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Report Preview</CardTitle>
                  <CardDescription>Preview your report before generating the final document</CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Badge className={`${getConfidentialityColor(reportData.confidentialityLevel)} text-white`}>
                    {reportData.confidentialityLevel.toUpperCase()}
                  </Badge>
                  <div className="flex gap-2">
                    <Button
                      onClick={() => generateReport('pdf')}
                      disabled={isGenerating}
                      className="gap-2"
                    >
                      {isGenerating ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                          Generating...
                        </>
                      ) : (
                        <>
                          <Download className="w-4 h-4" />
                          Generate PDF
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="bg-white border rounded-lg p-8 shadow-sm">
                <div className="text-center mb-8 border-b pb-6">
                  <h1 className="text-2xl font-bold mb-2">
                    {reportData.title || 'Civil Rights Report Title'}
                  </h1>
                  <p className="text-muted-foreground">
                    {reportData.organization && `${reportData.organization} • `}
                    {reportData.author && `${reportData.author} • `}
                    {new Date().toLocaleDateString()}
                  </p>
                </div>

                {reportData.executiveSummary && (
                  <div className="mb-6">
                    <h2 className="text-xl font-semibold mb-3">Executive Summary</h2>
                    <p className="text-sm text-gray-700 leading-relaxed">
                      {reportData.executiveSummary}
                    </p>
                  </div>
                )}

                {reportData.keyFindings.length > 0 && (
                  <div className="mb-6">
                    <h2 className="text-xl font-semibold mb-3">Key Findings</h2>
                    <ul className="list-disc list-inside space-y-1 text-sm">
                      {reportData.keyFindings.map((finding, index) => (
                        <li key={index} className="text-gray-700">{finding}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {reportData.recommendations.length > 0 && (
                  <div className="mb-6">
                    <h2 className="text-xl font-semibold mb-3">Recommendations</h2>
                    <ol className="list-decimal list-inside space-y-1 text-sm">
                      {reportData.recommendations.map((rec, index) => (
                        <li key={index} className="text-gray-700">{rec}</li>
                      ))}
                    </ol>
                  </div>
                )}

                <div className="mt-8 pt-6 border-t text-center text-xs text-muted-foreground">
                  Generated by Civil Rights Tool Professional Reporting Suite
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ProfessionalReporting;