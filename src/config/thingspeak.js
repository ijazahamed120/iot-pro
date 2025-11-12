// ThingSpeak Configuration
// Replace these with your actual ThingSpeak channel details

export const THINGSPEAK_CONFIG = {
  // Your ThingSpeak Channel ID
  CHANNEL_ID: "YOUR_CHANNEL_ID", // Replace with actual channel ID
  
  // Your ThingSpeak Read API Key
  READ_API_KEY: "YOUR_READ_API_KEY", // Replace with actual read API key
  
  // Your ThingSpeak Write API Key (if needed for writing data)
  WRITE_API_KEY: "MR8FNHQJ5O375JX3", // From your Arduino code
  
  // Field mappings based on your Arduino code
  FIELDS: {
    FSR_VALUE: "field1",      // FSR sensor reading
    REMAINING_DOSES: "field2", // Remaining doses count
  },
  
  // API endpoints
  ENDPOINTS: {
    READ: "https://api.thingspeak.com/channels",
    WRITE: "https://api.thingspeak.com/update"
  },
  
  // Update intervals
  UPDATE_INTERVAL: 5000, // 5 seconds (matches Arduino delay)
  
  // FSR threshold (matches Arduino code)
  FSR_THRESHOLD: 1000,
  
  // Total doses (matches Arduino code)
  TOTAL_DOSES: 15,
  
  // Low dose warning threshold (matches Arduino code)
  LOW_DOSE_WARNING: 10
};

// Helper function to build ThingSpeak URL
export const buildThingSpeakURL = (channelId, apiKey, options = {}) => {
  const {
    results = 1,
    start = null,
    end = null,
    timezone = 'UTC'
  } = options;
  
  let url = `${THINGSPEAK_CONFIG.ENDPOINTS.READ}/${channelId}/feeds.json?api_key=${apiKey}&results=${results}&timezone=${timezone}`;
  
  if (start) url += `&start=${start}`;
  if (end) url += `&end=${end}`;
  
  return url;
};

// Helper function to parse ThingSpeak data
export const parseThingSpeakData = (data) => {
  if (!data || !data.feeds || data.feeds.length === 0) {
    return null;
  }
  
  const latestFeed = data.feeds[data.feeds.length - 1];
  
  return {
    timestamp: latestFeed.created_at,
    fsrValue: parseInt(latestFeed.field1) || 0,
    remainingDoses: parseInt(latestFeed.field2) || 0,
    entryId: latestFeed.entry_id,
    channelInfo: {
      id: data.channel.id,
      name: data.channel.name,
      description: data.channel.description,
      lastUpdated: data.channel.updated_at
    }
  };
};
