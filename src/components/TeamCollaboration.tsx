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
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { toast } from 'sonner';
import {
  Users, Plus, MessageSquare, Calendar, Bell, Settings, UserPlus,
  Crown, Lock, Star, Shield, Eye, Edit, Trash2, Send, Search,
  CheckCircle, Clock, AlertTriangle, FileText, Video, Phone
} from 'lucide-react';

interface TeamMember {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'attorney' | 'investigator' | 'paralegal' | 'volunteer';
  avatar?: string;
  status: 'online' | 'offline' | 'busy' | 'away';
  joinDate: string;
  lastActive: string;
  permissions: Permission[];
}

interface Permission {
  resource: string;
  actions: ('read' | 'write' | 'delete' | 'admin')[];
}

interface Message {
  id: string;
  senderId: string;
  content: string;
  timestamp: string;
  type: 'text' | 'file' | 'system';
  threadId?: string;
  mentions?: string[];
  attachments?: Attachment[];
}

interface Attachment {
  id: string;
  name: string;
  type: string;
  size: number;
  url: string;
}

interface WorkspaceChannel {
  id: string;
  name: string;
  description: string;
  type: 'public' | 'private' | 'direct';
  members: string[];
  messages: Message[];
  isArchived: boolean;
}

interface Task {
  id: string;
  title: string;
  description: string;
  assignedTo: string[];
  dueDate?: string;
  status: 'todo' | 'in_progress' | 'review' | 'completed';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  caseId?: string;
  createdBy: string;
  createdAt: string;
}

