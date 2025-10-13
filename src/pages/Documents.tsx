import { useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { toast } from "sonner";
import { FileText, Download, Eye, Plus, Search, Calendar, User, Building } from "lucide-react";

// Document templates database
const documentTemplates = [
  {
    id: "1",
    name: "Civil Rights Complaint Letter",
    description: "Template for filing formal complaints with government agencies regarding civil rights violations",
    category: "complaints",
    difficulty: "beginner",
    estimatedTime: "15-30 minutes",
    fields: [
      { name: "recipientName", label: "Recipient Name", type: "text", required: true },
      { name: "recipientTitle", label: "Recipient Title", type: "text", required: true },
      { name: "agency", label: "Agency/Organization", type: "text", required: true },
      { name: "yourName", label: "Your Full Name", type: "text", required: true },
      { name: "yourAddress", label: "Your Address", type: "textarea", required: true },
      { name: "yourPhone", label: "Your Phone", type: "text", required: true },
      { name: "yourEmail", label: "Your Email", type: "email", required: true },
      { name: "incidentDate", label: "Date of Incident", type: "date", required: true },
      { name: "incidentLocation", label: "Location of Incident", type: "text", required: true },
      { name: "violationType", label: "Type of Violation", type: "select", options: ["Discrimination", "Police Misconduct", "Voting Rights", "Housing", "Employment", "Education", "Other"], required: true },
      { name: "description", label: "Detailed Description", type: "textarea", required: true },
      { name: "witnesses", label: "Witnesses (if any)", type: "textarea", required: false },
      { name: "evidence", label: "Evidence Available", type: "textarea", required: false },
      { name: "desiredOutcome", label: "Desired Outcome", type: "textarea", required: true }
    ],
    template: `[Date]

{recipientName}
{recipientTitle}
{agency}

Dear {recipientName},

I am writing to file a formal complaint regarding a civil rights violation that occurred on {incidentDate} at {incidentLocation}.

COMPLAINANT INFORMATION:
Name: {yourName}
Address: {yourAddress}
Phone: {yourPhone}
Email: {yourEmail}

INCIDENT DETAILS:
Date: {incidentDate}
Location: {incidentLocation}
Type of Violation: {violationType}

DESCRIPTION OF INCIDENT:
{description}

WITNESSES:
{witnesses}

EVIDENCE:
{evidence}

REQUESTED ACTION:
{desiredOutcome}

I believe this incident constitutes a violation of my civil rights under federal and/or state law. I request that your office investigate this matter and take appropriate action to remedy the situation.

I am prepared to provide additional information and documentation as needed. Please contact me at the above information to discuss this matter further.

Thank you for your attention to this important matter.

Sincerely,

{yourName}
Date: [Current Date]`
  },
  {
    id: "2",
    name: "Employment Discrimination Complaint",
    description: "EEOC complaint form for workplace discrimination based on protected characteristics",
    category: "employment",
    difficulty: "intermediate",
    estimatedTime: "30-45 minutes",
    fields: [
      { name: "employeeName", label: "Employee Name", type: "text", required: true },
      { name: "employeeAddress", label: "Employee Address", type: "textarea", required: true },
      { name: "employeePhone", label: "Phone Number", type: "text", required: true },
      { name: "employeeEmail", label: "Email Address", type: "email", required: true },
      { name: "employerName", label: "Employer Name", type: "text", required: true },
      { name: "employerAddress", label: "Employer Address", type: "textarea", required: true },
      { name: "jobTitle", label: "Your Job Title", type: "text", required: true },
      { name: "department", label: "Department", type: "text", required: false },
      { name: "supervisor", label: "Supervisor Name", type: "text", required: false },
      { name: "discriminationBasis", label: "Discrimination Based On", type: "select", options: ["Race", "Color", "Religion", "Sex", "National Origin", "Age", "Disability", "Genetic Information"], required: true },
      { name: "incidentDates", label: "Date(s) of Discrimination", type: "text", required: true },
      { name: "discriminationDescription", label: "Description of Discrimination", type: "textarea", required: true },
      { name: "adverseAction", label: "Adverse Action Taken", type: "textarea", required: true },
      { name: "witnesses", label: "Witnesses", type: "textarea", required: false },
      { name: "previousComplaints", label: "Previous Internal Complaints", type: "textarea", required: false }
    ],
    template: `CHARGE OF DISCRIMINATION

COMPLAINANT INFORMATION:
Name: {employeeName}
Address: {employeeAddress}
Phone: {employeePhone}
Email: {employeeEmail}

EMPLOYER INFORMATION:
Name: {employerName}
Address: {employerAddress}

EMPLOYMENT DETAILS:
Job Title: {jobTitle}
Department: {department}
Supervisor: {supervisor}

DISCRIMINATION DETAILS:
Basis of Discrimination: {discriminationBasis}
Date(s) of Incident(s): {incidentDates}

DESCRIPTION OF DISCRIMINATION:
{discriminationDescription}

ADVERSE ACTION:
{adverseAction}

WITNESSES:
{witnesses}

PREVIOUS COMPLAINTS:
{previousComplaints}

I believe I have been discriminated against because of my {discriminationBasis}, which violates Title VII of the Civil Rights Act of 1964, as amended, and/or other applicable federal, state, or local laws.

I want this charge filed with both the EEOC and the state or local Agency, if any. I will advise the agencies if I change my address or telephone number and I will cooperate fully with them in the processing of my charge in accordance with their procedures.

Signature: _________________________ Date: _____________
{employeeName}`
  },
  {
    id: "3",
    name: "Housing Discrimination Complaint",
    description: "HUD complaint form for housing discrimination and fair housing violations",
    category: "housing",
    difficulty: "intermediate",
    estimatedTime: "25-40 minutes",
    fields: [
      { name: "complainantName", label: "Complainant Name", type: "text", required: true },
      { name: "complainantAddress", label: "Complainant Address", type: "textarea", required: true },
      { name: "complainantPhone", label: "Phone Number", type: "text", required: true },
      { name: "complainantEmail", label: "Email Address", type: "email", required: true },
      { name: "respondentName", label: "Respondent Name (Person/Company)", type: "text", required: true },
      { name: "respondentAddress", label: "Respondent Address", type: "textarea", required: true },
      { name: "propertyAddress", label: "Property Address", type: "textarea", required: true },
      { name: "propertyType", label: "Property Type", type: "select", options: ["Apartment", "House", "Condominium", "Mobile Home", "Other"], required: true },
      { name: "discriminationBasis", label: "Discrimination Based On", type: "select", options: ["Race", "Color", "Religion", "Sex", "National Origin", "Familial Status", "Disability"], required: true },
      { name: "housingActivity", label: "Housing Activity", type: "select", options: ["Rental", "Purchase", "Mortgage/Loan", "Insurance", "Other"], required: true },
      { name: "incidentDate", label: "Date of Incident", type: "date", required: true },
      { name: "discriminationDescription", label: "Description of Discrimination", type: "textarea", required: true },
      { name: "witnesses", label: "Witnesses", type: "textarea", required: false }
    ],
    template: `HOUSING DISCRIMINATION COMPLAINT

COMPLAINANT INFORMATION:
Name: {complainantName}
Address: {complainantAddress}
Phone: {complainantPhone}
Email: {complainantEmail}

RESPONDENT INFORMATION:
Name: {respondentName}
Address: {respondentAddress}

PROPERTY INFORMATION:
Address: {propertyAddress}
Type: {propertyType}

DISCRIMINATION DETAILS:
Basis: {discriminationBasis}
Housing Activity: {housingActivity}
Date of Incident: {incidentDate}

DESCRIPTION OF DISCRIMINATION:
{discriminationDescription}

WITNESSES:
{witnesses}

I believe I have been discriminated against in a housing-related transaction because of my {discriminationBasis}, which violates the Fair Housing Act and/or other applicable federal, state, or local fair housing laws.

I request that HUD investigate this complaint and take appropriate action to remedy the discrimination.

Signature: _________________________ Date: _____________
{complainantName}`
  },
  {
    id: "4",
    name: "Police Misconduct Report",
    description: "Formal complaint template for reporting police misconduct and excessive force incidents",
    category: "police_accountability",
    difficulty: "intermediate",
    estimatedTime: "20-35 minutes",
    fields: [
      { name: "complainantName", label: "Complainant Name", type: "text", required: true },
      { name: "complainantAddress", label: "Address", type: "textarea", required: true },
      { name: "complainantPhone", label: "Phone Number", type: "text", required: true },
      { name: "complainantEmail", label: "Email Address", type: "email", required: false },
      { name: "incidentDate", label: "Date of Incident", type: "date", required: true },
      { name: "incidentTime", label: "Time of Incident", type: "time", required: true },
      { name: "incidentLocation", label: "Location of Incident", type: "textarea", required: true },
      { name: "policeAgency", label: "Police Agency", type: "text", required: true },
      { name: "officerNames", label: "Officer Name(s) (if known)", type: "textarea", required: false },
      { name: "badgeNumbers", label: "Badge Number(s) (if known)", type: "text", required: false },
      { name: "vehicleNumbers", label: "Police Vehicle Number(s)", type: "text", required: false },
      { name: "misconductType", label: "Type of Misconduct", type: "select", options: ["Excessive Force", "False Arrest", "Improper Search", "Verbal Abuse", "Discrimination", "Other"], required: true },
      { name: "incidentDescription", label: "Detailed Description", type: "textarea", required: true },
      { name: "injuries", label: "Injuries Sustained", type: "textarea", required: false },
      { name: "medicalTreatment", label: "Medical Treatment Received", type: "textarea", required: false },
      { name: "witnesses", label: "Witnesses", type: "textarea", required: false },
      { name: "evidence", label: "Evidence (photos, video, etc.)", type: "textarea", required: false }
    ],
    template: `POLICE MISCONDUCT COMPLAINT

COMPLAINANT INFORMATION:
Name: {complainantName}
Address: {complainantAddress}
Phone: {complainantPhone}
Email: {complainantEmail}

INCIDENT INFORMATION:
Date: {incidentDate}
Time: {incidentTime}
Location: {incidentLocation}
Police Agency: {policeAgency}

OFFICER INFORMATION:
Officer Name(s): {officerNames}
Badge Number(s): {badgeNumbers}
Vehicle Number(s): {vehicleNumbers}

MISCONDUCT DETAILS:
Type of Misconduct: {misconductType}

INCIDENT DESCRIPTION:
{incidentDescription}

INJURIES:
{injuries}

MEDICAL TREATMENT:
{medicalTreatment}

WITNESSES:
{witnesses}

EVIDENCE:
{evidence}

I hereby file this complaint alleging misconduct by the above-named officer(s). I believe this conduct violates department policy and/or my constitutional rights. I request a thorough investigation and appropriate disciplinary action.

I understand that filing a false complaint is a violation of law and may result in criminal prosecution.

Signature: _________________________ Date: _____________
{complainantName}`
  },
  {
    id: "5",
    name: "Voting Rights Complaint",
    description: "Template for reporting voting rights violations and election-related discrimination",
    category: "voting_rights",
    difficulty: "beginner",
    estimatedTime: "15-25 minutes",
    fields: [
      { name: "voterName", label: "Voter Name", type: "text", required: true },
      { name: "voterAddress", label: "Voter Address", type: "textarea", required: true },
      { name: "voterPhone", label: "Phone Number", type: "text", required: true },
      { name: "voterEmail", label: "Email Address", type: "email", required: false },
      { name: "electionDate", label: "Election Date", type: "date", required: true },
      { name: "electionType", label: "Election Type", type: "select", options: ["Primary", "General", "Local", "Special"], required: true },
      { name: "pollingLocation", label: "Polling Location", type: "textarea", required: true },
      { name: "violationType", label: "Type of Violation", type: "select", options: ["Denied Right to Vote", "Intimidation", "Discrimination", "Accessibility Issues", "Language Barriers", "Other"], required: true },
      { name: "violationDescription", label: "Description of Violation", type: "textarea", required: true },
      { name: "officialInvolved", label: "Election Official Involved", type: "text", required: false },
      { name: "witnesses", label: "Witnesses", type: "textarea", required: false },
      { name: "evidence", label: "Evidence", type: "textarea", required: false }
    ],
    template: `VOTING RIGHTS COMPLAINT

VOTER INFORMATION:
Name: {voterName}
Address: {voterAddress}
Phone: {voterPhone}
Email: {voterEmail}

ELECTION INFORMATION:
Election Date: {electionDate}
Election Type: {electionType}
Polling Location: {pollingLocation}

VIOLATION DETAILS:
Type of Violation: {violationType}
Official Involved: {officialInvolved}

DESCRIPTION OF VIOLATION:
{violationDescription}

WITNESSES:
{witnesses}

EVIDENCE:
{evidence}

I believe my voting rights have been violated in connection with the above election. This violation may constitute a breach of the Voting Rights Act, the Americans with Disabilities Act, and/or other applicable federal and state laws protecting voting rights.

I request that this matter be investigated and that appropriate action be taken to ensure my voting rights and the rights of other affected voters are protected.

Signature: _________________________ Date: _____________
{voterName}`
  }
];

const Documents = () => {
  const [templates, setTemplates] = useState(documentTemplates);
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [selectedTemplate, setSelectedTemplate] = useState<any>(null);
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [generatedDocument, setGeneratedDocument] = useState("");
  const [showPreview, setShowPreview] = useState(false);

  // Filter templates
  useEffect(() => {
    let filtered = documentTemplates;

    if (categoryFilter !== "all") {
      filtered = filtered.filter(template => template.category === categoryFilter);
    }

    if (searchQuery) {
      filtered = filtered.filter(template =>
        template.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        template.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setTemplates(filtered);
  }, [searchQuery, categoryFilter]);

  const handleTemplateSelect = (template: any) => {
    setSelectedTemplate(template);
    setFormData({});
    setGeneratedDocument("");
  };

  const handleFieldChange = (fieldName: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [fieldName]: value
    }));
  };

  const generateDocument = () => {
    if (!selectedTemplate) return;

    // Check required fields
    const missingFields = selectedTemplate.fields
      .filter((field: any) => field.required && !formData[field.name])
      .map((field: any) => field.label);

    if (missingFields.length > 0) {
      toast.error(`Please fill in required fields: ${missingFields.join(", ")}`);
      return;
    }

    // Generate document by replacing placeholders
    let document = selectedTemplate.template;
    
    // Replace field placeholders
    selectedTemplate.fields.forEach((field: any) => {
      const value = formData[field.name] || "";
      const placeholder = `{${field.name}}`;
      document = document.replace(new RegExp(placeholder, 'g'), value);
    });

    // Replace current date
    document = document.replace(/\[Current Date\]/g, new Date().toLocaleDateString());
    document = document.replace(/\[Date\]/g, new Date().toLocaleDateString());

    setGeneratedDocument(document);
    setShowPreview(true);
    toast.success("Document generated successfully!");
  };

  const downloadDocument = () => {
    if (!generatedDocument) return;

    const blob = new Blob([generatedDocument], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${selectedTemplate?.name.replace(/\s+/g, "_")}_${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.success("Document downloaded successfully!");
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "beginner": return "bg-green-500";
      case "intermediate": return "bg-yellow-500";
      case "advanced": return "bg-red-500";
      default: return "bg-gray-500";
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "complaints": return <FileText className="h-4 w-4" />;
      case "employment": return <Building className="h-4 w-4" />;
      case "housing": return <Building className="h-4 w-4" />;
      case "police_accountability": return <FileText className="h-4 w-4" />;
      case "voting_rights": return <User className="h-4 w-4" />;
      default: return <FileText className="h-4 w-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <div className="container py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Legal Document Generator</h1>
          <p className="text-muted-foreground">
            Generate professional legal documents for civil rights cases using our comprehensive template library
          </p>
        </div>

        <Tabs defaultValue="templates" className="w-full">
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="templates">Document Templates</TabsTrigger>
            <TabsTrigger value="generator">Document Generator</TabsTrigger>
          </TabsList>

          <TabsContent value="templates" className="mt-6">
            {/* Search and Filter Controls */}
            <div className="flex flex-col md:flex-row gap-4 mb-6">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search templates..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                <SelectTrigger className="w-full md:w-[200px]">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="complaints">General Complaints</SelectItem>
                  <SelectItem value="employment">Employment</SelectItem>
                  <SelectItem value="housing">Housing</SelectItem>
                  <SelectItem value="police_accountability">Police Accountability</SelectItem>
                  <SelectItem value="voting_rights">Voting Rights</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Templates Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {templates.map((template) => (
                <Card key={template.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between gap-2">
                      <CardTitle className="text-lg flex items-center gap-2">
                        {getCategoryIcon(template.category)}
                        {template.name}
                      </CardTitle>
                      <Badge className={getDifficultyColor(template.difficulty)}>
                        {template.difficulty}
                      </Badge>
                    </div>
                    <CardDescription>
                      <Badge variant="outline" className="mb-2">
                        {template.category.replace(/_/g, " ")}
                      </Badge>
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground line-clamp-3 mb-4">
                      {template.description}
                    </p>
                    
                    <div className="flex items-center gap-2 mb-4 text-xs text-muted-foreground">
                      <Calendar className="h-3 w-3" />
                      <span>{template.estimatedTime}</span>
                    </div>

                    <div className="flex gap-2">
                      <Button 
                        onClick={() => handleTemplateSelect(template)}
                        className="flex-1"
                      >
                        <Plus className="h-4 w-4 mr-2" />
                        Use Template
                      </Button>
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="outline" size="icon">
                            <Eye className="h-4 w-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                          <DialogHeader>
                            <DialogTitle>{template.name}</DialogTitle>
                            <DialogDescription>{template.description}</DialogDescription>
                          </DialogHeader>
                          <div className="space-y-4">
                            <div>
                              <h4 className="font-semibold mb-2">Required Fields:</h4>
                              <div className="grid md:grid-cols-2 gap-2">
                                {template.fields.filter(f => f.required).map((field, index) => (
                                  <div key={index} className="text-sm">• {field.label}</div>
                                ))}
                              </div>
                            </div>
                            <div>
                              <h4 className="font-semibold mb-2">Template Preview:</h4>
                              <div className="bg-muted p-4 rounded-lg max-h-96 overflow-y-auto">
                                <pre className="text-xs whitespace-pre-wrap">
                                  {template.template.substring(0, 500)}...
                                </pre>
                              </div>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="generator" className="mt-6">
            {!selectedTemplate ? (
              <Card>
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <FileText className="h-12 w-12 text-muted-foreground mb-4" />
                  <p className="text-lg font-semibold mb-2">No Template Selected</p>
                  <p className="text-sm text-muted-foreground text-center max-w-md">
                    Please select a template from the Templates tab to begin generating your document.
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      {getCategoryIcon(selectedTemplate.category)}
                      {selectedTemplate.name}
                    </CardTitle>
                    <CardDescription>{selectedTemplate.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {selectedTemplate.fields.map((field: any, index: number) => (
                      <div key={index} className="space-y-2">
                        <label className="text-sm font-medium">
                          {field.label} {field.required && <span className="text-red-500">*</span>}
                        </label>
                        {field.type === "textarea" ? (
                          <Textarea
                            placeholder={`Enter ${field.label.toLowerCase()}`}
                            value={formData[field.name] || ""}
                            onChange={(e) => handleFieldChange(field.name, e.target.value)}
                            rows={3}
                          />
                        ) : field.type === "select" ? (
                          <Select
                            value={formData[field.name] || ""}
                            onValueChange={(value) => handleFieldChange(field.name, value)}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder={`Select ${field.label.toLowerCase()}`} />
                            </SelectTrigger>
                            <SelectContent>
                              {field.options?.map((option: string) => (
                                <SelectItem key={option} value={option}>{option}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        ) : (
                          <Input
                            type={field.type}
                            placeholder={`Enter ${field.label.toLowerCase()}`}
                            value={formData[field.name] || ""}
                            onChange={(e) => handleFieldChange(field.name, e.target.value)}
                          />
                        )}
                      </div>
                    ))}
                    
                    <Button onClick={generateDocument} className="w-full">
                      <FileText className="h-4 w-4 mr-2" />
                      Generate Document
                    </Button>
                  </CardContent>
                </Card>

                <div className="space-y-6">
                  {showPreview && generatedDocument && (
                    <Card>
                      <CardHeader>
                        <CardTitle>Generated Document</CardTitle>
                        <CardDescription>
                          Review your document before downloading
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="bg-muted p-4 rounded-lg max-h-96 overflow-y-auto">
                          <pre className="text-sm whitespace-pre-wrap font-mono">
                            {generatedDocument}
                          </pre>
                        </div>
                        <div className="flex gap-2">
                          <Button onClick={downloadDocument} className="flex-1">
                            <Download className="h-4 w-4 mr-2" />
                            Download Document
                          </Button>
                          <Button variant="outline" onClick={() => setShowPreview(false)}>
                            Edit
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  <Card>
                    <CardHeader>
                      <CardTitle>Template Information</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Category</span>
                        <Badge variant="outline">
                          {selectedTemplate.category.replace(/_/g, " ")}
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Difficulty</span>
                        <Badge className={getDifficultyColor(selectedTemplate.difficulty)}>
                          {selectedTemplate.difficulty}
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Estimated Time</span>
                        <Badge variant="outline">{selectedTemplate.estimatedTime}</Badge>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Required Fields</span>
                        <Badge variant="outline">
                          {selectedTemplate.fields.filter((f: any) => f.required).length}
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Documents;