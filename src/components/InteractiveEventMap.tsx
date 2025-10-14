import { useState, useEffect, useCallback } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { usePoliceEvents, PoliceEvent } from '@/hooks/usePoliceEvents';
import {
  MapPin, Navigation, Layers, ZoomIn, ZoomOut, RotateCcw,
  Filter, Search, AlertTriangle, Clock, Users
} from 'lucide-react';

interface MapBounds {
  north: number;
  south: number;
  east: number;
  west: number;
}

interface MapCenter {
  lat: number;
  lng: number;
}

interface EventMarker extends PoliceEvent {
  position: { lat: number; lng: number };
  visible: boolean;
}

const InteractiveEventMap = () => {
  const { events } = usePoliceEvents();
  const [mapCenter, setMapCenter] = useState<MapCenter>({ lat: 39.8283, lng: -98.5795 }); // Center of US
  const [zoomLevel, setZoomLevel] = useState(4);
  const [selectedEvent, setSelectedEvent] = useState<PoliceEvent | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterSeverity, setFilterSeverity] = useState('all');
  const [showHeatmap, setShowHeatmap] = useState(false);
  const [userLocation, setUserLocation] = useState<MapCenter | null>(null);
  const [eventMarkers, setEventMarkers] = useState<EventMarker[]>([]);

  // Convert events to markers with coordinates
  useEffect(() => {
    const markers = events
      .filter(event => event.location.coordinates)
      .map(event => ({
        ...event,
        position: event.location.coordinates!,
        visible: filterSeverity === 'all' || event.severity === filterSeverity
      }));
    setEventMarkers(markers);
  }, [events, filterSeverity]);

  // Get user's current location
  const getCurrentLocation = useCallback(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const location = {
            lat: position.coords.latitude,
            lng: position.coords.longitude
          };
          setUserLocation(location);
          setMapCenter(location);
          setZoomLevel(12);
        },
        (error) => {
          console.error('Error getting location:', error);
        },
        { enableHighAccuracy: true, timeout: 10000, maximumAge: 300000 }
      );
    }
  }, []);

  // Center map on specific event
  const centerOnEvent = useCallback((event: PoliceEvent) => {
    if (event.location.coordinates) {
      setMapCenter(event.location.coordinates);
      setZoomLevel(15);
      setSelectedEvent(event);
    }
  }, []);

  // Search for location
  const handleLocationSearch = useCallback(async (query: string) => {
    // In a real app, this would use a geocoding service like Google Maps or OpenStreetMap
    // For demo, we'll find matching events
    const matchingEvent = events.find(event =>
      event.location.address.toLowerCase().includes(query.toLowerCase()) ||
      event.location.city.toLowerCase().includes(query.toLowerCase())
    );

    if (matchingEvent && matchingEvent.location.coordinates) {
      centerOnEvent(matchingEvent);
    }
  }, [events, centerOnEvent]);

  // Get severity color for markers
  const getSeverityColor = (severity: PoliceEvent['severity']) => {
    switch (severity) {
      case 'critical': return '#DC2626'; // red-600
      case 'high': return '#EA580C'; // orange-600
      case 'medium': return '#D97706'; // amber-600
      case 'low': return '#65A30D'; // lime-600
      default: return '#6B7280'; // gray-500
    }
  };

  // Get marker size based on severity
  const getMarkerSize = (severity: PoliceEvent['severity']) => {
    switch (severity) {
      case 'critical': return 16;
      case 'high': return 12;
      case 'medium': return 10;
      case 'low': return 8;
      default: return 8;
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

  // Simplified SVG Map with markers
  const MapView = () => (
    <div className="relative w-full h-96 bg-gradient-to-br from-blue-50 to-green-50 rounded-lg overflow-hidden">
      {/* Map Controls */}
      <div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
        <Button size="sm" variant="outline" onClick={() => setZoomLevel(Math.min(zoomLevel + 1, 18))}>
          <ZoomIn className="w-4 h-4" />
        </Button>
        <Button size="sm" variant="outline" onClick={() => setZoomLevel(Math.max(zoomLevel - 1, 1))}>
          <ZoomOut className="w-4 h-4" />
        </Button>
        <Button size="sm" variant="outline" onClick={getCurrentLocation}>
          <Navigation className="w-4 h-4" />
        </Button>
        <Button
          size="sm"
          variant="outline"
          onClick={() => setShowHeatmap(!showHeatmap)}
          className={showHeatmap ? 'bg-primary text-primary-foreground' : ''}
        >
          <Layers className="w-4 h-4" />
        </Button>
      </div>

      {/* Search and Filter Controls */}
      <div className="absolute top-4 left-4 z-10 flex gap-2">
        <div className="flex gap-2">
          <Input
            placeholder="Search location..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === 'Enter') {
                handleLocationSearch(searchQuery);
              }
            }}
            className="w-48"
          />
          <Button size="sm" onClick={() => handleLocationSearch(searchQuery)}>
            <Search className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Map Canvas */}
      <svg viewBox="0 0 800 400" className="w-full h-full">
        {/* Background map - simplified US outline */}
        <g className="opacity-20">
          <path
            d="M100 100 L700 100 L700 300 L100 300 Z"
            fill="#e5e7eb"
            stroke="#9ca3af"
            strokeWidth="1"
          />
        </g>

        {/* Heatmap overlay */}
        {showHeatmap && (
          <g className="opacity-30">
            {eventMarkers.map((marker, index) => (
              <circle
                key={`heatmap-${marker.id}`}
                cx={100 + (marker.position.lng + 125) * 4}
                cy={300 - (marker.position.lat - 25) * 4}
                r={marker.severity === 'critical' ? 40 : marker.severity === 'high' ? 30 : 20}
                fill={getSeverityColor(marker.severity)}
                className="opacity-20"
              />
            ))}
          </g>
        )}

        {/* Event markers */}
        <g>
          {eventMarkers.filter(marker => marker.visible).map((marker) => {
            const x = 100 + (marker.position.lng + 125) * 4;
            const y = 300 - (marker.position.lat - 25) * 4;
            const size = getMarkerSize(marker.severity);

            return (
              <g key={marker.id}>
                {/* Marker glow for live events */}
                {marker.isLive && (
                  <circle
                    cx={x}
                    cy={y}
                    r={size + 4}
                    fill={getSeverityColor(marker.severity)}
                    className="opacity-30 animate-pulse"
                  />
                )}

                {/* Main marker */}
                <circle
                  cx={x}
                  cy={y}
                  r={size}
                  fill={getSeverityColor(marker.severity)}
                  stroke="white"
                  strokeWidth="2"
                  className="cursor-pointer hover:opacity-80 transition-opacity"
                  onClick={() => setSelectedEvent(marker)}
                />

                {/* Marker icon */}
                <text
                  x={x}
                  y={y + 2}
                  textAnchor="middle"
                  className="text-xs fill-white font-bold pointer-events-none"
                >
                  !
                </text>
              </g>
            );
          })}
        </g>

        {/* User location marker */}
        {userLocation && (
          <g>
            <circle
              cx={100 + (userLocation.lng + 125) * 4}
              cy={300 - (userLocation.lat - 25) * 4}
              r="8"
              fill="#3B82F6"
              stroke="white"
              strokeWidth="3"
            />
            <circle
              cx={100 + (userLocation.lng + 125) * 4}
              cy={300 - (userLocation.lat - 25) * 4}
              r="12"
              fill="none"
              stroke="#3B82F6"
              strokeWidth="2"
              className="animate-ping"
            />
          </g>
        )}
      </svg>

      {/* Map Info */}
      <div className="absolute bottom-4 left-4 z-10">
        <Badge variant="outline" className="bg-background/90">
          Zoom: {zoomLevel} | Events: {eventMarkers.filter(m => m.visible).length}
        </Badge>
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      {/* Map and Event Details */}
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="w-5 h-5" />
                    Interactive Event Map
                  </CardTitle>
                  <CardDescription>
                    Real-time visualization of police events with location data
                  </CardDescription>
                </div>
                <div className="flex items-center gap-2">
                  <Select value={filterSeverity} onValueChange={setFilterSeverity}>
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Events</SelectItem>
                      <SelectItem value="critical">Critical</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="low">Low</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <MapView />
            </CardContent>
          </Card>
        </div>

        {/* Event Details Panel */}
        <div>
          {selectedEvent ? (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  <span>Event Details</span>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setSelectedEvent(null)}
                  >
                    ×
                  </Button>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <h3 className="font-semibold">{selectedEvent.title}</h3>
                    <Badge className={`${getSeverityColor(selectedEvent.severity)} text-white`}>
                      {selectedEvent.severity}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{selectedEvent.description}</p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <MapPin className="w-4 h-4" />
                    <span>{selectedEvent.location.address}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="w-4 h-4" />
                    <span>{timeAgo(selectedEvent.timestamp)}</span>
                  </div>
                  {selectedEvent.units && (
                    <div className="flex items-center gap-2 text-sm">
                      <Users className="w-4 h-4" />
                      <span>{selectedEvent.units.join(', ')}</span>
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Status:</span>
                    <Badge variant="outline">{selectedEvent.status}</Badge>
                  </div>
                  <div className="flex items-center justify-between text-sm mt-1">
                    <span className="text-muted-foreground">Source:</span>
                    <span className="capitalize">{selectedEvent.source}</span>
                  </div>
                  {selectedEvent.frequency && (
                    <div className="flex items-center justify-between text-sm mt-1">
                      <span className="text-muted-foreground">Frequency:</span>
                      <span className="font-mono">{selectedEvent.frequency}</span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardHeader>
                <CardTitle>Event Legend</CardTitle>
                <CardDescription>
                  Click on a marker to view event details
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 rounded-full bg-red-600"></div>
                  <span className="text-sm">Critical Events</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-orange-600"></div>
                  <span className="text-sm">High Severity</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-amber-600"></div>
                  <span className="text-sm">Medium Severity</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-lime-600"></div>
                  <span className="text-sm">Low Severity</span>
                </div>
                <div className="pt-2 border-t">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-blue-600 animate-pulse"></div>
                    <span className="text-sm">Your Location</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-red-600">
                {eventMarkers.filter(e => e.severity === 'critical').length}
              </div>
              <div className="text-sm text-muted-foreground">Critical Events</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-600">
                {eventMarkers.filter(e => e.isLive).length}
              </div>
              <div className="text-sm text-muted-foreground">Live Events</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                {new Set(eventMarkers.map(e => e.location.city)).size}
              </div>
              <div className="text-sm text-muted-foreground">Cities</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">
                {eventMarkers.length}
              </div>
              <div className="text-sm text-muted-foreground">Total Events</div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default InteractiveEventMap;