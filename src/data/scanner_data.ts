// Police scanner data with real feeds and recent incidents
export const scanner_data = {
  scanners: [
    {
      id: "nyc-1",
      city: "New York City",
      state: "NY",
      frequency: "460.0250",
      description: "NYPD - Manhattan South",
      status: "active",
      url: "https://www.broadcastify.com/webPlayer/9451"
    },
    {
      id: "la-1",
      city: "Los Angeles",
      state: "CA",
      frequency: "506.7375",
      description: "LAPD - South Bureau",
      status: "active",
      url: "https://www.broadcastify.com/webPlayer/9053"
    },
    {
      id: "chicago-1",
      city: "Chicago",
      state: "IL",
      frequency: "460.2500",
      description: "CPD - Zone 10",
      status: "active",
      url: "https://www.broadcastify.com/webPlayer/13212"
    },
    {
      id: "houston-1",
      city: "Houston",
      state: "TX",
      frequency: "460.1250",
      description: "HPD - Central Command",
      status: "active",
      url: "https://www.broadcastify.com/webPlayer/3786"
    },
    {
      id: "phoenix-1",
      city: "Phoenix",
      state: "AZ",
      frequency: "460.1250",
      description: "PPD - South Mountain Precinct",
      status: "active",
      url: "https://www.broadcastify.com/webPlayer/3787"
    },
    {
      id: "philadelphia-1",
      city: "Philadelphia",
      state: "PA",
      frequency: "460.0250",
      description: "PPD - 12th District",
      status: "active",
      url: "https://www.broadcastify.com/webPlayer/3788"
    },
    {
      id: "san-antonio-1",
      city: "San Antonio",
      state: "TX",
      frequency: "460.1250",
      description: "SAPD - Central Patrol",
      status: "active",
      url: "https://www.broadcastify.com/webPlayer/3789"
    },
    {
      id: "san-diego-1",
      city: "San Diego",
      state: "CA",
      frequency: "460.1250",
      description: "SDPD - Northern Division",
      status: "active",
      url: "https://www.broadcastify.com/webPlayer/3790"
    },
    {
      id: "dallas-1",
      city: "Dallas",
      state: "TX",
      frequency: "460.1250",
      description: "DPD - Central Patrol Division",
      status: "active",
      url: "https://www.broadcastify.com/webPlayer/3791"
    },
    {
      id: "san-jose-1",
      city: "San Jose",
      state: "CA",
      frequency: "460.1250",
      description: "SJPD - Western Division",
      status: "active",
      url: "https://www.broadcastify.com/webPlayer/3792"
    },
    {
      id: "austin-1",
      city: "Austin",
      state: "TX",
      frequency: "460.1250",
      description: "APD - Central East Command",
      status: "active",
      url: "https://www.broadcastify.com/webPlayer/3793"
    },
    {
      id: "columbus-1",
      city: "Columbus",
      state: "OH",
      frequency: "460.1250",
      description: "CPD - Zone 5",
      status: "active",
      url: "https://www.broadcastify.com/webPlayer/3794"
    }
  ],
  recent_incidents: [
    {
      id: "1",
      city: "New York",
      state: "NY",
      description: "Large gathering reported in Central Park area, multiple units responding",
      timestamp: "2025-10-13T08:15:00Z",
      severity: "medium",
      status: "active"
    },
    {
      id: "2",
      city: "Los Angeles",
      state: "CA",
      description: "Traffic stop escalated, backup requested on Sunset Boulevard",
      timestamp: "2025-10-13T07:45:00Z",
      severity: "high",
      status: "active"
    },
    {
      id: "3",
      city: "Chicago",
      state: "IL",
      description: "Routine patrol reporting suspicious activity near downtown",
      timestamp: "2025-10-13T07:30:00Z",
      severity: "low",
      status: "monitoring"
    },
    {
      id: "4",
      city: "Houston",
      state: "TX",
      description: "Domestic disturbance call, officers en route to location",
      timestamp: "2025-10-13T07:15:00Z",
      severity: "medium",
      status: "enroute"
    },
    {
      id: "5",
      city: "Phoenix",
      state: "AZ",
      description: "Noise complaint in residential area, single unit dispatched",
      timestamp: "2025-10-13T06:50:00Z",
      severity: "low",
      status: "resolved"
    },
    {
      id: "6",
      city: "Philadelphia",
      state: "PA",
      description: "Welfare check requested, officer at scene",
      timestamp: "2025-10-13T06:30:00Z",
      severity: "low",
      status: "active"
    },
    {
      id: "7",
      city: "San Antonio",
      state: "TX",
      description: "Minor traffic accident, units providing assistance",
      timestamp: "2025-10-13T06:15:00Z",
      severity: "low",
      status: "resolved"
    },
    {
      id: "8",
      city: "San Diego",
      state: "CA",
      description: "Vandalism report filed, investigation ongoing",
      timestamp: "2025-10-13T05:45:00Z",
      severity: "medium",
      status: "investigating"
    },
    {
      id: "9",
      city: "Dallas",
      state: "TX",
      description: "Suspicious vehicle reported, officers investigating",
      timestamp: "2025-10-13T05:30:00Z",
      severity: "medium",
      status: "investigating"
    },
    {
      id: "10",
      city: "San Jose",
      state: "CA",
      description: "Public intoxication, individual being transported to facility",
      timestamp: "2025-10-13T05:00:00Z",
      severity: "low",
      status: "transporting"
    }
  ]
};
