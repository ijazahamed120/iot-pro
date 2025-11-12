// Frontend Data Storage Utility for Smart Inhaler
// This handles storing dose data, FSR readings, and patient history in localStorage

export class InhalerDataStorage {
  constructor(userId) {
    this.userId = userId;
    this.storageKey = `inhaler_data_${userId}`;
    this.initializeStorage();
  }

  // Initialize storage with default data structure
  initializeStorage() {
    const existingData = this.getData();
    if (!existingData) {
      const defaultData = {
        userId: this.userId,
        totalDoses: 15,
        remainingDoses: 15,
        dosesTaken: 0,
        createdAt: new Date().toISOString(),
        lastUpdated: new Date().toISOString(),
        doseHistory: [],
        fsrReadings: [],
        alerts: [],
        settings: {
          lowDoseThreshold: 10,
          fsrThreshold: 1000
        }
      };
      this.saveData(defaultData);
      return defaultData;
    }
    return existingData;
  }

  // Get all stored data
  getData() {
    try {
      const data = localStorage.getItem(this.storageKey);
      return data ? JSON.parse(data) : null;
    } catch (error) {
      console.error('Error reading inhaler data:', error);
      return null;
    }
  }

  // Save data to localStorage
  saveData(data) {
    try {
      data.lastUpdated = new Date().toISOString();
      localStorage.setItem(this.storageKey, JSON.stringify(data));
      return true;
    } catch (error) {
      console.error('Error saving inhaler data:', error);
      return false;
    }
  }