const TeamCollaboration = ({ isPremium = false }) => {
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
  const [channels, setChannels] = useState<WorkspaceChannel[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [selectedChannel, setSelectedChannel] = useState<string>('');
  const [newMessage, setNewMessage] = useState('');
  const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);
  const [newMemberEmail, setNewMemberEmail] = useState('');
  const [newMemberRole, setNewMemberRole] = useState<TeamMember['role']>('volunteer');

  useEffect(() => {
    // Load mock data
    const mockMembers: TeamMember[] = [
      {
        id: 'user_1',
        name: 'Sarah Johnson',
        email: 'sarah@crtool.org',
        role: 'admin',
        status: 'online',
        joinDate: '2024-01-01T00:00:00Z',
        lastActive: new Date().toISOString(),
        permissions: [
          { resource: 'cases', actions: ['read', 'write', 'delete', 'admin'] },
          { resource: 'reports', actions: ['read', 'write', 'delete', 'admin'] },
          { resource: 'team', actions: ['read', 'write', 'delete', 'admin'] }
        ]
      },
      {
        id: 'user_2',
        name: 'Michael Chen',
        email: 'michael@crtool.org',
        role: 'attorney',
        status: 'online',
        joinDate: '2024-01-15T00:00:00Z',
        lastActive: new Date(Date.now() - 300000).toISOString(),
        permissions: [
          { resource: 'cases', actions: ['read', 'write'] },
          { resource: 'reports', actions: ['read', 'write'] },
          { resource: 'team', actions: ['read'] }
        ]
      },
      {
        id: 'user_3',
        name: 'Lisa Rodriguez',
        email: 'lisa@crtool.org',
        role: 'investigator',
        status: 'busy',
        joinDate: '2024-02-01T00:00:00Z',
        lastActive: new Date(Date.now() - 1800000).toISOString(),
        permissions: [
          { resource: 'cases', actions: ['read', 'write'] },
          { resource: 'reports', actions: ['read'] }
        ]
      },
      {
        id: 'user_4',
        name: 'James Wilson',
        email: 'james@crtool.org',
        role: 'paralegal',
        status: 'away',
        joinDate: '2024-02-10T00:00:00Z',
        lastActive: new Date(Date.now() - 7200000).toISOString(),
        permissions: [
          { resource: 'cases', actions: ['read', 'write'] },
          { resource: 'reports', actions: ['read'] }
        ]
      }
    ];

    const mockChannels: WorkspaceChannel[] = [
      {
        id: 'general',
        name: 'General',
        description: 'General team communication',
        type: 'public',
        members: mockMembers.map(m => m.id),
        isArchived: false,
        messages: [
          {
            id: 'msg_1',
            senderId: 'user_1',
            content: 'Welcome everyone to our new collaboration platform!',
            timestamp: new Date(Date.now() - 3600000).toISOString(),
            type: 'text'
          },
          {
            id: 'msg_2',
            senderId: 'user_2',
            content: 'Great! This will help us coordinate much better on cases.',
            timestamp: new Date(Date.now() - 1800000).toISOString(),
            type: 'text'
          }
        ]
      },
      {
        id: 'cases',
        name: 'Case Updates',
        description: 'Case-related discussions and updates',
        type: 'private',
        members: ['user_1', 'user_2', 'user_3'],
        isArchived: false,
        messages: [
          {
            id: 'msg_3',
            senderId: 'user_3',
            content: 'Just submitted new evidence for the tech discrimination case.',
            timestamp: new Date(Date.now() - 900000).toISOString(),
            type: 'text'
          }
        ]
      },
      {
        id: 'legal',
        name: 'Legal Team',
        description: 'Attorney coordination and legal strategy',
        type: 'private',
        members: ['user_1', 'user_2'],
        isArchived: false,
        messages: []
      }
    ];

    const mockTasks: Task[] = [
      {
        id: 'task_1',
        title: 'Review employment discrimination case',
        description: 'Complete initial review of new employment discrimination case filed yesterday',
        assignedTo: ['user_2'],
        dueDate: '2024-10-18T17:00:00Z',
        status: 'in_progress',
        priority: 'high',
        caseId: 'case_001',
        createdBy: 'user_1',
        createdAt: '2024-10-13T09:00:00Z'
      },
      {
        id: 'task_2',
        title: 'Gather witness statements',
        description: 'Contact and interview witnesses for the police misconduct case',
        assignedTo: ['user_3'],
        dueDate: '2024-10-20T12:00:00Z',
        status: 'todo',
        priority: 'medium',
        caseId: 'case_002',
        createdBy: 'user_1',
        createdAt: '2024-10-13T10:30:00Z'
      },
      {
        id: 'task_3',
        title: 'Prepare quarterly report',
        description: 'Draft quarterly civil rights violations report for board review',
        assignedTo: ['user_4'],
        dueDate: '2024-10-25T17:00:00Z',
        status: 'todo',
        priority: 'medium',
        createdBy: 'user_1',
        createdAt: '2024-10-13T11:00:00Z'
      }
    ];

    setTeamMembers(mockMembers);
    setChannels(mockChannels);
    setTasks(mockTasks);
    setSelectedChannel('general');
  }, []);

  const getRoleColor = (role: TeamMember['role']) => {
    switch (role) {
      case 'admin': return 'bg-red-600';
      case 'attorney': return 'bg-blue-600';
      case 'investigator': return 'bg-purple-600';
      case 'paralegal': return 'bg-green-600';
      case 'volunteer': return 'bg-gray-600';
      default: return 'bg-gray-400';
    }
  };

  const getStatusColor = (status: TeamMember['status']) => {
    switch (status) {
      case 'online': return 'bg-green-500';
      case 'busy': return 'bg-red-500';
      case 'away': return 'bg-yellow-500';
      case 'offline': return 'bg-gray-400';
      default: return 'bg-gray-400';
    }
  };

  const getTaskStatusColor = (status: Task['status']) => {
    switch (status) {
      case 'todo': return 'bg-gray-500';
      case 'in_progress': return 'bg-blue-500';
      case 'review': return 'bg-yellow-500';
      case 'completed': return 'bg-green-500';
      default: return 'bg-gray-400';
    }
  };

  const getPriorityColor = (priority: Task['priority']) => {
    switch (priority) {
      case 'urgent': return 'bg-red-600';
      case 'high': return 'bg-red-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-400';
    }
  };

  const sendMessage = () => {
    if (!newMessage.trim() || !selectedChannel) return;

    const message: Message = {
      id: `msg_${Date.now()}`,
      senderId: 'user_1', // Current user
      content: newMessage,
      timestamp: new Date().toISOString(),
      type: 'text'
    };

    setChannels(prev => prev.map(channel =>
      channel.id === selectedChannel
        ? { ...channel, messages: [...channel.messages, message] }
        : channel
    ));

    setNewMessage('');
    toast.success('Message sent');
  };

  const inviteTeamMember = () => {
    if (!isPremium) {
      toast.error('Premium subscription required for team collaboration');
      return;
    }

    if (!newMemberEmail) return;

    const newMember: TeamMember = {
      id: `user_${Date.now()}`,
      name: newMemberEmail.split('@')[0],
      email: newMemberEmail,
      role: newMemberRole,
      status: 'offline',
      joinDate: new Date().toISOString(),
      lastActive: new Date().toISOString(),
      permissions: getDefaultPermissions(newMemberRole)
    };

    setTeamMembers(prev => [...prev, newMember]);
    setIsInviteModalOpen(false);
    setNewMemberEmail('');
    toast.success(`Invitation sent to ${newMemberEmail}`);
  };

  const getDefaultPermissions = (role: TeamMember['role']): Permission[] => {
    switch (role) {
      case 'admin':
        return [
          { resource: 'cases', actions: ['read', 'write', 'delete', 'admin'] },
          { resource: 'reports', actions: ['read', 'write', 'delete', 'admin'] },
          { resource: 'team', actions: ['read', 'write', 'delete', 'admin'] }
        ];
      case 'attorney':
        return [
          { resource: 'cases', actions: ['read', 'write'] },
          { resource: 'reports', actions: ['read', 'write'] },
          { resource: 'team', actions: ['read'] }
        ];
      case 'investigator':
        return [
          { resource: 'cases', actions: ['read', 'write'] },
          { resource: 'reports', actions: ['read'] }
        ];
      case 'paralegal':
        return [
          { resource: 'cases', actions: ['read', 'write'] },
          { resource: 'reports', actions: ['read'] }
        ];
      case 'volunteer':
        return [{ resource: 'cases', actions: ['read'] }];
      default:
        return [];
    }
  };

  if (!isPremium) {
    return (
      <Card className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 backdrop-blur-sm z-10" />
        <div className="absolute inset-0 flex items-center justify-center z-20">
          <div className="text-center p-8">
            <Crown className="w-16 h-16 mx-auto mb-4 text-primary" />
            <h3 className="text-2xl font-bold mb-2">Team Collaboration Suite</h3>
            <p className="text-muted-foreground mb-4 max-w-md">
              Advanced team collaboration with role-based access, secure messaging,
              task management, and real-time coordination tools.
            </p>
            <div className="grid grid-cols-2 gap-2 mb-4 text-sm">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span>Team Chat</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span>Task Management</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span>Role-Based Access</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-600" />
                <span>File Sharing</span>
              </div>
            </div>
            <Button className="gap-2">
              <Crown className="w-4 h-4" />
              Upgrade to Enterprise
            </Button>
          </div>
        </div>

        {/* Blurred preview */}
        <CardHeader className="blur-sm">
          <CardTitle>Team Collaboration</CardTitle>
          <CardDescription>Advanced team coordination and communication</CardDescription>
        </CardHeader>
        <CardContent className="blur-sm">
          <div className="grid md:grid-cols-3 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="text-center">
                  <Users className="w-8 h-8 mx-auto mb-2" />
                  <div className="text-2xl font-bold">12</div>
                  <div className="text-sm text-muted-foreground">Team Members</div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="text-center">
                  <MessageSquare className="w-8 h-8 mx-auto mb-2" />
                  <div className="text-2xl font-bold">5</div>
                  <div className="text-sm text-muted-foreground">Active Channels</div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="text-center">
                  <CheckCircle className="w-8 h-8 mx-auto mb-2" />
                  <div className="text-2xl font-bold">24</div>
                  <div className="text-sm text-muted-foreground">Active Tasks</div>
                </div>
              </CardContent>
            </Card>
          </div>
        </CardContent>
      </Card>
    );
  }

  const selectedChannelData = channels.find(c => c.id === selectedChannel);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <Users className="w-8 h-8" />
            Team Collaboration
            <Badge className="bg-gradient-to-r from-primary to-accent text-white">
              <Crown className="w-3 h-3 mr-1" />
              Enterprise
            </Badge>
          </h1>
          <p className="text-muted-foreground">
            Secure team coordination and communication for civil rights advocacy
          </p>
        </div>
        <Dialog open={isInviteModalOpen} onOpenChange={setIsInviteModalOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <UserPlus className="w-4 h-4" />
              Invite Member
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Invite Team Member</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div>
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  value={newMemberEmail}
                  onChange={(e) => setNewMemberEmail(e.target.value)}
                  placeholder="colleague@example.com"
                />
              </div>
              <div>
                <Label>Role</Label>
                <Select value={newMemberRole} onValueChange={setNewMemberRole as any}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="volunteer">Volunteer</SelectItem>
                    <SelectItem value="paralegal">Paralegal</SelectItem>
                    <SelectItem value="investigator">Investigator</SelectItem>
                    <SelectItem value="attorney">Attorney</SelectItem>
                    <SelectItem value="admin">Administrator</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setIsInviteModalOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={inviteTeamMember}>Send Invitation</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Tabs defaultValue="messages" className="w-full">
        <TabsList className="grid w-full max-w-2xl grid-cols-4">
          <TabsTrigger value="messages">Messages</TabsTrigger>
          <TabsTrigger value="tasks">Tasks</TabsTrigger>
          <TabsTrigger value="team">Team</TabsTrigger>
          <TabsTrigger value="permissions">Permissions</TabsTrigger>
        </TabsList>

        <TabsContent value="messages" className="mt-6">
          <div className="grid lg:grid-cols-4 gap-6">
            {/* Channels Sidebar */}
            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Channels</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {channels.map((channel) => (
                      <Button
                        key={channel.id}
                        variant={selectedChannel === channel.id ? "default" : "ghost"}
                        className="w-full justify-start gap-2 h-auto p-2"
                        onClick={() => setSelectedChannel(channel.id)}
                      >
                        <div className="flex items-center gap-2">
                          {channel.type === 'private' ? <Lock className="w-4 h-4" /> : <MessageSquare className="w-4 h-4" />}
                          <div className="text-left">
                            <div className="font-medium text-sm">{channel.name}</div>
                            <div className="text-xs text-muted-foreground">
                              {channel.members.length} members
                            </div>
                          </div>
                        </div>
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Online Team Members */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Online</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {teamMembers.filter(m => m.status === 'online').map((member) => (
                      <div key={member.id} className="flex items-center gap-2 p-2">
                        <div className="relative">
                          <Avatar className="w-8 h-8">
                            <AvatarImage src={member.avatar} />
                            <AvatarFallback>{member.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                          </Avatar>
                          <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white ${getStatusColor(member.status)}`} />
                        </div>
                        <div>
                          <div className="font-medium text-sm">{member.name}</div>
                          <Badge className={`${getRoleColor(member.role)} text-white text-xs`}>
                            {member.role}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Messages */}
            <div className="lg:col-span-3">
              <Card className="h-[600px] flex flex-col">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        {selectedChannelData?.type === 'private' ? <Lock className="w-5 h-5" /> : <MessageSquare className="w-5 h-5" />}
                        #{selectedChannelData?.name}
                      </CardTitle>
                      <CardDescription>
                        {selectedChannelData?.description}
                      </CardDescription>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        <Phone className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="outline">
                        <Video className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="flex-1 flex flex-col p-0">
                  {/* Messages Area */}
                  <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {selectedChannelData?.messages.map((message) => {
                      const sender = teamMembers.find(m => m.id === message.senderId);
                      return (
                        <div key={message.id} className="flex gap-3">
                          <Avatar className="w-8 h-8 flex-shrink-0">
                            <AvatarImage src={sender?.avatar} />
                            <AvatarFallback>
                              {sender?.name.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="font-semibold text-sm">{sender?.name}</span>
                              <Badge className={`${getRoleColor(sender?.role || 'volunteer')} text-white text-xs`}>
                                {sender?.role}
                              </Badge>
                              <span className="text-xs text-muted-foreground">
                                {new Date(message.timestamp).toLocaleTimeString()}
                              </span>
                            </div>
                            <p className="text-sm text-muted-foreground">{message.content}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Message Input */}
                  <div className="border-t p-4">
                    <div className="flex gap-2">
                      <Input
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        placeholder={`Message #${selectedChannelData?.name}...`}
                        onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                        className="flex-1"
                      />
                      <Button onClick={sendMessage} disabled={!newMessage.trim()}>
                        <Send className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="tasks" className="mt-6">
          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-4">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>Team Tasks</CardTitle>
                    <Button size="sm" className="gap-2">
                      <Plus className="w-4 h-4" />
                      New Task
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {tasks.map((task) => {
                      const assignee = teamMembers.find(m => m.id === task.assignedTo[0]);
                      return (
                        <div key={task.id} className="border rounded-lg p-4">
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex-1">
                              <h3 className="font-semibold mb-1">{task.title}</h3>
                              <p className="text-sm text-muted-foreground mb-2">{task.description}</p>

                              <div className="flex items-center gap-2">
                                <Badge className={`${getTaskStatusColor(task.status)} text-white text-xs`}>
                                  {task.status.replace('_', ' ')}
                                </Badge>
                                <Badge className={`${getPriorityColor(task.priority)} text-white text-xs`}>
                                  {task.priority}
                                </Badge>
                                {task.dueDate && (
                                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                    <Calendar className="w-3 h-3" />
                                    {new Date(task.dueDate).toLocaleDateString()}
                                  </div>
                                )}
                              </div>
                            </div>

                            <div className="flex items-center gap-2">
                              <Avatar className="w-8 h-8">
                                <AvatarImage src={assignee?.avatar} />
                                <AvatarFallback>
                                  {assignee?.name.split(' ').map(n => n[0]).join('')}
                                </AvatarFallback>
                              </Avatar>
                              <Button size="sm" variant="ghost">
                                <Edit className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Task Statistics</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Total Tasks</span>
                      <span className="font-semibold">{tasks.length}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">In Progress</span>
                      <span className="font-semibold text-blue-600">
                        {tasks.filter(t => t.status === 'in_progress').length}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Completed</span>
                      <span className="font-semibold text-green-600">
                        {tasks.filter(t => t.status === 'completed').length}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-sm">Overdue</span>
                      <span className="font-semibold text-red-600">
                        {tasks.filter(t => t.dueDate && new Date(t.dueDate) < new Date() && t.status !== 'completed').length}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Button variant="outline" className="w-full justify-start gap-2">
                    <Calendar className="w-4 h-4" />
                    Schedule Meeting
                  </Button>
                  <Button variant="outline" className="w-full justify-start gap-2">
                    <FileText className="w-4 h-4" />
                    Create Report
                  </Button>
                  <Button variant="outline" className="w-full justify-start gap-2">
                    <Bell className="w-4 h-4" />
                    Send Notification
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="team" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Team Members ({teamMembers.length})</CardTitle>
              <CardDescription>
                Manage your team members and their roles
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {teamMembers.map((member) => (
                  <Card key={member.id}>
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="relative">
                          <Avatar className="w-12 h-12">
                            <AvatarImage src={member.avatar} />
                            <AvatarFallback>{member.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                          </Avatar>
                          <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${getStatusColor(member.status)}`} />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold">{member.name}</h3>
                          <p className="text-sm text-muted-foreground">{member.email}</p>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">Role</span>
                          <Badge className={`${getRoleColor(member.role)} text-white text-xs`}>
                            {member.role}
                          </Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">Status</span>
                          <Badge variant="outline" className="text-xs capitalize">
                            {member.status}
                          </Badge>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">Joined</span>
                          <span className="text-xs">{new Date(member.joinDate).toLocaleDateString()}</span>
                        </div>
                      </div>

                      <div className="flex gap-2 mt-3">
                        <Button size="sm" variant="outline" className="flex-1">
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="outline" className="flex-1">
                          <MessageSquare className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="permissions" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Role-Based Permissions</CardTitle>
              <CardDescription>
                Manage access permissions for different team roles
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {(['admin', 'attorney', 'investigator', 'paralegal', 'volunteer'] as const).map((role) => {
                  const permissions = getDefaultPermissions(role);

                  return (
                    <div key={role} className="border rounded-lg p-4">
                      <div className="flex items-center gap-2 mb-4">
                        <Badge className={`${getRoleColor(role)} text-white`}>
                          {role}
                        </Badge>
                        <span className="text-sm text-muted-foreground">
                          ({teamMembers.filter(m => m.role === role).length} members)
                        </span>
                      </div>

                      <div className="grid md:grid-cols-3 gap-4">
                        {permissions.map((permission) => (
                          <div key={permission.resource} className="space-y-2">
                            <h4 className="font-medium capitalize">{permission.resource}</h4>
                            <div className="flex flex-wrap gap-1">
                              {permission.actions.map((action) => (
                                <Badge key={action} variant="outline" className="text-xs">
                                  {action}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default TeamCollaboration;