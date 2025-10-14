import { useState, useEffect, useCallback } from 'react';
import { toast } from 'sonner';

export interface NotificationPreferences {
  criticalEvents: boolean;
  highSeverityEvents: boolean;
  locationBasedAlerts: boolean;
  scannerAlerts: boolean;
  soundEnabled: boolean;
  vibrationEnabled: boolean;
  monitoredLocations: string[];
  keywordAlerts: string[];
}

export interface PushNotification {
  id: string;
  title: string;
  body: string;
  icon?: string;
  badge?: string;
  tag?: string;
  data?: any;
  actions?: NotificationAction[];
  timestamp: string;
}

export interface NotificationAction {
  action: string;
  title: string;
  icon?: string;
}

class NotificationService {
  private registration: ServiceWorkerRegistration | null = null;
  private permission: NotificationPermission = 'default';
  private preferences: NotificationPreferences;
  private callbacks: ((notification: PushNotification) => void)[] = [];

  constructor() {
    this.preferences = this.getStoredPreferences();
    this.initializeService();
  }

  private getStoredPreferences(): NotificationPreferences {
    const stored = localStorage.getItem('notification_preferences');
    return stored ? JSON.parse(stored) : {
      criticalEvents: true,
      highSeverityEvents: true,
      locationBasedAlerts: false,
      scannerAlerts: false,
      soundEnabled: true,
      vibrationEnabled: true,
      monitoredLocations: [],
      keywordAlerts: ['excessive force', 'civil rights', 'protest', 'discrimination']
    };
  }

  private async initializeService() {
    // Check if service worker is supported
    if ('serviceWorker' in navigator) {
      try {
        this.registration = await navigator.serviceWorker.register('/sw.js');
        console.log('Service Worker registered successfully');
      } catch (error) {
        console.error('Service Worker registration failed:', error);
      }
    }

    // Check notification permission
    this.permission = Notification.permission;
  }

  public async requestPermission(): Promise<NotificationPermission> {
    if (!('Notification' in window)) {
      console.warn('This browser does not support notifications');
      return 'denied';
    }

    if (this.permission === 'granted') {
      return 'granted';
    }

    try {
      this.permission = await Notification.requestPermission();
      return this.permission;
    } catch (error) {
      console.error('Failed to request notification permission:', error);
      return 'denied';
    }
  }

  public updatePreferences(newPreferences: Partial<NotificationPreferences>) {
    this.preferences = { ...this.preferences, ...newPreferences };
    localStorage.setItem('notification_preferences', JSON.stringify(this.preferences));
  }

  public getPreferences(): NotificationPreferences {
    return { ...this.preferences };
  }

  public async showNotification(notification: PushNotification) {
    // Show toast notification first (always works)
    this.showToastNotification(notification);

    // Show browser notification if permitted and supported
    if (this.permission === 'granted' && 'Notification' in window) {
      try {
        const browserNotification = new Notification(notification.title, {
          body: notification.body,
          icon: notification.icon || '/icons/icon-192x192.png',
          badge: notification.badge || '/icons/badge-72x72.png',
          tag: notification.tag || notification.id,
          data: notification.data,
          requireInteraction: notification.data?.severity === 'critical',
          silent: !this.preferences.soundEnabled,
        });

        // Handle notification click
        browserNotification.onclick = () => {
          window.focus();
          if (notification.data?.url) {
            window.location.href = notification.data.url;
          }
          browserNotification.close();
        };

        // Auto-close after 10 seconds for non-critical events
        if (notification.data?.severity !== 'critical') {
          setTimeout(() => browserNotification.close(), 10000);
        }

        // Vibrate if supported and enabled
        if (this.preferences.vibrationEnabled && 'vibrate' in navigator) {
          navigator.vibrate([200, 100, 200]);
        }
      } catch (error) {
        console.error('Failed to show browser notification:', error);
      }
    }

    // Notify callbacks
    this.callbacks.forEach(callback => callback(notification));
  }

  private showToastNotification(notification: PushNotification) {
    const severity = notification.data?.severity;
    const duration = severity === 'critical' ? 15000 : severity === 'high' ? 10000 : 5000;

    const toastOptions = {
      description: notification.body,
      duration,
      action: notification.actions?.[0] ? {
        label: notification.actions[0].title,
        onClick: () => {
          if (notification.data?.url) {
            window.location.href = notification.data.url;
          }
        }
      } : undefined
    };

    switch (severity) {
      case 'critical':
        toast.error(notification.title, toastOptions);
        break;
      case 'high':
        toast.warning(notification.title, toastOptions);
        break;
      case 'medium':
        toast.info(notification.title, toastOptions);
        break;
      default:
        toast(notification.title, toastOptions);
        break;
    }
  }

