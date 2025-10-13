import { useState, useEffect } from "react";
import Navigation from "@/components/Navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { toast } from "sonner";
import { FileText, Download, Eye, Plus, Search, Calendar, User, Building, Mail, Phone, MapPin, Save, Copy } from "lucide-react";

// Enhanced document templates with real functionality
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
    template: `[DATE]

[RECIPIENT_NAME]
[RECIPIENT_TITLE]
[AGENCY]

Dear [RECIPIENT_NAME],

I am writing to file a formal complaint regarding a civil rights violation that occurred on [INCIDENT_DATE] at [INCIDENT_LOCATION].

COMPLAINANT INFORMATION:
Name: [YOUR_NAME]
Address: [YOUR_ADDRESS]
Phone: [YOUR_PHONE]
Email: [YOUR_EMAIL]

INCIDENT DETAILS:
Date: [INCIDENT_DATE]
Location: [INCIDENT_LOCATION]
Type of Violation: [VIOLATION_TYPE]

DESCRIPTION OF INCIDENT:
[DESCRIPTION]

WITNESSES:
[WITNESSES]

EVIDENCE:
[EVIDENCE]

REQUESTED ACTION:
[DESIRED_OUTCOME]

I believe this incident constitutes a violation of my civil rights under federal and/or state law. I request that your office investigate this matter and take appropriate action to remedy the situation.

I am prepared to provide additional information and documentation as needed. Please contact me at the above information to discuss this matter further.

Thank you for your attention to this important matter.

Sincerely,

[YOUR_NAME]
Date: [CURRENT_DATE]`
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
      { name: "incidentDate", label: "Date of Discrimination", type: "date", required: true },
      { name: "description", label: "Detailed Description", type: "textarea", required: true },
      { name: "witnesses", label: "Witnesses", type: "textarea", required: false },
      { name: "evidence", label: "Evidence", type: "textarea", required: false },
      { name: "desiredRemedy", label: "Desired Remedy", type: "textarea", required: true }
    ],
    template: `[DATE]

EQUAL EMPLOYMENT OPPORTUNITY COMMISSION
[EMPLOYER_ADDRESS]

EMPLOYMENT DISCRIMINATION COMPLAINT

COMPLAINANT INFORMATION:
Name: [EMPLOYEE_NAME]
Address: [EMPLOYEE_ADDRESS]
Phone: [EMPLOYEE_PHONE]
Email: [EMPLOYEE_EMAIL]

EMPLOYER INFORMATION:
Company Name: [EMPLOYER_NAME]
Address: [EMPLOYER_ADDRESS]

EMPLOYMENT DETAILS:
Job Title: [JOB_TITLE]
Department: [DEPARTMENT]
Supervisor: [SUPERVISOR]

DISCRIMINATION DETAILS:
Date of Incident: [INCIDENT_DATE]
Basis of Discrimination: [DISCRIMINATION_BASIS]

DESCRIPTION OF DISCRIMINATION:
[DESCRIPTION]

WITNESSES:
[WITNESSES]

EVIDENCE:
[EVIDENCE]

DESIRED REMEDY:
[DESIRED_REMEDY]

I believe I have been subjected to unlawful employment discrimination. I request that the EEOC investigate this matter and take appropriate action.

Sincerely,
[EMPLOYEE_NAME]`
  },
  {
    id: "3",
    name: "Housing Discrimination Complaint",
    description: "HUD complaint for housing discrimination based on protected characteristics",
    category: "housing",
    difficulty: "intermediate",
    estimatedTime: "25-40 minutes",
    fields: [
      { name: "complainantName", label: "Your Name", type: "text", required: true },
      { name: "complainantAddress", label: "Your Address", type: "textarea", required: true },
      { name: "complainantPhone", label: "Phone Number", type: "text", required: true },
      { name: "complainantEmail", label: "Email Address", type: "email", required: true },
      { name: "housingProvider", label: "Housing Provider Name", type: "text", required: true },
      { name: "housingProviderAddress", label: "Housing Provider Address", type: "textarea", required: true },
      { name: "propertyAddress", label: "Property Address", type: "textarea", required: true },
      { name: "discriminationType", label: "Type of Discrimination", type: "select", options: ["Refusal to Rent", "Refusal to Sell", "Different Terms", "Harassment", "Retaliation", "Advertising Discrimination"], required: true },
      { name: "basis", label: "Discrimination Based On", type: "select", options: ["Race", "Color", "Religion", "Sex", "National Origin", "Familial Status", "Disability"], required: true },
      { name: "incidentDate", label: "Date of Incident", type: "date", required: true },
      { name: "description", label: "Detailed Description", type: "textarea", required: true },
      { name: "requestedAction", label: "Requested Action", type: "textarea", required: true }
    ],
    template: `[DATE]

U.S. DEPARTMENT OF HOUSING AND URBAN DEVELOPMENT
Office of Fair Housing and Equal Opportunity

HOUSING DISCRIMINATION COMPLAINT

COMPLAINANT INFORMATION:
Name: [COMPLAINANT_NAME]
Address: [COMPLAINANT_ADDRESS]
Phone: [COMPLAINANT_PHONE]
Email: [COMPLAINANT_EMAIL]

HOUSING PROVIDER INFORMATION:
Name: [HOUSING_PROVIDER]
Address: [HOUSING_PROVIDER_ADDRESS]
Property Address: [PROPERTY_ADDRESS]

DISCRIMINATION DETAILS:
Type of Discrimination: [DISCRIMINATION_TYPE]
Date of Incident: [INCIDENT_DATE]
Basis of Discrimination: [BASIS]

DESCRIPTION OF INCIDENT:
[DESCRIPTION]

REQUESTED ACTION:
[REQUESTED_ACTION]

I believe I have been subjected to unlawful housing discrimination in violation of the Fair Housing Act. I request that HUD investigate this matter and take appropriate action to remedy the discrimination.

Sincerely,
[COMPLAINANT_NAME]`
  },
  {
    id: "4",
    name: "Police Misconduct Report",
    description: "Formal complaint against law enforcement officers for misconduct or civil rights violations",
    category: "police_accountability",
    difficulty: "advanced",
    estimatedTime: "45-60 minutes",
    fields: [
      { name: "complainantName", label: "Your Name", type: "text", required: true },
      { name: "complainantAddress", label: "Your Address", type: "textarea", required: true },
      { name: "complainantPhone", label: "Phone Number", type: "text", required: true },
      { name: "complainantEmail", label: "Email Address", type: "email", required: true },
      { name: "incidentDate", label: "Date of Incident", type: "date", required: true },
      { name: "incidentTime", label: "Time of Incident", type: "time", required: true },
      { name: "incidentLocation", label: "Location of Incident", type: "text", required: true },
      { name: "officerName", label: "Officer Name(s)", type: "text", required: false },
      { name: "officerBadge", label: "Badge Number(s)", type: "text", required: false },
      { name: "officerDepartment", label: "Police Department", type: "text", required: true },
      { name: "misconductType", label: "Type of Misconduct", type: "select", options: ["Excessive Force", "False Arrest", "Illegal Search", "Racial Profiling", "Verbal Abuse", "Sexual Misconduct", "Other"], required: true },
      { name: "description", label: "Detailed Description", type: "textarea", required: true },
      { name: "injuries", label: "Injuries Sustained", type: "textarea", required: false },
      { name: "witnesses", label: "Witnesses", type: "textarea", required: false },
      { name: "evidence", label: "Evidence Available", type: "textarea", required: false },
      { name: "medicalTreatment", label: "Medical Treatment Received", type: "textarea", required: false },
      { name: "requestedAction", label: "Requested Action", type: "textarea", required: true }
    ],
    template: `[DATE]

INTERNAL AFFAIRS DIVISION
[OFFICER_DEPARTMENT]

POLICE MISCONDUCT COMPLAINT

COMPLAINANT INFORMATION:
Name: [COMPLAINANT_NAME]
Address: [COMPLAINANT_ADDRESS]
Phone: [COMPLAINANT_PHONE]
Email: [COMPLAINANT_EMAIL]

INCIDENT DETAILS:
Date: [INCIDENT_DATE]
Time: [INCIDENT_TIME]
Location: [INCIDENT_LOCATION]

OFFICER INFORMATION:
Name(s): [OFFICER_NAME]
Badge Number(s): [OFFICER_BADGE]
Department: [OFFICER_DEPARTMENT]

MISCONDUCT DETAILS:
Type of Misconduct: [MISCONDUCT_TYPE]

DESCRIPTION OF INCIDENT:
[DESCRIPTION]

INJURIES SUSTAINED:
[INJURIES]

WITNESSES:
[WITNESSES]

EVIDENCE AVAILABLE:
[EVIDENCE]

MEDICAL TREATMENT:
[MEDICAL_TREATMENT]

REQUESTED ACTION:
[REQUESTED_ACTION]

I believe the above-described conduct constitutes police misconduct and violates my civil rights. I request a thorough investigation of this matter and appropriate disciplinary action against the officer(s) involved.

Sincerely,
[COMPLAINANT_NAME]`
  },
  {
    id: "5",
    name: "Voting Rights Complaint",
    description: "Complaint regarding voting rights violations or election irregularities",
    category: "voting_rights",
    difficulty: "intermediate",
    estimatedTime: "20-35 minutes",
    fields: [
      { name: "complainantName", label: "Your Name", type: "text", required: true },
      { name: "complainantAddress", label: "Your Address", type: "textarea", required: true },
      { name: "complainantPhone", label: "Phone Number", type: "text", required: true },
      { name: "complainantEmail", label: "Email Address", type: "email", required: true },
      { name: "electionDate", label: "Election Date", type: "date", required: true },
      { name: "pollingLocation", label: "Polling Location", type: "text", required: true },
      { name: "jurisdiction", label: "Jurisdiction (City/County/State)", type: "text", required: true },
      { name: "violationType", label: "Type of Violation", type: "select", options: ["Voter Intimidation", "Poll Worker Misconduct", "Accessibility Issues", "Long Wait Times", "Equipment Malfunction", "Registration Problems", "ID Requirements"], required: true },
      { name: "description", label: "Detailed Description", type: "textarea", required: true },
      { name: "requestedAction", label: "Requested Action", type: "textarea", required: true }
    ],
    template: `[DATE]

ELECTION PROTECTION HOTLINE / STATE ELECTIONS OFFICE
[JURISDICTION]

VOTING RIGHTS COMPLAINT

COMPLAINANT INFORMATION:
Name: [COMPLAINANT_NAME]
Address: [COMPLAINANT_ADDRESS]
Phone: [COMPLAINANT_PHONE]
Email: [COMPLAINANT_EMAIL]

ELECTION DETAILS:
Election Date: [ELECTION_DATE]
Polling Location: [POLLING_LOCATION]
Jurisdiction: [JURISDICTION]

VIOLATION DETAILS:
Type of Violation: [VIOLATION_TYPE]

DESCRIPTION OF INCIDENT:
[DESCRIPTION]

REQUESTED ACTION:
[REQUESTED_ACTION]

I believe my voting rights have been violated. I request that this matter be investigated and appropriate action be taken to ensure voting rights are protected.

Sincerely,
[COMPLAINANT_NAME]`
  }
];

