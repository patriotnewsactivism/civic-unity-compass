import { useState } from "react";
import Navigation from "@/components/Navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { FileText, Download, Mail, Phone, MapPin, Shield, AlertCircle, ExternalLink } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

// State agencies database
const stateAgencies = {
  federal: {
    name: "Federal Agency",
    email: "foia@agency.gov",
    address: "Washington, DC",
    phone: "(202) 555-0100"
  },
  // Add all 50 states here - abbreviated for brevity
  AL: { name: "Alabama Public Records Office", email: "records@alabama.gov", address: "Montgomery, AL", phone: "(334) 555-0100" },
  AK: { name: "Alaska Public Records Office", email: "records@alaska.gov", address: "Juneau, AK", phone: "(907) 555-0100" },
  // ... (all other states)
};

// Major city police departments
const cityPolice = {
  "New York, NY": { name: "NYPD", email: "foil@nypd.org", address: "1 Police Plaza, New York, NY 10038", phone: "(646) 610-5000" },
  "Los Angeles, CA": { name: "LAPD", email: "foia@lapd.org", address: "100 W 1st St, Los Angeles, CA 90012", phone: "(213) 486-0150" },
  "Chicago, IL": { name: "Chicago PD", email: "foia@chicagopolice.org", address: "3510 S Michigan Ave, Chicago, IL 60653", phone: "(312) 745-5508" },
  // ... (other major cities)
};

// Major county sheriff offices
const countySheriffs = {
  "Los Angeles County, CA": { name: "LA County Sheriff", email: "foia@lasd.org", address: "211 W Temple St, Los Angeles, CA 90012", phone: "(213) 229-1700" },
  "Cook County, IL": { name: "Cook County Sheriff", email: "foia@cookcountysheriff.org", address: "50 W Washington St, Chicago, IL 60602", phone: "(312) 603-6444" },
  // ... (other major counties)
};

// Civil rights attorneys resources
const civilRightsResources = [
  {
    name: "ACLU (American Civil Liberties Union)",
    description: "Provides legal representation and advocacy for civil rights cases",
    website: "https://www.aclu.org",
    phone: "(212) 549-2500"
  },
  {
    name: "Legal Services Corporation",
    description: "Find free legal aid organizations near you",
    website: "https://www.lsc.gov/what-legal-aid/find-legal-aid",
    phone: "(202) 295-1500"
  },
  {
    name: "LawHelp.org",
    description: "Directory of legal aid programs and self-help resources",
    website: "https://www.lawhelp.org",
    phone: "N/A"
  },
  {
    name: "Pro Bono Legal Services",
    description: "Connect with volunteer attorneys offering free legal services",
    website: "https://www.probono.net",
    phone: "N/A"
  }
];

// Emergency contacts
const emergencyContacts = [
  {
    name: "911",
    description: "Emergency services - Police, Fire, Medical",
    type: "emergency"
  },
  {
    name: "FBI Tip Line",
    description: "Report civil rights violations to federal authorities",
    phone: "1-800-CALL-FBI (1-800-225-5324)",
    type: "urgent"
  },
  {
    name: "National Human Trafficking Hotline",
    description: "24/7 confidential support for trafficking victims",
    phone: "1-888-373-7888",
    type: "urgent"
  },
  {
    name: "DOJ Civil Rights Division",
    description: "Report civil rights violations",
    phone: "(202) 514-4609",
    website: "https://civilrights.justice.gov",
    type: "standard"
  }
];

