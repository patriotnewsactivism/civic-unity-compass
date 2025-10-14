import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { toast } from 'sonner';
import {
  Briefcase, Plus, Calendar, Clock, Users, FileText, AlertTriangle,
  CheckCircle, Circle, ArrowRight, MapPin, Phone, Mail, Upload,
  Crown, Lock, Star, Eye, Edit, Trash2, Filter, Search
} from 'lucide-react';

interface CaseFile {
  id: string;
  title: string;
  description: string;
  status: 'open' | 'investigating' | 'legal_review' | 'resolved' | 'closed';
  priority: 'low' | 'medium' | 'high' | 'critical';
  type: 'discrimination' | 'police_misconduct' | 'voting_rights' | 'housing' | 'employment' | 'other';
  dateCreated: string;
  dateUpdated: string;
  assignedTo: string[];
  location: {
    address: string;
    city: string;
    state: string;
  };
  plaintiff: {
    name: string;
    email: string;
    phone: string;
  };
  attorney: {
    name: string;
    firm: string;
    email: string;
  };
  timeline: TimelineEvent[];
  documents: Document[];
  notes: Note[];
  tags: string[];
}

interface TimelineEvent {
  id: string;
  type: 'incident' | 'filing' | 'meeting' | 'hearing' | 'decision' | 'communication';
  title: string;
  description: string;
  date: string;
  attendees?: string[];
  outcome?: string;
  documents?: string[];
}

interface Document {
  id: string;
  name: string;
  type: 'complaint' | 'evidence' | 'correspondence' | 'legal_brief' | 'report' | 'other';
  uploadDate: string;
  size: string;
  uploadedBy: string;
}

interface Note {
  id: string;
  content: string;
  author: string;
  date: string;
  isPrivate: boolean;
}

