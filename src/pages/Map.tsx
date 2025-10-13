import { useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";
import { scanner_data } from "../data/scanner_data";
import { MapPin, Phone, Mail, ExternalLink, AlertTriangle, Shield, Users, FileText } from "lucide-react";

// Comprehensive state data with civil rights information
const stateData = {
  AL: {
    name: "Alabama",
    abbreviation: "AL",
    civilRightsLaws: [
      "Alabama Fair Housing Act",
      "Alabama Age Discrimination in Employment Act",
      "Alabama Equal Pay Act"
    ],
    organizations: [
      { name: "ACLU of Alabama", phone: "(334) 265-2754", website: "https://www.aclualabama.org" ,
    attorneys: [
      { name: "Hank Sherrod", firm: "Hank Sherrod Law Firm", specialties: ["Civil Rights", "First Amendment", "Police Misconduct"], location: "Florence, AL", phone: "(256) 764-0112" },
      { name: "ACLU of Alabama", firm: "ACLU of Alabama", specialties: ["First Amendment", "Civil Rights", "Constitutional Law"], location: "Montgomery, AL", phone: "(334) 265-2754" }
    ]
  },
      { name: "Alabama Disabilities Advocacy Program", phone: "(205) 348-4928", website: "https://adap.ua.edu" },
      { name: "Legal Services Alabama", phone: "(334) 832-4570", website: "https://legalservicesalabama.org" }
    ],
    recentCases: [
      "Voting rights challenges in Jefferson County",
      "Housing discrimination lawsuit in Birmingham",
      "Police accountability measures in Montgomery"
    ],
    hostilityLevel: "Hostile",
    description: "Alabama has a complex civil rights history. While federal protections apply, state-level protections are limited."
  },
  CA: {
    name: "California",
    abbreviation: "CA",
    civilRightsLaws: [
      "California Fair Employment and Housing Act (FEHA)",
      "California Unruh Civil Rights Act",
      "California Disabled Persons Act",
      "California Student Safety and Violence Prevention Act"
    ],
    organizations: [
      { name: "ACLU of Northern California", phone: "(415) 621-2493", website: "https://www.aclunc.org" ,
    attorneys: [
      { name: "Gloria Allred", firm: "Allred, Maroko & Goldberg", specialties: ["Civil Rights", "Employment Discrimination", "Sexual Harassment"], location: "Los Angeles, CA", phone: "(323) 302-4774" },
      { name: "ACLU of Southern California", firm: "ACLU SoCal", specialties: ["First Amendment", "Police Misconduct", "Immigrants Rights"], location: "Los Angeles, CA", phone: "(213) 977-9500" }
    ]
  },
      { name: "ACLU of Southern California", phone: "(213) 977-9500", website: "https://www.aclusocal.org" },
      { name: "Disability Rights California", phone: "(800) 776-5746", website: "https://www.disabilityrightsca.org" },
      { name: "California Rural Legal Assistance", phone: "(559) 441-8721", website: "https://crla.org" }
    ],
    recentCases: [
      "Tech industry discrimination lawsuits",
      "Housing affordability and discrimination cases",
      "Police reform initiatives statewide"
    ],
    hostilityLevel: "Protective",
    description: "California has some of the strongest civil rights protections in the nation, with comprehensive state laws."
  },
  TX: {
    name: "Texas",
    abbreviation: "TX",
    civilRightsLaws: [
      "Texas Commission on Human Rights Act",
      "Texas Fair Housing Act",
      "Texas Labor Code Anti-Discrimination Provisions"
    ],
    organizations: [
      { name: "ACLU of Texas", phone: "(713) 942-8146", website: "https://www.aclutx.org" ,
    attorneys: [
      { name: "ACLU of Texas", firm: "ACLU of Texas", specialties: ["Immigrants Rights", "Reproductive Freedom", "LGBTQ Rights"], location: "Houston, TX", phone: "(713) 942-8146" }
    ]
  },
      { name: "Texas Civil Rights Project", phone: "(512) 474-5073", website: "https://texascivilrightsproject.org" },
      { name: "Disability Rights Texas", phone: "(512) 454-4816", website: "https://disabilityrightstx.org" }
    ],
    recentCases: [
      "Voting rights litigation ongoing",
      "Immigration enforcement challenges",
      "LGBTQ+ rights in schools and employment"
    ],
    hostilityLevel: "Moderate",
    description: "Texas has mixed civil rights protections with ongoing legal challenges in various areas."
  },
  NY: {
    name: "New York",
    abbreviation: "NY",
    civilRightsLaws: [
      "New York State Human Rights Law",
      "New York City Human Rights Law",
      "New York State Civil Rights Law",
      "New York Fair Housing Law"
    ],
    organizations: [
      { name: "NYCLU", phone: "(212) 607-3300", website: "https://www.nyclu.org" ,
    attorneys: [
      { name: "Sherrilyn Ifill", firm: "Former NAACP Legal Defense Fund", specialties: ["Civil Rights", "Voting Rights", "Constitutional Law"], location: "New York, NY", phone: "(212) 965-2200" },
      { name: "ACLU of New York", firm: "ACLU of New York", specialties: ["Criminal Justice", "Reproductive Freedom", "LGBTQ Rights"], location: "New York, NY", phone: "(212) 607-3300" }
    ]
  },
      { name: "Legal Aid Society", phone: "(212) 577-3300", website: "https://legalaidnyc.org" },
      { name: "Disability Rights New York", phone: "(518) 432-7861", website: "https://drny.org" }
    ],
    recentCases: [
      "Police reform and accountability measures",
      "Housing discrimination in NYC",
      "Workplace discrimination cases"
    ],
    hostilityLevel: "Protective",
    description: "New York has comprehensive civil rights protections at both state and local levels."
  },
  FL: {
    name: "Florida",
    abbreviation: "FL",
    civilRightsLaws: [
      "Florida Civil Rights Act",
      "Florida Fair Housing Act",
      "Florida Educational Equity Act"
    ],
    organizations: [
      { name: "ACLU of Florida", phone: "(786) 363-2714", website: "https://www.aclufl.org" ,
    attorneys: [
      { name: "Ben Crump", firm: "Ben Crump Law", specialties: ["Police Misconduct", "Civil Rights", "Wrongful Death"], location: "Tallahassee, FL", phone: "(850) 222-2222" },
      { name: "ACLU of Florida", firm: "ACLU of Florida", specialties: ["Voting Rights", "Reproductive Freedom", "LGBTQ Rights"], location: "Miami, FL", phone: "(786) 363-2700" }
    ]
  },
      { name: "Florida Justice Institute", phone: "(305) 358-2081", website: "https://www.floridajusticeinstitute.org" },
      { name: "Disability Rights Florida", phone: "(850) 488-9071", website: "https://disabilityrightsflorida.org" }
    ],
    recentCases: [
      "Voting rights restoration efforts",
      "Education discrimination cases",
      "Criminal justice reform initiatives"
    ],
    hostilityLevel: "Moderate",
    description: "Florida has basic civil rights protections with ongoing advocacy for stronger measures."
  }
  // Add more states as needed
};

// Violation reporting data
const violationTypes = [
  "Police Misconduct",
  "Housing Discrimination", 
  "Employment Discrimination",
  "Voting Rights Violation",
  "Education Discrimination",
  "Public Accommodation Discrimination",
  "Hate Crime",
  "Other Civil Rights Violation"
];

const Map = () => {
  const [selectedState, setSelectedState] = useState<string>("CA");
  const [searchQuery, setSearchQuery] = useState("");
  const [violationReports, setViolationReports] = useState<any[]>([]);
  const [newReport, setNewReport] = useState({
    type: "",
    location: "",
    description: "",
    date: "",
    contact: ""
  });

  const currentStateData = stateData[selectedState as keyof typeof stateData];

  const handleReportSubmission = () => {
    if (!newReport.type || !newReport.location || !newReport.description) {
      toast.error("Please fill in all required fields");
      return;
    }

    const report = {
      id: Date.now().toString(),
      ...newReport,
      state: selectedState,
      submittedAt: new Date().toISOString()
    };

    setViolationReports([report, ...violationReports]);
    setNewReport({ type: "", location: "", description: "", date: "", contact: "" });
    toast.success("Violation report submitted successfully");
  };

  const getHostilityColor = (level: string) => {
    switch (level) {
      case "Protective": return "bg-green-500";
      case "Moderate": return "bg-yellow-500";
      case "Hostile": return "bg-red-500";
      default: return "bg-gray-500";
    }
  };

  // SVG Map Component
  const USMap = () => (
    <svg viewBox="0 0 1000 600" className="w-full h-full">
      {/* Simplified US Map - Key states */}
      <g>
        {/* California */}
        <path
          d="M50 200 L50 400 L150 420 L170 380 L160 200 Z"
          fill={selectedState === "CA" ? "#3b82f6" : "#e5e7eb"}
          stroke="#374151"
          strokeWidth="1"
          className="cursor-pointer hover:fill-blue-300 transition-colors"
          onClick={() => setSelectedState("CA")}
        />
        <text x="100" y="310" textAnchor="middle" className="text-xs font-semibold fill-current">CA</text>

        {/* Texas */}
        <path
          d="M300 300 L300 450 L450 450 L450 350 L400 300 Z"
          fill={selectedState === "TX" ? "#3b82f6" : "#e5e7eb"}
          stroke="#374151"
          strokeWidth="1"
          className="cursor-pointer hover:fill-blue-300 transition-colors"
          onClick={() => setSelectedState("TX")}
        />
        <text x="375" y="385" textAnchor="middle" className="text-xs font-semibold fill-current">TX</text>

        {/* Florida */}
        <path
          d="M600 400 L600 480 L750 470 L760 450 L700 400 Z"
          fill={selectedState === "FL" ? "#3b82f6" : "#e5e7eb"}
          stroke="#374151"
          strokeWidth="1"
          className="cursor-pointer hover:fill-blue-300 transition-colors"
          onClick={() => setSelectedState("FL")}
        />
        <text x="680" y="445" textAnchor="middle" className="text-xs font-semibold fill-current">FL</text>

        {/* New York */}
        <path
          d="M700 150 L700 200 L780 200 L780 150 Z"
          fill={selectedState === "NY" ? "#3b82f6" : "#e5e7eb"}
          stroke="#374151"
          strokeWidth="1"
          className="cursor-pointer hover:fill-blue-300 transition-colors"
          onClick={() => setSelectedState("NY")}
        />
        <text x="740" y="180" textAnchor="middle" className="text-xs font-semibold fill-current">NY</text>

        {/* Alabama */}
        <path
          d="M550 300 L550 380 L600 380 L600 300 Z"
          fill={selectedState === "AL" ? "#3b82f6" : "#e5e7eb"}
          stroke="#374151"
          strokeWidth="1"
          className="cursor-pointer hover:fill-blue-300 transition-colors"
          onClick={() => setSelectedState("AL")}
        />
        <text x="575" y="345" textAnchor="middle" className="text-xs font-semibold fill-current">AL</text>
      </g>
    </svg>
  );

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="container py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Interactive Civil Rights Map</h1>
          <p className="text-muted-foreground">
            Explore civil rights information, report violations, and monitor police activity across the United States
          </p>
        </div>

        <Tabs defaultValue="map" className="w-full">
          <TabsList className="grid w-full max-w-2xl grid-cols-3">
            <TabsTrigger value="map">Interactive Map</TabsTrigger>
            <TabsTrigger value="report">Report Violation</TabsTrigger>
            <TabsTrigger value="monitor">Police Monitor</TabsTrigger>
          </TabsList>

          <TabsContent value="map" className="mt-6">
            <div className="grid lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle>United States Civil Rights Map</CardTitle>
                    <CardDescription>
                      Click on a state to view detailed civil rights information
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="aspect-video bg-gradient-to-br from-primary/5 to-accent/5 rounded-lg p-4">
                      <USMap />
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {Object.keys(stateData).map((state) => (
                        <Button
                          key={state}
                          variant={selectedState === state ? "default" : "outline"}
                          size="sm"
                          onClick={() => setSelectedState(state)}
                        >
                          {state}
                        </Button>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-6">
                {currentStateData && (
                  <>
                    <Card>
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <CardTitle>{currentStateData.name}</CardTitle>
                          <Badge className={getHostilityColor(currentStateData.hostilityLevel)}>
                            {currentStateData.hostilityLevel}
                          </Badge>
                        </div>
                        <CardDescription>{currentStateData.description}</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div>
                          <h4 className="font-semibold mb-2 flex items-center gap-2">
                            <Shield className="h-4 w-4" />
                            Civil Rights Laws
                          </h4>
                          <ul className="text-sm space-y-1">
                            {currentStateData.civilRightsLaws.map((law, index) => (
                              <li key={index} className="text-muted-foreground">• {law}</li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h4 className="font-semibold mb-2 flex items-center gap-2">
                            <Users className="h-4 w-4" />
                            Organizations
                          </h4>
                          <div className="space-y-2">
                            {currentStateData.organizations.map((org, index) => (
                              <div key={index} className="text-sm border rounded p-2">
                                <div className="font-medium">{org.name}</div>
                                <div className="flex items-center gap-2 text-muted-foreground">
                                  <Phone className="h-3 w-3" />
                                  <span>{org.phone}</span>
                                </div>
                                <div className="flex items-center gap-2 text-muted-foreground">
                                  <ExternalLink className="h-3 w-3" />
                                  <a href={org.website} target="_blank" rel="noopener noreferrer" className="hover:underline">
                                    Website
                                  </a>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h4 className="font-semibold mb-2 flex items-center gap-2">
                            <FileText className="h-4 w-4" />
                            Recent Cases
                          </h4>
                          <ul className="text-sm space-y-1">
                            {currentStateData.recentCases.map((case_, index) => (
                              <li key={index} className="text-muted-foreground">• {case_}</li>
                            ))}
                          </ul>
                        </div>
                      </CardContent>
                    </Card>
                  </>
                )}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="report" className="mt-6">
            <div className="grid lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5" />
                    Report Civil Rights Violation
                  </CardTitle>
                  <CardDescription>
                    Submit a report of civil rights violations for documentation and potential action
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <label className="text-sm font-medium">Violation Type *</label>
                    <select 
                      className="w-full mt-1 p-2 border rounded-md"
                      value={newReport.type}
                      onChange={(e) => setNewReport({...newReport, type: e.target.value})}
                    >
                      <option value="">Select violation type</option>
                      {violationTypes.map((type) => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-sm font-medium">Location *</label>
                    <Input
                      placeholder="City, State or specific address"
                      value={newReport.location}
                      onChange={(e) => setNewReport({...newReport, location: e.target.value})}
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium">Date of Incident</label>
                    <Input
                      type="date"
                      value={newReport.date}
                      onChange={(e) => setNewReport({...newReport, date: e.target.value})}
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium">Description *</label>
                    <textarea
                      className="w-full mt-1 p-2 border rounded-md h-32"
                      placeholder="Detailed description of the violation..."
                      value={newReport.description}
                      onChange={(e) => setNewReport({...newReport, description: e.target.value})}
                    />
                  </div>

                  <div>
                    <label className="text-sm font-medium">Contact Information (Optional)</label>
                    <Input
                      placeholder="Email or phone for follow-up"
                      value={newReport.contact}
                      onChange={(e) => setNewReport({...newReport, contact: e.target.value})}
                    />
                  </div>

                  <Button onClick={handleReportSubmission} className="w-full">
                    Submit Report
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Recent Reports</CardTitle>
                  <CardDescription>
                    Recently submitted violation reports
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {violationReports.length === 0 ? (
                    <p className="text-muted-foreground text-center py-8">
                      No reports submitted yet
                    </p>
                  ) : (
                    <div className="space-y-4">
                      {violationReports.slice(0, 5).map((report) => (
                        <div key={report.id} className="border rounded p-3">
                          <div className="flex items-center justify-between mb-2">
                            <Badge variant="outline">{report.type}</Badge>
                            <span className="text-xs text-muted-foreground">
                              {new Date(report.submittedAt).toLocaleDateString()}
                            </span>
                          </div>
                          <div className="text-sm">
                            <div className="font-medium">{report.location}</div>
                            <div className="text-muted-foreground line-clamp-2">
                              {report.description}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="monitor" className="mt-6">
            <div className="grid lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="h-5 w-5" />
                    Police Activity Monitor
                  </CardTitle>
                  <CardDescription>
                    Real-time monitoring of police activity and incidents
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <Input
                        placeholder="Search by location..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                      <Button>Search</Button>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="border rounded p-3">
                        <div className="flex items-center justify-between mb-2">
                          <Badge className="bg-red-500">Active Incident</Badge>
                          <span className="text-xs text-muted-foreground">2 min ago</span>
                        </div>
                        <div className="text-sm">
                          <div className="font-medium">Traffic Stop - Downtown LA</div>
                          <div className="text-muted-foreground">
                            Multiple units responding to traffic incident
                          </div>
                        </div>
                      </div>

                      <div className="border rounded p-3">
                        <div className="flex items-center justify-between mb-2">
                          <Badge className="bg-yellow-500">Investigation</Badge>
                          <span className="text-xs text-muted-foreground">15 min ago</span>
                        </div>
                        <div className="text-sm">
                          <div className="font-medium">Complaint Filed - Oakland PD</div>
                          <div className="text-muted-foreground">
                            Excessive force complaint under investigation
                          </div>
                        </div>
                      </div>

                      <div className="border rounded p-3">
                        <div className="flex items-center justify-between mb-2">
                          <Badge className="bg-green-500">Resolved</Badge>
                          <span className="text-xs text-muted-foreground">1 hour ago</span>
                        </div>
                        <div className="text-sm">
                          <div className="font-medium">Community Meeting - San Francisco</div>
                          <div className="text-muted-foreground">
                            Police accountability meeting concluded
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Scanner Feeds</CardTitle>
                  <CardDescription>
                    Live police scanner audio feeds
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="border rounded p-3">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">LAPD Central Division</span>
                        <Badge className="bg-green-500">Live</Badge>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button size="sm">▶ Listen</Button>
                        <span className="text-sm text-muted-foreground">154 listeners</span>
                      </div>
                    </div>

                    <div className="border rounded p-3">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">NYPD Manhattan South</span>
                        <Badge className="bg-green-500">Live</Badge>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button size="sm">▶ Listen</Button>
                        <span className="text-sm text-muted-foreground">89 listeners</span>
                      </div>
                    </div>

                    <div className="border rounded p-3">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-medium">Chicago PD District 1</span>
                        <Badge className="bg-green-500">Live</Badge>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button size="sm">▶ Listen</Button>
                        <span className="text-sm text-muted-foreground">67 listeners</span>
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

export default Map;