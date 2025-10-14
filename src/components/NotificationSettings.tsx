import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useNotifications } from '@/hooks/useNotifications';
import { toast } from 'sonner';
import {
  Bell, BellRing, Volume2, VolumeX, Vibrate, MapPin,
  Plus, X, AlertTriangle, Zap, Settings, Shield
} from 'lucide-react';

const NotificationSettings = () => {
  const {
    permission,
    preferences,
    isSupported,
    requestPermission,
    updatePreferences,
    showNotification
  } = useNotifications();

  const [newLocation, setNewLocation] = useState('');
  const [newKeyword, setNewKeyword] = useState('');
  const [testNotificationSent, setTestNotificationSent] = useState(false);

  const handlePermissionRequest = async () => {
    const result = await requestPermission();
    if (result === 'granted') {
      toast.success('Notifications enabled successfully!');
    } else if (result === 'denied') {
      toast.error('Notifications were denied. You can enable them in your browser settings.');
    }
  };

  const addMonitoredLocation = () => {
    if (newLocation.trim() && !preferences.monitoredLocations.includes(newLocation.trim())) {
      updatePreferences({
        monitoredLocations: [...preferences.monitoredLocations, newLocation.trim()]
      });
      setNewLocation('');
      toast.success(`Added ${newLocation.trim()} to monitored locations`);
    }
  };

  const removeMonitoredLocation = (location: string) => {
    updatePreferences({
      monitoredLocations: preferences.monitoredLocations.filter(loc => loc !== location)
    });
    toast.info(`Removed ${location} from monitored locations`);
  };

  const addKeywordAlert = () => {
    if (newKeyword.trim() && !preferences.keywordAlerts.includes(newKeyword.trim().toLowerCase())) {
      updatePreferences({
        keywordAlerts: [...preferences.keywordAlerts, newKeyword.trim().toLowerCase()]
      });
      setNewKeyword('');
      toast.success(`Added "${newKeyword.trim()}" to keyword alerts`);
    }
  };

  const removeKeywordAlert = (keyword: string) => {
    updatePreferences({
      keywordAlerts: preferences.keywordAlerts.filter(kw => kw !== keyword)
    });
    toast.info(`Removed "${keyword}" from keyword alerts`);
  };

  const sendTestNotification = async () => {
    if (permission !== 'granted') {
      toast.error('Please enable notifications first');
      return;
    }

    const testNotification = {
      id: `test_${Date.now()}`,
      title: '🚨 Test Alert: High Priority Event',
      body: 'This is a test notification from Civil Rights Tool. Your alerts are working properly!',
      icon: '/icons/icon-192x192.png',
      tag: 'test_notification',
      data: {
        severity: 'high',
        eventId: 'test_event',
        url: '/map',
        timestamp: new Date().toISOString()
      },
      actions: [
        { action: 'view', title: 'View Map', icon: '/icons/view-icon.png' },
        { action: 'dismiss', title: 'Dismiss', icon: '/icons/dismiss-icon.png' }
      ],
      timestamp: new Date().toISOString()
    };

    await showNotification(testNotification);
    setTestNotificationSent(true);
    setTimeout(() => setTestNotificationSent(false), 3000);
  };

  const getPermissionStatus = () => {
    switch (permission) {
      case 'granted':
        return { color: 'text-green-600', icon: BellRing, text: 'Enabled' };
      case 'denied':
        return { color: 'text-red-600', icon: Bell, text: 'Denied' };
      default:
        return { color: 'text-yellow-600', icon: Bell, text: 'Not Set' };
    }
  };

  const permissionStatus = getPermissionStatus();

  return (
    <div className="space-y-6">
      {/* Permission Status */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings className="w-5 h-5" />
            Notification Settings
          </CardTitle>
          <CardDescription>
            Configure how and when you receive alerts about police events
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Browser Support Check */}
          {!isSupported && (
            <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <div className="flex items-center gap-2 text-yellow-800">
                <AlertTriangle className="w-5 h-5" />
                <span className="font-medium">Limited Support</span>
              </div>
              <p className="text-sm text-yellow-700 mt-1">
                Your browser has limited notification support. Some features may not work as expected.
              </p>
            </div>
          )}

          {/* Permission Status */}
          <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
            <div className="flex items-center gap-3">
              <permissionStatus.icon className={`w-5 h-5 ${permissionStatus.color}`} />
              <div>
                <div className="font-medium">Notification Permission</div>
                <div className="text-sm text-muted-foreground">
                  Status: <span className={permissionStatus.color}>{permissionStatus.text}</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {permission !== 'granted' && (
                <Button onClick={handlePermissionRequest}>
                  Enable Notifications
                </Button>
              )}
              <Button
                variant="outline"
                onClick={sendTestNotification}
                disabled={permission !== 'granted' || testNotificationSent}
              >
                {testNotificationSent ? (
                  <>
                    <Zap className="w-4 h-4 mr-2" />
                    Sent!
                  </>
                ) : (
                  'Test Alert'
                )}
              </Button>
            </div>
          </div>

          <Separator />

          {/* Event Type Preferences */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Event Types</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-red-600" />
                  <Label htmlFor="critical-events" className="font-medium">
                    Critical Events
                  </Label>
                  <Badge variant="destructive" className="text-xs">
                    HIGH PRIORITY
                  </Badge>
                </div>
                <Switch
                  id="critical-events"
                  checked={preferences.criticalEvents}
                  onCheckedChange={(checked) =>
                    updatePreferences({ criticalEvents: checked })
                  }
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-orange-600" />
                  <Label htmlFor="high-severity" className="font-medium">
                    High Severity Events
                  </Label>
                </div>
                <Switch
                  id="high-severity"
                  checked={preferences.highSeverityEvents}
                  onCheckedChange={(checked) =>
                    updatePreferences({ highSeverityEvents: checked })
                  }
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Volume2 className="w-4 h-4 text-blue-600" />
                  <Label htmlFor="scanner-alerts" className="font-medium">
                    Scanner Audio Alerts
                  </Label>
                </div>
                <Switch
                  id="scanner-alerts"
                  checked={preferences.scannerAlerts}
                  onCheckedChange={(checked) =>
                    updatePreferences({ scannerAlerts: checked })
                  }
                />
              </div>
            </div>
          </div>

          <Separator />

          {/* Audio and Vibration Settings */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Alert Behavior</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  {preferences.soundEnabled ? (
                    <Volume2 className="w-4 h-4" />
                  ) : (
                    <VolumeX className="w-4 h-4" />
                  )}
                  <Label htmlFor="sound-enabled">
                    Sound Notifications
                  </Label>
                </div>
                <Switch
                  id="sound-enabled"
                  checked={preferences.soundEnabled}
                  onCheckedChange={(checked) =>
                    updatePreferences({ soundEnabled: checked })
                  }
                />
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Vibrate className="w-4 h-4" />
                  <Label htmlFor="vibration-enabled">
                    Vibration (Mobile)
                  </Label>
                </div>
                <Switch
                  id="vibration-enabled"
                  checked={preferences.vibrationEnabled}
                  onCheckedChange={(checked) =>
                    updatePreferences({ vibrationEnabled: checked })
                  }
                />
              </div>
            </div>
          </div>

          <Separator />

          {/* Location-Based Alerts */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                Location-Based Alerts
              </h3>
              <Switch
                checked={preferences.locationBasedAlerts}
                onCheckedChange={(checked) =>
                  updatePreferences({ locationBasedAlerts: checked })
                }
              />
            </div>

            {preferences.locationBasedAlerts && (
              <>
                <div className="flex gap-2">
                  <Input
                    placeholder="Enter city, state (e.g., Los Angeles, CA)"
                    value={newLocation}
                    onChange={(e) => setNewLocation(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        addMonitoredLocation();
                      }
                    }}
                  />
                  <Button onClick={addMonitoredLocation}>
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>

                <div className="flex flex-wrap gap-2">
                  {preferences.monitoredLocations.map((location) => (
                    <Badge key={location} variant="outline" className="flex items-center gap-1">
                      {location}
                      <Button
                        size="sm"
                        variant="ghost"
                        className="h-4 w-4 p-0 hover:bg-destructive hover:text-destructive-foreground"
                        onClick={() => removeMonitoredLocation(location)}
                      >
                        <X className="w-3 h-3" />
                      </Button>
                    </Badge>
                  ))}
                </div>

                {preferences.monitoredLocations.length === 0 && (
                  <p className="text-sm text-muted-foreground">
                    No locations being monitored. Add cities above to receive location-specific alerts.
                  </p>
                )}
              </>
            )}
          </div>

          <Separator />

          {/* Keyword Alerts */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Keyword Alerts</h3>
            <div className="flex gap-2">
              <Input
                placeholder="Enter keyword or phrase"
                value={newKeyword}
                onChange={(e) => setNewKeyword(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === 'Enter') {
                    addKeywordAlert();
                  }
                }}
              />
              <Button onClick={addKeywordAlert}>
                <Plus className="w-4 h-4" />
              </Button>
            </div>

            <div className="flex flex-wrap gap-2">
              {preferences.keywordAlerts.map((keyword) => (
                <Badge key={keyword} variant="secondary" className="flex items-center gap-1">
                  {keyword}
                  <Button
                    size="sm"
                    variant="ghost"
                    className="h-4 w-4 p-0 hover:bg-destructive hover:text-destructive-foreground"
                    onClick={() => removeKeywordAlert(keyword)}
                  >
                    <X className="w-3 h-3" />
                  </Button>
                </Badge>
              ))}
            </div>

            <p className="text-sm text-muted-foreground">
              Receive alerts when events contain these keywords in their title or description.
              Default keywords include terms related to civil rights violations.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Help Information */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Notification Help</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="text-sm">
            <h4 className="font-medium mb-1">How Notifications Work:</h4>
            <ul className="list-disc list-inside space-y-1 text-muted-foreground">
              <li>Critical events always show prominent alerts regardless of other settings</li>
              <li>Location alerts only trigger for events in your monitored cities</li>
              <li>Keyword alerts scan event titles and descriptions</li>
              <li>Browser notifications require permission and may be blocked by system settings</li>
              <li>Mobile devices may show notifications differently based on your browser and OS</li>
            </ul>
          </div>
          <div className="text-sm">
            <h4 className="font-medium mb-1">Troubleshooting:</h4>
            <ul className="list-disc list-inside space-y-1 text-muted-foreground">
              <li>If notifications don't work, check your browser's notification permissions</li>
              <li>Some browsers require HTTPS for notifications to function</li>
              <li>Notifications may be delayed or blocked by system Do Not Disturb modes</li>
              <li>Clear your browser cache if notifications stop working</li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default NotificationSettings;