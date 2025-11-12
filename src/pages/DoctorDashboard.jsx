import React, { useState, useEffect } from 'react';
import {
  FiUsers,
  FiAlertTriangle,
  FiTrendingUp,
  FiEye,
  FiDownload,
  FiActivity,
  FiBattery,
  FiClock
} from 'react-icons/fi';
import Card from '../components/Card';
import Button from '../components/Button';
import ChartComponent from '../components/ChartComponent';
import './Dashboard.css';

const DoctorDashboard = () => {
  const [patients, setPatients] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [loading, setLoading] = useState(true);

  // Mock patient data
  useEffect(() => {
    const mockPatients = [
      {
        id: 1,
        name: 'John Smith',
        email: 'john@example.com',
        lastFSRPressure: 85.2,
        remainingDoses: 8,
        dosesTaken: 42,
        lastUpdated: new Date().toISOString(),
        alerts: ['Low Dose Warning'],
        doseHistory: [
          { date: '2024-10-31', doses: 3, fsrPressure: 85.2 },
          { date: '2024-10-30', doses: 2, fsrPressure: 82.1 },
          { date: '2024-10-29', doses: 4, fsrPressure: 88.5 },
          { date: '2024-10-28', doses: 2, fsrPressure: 79.3 },
          { date: '2024-10-27', doses: 3, fsrPressure: 86.7 }
        ]
      },
      {
        id: 2,
        name: 'Sarah Johnson',
        email: 'sarah@example.com',
        lastFSRPressure: 92.1,
        remainingDoses: 25,
        dosesTaken: 25,
        lastUpdated: new Date(Date.now() - 3600000).toISOString(),
        alerts: [],
        doseHistory: [
          { date: '2024-10-31', doses: 2, fsrPressure: 92.1 },
          { date: '2024-10-30', doses: 1, fsrPressure: 90.8 },
          { date: '2024-10-29', doses: 2, fsrPressure: 94.2 },
          { date: '2024-10-28', doses: 1, fsrPressure: 89.5 },
          { date: '2024-10-27', doses: 2, fsrPressure: 91.3 }
        ]
      },
      {
        id: 3,
        name: 'Michael Brown',
        email: 'michael@example.com',
        lastFSRPressure: 78.9,
        remainingDoses: 5,
        dosesTaken: 45,
        lastUpdated: new Date(Date.now() - 7200000).toISOString(),
        alerts: ['Low Dose Warning', 'Low FSR Pressure'],
        doseHistory: [
          { date: '2024-10-31', doses: 4, fsrPressure: 78.9 },
          { date: '2024-10-30', doses: 3, fsrPressure: 76.2 },
          { date: '2024-10-29', doses: 5, fsrPressure: 81.1 },
          { date: '2024-10-28', doses: 3, fsrPressure: 75.8 },
          { date: '2024-10-27', doses: 4, fsrPressure: 79.4 }
        ]
      }
    ];

    setTimeout(() => {
      setPatients(mockPatients);
      setLoading(false);
    }, 1000);
  }, []);

  const handleViewDetails = (patient) => {
    setSelectedPatient(patient);
  };

  const handleDownloadReport = (patient) => {
    // Simulate CSV download
    const csvContent = `Patient Name,Date,Doses Taken,FSR Pressure\n${patient.doseHistory.map(h => 
      `${patient.name},${h.date},${h.doses},${h.fsrPressure}`
    ).join('\n')}`;
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${patient.name.replace(' ', '_')}_report.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  // Prepare chart data for selected patient
  const getChartData = (patient) => {
    if (!patient) return null;

    return {
      labels: patient.doseHistory.map(h => new Date(h.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })),
      datasets: [
        {
          label: 'Doses Taken',
          data: patient.doseHistory.map(h => h.doses),
          backgroundColor: 'rgba(59, 130, 246, 0.8)',
          borderColor: '#3b82f6',
          borderWidth: 2,
          borderRadius: 4,
          borderSkipped: false,
        },
        {
          label: 'FSR Pressure',
          data: patient.doseHistory.map(h => h.fsrPressure),
          type: 'line',
          borderColor: '#10b981',
          backgroundColor: 'rgba(16, 185, 129, 0.1)',
          fill: true,
          tension: 0.4,
          yAxisID: 'y1'
        }
      ]
    };
  };

  if (loading) {
    return (
      <div className="dashboard">
        <div className="dashboard-loading">
          <div className="spinner"></div>
          <p>Loading doctor dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      {/* Header */}
      <div className="dashboard-header">
        <div className="dashboard-title">
          <h1>Doctor Dashboard 👨‍⚕️</h1>
          <p>Monitor your patients' inhaler usage and health data</p>
        </div>
        <div className="dashboard-actions">
          <Button variant="outline" size="small">
            <FiDownload /> Export All Reports
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        <Card className="stat-card">
          <div className="stat-icon stat-icon--activity">
            <FiUsers />
          </div>
          <div className="stat-content">
            <h3 className="stat-value">{patients.length}</h3>
            <p className="stat-label">Total Patients</p>
            <span className="stat-trend">Active monitoring</span>
          </div>
        </Card>

        <Card className="stat-card">
          <div className="stat-icon stat-icon--trending">
            <FiAlertTriangle />
          </div>
          <div className="stat-content">
            <h3 className="stat-value">{patients.filter(p => p.alerts.length > 0).length}</h3>
            <p className="stat-label">Patients with Alerts</p>
            <span className="stat-trend stat-trend--warning">Needs attention</span>
          </div>
        </Card>

        <Card className="stat-card">
          <div className="stat-icon stat-icon--clock">
            <FiTrendingUp />
          </div>
          <div className="stat-content">
            <h3 className="stat-value">{Math.round(patients.reduce((sum, p) => sum + p.lastFSRPressure, 0) / patients.length)}</h3>
            <p className="stat-label">Avg FSR Pressure</p>
            <span className="stat-trend stat-trend--up">Good range</span>
          </div>
        </Card>

        <Card className="stat-card">
          <div className="stat-icon stat-icon--battery">
            <FiBattery />
          </div>
          <div className="stat-content">
            <h3 className="stat-value">{patients.reduce((sum, p) => sum + p.dosesTaken, 0)}</h3>
            <p className="stat-label">Total Doses Monitored</p>
            <span className="stat-trend">This month</span>
          </div>
        </Card>
      </div>

      {/* Patient List */}
      <Card className="patient-list-card">
        <div className="chart-header">
          <h3 className="chart-title">Registered Patients</h3>
        </div>
        <div className="patient-list">
          {patients.map(patient => (
            <div key={patient.id} className="patient-card">
              <div className="patient-info">
                <div className="patient-avatar">
                  {patient.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="patient-details">
                  <h4 className="patient-name">{patient.name}</h4>
                  <p className="patient-email">{patient.email}</p>
                  <div className="patient-stats">
                    <span className="patient-stat">
                      <FiActivity /> FSR: {patient.lastFSRPressure}
                    </span>
                    <span className="patient-stat">
                      Remaining: {patient.remainingDoses} doses
                    </span>
                    <span className="patient-stat">
                      <FiClock /> {new Date(patient.lastUpdated).toLocaleTimeString()}
                    </span>
                  </div>
                </div>
              </div>
              
              <div className="patient-alerts">
                {patient.alerts.map((alert, index) => (
                  <span key={index} className="alert-badge alert-badge--warning">
                    {alert}
                  </span>
                ))}
                {patient.remainingDoses <= 10 && (
                  <span className="alert-badge alert-badge--danger">
                    Low Dose Warning
                  </span>
                )}
              </div>

              <div className="patient-actions">
                <Button 
                  variant="outline" 
                  size="small"
                  onClick={() => handleViewDetails(patient)}
                >
                  <FiEye /> View Details
                </Button>
                <Button 
                  variant="ghost" 
                  size="small"
                  onClick={() => handleDownloadReport(patient)}
                >
                  <FiDownload /> Report
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Patient Details Modal/Chart */}
      {selectedPatient && (
        <Card className="chart-card chart-card--full">
          <div className="chart-header">
            <h3 className="chart-title">
              {selectedPatient.name} - Dose History & FSR Pressure
            </h3>
            <Button 
              variant="ghost" 
              size="small"
              onClick={() => setSelectedPatient(null)}
            >
              Close
            </Button>
          </div>
          <div className="chart-container">
            <ChartComponent
              type="bar"
              data={getChartData(selectedPatient)}
              height={300}
              options={{
                responsive: true,
                plugins: {
                  legend: {
                    position: 'top',
                  },
                },
                scales: {
                  x: {
                    grid: {
                      display: false
                    }
                  },
                  y: {
                    type: 'linear',
                    display: true,
                    position: 'left',
                    title: {
                      display: true,
                      text: 'Doses Taken'
                    }
                  },
                  y1: {
                    type: 'linear',
                    display: true,
                    position: 'right',
                    title: {
                      display: true,
                      text: 'FSR Pressure'
                    },
                    grid: {
                      drawOnChartArea: false,
                    },
                  }
                }
              }}
            />
          </div>
        </Card>
      )}
    </div>
  );
};

export default DoctorDashboard;
