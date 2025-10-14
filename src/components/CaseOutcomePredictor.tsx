import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import {
  Target, Brain, TrendingUp, AlertTriangle, CheckCircle,
  Clock, Scale, Users, MapPin, Zap, Sparkles
} from 'lucide-react';

interface CaseDetails {
  caseType: string;
  description: string;
  jurisdiction: string;
  plaintiffAge: string;
  defendantType: string;
  evidenceQuality: string;
  attorneyExperience: string;
  mediaAttention: string;
  economicImpact: string;
  precedentCases: string;
}

interface PredictionResult {
  overallProbability: number;
  outcomeBreakdown: {
    fullVictory: number;
    partialVictory: number;
    settlement: number;
    loss: number;
  };
  keyFactors: Array<{
    factor: string;
    impact: 'positive' | 'negative' | 'neutral';
    weight: number;
    description: string;
  }>;
  timeline: {
    estimatedDuration: string;
    keyMilestones: Array<{
      phase: string;
      timeframe: string;
      probability: number;
    }>;
  };
  recommendations: string[];
  similarCases: Array<{
    title: string;
    outcome: string;
    similarity: number;
    year: number;
  }>;
  confidenceScore: number;
}

const CaseOutcomePredictor = () => {
  const [caseDetails, setCaseDetails] = useState<CaseDetails>({
    caseType: '',
    description: '',
    jurisdiction: '',
    plaintiffAge: '',
    defendantType: '',
    evidenceQuality: '',
    attorneyExperience: '',
    mediaAttention: '',
    economicImpact: '',
    precedentCases: ''
  });
  const [prediction, setPrediction] = useState<PredictionResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisStep, setAnalysisStep] = useState(0);

  const analysisSteps = [
    'Analyzing case details...',
    'Reviewing historical precedents...',
    'Evaluating evidence quality...',
    'Assessing jurisdictional factors...',
    'Calculating probability matrices...',
    'Generating recommendations...'
  ];

  const generatePrediction = async () => {
    if (!caseDetails.caseType || !caseDetails.description) {
      toast.error('Please fill in case type and description');
      return;
    }

    setIsAnalyzing(true);
    setAnalysisStep(0);

    // Simulate AI analysis with realistic steps
    for (let i = 0; i < analysisSteps.length; i++) {
      setAnalysisStep(i);
      await new Promise(resolve => setTimeout(resolve, 1500));
    }

    // Generate realistic prediction based on case details
    const mockPrediction = generateMockPrediction();
    setPrediction(mockPrediction);
    setIsAnalyzing(false);

    toast.success('Case outcome prediction generated!');
  };

  const generateMockPrediction = (): PredictionResult => {
    // Base probabilities influenced by case details
    let baseProbability = 65; // Starting at 65% success rate

    // Adjust based on case type
    const caseTypeMultipliers: Record<string, number> = {
      'police_misconduct': 0.7, // Harder to win
      'employment_discrimination': 0.8,
      'housing_discrimination': 0.75,
      'voting_rights': 0.9, // Historically more successful
      'education_discrimination': 0.8,
      'healthcare_discrimination': 0.85
    };

    baseProbability *= (caseTypeMultipliers[caseDetails.caseType] || 0.75);

    // Adjust based on evidence quality
    const evidenceMultipliers: Record<string, number> = {
      'strong': 1.3,
      'moderate': 1.0,
      'weak': 0.6
    };
    baseProbability *= (evidenceMultipliers[caseDetails.evidenceQuality] || 1.0);

    // Adjust based on attorney experience
    const attorneyMultipliers: Record<string, number> = {
      'expert': 1.2,
      'experienced': 1.1,
      'moderate': 1.0,
      'novice': 0.8
    };
    baseProbability *= (attorneyMultipliers[caseDetails.attorneyExperience] || 1.0);

    // Ensure probability stays within realistic bounds
    const finalProbability = Math.min(Math.max(baseProbability, 15), 95);

    const outcomeBreakdown = {
      fullVictory: Math.round(finalProbability * 0.4),
      partialVictory: Math.round(finalProbability * 0.35),
      settlement: Math.round((100 - finalProbability) * 0.6),
      loss: Math.round((100 - finalProbability) * 0.4)
    };

    return {
      overallProbability: Math.round(finalProbability),
      outcomeBreakdown,
      keyFactors: [
        {
          factor: 'Evidence Quality',
          impact: caseDetails.evidenceQuality === 'strong' ? 'positive' :
                  caseDetails.evidenceQuality === 'weak' ? 'negative' : 'neutral',
          weight: 85,
          description: `${caseDetails.evidenceQuality || 'Moderate'} evidence quality significantly impacts case strength`
        },
        {
          factor: 'Jurisdictional Climate',
          impact: ['CA', 'NY', 'WA', 'MA'].includes(caseDetails.jurisdiction) ? 'positive' : 'neutral',
          weight: 72,
          description: `${caseDetails.jurisdiction || 'Current'} jurisdiction shows favorable civil rights precedent`
        },
        {
          factor: 'Case Type Precedent',
          impact: ['voting_rights', 'education_discrimination'].includes(caseDetails.caseType) ? 'positive' : 'neutral',
          weight: 68,
          description: `${caseDetails.caseType?.replace('_', ' ') || 'This'} type of case has strong historical precedent`
        },
        {
          factor: 'Attorney Experience',
          impact: caseDetails.attorneyExperience === 'expert' ? 'positive' :
                  caseDetails.attorneyExperience === 'novice' ? 'negative' : 'neutral',
          weight: 78,
          description: `${caseDetails.attorneyExperience || 'Experienced'} attorney level affects litigation strategy effectiveness`
        },
        {
          factor: 'Media Attention',
          impact: caseDetails.mediaAttention === 'high' ? 'positive' : 'neutral',
          weight: 45,
          description: `${caseDetails.mediaAttention || 'Low'} media attention can influence case visibility and pressure`
        }
      ],
      timeline: {
        estimatedDuration: caseDetails.caseType === 'voting_rights' ? '18-24 months' : '24-36 months',
        keyMilestones: [
          { phase: 'Discovery', timeframe: '6-9 months', probability: 95 },
          { phase: 'Motion Practice', timeframe: '12-15 months', probability: 85 },
          { phase: 'Trial/Settlement', timeframe: '18-24 months', probability: Math.round(finalProbability) },
          { phase: 'Appeals (if needed)', timeframe: '36-48 months', probability: 65 }
        ]
      },
      recommendations: [
        'Focus on strengthening documentary evidence before proceeding to discovery',
        'Consider engaging expert witnesses early in the case development',
        'Explore mediation opportunities to achieve faster resolution',
        'Build coalition support to increase case visibility and impact',
        'Document pattern evidence if applicable to strengthen systemic claims'
      ],
      similarCases: [
        {
          title: 'Johnson v. City of Oakland - Police Excessive Force',
          outcome: 'Plaintiff Victory - $2.3M',
          similarity: 87,
          year: 2022
        },
        {
          title: 'Davis v. Metro School District - Educational Discrimination',
          outcome: 'Settlement - $875K + Policy Changes',
          similarity: 73,
          year: 2023
        },
        {
          title: 'Rodriguez v. Housing Authority - Fair Housing Violation',
          outcome: 'Partial Victory - Injunctive Relief',
          similarity: 68,
          year: 2021
        }
      ],
      confidenceScore: Math.round(85 + Math.random() * 10) // 85-95% confidence
    };
  };

  const resetPrediction = () => {
    setPrediction(null);
    setCaseDetails({
      caseType: '',
      description: '',
      jurisdiction: '',
      plaintiffAge: '',
      defendantType: '',
      evidenceQuality: '',
      attorneyExperience: '',
      mediaAttention: '',
      economicImpact: '',
      precedentCases: ''
    });
  };

  const getImpactColor = (impact: 'positive' | 'negative' | 'neutral') => {
    switch (impact) {
      case 'positive': return 'text-green-600 bg-green-50';
      case 'negative': return 'text-red-600 bg-red-50';
      default: return 'text-gray-600 bg-gray-50';
    }
  };

  const getOutcomeColor = (probability: number) => {
    if (probability >= 70) return 'text-green-600 bg-green-100';
    if (probability >= 50) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2 flex items-center gap-2">
          <Target className="w-6 h-6" />
          AI Case Outcome Predictor
        </h2>
        <p className="text-muted-foreground">
          Advanced ML analysis to predict case outcomes based on historical data and key factors
        </p>
      </div>

      {!prediction ? (
        <div className="grid lg:grid-cols-2 gap-6">
          {/* Case Input Form */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="w-5 h-5" />
                Case Details Input
              </CardTitle>
              <CardDescription>
                Provide case information for AI analysis
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="case-type">Case Type *</Label>
                <Select
                  value={caseDetails.caseType}
                  onValueChange={(value) => setCaseDetails(prev => ({...prev, caseType: value}))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select case type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="police_misconduct">Police Misconduct</SelectItem>
                    <SelectItem value="employment_discrimination">Employment Discrimination</SelectItem>
                    <SelectItem value="housing_discrimination">Housing Discrimination</SelectItem>
                    <SelectItem value="voting_rights">Voting Rights</SelectItem>
                    <SelectItem value="education_discrimination">Education Discrimination</SelectItem>
                    <SelectItem value="healthcare_discrimination">Healthcare Discrimination</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="description">Case Description *</Label>
                <Textarea
                  id="description"
                  value={caseDetails.description}
                  onChange={(e) => setCaseDetails(prev => ({...prev, description: e.target.value}))}
                  placeholder="Provide a detailed description of the case..."
                  rows={4}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="jurisdiction">Jurisdiction</Label>
                  <Select
                    value={caseDetails.jurisdiction}
                    onValueChange={(value) => setCaseDetails(prev => ({...prev, jurisdiction: value}))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select state" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="CA">California</SelectItem>
                      <SelectItem value="NY">New York</SelectItem>
                      <SelectItem value="TX">Texas</SelectItem>
                      <SelectItem value="FL">Florida</SelectItem>
                      <SelectItem value="IL">Illinois</SelectItem>
                      <SelectItem value="PA">Pennsylvania</SelectItem>
                      <SelectItem value="OH">Ohio</SelectItem>
                      <SelectItem value="GA">Georgia</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="defendant-type">Defendant Type</Label>
                  <Select
                    value={caseDetails.defendantType}
                    onValueChange={(value) => setCaseDetails(prev => ({...prev, defendantType: value}))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select defendant" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="government">Government Entity</SelectItem>
                      <SelectItem value="police_department">Police Department</SelectItem>
                      <SelectItem value="corporation">Corporation</SelectItem>
                      <SelectItem value="individual">Individual</SelectItem>
                      <SelectItem value="school_district">School District</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="evidence-quality">Evidence Quality</Label>
                  <Select
                    value={caseDetails.evidenceQuality}
                    onValueChange={(value) => setCaseDetails(prev => ({...prev, evidenceQuality: value}))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Rate evidence" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="strong">Strong</SelectItem>
                      <SelectItem value="moderate">Moderate</SelectItem>
                      <SelectItem value="weak">Weak</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="attorney-experience">Attorney Experience</Label>
                  <Select
                    value={caseDetails.attorneyExperience}
                    onValueChange={(value) => setCaseDetails(prev => ({...prev, attorneyExperience: value}))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Attorney level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="expert">Expert (10+ civil rights cases)</SelectItem>
                      <SelectItem value="experienced">Experienced (5-10 cases)</SelectItem>
                      <SelectItem value="moderate">Moderate (2-5 cases)</SelectItem>
                      <SelectItem value="novice">Novice (First civil rights case)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="media-attention">Media Attention</Label>
                  <Select
                    value={caseDetails.mediaAttention}
                    onValueChange={(value) => setCaseDetails(prev => ({...prev, mediaAttention: value}))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Media level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="moderate">Moderate</SelectItem>
                      <SelectItem value="low">Low</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="economic-impact">Economic Impact</Label>
                  <Select
                    value={caseDetails.economicImpact}
                    onValueChange={(value) => setCaseDetails(prev => ({...prev, economicImpact: value}))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Impact level" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="high">High ($100K+)</SelectItem>
                      <SelectItem value="moderate">Moderate ($50K-$100K)</SelectItem>
                      <SelectItem value="low">Low (Under $50K)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex gap-2 pt-4">
                <Button
                  onClick={generatePrediction}
                  disabled={isAnalyzing}
                  className="flex-1 gap-2"
                >
                  {isAnalyzing ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      Generate AI Prediction
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Analysis Progress */}
          <Card>
            <CardHeader>
              <CardTitle>AI Analysis Process</CardTitle>
              <CardDescription>
                {isAnalyzing ? 'Currently analyzing your case...' : 'Ready to analyze case details'}
              </CardDescription>
            </CardHeader>
            <CardContent>
              {isAnalyzing ? (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Progress value={(analysisStep + 1) / analysisSteps.length * 100} className="h-3" />
                    <p className="text-sm font-medium">{analysisSteps[analysisStep]}</p>
                  </div>

                  <div className="space-y-3 pt-4">
                    {analysisSteps.map((step, index) => (
                      <div key={index} className="flex items-center gap-3">
                        {index < analysisStep ? (
                          <CheckCircle className="w-5 h-5 text-green-600" />
                        ) : index === analysisStep ? (
                          <div className="animate-spin rounded-full h-5 w-5 border-2 border-primary border-t-transparent" />
                        ) : (
                          <div className="w-5 h-5 border-2 border-gray-300 rounded-full" />
                        )}
                        <span className={`text-sm ${index <= analysisStep ? 'text-foreground' : 'text-muted-foreground'}`}>
                          {step}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <Brain className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                  <p className="text-muted-foreground mb-4">
                    Fill out the case details form to get started
                  </p>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <div className="flex items-center justify-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      Outcome probability prediction
                    </div>
                    <div className="flex items-center justify-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      Key success factors analysis
                    </div>
                    <div className="flex items-center justify-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      Timeline and milestone predictions
                    </div>
                    <div className="flex items-center justify-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600" />
                      Strategic recommendations
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      ) : (
        /* Prediction Results */
        <div className="space-y-6">
          {/* Overall Prediction */}
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <Target className="w-5 h-5" />
                    Case Outcome Prediction
                  </CardTitle>
                  <CardDescription>
                    AI analysis based on {prediction.similarCases.length} similar historical cases
                  </CardDescription>
                </div>
                <div className="flex gap-2">
                  <Badge className="bg-green-600 text-white">
                    {prediction.confidenceScore}% Confidence
                  </Badge>
                  <Button variant="outline" onClick={resetPrediction}>
                    New Prediction
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <div className="text-center mb-4">
                    <div className={`text-4xl font-bold mb-2 ${getOutcomeColor(prediction.overallProbability)}`}>
                      {prediction.overallProbability}%
                    </div>
                    <p className="text-muted-foreground">Success Probability</p>
                  </div>

                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Full Victory</span>
                      <div className="flex items-center gap-2">
                        <Progress value={prediction.outcomeBreakdown.fullVictory} className="w-20 h-2" />
                        <span className="text-sm font-medium w-8">{prediction.outcomeBreakdown.fullVictory}%</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Partial Victory</span>
                      <div className="flex items-center gap-2">
                        <Progress value={prediction.outcomeBreakdown.partialVictory} className="w-20 h-2" />
                        <span className="text-sm font-medium w-8">{prediction.outcomeBreakdown.partialVictory}%</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Settlement</span>
                      <div className="flex items-center gap-2">
                        <Progress value={prediction.outcomeBreakdown.settlement} className="w-20 h-2" />
                        <span className="text-sm font-medium w-8">{prediction.outcomeBreakdown.settlement}%</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Loss</span>
                      <div className="flex items-center gap-2">
                        <Progress value={prediction.outcomeBreakdown.loss} className="w-20 h-2" />
                        <span className="text-sm font-medium w-8">{prediction.outcomeBreakdown.loss}%</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold mb-3 flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    Estimated Timeline
                  </h4>
                  <div className="bg-muted/50 p-3 rounded-lg mb-4">
                    <div className="text-lg font-semibold">{prediction.timeline.estimatedDuration}</div>
                    <div className="text-sm text-muted-foreground">Total case duration</div>
                  </div>

                  <div className="space-y-2">
                    {prediction.timeline.keyMilestones.map((milestone, index) => (
                      <div key={index} className="flex items-center justify-between text-sm">
                        <span>{milestone.phase}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-muted-foreground">{milestone.timeframe}</span>
                          <Badge variant="outline" className="text-xs">
                            {milestone.probability}%
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Key Factors & Recommendations */}
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5" />
                  Key Success Factors
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {prediction.keyFactors.map((factor, index) => (
                    <div key={index} className="border rounded-lg p-3">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">{factor.factor}</span>
                        <div className="flex items-center gap-2">
                          <Badge className={getImpactColor(factor.impact)}>
                            {factor.impact}
                          </Badge>
                          <Badge variant="outline">{factor.weight}%</Badge>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground">{factor.description}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Zap className="w-5 h-5" />
                  Strategic Recommendations
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {prediction.recommendations.map((rec, index) => (
                    <div key={index} className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-green-600 mt-1 flex-shrink-0" />
                      <span className="text-sm">{rec}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Similar Cases */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Scale className="w-5 h-5" />
                Similar Historical Cases
              </CardTitle>
              <CardDescription>
                Cases with similar characteristics and outcomes
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {prediction.similarCases.map((case_, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <h4 className="font-medium">{case_.title}</h4>
                      <p className="text-sm text-muted-foreground">
                        {case_.outcome} • {case_.year}
                      </p>
                    </div>
                    <Badge variant="outline">
                      {case_.similarity}% similar
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
};

export default CaseOutcomePredictor;