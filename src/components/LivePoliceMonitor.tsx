import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { usePoliceEvents, PoliceEvent, ScannerFeed } from '@/hooks/usePoliceEvents';
import { useNotifications } from '@/hooks/useNotifications';
import InteractiveEventMap from '@/components/InteractiveEventMap';
import NotificationSettings from '@/components/NotificationSettings';
import {
  MapPin, Radio, Clock, Users, AlertTriangle, Play, Pause,
  Volume2, VolumeX, Filter, RefreshCw, ExternalLink, Zap, Settings, Map
} from 'lucide-react';
import { toast } from 'sonner';

const LivePoliceMonitor = () => {
  const { events, scannerFeeds, isConnected } = usePoliceEvents();
  const {
    shouldShowNotification,
    createEventNotification,
    showNotification
  } = useNotifications();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCity, setSelectedCity] = useState('all');
  const [selectedSeverity, setSelectedSeverity] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [audioEnabled, setAudioEnabled] = useState(false);
  const [playingFeed, setPlayingFeed] = useState<string | null>(null);
  const [autoRefresh, setAutoRefresh] = useState(true);

  // Filter events based on search criteria
  const filteredEvents = events.filter(event => {
    const matchesSearch = !searchQuery ||
      event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.location.address.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCity = selectedCity === 'all' ||
      event.location.city.toLowerCase() === selectedCity.toLowerCase();

    const matchesSeverity = selectedSeverity === 'all' ||
      event.severity === selectedSeverity;

    const matchesStatus = selectedStatus === 'all' ||
      event.status === selectedStatus;

    return matchesSearch && matchesCity && matchesSeverity && matchesStatus;
  });

  // Get severity color
  const getSeverityColor = (severity: PoliceEvent['severity']) => {
    switch (severity) {
      case 'critical': return 'bg-red-600 text-white';
      case 'high': return 'bg-red-500 text-white';
      case 'medium': return 'bg-yellow-500 text-white';
      case 'low': return 'bg-green-500 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  // Get status color
  const getStatusColor = (status: PoliceEvent['status']) => {
    switch (status) {
      case 'dispatched': return 'bg-blue-500';
      case 'enroute': return 'bg-purple-500';
      case 'onscene': return 'bg-orange-500';
      case 'resolved': return 'bg-green-500';
      case 'investigating': return 'bg-yellow-500';
      default: return 'bg-gray-500';
    }
  };

  // Format time ago
  const timeAgo = (timestamp: string) => {
    const now = new Date();
    const eventTime = new Date(timestamp);
    const diffMs = now.getTime() - eventTime.getTime();
    const diffMins = Math.floor(diffMs / (1000 * 60));

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `${diffHours}h ago`;
    return `${Math.floor(diffHours / 24)}d ago`;
  };

  // Handle scanner feed play/pause
  const toggleScannerFeed = (feedId: string, streamUrl?: string) => {
    if (playingFeed === feedId) {
      setPlayingFeed(null);
      toast.info('Scanner feed stopped');
    } else {
      setPlayingFeed(feedId);
      if (streamUrl) {
        // In a real app, this would open the audio stream
        window.open(streamUrl, '_blank');
      }
      toast.success('Scanner feed started');
    }
  };

  // Get unique cities from events
  const availableCities = Array.from(new Set(events.map(event => event.location.city)));

  useEffect(() => {
    // Process new events for notifications
    const recentEvents = events.filter(event =>
      new Date(event.timestamp).getTime() > Date.now() - 60000 // Within last minute
    );

    recentEvents.forEach(async event => {
      if (shouldShowNotification(event)) {
        const notification = createEventNotification(event);
        if (notification) {
          await showNotification(notification);
        }
      }

      // Also show toast for critical events regardless of notification settings
      if (event.severity === 'critical') {
        toast.error(`Critical Event: ${event.title}`, {
          description: `${event.location.address}, ${event.location.city}`,
          duration: 10000,
        });
      }
    });
  }, [events, shouldShowNotification, createEventNotification, showNotification]);

  return (
    <div className="space-y-6">
      {/* Connection Status */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className={`w-3 h-3 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500'}`} />
          <span className="text-sm font-medium">
            {isConnected ? 'Connected to live feeds' : 'Connection lost'}
          </span>
          {isConnected && (
            <Badge variant="outline" className="ml-2">
              <Zap className="w-3 h-3 mr-1" />
              Live
            </Badge>
          )}
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setAutoRefresh(!autoRefresh)}
          >
            <RefreshCw className={`w-4 h-4 mr-2 ${autoRefresh ? 'animate-spin' : ''}`} />
            Auto Refresh
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setAudioEnabled(!audioEnabled)}
          >
            {audioEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </Button>
        </div>
      </div>

      <Tabs defaultValue="events" className="w-full">
        <TabsList className="grid w-full max-w-3xl grid-cols-5">
          <TabsTrigger value="events">Live Events</TabsTrigger>
          <TabsTrigger value="map">Event Map</TabsTrigger>
          <TabsTrigger value="scanners">Scanner Feeds</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="events" className="mt-6">
          {/* Event Filters */}
          <Card className="mb-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Filter className="w-5 h-5" />
                Event Filters
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Search</label>
                  <Input
                    placeholder="Search events..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">City</label>
                  <Select value={selectedCity} onValueChange={setSelectedCity}>
                    <SelectTrigger>
                      <SelectValue placeholder="All cities" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Cities</SelectItem>
                      {availableCities.map(city => (
                        <SelectItem key={city} value={city.toLowerCase()}>{city}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Severity</label>
                  <Select value={selectedSeverity} onValueChange={setSelectedSeverity}>
                    <SelectTrigger>
                      <SelectValue placeholder="All severities" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Severities</SelectItem>
                      <SelectItem value="critical">Critical</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="low">Low</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="text-sm font-medium mb-2 block">Status</label>
                  <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                    <SelectTrigger>
                      <SelectValue placeholder="All statuses" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Statuses</SelectItem>
                      <SelectItem value="dispatched">Dispatched</SelectItem>
                      <SelectItem value="enroute">En Route</SelectItem>
                      <SelectItem value="onscene">On Scene</SelectItem>
                      <SelectItem value="investigating">Investigating</SelectItem>
                      <SelectItem value="resolved">Resolved</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Events Summary */}
          <div className="grid md:grid-cols-4 gap-4 mb-6">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Total Events</p>
                    <p className="text-2xl font-bold">{filteredEvents.length}</p>
                  </div>
                  <AlertTriangle className="w-8 h-8 text-primary" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Critical</p>
                    <p className="text-2xl font-bold text-red-600">
                      {filteredEvents.filter(e => e.severity === 'critical').length}
                    </p>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-red-600" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Active</p>
                    <p className="text-2xl font-bold text-orange-600">
                      {filteredEvents.filter(e => ['dispatched', 'enroute', 'onscene'].includes(e.status)).length}
                    </p>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-orange-600" />
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-muted-foreground">Resolved</p>
                    <p className="text-2xl font-bold text-green-600">
                      {filteredEvents.filter(e => e.status === 'resolved').length}
                    </p>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-green-600" />
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Live Events List */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Live Police Events</span>
                <Badge variant="outline">{filteredEvents.length} events</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              {filteredEvents.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  No events match your current filters
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredEvents.map((event) => (
                    <div key={event.id} className="border rounded-lg p-4 hover:bg-accent/50 transition-colors">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h3 className="font-semibold">{event.title}</h3>
                            <Badge className={getSeverityColor(event.severity)}>
                              {event.severity}
                            </Badge>
                            <Badge className={getStatusColor(event.status)}>
                              {event.status}
                            </Badge>
                            {event.isLive && (
                              <Badge variant="destructive" className="animate-pulse">
                                <Zap className="w-3 h-3 mr-1" />
                                LIVE
                              </Badge>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">{event.description}</p>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-1">
                              <MapPin className="w-4 h-4" />
                              <span>{event.location.address}, {event.location.city}, {event.location.state}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              <span>{timeAgo(event.timestamp)}</span>
                            </div>
                            {event.units && (
                              <div className="flex items-center gap-1">
                                <Users className="w-4 h-4" />
                                <span>{event.units.join(', ')}</span>
                              </div>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          {event.frequency && (
                            <Badge variant="outline">
                              <Radio className="w-3 h-3 mr-1" />
                              {event.frequency}
                            </Badge>
                          )}
                          {event.scannerAudio && (
                            <Button size="sm" variant="outline">
                              <Play className="w-4 h-4" />
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="map" className="mt-6">
          <InteractiveEventMap />
        </TabsContent>

        <TabsContent value="scanners" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Live Scanner Feeds</CardTitle>
              <CardDescription>
                Real-time police scanner audio feeds from major cities
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {scannerFeeds.map((feed) => (
                  <div key={feed.id} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h3 className="font-semibold">{feed.name}</h3>
                        <p className="text-sm text-muted-foreground">
                          {feed.city}, {feed.state}
                        </p>
                      </div>
                      <Badge className={feed.status === 'online' ? 'bg-green-500' : 'bg-red-500'}>
                        {feed.status}
                      </Badge>
                    </div>

                    <div className="space-y-2 mb-4">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Frequency:</span>
                        <span className="font-mono">{feed.frequency}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Listeners:</span>
                        <span>{feed.listeners}</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">Last Activity:</span>
                        <span>{timeAgo(feed.lastActivity)}</span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        onClick={() => toggleScannerFeed(feed.id, feed.streamUrl)}
                        className="flex-1"
                        variant={playingFeed === feed.id ? "destructive" : "default"}
                      >
                        {playingFeed === feed.id ? (
                          <><Pause className="w-4 h-4 mr-2" />Stop</>
                        ) : (
                          <><Play className="w-4 h-4 mr-2" />Listen</>
                        )}
                      </Button>
                      {feed.streamUrl && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => window.open(feed.streamUrl, '_blank')}
                        >
                          <ExternalLink className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="mt-6">
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Event Distribution by City</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {availableCities.map(city => {
                    const cityEvents = events.filter(e => e.location.city === city);
                    const percentage = Math.round((cityEvents.length / events.length) * 100);
                    return (
                      <div key={city} className="flex items-center justify-between">
                        <span className="text-sm">{city}</span>
                        <div className="flex items-center gap-2">
                          <div className="w-20 h-2 bg-muted rounded-full">
                            <div
                              className="h-full bg-primary rounded-full transition-all"
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                          <span className="text-sm w-12 text-right">{cityEvents.length}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Recent Activity Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <span>Events in last hour</span>
                    <span className="font-bold">
                      {events.filter(e => new Date(e.timestamp).getTime() > Date.now() - 3600000).length}
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <span>High severity events</span>
                    <span className="font-bold">
                      {events.filter(e => ['high', 'critical'].includes(e.severity)).length}
                    </span>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <span>Active investigations</span>
                    <span className="font-bold">
                      {events.filter(e => e.status === 'investigating').length}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="settings" className="mt-6">
          <NotificationSettings />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default LivePoliceMonitor;