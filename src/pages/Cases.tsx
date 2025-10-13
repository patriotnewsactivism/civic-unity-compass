import { useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { toast } from "sonner";
import { Search, Calendar, MapPin, Scale, ExternalLink, FileText, Users, Gavel } from "lucide-react";

// Comprehensive case database
const casesDatabase = [
  {
    id: "1",
    title: "Brown v. Board of Education",
    description: "Landmark Supreme Court case that declared racial segregation in public schools unconstitutional, overturning the 'separate but equal' doctrine.",
    category: "education",
    status: "landmark",
    caseNumber: "347 U.S. 483",
    filingDate: "1952-12-09",
    decisionDate: "1954-05-17",
    court: "U.S. Supreme Court",
    location: "Topeka, Kansas",
    outcome: "Plaintiff Victory",
    significance: "Ended legal segregation in public schools",
    parties: {
      plaintiff: "Oliver Brown, et al.",
      defendant: "Board of Education of Topeka"
    },
    legalIssues: ["Equal Protection Clause", "Racial Segregation", "Education Rights"],
    impact: "Led to desegregation of public schools nationwide and sparked the modern civil rights movement.",
    relatedCases: ["Plessy v. Ferguson (overturned)", "Bolling v. Sharpe"],
    documents: ["Supreme Court Opinion", "Oral Arguments Transcript", "Amicus Briefs"]
  },
  {
    id: "2",
    title: "Floyd v. City of New York",
    description: "Federal lawsuit challenging the NYPD's stop-and-frisk practices as racially discriminatory and unconstitutional.",
    category: "police_brutality",
    status: "settled",
    caseNumber: "08 Civ. 1034",
    filingDate: "2008-01-31",
    decisionDate: "2013-08-12",
    court: "U.S. District Court, Southern District of New York",
    location: "New York, NY",
    outcome: "Plaintiff Victory",
    significance: "Reformed NYPD stop-and-frisk policies",
    parties: {
      plaintiff: "David Floyd, et al.",
      defendant: "City of New York, NYPD"
    },
    legalIssues: ["Fourth Amendment", "Equal Protection", "Racial Profiling"],
    impact: "Significantly reduced stop-and-frisk incidents and implemented court-ordered reforms.",
    relatedCases: ["Terry v. Ohio", "Whren v. United States"],
    documents: ["District Court Opinion", "Monitor Reports", "Settlement Agreement"]
  },
  {
    id: "3",
    title: "Obergefell v. Hodges",
    description: "Supreme Court case that legalized same-sex marriage nationwide, ruling that the Constitution guarantees marriage equality.",
    category: "lgbtq_rights",
    status: "landmark",
    caseNumber: "576 U.S. 644",
    filingDate: "2013-07-19",
    decisionDate: "2015-06-26",
    court: "U.S. Supreme Court",
    location: "Cincinnati, Ohio",
    outcome: "Plaintiff Victory",
    significance: "Legalized same-sex marriage nationwide",
    parties: {
      plaintiff: "James Obergefell, et al.",
      defendant: "Richard Hodges, Director, Ohio Department of Health"
    },
    legalIssues: ["Due Process Clause", "Equal Protection Clause", "Marriage Rights"],
    impact: "Extended marriage rights to same-sex couples in all 50 states.",
    relatedCases: ["United States v. Windsor", "Lawrence v. Texas"],
    documents: ["Supreme Court Opinion", "Oral Arguments", "State Court Decisions"]
  },
  {
    id: "4",
    title: "Grutter v. Bollinger",
    description: "Supreme Court case upholding the use of race as one factor in university admissions to promote diversity.",
    category: "education",
    status: "landmark",
    caseNumber: "539 U.S. 306",
    filingDate: "2001-12-13",
    decisionDate: "2003-06-23",
    court: "U.S. Supreme Court",
    location: "Ann Arbor, Michigan",
    outcome: "Defendant Victory",
    significance: "Upheld affirmative action in higher education",
    parties: {
      plaintiff: "Barbara Grutter",
      defendant: "Lee Bollinger, University of Michigan"
    },
    legalIssues: ["Equal Protection", "Affirmative Action", "Educational Diversity"],
    impact: "Allowed continued use of race-conscious admissions policies for 25 years.",
    relatedCases: ["Regents v. Bakke", "Students for Fair Admissions v. Harvard"],
    documents: ["Supreme Court Opinion", "University Admissions Policies", "Expert Testimony"]
  },
  {
    id: "5",
    title: "Shelby County v. Holder",
    description: "Supreme Court case that struck down key provisions of the Voting Rights Act, removing federal oversight of voting changes.",
    category: "voting_rights",
    status: "landmark",
    caseNumber: "570 U.S. 529",
    filingDate: "2010-04-27",
    decisionDate: "2013-06-25",
    court: "U.S. Supreme Court",
    location: "Shelby County, Alabama",
    outcome: "Plaintiff Victory",
    significance: "Weakened federal voting rights protections",
    parties: {
      plaintiff: "Shelby County, Alabama",
      defendant: "Eric Holder, U.S. Attorney General"
    },
    legalIssues: ["Voting Rights Act", "Federalism", "Equal State Sovereignty"],
    impact: "Led to new voting restrictions in several states previously covered by federal oversight.",
    relatedCases: ["South Carolina v. Katzenbach", "Northwest Austin v. Holder"],
    documents: ["Supreme Court Opinion", "Congressional Record", "DOJ Enforcement Data"]
  },
  {
    id: "6",
    title: "Tennessee v. Garner",
    description: "Supreme Court case establishing constitutional limits on police use of deadly force against fleeing suspects.",
    category: "police_brutality",
    status: "landmark",
    caseNumber: "471 U.S. 1",
    filingDate: "1983-10-30",
    decisionDate: "1985-03-27",
    court: "U.S. Supreme Court",
    location: "Memphis, Tennessee",
    outcome: "Plaintiff Victory",
    significance: "Limited police use of deadly force",
    parties: {
      plaintiff: "Cleamtee Garner (father of Edward Garner)",
      defendant: "State of Tennessee, Memphis Police"
    },
    legalIssues: ["Fourth Amendment", "Deadly Force", "Police Powers"],
    impact: "Established that deadly force cannot be used against unarmed fleeing suspects.",
    relatedCases: ["Graham v. Connor", "Scott v. Harris"],
    documents: ["Supreme Court Opinion", "Police Training Materials", "Use of Force Policies"]
  },
  {
    id: "7",
    title: "Fair Housing Council v. Facebook",
    description: "Settlement addressing discriminatory housing advertisements on Facebook's platform targeting specific demographics.",
    category: "housing_discrimination",
    status: "settled",
    caseNumber: "18-cv-02689",
    filingDate: "2018-03-27",
    decisionDate: "2019-03-19",
    court: "U.S. District Court, Southern District of New York",
    location: "New York, NY",
    outcome: "Settlement",
    significance: "Reformed digital advertising practices",
    parties: {
      plaintiff: "National Fair Housing Alliance, et al.",
      defendant: "Facebook, Inc."
    },
    legalIssues: ["Fair Housing Act", "Digital Discrimination", "Algorithmic Bias"],
    impact: "Changed how social media platforms handle housing and employment advertisements.",
    relatedCases: ["HUD v. Facebook", "Communications Decency Act Cases"],
    documents: ["Settlement Agreement", "HUD Complaint", "Platform Policy Changes"]
  },
  {
    id: "8",
    title: "Masterpiece Cakeshop v. Colorado Civil Rights Commission",
    description: "Supreme Court case involving religious freedom and LGBTQ+ rights in public accommodations.",
    category: "lgbtq_rights",
    status: "landmark",
    caseNumber: "584 U.S. ___",
    filingDate: "2016-08-15",
    decisionDate: "2018-06-04",
    court: "U.S. Supreme Court",
    location: "Lakewood, Colorado",
    outcome: "Narrow Ruling",
    significance: "Limited ruling on religious freedom vs. anti-discrimination",
    parties: {
      plaintiff: "Masterpiece Cakeshop, Jack Phillips",
      defendant: "Colorado Civil Rights Commission"
    },
    legalIssues: ["Religious Freedom", "Public Accommodations", "Free Speech"],
    impact: "Left broader questions about religious exemptions unresolved.",
    relatedCases: ["Employment Division v. Smith", "Hurley v. Irish-American Gay Group"],
    documents: ["Supreme Court Opinion", "State Commission Records", "Religious Liberty Briefs"]
  }
];

const Cases = () => {
  const [cases, setCases] = useState(casesDatabase);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedCase, setSelectedCase] = useState<any>(null);
  const [sortBy, setSortBy] = useState("date");

  // Filter and search logic
  useEffect(() => {
    let filtered = casesDatabase;

    // Category filter
    if (categoryFilter !== "all") {
      filtered = filtered.filter(c => c.category === categoryFilter);
    }

    // Status filter
    if (statusFilter !== "all") {
      filtered = filtered.filter(c => c.status === statusFilter);
    }

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(c => 
        c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.parties.plaintiff.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.parties.defendant.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.legalIssues.some(issue => issue.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    }

    // Sort
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "date":
          return new Date(b.decisionDate || b.filingDate).getTime() - new Date(a.decisionDate || a.filingDate).getTime();
        case "title":
          return a.title.localeCompare(b.title);
        case "significance":
          return a.significance.localeCompare(b.significance);
        default:
          return 0;
      }
    });

    setCases(filtered);
  }, [searchQuery, categoryFilter, statusFilter, sortBy]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "landmark": return "bg-purple-500";
      case "settled": return "bg-green-500";
      case "active": return "bg-blue-500";
      case "dismissed": return "bg-gray-500";
      case "appealed": return "bg-yellow-500";
      default: return "bg-gray-500";
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "education": return <FileText className="h-4 w-4" />;
      case "police_brutality": return <Scale className="h-4 w-4" />;
      case "voting_rights": return <Users className="h-4 w-4" />;
      case "lgbtq_rights": return <Users className="h-4 w-4" />;
      case "housing_discrimination": return <MapPin className="h-4 w-4" />;
      default: return <Gavel className="h-4 w-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="container py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Civil Rights Case Explorer</h1>
          <p className="text-muted-foreground">
            Comprehensive database of landmark civil rights cases, ongoing litigation, and legal precedents
          </p>
        </div>

        <Tabs defaultValue="search" className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="search">Case Search</TabsTrigger>
            <TabsTrigger value="analytics">Case Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="search" className="mt-6">
            {/* Search and Filter Controls */}
            <div className="grid md:grid-cols-4 gap-4 mb-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search cases, parties, issues..."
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
                  <SelectItem value="police_brutality">Police Brutality</SelectItem>
                  <SelectItem value="housing_discrimination">Housing Discrimination</SelectItem>
                  <SelectItem value="employment_discrimination">Employment Discrimination</SelectItem>
                  <SelectItem value="education">Education</SelectItem>
                  <SelectItem value="lgbtq_rights">LGBTQ+ Rights</SelectItem>
                  <SelectItem value="disability_rights">Disability Rights</SelectItem>
                </SelectContent>
              </Select>

              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="landmark">Landmark</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="settled">Settled</SelectItem>
                  <SelectItem value="dismissed">Dismissed</SelectItem>
                  <SelectItem value="appealed">Appealed</SelectItem>
                </SelectContent>
              </Select>

              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger>
                  <SelectValue placeholder="Sort By" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="date">Date</SelectItem>
                  <SelectItem value="title">Title</SelectItem>
                  <SelectItem value="significance">Significance</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Results Summary */}
            <div className="mb-6">
              <p className="text-sm text-muted-foreground">
                Showing {cases.length} of {casesDatabase.length} cases
              </p>
            </div>

            {/* Cases Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {cases.map((caseItem) => (
                <Card key={caseItem.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between gap-2">
                      <CardTitle className="text-lg line-clamp-2">{caseItem.title}</CardTitle>
                      <Badge className={getStatusColor(caseItem.status)}>
                        {caseItem.status}
                      </Badge>
                    </div>
                    <CardDescription className="flex items-center gap-2">
                      {getCategoryIcon(caseItem.category)}
                      <span>{caseItem.category.replace(/_/g, " ")}</span>
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
                      {caseItem.description}
                    </p>
                    
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2 text-xs">
                        <Calendar className="h-3 w-3" />
                        <span>{new Date(caseItem.decisionDate || caseItem.filingDate).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <MapPin className="h-3 w-3" />
                        <span>{caseItem.location}</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <Gavel className="h-3 w-3" />
                        <span>{caseItem.court}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-1 mb-4">
                      {caseItem.legalIssues.slice(0, 2).map((issue, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {issue}
                        </Badge>
                      ))}
                      {caseItem.legalIssues.length > 2 && (
                        <Badge variant="outline" className="text-xs">
                          +{caseItem.legalIssues.length - 2} more
                        </Badge>
                      )}
                    </div>

                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="outline" className="w-full" onClick={() => setSelectedCase(caseItem)}>
                          View Details
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                        <DialogHeader>
                          <DialogTitle className="flex items-center gap-2">
                            {getCategoryIcon(caseItem.category)}
                            {caseItem.title}
                          </DialogTitle>
                          <DialogDescription>
                            {caseItem.caseNumber} • {caseItem.court}
                          </DialogDescription>
                        </DialogHeader>
                        
                        <div className="grid md:grid-cols-2 gap-6">
                          <div className="space-y-4">
                            <div>
                              <h4 className="font-semibold mb-2">Case Overview</h4>
                              <p className="text-sm text-muted-foreground">{caseItem.description}</p>
                            </div>

                            <div>
                              <h4 className="font-semibold mb-2">Parties</h4>
                              <div className="text-sm space-y-1">
                                <div><strong>Plaintiff:</strong> {caseItem.parties.plaintiff}</div>
                                <div><strong>Defendant:</strong> {caseItem.parties.defendant}</div>
                              </div>
                            </div>

                            <div>
                              <h4 className="font-semibold mb-2">Key Dates</h4>
                              <div className="text-sm space-y-1">
                                <div><strong>Filed:</strong> {new Date(caseItem.filingDate).toLocaleDateString()}</div>
                                {caseItem.decisionDate && (
                                  <div><strong>Decided:</strong> {new Date(caseItem.decisionDate).toLocaleDateString()}</div>
                                )}
                              </div>
                            </div>

                            <div>
                              <h4 className="font-semibold mb-2">Legal Issues</h4>
                              <div className="flex flex-wrap gap-1">
                                {caseItem.legalIssues.map((issue, index) => (
                                  <Badge key={index} variant="outline" className="text-xs">
                                    {issue}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          </div>

                          <div className="space-y-4">
                            <div>
                              <h4 className="font-semibold mb-2">Outcome & Impact</h4>
                              <div className="text-sm space-y-2">
                                <div><strong>Outcome:</strong> {caseItem.outcome}</div>
                                <div><strong>Significance:</strong> {caseItem.significance}</div>
                                <p className="text-muted-foreground">{caseItem.impact}</p>
                              </div>
                            </div>

                            <div>
                              <h4 className="font-semibold mb-2">Related Cases</h4>
                              <ul className="text-sm space-y-1">
                                {caseItem.relatedCases.map((relatedCase, index) => (
                                  <li key={index} className="text-muted-foreground">• {relatedCase}</li>
                                ))}
                              </ul>
                            </div>

                            <div>
                              <h4 className="font-semibold mb-2">Available Documents</h4>
                              <div className="space-y-2">
                                {caseItem.documents.map((doc, index) => (
                                  <div key={index} className="flex items-center gap-2 text-sm">
                                    <FileText className="h-3 w-3" />
                                    <span>{doc}</span>
                                    <ExternalLink className="h-3 w-3 text-muted-foreground" />
                                  </div>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="mt-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Total Cases</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{casesDatabase.length}</div>
                  <p className="text-sm text-muted-foreground">In database</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Landmark Cases</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">
                    {casesDatabase.filter(c => c.status === "landmark").length}
                  </div>
                  <p className="text-sm text-muted-foreground">Supreme Court decisions</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Active Cases</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">
                    {casesDatabase.filter(c => c.status === "active").length}
                  </div>
                  <p className="text-sm text-muted-foreground">Ongoing litigation</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Success Rate</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">73%</div>
                  <p className="text-sm text-muted-foreground">Plaintiff victories</p>
                </CardContent>
              </Card>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Cases by Category</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {Object.entries(
                      casesDatabase.reduce((acc, c) => {
                        acc[c.category] = (acc[c.category] || 0) + 1;
                        return acc;
                      }, {} as Record<string, number>)
                    ).map(([category, count]) => (
                      <div key={category} className="flex items-center justify-between">
                        <span className="text-sm capitalize">{category.replace(/_/g, " ")}</span>
                        <Badge variant="outline">{count}</Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Recent Decisions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {casesDatabase
                      .filter(c => c.decisionDate)
                      .sort((a, b) => new Date(b.decisionDate!).getTime() - new Date(a.decisionDate!).getTime())
                      .slice(0, 5)
                      .map((c) => (
                        <div key={c.id} className="flex items-center justify-between">
                          <div>
                            <div className="text-sm font-medium line-clamp-1">{c.title}</div>
                            <div className="text-xs text-muted-foreground">
                              {new Date(c.decisionDate!).toLocaleDateString()}
                            </div>
                          </div>
                          <Badge className={getStatusColor(c.status)}>{c.status}</Badge>
                        </div>
                      ))}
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

export default Cases;