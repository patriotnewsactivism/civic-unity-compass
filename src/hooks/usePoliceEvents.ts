import { useState, useEffect, useCallback } from 'react';

export interface PoliceEvent {
  id: string;
  type: 'incident' | 'dispatch' | 'traffic' | 'emergency' | 'investigation';
  title: string;
  description: string;
  location: {
    address: string;
    city: string;
    state: string;
    coordinates?: {
      lat: number;
      lng: number;
    };
  };
  severity: 'low' | 'medium' | 'high' | 'critical';
  status: 'dispatched' | 'enroute' | 'onscene' | 'resolved' | 'investigating';
  timestamp: string;
  units?: string[];
  scannerAudio?: string;
  frequency?: string;
  source: 'scanner' | 'dispatch' | 'opencad' | 'manual';
  isLive: boolean;
}

export interface ScannerFeed {
  id: string;
  name: string;
  city: string;
  state: string;
  frequency: string;
  description: string;
  status: 'online' | 'offline' | 'maintenance';
  listeners: number;
  streamUrl?: string;
  lastActivity: string;
}

class PoliceEventService {
  private ws: WebSocket | null = null;
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;
  private reconnectInterval = 5000;
  private eventCallbacks: ((event: PoliceEvent) => void)[] = [];
  private feedCallbacks: ((feeds: ScannerFeed[]) => void)[] = [];

  constructor() {
    this.connect();
  }

  private connect() {
    try {
      // In production, this would be your WebSocket server
      // For now, we'll simulate with a mock connection
      this.simulateConnection();
    } catch (error) {
      console.error('WebSocket connection failed:', error);
      this.handleReconnect();
    }
  }

  private simulateConnection() {
    // Simulate WebSocket connection with intervals for demo
    const eventInterval = setInterval(() => {
      const mockEvent = this.generateMockEvent();
      this.eventCallbacks.forEach(callback => callback(mockEvent));
    }, 15000); // New event every 15 seconds

    const feedInterval = setInterval(() => {
      const mockFeeds = this.generateMockFeeds();
      this.feedCallbacks.forEach(callback => callback(mockFeeds));
    }, 30000); // Update feeds every 30 seconds

    // Cleanup function
    this.cleanup = () => {
      clearInterval(eventInterval);
      clearInterval(feedInterval);
    };
  }

  private cleanup: (() => void) | null = null;

  private handleReconnect() {
    if (this.reconnectAttempts < this.maxReconnectAttempts) {
      this.reconnectAttempts++;
      setTimeout(() => {
        console.log(`Attempting to reconnect... (${this.reconnectAttempts}/${this.maxReconnectAttempts})`);
        this.connect();
      }, this.reconnectInterval);
    }
  }

