import { useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { toast } from "sonner";
import { 
  Briefcase, Users, Shield, Megaphone, Camera, FileText, Download, 
  ExternalLink, Phone, Mail, AlertTriangle, Lock, Wifi, BookOpen,
  DollarSign, Gavel, Eye, CheckCircle, Clock, MapPin
} from "lucide-react";

// Comprehensive toolkit data
const activistToolkit = {
  sections: [
    {
      id: "know_your_rights",
      title: "Know Your Rights",
      icon: <Shield className="h-5 w-5" />,
      description: "Essential constitutional protections and civil rights knowledge",
      content: {
        overview: "Understanding your constitutional rights is the foundation of effective activism and self-protection.",
        keyRights: [
          {
            title: "First Amendment Rights",
            description: "Freedom of speech, assembly, petition, religion, and press",
            details: [
              "Right to peaceful protest and demonstration",
              "Freedom to express political opinions",
              "Right to petition government for redress of grievances",
              "Protection from government censorship",
              "Right to practice religion freely"
            ]
          },
          {
            title: "Fourth Amendment Rights",
            description: "Protection against unreasonable searches and seizures",
            details: [
              "Right to refuse consent to searches",
              "Protection of personal property and privacy",
              "Requirement for warrants in most searches",
              "Right to remain silent during police encounters",
              "Protection of digital privacy and communications"
            ]
          },
          {
            title: "Fifth Amendment Rights",
            description: "Due process and protection against self-incrimination",
            details: [
              "Right to remain silent",
              "Right to an attorney",
              "Protection against double jeopardy",
              "Right to due process of law",
              "Protection against compelled self-incrimination"
            ]
          }
        ],
        resources: [
          { name: "ACLU Know Your Rights", url: "https://www.aclu.org/know-your-rights" },
          { name: "EFF Digital Rights", url: "https://www.eff.org/issues/know-your-rights" },
          { name: "NAACP Legal Defense Fund", url: "https://www.naacpldf.org" }
        ]
      }
    },
    {
      id: "protest_planning",
      title: "Protest Planning & Safety",
      icon: <Megaphone className="h-5 w-5" />,
      description: "Comprehensive guide to organizing safe and effective protests",
      content: {
        overview: "Proper planning ensures your protest is safe, legal, and impactful while protecting participants.",
        phases: [
          {
            title: "Before the Protest",
            checklist: [
              "Research local permit requirements and obtain necessary permits",
              "Coordinate with local law enforcement if required",
              "Establish clear goals and messaging",
              "Plan routes and identify safe assembly points",
              "Recruit and train volunteer marshals",
              "Prepare emergency contact lists",
              "Arrange for legal observers",
              "Set up communication systems",
              "Prepare first aid stations",
              "Create media outreach plan"
            ]
          },
          {
            title: "During the Protest",
            checklist: [
              "Stay peaceful and follow planned routes",
              "Keep groups together and follow marshal instructions",
              "Document any police interactions",
              "Maintain communication with legal observers",
              "Avoid confrontations with counter-protesters",
              "Stay hydrated and take care of participants",
              "Monitor for signs of escalation",
              "Be prepared to de-escalate tensions",
              "Follow emergency evacuation plans if needed",
              "Respect private property and local laws"
            ]
          },
          {
            title: "After the Protest",
            checklist: [
              "Debrief with organizers and participants",
              "Document any incidents or arrests",
              "Provide support for arrested participants",
              "Follow up with media contacts",
              "Analyze effectiveness and lessons learned",
              "Thank volunteers and participants",
              "Plan follow-up actions",
              "Address any legal issues",
              "Maintain momentum with next steps",
              "Archive documentation for future reference"
            ]
          }
        ],
        safetyTips: [
          "Always protest peacefully and within the law",
          "Bring water, snacks, and weather-appropriate clothing",
          "Carry emergency contact information",
          "Stay with your group and follow marshal instructions",
          "Know your rights when interacting with police",
          "Document everything with photos and videos",
          "Have a legal observer present",
          "Plan escape routes in case of emergency"
        ]
      }
    },
    {
      id: "digital_security",
      title: "Digital Security",
      icon: <Lock className="h-5 w-5" />,
      description: "Protect your digital communications and data from surveillance",
      content: {
        overview: "Digital security is crucial for protecting activists, sources, and sensitive information from surveillance and harassment.",
        phoneProtection: [
          "Use strong passcodes (6+ digits) and biometric locks",
          "Enable automatic lock after short timeout",
          "Turn off lock screen notifications for sensitive apps",
          "Use encrypted messaging apps like Signal",
          "Disable location services for non-essential apps",
          "Use airplane mode during sensitive activities",
          "Consider using a burner phone for high-risk activities",
          "Regularly update your operating system and apps"
        ],
        communicationSecurity: [
          "Use Signal for encrypted messaging and calls",
          "Use ProtonMail or Tutanota for encrypted email",
          "Use Tor browser for anonymous web browsing",
          "Use VPN services for additional privacy protection",
          "Avoid using real names in sensitive communications",
          "Use code words for sensitive topics",
          "Meet in person for highly sensitive discussions",
          "Regularly delete sensitive messages and files"
        ],
        socialMediaSafety: [
          "Review and tighten privacy settings on all platforms",
          "Use pseudonyms for activist-related accounts",
          "Be cautious about posting location information",
          "Avoid posting photos that reveal identifying information",
          "Be aware of facial recognition in photos",
          "Use two-factor authentication on all accounts",
          "Regularly audit your followers and connections",
          "Consider using separate devices for activism"
        ],
        tools: [
          { name: "Signal", description: "Encrypted messaging", url: "https://signal.org" },
          { name: "Tor Browser", description: "Anonymous browsing", url: "https://www.torproject.org" },
          { name: "ProtonMail", description: "Encrypted email", url: "https://protonmail.com" },
          { name: "ExpressVPN", description: "VPN service", url: "https://www.expressvpn.com" }
        ]
      }
    },
    {
      id: "community_organizing",
      title: "Community Organizing",
      icon: <Users className="h-5 w-5" />,
      description: "Build coalitions and mobilize communities for lasting change",
      content: {
        overview: "Effective community organizing builds power through relationships, shared values, and collective action.",
        strategies: [
          {
            title: "Coalition Building",
            tactics: [
              "Identify potential allies and partners",
              "Find common ground and shared interests",
              "Build trust through small collaborative projects",
              "Respect different perspectives and approaches",
              "Create formal partnership agreements",
              "Establish clear roles and responsibilities",
              "Maintain regular communication",
              "Celebrate shared victories"
            ]
          },
          {
            title: "Grassroots Mobilization",
            tactics: [
              "Conduct door-to-door canvassing",
              "Host community meetings and forums",
              "Use social media for outreach",
              "Partner with local organizations",
              "Attend existing community events",
              "Create petition drives",
              "Organize phone banking campaigns",
              "Use storytelling to connect with people"
            ]
          },
          {
            title: "Leadership Development",
            tactics: [
              "Identify emerging leaders in the community",
              "Provide training and skill-building opportunities",
              "Create mentorship programs",
              "Delegate meaningful responsibilities",
              "Support diverse leadership",
              "Provide ongoing coaching and support",
              "Create succession planning",
              "Recognize and celebrate contributions"
            ]
          }
        ],
        tools: [
          "Voter registration drives",
          "Town halls and public forums",
          "Petition campaigns",
          "Letter-writing campaigns",
          "Social media campaigns",
          "Community surveys",
          "Neighborhood canvassing",
          "Coalition meetings"
        ]
      }
    },
    {
      id: "media_relations",
      title: "Media Relations",
      icon: <Camera className="h-5 w-5" />,
      description: "Effectively communicate your message through media channels",
      content: {
        overview: "Strategic media relations amplify your message and build public support for your cause.",
        pressReleaseTemplate: `FOR IMMEDIATE RELEASE
[Date]

[HEADLINE - Clear, Compelling, Action-Oriented]

[City, State] - [Opening paragraph with who, what, when, where, why]

[Second paragraph with additional details and context]

[Quote from spokesperson or leader]

[Third paragraph with background information]

[Second quote if needed]

[Closing paragraph with call to action]

###

CONTACT:
[Name]
[Title]
[Organization]
[Phone]
[Email]

ABOUT [ORGANIZATION]:
[Brief description of organization and mission]`,
        mediaStrategy: [
          "Develop key messages and talking points",
          "Create a media contact list",
          "Build relationships with journalists",
          "Prepare spokespeople with media training",
          "Create compelling visual content",
          "Time announcements strategically",
          "Follow up with journalists personally",
          "Monitor media coverage and respond appropriately"
        ],
        interviewTips: [
          "Prepare 3-5 key messages in advance",
          "Practice bridging back to your main points",
          "Use concrete examples and personal stories",
          "Stay calm and composed under pressure",
          "Avoid jargon and technical language",
          "Be honest if you don't know something",
          "Stay on message and avoid getting sidetracked",
          "Follow up with additional information if needed"
        ]
      }
    },
    {
      id: "fundraising",
      title: "Fundraising & Resources",
      icon: <DollarSign className="h-5 w-5" />,
      description: "Secure funding and resources to sustain your movement",
      content: {
        overview: "Sustainable funding ensures your organization can continue its important work over the long term.",
        fundingSources: [
          {
            type: "Individual Donations",
            strategies: [
              "Online crowdfunding campaigns",
              "Direct mail solicitations",
              "Peer-to-peer fundraising",
              "Major donor cultivation",
              "Monthly recurring donations",
              "Special event fundraising",
              "Social media campaigns",
              "Email marketing"
            ]
          },
          {
            type: "Foundation Grants",
            strategies: [
              "Research foundation priorities",
              "Build relationships with program officers",
              "Write compelling grant proposals",
              "Demonstrate measurable impact",
              "Provide detailed budgets",
              "Meet all application requirements",
              "Follow up appropriately",
              "Report on grant outcomes"
            ]
          },
          {
            type: "Corporate Sponsorship",
            strategies: [
              "Identify aligned corporate values",
              "Create sponsorship packages",
              "Offer meaningful recognition",
              "Provide impact reports",
              "Build long-term partnerships",
              "Respect corporate guidelines",
              "Maintain professional relationships",
              "Deliver on all commitments"
            ]
          }
        ],
        grantSources: [
          { name: "Ford Foundation", focus: "Social Justice", url: "https://www.fordfoundation.org" },
          { name: "Open Society Foundations", focus: "Human Rights", url: "https://www.opensocietyfoundations.org" },
          { name: "Robert Wood Johnson Foundation", focus: "Health Equity", url: "https://www.rwjf.org" },
          { name: "W.K. Kellogg Foundation", focus: "Racial Equity", url: "https://www.wkkf.org" }
        ]
      }
    }
  ]
};

const journalistToolkit = {
  sections: [
    {
      id: "press_rights",
      title: "Press Rights & Protections",
      icon: <Shield className="h-5 w-5" />,
      description: "Understanding your rights as a journalist covering civil rights stories",
      content: {
        overview: "Journalists have specific constitutional protections, but understanding the limits and practical applications is crucial for safe reporting.",
        firstAmendmentRights: [
          "Right to gather news in public spaces",
          "Right to photograph and record in public",
          "Right to attend public meetings and hearings",
          "Right to request public records",
          "Protection from prior restraint",
          "Right to protect confidential sources (varies by state)",
          "Right to report on matters of public concern",
          "Protection from government censorship"
        ],
        limitations: [
          "No right to access private property without permission",
          "Must follow lawful police orders during emergencies",
          "Cannot interfere with police investigations",
          "Must respect court orders and judicial proceedings",
          "Subject to time, place, and manner restrictions",
          "No absolute right to protect sources in all circumstances",
          "Must comply with national security restrictions",
          "Cannot violate privacy laws or commit crimes while reporting"
        ],
        stateShieldLaws: [
          "40 states plus DC have shield laws protecting journalists",
          "Protections vary significantly by state",
          "Some protect only traditional journalists",
          "Others include bloggers and citizen journalists",
          "Federal shield law does not exist",
          "Protections may not apply in federal court",
          "Criminal cases may override shield protections",
          "Consult local media law attorney for specific guidance"
        ]
      }
    },
    {
      id: "safety_protocols",
      title: "Safety Protocols",
      icon: <AlertTriangle className="h-5 w-5" />,
      description: "Essential safety measures for journalists covering civil rights and protest events",
      content: {
        overview: "Journalist safety requires preparation, awareness, and proper equipment when covering potentially dangerous situations.",
        equipment: [
          "Press credentials and identification",
          "Helmet with 'PRESS' marking",
          "Protective vest or body armor",
          "Safety glasses or goggles",
          "First aid kit",
          "Multiple communication devices",
          "Portable chargers and batteries",
          "Cash for emergencies",
          "Emergency contact information",
          "Legal observer contact numbers"
        ],
        procedures: [
          "Inform editors of your location and plans",
          "Check in regularly with newsroom",
          "Work with a partner when possible",
          "Stay on the periphery of volatile situations",
          "Identify exit routes before entering crowds",
          "Avoid wearing clothing that could be mistaken for law enforcement",
          "Carry multiple forms of identification",
          "Document your press credentials with photos",
          "Know local emergency numbers",
          "Have a safety plan and communicate it to colleagues"
        ],
        emergencyContacts: [
          { name: "Committee to Protect Journalists", phone: "+1-212-465-1004", type: "24/7 Emergency" },
          { name: "Reporters Committee for Freedom of the Press", phone: "+1-202-795-9300", type: "Legal Hotline" },
          { name: "Press Freedom Defense Fund", phone: "+1-202-795-9300", type: "Legal Support" },
          { name: "Local Press Club", phone: "Varies by location", type: "Local Support" }
        ]
      }
    },
    {
      id: "source_protection",
      title: "Source Protection",
      icon: <Lock className="h-5 w-5" />,
      description: "Best practices for protecting confidential sources and sensitive information",
      content: {
        overview: "Protecting sources is both an ethical obligation and a practical necessity for investigative journalism.",
        communicationSecurity: [
          "Use Signal for encrypted messaging",
          "Meet in person for sensitive discussions",
          "Use public Wi-Fi for initial contact",
          "Avoid using real names in communications",
          "Use code words for sensitive topics",
          "Delete messages after reading when appropriate",
          "Use Tor browser for anonymous communication",
          "Consider using encrypted email services"
        ],
        meetingProtocols: [
          "Choose public but private locations",
          "Vary meeting locations and times",
          "Use counter-surveillance techniques",
          "Leave electronic devices behind when necessary",
          "Use cash for transportation and expenses",
          "Avoid patterns in meeting schedules",
          "Have backup communication methods",
          "Plan for emergency contact procedures"
        ],
        documentSecurity: [
          "Use encrypted storage for sensitive files",
          "Store documents in multiple secure locations",
          "Use strong, unique passwords",
          "Enable two-factor authentication",
          "Regularly backup important files",
          "Use secure file sharing services",
          "Redact identifying information when possible",
          "Destroy sensitive documents securely when no longer needed"
        ],
        legalConsiderations: [
          "Understand your state's shield law protections",
          "Consult with media law attorney",
          "Document your newsgathering process",
          "Be prepared for subpoenas",
          "Know when to invoke privilege",
          "Understand federal vs. state protections",
          "Consider the source's legal exposure",
          "Have legal support contacts ready"
        ]
      }
    },
    {
      id: "foia_requests",
      title: "FOIA Requests",
      icon: <FileText className="h-5 w-5" />,
      description: "Master the Freedom of Information Act for investigative reporting",
      content: {
        overview: "FOIA is a powerful tool for journalists to access government records and hold officials accountable.",
        foiaBasics: [
          "Federal FOIA covers executive branch agencies",
          "Each state has its own public records law",
          "Local governments have varying disclosure requirements",
          "Requests must be specific and reasonable",
          "Agencies have statutory response deadlines",
          "Fees may apply for processing and copying",
          "Appeals process available for denials",
          "Courts can compel disclosure in some cases"
        ],
        requestStrategy: [
          "Research what records likely exist",
          "Be specific about date ranges and topics",
          "Request records in electronic format",
          "Ask for fee waivers as a journalist",
          "Follow up on overdue requests",
          "Appeal denials when appropriate",
          "Consider expedited processing for breaking news",
          "Build relationships with FOIA officers"
        ],
        commonExemptions: [
          "National security information",
          "Personal privacy information",
          "Law enforcement records (ongoing investigations)",
          "Trade secrets and commercial information",
          "Inter-agency communications (deliberative process)",
          "Personnel and medical files",
          "Information compiled for law enforcement",
          "Financial institution examination records"
        ],
        tips: [
          "Start with broad requests, then narrow down",
          "Use previous FOIA releases as guides",
          "Check agency websites for proactively disclosed records",
          "Consider requesting communications (emails, memos)",
          "Ask for records in native electronic format",
          "Document your newsgathering process",
          "Be persistent but professional",
          "Consider litigation for important denials"
        ]
      }
    },
    {
      id: "ethics_practices",
      title: "Ethics & Best Practices",
      icon: <Gavel className="h-5 w-5" />,
      description: "Ethical guidelines for responsible civil rights reporting",
      content: {
        overview: "Ethical journalism builds trust with communities and ensures accurate, fair reporting on sensitive civil rights issues.",
        coreEthics: [
          "Seek truth and provide fair and comprehensive account of events",
          "Minimize harm to vulnerable individuals and communities",
          "Act independently and avoid conflicts of interest",
          "Be accountable and transparent about your reporting process",
          "Respect human dignity and privacy",
          "Verify information through multiple sources",
          "Correct errors promptly and prominently",
          "Distinguish between news and opinion"
        ],
        communityEngagement: [
          "Build relationships with community leaders",
          "Understand historical context and ongoing issues",
          "Listen to community concerns and perspectives",
          "Avoid parachute journalism",
          "Include diverse voices in your reporting",
          "Be sensitive to trauma and re-traumatization",
          "Follow up on stories and their impact",
          "Give communities opportunity to respond"
        ],
        factChecking: [
          "Verify information through multiple independent sources",
          "Check public records and official documents",
          "Interview eyewitnesses and participants",
          "Consult with experts and specialists",
          "Use fact-checking databases and resources",
          "Be transparent about your verification process",
          "Acknowledge limitations in your reporting",
          "Update stories as new information becomes available"
        ],
        resources: [
          { name: "Society of Professional Journalists Code of Ethics", url: "https://www.spj.org/ethicscode.asp" },
          { name: "Poynter Institute", url: "https://www.poynter.org" },
          { name: "Columbia Journalism Review", url: "https://www.cjr.org" },
          { name: "Nieman Foundation", url: "https://nieman.harvard.edu" }
        ]
      }
    }
  ]
};

const Toolkits = () => {
  const [selectedSection, setSelectedSection] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("activist");

  const exportToPDF = (section: any) => {
    // In a real implementation, this would generate a proper PDF
    const content = `${section.title}\n\n${section.content.overview}\n\n${JSON.stringify(section.content, null, 2)}`;
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${section.title.replace(/\s+/g, "_")}_toolkit.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success("Toolkit section exported successfully!");
  };

  const currentToolkit = activeTab === "activist" ? activistToolkit : journalistToolkit;

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="container py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Professional Toolkits</h1>
          <p className="text-muted-foreground">
            Comprehensive resources and guides for activists and journalists working on civil rights issues
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="activist" className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              Activist Toolkit
            </TabsTrigger>
            <TabsTrigger value="journalist" className="flex items-center gap-2">
              <Briefcase className="h-4 w-4" />
              Journalist Toolkit
            </TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="mt-6">
            <div className="grid lg:grid-cols-3 gap-6">
              <div className="lg:col-span-1">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      {activeTab === "activist" ? <Users className="h-5 w-5" /> : <Briefcase className="h-5 w-5" />}
                      {activeTab === "activist" ? "Activist" : "Journalist"} Sections
                    </CardTitle>
                    <CardDescription>
                      Select a section to view detailed resources and guides
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {currentToolkit.sections.map((section) => (
                        <Button
                          key={section.id}
                          variant={selectedSection?.id === section.id ? "default" : "ghost"}
                          className="w-full justify-start"
                          onClick={() => setSelectedSection(section)}
                        >
                          {section.icon}
                          <span className="ml-2">{section.title}</span>
                        </Button>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {selectedSection && (
                  <Card className="mt-4">
                    <CardHeader>
                      <CardTitle className="text-lg">Quick Actions</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <Button 
                        onClick={() => exportToPDF(selectedSection)} 
                        variant="outline" 
                        className="w-full"
                      >
                        <Download className="h-4 w-4 mr-2" />
                        Export PDF
                      </Button>
                      <Button variant="outline" className="w-full">
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Share Section
                      </Button>
                      <Button variant="outline" className="w-full">
                        <BookOpen className="h-4 w-4 mr-2" />
                        Print Guide
                      </Button>
                    </CardContent>
                  </Card>
                )}
              </div>

              <div className="lg:col-span-2">
                {!selectedSection ? (
                  <Card>
                    <CardContent className="flex flex-col items-center justify-center py-12">
                      {activeTab === "activist" ? <Users className="h-12 w-12 text-muted-foreground mb-4" /> : <Briefcase className="h-12 w-12 text-muted-foreground mb-4" />}
                      <p className="text-lg font-semibold mb-2">
                        {activeTab === "activist" ? "Activist" : "Journalist"} Toolkit
                      </p>
                      <p className="text-sm text-muted-foreground text-center max-w-md">
                        Select a section from the left to access comprehensive resources, guides, and tools for {activeTab === "activist" ? "community organizing and civil rights activism" : "investigative journalism and civil rights reporting"}.
                      </p>
                    </CardContent>
                  </Card>
                ) : (
                  <Card>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          {selectedSection.icon}
                          <CardTitle>{selectedSection.title}</CardTitle>
                        </div>
                        <Button onClick={() => exportToPDF(selectedSection)} size="sm">
                          <Download className="h-4 w-4 mr-2" />
                          Export PDF
                        </Button>
                      </div>
                      <CardDescription>{selectedSection.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div>
                        <h4 className="font-semibold mb-3">Overview</h4>
                        <p className="text-sm text-muted-foreground">{selectedSection.content.overview}</p>
                      </div>

                      {/* Render different content types based on section */}
                      {selectedSection.content.keyRights && (
                        <div>
                          <h4 className="font-semibold mb-3">Key Rights</h4>
                          <div className="space-y-4">
                            {selectedSection.content.keyRights.map((right: any, index: number) => (
                              <div key={index} className="border rounded p-4">
                                <h5 className="font-medium mb-2">{right.title}</h5>
                                <p className="text-sm text-muted-foreground mb-2">{right.description}</p>
                                <ul className="text-sm space-y-1">
                                  {right.details.map((detail: string, idx: number) => (
                                    <li key={idx} className="flex items-start gap-2">
                                      <CheckCircle className="h-3 w-3 text-green-500 mt-0.5 flex-shrink-0" />
                                      <span>{detail}</span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {selectedSection.content.phases && (
                        <div>
                          <h4 className="font-semibold mb-3">Planning Phases</h4>
                          <div className="space-y-4">
                            {selectedSection.content.phases.map((phase: any, index: number) => (
                              <div key={index} className="border rounded p-4">
                                <h5 className="font-medium mb-3 flex items-center gap-2">
                                  <Clock className="h-4 w-4" />
                                  {phase.title}
                                </h5>
                                <div className="grid md:grid-cols-2 gap-2">
                                  {phase.checklist.map((item: string, idx: number) => (
                                    <div key={idx} className="flex items-start gap-2 text-sm">
                                      <CheckCircle className="h-3 w-3 text-green-500 mt-0.5 flex-shrink-0" />
                                      <span>{item}</span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {selectedSection.content.phoneProtection && (
                        <div className="grid md:grid-cols-2 gap-6">
                          <div>
                            <h4 className="font-semibold mb-3">Phone Protection</h4>
                            <div className="space-y-2">
                              {selectedSection.content.phoneProtection.map((tip: string, index: number) => (
                                <div key={index} className="flex items-start gap-2 text-sm">
                                  <Shield className="h-3 w-3 text-blue-500 mt-0.5 flex-shrink-0" />
                                  <span>{tip}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                          <div>
                            <h4 className="font-semibold mb-3">Communication Security</h4>
                            <div className="space-y-2">
                              {selectedSection.content.communicationSecurity.map((tip: string, index: number) => (
                                <div key={index} className="flex items-start gap-2 text-sm">
                                  <Lock className="h-3 w-3 text-green-500 mt-0.5 flex-shrink-0" />
                                  <span>{tip}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      )}

                      {selectedSection.content.strategies && (
                        <div>
                          <h4 className="font-semibold mb-3">Key Strategies</h4>
                          <div className="space-y-4">
                            {selectedSection.content.strategies.map((strategy: any, index: number) => (
                              <div key={index} className="border rounded p-4">
                                <h5 className="font-medium mb-3">{strategy.title}</h5>
                                <div className="grid md:grid-cols-2 gap-2">
                                  {strategy.tactics.map((tactic: string, idx: number) => (
                                    <div key={idx} className="flex items-start gap-2 text-sm">
                                      <CheckCircle className="h-3 w-3 text-blue-500 mt-0.5 flex-shrink-0" />
                                      <span>{tactic}</span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {selectedSection.content.pressReleaseTemplate && (
                        <div>
                          <h4 className="font-semibold mb-3">Press Release Template</h4>
                          <div className="bg-muted p-4 rounded-lg">
                            <pre className="text-sm whitespace-pre-wrap font-mono">
                              {selectedSection.content.pressReleaseTemplate}
                            </pre>
                          </div>
                        </div>
                      )}

                      {selectedSection.content.fundingSources && (
                        <div>
                          <h4 className="font-semibold mb-3">Funding Sources</h4>
                          <div className="space-y-4">
                            {selectedSection.content.fundingSources.map((source: any, index: number) => (
                              <div key={index} className="border rounded p-4">
                                <h5 className="font-medium mb-3 flex items-center gap-2">
                                  <DollarSign className="h-4 w-4" />
                                  {source.type}
                                </h5>
                                <div className="grid md:grid-cols-2 gap-2">
                                  {source.strategies.map((strategy: string, idx: number) => (
                                    <div key={idx} className="flex items-start gap-2 text-sm">
                                      <CheckCircle className="h-3 w-3 text-green-500 mt-0.5 flex-shrink-0" />
                                      <span>{strategy}</span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {selectedSection.content.emergencyContacts && (
                        <div>
                          <h4 className="font-semibold mb-3">Emergency Contacts</h4>
                          <div className="grid md:grid-cols-2 gap-4">
                            {selectedSection.content.emergencyContacts.map((contact: any, index: number) => (
                              <div key={index} className="border rounded p-3">
                                <div className="font-medium">{contact.name}</div>
                                <div className="text-sm text-muted-foreground">{contact.type}</div>
                                <div className="flex items-center gap-2 text-sm mt-2">
                                  <Phone className="h-3 w-3" />
                                  <span>{contact.phone}</span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {selectedSection.content.resources && (
                        <div>
                          <h4 className="font-semibold mb-3">Additional Resources</h4>
                          <div className="space-y-2">
                            {selectedSection.content.resources.map((resource: any, index: number) => (
                              <div key={index} className="flex items-center justify-between p-3 border rounded">
                                <span className="font-medium">{resource.name}</span>
                                <Button size="sm" variant="outline" asChild>
                                  <a href={resource.url} target="_blank" rel="noopener noreferrer">
                                    <ExternalLink className="h-3 w-3 mr-1" />
                                    Visit
                                  </a>
                                </Button>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {selectedSection.content.tools && selectedSection.content.tools.length > 0 && (
                        <div>
                          <h4 className="font-semibold mb-3">Recommended Tools</h4>
                          <div className="grid md:grid-cols-2 gap-4">
                            {selectedSection.content.tools.map((tool: any, index: number) => (
                              <div key={index} className="border rounded p-3">
                                <div className="font-medium">{tool.name || tool}</div>
                                {tool.description && (
                                  <div className="text-sm text-muted-foreground">{tool.description}</div>
                                )}
                                {tool.url && (
                                  <Button size="sm" variant="outline" className="mt-2" asChild>
                                    <a href={tool.url} target="_blank" rel="noopener noreferrer">
                                      <ExternalLink className="h-3 w-3 mr-1" />
                                      Visit
                                    </a>
                                  </Button>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                )}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Toolkits;