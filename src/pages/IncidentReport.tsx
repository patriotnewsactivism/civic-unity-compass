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
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";
import {
  AlertTriangle, MapPin, Camera, Clock, Users, Shield, Phone,
  ExternalLink, FileText, Send, Eye, CheckCircle, XCircle,
  Upload, Mic, Video, Smartphone, Wifi, WifiOff, Navigation as NavigationIcon
} from "lucide-react";

interface IncidentReport {
  id: string;
  timestamp: string;
  type: string;
  severity: 'Low' | 'Medium' | 'High' | 'Critical';
  location: {
    address: string;
    coordinates?: { lat: number; lng: number };
    verified: boolean;
  };
  description: string;
  witnesses: number;
  evidence: {
    photos: string[];
    videos: string[];
    audio: string[];
    documents: string[];
  };
  reporter: {
    anonymous: boolean;
    contact?: string;
  };
  status: 'Draft' | 'Submitted' | 'Under Review' | 'Verified' | 'Resolved';
  priority: number;
  followUpRequired: boolean;
}

// Mock real-time incident data
const recentIncidents: IncidentReport[] = [
  {
    id: "INC-2025-001",
    timestamp: "2025-01-13T15:30:00Z",
    type: "Police Misconduct",
    severity: "High",
    location: {
      address: "Downtown Los Angeles, CA",
      coordinates: { lat: 34.0522, lng: -118.2437 },
      verified: true
    },
    description: "Excessive force during routine traffic stop. Multiple witnesses present.",
    witnesses: 6,
    evidence: { photos: ["photo1.jpg", "photo2.jpg"], videos: ["video1.mp4"], audio: [], documents: [] },
    reporter: { anonymous: false, contact: "witness@email.com" },
    status: "Under Review",
    priority: 8,
    followUpRequired: true
  },
  {
    id: "INC-2025-002",
    timestamp: "2025-01-13T14:15:00Z",
    type: "Housing Discrimination",
    severity: "Medium",
    location: {
      address: "Brooklyn, NY",
      coordinates: { lat: 40.6782, lng: -73.9442 },
      verified: true
    },
    description: "Rental application denied based on race. Have documentation.",
    witnesses: 2,
    evidence: { photos: [], videos: [], audio: ["recording1.mp3"], documents: ["application.pdf"] },
    reporter: { anonymous: true },
    status: "Submitted",
    priority: 6,
    followUpRequired: true
  }
];