  // Record a new dose taken
  takeDose(fsrValue) {
    const data = this.getData();
    if (!data || data.remainingDoses <= 0) {
      return { success: false, message: 'No doses remaining' };
    }

    // Update dose counts
    data.remainingDoses -= 1;
    data.dosesTaken += 1;

    // Add to dose history
    const doseRecord = {
      id: Date.now(),
      timestamp: new Date().toISOString(),
      date: new Date().toISOString().split('T')[0],
      time: new Date().toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit',
        hour12: true 
      }),
      fsrValue: fsrValue,
      fsrPressure: (fsrValue / 10).toFixed(1), // Convert to pressure reading
      doseNumber: data.dosesTaken
    };

    data.doseHistory.unshift(doseRecord); // Add to beginning of array

    // Keep only last 50 dose records
    if (data.doseHistory.length > 50) {
      data.doseHistory = data.doseHistory.slice(0, 50);
    }

    // Check for alerts
    this.checkAndAddAlerts(data);

    // Save updated data
    const saved = this.saveData(data);
    
    return {
      success: saved,
      message: saved ? 'Dose recorded successfully' : 'Failed to save dose',
      data: {
        remainingDoses: data.remainingDoses,
        dosesTaken: data.dosesTaken,
        doseRecord: doseRecord
      }
    };
  }

  // Add FSR reading (without taking a dose)
  addFSRReading(fsrValue) {
    const data = this.getData();
    if (!data) return false;

    const reading = {
      id: Date.now(),
      timestamp: new Date().toISOString(),
      time: new Date().toLocaleTimeString('en-US', { 
        hour: '2-digit', 
        minute: '2-digit' 
      }),
      fsrValue: fsrValue,
      pressure: (fsrValue / 10).toFixed(1)
    };

    // Add to FSR readings
    data.fsrReadings.unshift(reading);

    // Keep only last 100 FSR readings
    if (data.fsrReadings.length > 100) {
      data.fsrReadings = data.fsrReadings.slice(0, 100);
    }

    return this.saveData(data);
  }

  // Check for alerts and add them
  checkAndAddAlerts(data) {
    const now = new Date().toISOString();
    
    // Clear old alerts
    data.alerts = data.alerts.filter(alert => 
      new Date(alert.timestamp).getTime() > Date.now() - (24 * 60 * 60 * 1000) // Keep alerts for 24 hours
    );

    // Low dose alert
    if (data.remainingDoses <= data.settings.lowDoseThreshold) {
      const existingLowDoseAlert = data.alerts.find(alert => alert.type === 'low_dose');
      if (!existingLowDoseAlert) {
        data.alerts.push({
          id: Date.now(),
          type: 'low_dose',
          title: 'Low Dose Warning',
          message: `Only ${data.remainingDoses} doses remaining. Please refill your inhaler.`,
          severity: data.remainingDoses <= 5 ? 'critical' : 'warning',
          timestamp: now
        });
      }
    }

    // Empty inhaler alert
    if (data.remainingDoses === 0) {
      const existingEmptyAlert = data.alerts.find(alert => alert.type === 'empty_inhaler');
      if (!existingEmptyAlert) {
        data.alerts.push({
          id: Date.now() + 1,
          type: 'empty_inhaler',
          title: 'Inhaler Empty',
          message: 'Your inhaler is empty. Please replace the canister immediately.',
          severity: 'critical',
          timestamp: now
        });
      }
    }
  }

  // Refill inhaler (reset doses)
  refillInhaler(newTotalDoses = 15) {
    const data = this.getData();
    if (!data) return false;

    data.totalDoses = newTotalDoses;
    data.remainingDoses = newTotalDoses;
    
    // Add refill record
    const refillRecord = {
      id: Date.now(),
      timestamp: new Date().toISOString(),
      type: 'refill',
      doses: newTotalDoses
    };

    if (!data.refillHistory) {
      data.refillHistory = [];
    }
    data.refillHistory.unshift(refillRecord);

    // Clear dose-related alerts
    data.alerts = data.alerts.filter(alert => 
      alert.type !== 'low_dose' && alert.type !== 'empty_inhaler'
    );

    return this.saveData(data);
  }

  // Get dose history for charts
  getDoseHistoryForChart(days = 7) {
    const data = this.getData();
    if (!data || !data.doseHistory) return null;

    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - days);

    const recentHistory = data.doseHistory.filter(dose => 
      new Date(dose.timestamp) >= cutoffDate
    );

    // Group by date
    const groupedByDate = {};
    recentHistory.forEach(dose => {
      const date = dose.date;
      if (!groupedByDate[date]) {
        groupedByDate[date] = {
          date: date,
          doses: 0,
          avgFSRPressure: 0,
          fsrReadings: []
        };
      }
      groupedByDate[date].doses += 1;
      groupedByDate[date].fsrReadings.push(dose.fsrValue);
    });

    // Calculate averages
    Object.keys(groupedByDate).forEach(date => {
      const group = groupedByDate[date];
      group.avgFSRPressure = Math.round(
        group.fsrReadings.reduce((sum, val) => sum + val, 0) / group.fsrReadings.length
      );
    });

    return Object.values(groupedByDate).sort((a, b) => new Date(a.date) - new Date(b.date));
  }

  // Get current stats
  getCurrentStats() {
    const data = this.getData();
    if (!data) return null;

    return {
      totalDoses: data.totalDoses,
      remainingDoses: data.remainingDoses,
      dosesTaken: data.dosesTaken,
      lastUpdated: data.lastUpdated,
      alerts: data.alerts,
      adherenceRate: this.calculateAdherenceRate(),
      lastDose: data.doseHistory.length > 0 ? data.doseHistory[0] : null,
      currentFSR: data.fsrReadings.length > 0 ? data.fsrReadings[0].fsrValue : 0
    };
  }

  // Calculate adherence rate (simplified)
  calculateAdherenceRate() {
    const data = this.getData();
    if (!data || !data.doseHistory.length) return 100;

    // Simple calculation: doses taken vs expected (2-4 doses per day)
    const daysSinceStart = Math.max(1, Math.ceil(
      (new Date() - new Date(data.createdAt)) / (1000 * 60 * 60 * 24)
    ));
    
    const expectedDoses = daysSinceStart * 2.5; // Average 2.5 doses per day
    const adherenceRate = Math.min(100, Math.round((data.dosesTaken / expectedDoses) * 100));
    
    return adherenceRate;
  }

  // Export data for reports
  exportData() {
    const data = this.getData();
    if (!data) return null;

    return {
      ...data,
      exportedAt: new Date().toISOString(),
      summary: this.getCurrentStats()
    };
  }

  // Clear all data (for testing)
  clearData() {
    localStorage.removeItem(this.storageKey);
    return this.initializeStorage();
  }
}

// Global utility functions
export const createInhalerStorage = (userId) => {
  return new InhalerDataStorage(userId);
};

export const simulateDoseTaken = (storage, fsrValue = null) => {
  // Simulate FSR value if not provided
  if (!fsrValue) {
    fsrValue = Math.floor(Math.random() * 1500 + 1000); // 1000-2500 range
  }
  
  return storage.takeDose(fsrValue);
};

export const simulateFSRReading = (storage) => {
  const fsrValue = Math.floor(Math.random() * 2000 + 800); // 800-2800 range
  storage.addFSRReading(fsrValue);
  return fsrValue;
};
