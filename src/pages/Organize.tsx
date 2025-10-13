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
import { Progress } from "@/components/ui/progress";
import { Calendar } from "@/components/ui/calendar";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { toast } from "sonner";
import {
  Users, Target, Calendar as CalendarIcon, MapPin, Megaphone, DollarSign,
  CheckCircle, Clock, AlertCircle, Plus, Settings, Share, Download,
  Mail, Phone, Globe, Twitter, Facebook, Instagram, MessageCircle,
  FileText, BarChart3, TrendingUp, UserPlus, Vote
} from "lucide-react";

interface Campaign {
  id: string;
  title: string;
  description: string;
  type: 'Protest' | 'Petition' | 'Fundraising' | 'Voter Registration' | 'Community Outreach' | 'Legal Action';
  status: 'Planning' | 'Active' | 'Completed' | 'Paused';
  startDate: string;
  endDate?: string;
  location: string;
  organizer: string;
  participants: number;
  goal: {
    type: 'signatures' | 'attendees' | 'donations' | 'volunteers' | 'voters';
    target: number;
    current: number;
  };
  socialMedia: {
    facebook?: string;
    twitter?: string;
    instagram?: string;
    website?: string;
  };
  budget?: {
    target: number;
    raised: number;
    expenses: { item: string; amount: number; category: string; }[];
  };
  volunteers: {
    total: number;
    active: number;
    needed: number;
    roles: string[];
  };
  tasks: {
    id: string;
    title: string;
    assignee?: string;
    dueDate: string;
    status: 'Todo' | 'In Progress' | 'Completed';
    priority: 'Low' | 'Medium' | 'High' | 'Critical';
  }[];
}

// Mock campaign data
const campaigns: Campaign[] = [
  {
    id: 'camp-001',
    title: 'Justice for All March',
    description: 'Peaceful demonstration for police accountability and criminal justice reform',
    type: 'Protest',
    status: 'Active',
    startDate: '2025-02-15',
    location: 'Washington, DC',
    organizer: 'Civil Rights Coalition',
    participants: 2847,
    goal: { type: 'attendees', target: 5000, current: 2847 },
    socialMedia: {
      facebook: 'https://facebook.com/justiceforallmarch',
      twitter: 'https://twitter.com/justice4allmarch',
      instagram: 'https://instagram.com/justice4allmarch'
    },
    budget: {
      target: 50000,
      raised: 32450,
      expenses: [
        { item: 'Permits and Fees', amount: 2500, category: 'Legal' },
        { item: 'Sound Equipment', amount: 8000, category: 'Equipment' },
        { item: 'Marketing Materials', amount: 3200, category: 'Marketing' },
        { item: 'Transportation', amount: 5500, category: 'Logistics' }
      ]
    },
    volunteers: {
      total: 156,
      active: 98,
      needed: 50,
      roles: ['Security', 'Media Relations', 'Medical Support', 'Logistics', 'Legal Observers']
    },
    tasks: [
      { id: 't1', title: 'File Permit Applications', assignee: 'Legal Team', dueDate: '2025-01-20', status: 'Completed', priority: 'Critical' },
      { id: 't2', title: 'Coordinate with Police', assignee: 'Sarah Johnson', dueDate: '2025-01-25', status: 'In Progress', priority: 'High' },
      { id: 't3', title: 'Set up Media Interviews', assignee: 'Media Team', dueDate: '2025-02-01', status: 'Todo', priority: 'Medium' }
    ]
  },
  {
    id: 'camp-002',
    title: 'Voting Rights Protection Petition',
    description: 'Petition to Congress to strengthen voting rights protections nationwide',
    type: 'Petition',
    status: 'Active',
    startDate: '2025-01-01',
    endDate: '2025-03-31',
    location: 'Nationwide',
    organizer: 'Democracy Now Coalition',
    participants: 87432,
    goal: { type: 'signatures', target: 100000, current: 87432 },
    socialMedia: {
      website: 'https://votingrightsprotection.org',
      twitter: 'https://twitter.com/voterights2025'
    },
    volunteers: {
      total: 234,
      active: 189,
      needed: 100,
      roles: ['Signature Collection', 'Social Media', 'Community Outreach', 'Data Entry']
    },
    tasks: [
      { id: 't4', title: 'Update Petition Website', assignee: 'Tech Team', dueDate: '2025-01-18', status: 'In Progress', priority: 'Medium' },
      { id: 't5', title: 'College Campus Outreach', assignee: 'Student Volunteers', dueDate: '2025-01-30', status: 'Todo', priority: 'High' }
    ]
  }
];