  private generateMockEvent(): PoliceEvent {
    const locations = [
      { address: '1st Ave & Main St', city: 'Los Angeles', state: 'CA', coordinates: { lat: 34.0522, lng: -118.2437 } },
      { address: 'Times Square', city: 'New York', state: 'NY', coordinates: { lat: 40.7589, lng: -73.9851 } },
      { address: 'Michigan Ave', city: 'Chicago', state: 'IL', coordinates: { lat: 41.8781, lng: -87.6298 } },
      { address: 'Downtown', city: 'Houston', state: 'TX', coordinates: { lat: 29.7604, lng: -95.3698 } },
      { address: 'Central Plaza', city: 'Phoenix', state: 'AZ', coordinates: { lat: 33.4484, lng: -112.0740 } }
    ];

    const eventTypes = [
      { type: 'incident' as const, titles: ['Domestic Disturbance', 'Suspicious Activity', 'Noise Complaint', 'Vandalism Report'] },
      { type: 'traffic' as const, titles: ['Traffic Stop', 'Vehicle Accident', 'Road Closure', 'DUI Checkpoint'] },
      { type: 'emergency' as const, titles: ['Medical Emergency', 'Fire Response', 'Assault Report', 'Armed Robbery'] },
      { type: 'investigation' as const, titles: ['Follow-up Investigation', 'Witness Interview', 'Evidence Collection', 'Case Review'] }
    ];

    const severities: PoliceEvent['severity'][] = ['low', 'medium', 'high', 'critical'];
    const statuses: PoliceEvent['status'][] = ['dispatched', 'enroute', 'onscene', 'investigating'];

    const location = locations[Math.floor(Math.random() * locations.length)];
    const eventType = eventTypes[Math.floor(Math.random() * eventTypes.length)];
    const title = eventType.titles[Math.floor(Math.random() * eventType.titles.length)];
    const severity = severities[Math.floor(Math.random() * severities.length)];
    const status = statuses[Math.floor(Math.random() * statuses.length)];

    return {
      id: `event_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      type: eventType.type,
      title,
      description: `${title} reported at ${location.address}. Multiple units responding.`,
      location,
      severity,
      status,
      timestamp: new Date().toISOString(),
      units: [`Unit ${Math.floor(Math.random() * 100) + 1}`, `Unit ${Math.floor(Math.random() * 100) + 1}`],
      frequency: `460.${Math.floor(Math.random() * 9000) + 1000}`,
      source: 'scanner',
      isLive: true
    };
  }

  private generateMockFeeds(): ScannerFeed[] {
    return [
      {
        id: 'lapd_central',
        name: 'LAPD Central Division',
        city: 'Los Angeles',
        state: 'CA',
        frequency: '460.1750',
        description: 'Los Angeles Police Department - Central Division',
        status: 'online',
        listeners: Math.floor(Math.random() * 200) + 50,
        streamUrl: 'https://broadcastify.com/webPlayer/9053',
        lastActivity: new Date(Date.now() - Math.random() * 300000).toISOString()
      },
      {
        id: 'nypd_manhattan',
        name: 'NYPD Manhattan South',
        city: 'New York',
        state: 'NY',
        frequency: '460.0250',
        description: 'New York Police Department - Manhattan South Precinct',
        status: 'online',
        listeners: Math.floor(Math.random() * 150) + 75,
        streamUrl: 'https://broadcastify.com/webPlayer/9451',
        lastActivity: new Date(Date.now() - Math.random() * 180000).toISOString()
      },
      {
        id: 'cpd_zone10',
        name: 'Chicago PD Zone 10',
        city: 'Chicago',
        state: 'IL',
        frequency: '460.2500',
        description: 'Chicago Police Department - Zone 10',
        status: 'online',
        listeners: Math.floor(Math.random() * 120) + 40,
        streamUrl: 'https://broadcastify.com/webPlayer/13212',
        lastActivity: new Date(Date.now() - Math.random() * 240000).toISOString()
      }
    ];
  }

  public subscribe(eventCallback: (event: PoliceEvent) => void, feedCallback?: (feeds: ScannerFeed[]) => void) {
    this.eventCallbacks.push(eventCallback);
    if (feedCallback) {
      this.feedCallbacks.push(feedCallback);
    }

    // Return unsubscribe function
    return () => {
      this.eventCallbacks = this.eventCallbacks.filter(cb => cb !== eventCallback);
      if (feedCallback) {
        this.feedCallbacks = this.feedCallbacks.filter(cb => cb !== feedCallback);
      }
    };
  }

  public disconnect() {
    if (this.cleanup) {
      this.cleanup();
    }
    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
  }
}

let policeEventService: PoliceEventService | null = null;

export const usePoliceEvents = () => {
  const [events, setEvents] = useState<PoliceEvent[]>([]);
  const [scannerFeeds, setScannerFeeds] = useState<ScannerFeed[]>([]);
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    if (!policeEventService) {
      policeEventService = new PoliceEventService();
    }

    const unsubscribe = policeEventService.subscribe(
      (newEvent: PoliceEvent) => {
        setEvents(prevEvents => {
          // Add new event and keep only the latest 50
          const updatedEvents = [newEvent, ...prevEvents].slice(0, 50);
          return updatedEvents;
        });
      },
      (feeds: ScannerFeed[]) => {
        setScannerFeeds(feeds);
      }
    );

    setIsConnected(true);

    // Generate initial mock data
    const initialEvents = Array.from({ length: 10 }, () =>
      policeEventService!.generateMockEvent()
    ).sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

    setEvents(initialEvents);
    setScannerFeeds(policeEventService!.generateMockFeeds());

    return () => {
      unsubscribe();
      setIsConnected(false);
    };
  }, []);

  const filterEventsByLocation = useCallback((city: string, state?: string) => {
    return events.filter(event => {
      const matchesCity = city.toLowerCase() === 'all' ||
                         event.location.city.toLowerCase().includes(city.toLowerCase());
      const matchesState = !state || event.location.state === state;
      return matchesCity && matchesState;
    });
  }, [events]);

  const getEventsBySeverity = useCallback((severity: PoliceEvent['severity']) => {
    return events.filter(event => event.severity === severity);
  }, [events]);

  return {
    events,
    scannerFeeds,
    isConnected,
    filterEventsByLocation,
    getEventsBySeverity
  };
};

export default usePoliceEvents;