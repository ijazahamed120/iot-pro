import React, { useState, useEffect } from 'react';
import {
  FiActivity,
  FiTrendingUp,
  FiClock,
  FiBattery,
  FiPlus,
  FiCalendar,
  FiTarget,
  FiAlertCircle
} from 'react-icons/fi';
import Card from '../components/Card';
import Button from '../components/Button';
import ChartComponent from '../components/ChartComponent';
import { generateUsageData, generateHourlyData, InhalerDataSimulator } from '../utils/mockData';
import './Dashboard.css';

const Dashboard = () => {
  const [usageData, setUsageData] = useState([]);
  const [hourlyData, setHourlyData] = useState([]);
  const [realtimeData, setRealtimeData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [simulator] = useState(() => new InhalerDataSimulator(setRealtimeData));

  // Initialize data
  useEffect(() => {
    const loadData = () => {
      setUsageData(generateUsageData());
      setHourlyData(generateHourlyData());
      setLoading(false);
    };

    // Simulate loading delay
    const timer = setTimeout(loadData, 1000);
    return () => clearTimeout(timer);
  }, []);

  // Start real-time data simulation
  useEffect(() => {
    simulator.start();
    return () => simulator.stop();
  }, [simulator]);

  // Calculate stats from usage data
  const stats = React.useMemo(() => {
    if (usageData.length === 0) return {};

    const totalUsage = usageData.reduce((sum, day) => sum + day.usage, 0);
    const avgUsage = totalUsage / usageData.length;
    const adherenceDays = usageData.filter(day => day.adherence).length;
    const adherenceRate = (adherenceDays / usageData.length) * 100;
    const avgSymptoms = usageData.reduce((sum, day) => sum + day.symptoms, 0) / usageData.length;

    return {
      totalUsage,
      avgUsage: Math.round(avgUsage * 10) / 10,
      adherenceRate: Math.round(adherenceRate),
      avgSymptoms: Math.round(avgSymptoms * 10) / 10,
      battery: realtimeData?.battery || 85,
      lastSync: new Date().toLocaleTimeString()
    };
  }, [usageData, realtimeData]);

  // Prepare chart data for Chart.js
  const chartData = usageData.slice(-7).map(day => ({
    date: new Date(day.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    usage: day.usage,
    symptoms: day.symptoms
  }));

  const usageTrendData = {
    labels: chartData.map(item => item.date),
    datasets: [
      {
        label: 'Usage',
        data: chartData.map(item => item.usage),
        borderColor: '#8be9fd',
        backgroundColor: 'rgba(139, 233, 253, 0.1)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#8be9fd',
        pointBorderColor: '#fff',
        pointBorderWidth: 2,
        pointRadius: 4
      }
    ]
  };

  const symptomDistribution = [
    { name: 'No Symptoms', value: 40, color: '#10B981' },
    { name: 'Mild', value: 35, color: '#F59E0B' },
    { name: 'Moderate', value: 20, color: '#EF4444' },
    { name: 'Severe', value: 5, color: '#7C2D12' }
  ];

  const symptomDistributionData = {
    labels: symptomDistribution.map(item => item.name),
    datasets: [
      {
        data: symptomDistribution.map(item => item.value),
        backgroundColor: symptomDistribution.map(item => item.color),
        borderColor: symptomDistribution.map(item => item.color),
        borderWidth: 2,
        hoverOffset: 4
      }
    ]
  };

  const hourlyUsageData = {
    labels: hourlyData.map(item => item.hour),
    datasets: [
      {
        label: 'Usage',
        data: hourlyData.map(item => item.usage),
        backgroundColor: 'rgba(161, 255, 206, 0.8)',
        borderColor: '#a1ffce',
        borderWidth: 1,
        borderRadius: 4,
        borderSkipped: false,
      }
    ]
  };

  if (loading) {
    return (
      <>
        <div className="dashboard">
          <div className="dashboard-loading">
            <div className="spinner"></div>
            <p>Loading your dashboard...</p>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="dashboard">
        {/* Header */}
        <div className="dashboard-header">
          <div className="dashboard-title">
            <h1>Good morning, John! 👋</h1>
            <p>Here's your asthma care overview for today</p>
          </div>
          <div className="dashboard-actions">
            <Button variant="outline" size="small">
              <FiCalendar /> Last 30 days
            </Button>
            <Button variant="primary" size="small">
              <FiPlus /> Log Usage
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="stats-grid">
          <Card className="stat-card">
            <div className="stat-icon stat-icon--activity">
              <FiActivity />
            </div>
            <div className="stat-content">
              <h3 className="stat-value">{stats.totalUsage}</h3>
              <p className="stat-label">Total Usage</p>
              <span className="stat-trend stat-trend--up">+12% from last week</span>
            </div>
          </Card>

          <Card className="stat-card">
            <div className="stat-icon stat-icon--trending">
              <FiTrendingUp />
            </div>
            <div className="stat-content">
              <h3 className="stat-value">{stats.adherenceRate}%</h3>
              <p className="stat-label">Adherence Rate</p>
              <span className="stat-trend stat-trend--up">Excellent!</span>
            </div>
          </Card>

          <Card className="stat-card">
            <div className="stat-icon stat-icon--clock">
              <FiClock />
            </div>
            <div className="stat-content">
              <h3 className="stat-value">{stats.avgSymptoms}</h3>
              <p className="stat-label">Avg Symptoms</p>
              <span className="stat-trend stat-trend--down">Improved</span>
            </div>
          </Card>

          <Card className="stat-card">
            <div className="stat-icon stat-icon--battery">
              <FiBattery />
            </div>
            <div className="stat-content">
              <h3 className="stat-value">{stats.battery}%</h3>
              <p className="stat-label">Battery Level</p>
              <span className="stat-trend">Last sync: {stats.lastSync}</span>
            </div>
          </Card>
        </div>

        {/* Charts Section */}
        <div className="charts-grid">
          {/* Usage Trend */}
          <Card className="chart-card">
            <div className="chart-header">
              <h3 className="chart-title">Usage Trend (Last 7 Days)</h3>
            </div>
            <div className="chart-container">
              <ChartComponent
                type="line"
                data={usageTrendData}
                height={250}
              />
            </div>
          </Card>

          {/* Symptom Distribution */}
          <Card className="chart-card">
            <div className="chart-header">
              <h3 className="chart-title">Symptom Distribution</h3>
            </div>
            <div className="chart-container">
              <ChartComponent
                type="doughnut"
                data={symptomDistributionData}
                height={250}
                options={{
                  plugins: {
                    legend: {
                      position: 'bottom',
                      labels: {
                        padding: 20,
                        usePointStyle: true,
                        color: '#6b7280'
                      }
                    }
                  }
                }}
              />
            </div>
            <div className="symptom-legend">
              {symptomDistribution.map((item, index) => (
                <div key={index} className="legend-item">
                  <div
                    className="legend-color"
                    style={{ backgroundColor: item.color }}
                  ></div>
                  <span className="legend-label">{item.name}</span>
                  <span className="legend-value">{item.value}%</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Hourly Usage */}
          <Card className="chart-card chart-card--full">
            <div className="chart-header">
              <h3 className="chart-title">Today's Usage Pattern</h3>
            </div>
            <div className="chart-container">
              <ChartComponent
                type="bar"
                data={hourlyUsageData}
                height={200}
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
                      grid: {
                        display: false
                      },
                      ticks: {
                        beginAtZero: true,
                        stepSize: 1
                      }
                    }
                  }
                }}
              />
            </div>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="quick-actions">
          <h3 className="quick-actions-title">Quick Actions</h3>
          <div className="quick-actions-grid">
            <Button variant="outline" size="small">
              <FiTarget /> Set Reminder
            </Button>
            <Button variant="outline" size="small">
              <FiTrendingUp /> View Analytics
            </Button>
            <Button variant="outline" size="small">
              <FiAlertCircle /> Report Symptoms
            </Button>
            <Button variant="outline" size="small">
              <FiBattery /> Check Battery
            </Button>
          </div>
        </Card>

        {/* Real-time Status */}
        {realtimeData && (
          <Card className="realtime-status">
            <div className="realtime-header">
              <h4 className="realtime-title">Live Status</h4>
              <div className="realtime-indicator">
                <div className="indicator-dot indicator-dot--online"></div>
                Online
              </div>
            </div>
            <div className="realtime-info">
              <div className="realtime-item">
                <span className="realtime-label">Battery:</span>
                <span className="realtime-value">{realtimeData.battery}%</span>
              </div>
              <div className="realtime-item">
                <span className="realtime-label">Last Update:</span>
                <span className="realtime-value">
                  {new Date(realtimeData.timestamp).toLocaleTimeString()}
                </span>
              </div>
              <div className="realtime-item">
                <span className="realtime-label">Location:</span>
                <span className="realtime-value">
                  {realtimeData.location.lat.toFixed(4)}, {realtimeData.location.lng.toFixed(4)}
                </span>
              </div>
            </div>
          </Card>
        )}
      </div>
    </>
  );
};

export default Dashboard;
