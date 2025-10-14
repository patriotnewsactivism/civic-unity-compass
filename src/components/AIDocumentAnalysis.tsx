import { useState, useCallback } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from 'sonner';
import {
  Upload, FileText, Brain, Zap, AlertTriangle, CheckCircle,
  Trash2, Download, Eye, Scale, Users, Clock, X
} from 'lucide-react';

interface UploadedDocument {
  id: string;
  name: string;
  size: number;
  type: string;
  uploadedAt: string;
  status: 'uploading' | 'processing' | 'completed' | 'error';
  analysis?: DocumentAnalysis;
}

interface DocumentAnalysis {
  summary: string;
  keyFindings: string[];
  legalConcerns: LegalConcern[];
  biasIndicators: BiasIndicator[];
  confidenceScore: number;
  recommendations: string[];
  entities: ExtractedEntity[];
}

interface LegalConcern {
  type: 'constitutional' | 'civil_rights' | 'procedural' | 'evidence';
  severity: 'low' | 'medium' | 'high' | 'critical';
  description: string;
  references: string[];
}

interface BiasIndicator {
  type: 'racial' | 'gender' | 'economic' | 'age' | 'religious';
  confidence: number;
  context: string;
  examples: string[];
}

interface ExtractedEntity {
  type: 'person' | 'organization' | 'location' | 'date' | 'case_number';
  value: string;
  context: string;
}