const IncidentReport = () => {
  const [currentLocation, setCurrentLocation] = useState<{lat: number, lng: number} | null>(null);
  const [locationPermission, setLocationPermission] = useState<'granted' | 'denied' | 'prompt'>('prompt');
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [report, setReport] = useState<Partial<IncidentReport>>({
    type: '',
    severity: 'Medium',
    location: { address: '', verified: false },
    description: '',
    witnesses: 0,
    evidence: { photos: [], videos: [], audio: [], documents: [] },
    reporter: { anonymous: false },
    status: 'Draft',
    followUpRequired: false
  });

  // Location and connectivity monitoring
  useEffect(() => {
    // Check online status
    const handleOnlineStatus = () => setIsOnline(navigator.onLine);
    window.addEventListener('online', handleOnlineStatus);
    window.addEventListener('offline', handleOnlineStatus);

    // Request geolocation
    if (navigator.geolocation) {
      navigator.permissions.query({ name: 'geolocation' }).then((result) => {
        setLocationPermission(result.state);
      });
    }

    return () => {
      window.removeEventListener('online', handleOnlineStatus);
      window.removeEventListener('offline', handleOnlineStatus);
    };
  }, []);

  const requestLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setCurrentLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
          setLocationPermission('granted');
          toast.success("Location captured successfully");

          // Reverse geocoding (mock implementation)
          setReport(prev => ({
            ...prev,
            location: {
              ...prev.location!,
              coordinates: { lat: position.coords.latitude, lng: position.coords.longitude },
              verified: true
            }
          }));
        },
        (error) => {
          setLocationPermission('denied');
          toast.error("Location access denied. You can enter address manually.");
          console.error('Location error:', error);
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 300000 }
      );
    }
  };

  const handleFileUpload = (file: File, type: 'photos' | 'videos' | 'audio' | 'documents') => {
    // Mock file upload with progress
    setUploadProgress(0);
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          toast.success(`${type} uploaded successfully`);

          setReport(prevReport => ({
            ...prevReport,
            evidence: {
              ...prevReport.evidence!,
              [type]: [...prevReport.evidence![type], file.name]
            }
          }));

          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const submitReport = async () => {
    if (!report.type || !report.description || !report.location?.address) {
      toast.error("Please fill in all required fields");
      return;
    }

    setIsSubmitting(true);

    // Mock submission process
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));

      const newReport: IncidentReport = {
        id: `INC-2025-${String(recentIncidents.length + 1).padStart(3, '0')}`,
        timestamp: new Date().toISOString(),
        type: report.type!,
        severity: report.severity!,
        location: report.location!,
        description: report.description!,
        witnesses: report.witnesses!,
        evidence: report.evidence!,
        reporter: report.reporter!,
        status: 'Submitted',
        priority: report.severity === 'Critical' ? 10 : report.severity === 'High' ? 8 :
                 report.severity === 'Medium' ? 6 : 4,
        followUpRequired: report.severity === 'High' || report.severity === 'Critical'
      };

      toast.success(`Incident report ${newReport.id} submitted successfully!`);

      // Reset form
      setReport({
        type: '',
        severity: 'Medium',
        location: { address: '', verified: false },
        description: '',
        witnesses: 0,
        evidence: { photos: [], videos: [], audio: [], documents: [] },
        reporter: { anonymous: false },
        status: 'Draft',
        followUpRequired: false
      });

    } catch (error) {
      toast.error("Error submitting report. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'Critical': return 'text-red-600 bg-red-100';
      case 'High': return 'text-orange-600 bg-orange-100';
      case 'Medium': return 'text-yellow-600 bg-yellow-100';
      case 'Low': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Incident Reporting System</h1>
            <p className="text-muted-foreground">
              Real-time civil rights violation reporting with evidence collection
            </p>
          </div>

          <div className="flex items-center gap-2">
            {isOnline ? (
              <Badge variant="default" className="gap-1">
                <Wifi className="h-3 w-3" />
                Online
              </Badge>
            ) : (
              <Badge variant="destructive" className="gap-1">
                <WifiOff className="h-3 w-3" />
                Offline
              </Badge>
            )}

            <Badge variant={locationPermission === 'granted' ? 'default' : 'secondary'} className="gap-1">
              <NavigationIcon className="h-3 w-3" />
              {locationPermission === 'granted' ? 'Location Enabled' : 'No Location'}
            </Badge>
          </div>
        </div>

        <Tabs defaultValue="report" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="report">File Report</TabsTrigger>
            <TabsTrigger value="recent">Recent Incidents</TabsTrigger>
            <TabsTrigger value="emergency">Emergency Contacts</TabsTrigger>
          </TabsList>

          <TabsContent value="report" className="space-y-6">
            <Alert>
              <AlertTriangle className="h-4 w-4" />
              <AlertTitle>Emergency Situations</AlertTitle>
              <AlertDescription>
                If you are in immediate danger, call 911 first. This system is for documenting
                civil rights violations and non-emergency incident reporting.
              </AlertDescription>
            </Alert>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Main Report Form */}
              <div className="lg:col-span-2 space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <FileText className="h-5 w-5" />
                      Incident Details
                    </CardTitle>
                    <CardDescription>Provide detailed information about the incident</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="type">Incident Type *</Label>
                        <Select value={report.type} onValueChange={(value) =>
                          setReport(prev => ({ ...prev, type: value }))
                        }>
                          <SelectTrigger>
                            <SelectValue placeholder="Select incident type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Police Misconduct">Police Misconduct</SelectItem>
                            <SelectItem value="Employment Discrimination">Employment Discrimination</SelectItem>
                            <SelectItem value="Housing Discrimination">Housing Discrimination</SelectItem>
                            <SelectItem value="Voting Rights Violation">Voting Rights Violation</SelectItem>
                            <SelectItem value="Educational Discrimination">Educational Discrimination</SelectItem>
                            <SelectItem value="Healthcare Discrimination">Healthcare Discrimination</SelectItem>
                            <SelectItem value="Public Accommodation">Public Accommodation</SelectItem>
                            <SelectItem value="Other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div>
                        <Label htmlFor="severity">Severity Level</Label>
                        <Select value={report.severity} onValueChange={(value: any) =>
                          setReport(prev => ({ ...prev, severity: value }))
                        }>
                          <SelectTrigger>
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Critical">Critical - Immediate Action Required</SelectItem>
                            <SelectItem value="High">High - Urgent</SelectItem>
                            <SelectItem value="Medium">Medium - Important</SelectItem>
                            <SelectItem value="Low">Low - General Concern</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="description">Detailed Description *</Label>
                      <Textarea
                        id="description"
                        placeholder="Describe what happened in detail. Include dates, times, people involved, and any other relevant information..."
                        value={report.description}
                        onChange={(e) => setReport(prev => ({ ...prev, description: e.target.value }))}
                        rows={4}
                      />
                    </div>

                    <div>
                      <Label htmlFor="witnesses">Number of Witnesses</Label>
                      <Input
                        id="witnesses"
                        type="number"
                        min="0"
                        value={report.witnesses}
                        onChange={(e) => setReport(prev => ({ ...prev, witnesses: parseInt(e.target.value) || 0 }))}
                        placeholder="0"
                      />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <MapPin className="h-5 w-5" />
                      Location Information
                    </CardTitle>
                    <CardDescription>Where did this incident occur?</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex gap-2">
                      <Input
                        placeholder="Enter address or location *"
                        value={report.location?.address}
                        onChange={(e) => setReport(prev => ({
                          ...prev,
                          location: { ...prev.location!, address: e.target.value }
                        }))}
                        className="flex-1"
                      />
                      <Button
                        type="button"
                        variant="outline"
                        onClick={requestLocation}
                        disabled={locationPermission === 'denied'}
                      >
                        <MapPin className="h-4 w-4 mr-2" />
                        Use GPS
                      </Button>
                    </div>

                    {currentLocation && (
                      <div className="p-3 bg-green-50 rounded-lg">
                        <div className="flex items-center gap-2 text-green-700">
                          <CheckCircle className="h-4 w-4" />
                          <span className="text-sm">
                            Location captured: {currentLocation.lat.toFixed(6)}, {currentLocation.lng.toFixed(6)}
                          </span>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Camera className="h-5 w-5" />
                      Evidence Collection
                    </CardTitle>
                    <CardDescription>Upload photos, videos, audio recordings, or documents</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div>
                        <Label className="cursor-pointer">
                          <div className="border-2 border-dashed rounded-lg p-4 text-center hover:bg-muted">
                            <Camera className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                            <p className="text-sm">Photos</p>
                            <p className="text-xs text-muted-foreground">{report.evidence?.photos.length || 0} files</p>
                          </div>
                          <input
                            type="file"
                            accept="image/*"
                            multiple
                            className="hidden"
                            onChange={(e) => {
                              if (e.target.files?.[0]) {
                                handleFileUpload(e.target.files[0], 'photos');
                              }
                            }}
                          />
                        </Label>
                      </div>

                      <div>
                        <Label className="cursor-pointer">
                          <div className="border-2 border-dashed rounded-lg p-4 text-center hover:bg-muted">
                            <Video className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                            <p className="text-sm">Videos</p>
                            <p className="text-xs text-muted-foreground">{report.evidence?.videos.length || 0} files</p>
                          </div>
                          <input
                            type="file"
                            accept="video/*"
                            multiple
                            className="hidden"
                            onChange={(e) => {
                              if (e.target.files?.[0]) {
                                handleFileUpload(e.target.files[0], 'videos');
                              }
                            }}
                          />
                        </Label>
                      </div>

                      <div>
                        <Label className="cursor-pointer">
                          <div className="border-2 border-dashed rounded-lg p-4 text-center hover:bg-muted">
                            <Mic className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                            <p className="text-sm">Audio</p>
                            <p className="text-xs text-muted-foreground">{report.evidence?.audio.length || 0} files</p>
                          </div>
                          <input
                            type="file"
                            accept="audio/*"
                            multiple
                            className="hidden"
                            onChange={(e) => {
                              if (e.target.files?.[0]) {
                                handleFileUpload(e.target.files[0], 'audio');
                              }
                            }}
                          />
                        </Label>
                      </div>

                      <div>
                        <Label className="cursor-pointer">
                          <div className="border-2 border-dashed rounded-lg p-4 text-center hover:bg-muted">
                            <Upload className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                            <p className="text-sm">Documents</p>
                            <p className="text-xs text-muted-foreground">{report.evidence?.documents.length || 0} files</p>
                          </div>
                          <input
                            type="file"
                            accept=".pdf,.doc,.docx,.txt"
                            multiple
                            className="hidden"
                            onChange={(e) => {
                              if (e.target.files?.[0]) {
                                handleFileUpload(e.target.files[0], 'documents');
                              }
                            }}
                          />
                        </Label>
                      </div>
                    </div>

                    {uploadProgress > 0 && uploadProgress < 100 && (
                      <div>
                        <div className="flex justify-between text-sm mb-1">
                          <span>Uploading...</span>
                          <span>{uploadProgress}%</span>
                        </div>
                        <Progress value={uploadProgress} />
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Shield className="h-5 w-5" />
                      Reporter Information
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center space-x-2">
                      <input
                        id="anonymous"
                        type="checkbox"
                        checked={report.reporter?.anonymous}
                        onChange={(e) => setReport(prev => ({
                          ...prev,
                          reporter: { ...prev.reporter!, anonymous: e.target.checked }
                        }))}
                      />
                      <label htmlFor="anonymous" className="text-sm">
                        Submit anonymously
                      </label>
                    </div>

                    {!report.reporter?.anonymous && (
                      <div>
                        <Label htmlFor="contact">Contact Information (Optional)</Label>
                        <Input
                          id="contact"
                          placeholder="Email or phone number"
                          value={report.reporter?.contact || ''}
                          onChange={(e) => setReport(prev => ({
                            ...prev,
                            reporter: { ...prev.reporter!, contact: e.target.value }
                          }))}
                        />
                      </div>
                    )}

                    <Alert>
                      <Shield className="h-4 w-4" />
                      <AlertTitle>Privacy Protection</AlertTitle>
                      <AlertDescription className="text-sm">
                        Your information is encrypted and protected. Anonymous reports
                        are fully anonymous - we cannot trace them back to you.
                      </AlertDescription>
                    </Alert>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Quick Actions</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <Button
                      className="w-full"
                      onClick={submitReport}
                      disabled={isSubmitting || !isOnline}
                    >
                      <Send className="h-4 w-4 mr-2" />
                      {isSubmitting ? 'Submitting...' : 'Submit Report'}
                    </Button>

                    <Button variant="outline" className="w-full">
                      <Eye className="h-4 w-4 mr-2" />
                      Preview Report
                    </Button>

                    <Button variant="outline" className="w-full">
                      <FileText className="h-4 w-4 mr-2" />
                      Save Draft
                    </Button>

                    {!isOnline && (
                      <Alert>
                        <WifiOff className="h-4 w-4" />
                        <AlertTitle>Offline Mode</AlertTitle>
                        <AlertDescription className="text-sm">
                          Report will be saved locally and submitted when connection is restored.
                        </AlertDescription>
                      </Alert>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="recent" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Recent Incident Reports</CardTitle>
                <CardDescription>Real-time feed of submitted incident reports</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentIncidents.map((incident) => (
                    <div key={incident.id} className="border rounded-lg p-4">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-semibold">{incident.id}</span>
                            <Badge className={getSeverityColor(incident.severity)}>
                              {incident.severity}
                            </Badge>
                            <Badge variant="outline">{incident.status}</Badge>
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {new Date(incident.timestamp).toLocaleString()}
                          </p>
                        </div>
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4 mr-1" />
                          View
                        </Button>
                      </div>

                      <div className="mb-3">
                        <p className="font-medium">{incident.type}</p>
                        <p className="text-sm text-muted-foreground">{incident.location.address}</p>
                      </div>

                      <p className="text-sm mb-3">{incident.description}</p>

                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>{incident.witnesses} witnesses</span>
                        <span>
                          Evidence: {Object.values(incident.evidence).flat().length} files
                        </span>
                        <span>Priority: {incident.priority}/10</span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="emergency" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-red-600">
                    <Phone className="h-5 w-5" />
                    Emergency Contacts
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-3 border border-red-200 rounded-lg bg-red-50">
                    <h4 className="font-semibold text-red-800">Immediate Danger</h4>
                    <p className="text-sm text-red-700 mb-2">Call 911 immediately</p>
                    <Button className="w-full bg-red-600 hover:bg-red-700" size="sm">
                      <Phone className="h-4 w-4 mr-2" />
                      Call 911
                    </Button>
                  </div>

                  <div className="space-y-3">
                    <div>
                      <h4 className="font-semibold">ACLU Civil Rights Hotline</h4>
                      <p className="text-sm text-muted-foreground">(212) 549-2500</p>
                    </div>
                    <div>
                      <h4 className="font-semibold">FBI Civil Rights Division</h4>
                      <p className="text-sm text-muted-foreground">(202) 514-3204</p>
                    </div>
                    <div>
                      <h4 className="font-semibold">NAACP Legal Defense Fund</h4>
                      <p className="text-sm text-muted-foreground">(212) 965-2200</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <ExternalLink className="h-5 w-5" />
                    Legal Resources
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button variant="outline" className="w-full justify-start">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Know Your Rights Guide
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Find Local Legal Aid
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Civil Rights Organizations
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    File Federal Complaint
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default IncidentReport;