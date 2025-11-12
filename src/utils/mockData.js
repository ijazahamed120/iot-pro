// Mock data for the Smart Inhaler app
export const mockUser = {
  id: 1,
  name: "John Doe",
  email: "john.doe@example.com",
  asthmaType: "Moderate Persistent",
  emergencyContact: "+1-555-0123",
  doctorContact: "Dr. Smith - +1-555-0456",
  medications: ["Albuterol", "Fluticasone"],
  joinDate: "2024-01-15"
};

// Generate usage data for the last 30 days
export const generateUsageData = () => {
  const data = [];
  const today = new Date();

  for (let i = 29; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);

    const baseUsage = Math.floor(Math.random() * 4) + 1; // 1-4 uses per day
    const adherence = Math.random() > 0.2; // 80% adherence rate

    data.push({
      date: date.toISOString().split('T')[0],
      usage: baseUsage,
      adherence,
      symptoms: Math.floor(Math.random() * 4), // 0-3 severity
      peakFlow: Math.floor(Math.random() * 100) + 300 // 300-400 L/min
    });
  }

  return data;
};

// Generate hourly data for today
export const generateHourlyData = () => {
  const data = [];
  const today = new Date();

  for (let hour = 0; hour < 24; hour++) {
    data.push({
      hour: `${hour.toString().padStart(2, '0')}:00`,
      usage: Math.random() > 0.7 ? 1 : 0,
      symptoms: Math.random() > 0.8 ? Math.floor(Math.random() * 3) : 0
    });
  }

  return data;
};

// Generate weekly summary data
export const generateWeeklyData = () => {
  const weeks = [];
  const today = new Date();

  for (let week = 3; week >= 0; week--) {
    const weekStart = new Date(today);
    weekStart.setDate(today.getDate() - (week * 7));

    weeks.push({
      week: `Week ${4 - week}`,
      startDate: weekStart.toISOString().split('T')[0],
      totalUsage: Math.floor(Math.random() * 20) + 10,
      adherenceRate: Math.floor(Math.random() * 30) + 70, // 70-100%
      avgSymptoms: Math.floor(Math.random() * 3) + 1
    });
  }

  return weeks;
};

// Symptom labels and colors
export const symptomData = {
  labels: ['No Symptoms', 'Mild', 'Moderate', 'Severe'],
  colors: ['#10B981', '#F59E0B', '#EF4444', '#7C2D12']
};

// Real-time data simulation
export class InhalerDataSimulator {
  constructor(callback) {
    this.callback = callback;
    this.isRunning = false;
    this.interval = null;
    this.currentFSRPressure = 85.0;
    this.doseCount = 42;
    this.remainingDoses = 8;
  }

  start() {
    if (this.isRunning) return;

    this.isRunning = true;
    this.interval = setInterval(() => {
      // Simulate FSR pressure variations
      this.currentFSRPressure += (Math.random() - 0.5) * 5;
      this.currentFSRPressure = Math.max(70, Math.min(100, this.currentFSRPressure));

      // Occasionally simulate dose taken
      if (Math.random() > 0.95) {
        this.doseCount++;
        this.remainingDoses = Math.max(0, this.remainingDoses - 1);
      }

      const mockData = {
        timestamp: new Date().toISOString(),
        fsrPressure: Math.round(this.currentFSRPressure * 10) / 10,
        dosesTaken: this.doseCount,
        remainingDoses: this.remainingDoses,
        battery: Math.floor(Math.random() * 20) + 80, // 80-100%
        usage: Math.random() > 0.8 ? 1 : 0,
        location: {
          lat: 40.7128 + (Math.random() - 0.5) * 0.1,
          lng: -74.0060 + (Math.random() - 0.5) * 0.1
        }
      };

      this.callback(mockData);
    }, 5000); // Update every 5 seconds
  }

  stop() {
    if (this.interval) {
      clearInterval(this.interval);
      this.interval = null;
    }
    this.isRunning = false;
  }
}

// ThingSpeak API simulation - matches Arduino code structure
export const simulateThingSpeakAPI = async (channelId = "YOUR_CHANNEL_ID") => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 500));
  
  // Simulate realistic FSR values (matching Arduino threshold of 1000+)
  const fsrValue = Math.floor(Math.random() * 2000 + 800); // 800-2800 range
  const remainingDoses = Math.floor(Math.random() * 15) + 1; // 1-15 doses
  
  return {
    channel: {
      id: channelId,
      name: "Smart Inhaler IoT Data",
      description: "ESP32 Smart Inhaler with FSR sensor data",
      latitude: "40.7128",
      longitude: "-74.0060",
      field1: "FSR Value",
      field2: "Remaining Doses", 
      created_at: "2024-01-01T00:00:00Z",
      updated_at: new Date().toISOString()
    },
    feeds: [
      {
        created_at: new Date().toISOString(),
        entry_id: Date.now(),
        field1: fsrValue.toString(), // FSR sensor reading
        field2: remainingDoses.toString(), // Remaining doses
      }
    ]
  };
};

// Real ThingSpeak API integration function
export const fetchThingSpeakData = async (channelId, apiKey, numResults = 1) => {
  try {
    const url = `https://api.thingspeak.com/channels/${channelId}/feeds.json?api_key=${apiKey}&results=${numResults}`;
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching ThingSpeak data:', error);
    // Fallback to simulation if real API fails
    return await simulateThingSpeakAPI(channelId);
  }
};

// Simulate local server data endpoint
export const simulateLocalServerData = async () => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 300));
  
  return {
    status: "success",
    timestamp: new Date().toISOString(),
    data: {
      fsrPressure: Math.round((Math.random() * 20 + 80) * 10) / 10,
      dosesTaken: Math.floor(Math.random() * 50 + 30),
      remainingDoses: Math.floor(Math.random() * 20 + 5),
      batteryLevel: Math.floor(Math.random() * 20 + 80),
      lastSync: new Date().toISOString(),
      deviceId: "ESP32_001",
      wifiSignal: Math.floor(Math.random() * 30 + 70) // 70-100%
    }
  };
};