const AIDocumentAnalysis = () => {
  const [documents, setDocuments] = useState<UploadedDocument[]>([]);
  const [dragOver, setDragOver] = useState(false);
  const [selectedDocument, setSelectedDocument] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleFileUpload = useCallback((files: FileList | null) => {
    if (!files) return;

    Array.from(files).forEach(file => {
      // Validate file type
      const allowedTypes = [
        'application/pdf',
        'application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'text/plain',
        'image/png',
        'image/jpeg'
      ];

      if (!allowedTypes.includes(file.type)) {
        toast.error(`File type ${file.type} not supported`);
        return;
      }

      // Validate file size (max 10MB)
      if (file.size > 10 * 1024 * 1024) {
        toast.error(`File ${file.name} is too large. Maximum size is 10MB.`);
        return;
      }

      const newDocument: UploadedDocument = {
        id: `doc_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        name: file.name,
        size: file.size,
        type: file.type,
        uploadedAt: new Date().toISOString(),
        status: 'uploading'
      };

      setDocuments(prev => [...prev, newDocument]);

      // Simulate file upload and processing
      simulateDocumentProcessing(newDocument.id);
    });
  }, []);

  const simulateDocumentProcessing = async (documentId: string) => {
    // Step 1: Upload simulation
    await new Promise(resolve => setTimeout(resolve, 1000));

    setDocuments(prev => prev.map(doc =>
      doc.id === documentId
        ? { ...doc, status: 'processing' }
        : doc
    ));

    // Step 2: AI Analysis simulation
    await new Promise(resolve => setTimeout(resolve, 3000));

    // Generate mock analysis results
    const mockAnalysis: DocumentAnalysis = {
      summary: "This document appears to be a police incident report detailing a traffic stop that escalated to an arrest. The analysis reveals several potential procedural issues and bias indicators that warrant further investigation.",
      keyFindings: [
        "Disproportionate use of force documented relative to the alleged offense",
        "Inconsistencies in officer testimonies regarding the sequence of events",
        "Lack of proper Miranda rights administration documented",
        "Evidence of potential racial profiling in initial stop justification"
      ],
      legalConcerns: [
        {
          type: 'constitutional',
          severity: 'high',
          description: 'Fourth Amendment violation - unreasonable search and seizure',
          references: ['Terry v. Ohio, 392 U.S. 1 (1968)', 'Mapp v. Ohio, 367 U.S. 643 (1961)']
        },
        {
          type: 'civil_rights',
          severity: 'critical',
          description: 'Evidence of discriminatory policing practices',
          references: ['42 U.S.C. § 1983', 'Whren v. United States, 517 U.S. 806 (1996)']
        },
        {
          type: 'procedural',
          severity: 'medium',
          description: 'Failure to follow department protocols for arrest documentation',
          references: ['Department General Order 3.01', 'Miranda v. Arizona, 384 U.S. 436 (1966)']
        }
      ],
      biasIndicators: [
        {
          type: 'racial',
          confidence: 87.3,
          context: 'Language patterns suggest implicit bias in suspect description',
          examples: [
            'Repeated emphasis on race in non-relevant contexts',
            'Subjective threat assessment language',
            'Differential treatment documentation'
          ]
        },
        {
          type: 'economic',
          confidence: 65.8,
          context: 'Assumptions made about suspect based on vehicle and location',
          examples: [
            'References to "high-crime area" without statistical justification',
            'Vehicle condition mentioned inappropriately'
          ]
        }
      ],
      confidenceScore: 92.1,
      recommendations: [
        'Request body camera footage for independent verification',
        'Interview witnesses mentioned but not fully documented',
        'Review officer training records on de-escalation procedures',
        'Conduct pattern analysis of similar stops by the same officers',
        'Consider filing 42 U.S.C. § 1983 civil rights violation claim'
      ],
      entities: [
        { type: 'person', value: 'Officer Rodriguez', context: 'Primary responding officer' },
        { type: 'person', value: 'Marcus Thompson', context: 'Arrested individual' },
        { type: 'location', value: '15th Street and Martin Luther King Jr. Blvd', context: 'Location of incident' },
        { type: 'date', value: '2024-10-12 22:35', context: 'Time of initial stop' },
        { type: 'case_number', value: 'IR-2024-10-1247', context: 'Police incident report number' }
      ]
    };

    setDocuments(prev => prev.map(doc =>
      doc.id === documentId
        ? { ...doc, status: 'completed', analysis: mockAnalysis }
        : doc
    ));

    toast.success('AI analysis completed successfully!');
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    handleFileUpload(e.dataTransfer.files);
  }, [handleFileUpload]);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
  }, []);

  const removeDocument = (documentId: string) => {
    setDocuments(prev => prev.filter(doc => doc.id !== documentId));
    if (selectedDocument === documentId) {
      setSelectedDocument(null);
    }
    toast.info('Document removed');
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getStatusColor = (status: UploadedDocument['status']) => {
    switch (status) {
      case 'uploading': return 'bg-blue-500';
      case 'processing': return 'bg-yellow-500';
      case 'completed': return 'bg-green-500';
      case 'error': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-red-600 text-white';
      case 'high': return 'bg-red-500 text-white';
      case 'medium': return 'bg-yellow-500 text-white';
      case 'low': return 'bg-green-500 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  const selectedDoc = documents.find(doc => doc.id === selectedDocument);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2 flex items-center gap-2">
          <Brain className="w-6 h-6" />
          AI Document Analysis
        </h2>
        <p className="text-muted-foreground">
          Upload legal documents for AI-powered analysis, bias detection, and legal research assistance
        </p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Upload Area */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Upload Documents</CardTitle>
              <CardDescription>
                Supported formats: PDF, Word, Text, Images (PNG, JPG) • Max size: 10MB
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div
                className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
                  dragOver
                    ? 'border-primary bg-primary/5'
                    : 'border-gray-300 hover:border-gray-400'
                }`}
                onDrop={handleDrop}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
              >
                <Upload className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                <div className="space-y-2">
                  <p className="text-lg font-medium">
                    Drop your documents here or{' '}
                    <label className="text-primary cursor-pointer hover:underline">
                      browse files
                      <input
                        type="file"
                        multiple
                        accept=".pdf,.doc,.docx,.txt,.png,.jpg,.jpeg"
                        className="hidden"
                        onChange={(e) => handleFileUpload(e.target.files)}
                      />
                    </label>
                  </p>
                  <p className="text-sm text-muted-foreground">
                    AI will analyze for bias, legal issues, and extract key information
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Document List */}
          {documents.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Uploaded Documents ({documents.length})</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {documents.map((doc) => (
                    <div
                      key={doc.id}
                      className={`flex items-center gap-3 p-3 border rounded-lg cursor-pointer transition-colors ${
                        selectedDocument === doc.id ? 'bg-primary/5 border-primary' : 'hover:bg-gray-50'
                      }`}
                      onClick={() => setSelectedDocument(doc.id)}
                    >
                      <FileText className="w-8 h-8 text-gray-400" />
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h3 className="font-medium">{doc.name}</h3>
                          <Badge className={`${getStatusColor(doc.status)} text-white text-xs`}>
                            {doc.status}
                          </Badge>
                          {doc.analysis && (
                            <Badge variant="outline" className="text-xs">
                              <Zap className="w-3 h-3 mr-1" />
                              Analyzed
                            </Badge>
                          )}
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {formatFileSize(doc.size)} • {new Date(doc.uploadedAt).toLocaleString()}
                        </div>
                        {doc.status === 'processing' && (
                          <div className="mt-2">
                            <Progress value={66} className="h-1" />
                            <div className="text-xs text-muted-foreground mt-1">
                              AI analyzing document...
                            </div>
                          </div>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        {doc.analysis && (
                          <Button size="sm" variant="outline">
                            <Eye className="w-4 h-4" />
                          </Button>
                        )}
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={(e) => {
                            e.stopPropagation();
                            removeDocument(doc.id);
                          }}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Analysis Results */}
        <div>
          {selectedDoc?.analysis ? (
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">Analysis Results</CardTitle>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setSelectedDocument(null)}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
                <CardDescription>
                  AI analysis for {selectedDoc.name}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="summary" className="w-full">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="summary">Summary</TabsTrigger>
                    <TabsTrigger value="legal">Legal Issues</TabsTrigger>
                    <TabsTrigger value="bias">Bias Detection</TabsTrigger>
                  </TabsList>

                  <TabsContent value="summary" className="mt-4 space-y-4">
                    <div className="p-3 bg-muted rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">Confidence Score</span>
                        <span className="text-lg font-bold text-green-600">
                          {selectedDoc.analysis.confidenceScore}%
                        </span>
                      </div>
                      <Progress value={selectedDoc.analysis.confidenceScore} className="h-2" />
                    </div>

                    <div>
                      <h4 className="font-semibold mb-2">Summary</h4>
                      <p className="text-sm text-muted-foreground">
                        {selectedDoc.analysis.summary}
                      </p>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-2">Key Findings</h4>
                      <div className="space-y-2">
                        {selectedDoc.analysis.keyFindings.map((finding, index) => (
                          <div key={index} className="flex items-start gap-2 text-sm">
                            <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                            <span>{finding}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-2">Recommendations</h4>
                      <div className="space-y-2">
                        {selectedDoc.analysis.recommendations.map((rec, index) => (
                          <div key={index} className="flex items-start gap-2 text-sm">
                            <Zap className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                            <span>{rec}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="legal" className="mt-4 space-y-4">
                    {selectedDoc.analysis.legalConcerns.map((concern, index) => (
                      <div key={index} className="border rounded-lg p-3">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <Scale className="w-4 h-4" />
                            <span className="font-medium capitalize">{concern.type.replace('_', ' ')}</span>
                          </div>
                          <Badge className={getSeverityColor(concern.severity)}>
                            {concern.severity}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">
                          {concern.description}
                        </p>
                        <div>
                          <span className="text-xs font-medium text-muted-foreground">References:</span>
                          <div className="mt-1">
                            {concern.references.map((ref, i) => (
                              <Badge key={i} variant="outline" className="text-xs mr-1 mb-1">
                                {ref}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </TabsContent>

                  <TabsContent value="bias" className="mt-4 space-y-4">
                    {selectedDoc.analysis.biasIndicators.map((bias, index) => (
                      <div key={index} className="border rounded-lg p-3">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            <AlertTriangle className="w-4 h-4 text-orange-500" />
                            <span className="font-medium capitalize">{bias.type} Bias</span>
                          </div>
                          <Badge variant="outline">
                            {bias.confidence.toFixed(1)}% confidence
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-2">
                          {bias.context}
                        </p>
                        <div>
                          <span className="text-xs font-medium text-muted-foreground">Examples:</span>
                          <ul className="mt-1 text-xs text-muted-foreground space-y-1">
                            {bias.examples.map((example, i) => (
                              <li key={i} className="flex items-start gap-1">
                                <span>•</span>
                                <span>{example}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    ))}
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardHeader>
                <CardTitle>AI Analysis</CardTitle>
                <CardDescription>
                  Select a document to view AI analysis results
                </CardDescription>
              </CardHeader>
              <CardContent className="text-center py-8">
                <Brain className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                <p className="text-muted-foreground">
                  Upload and select a document to see:
                </p>
                <div className="mt-4 space-y-2 text-sm text-muted-foreground">
                  <div className="flex items-center justify-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    Bias detection and analysis
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    Legal issue identification
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    Key findings extraction
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    Strategic recommendations
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default AIDocumentAnalysis;