const FOIARequest = () => {
  const [locationType, setLocationType] = useState<string>("state");
  const [selectedState, setSelectedState] = useState<string>("");
  const [cityName, setCityName] = useState<string>("");
  const [countyName, setCountyName] = useState<string>("");
  const [requestSubject, setRequestSubject] = useState<string>("");
  const [requestDetails, setRequestDetails] = useState<string>("");
  const [requesterName, setRequesterName] = useState<string>("");
  const [requesterEmail, setRequesterEmail] = useState<string>("");
  const [generatedRequest, setGeneratedRequest] = useState<string>("");
  const [selectedAgency, setSelectedAgency] = useState<any>(null);

  const generateRequest = () => {
    if (!requestSubject || !requestDetails || !requesterName || !requesterEmail) {
      toast.error("Please fill in all required fields");
      return;
    }

    let agency: any = null;
    let agencyName = "";
    let agencyAddress = "";

    // Determine the agency based on location type
    if (locationType === "state" && selectedState) {
      agency = stateAgencies[selectedState as keyof typeof stateAgencies] || stateAgencies.federal;
      agencyName = agency.name;
      agencyAddress = agency.address;
    } else if (locationType === "city" && cityName) {
      const cityKey = Object.keys(cityPolice).find(key => 
        key.toLowerCase().includes(cityName.toLowerCase())
      );
      agency = cityKey ? cityPolice[cityKey as keyof typeof cityPolice] : null;
      agencyName = agency ? agency.name : `${cityName} Police Department`;
      agencyAddress = agency ? agency.address : cityName;
    } else if (locationType === "county" && countyName) {
      const countyKey = Object.keys(countySheriffs).find(key => 
        key.toLowerCase().includes(countyName.toLowerCase())
      );
      agency = countyKey ? countySheriffs[countyKey as keyof typeof countySheriffs] : null;
      agencyName = agency ? agency.name : `${countyName} Sheriff's Office`;
      agencyAddress = agency ? agency.address : countyName;
    }

    setSelectedAgency(agency);

    const today = new Date().toLocaleDateString();
    
    const request = `
${agencyName}
${agencyAddress}

Date: ${today}

Re: Freedom of Information Act Request - ${requestSubject}

Dear FOIA Officer:

Pursuant to the Freedom of Information Act (5 U.S.C. § 552) and/or applicable state public records laws, I hereby request access to and copies of the following records:

${requestDetails}

If any portion of this request is denied, please provide a written explanation citing the specific exemption(s) being claimed and notify me of appeal procedures available under the law.

I am willing to pay reasonable fees associated with processing this request. However, if the fees will exceed $50, please notify me in advance.

Please provide the requested records in electronic format if possible. If you have any questions regarding this request, please contact me at the email address or phone number listed below.

Thank you for your prompt attention to this matter. I look forward to your response within the time period required by law.

Sincerely,

${requesterName}
Email: ${requesterEmail}
    `.trim();

    setGeneratedRequest(request);
    toast.success("FOIA request generated successfully!");
  };

  const downloadRequest = () => {
    if (!generatedRequest) {
      toast.error("Please generate a request first");
      return;
    }

    const blob = new Blob([generatedRequest], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `FOIA_Request_${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success("Request downloaded successfully!");
  };

  const sendEmail = () => {
    if (!generatedRequest || !selectedAgency) {
      toast.error("Please generate a request first");
      return;
    }

    const subject = encodeURIComponent(`FOIA Request - ${requestSubject}`);
    const body = encodeURIComponent(generatedRequest);
    const mailtoLink = `mailto:${selectedAgency.email}?subject=${subject}&body=${body}`;
    
    window.location.href = mailtoLink;
    toast.success("Opening email client...");
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="container py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">FOIA Request Generator</h1>
          <p className="text-muted-foreground">
            Generate customized Freedom of Information Act requests for federal, state, and local agencies
          </p>
        </div>

        <Tabs defaultValue="generator" className="w-full">
          <TabsList className="grid w-full max-w-2xl grid-cols-3">
            <TabsTrigger value="generator">Request Generator</TabsTrigger>
            <TabsTrigger value="attorneys">Legal Resources</TabsTrigger>
            <TabsTrigger value="emergency">Emergency Contacts</TabsTrigger>
          </TabsList>

          <TabsContent value="generator" className="mt-6">
            <div className="grid lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Request Information</CardTitle>
                  <CardDescription>Fill in the details for your FOIA request</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Location Type Selection */}
                  <div className="space-y-2">
                    <Label htmlFor="locationType">Agency Type</Label>
                    <Select value={locationType} onValueChange={setLocationType}>
                      <SelectTrigger id="locationType">
                        <SelectValue placeholder="Select agency type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="state">State Agency</SelectItem>
                        <SelectItem value="county">County Sheriff's Office</SelectItem>
                        <SelectItem value="city">City Police Department</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  {/* State Selection */}
                  {locationType === "state" && (
                    <div className="space-y-2">
                      <Label htmlFor="state">State</Label>
                      <Select value={selectedState} onValueChange={setSelectedState}>
                        <SelectTrigger id="state">
                          <SelectValue placeholder="Select state" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="AL">Alabama</SelectItem>
                          <SelectItem value="AK">Alaska</SelectItem>
                          <SelectItem value="AZ">Arizona</SelectItem>
                          {/* Add all 50 states */}
                        </SelectContent>
                      </Select>
                    </div>
                  )}

                  {/* City Input */}
                  {locationType === "city" && (
                    <div className="space-y-2">
                      <Label htmlFor="city">City Name</Label>
                      <Input
                        id="city"
                        placeholder="Enter city name (e.g., New York, NY)"
                        value={cityName}
                        onChange={(e) => setCityName(e.target.value)}
                      />
                    </div>
                  )}

                  {/* County Input */}
                  {locationType === "county" && (
                    <div className="space-y-2">
                      <Label htmlFor="county">County Name</Label>
                      <Input
                        id="county"
                        placeholder="Enter county name (e.g., Los Angeles County, CA)"
                        value={countyName}
                        onChange={(e) => setCountyName(e.target.value)}
                      />
                    </div>
                  )}

                  {/* Request Subject */}
                  <div className="space-y-2">
                    <Label htmlFor="subject">Request Subject *</Label>
                    <Input
                      id="subject"
                      placeholder="Brief description of your request"
                      value={requestSubject}
                      onChange={(e) => setRequestSubject(e.target.value)}
                    />
                  </div>

                  {/* Request Details */}
                  <div className="space-y-2">
                    <Label htmlFor="details">Request Details *</Label>
                    <Textarea
                      id="details"
                      placeholder="Detailed description of the records you're requesting..."
                      rows={6}
                      value={requestDetails}
                      onChange={(e) => setRequestDetails(e.target.value)}
                    />
                  </div>

                  {/* Requester Information */}
                  <div className="space-y-2">
                    <Label htmlFor="name">Your Name *</Label>
                    <Input
                      id="name"
                      placeholder="Full name"
                      value={requesterName}
                      onChange={(e) => setRequesterName(e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Your Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="email@example.com"
                      value={requesterEmail}
                      onChange={(e) => setRequesterEmail(e.target.value)}
                    />
                  </div>

                  <Button onClick={generateRequest} className="w-full">
                    <FileText className="h-4 w-4 mr-2" />
                    Generate Request
                  </Button>
                </CardContent>
              </Card>

              <div className="space-y-6">
                {/* Agency Information */}
                {selectedAgency && (
                  <Card>
                    <CardHeader>
                      <CardTitle>Agency Information</CardTitle>
                      <CardDescription>Your request will be sent to:</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-start gap-2">
                        <Shield className="h-5 w-5 text-primary mt-0.5" />
                        <div>
                          <p className="font-semibold">{selectedAgency.name}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <Mail className="h-5 w-5 text-muted-foreground mt-0.5" />
                        <div>
                          <p className="text-sm text-muted-foreground">Email</p>
                          <p className="font-medium">{selectedAgency.email}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <MapPin className="h-5 w-5 text-muted-foreground mt-0.5" />
                        <div>
                          <p className="text-sm text-muted-foreground">Address</p>
                          <p className="font-medium">{selectedAgency.address}</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-2">
                        <Phone className="h-5 w-5 text-muted-foreground mt-0.5" />
                        <div>
                          <p className="text-sm text-muted-foreground">Phone</p>
                          <p className="font-medium">{selectedAgency.phone}</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Generated Request Preview */}
                {generatedRequest && (
                  <Card>
                    <CardHeader>
                      <CardTitle>Generated Request</CardTitle>
                      <CardDescription>Review and send your FOIA request</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="bg-muted p-4 rounded-lg max-h-96 overflow-y-auto">
                        <pre className="text-sm whitespace-pre-wrap font-mono">
                          {generatedRequest}
                        </pre>
                      </div>
                      <div className="flex gap-2">
                        <Button onClick={sendEmail} className="flex-1">
                          <Mail className="h-4 w-4 mr-2" />
                          Send via Email
                        </Button>
                        <Button onClick={downloadRequest} variant="outline" className="flex-1">
                          <Download className="h-4 w-4 mr-2" />
                          Download
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="attorneys" className="mt-6">
            <div className="space-y-6">
              <Alert>
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Legal Resources</AlertTitle>
                <AlertDescription>
                  These organizations can provide legal assistance for civil rights cases. Contact them for guidance and representation.
                </AlertDescription>
              </Alert>

              <div className="grid md:grid-cols-2 gap-6">
                {civilRightsResources.map((resource, index) => (
                  <Card key={index}>
                    <CardHeader>
                      <CardTitle className="text-lg">{resource.name}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <p className="text-sm text-muted-foreground">{resource.description}</p>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <ExternalLink className="h-4 w-4 text-muted-foreground" />
                          <a 
                            href={resource.website} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-sm text-primary hover:underline"
                          >
                            {resource.website}
                          </a>
                        </div>
                        {resource.phone !== "N/A" && (
                          <div className="flex items-center gap-2">
                            <Phone className="h-4 w-4 text-muted-foreground" />
                            <span className="text-sm">{resource.phone}</span>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Attorney Shield Section */}
              <Card className="border-primary">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Attorney Shield</CardTitle>
                    <Badge>Endorsed</Badge>
                  </div>
                  <CardDescription>On-demand legal support subscription service</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm">
                    Attorney Shield provides 24/7 access to attorneys for legal advice and representation. 
                    Get immediate help when you need it most.
                  </p>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <ExternalLink className="h-4 w-4 text-muted-foreground" />
                      <a 
                        href="https://attorney-shield.com" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-sm text-primary hover:underline"
                      >
                        https://attorney-shield.com
                      </a>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Pricing: $14/month for comprehensive legal coverage
                    </p>
                  </div>
                  <Alert>
                    <AlertDescription>
                      <strong>Special Offer:</strong> Contact Attorney Shield and mention this referral for exclusive benefits. 
                      We're working on a special free plan and referral program for our users.
                    </AlertDescription>
                  </Alert>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="emergency" className="mt-6">
            <div className="space-y-6">
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Emergency Contacts</AlertTitle>
                <AlertDescription>
                  Use these contacts when you need immediate assistance or are in a situation with law enforcement.
                </AlertDescription>
              </Alert>

              <div className="grid md:grid-cols-2 gap-6">
                {emergencyContacts.map((contact, index) => (
                  <Card key={index} className={contact.type === "emergency" ? "border-destructive" : ""}>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg">{contact.name}</CardTitle>
                        <Badge variant={contact.type === "emergency" ? "destructive" : "default"}>
                          {contact.type}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <p className="text-sm text-muted-foreground">{contact.description}</p>
                      {contact.phone && (
                        <div className="flex items-center gap-2">
                          <Phone className="h-4 w-4 text-muted-foreground" />
                          <a href={`tel:${contact.phone}`} className="text-sm font-semibold">
                            {contact.phone}
                          </a>
                        </div>
                      )}
                      {contact.website && (
                        <div className="flex items-center gap-2">
                          <ExternalLink className="h-4 w-4 text-muted-foreground" />
                          <a 
                            href={contact.website} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="text-sm text-primary hover:underline"
                          >
                            Visit Website
                          </a>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default FOIARequest;