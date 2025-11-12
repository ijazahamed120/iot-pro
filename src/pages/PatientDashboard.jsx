import React, { useState, useEffect } from 'react';
import {
  FiActivity,
  FiTrendingUp,
  FiClock,
  FiBattery,
  FiAlertTriangle,
  FiDownload,
  FiRefreshCw,
  FiWifi
} from 'react-icons/fi';
import Card from '../components/Card';
import Button from '../components/Button';
import ChartComponent from '../components/ChartComponent';
import { fetchThingSpeakData, simulateThingSpeakAPI } from '../utils/mockData';
import { THINGSPEAK_CONFIG, parseThingSpeakData } from '../config/thingspeak';
import { createInhalerStorage, simulateDoseTaken, simulateFSRReading } from '../utils/dataStorage';
import './Dashboard.css';

const PatientDashboard = () => {
  const [liveData, setLiveData] = useState({
    currentFSRPressure: 0,
    fsrValue: 0,
    dosesTaken: 0,
    remainingDoses: 0,
    lastUpdated: new Date().toISOString(),
    battery: 85,
    connectionStatus: 'connecting'
  });
  
  const [doseHistory, setDoseHistory] = useState([]);
  const [fsrReadings, setFsrReadings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [thingSpeakData, setThingSpeakData] = useState(null);
  const [dataStorage, setDataStorage] = useState(null);
  const [alerts, setAlerts] = useState([]);

  // Fetch ThingSpeak data
  const fetchLiveData = async () => {
    try {
      setLiveData(prev => ({ ...prev, connectionStatus: 'connecting' }));
      
      // Try to fetch real ThingSpeak data first, fallback to simulation
      const data = await simulateThingSpeakAPI(THINGSPEAK_CONFIG.CHANNEL_ID);
      const parsedData = parseThingSpeakData(data);
      
      if (parsedData) {
        setThingSpeakData(data);
        setLiveData(prev => ({
          ...prev,
          fsrValue: parsedData.fsrValue,
          currentFSRPressure: parsedData.fsrValue > 0 ? (parsedData.fsrValue / 10).toFixed(1) : prev.currentFSRPressure,
          remainingDoses: parsedData.remainingDoses,
          dosesTaken: THINGSPEAK_CONFIG.TOTAL_DOSES - parsedData.remainingDoses,
          lastUpdated: parsedData.timestamp,
          connectionStatus: 'connected'
        }));
      }
    } catch (error) {
      console.error('Error fetching ThingSpeak data:', error);
      setLiveData(prev => ({ ...prev, connectionStatus: 'error' }));
    }
  };

  // Initialize data storage
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user'));
    if (user) {
      const storage = createInhalerStorage(user.id);
      setDataStorage(storage);
      
      // Load stored data
      const storedData = storage.getCurrentStats();
      if (storedData) {
        setLiveData(prev => ({
          ...prev,
          dosesTaken: storedData.dosesTaken,
          remainingDoses: storedData.remainingDoses,
          fsrValue: storedData.currentFSR,
          lastUpdated: storedData.lastUpdated
        }));
        setAlerts(storedData.alerts || []);
      }
    }
  }, []);

  // Handle taking a dose
  const handleTakeDose = () => {
    if (!dataStorage) return;
    
    // Simulate FSR reading when dose is taken
    const fsrValue = Math.floor(Math.random() * 1500 + 1000); // 1000-2500 range
    const result = simulateDoseTaken(dataStorage, fsrValue);
    
    if (result.success) {
      // Update live data
      setLiveData(prev => ({
        ...prev,
        dosesTaken: result.data.dosesTaken,
        remainingDoses: result.data.remainingDoses,
        fsrValue: fsrValue,
        lastUpdated: new Date().toISOString()
      }));
      
      // Update dose history
      const updatedHistory = dataStorage.getData().doseHistory;
      setDoseHistory(updatedHistory.slice(0, 7)); // Last 7 doses
      
      // Update alerts
      const stats = dataStorage.getCurrentStats();
      setAlerts(stats.alerts || []);
      
      // Show success message
      alert(`Dose taken successfully! ${result.data.remainingDoses} doses remaining.`);
    } else {
      alert(result.message);
    }
  };

  // Handle refilling inhaler
  const handleRefillInhaler = () => {
    if (!dataStorage) return;
    
    const success = dataStorage.refillInhaler(15);
    if (success) {
      const stats = dataStorage.getCurrentStats();
      setLiveData(prev => ({
        ...prev,
        dosesTaken: stats.dosesTaken,
        remainingDoses: stats.remainingDoses,
        lastUpdated: stats.lastUpdated
      }));
      setAlerts(stats.alerts || []);
      alert('Inhaler refilled successfully! 15 doses available.');
    }
  };

  // Initialize data and set up polling
  useEffect(() => {
    // Initial data load
    const initializeData = async () => {
      // Mock dose history
      const history = [];
      for (let i = 6; i >= 0; i--) {
        const date = new Date();
        date.setDate(date.getDate() - i);
        history.push({
          date: date.toISOString().split('T')[0],
          time: `${Math.floor(Math.random() * 12 + 6)}:${Math.floor(Math.random() * 60).toString().padStart(2, '0')}`,
          doses: Math.floor(Math.random() * 4 + 1),
          fsrPressure: Math.round((Math.random() * 2000 + 800)) // Match Arduino FSR range
        });
      }
      setDoseHistory(history);

      // Mock FSR readings over time
      const readings = [];
      for (let i = 23; i >= 0; i--) {
        const time = new Date();
        time.setHours(time.getHours() - i);
        readings.push({
          time: time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
          pressure: Math.round(Math.random() * 2000 + 800) // Match Arduino FSR range
        });
      }
      setFsrReadings(readings);
      
      // Fetch initial ThingSpeak data
      await fetchLiveData();
      setLoading(false);
    };

    initializeData();

    // Poll ThingSpeak data every 5 seconds (matches Arduino update interval)
    const interval = setInterval(fetchLiveData, THINGSPEAK_CONFIG.UPDATE_INTERVAL);
    return () => clearInterval(interval);
  }, []);

  const handleDownloadReport = () => {
    if (!dataStorage) {
      alert('Data storage not initialized');
      return;
    }
    
    const exportData = dataStorage.exportData();
    const csvContent = `Date,Time,FSR Value,FSR Pressure,Dose Number,Timestamp\n${exportData.doseHistory.map(h => 
      `${h.date},${h.time},${h.fsrValue},${h.fsrPressure},${h.doseNumber},${h.timestamp}`
    ).join('\n')}`;
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `inhaler_report_${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  // Chart data for FSR readings over time
  const fsrChartData = {
    labels: fsrReadings.slice(-12).map(r => r.time),
    datasets: [
      {
        label: 'FSR Pressure',
        data: fsrReadings.slice(-12).map(r => r.pressure),
        borderColor: '#3b82f6',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#3b82f6',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 4
      }
    ]
  };

  // Chart data for dose history
  const doseChartData = {
    labels: doseHistory.map(h => new Date(h.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })),
    datasets: [
      {
        label: 'Doses Taken',
        data: doseHistory.map(h => h.doses),
        backgroundColor: 'rgba(16, 185, 129, 0.8)',
        borderColor: '#10b981',
        borderWidth: 2,
        borderRadius: 4,
        borderSkipped: false,
      }
    ]
  };

  if (loading) {
    return (
      <div className="dashboard">
        <div className="dashboard-loading">
          <div className="spinner"></div>
          <p>Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      {/* Header */}
      <div className="dashboard-header">
        <div className="dashboard-title">
          <h1>Patient Dashboard 🏥</h1>
          <p>Monitor your inhaler usage and health data in real-time</p>
        </div>
        <div className="dashboard-actions">
          <Button variant="primary" size="small" onClick={handleTakeDose}>
            💨 Take Dose
          </Button>
          <Button variant="outline" size="small" onClick={handleRefillInhaler}>
            🔄 Refill Inhaler
          </Button>
          <Button variant="outline" size="small">
            <FiRefreshCw /> Refresh Data
          </Button>
          <Button variant="ghost" size="small" onClick={handleDownloadReport}>
            <FiDownload /> Download Report
          </Button>
        </div>
      </div>

      {/* Connection Status */}
      <Card className={`connection-status connection-status--${liveData.connectionStatus}`}>
        <div className="connection-content">
          <FiWifi className="connection-icon" />
          <div className="connection-text">
            <h4>ESP32 Connection Status</h4>
            <p>
              {liveData.connectionStatus === 'connected' && 'Connected to ThingSpeak'}
              {liveData.connectionStatus === 'connecting' && 'Connecting to device...'}
              {liveData.connectionStatus === 'error' && 'Connection error - using simulation data'}
            </p>
          </div>
        </div>
      </Card>

      {/* Alerts */}
      {alerts.map(alert => (
        <Card key={alert.id} className={`alert-card alert-card--${alert.severity === 'critical' ? 'danger' : 'warning'}`}>
          <div className="alert-content">
            <FiAlertTriangle className="alert-icon" />
            <div className="alert-text">
              <h4>{alert.title}</h4>
              <p>{alert.message}</p>
              <small>Alert time: {new Date(alert.timestamp).toLocaleString()}</small>
            </div>
          </div>
        </Card>
      ))}
      
      {/* Fallback Low Dose Alert if no stored alerts */}
      {alerts.length === 0 && liveData.remainingDoses <= THINGSPEAK_CONFIG.LOW_DOSE_WARNING && (
        <Card className="alert-card alert-card--danger">
          <div className="alert-content">
            <FiAlertTriangle className="alert-icon" />
            <div className="alert-text">
              <h4>Low Dose Warning</h4>
              <p>You have {liveData.remainingDoses} doses remaining. Please refill your inhaler soon.</p>
            </div>
          </div>
        </Card>
      )}

      {/* Demo Instructions */}
      <Card className="demo-instructions">
        <div className="demo-content">
          <h3>🧪 Demo Mode - Test Dose Counting</h3>
          <p>
            Click <strong>"💨 Take Dose"</strong> to simulate taking an inhaler dose. 
            The system will record the dose, update counts, generate FSR readings, and create alerts when doses are low.
            All data is stored in your browser's localStorage and persists between sessions.
          </p>
          <div className="demo-stats">
            <span>Current Status: {liveData.remainingDoses > 0 ? '✅ Inhaler Ready' : '❌ Inhaler Empty'}</span>
            {liveData.remainingDoses <= 5 && <span className="demo-warning">⚠️ Low Doses!</span>}
          </div>
        </div>
      </Card>

      {/* Live Stats Cards */}
      <div className="stats-grid">
        <Card className="stat-card stat-card--live">
          <div className="stat-icon stat-icon--activity">
            <FiActivity />
          </div>
          <div className="stat-content">
            <h3 className="stat-value">{liveData.fsrValue}</h3>
            <p className="stat-label">FSR Sensor Value</p>
            <span className="stat-trend stat-trend--live">
              <div className="live-indicator"></div>
              {liveData.fsrValue > THINGSPEAK_CONFIG.FSR_THRESHOLD ? 'Active' : 'Standby'}
            </span>
          </div>
        </Card>

        <Card className="stat-card">
          <div className="stat-icon stat-icon--trending">
            <FiTrendingUp />
          </div>
          <div className="stat-content">
            <h3 className="stat-value">{liveData.dosesTaken}</h3>
            <p className="stat-label">Doses Taken</p>
            <span className="stat-trend">This month</span>
          </div>
        </Card>

        <Card className="stat-card">
          <div className="stat-icon stat-icon--clock">
            <FiClock />
          </div>
          <div className="stat-content">
            <h3 className="stat-value">{liveData.remainingDoses}</h3>
            <p className="stat-label">Remaining Doses</p>
            <span className={`stat-trend ${liveData.remainingDoses <= 10 ? 'stat-trend--warning' : ''}`}>
              {liveData.remainingDoses <= 10 ? 'Refill needed' : 'Good supply'}
            </span>
          </div>
        </Card>

        <Card className="stat-card">
          <div className="stat-icon stat-icon--battery">
            <FiBattery />
          </div>
          <div className="stat-content">
            <h3 className="stat-value">{liveData.battery}%</h3>
            <p className="stat-label">Device Battery</p>
            <span className="stat-trend">
              Last updated: {new Date(liveData.lastUpdated).toLocaleTimeString()}
            </span>
          </div>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="charts-grid">
        {/* FSR Pressure Over Time */}
        <Card className="chart-card chart-card--full">
          <div className="chart-header">
            <h3 className="chart-title">FSR Pressure Readings (Last 12 Hours)</h3>
          </div>
          <div className="chart-container">
            <ChartComponent
              type="line"
              data={fsrChartData}
              height={250}
              options={{
                responsive: true,
                plugins: {
                  legend: {
                    display: false
                  }
                },
                scales: {
                  x: {
                    grid: {
                      display: false
                    }
                  },
                  y: {
                    beginAtZero: false,
                    min: 60,
                    max: 100,
                    title: {
                      display: true,
                      text: 'Pressure (units)'
                    }
                  }
                }
              }}
            />
          </div>
        </Card>

        {/* Dose History */}
        <Card className="chart-card">
          <div className="chart-header">
            <h3 className="chart-title">Daily Dose History</h3>
          </div>
          <div className="chart-container">
            <ChartComponent
              type="bar"
              data={doseChartData}
              height={250}
              options={{
                plugins: {
                  legend: {
                    display: false
                  }
                },
                scales: {
                  x: {
                    grid: {
                      display: false
                    }
                  },
                  y: {
                    beginAtZero: true,
                    stepSize: 1,
                    title: {
                      display: true,
                      text: 'Doses'
                    }
                  }
                }
              }}
            />
          </div>
        </Card>
      </div>

      {/* Dose History Table */}
      <Card className="table-card">
        <div className="chart-header">
          <h3 className="chart-title">Dose History Table</h3>
        </div>
        <div className="table-container">
          <table className="dose-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Time</th>
                <th>Doses Taken</th>
                <th>FSR Pressure</th>
              </tr>
            </thead>
            <tbody>
              {doseHistory.map((record, index) => (
                <tr key={index} className={index % 2 === 0 ? 'row-even' : 'row-odd'}>
                  <td>{new Date(record.date).toLocaleDateString()}</td>
                  <td>{record.time}</td>
                  <td>{record.doses}</td>
                  <td>{record.fsrPressure}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default PatientDashboard;
