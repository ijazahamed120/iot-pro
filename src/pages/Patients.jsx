import React, { useState, useEffect } from 'react';
import {
  FiUser,
  FiActivity,
  FiAlertTriangle,
  FiTrendingUp,
  FiClock,
  FiSearch,
  FiFilter,
  FiEye,
  FiDownload,
  FiPhone,
  FiMail
} from 'react-icons/fi';
import Card from '../components/Card';
import Button from '../components/Button';
import ChartComponent from '../components/ChartComponent';
import './Patients.css';

const Patients = () => {
  const [patients, setPatients] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [loading, setLoading] = useState(true);

  // Mock patients data
  useEffect(() => {
    const mockPatients = [
      {
        id: 1,
        name: 'John Smith',
        age: 34,
        email: 'john.smith@email.com',
        phone: '+1 (555) 123-4567',
        avatar: 'JS',
        status: 'active',
        lastFSRPressure: 1250,
        remainingDoses: 8,
        dosesTaken: 42,
        lastUpdated: new Date().toISOString(),
        alerts: ['Low Dose Warning'],
        condition: 'Moderate Persistent Asthma',
        doctor: 'Dr. Sarah Johnson',
        joinDate: '2024-01-15',
        adherenceRate: 85,
        emergencyContact: 'Jane Smith - +1 (555) 987-6543',
        doseHistory: [
          { date: '2024-10-31', doses: 3, fsrPressure: 1250 },
          { date: '2024-10-30', doses: 2, fsrPressure: 1180 },
          { date: '2024-10-29', doses: 4, fsrPressure: 1320 },
          { date: '2024-10-28', doses: 2, fsrPressure: 1150 },
          { date: '2024-10-27', doses: 3, fsrPressure: 1280 }
        ]
      },
      {
        id: 2,
        name: 'Sarah Johnson',
        age: 28,
        email: 'sarah.j@email.com',
        phone: '+1 (555) 234-5678',
        avatar: 'SJ',
        status: 'active',
        lastFSRPressure: 1420,
        remainingDoses: 25,
        dosesTaken: 25,
        lastUpdated: new Date(Date.now() - 3600000).toISOString(),
        alerts: [],
        condition: 'Mild Intermittent Asthma',
        doctor: 'Dr. Michael Chen',
        joinDate: '2024-02-20',
        adherenceRate: 92,
        emergencyContact: 'Mike Johnson - +1 (555) 876-5432',
        doseHistory: [
          { date: '2024-10-31', doses: 2, fsrPressure: 1420 },
          { date: '2024-10-30', doses: 1, fsrPressure: 1380 },
          { date: '2024-10-29', doses: 2, fsrPressure: 1450 },
          { date: '2024-10-28', doses: 1, fsrPressure: 1390 },
          { date: '2024-10-27', doses: 2, fsrPressure: 1410 }
        ]
      },
      {
        id: 3,
        name: 'Michael Brown',
        age: 45,
        email: 'michael.brown@email.com',
        phone: '+1 (555) 345-6789',
        avatar: 'MB',
        status: 'critical',
        lastFSRPressure: 890,
        remainingDoses: 3,
        dosesTaken: 47,
        lastUpdated: new Date(Date.now() - 7200000).toISOString(),
        alerts: ['Low Dose Warning', 'Low FSR Pressure', 'Missed Doses'],
        condition: 'Severe Persistent Asthma',
        doctor: 'Dr. Emily Rodriguez',
        joinDate: '2023-11-10',
        adherenceRate: 68,
        emergencyContact: 'Lisa Brown - +1 (555) 765-4321',
        doseHistory: [
          { date: '2024-10-31', doses: 4, fsrPressure: 890 },
          { date: '2024-10-30', doses: 3, fsrPressure: 920 },
          { date: '2024-10-29', doses: 5, fsrPressure: 850 },
          { date: '2024-10-28', doses: 3, fsrPressure: 880 },
          { date: '2024-10-27', doses: 4, fsrPressure: 910 }
        ]
      },
      {
        id: 4,
        name: 'Emma Davis',
        age: 22,
        email: 'emma.davis@email.com',
        phone: '+1 (555) 456-7890',
        avatar: 'ED',
        status: 'inactive',
        lastFSRPressure: 1180,
        remainingDoses: 18,
        dosesTaken: 32,
        lastUpdated: new Date(Date.now() - 86400000).toISOString(),
        alerts: ['Device Offline'],
        condition: 'Exercise-Induced Asthma',
        doctor: 'Dr. James Wilson',
        joinDate: '2024-03-05',
        adherenceRate: 78,
        emergencyContact: 'Robert Davis - +1 (555) 654-3210',
        doseHistory: [
          { date: '2024-10-30', doses: 2, fsrPressure: 1180 },
          { date: '2024-10-29', doses: 1, fsrPressure: 1200 },
          { date: '2024-10-28', doses: 3, fsrPressure: 1160 },
          { date: '2024-10-27', doses: 2, fsrPressure: 1190 },
          { date: '2024-10-26', doses: 1, fsrPressure: 1170 }
        ]
      }
    ];

    setTimeout(() => {
      setPatients(mockPatients);
      setLoading(false);
    }, 1000);
  }, []);

  // Filter patients
  const filteredPatients = patients.filter(patient => {
    const matchesSearch = patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         patient.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         patient.condition.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || patient.status === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return '#10b981';
      case 'critical': return '#ef4444';
      case 'inactive': return '#6b7280';
      default: return '#3b82f6';
    }
  };

  const getStatusLabel = (status) => {
    switch (status) {
      case 'active': return 'Active';
      case 'critical': return 'Critical';
      case 'inactive': return 'Inactive';
      default: return 'Unknown';
    }
  };

  // Chart data for selected patient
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
      <div className="patients-page">
        <div className="patients-loading">
          <div className="spinner"></div>
          <p>Loading patients...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="patients-page">
      {/* Header */}
      <div className="patients-header">
        <div className="patients-title">
          <h1>Patient Management 👥</h1>
          <p>Monitor and manage patient health data and inhaler usage</p>
        </div>
      </div>

      {/* Search and Filter */}
      <Card className="patients-filters">
        <div className="filters-content">
          <div className="search-box">
            <FiSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search patients by name, email, or condition..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
          <div className="status-filter">
            <FiFilter className="filter-icon" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="filter-select"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="critical">Critical</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Stats */}
      <div className="patients-stats">
        <div className="stat-item">
          <div className="stat-number">{patients.length}</div>
          <div className="stat-label">Total Patients</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">{patients.filter(p => p.status === 'active').length}</div>
          <div className="stat-label">Active Patients</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">{patients.filter(p => p.alerts.length > 0).length}</div>
          <div className="stat-label">Patients with Alerts</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">{Math.round(patients.reduce((sum, p) => sum + p.adherenceRate, 0) / patients.length)}%</div>
          <div className="stat-label">Avg Adherence</div>
        </div>
      </div>

      {/* Patients List */}
      <div className="patients-list">
        {filteredPatients.map(patient => (
          <Card key={patient.id} className="patient-card">
            <div className="patient-header">
              <div className="patient-avatar">
                {patient.avatar}
              </div>
              <div className="patient-basic-info">
                <h3 className="patient-name">{patient.name}</h3>
                <p className="patient-age">Age: {patient.age}</p>
                <div className="patient-status" style={{ color: getStatusColor(patient.status) }}>
                  <div className="status-indicator" style={{ backgroundColor: getStatusColor(patient.status) }}></div>
                  {getStatusLabel(patient.status)}
                </div>
              </div>
              <div className="patient-metrics">
                <div className="metric">
                  <FiActivity className="metric-icon" />
                  <div className="metric-content">
                    <span className="metric-value">{patient.lastFSRPressure}</span>
                    <span className="metric-label">FSR Pressure</span>
                  </div>
                </div>
                <div className="metric">
                  <FiTrendingUp className="metric-icon" />
                  <div className="metric-content">
                    <span className="metric-value">{patient.remainingDoses}</span>
                    <span className="metric-label">Remaining Doses</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="patient-details">
              <div className="detail-row">
                <span className="detail-label">Condition:</span>
                <span className="detail-value">{patient.condition}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Doctor:</span>
                <span className="detail-value">{patient.doctor}</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Adherence Rate:</span>
                <span className="detail-value">{patient.adherenceRate}%</span>
              </div>
              <div className="detail-row">
                <span className="detail-label">Last Updated:</span>
                <span className="detail-value">{new Date(patient.lastUpdated).toLocaleString()}</span>
              </div>
            </div>

            <div className="patient-contact">
              <div className="contact-item">
                <FiMail className="contact-icon" />
                <span>{patient.email}</span>
              </div>
              <div className="contact-item">
                <FiPhone className="contact-icon" />
                <span>{patient.phone}</span>
              </div>
            </div>

            {patient.alerts.length > 0 && (
              <div className="patient-alerts">
                {patient.alerts.map((alert, index) => (
                  <span key={index} className="alert-badge">
                    <FiAlertTriangle className="alert-icon" />
                    {alert}
                  </span>
                ))}
              </div>
            )}

            <div className="patient-actions">
              <Button 
                variant="primary" 
                size="small"
                onClick={() => setSelectedPatient(patient)}
              >
                <FiEye /> View Details
              </Button>
              <Button variant="outline" size="small">
                <FiDownload /> Download Report
              </Button>
              <Button variant="ghost" size="small">
                <FiPhone /> Contact
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Patient Details Modal */}
      {selectedPatient && (
        <div className="patient-modal-overlay" onClick={() => setSelectedPatient(null)}>
          <Card className="patient-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>{selectedPatient.name} - Detailed View</h3>
              <Button 
                variant="ghost" 
                size="small"
                onClick={() => setSelectedPatient(null)}
              >
                ✕
              </Button>
            </div>
            <div className="modal-content">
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
            </div>
          </Card>
        </div>
      )}

      {filteredPatients.length === 0 && (
        <Card className="no-results">
          <div className="no-results-content">
            <h3>No patients found</h3>
            <p>Try adjusting your search criteria or status filter.</p>
          </div>
        </Card>
      )}
    </div>
  );
};

export default Patients;