  public shouldShowNotification(eventData: any): boolean {
    const { severity, location, title, description } = eventData;

    // Check severity preferences
    if (severity === 'critical' && !this.preferences.criticalEvents) return false;
    if (severity === 'high' && !this.preferences.highSeverityEvents) return false;

    // Check location-based alerts
    if (this.preferences.locationBasedAlerts && this.preferences.monitoredLocations.length > 0) {
      const eventLocation = `${location.city}, ${location.state}`;
      const matchesLocation = this.preferences.monitoredLocations.some(monitored =>
        eventLocation.toLowerCase().includes(monitored.toLowerCase())
      );
      if (!matchesLocation) return false;
    }

    // Check keyword alerts
    if (this.preferences.keywordAlerts.length > 0) {
      const content = `${title} ${description}`.toLowerCase();
      const matchesKeyword = this.preferences.keywordAlerts.some(keyword =>
        content.includes(keyword.toLowerCase())
      );
      if (matchesKeyword) return true;
    }

    return true;
  }

  public subscribe(callback: (notification: PushNotification) => void) {
    this.callbacks.push(callback);
    return () => {
      this.callbacks = this.callbacks.filter(cb => cb !== callback);
    };
  }

  public createEventNotification(eventData: any): PushNotification {
    const severityIcon = {
      critical: '🚨',
      high: '⚠️',
      medium: 'ℹ️',
      low: '📍'
    };

    return {
      id: `event_${eventData.id}`,
      title: `${severityIcon[eventData.severity]} ${eventData.title}`,
      body: `${eventData.location.address}, ${eventData.location.city} - ${eventData.description}`,
      icon: '/icons/icon-192x192.png',
      tag: `police_event_${eventData.severity}`,
      data: {
        eventId: eventData.id,
        severity: eventData.severity,
        url: `/map?event=${eventData.id}`,
        timestamp: eventData.timestamp
      },
      actions: [
        {
          action: 'view',
          title: 'View Details',
          icon: '/icons/view-icon.png'
        },
        {
          action: 'dismiss',
          title: 'Dismiss',
          icon: '/icons/dismiss-icon.png'
        }
      ],
      timestamp: new Date().toISOString()
    };
  }
}

let notificationService: NotificationService | null = null;

export const useNotifications = () => {
  const [permission, setPermission] = useState<NotificationPermission>('default');
  const [preferences, setPreferences] = useState<NotificationPreferences>({
    criticalEvents: true,
    highSeverityEvents: true,
    locationBasedAlerts: false,
    scannerAlerts: false,
    soundEnabled: true,
    vibrationEnabled: true,
    monitoredLocations: [],
    keywordAlerts: []
  });
  const [isSupported, setIsSupported] = useState(false);

  useEffect(() => {
    if (!notificationService) {
      notificationService = new NotificationService();
    }

    setIsSupported('Notification' in window && 'serviceWorker' in navigator);
    setPermission(Notification.permission);
    setPreferences(notificationService.getPreferences());
  }, []);

  const requestPermission = useCallback(async () => {
    if (notificationService) {
      const newPermission = await notificationService.requestPermission();
      setPermission(newPermission);
      return newPermission;
    }
    return 'denied';
  }, []);

  const updatePreferences = useCallback((newPreferences: Partial<NotificationPreferences>) => {
    if (notificationService) {
      notificationService.updatePreferences(newPreferences);
      setPreferences(notificationService.getPreferences());
    }
  }, []);

  const showNotification = useCallback(async (notification: PushNotification) => {
    if (notificationService) {
      await notificationService.showNotification(notification);
    }
  }, []);

  const createEventNotification = useCallback((eventData: any) => {
    return notificationService?.createEventNotification(eventData);
  }, []);

  const shouldShowNotification = useCallback((eventData: any) => {
    return notificationService?.shouldShowNotification(eventData) ?? false;
  }, []);

  return {
    permission,
    preferences,
    isSupported,
    requestPermission,
    updatePreferences,
    showNotification,
    createEventNotification,
    shouldShowNotification
  };
};

export default useNotifications;