const CaseManagement = ({ isPremium = false }) => {
  const [cases, setCases] = useState<CaseFile[]>([]);
  const [selectedCase, setSelectedCase] = useState<CaseFile | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [newCase, setNewCase] = useState<Partial<CaseFile>>({
    title: '',
    description: '',
    type: 'discrimination',
    priority: 'medium',
    location: { address: '', city: '', state: '' },
    plaintiff: { name: '', email: '', phone: '' },
    attorney: { name: '', firm: '', email: '' }
  });

  useEffect(() => {
    // Load mock cases
    const mockCases: CaseFile[] = [
      {
        id: 'case_001',
        title: 'Employment Discrimination - Tech Company',
        description: 'Systematic bias in hiring practices at major tech company, affecting minority candidates.',
        status: 'investigating',
        priority: 'high',
        type: 'employment',
        dateCreated: '2024-01-15T10:00:00Z',
        dateUpdated: '2024-02-20T14:30:00Z',
        assignedTo: ['Sarah Johnson', 'Michael Chen'],
        location: {
          address: '1 Hacker Way',
          city: 'Menlo Park',
          state: 'CA'
        },
        plaintiff: {
          name: 'John Smith',
          email: 'john.smith@email.com',
          phone: '(555) 123-4567'
        },
        attorney: {
          name: 'Sarah Johnson',
          firm: 'Johnson & Associates',
          email: 'sarah@johnson-law.com'
        },
        timeline: [
          {
            id: 'timeline_001',
            type: 'incident',
            title: 'Initial Complaint Filed',
            description: 'Client reported discriminatory hiring practices',
            date: '2024-01-15T10:00:00Z'
          },
          {
            id: 'timeline_002',
            type: 'communication',
            title: 'Initial Client Interview',
            description: 'Detailed interview conducted to gather evidence',
            date: '2024-01-20T14:00:00Z',
            attendees: ['Sarah Johnson', 'John Smith']
          },
          {
            id: 'timeline_003',
            type: 'filing',
            title: 'EEOC Complaint Filed',
            description: 'Formal complaint submitted to Equal Employment Opportunity Commission',
            date: '2024-02-01T09:00:00Z'
          }
        ],
        documents: [
          {
            id: 'doc_001',
            name: 'Initial_Complaint.pdf',
            type: 'complaint',
            uploadDate: '2024-01-15T10:00:00Z',
            size: '2.4 MB',
            uploadedBy: 'Sarah Johnson'
          },
          {
            id: 'doc_002',
            name: 'Interview_Notes.docx',
            type: 'report',
            uploadDate: '2024-01-20T15:00:00Z',
            size: '1.2 MB',
            uploadedBy: 'Sarah Johnson'
          }
        ],
        notes: [
          {
            id: 'note_001',
            content: 'Client has strong evidence of pattern discrimination. Need to gather more comparative data.',
            author: 'Sarah Johnson',
            date: '2024-01-20T15:30:00Z',
            isPrivate: true
          }
        ],
        tags: ['employment', 'discrimination', 'tech_industry', 'hiring_bias']
      },
      {
        id: 'case_002',
        title: 'Police Misconduct - Traffic Stop',
        description: 'Excessive force used during routine traffic stop, civil rights violation.',
        status: 'legal_review',
        priority: 'critical',
        type: 'police_misconduct',
        dateCreated: '2024-02-10T16:00:00Z',
        dateUpdated: '2024-02-25T11:00:00Z',
        assignedTo: ['David Wilson'],
        location: {
          address: 'Main St & 5th Ave',
          city: 'Los Angeles',
          state: 'CA'
        },
        plaintiff: {
          name: 'Maria Rodriguez',
          email: 'maria.rodriguez@email.com',
          phone: '(555) 987-6543'
        },
        attorney: {
          name: 'David Wilson',
          firm: 'Civil Rights Legal Group',
          email: 'dwilson@crlg.org'
        },
        timeline: [
          {
            id: 'timeline_004',
            type: 'incident',
            title: 'Traffic Stop Incident',
            description: 'Client subjected to excessive force during routine traffic stop',
            date: '2024-02-10T16:00:00Z'
          },
          {
            id: 'timeline_005',
            type: 'communication',
            title: 'Medical Records Obtained',
            description: 'Hospital records documenting injuries sustained',
            date: '2024-02-15T10:00:00Z'
          }
        ],
        documents: [
          {
            id: 'doc_003',
            name: 'Medical_Report.pdf',
            type: 'evidence',
            uploadDate: '2024-02-15T10:30:00Z',
            size: '3.1 MB',
            uploadedBy: 'David Wilson'
          }
        ],
        notes: [],
        tags: ['police_misconduct', 'excessive_force', 'traffic_stop', 'civil_rights']
      }
    ];

    setCases(mockCases);
  }, []);

  const filteredCases = cases.filter(case_ => {
    const matchesSearch = !searchQuery ||
      case_.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      case_.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      case_.plaintiff.name.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus = statusFilter === 'all' || case_.status === statusFilter;
    const matchesPriority = priorityFilter === 'all' || case_.priority === priorityFilter;

    return matchesSearch && matchesStatus && matchesPriority;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open': return 'bg-blue-500';
      case 'investigating': return 'bg-yellow-500';
      case 'legal_review': return 'bg-purple-500';
      case 'resolved': return 'bg-green-500';
      case 'closed': return 'bg-gray-500';
      default: return 'bg-gray-400';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'critical': return 'bg-red-600';
      case 'high': return 'bg-red-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-400';
    }
  };

  const getTimelineIcon = (type: string) => {
    switch (type) {
      case 'incident': return AlertTriangle;
      case 'filing': return FileText;
      case 'meeting': return Users;
      case 'hearing': return Scale;
      case 'decision': return CheckCircle;
      case 'communication': return Mail;
      default: return Circle;
    }
  };

  const createCase = () => {
    if (!isPremium) {
      toast.error('Premium subscription required for case management');
      return;
    }

    const caseData: CaseFile = {
      id: `case_${Date.now()}`,
      title: newCase.title || '',
      description: newCase.description || '',
      status: 'open',
      priority: newCase.priority || 'medium',
      type: newCase.type || 'discrimination',
      dateCreated: new Date().toISOString(),
      dateUpdated: new Date().toISOString(),
      assignedTo: [],
      location: newCase.location || { address: '', city: '', state: '' },
      plaintiff: newCase.plaintiff || { name: '', email: '', phone: '' },
      attorney: newCase.attorney || { name: '', firm: '', email: '' },
      timeline: [{
        id: `timeline_${Date.now()}`,
        type: 'incident',
        title: 'Case Created',
        description: 'New case file opened and initial information recorded',
        date: new Date().toISOString()
      }],
      documents: [],
      notes: [],
      tags: []
    };

    setCases(prev => [caseData, ...prev]);
    setIsCreateModalOpen(false);
    setNewCase({});
    toast.success('New case created successfully');
  };

  if (!isPremium) {
    return (
      <Card className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 backdrop-blur-sm z-10" />
        <div className="absolute inset-0 flex items-center justify-center z-20">
          <div className="text-center p-8">
            <Crown className="w-16 h-16 mx-auto mb-4 text-primary" />
            <h3 className="text-2xl font-bold mb-2">Professional Case Management</h3>
            <p className="text-muted-foreground mb-4 max-w-md">
              Comprehensive case tracking with timeline management, document storage,
              client communication tools, and automated workflow features.
            </p>
            <div className="grid grid-cols-2 gap-2 mb-4 text-sm">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span>Case Timeline</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span>Document Storage</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span>Client Portal</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span>Team Collaboration</span>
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
          <CardTitle>Case Management System</CardTitle>
          <CardDescription>Professional case tracking and workflow management</CardDescription>
        </CardHeader>
        <CardContent className="blur-sm">
          <div className="grid md:grid-cols-3 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="text-center">
                  <Briefcase className="w-8 h-8 mx-auto mb-2" />
                  <div className="text-2xl font-bold">24</div>
                  <div className="text-sm text-muted-foreground">Active Cases</div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="text-center">
                  <Clock className="w-8 h-8 mx-auto mb-2" />
                  <div className="text-2xl font-bold">156</div>
                  <div className="text-sm text-muted-foreground">Timeline Events</div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="text-center">
                  <CheckCircle className="w-8 h-8 mx-auto mb-2" />
                  <div className="text-2xl font-bold">12</div>
                  <div className="text-sm text-muted-foreground">Resolved Cases</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <Briefcase className="w-8 h-8" />
            Case Management System
            <Badge className="bg-gradient-to-r from-primary to-accent text-white">
              <Crown className="w-3 h-3 mr-1" />
              Premium
            </Badge>
          </h1>
          <p className="text-muted-foreground">
            Professional case tracking and workflow management for civil rights cases
          </p>
        </div>
        <Dialog open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="w-4 h-4" />
              New Case
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create New Case</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="case-title">Case Title *</Label>
                <Input
                  id="case-title"
                  value={newCase.title || ''}
                  onChange={(e) => setNewCase(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="Brief description of the case"
                />
              </div>
              <div>
                <Label htmlFor="case-description">Description</Label>
                <Textarea
                  id="case-description"
                  value={newCase.description || ''}
                  onChange={(e) => setNewCase(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Detailed case description..."
                  rows={3}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label>Case Type</Label>
                  <Select
                    value={newCase.type}
                    onValueChange={(value: any) => setNewCase(prev => ({ ...prev, type: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="discrimination">Discrimination</SelectItem>
                      <SelectItem value="police_misconduct">Police Misconduct</SelectItem>
                      <SelectItem value="voting_rights">Voting Rights</SelectItem>
                      <SelectItem value="housing">Housing</SelectItem>
                      <SelectItem value="employment">Employment</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Priority</Label>
                  <Select
                    value={newCase.priority}
                    onValueChange={(value: any) => setNewCase(prev => ({ ...prev, priority: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="critical">Critical</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="plaintiff-name">Plaintiff Name</Label>
                  <Input
                    id="plaintiff-name"
                    value={newCase.plaintiff?.name || ''}
                    onChange={(e) => setNewCase(prev => ({
                      ...prev,
                      plaintiff: { ...prev.plaintiff, name: e.target.value } as any
                    }))}
                  />
                </div>
                <div>
                  <Label htmlFor="plaintiff-email">Email</Label>
                  <Input
                    id="plaintiff-email"
                    type="email"
                    value={newCase.plaintiff?.email || ''}
                    onChange={(e) => setNewCase(prev => ({
                      ...prev,
                      plaintiff: { ...prev.plaintiff, email: e.target.value } as any
                    }))}
                  />
                </div>
                <div>
                  <Label htmlFor="plaintiff-phone">Phone</Label>
                  <Input
                    id="plaintiff-phone"
                    value={newCase.plaintiff?.phone || ''}
                    onChange={(e) => setNewCase(prev => ({
                      ...prev,
                      plaintiff: { ...prev.plaintiff, phone: e.target.value } as any
                    }))}
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setIsCreateModalOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={createCase}>Create Case</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Overview */}
      <div className="grid md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total Cases</p>
                <p className="text-2xl font-bold">{cases.length}</p>
              </div>
              <Briefcase className="w-8 h-8 text-primary" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Active Cases</p>
                <p className="text-2xl font-bold text-blue-600">
                  {cases.filter(c => ['open', 'investigating'].includes(c.status)).length}
                </p>
              </div>
              <Clock className="w-8 h-8 text-blue-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Critical Priority</p>
                <p className="text-2xl font-bold text-red-600">
                  {cases.filter(c => c.priority === 'critical').length}
                </p>
              </div>
              <AlertTriangle className="w-8 h-8 text-red-600" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Resolved</p>
                <p className="text-2xl font-bold text-green-600">
                  {cases.filter(c => c.status === 'resolved').length}
                </p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card>
        <CardHeader>
          <CardTitle>Case Filters</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4 items-end">
            <div className="flex-1">
              <Label htmlFor="search">Search Cases</Label>
              <div className="relative">
                <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                <Input
                  id="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by title, description, or plaintiff name..."
                  className="pl-10"
                />
              </div>
            </div>
            <div>
              <Label>Status</Label>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="open">Open</SelectItem>
                  <SelectItem value="investigating">Investigating</SelectItem>
                  <SelectItem value="legal_review">Legal Review</SelectItem>
                  <SelectItem value="resolved">Resolved</SelectItem>
                  <SelectItem value="closed">Closed</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label>Priority</Label>
              <Select value={priorityFilter} onValueChange={setPriorityFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All</SelectItem>
                  <SelectItem value="critical">Critical</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="low">Low</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Cases List */}
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Case Files ({filteredCases.length})</h2>
          {filteredCases.map((case_) => (
            <Card
              key={case_.id}
              className={`cursor-pointer transition-all hover:shadow-md ${
                selectedCase?.id === case_.id ? 'ring-2 ring-primary' : ''
              }`}
              onClick={() => setSelectedCase(case_)}
            >
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="font-semibold mb-1">{case_.title}</h3>
                    <p className="text-sm text-muted-foreground mb-2 line-clamp-2">
                      {case_.description}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <Badge className={`${getPriorityColor(case_.priority)} text-white text-xs`}>
                      {case_.priority}
                    </Badge>
                    <Badge className={`${getStatusColor(case_.status)} text-white text-xs`}>
                      {case_.status.replace('_', ' ')}
                    </Badge>
                  </div>
                </div>

                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      <span>{case_.plaintiff.name}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      <span>{case_.location.city}, {case_.location.state}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{new Date(case_.dateUpdated).toLocaleDateString()}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Case Details */}
        <div className="sticky top-6">
          {selectedCase ? (
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-lg">{selectedCase.title}</CardTitle>
                    <CardDescription>
                      Created {new Date(selectedCase.dateCreated).toLocaleDateString()}
                    </CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Badge className={`${getPriorityColor(selectedCase.priority)} text-white`}>
                      {selectedCase.priority}
                    </Badge>
                    <Badge className={`${getStatusColor(selectedCase.status)} text-white`}>
                      {selectedCase.status.replace('_', ' ')}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="overview" className="w-full">
                  <TabsList className="grid w-full grid-cols-4">
                    <TabsTrigger value="overview">Overview</TabsTrigger>
                    <TabsTrigger value="timeline">Timeline</TabsTrigger>
                    <TabsTrigger value="documents">Documents</TabsTrigger>
                    <TabsTrigger value="notes">Notes</TabsTrigger>
                  </TabsList>

                  <TabsContent value="overview" className="space-y-4">
                    <div>
                      <h4 className="font-semibold mb-2">Description</h4>
                      <p className="text-sm text-muted-foreground">{selectedCase.description}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-semibold mb-2">Plaintiff</h4>
                        <div className="space-y-1 text-sm">
                          <div className="flex items-center gap-2">
                            <Users className="w-4 h-4" />
                            {selectedCase.plaintiff.name}
                          </div>
                          <div className="flex items-center gap-2">
                            <Mail className="w-4 h-4" />
                            {selectedCase.plaintiff.email}
                          </div>
                          <div className="flex items-center gap-2">
                            <Phone className="w-4 h-4" />
                            {selectedCase.plaintiff.phone}
                          </div>
                        </div>
                      </div>

                      <div>
                        <h4 className="font-semibold mb-2">Attorney</h4>
                        <div className="space-y-1 text-sm">
                          <div>{selectedCase.attorney.name}</div>
                          <div className="text-muted-foreground">{selectedCase.attorney.firm}</div>
                          <div className="flex items-center gap-2">
                            <Mail className="w-4 h-4" />
                            {selectedCase.attorney.email}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h4 className="font-semibold mb-2">Location</h4>
                      <div className="flex items-center gap-2 text-sm">
                        <MapPin className="w-4 h-4" />
                        <span>
                          {selectedCase.location.address}, {selectedCase.location.city}, {selectedCase.location.state}
                        </span>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="timeline" className="space-y-4">
                    <div className="space-y-4 max-h-96 overflow-y-auto">
                      {selectedCase.timeline.map((event, index) => {
                        const IconComponent = getTimelineIcon(event.type);
                        const isLast = index === selectedCase.timeline.length - 1;

                        return (
                          <div key={event.id} className="flex gap-3">
                            <div className="flex flex-col items-center">
                              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                                <IconComponent className="w-4 h-4 text-primary" />
                              </div>
                              {!isLast && <div className="w-px h-6 bg-border mt-2" />}
                            </div>
                            <div className="flex-1 pb-6">
                              <div className="flex items-center gap-2 mb-1">
                                <h4 className="font-medium text-sm">{event.title}</h4>
                                <Badge variant="outline" className="text-xs capitalize">
                                  {event.type.replace('_', ' ')}
                                </Badge>
                              </div>
                              <p className="text-xs text-muted-foreground mb-1">
                                {event.description}
                              </p>
                              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                                <Calendar className="w-3 h-3" />
                                {new Date(event.date).toLocaleString()}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </TabsContent>

                  <TabsContent value="documents" className="space-y-4">
                    <div className="space-y-2">
                      {selectedCase.documents.map((doc) => (
                        <div key={doc.id} className="flex items-center justify-between p-2 border rounded">
                          <div className="flex items-center gap-2">
                            <FileText className="w-4 h-4" />
                            <div>
                              <div className="font-medium text-sm">{doc.name}</div>
                              <div className="text-xs text-muted-foreground">
                                {doc.size} • {new Date(doc.uploadDate).toLocaleDateString()}
                              </div>
                            </div>
                          </div>
                          <Button size="sm" variant="ghost">
                            <Eye className="w-4 h-4" />
                          </Button>
                        </div>
                      ))}
                      <Button variant="outline" className="w-full gap-2">
                        <Upload className="w-4 h-4" />
                        Upload Document
                      </Button>
                    </div>
                  </TabsContent>

                  <TabsContent value="notes" className="space-y-4">
                    <div className="space-y-2 max-h-64 overflow-y-auto">
                      {selectedCase.notes.map((note) => (
                        <div key={note.id} className="p-3 border rounded text-sm">
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-medium">{note.author}</span>
                            <div className="flex items-center gap-2 text-xs text-muted-foreground">
                              {note.isPrivate && <Lock className="w-3 h-3" />}
                              <span>{new Date(note.date).toLocaleDateString()}</span>
                            </div>
                          </div>
                          <p className="text-muted-foreground">{note.content}</p>
                        </div>
                      ))}
                    </div>
                    <Textarea placeholder="Add a new note..." />
                    <Button size="sm">Add Note</Button>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardContent className="p-8 text-center">
                <Briefcase className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-lg font-semibold mb-2">Select a Case</h3>
                <p className="text-muted-foreground">
                  Choose a case from the list to view detailed information, timeline, and documents.
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default CaseManagement;