const Organize = () => {
  const [selectedCampaign, setSelectedCampaign] = useState<Campaign | null>(null);
  const [isCreatingCampaign, setIsCreatingCampaign] = useState(false);
  const [newCampaign, setNewCampaign] = useState<Partial<Campaign>>({
    title: '',
    description: '',
    type: 'Petition',
    status: 'Planning',
    location: '',
    organizer: '',
    goal: { type: 'signatures', target: 1000, current: 0 }
  });
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());

  const getStatusColor = (status: Campaign['status']) => {
    switch (status) {
      case 'Active': return 'bg-green-100 text-green-800';
      case 'Planning': return 'bg-blue-100 text-blue-800';
      case 'Completed': return 'bg-gray-100 text-gray-800';
      case 'Paused': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeIcon = (type: Campaign['type']) => {
    switch (type) {
      case 'Protest': return <Megaphone className="h-4 w-4" />;
      case 'Petition': return <FileText className="h-4 w-4" />;
      case 'Fundraising': return <DollarSign className="h-4 w-4" />;
      case 'Voter Registration': return <Vote className="h-4 w-4" />;
      case 'Community Outreach': return <Users className="h-4 w-4" />;
      case 'Legal Action': return <Target className="h-4 w-4" />;
      default: return <Target className="h-4 w-4" />;
    }
  };

  const calculateProgress = (current: number, target: number) => {
    return Math.min((current / target) * 100, 100);
  };

  const createCampaign = () => {
    if (!newCampaign.title || !newCampaign.description) {
      toast.error("Please fill in all required fields");
      return;
    }

    const campaign: Campaign = {
      id: `camp-${Date.now()}`,
      title: newCampaign.title!,
      description: newCampaign.description!,
      type: newCampaign.type as Campaign['type'],
      status: 'Planning',
      startDate: selectedDate?.toISOString().split('T')[0] || new Date().toISOString().split('T')[0],
      location: newCampaign.location || 'TBD',
      organizer: newCampaign.organizer || 'Anonymous',
      participants: 0,
      goal: newCampaign.goal!,
      socialMedia: {},
      volunteers: { total: 0, active: 0, needed: 10, roles: [] },
      tasks: []
    };

    toast.success(`Campaign "${campaign.title}" created successfully!`);
    setIsCreatingCampaign(false);
    setNewCampaign({
      title: '',
      description: '',
      type: 'Petition',
      status: 'Planning',
      location: '',
      organizer: '',
      goal: { type: 'signatures', target: 1000, current: 0 }
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <div className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Community Organizing Hub</h1>
            <p className="text-muted-foreground">
              Plan, manage, and coordinate civil rights campaigns and community actions
            </p>
          </div>

          <Dialog open={isCreatingCampaign} onOpenChange={setIsCreatingCampaign}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                New Campaign
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Create New Campaign</DialogTitle>
                <DialogDescription>
                  Start organizing your community action or civil rights campaign
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-4">
                <div>
                  <Label htmlFor="title">Campaign Title *</Label>
                  <Input
                    id="title"
                    placeholder="Enter campaign title"
                    value={newCampaign.title}
                    onChange={(e) => setNewCampaign(prev => ({ ...prev, title: e.target.value }))}
                  />
                </div>

                <div>
                  <Label htmlFor="description">Description *</Label>
                  <Textarea
                    id="description"
                    placeholder="Describe your campaign goals and objectives"
                    value={newCampaign.description}
                    onChange={(e) => setNewCampaign(prev => ({ ...prev, description: e.target.value }))}
                    rows={3}
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Campaign Type</Label>
                    <Select
                      value={newCampaign.type}
                      onValueChange={(value: Campaign['type']) =>
                        setNewCampaign(prev => ({ ...prev, type: value }))
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Petition">Petition Campaign</SelectItem>
                        <SelectItem value="Protest">Protest/March</SelectItem>
                        <SelectItem value="Fundraising">Fundraising Drive</SelectItem>
                        <SelectItem value="Voter Registration">Voter Registration</SelectItem>
                        <SelectItem value="Community Outreach">Community Outreach</SelectItem>
                        <SelectItem value="Legal Action">Legal Action</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="location">Location</Label>
                    <Input
                      id="location"
                      placeholder="City, State or 'Nationwide'"
                      value={newCampaign.location}
                      onChange={(e) => setNewCampaign(prev => ({ ...prev, location: e.target.value }))}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label>Goal Type</Label>
                    <Select
                      value={newCampaign.goal?.type}
                      onValueChange={(value: any) =>
                        setNewCampaign(prev => ({
                          ...prev,
                          goal: { ...prev.goal!, type: value }
                        }))
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="signatures">Petition Signatures</SelectItem>
                        <SelectItem value="attendees">Event Attendees</SelectItem>
                        <SelectItem value="donations">Fundraising Goal</SelectItem>
                        <SelectItem value="volunteers">Volunteer Recruitment</SelectItem>
                        <SelectItem value="voters">Voter Registration</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="target">Target Number</Label>
                    <Input
                      id="target"
                      type="number"
                      placeholder="1000"
                      value={newCampaign.goal?.target}
                      onChange={(e) => setNewCampaign(prev => ({
                        ...prev,
                        goal: { ...prev.goal!, target: parseInt(e.target.value) || 0 }
                      }))}
                    />
                  </div>
                </div>

                <div>
                  <Label>Start Date</Label>
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={setSelectedDate}
                    className="rounded-md border"
                  />
                </div>

                <div className="flex gap-2 pt-4">
                  <Button onClick={createCampaign} className="flex-1">Create Campaign</Button>
                  <Button variant="outline" onClick={() => setIsCreatingCampaign(false)}>
                    Cancel
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        <Tabs defaultValue="campaigns" className="w-full">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="campaigns">Active Campaigns</TabsTrigger>
            <TabsTrigger value="calendar">Event Calendar</TabsTrigger>
            <TabsTrigger value="volunteers">Volunteer Hub</TabsTrigger>
            <TabsTrigger value="resources">Resources</TabsTrigger>
            <TabsTrigger value="analytics">Campaign Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="campaigns" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {campaigns.map((campaign) => (
                <Card key={campaign.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader className="pb-3">
                    <div className="flex justify-between items-start">
                      <div className="flex items-center gap-2">
                        {getTypeIcon(campaign.type)}
                        <CardTitle className="text-lg">{campaign.title}</CardTitle>
                      </div>
                      <Badge className={getStatusColor(campaign.status)}>
                        {campaign.status}
                      </Badge>
                    </div>
                    <CardDescription className="line-clamp-2">
                      {campaign.description}
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="space-y-4">
                    {/* Progress Section */}
                    <div>
                      <div className="flex justify-between items-center text-sm mb-2">
                        <span className="capitalize">{campaign.goal.type} Progress</span>
                        <span className="font-medium">
                          {campaign.goal.current.toLocaleString()} / {campaign.goal.target.toLocaleString()}
                        </span>
                      </div>
                      <Progress
                        value={calculateProgress(campaign.goal.current, campaign.goal.target)}
                        className="h-2"
                      />
                      <p className="text-xs text-muted-foreground mt-1">
                        {calculateProgress(campaign.goal.current, campaign.goal.target).toFixed(1)}% complete
                      </p>
                    </div>

                    {/* Key Info */}
                    <div className="grid grid-cols-2 gap-3 text-sm">
                      <div className="flex items-center gap-2">
                        <MapPin className="h-3 w-3 text-muted-foreground" />
                        <span className="truncate">{campaign.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Users className="h-3 w-3 text-muted-foreground" />
                        <span>{campaign.participants.toLocaleString()} participants</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <CalendarIcon className="h-3 w-3 text-muted-foreground" />
                        <span>{new Date(campaign.startDate).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <UserPlus className="h-3 w-3 text-muted-foreground" />
                        <span>{campaign.volunteers.active} volunteers</span>
                      </div>
                    </div>

                    {/* Budget (if applicable) */}
                    {campaign.budget && (
                      <div>
                        <div className="flex justify-between items-center text-sm mb-2">
                          <span>Fundraising</span>
                          <span className="font-medium">
                            ${campaign.budget.raised.toLocaleString()} / ${campaign.budget.target.toLocaleString()}
                          </span>
                        </div>
                        <Progress
                          value={(campaign.budget.raised / campaign.budget.target) * 100}
                          className="h-2"
                        />
                      </div>
                    )}

                    {/* Social Media Links */}
                    <div className="flex gap-2">
                      {campaign.socialMedia.facebook && (
                        <Button size="sm" variant="outline" className="h-8 w-8 p-0">
                          <Facebook className="h-3 w-3" />
                        </Button>
                      )}
                      {campaign.socialMedia.twitter && (
                        <Button size="sm" variant="outline" className="h-8 w-8 p-0">
                          <Twitter className="h-3 w-3" />
                        </Button>
                      )}
                      {campaign.socialMedia.instagram && (
                        <Button size="sm" variant="outline" className="h-8 w-8 p-0">
                          <Instagram className="h-3 w-3" />
                        </Button>
                      )}
                      {campaign.socialMedia.website && (
                        <Button size="sm" variant="outline" className="h-8 w-8 p-0">
                          <Globe className="h-3 w-3" />
                        </Button>
                      )}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2 pt-2">
                      <Button size="sm" className="flex-1" onClick={() => setSelectedCampaign(campaign)}>
                        View Details
                      </Button>
                      <Button size="sm" variant="outline">
                        <Share className="h-3 w-3 mr-1" />
                        Share
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Campaign Details Modal */}
            {selectedCampaign && (
              <Dialog open={!!selectedCampaign} onOpenChange={() => setSelectedCampaign(null)}>
                <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                      {getTypeIcon(selectedCampaign.type)}
                      {selectedCampaign.title}
                    </DialogTitle>
                    <DialogDescription>{selectedCampaign.description}</DialogDescription>
                  </DialogHeader>

                  <Tabs defaultValue="overview" className="w-full">
                    <TabsList className="grid w-full grid-cols-4">
                      <TabsTrigger value="overview">Overview</TabsTrigger>
                      <TabsTrigger value="tasks">Tasks</TabsTrigger>
                      <TabsTrigger value="volunteers">Volunteers</TabsTrigger>
                      <TabsTrigger value="analytics">Analytics</TabsTrigger>
                    </TabsList>

                    <TabsContent value="overview" className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <Card>
                          <CardHeader className="pb-3">
                            <CardTitle className="text-base">Campaign Progress</CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-2">
                              <div className="flex justify-between text-sm">
                                <span className="capitalize">{selectedCampaign.goal.type}</span>
                                <span>{selectedCampaign.goal.current} / {selectedCampaign.goal.target}</span>
                              </div>
                              <Progress value={calculateProgress(selectedCampaign.goal.current, selectedCampaign.goal.target)} />
                            </div>
                          </CardContent>
                        </Card>

                        {selectedCampaign.budget && (
                          <Card>
                            <CardHeader className="pb-3">
                              <CardTitle className="text-base">Budget Status</CardTitle>
                            </CardHeader>
                            <CardContent>
                              <div className="space-y-2">
                                <div className="flex justify-between text-sm">
                                  <span>Raised</span>
                                  <span>${selectedCampaign.budget.raised.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                  <span>Target</span>
                                  <span>${selectedCampaign.budget.target.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                  <span>Remaining</span>
                                  <span>${(selectedCampaign.budget.target - selectedCampaign.budget.raised).toLocaleString()}</span>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        )}
                      </div>
                    </TabsContent>

                    <TabsContent value="tasks" className="space-y-4">
                      <div className="space-y-3">
                        {selectedCampaign.tasks.map((task) => (
                          <div key={task.id} className="border rounded-lg p-4">
                            <div className="flex justify-between items-start">
                              <div>
                                <h4 className="font-medium">{task.title}</h4>
                                {task.assignee && <p className="text-sm text-muted-foreground">Assigned to: {task.assignee}</p>}
                              </div>
                              <div className="flex gap-2">
                                <Badge variant={task.status === 'Completed' ? 'default' : 'secondary'}>
                                  {task.status}
                                </Badge>
                                <Badge variant={task.priority === 'Critical' ? 'destructive' : 'outline'}>
                                  {task.priority}
                                </Badge>
                              </div>
                            </div>
                            <p className="text-sm text-muted-foreground mt-2">Due: {task.dueDate}</p>
                          </div>
                        ))}
                      </div>
                    </TabsContent>

                    <TabsContent value="volunteers" className="space-y-4">
                      <div className="grid grid-cols-3 gap-4">
                        <Card>
                          <CardContent className="pt-6">
                            <div className="text-2xl font-bold text-center">{selectedCampaign.volunteers.total}</div>
                            <p className="text-center text-sm text-muted-foreground">Total Volunteers</p>
                          </CardContent>
                        </Card>
                        <Card>
                          <CardContent className="pt-6">
                            <div className="text-2xl font-bold text-center text-green-600">{selectedCampaign.volunteers.active}</div>
                            <p className="text-center text-sm text-muted-foreground">Active</p>
                          </CardContent>
                        </Card>
                        <Card>
                          <CardContent className="pt-6">
                            <div className="text-2xl font-bold text-center text-orange-600">{selectedCampaign.volunteers.needed}</div>
                            <p className="text-center text-sm text-muted-foreground">Still Needed</p>
                          </CardContent>
                        </Card>
                      </div>

                      <div>
                        <h4 className="font-medium mb-3">Open Volunteer Roles</h4>
                        <div className="grid grid-cols-2 gap-2">
                          {selectedCampaign.volunteers.roles.map((role) => (
                            <Badge key={role} variant="outline">{role}</Badge>
                          ))}
                        </div>
                      </div>
                    </TabsContent>

                    <TabsContent value="analytics" className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <Card>
                          <CardHeader className="pb-3">
                            <CardTitle className="text-base flex items-center gap-2">
                              <TrendingUp className="h-4 w-4" />
                              Growth Metrics
                            </CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-2 text-sm">
                              <div className="flex justify-between">
                                <span>Daily signups</span>
                                <span className="text-green-600">+127</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Social engagement</span>
                                <span className="text-green-600">+23%</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Media mentions</span>
                                <span>47 this week</span>
                              </div>
                            </div>
                          </CardContent>
                        </Card>

                        <Card>
                          <CardHeader className="pb-3">
                            <CardTitle className="text-base flex items-center gap-2">
                              <BarChart3 className="h-4 w-4" />
                              Impact Metrics
                            </CardTitle>
                          </CardHeader>
                          <CardContent>
                            <div className="space-y-2 text-sm">
                              <div className="flex justify-between">
                                <span>Reach</span>
                                <span>1.2M people</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Conversion rate</span>
                                <span>3.4%</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Geographic spread</span>
                                <span>47 states</span>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                    </TabsContent>
                  </Tabs>
                </DialogContent>
              </Dialog>
            )}
          </TabsContent>

          <TabsContent value="calendar" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Upcoming Events</CardTitle>
                <CardDescription>Campaign milestones and scheduled activities</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 p-4 border rounded-lg">
                    <div className="text-center">
                      <div className="text-2xl font-bold">15</div>
                      <div className="text-sm text-muted-foreground">FEB</div>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold">Justice for All March</h4>
                      <p className="text-sm text-muted-foreground">Washington, DC • 10:00 AM</p>
                    </div>
                    <Badge className="bg-green-100 text-green-800">Today</Badge>
                  </div>

                  <div className="flex items-center gap-4 p-4 border rounded-lg">
                    <div className="text-center">
                      <div className="text-2xl font-bold">28</div>
                      <div className="text-sm text-muted-foreground">FEB</div>
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold">Community Forum</h4>
                      <p className="text-sm text-muted-foreground">Online Event • 7:00 PM</p>
                    </div>
                    <Badge variant="outline">Upcoming</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="volunteers" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="md:col-span-2">
                <CardHeader>
                  <CardTitle>Volunteer Opportunities</CardTitle>
                  <CardDescription>Help make a difference in your community</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="border rounded-lg p-4">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-semibold">Event Security Coordinator</h4>
                        <Badge variant="destructive">Urgent</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">
                        Help coordinate security measures for upcoming march. Training provided.
                      </p>
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Time commitment: 8 hours</span>
                        <Button size="sm">Apply</Button>
                      </div>
                    </div>

                    <div className="border rounded-lg p-4">
                      <div className="flex justify-between items-start mb-2">
                        <h4 className="font-semibold">Social Media Manager</h4>
                        <Badge>Remote</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3">
                        Manage social media campaigns and community engagement.
                      </p>
                      <div className="flex justify-between items-center">
                        <span className="text-sm">Time commitment: 5-10 hrs/week</span>
                        <Button size="sm">Apply</Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Volunteer Stats</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="text-center">
                      <div className="text-3xl font-bold">1,247</div>
                      <p className="text-sm text-muted-foreground">Active Volunteers</p>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold">89</div>
                      <p className="text-sm text-muted-foreground">Open Positions</p>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold">156</div>
                      <p className="text-sm text-muted-foreground">Hours This Week</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="resources" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Campaign Resources</CardTitle>
                  <CardDescription>Tools and materials for organizing</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button variant="outline" className="w-full justify-start">
                    <FileText className="h-4 w-4 mr-2" />
                    Campaign Planning Template
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Users className="h-4 w-4 mr-2" />
                    Volunteer Management Guide
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Megaphone className="h-4 w-4 mr-2" />
                    Media Outreach Kit
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Download className="h-4 w-4 mr-2" />
                    Legal Guidelines PDF
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Training Materials</CardTitle>
                  <CardDescription>Educational resources for activists</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button variant="outline" className="w-full justify-start">
                    <Settings className="h-4 w-4 mr-2" />
                    Protest Safety Training
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Public Speaking Workshop
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <BarChart3 className="h-4 w-4 mr-2" />
                    Campaign Analytics Course
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Globe className="h-4 w-4 mr-2" />
                    Digital Organizing Tools
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card>
                <CardContent className="pt-6">
                  <div className="text-2xl font-bold text-center">12</div>
                  <p className="text-center text-sm text-muted-foreground">Active Campaigns</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <div className="text-2xl font-bold text-center text-green-600">187K</div>
                  <p className="text-center text-sm text-muted-foreground">Total Participants</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <div className="text-2xl font-bold text-center text-blue-600">$245K</div>
                  <p className="text-center text-sm text-muted-foreground">Funds Raised</p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="pt-6">
                  <div className="text-2xl font-bold text-center text-purple-600">1,247</div>
                  <p className="text-center text-sm text-muted-foreground">Active Volunteers</p>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Campaign Performance</CardTitle>
                <CardDescription>Success metrics across all active campaigns</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Detailed analytics dashboard with campaign performance metrics would be displayed here.
                </p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Organize;