// Document generation system
const generateDocument = (template: any, formData: any) => {
  let content = template.template;
  
  // Replace placeholders with form data
  Object.keys(formData).forEach(key => {
    const placeholder = `[${key.toUpperCase()}]`;
    const value = formData[key] || '';
    content = content.replace(new RegExp(placeholder, 'g'), value);
  });
  
  // Replace current date
  content = content.replace(/\[DATE\]/g, new Date().toLocaleDateString());
  content = content.replace(/\[CURRENT_DATE\]/g, new Date().toLocaleDateString());
  
  return content;
};

const downloadDocument = (content: string, filename: string, format: string) => {
  if (format === 'txt') {
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${filename}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  } else if (format === 'pdf') {
    // For PDF generation, we'll create a formatted text file that can be easily converted
    const formattedContent = `
DOCUMENT GENERATED BY CIVIL RIGHTS TOOL
Generated on: ${new Date().toLocaleString()}

${content}

---
This document was generated using the Civil Rights Tool document generator.
For assistance with filing or legal advice, please consult with an attorney.
`;
    const blob = new Blob([formattedContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${filename}_formatted.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast.info("PDF generation requires additional software. Downloaded formatted text file instead.");
  }
};

const Documents = () => {
  const [selectedTemplate, setSelectedTemplate] = useState<any>(null);
  const [formData, setFormData] = useState<{ [key: string]: any }>({});
  const [generatedDocument, setGeneratedDocument] = useState<string>("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [difficultyFilter, setDifficultyFilter] = useState("all");
  const [showPreview, setShowPreview] = useState(false);
  const [savedDocuments, setSavedDocuments] = useState<any[]>([]);

  // Load saved documents from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('civilRightsSavedDocuments');
    if (saved) {
      setSavedDocuments(JSON.parse(saved));
    }
  }, []);

  const filteredTemplates = documentTemplates.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === "all" || template.category === categoryFilter;
    const matchesDifficulty = difficultyFilter === "all" || template.difficulty === difficultyFilter;
    
    return matchesSearch && matchesCategory && matchesDifficulty;
  });

  const handleTemplateSelect = (template: any) => {
    setSelectedTemplate(template);
    setFormData({});
    setGeneratedDocument("");
    setShowPreview(false);
  };

  const handleInputChange = (fieldName: string, value: any) => {
    setFormData(prev => ({
      ...prev,
      [fieldName]: value
    }));
  };

  const handleGenerateDocument = () => {
    if (!selectedTemplate) return;
    
    // Validate required fields
    const requiredFields = selectedTemplate.fields.filter((field: any) => field.required);
    const missingFields = requiredFields.filter((field: any) => !formData[field.name] || formData[field.name].trim() === '');
    
    if (missingFields.length > 0) {
      toast.error(`Please fill in all required fields: ${missingFields.map((f: any) => f.label).join(', ')}`);
      return;
    }
    
    setIsGenerating(true);
    
    setTimeout(() => {
      const generated = generateDocument(selectedTemplate, formData);
      setGeneratedDocument(generated);
      setShowPreview(true);
      setIsGenerating(false);
      toast.success("Document generated successfully!");
    }, 1000);
  };

  const handleDownloadDocument = (format: string) => {
    if (!generatedDocument || !selectedTemplate) return;
    
    const filename = `${selectedTemplate.name.replace(/\\s+/g, '_')}_${Date.now()}`;
    downloadDocument(generatedDocument, filename, format);
    toast.success(`Document downloaded as ${format.toUpperCase()}`);
  };

  const handleSaveDocument = () => {
    if (!generatedDocument || !selectedTemplate) return;
    
    const documentToSave = {
      id: Date.now().toString(),
      templateId: selectedTemplate.id,
      templateName: selectedTemplate.name,
      generatedContent: generatedDocument,
      formData: formData,
      createdAt: new Date().toISOString(),
      filename: `${selectedTemplate.name.replace(/\\s+/g, '_')}_${Date.now()}`
    };
    
    const updatedSaved = [...savedDocuments, documentToSave];
    setSavedDocuments(updatedSaved);
    localStorage.setItem('civilRightsSavedDocuments', JSON.stringify(updatedSaved));
    toast.success("Document saved successfully!");
  };

  const handleCopyToClipboard = () => {
    if (!generatedDocument) return;
    
    navigator.clipboard.writeText(generatedDocument).then(() => {
      toast.success("Document copied to clipboard!");
    }).catch(() => {
      toast.error("Failed to copy to clipboard");
    });
  };

  const handlePreviewDocument = () => {
    if (!generatedDocument) {
      handleGenerateDocument();
    } else {
      setShowPreview(true);
    }
  };

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      complaints: "bg-blue-100 text-blue-800",
      employment: "bg-green-100 text-green-800",
      housing: "bg-purple-100 text-purple-800",
      police_accountability: "bg-red-100 text-red-800",
      voting_rights: "bg-orange-100 text-orange-800",
      first_amendment: "bg-yellow-100 text-yellow-800"
    };
    return colors[category] || "bg-gray-100 text-gray-800";
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "beginner":
        return "bg-green-100 text-green-800";
      case "intermediate":
        return "bg-yellow-100 text-yellow-800";
      case "advanced":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const categories = [
    { value: "all", label: "All Categories" },
    { value: "complaints", label: "Complaints" },
    { value: "employment", label: "Employment" },
    { value: "housing", label: "Housing" },
    { value: "police_accountability", label: "Police Accountability" },
    { value: "voting_rights", label: "Voting Rights" },
    { value: "first_amendment", label: "First Amendment" }
  ];

  const difficulties = [
    { value: "all", label: "All Difficulties" },
    { value: "beginner", label: "Beginner" },
    { value: "intermediate", label: "Intermediate" },
    { value: "advanced", label: "Advanced" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <Navigation />
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Document Generator</h1>
          <p className="text-lg text-gray-600">
            Generate professional civil rights documents with our comprehensive template system
          </p>
        </div>

        <Tabs defaultValue="templates" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="templates">Templates</TabsTrigger>
            <TabsTrigger value="generator">Document Generator</TabsTrigger>
            <TabsTrigger value="saved">Saved Documents</TabsTrigger>
          </TabsList>

          <TabsContent value="templates" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Document Templates</CardTitle>
                <CardDescription>
                  Choose from our collection of professionally crafted civil rights document templates
                </CardDescription>
              </CardHeader>
              <CardContent>
                {/* Search and Filters */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Search templates..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  
                  <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Categories" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((cat) => (
                        <SelectItem key={cat.value} value={cat.value}>
                          {cat.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  
                  <Select value={difficultyFilter} onValueChange={setDifficultyFilter}>
                    <SelectTrigger>
                      <SelectValue placeholder="All Difficulties" />
                    </SelectTrigger>
                    <SelectContent>
                      {difficulties.map((diff) => (
                        <SelectItem key={diff.value} value={diff.value}>
                          {diff.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Template Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredTemplates.map((template) => (
                    <Card key={template.id} className="hover:shadow-lg transition-shadow duration-200">
                      <CardHeader>
                        <div className="flex items-start justify-between mb-2">
                          <Badge className={getCategoryColor(template.category)}>
                            {template.category.replace('_', ' ').toUpperCase()}
                          </Badge>
                          <Badge className={getDifficultyColor(template.difficulty)}>
                            {template.difficulty}
                          </Badge>
                        </div>
                        <CardTitle className="text-lg">{template.name}</CardTitle>
                        <CardDescription>{template.description}</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <Calendar className="h-4 w-4" />
                            <span>Est. Time: {template.estimatedTime}</span>
                          </div>
                          
                          <div className="flex items-center gap-2 text-sm text-gray-600">
                            <FileText className="h-4 w-4" />
                            <span>{template.fields.length} fields to complete</span>
                          </div>
                          
                          <Button 
                            className="w-full" 
                            onClick={() => handleTemplateSelect(template)}
                          >
                            <Plus className="h-4 w-4 mr-2" />
                            Use Template
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {filteredTemplates.length === 0 && (
                  <div className="text-center py-8">
                    <Search className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">No templates found</h3>
                    <p className="text-gray-600">Try adjusting your search criteria or filters</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="generator" className="space-y-6">
            {selectedTemplate ? (
              <>
                <Card>
                  <CardHeader>
                    <CardTitle>Generate Document: {selectedTemplate.name}</CardTitle>
                    <CardDescription>
                      {selectedTemplate.description} - Estimated time: {selectedTemplate.estimatedTime}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Form Fields */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {selectedTemplate.fields.map((field: any) => (
                        <div key={field.name} className="space-y-2">
                          <label className="text-sm font-medium">
                            {field.label}
                            {field.required && <span className="text-red-500 ml-1">*</span>}
                          </label>
                          
                          {field.type === "select" ? (
                            <Select 
                              value={formData[field.name] || ""} 
                              onValueChange={(value) => handleInputChange(field.name, value)}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder={`Select ${field.label.toLowerCase()}`} />
                              </SelectTrigger>
                              <SelectContent>
                                {field.options.map((option: string) => (
                                  <SelectItem key={option} value={option}>
                                    {option}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          ) : field.type === "textarea" ? (
                            <Textarea
                              placeholder={`Enter ${field.label.toLowerCase()}`}
                              value={formData[field.name] || ""}
                              onChange={(e) => handleInputChange(field.name, e.target.value)}
                              rows={4}
                            />
                          ) : field.type === "date" ? (
                            <Input
                              type="date"
                              value={formData[field.name] || ""}
                              onChange={(e) => handleInputChange(field.name, e.target.value)}
                            />
                          ) : (
                            <Input
                              type={field.type}
                              placeholder={`Enter ${field.label.toLowerCase()}`}
                              value={formData[field.name] || ""}
                              onChange={(e) => handleInputChange(field.name, e.target.value)}
                            />
                          )}
                        </div>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap gap-3">
                      <Button onClick={handleGenerateDocument} disabled={isGenerating}>
                        {isGenerating ? (
                          <>
                            <FileText className="h-4 w-4 mr-2 animate-pulse" />
                            Generating...
                          </>
                        ) : (
                          <>
                            <FileText className="h-4 w-4 mr-2" />
                            Generate Document
                          </>
                        )}
                      </Button>
                      
                      <Button variant="outline" onClick={handlePreviewDocument}>
                        <Eye className="h-4 w-4 mr-2" />
                        Preview
                      </Button>
                      
                      <Button variant="outline" onClick={handleSaveDocument}>
                        <Save className="h-4 w-4 mr-2" />
                        Save
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Document Preview */}
                {showPreview && generatedDocument && (
                  <Card>
                    <CardHeader>
                      <div className="flex items-center justify-between">
                        <CardTitle>Document Preview</CardTitle>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" onClick={handleCopyToClipboard}>
                            <Copy className="h-4 w-4 mr-2" />
                            Copy
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => handleDownloadDocument('txt')}>
                            <Download className="h-4 w-4 mr-2" />
                            Download TXT
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => handleDownloadDocument('pdf')}>
                            <FileText className="h-4 w-4 mr-2" />
                            Download PDF
                          </Button>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="bg-gray-50 p-4 rounded-lg border max-h-96 overflow-y-auto">
                        <pre className="whitespace-pre-wrap text-sm font-mono">{generatedDocument}</pre>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </>
            ) : (
              <Card>
                <CardContent className="py-8">
                  <div className="text-center">
                    <FileText className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">No Template Selected</h3>
                    <p className="text-gray-600 mb-4">Please select a template from the Templates tab to begin generating documents</p>
                    <Button onClick={() => document.querySelector('[data-value="templates"]')?.click()}>
                      Browse Templates
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="saved" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Saved Documents</CardTitle>
                <CardDescription>
                  Access your previously generated and saved documents
                </CardDescription>
              </CardHeader>
              <CardContent>
                {savedDocuments.length === 0 ? (
                  <div className="text-center py-8">
                    <Save className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">No Saved Documents</h3>
                    <p className="text-gray-600">Generated documents will appear here after you save them</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {savedDocuments.map((doc) => (
                      <Card key={doc.id} className="bg-gray-50">
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between">
                            <div>
                              <h4 className="font-semibold text-gray-900">{doc.templateName}</h4>
                              <p className="text-sm text-gray-600">
                                Created: {new Date(doc.createdAt).toLocaleDateString()}
                              </p>
                            </div>
                            <div className="flex gap-2">
                              <Button size="sm" variant="outline" onClick={() => {
                                setGeneratedDocument(doc.generatedContent);
                                setFormData(doc.formData);
                                setSelectedTemplate(documentTemplates.find(t => t.id === doc.templateId));
                                document.querySelector('[data-value="generator"]')?.click();
                              }}>
                                <Eye className="h-4 w-4 mr-2" />
                                View
                              </Button>
                              <Button size="sm" variant="outline" onClick={() => {
                                navigator.clipboard.writeText(doc.generatedContent);
                                toast.success("Document copied to clipboard!");
                              }}>
                                <Copy className="h-4 w-4 mr-2" />
                                Copy
                              </Button>
                              <Button size="sm" variant="outline" onClick={() => {
                                const blob = new Blob([doc.generatedContent], { type: 'text/plain' });
                                const url = URL.createObjectURL(blob);
                                const a = document.createElement('a');
                                a.href = url;
                                a.download = `${doc.filename}.txt`;
                                document.body.appendChild(a);
                                a.click();
                                document.body.removeChild(a);
                                URL.revokeObjectURL(url);
                              }}>
                                <Download className="h-4 w-4 mr-2" />
                                Download
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Documents;