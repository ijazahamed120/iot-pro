import React, { useState } from 'react';
import {
  FiDownload,
  FiCalendar,
  FiFileText,
  FiBarChart,
  FiTrendingUp,
  FiUsers,
  FiActivity
} from 'react-icons/fi';
import Card from '../components/Card';
import Button from '../components/Button';
import './Reports.css';

const Reports = () => {
  const [selectedDateRange, setSelectedDateRange] = useState('last30days');
  const [reportType, setReportType] = useState('usage');

  const handleDownloadCSV = (reportName) => {
    // Mock CSV data based on report type
    let csvContent = '';
    
    switch (reportName) {
      case 'usage':
        csvContent = `Date,Patient,Doses Taken,FSR Pressure,Remaining Doses\n2024-10-31,John Smith,3,85.2,8\n2024-10-31,Sarah Johnson,2,92.1,25\n2024-10-31,Michael Brown,4,78.9,5\n2024-10-30,John Smith,2,82.1,11\n2024-10-30,Sarah Johnson,1,90.8,27\n2024-10-30,Michael Brown,3,76.2,9`;
        break;
      case 'alerts':
        csvContent = `Date,Patient,Alert Type,Description\n2024-10-31,John Smith,Low Dose,8 doses remaining\n2024-10-31,Michael Brown,Low Dose,5 doses remaining\n2024-10-31,Michael Brown,Low FSR Pressure,78.9 pressure reading\n2024-10-30,John Smith,Low Dose,11 doses remaining`;
        break;
      case 'summary':
        csvContent = `Patient,Total Doses,Avg FSR Pressure,Days Active,Alerts\nJohn Smith,42,83.7,30,2\nSarah Johnson,25,91.5,30,0\nMichael Brown,45,77.3,30,3`;
        break;
      default:
        csvContent = 'No data available';
    }
    
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${reportName}_report_${selectedDateRange}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const handleDownloadPDF = (reportName) => {
    // Simulate PDF download
    alert(`PDF report "${reportName}" would be generated and downloaded in a real application.`);
  };

  const reportTypes = [
    {
      id: 'usage',
      title: 'Usage Report',
      description: 'Detailed inhaler usage data including doses taken and FSR pressure readings',
      icon: <FiActivity />
    },
    {
      id: 'alerts',
      title: 'Alerts Report',
      description: 'Summary of all alerts and warnings generated for patients',
      icon: <FiTrendingUp />
    },
    {
      id: 'summary',
      title: 'Patient Summary',
      description: 'Overview of patient statistics and key metrics',
      icon: <FiUsers />
    },
    {
      id: 'analytics',
      title: 'Analytics Report',
      description: 'Advanced analytics and trends in patient data',
      icon: <FiBarChart />
    }
  ];

  const dateRanges = [
    { value: 'last7days', label: 'Last 7 Days' },
    { value: 'last30days', label: 'Last 30 Days' },
    { value: 'last3months', label: 'Last 3 Months' },
    { value: 'last6months', label: 'Last 6 Months' },
    { value: 'lastyear', label: 'Last Year' },
    { value: 'custom', label: 'Custom Range' }
  ];

  return (
    <div className="reports-page">
      <div className="reports-header">
        <div className="reports-title">
          <h1>Reports & Analytics 📊</h1>
          <p>Generate and download comprehensive reports for patient data analysis</p>
        </div>
      </div>

      {/* Report Filters */}
      <Card className="filters-card">
        <h3 className="filters-title">Report Configuration</h3>
        <div className="filters-grid">
          <div className="filter-group">
            <label className="filter-label">Date Range</label>
            <select 
              value={selectedDateRange} 
              onChange={(e) => setSelectedDateRange(e.target.value)}
              className="filter-select"
            >
              {dateRanges.map(range => (
                <option key={range.value} value={range.value}>
                  {range.label}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label className="filter-label">Report Type</label>
            <select 
              value={reportType} 
              onChange={(e) => setReportType(e.target.value)}
              className="filter-select"
            >
              {reportTypes.map(type => (
                <option key={type.id} value={type.id}>
                  {type.title}
                </option>
              ))}
            </select>
          </div>
        </div>
      </Card>

      {/* Available Reports */}
      <div className="reports-grid">
        {reportTypes.map(report => (
          <Card key={report.id} className="report-card">
            <div className="report-icon">
              {report.icon}
            </div>
            <div className="report-content">
              <h3 className="report-title">{report.title}</h3>
              <p className="report-description">{report.description}</p>
            </div>
            <div className="report-actions">
              <Button 
                variant="outline" 
                size="small"
                onClick={() => handleDownloadCSV(report.id)}
              >
                <FiDownload /> CSV
              </Button>
              <Button 
                variant="primary" 
                size="small"
                onClick={() => handleDownloadPDF(report.id)}
              >
                <FiFileText /> PDF
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {/* Quick Stats */}
      <div className="quick-stats">
        <Card className="stat-summary-card">
          <h3 className="stat-summary-title">Report Summary</h3>
          <div className="stat-summary-grid">
            <div className="stat-summary-item">
              <div className="stat-summary-value">156</div>
              <div className="stat-summary-label">Total Reports Generated</div>
            </div>
            <div className="stat-summary-item">
              <div className="stat-summary-value">3</div>
              <div className="stat-summary-label">Active Patients</div>
            </div>
            <div className="stat-summary-item">
              <div className="stat-summary-value">112</div>
              <div className="stat-summary-label">Total Doses Monitored</div>
            </div>
            <div className="stat-summary-item">
              <div className="stat-summary-value">5</div>
              <div className="stat-summary-label">Active Alerts</div>
            </div>
          </div>
        </Card>
      </div>

      {/* Recent Reports */}
      <Card className="recent-reports-card">
        <h3 className="recent-reports-title">Recent Reports</h3>
        <div className="recent-reports-list">
          <div className="recent-report-item">
            <div className="recent-report-info">
              <FiActivity className="recent-report-icon" />
              <div className="recent-report-details">
                <h4>Usage Report - October 2024</h4>
                <p>Generated on Oct 31, 2024 at 2:30 PM</p>
              </div>
            </div>
            <div className="recent-report-actions">
              <Button variant="ghost" size="small">
                <FiDownload /> Re-download
              </Button>
            </div>
          </div>

          <div className="recent-report-item">
            <div className="recent-report-info">
              <FiTrendingUp className="recent-report-icon" />
              <div className="recent-report-details">
                <h4>Alerts Report - Last 30 Days</h4>
                <p>Generated on Oct 30, 2024 at 10:15 AM</p>
              </div>
            </div>
            <div className="recent-report-actions">
              <Button variant="ghost" size="small">
                <FiDownload /> Re-download
              </Button>
            </div>
          </div>

          <div className="recent-report-item">
            <div className="recent-report-info">
              <FiUsers className="recent-report-icon" />
              <div className="recent-report-details">
                <h4>Patient Summary - Q3 2024</h4>
                <p>Generated on Oct 28, 2024 at 4:45 PM</p>
              </div>
            </div>
            <div className="recent-report-actions">
              <Button variant="ghost" size="small">
                <FiDownload /> Re-download
              </Button>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default Reports;
