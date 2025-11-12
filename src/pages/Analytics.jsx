import React, { useState, useMemo } from 'react';
import {
  FiCalendar,
  FiTrendingUp,
  FiBarChart,
  FiDownload,
  FiFilter,
  FiRefreshCw
} from 'react-icons/fi';
import Card from '../components/Card';
import Button from '../components/Button';
import ChartComponent from '../components/ChartComponent';
import { generateUsageData, generateWeeklyData } from '../utils/mockData';
import './Analytics.css';

const Analytics = () => {
  const [timeRange, setTimeRange] = useState('30d');
  const [loading, setLoading] = useState(false);
  const [activeMetric, setActiveMetric] = useState('usage');

  // Generate mock data based on time range
  const analyticsData = useMemo(() => {
    return generateUsageData();
  }, [timeRange]);

  const weeklyData = useMemo(() => {
    return generateWeeklyData();
  }, []);

  // Process data for different chart types
  const chartData = useMemo(() => {
    return analyticsData.map(day => ({
      date: new Date(day.date).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric'
      }),
      usage: day.usage,
      symptoms: day.symptoms,
      adherence: day.adherence ? 1 : 0,
      peakFlow: day.peakFlow
    }));
  }, [analyticsData]);

  // Prepare chart data for Chart.js
  const getChartData = () => {
    const baseData = {
      labels: chartData.map(item => item.date),
      datasets: []
    };

    switch (activeMetric) {
      case 'usage':
        return {
          ...baseData,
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

      case 'symptoms':
        return {
          ...baseData,
          datasets: [
            {
              label: 'Symptoms',
              data: chartData.map(item => item.symptoms),
              borderColor: '#ef4444',
              backgroundColor: 'rgba(239, 68, 68, 0.1)',
              fill: false,
              tension: 0.4,
              pointBackgroundColor: '#ef4444',
              pointBorderColor: '#fff',
              pointBorderWidth: 2,
              pointRadius: 4
            }
          ]
        };

      case 'adherence':
        return {
          ...baseData,
          datasets: [
            {
              label: 'Adherence',
              data: chartData.map(item => item.adherence),
              backgroundColor: '#10b981',
              borderColor: '#10b981',
              borderWidth: 1,
              borderRadius: 4,
              borderSkipped: false,
            }
          ]
        };

      case 'peakflow':
        return {
          ...baseData,
          datasets: [
            {
              label: 'Peak Flow',
              data: chartData.map(item => item.peakFlow),
              backgroundColor: '#f59e0b',
              borderColor: '#f59e0b',
              borderWidth: 1,
              borderRadius: 4,
              borderSkipped: false,
            }
          ]
        };

      default:
        return baseData;
    }
  };

  const handleExport = () => {
    setLoading(true);
    // Simulate export process
    setTimeout(() => {
      setLoading(false);
      // In real app, this would trigger a download
      alert('Report exported successfully!');
    }, 2000);
  };

  const handleRefresh = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 1000);
  };

  const metrics = [
    {
      id: 'usage',
      label: 'Usage Trends',
      color: '#8be9fd',
      dataKey: 'usage'
    },
    {
      id: 'symptoms',
      label: 'Symptom Tracking',
      color: '#ef4444',
      dataKey: 'symptoms'
    },
    {
      id: 'adherence',
      label: 'Adherence Rate',
      color: '#10b981',
      dataKey: 'adherence'
    },
    {
      id: 'peakflow',
      label: 'Peak Flow',
      color: '#f59e0b',
      dataKey: 'peakFlow'
    }
  ];

  const timeRanges = [
    { value: '7d', label: 'Last 7 days' },
    { value: '30d', label: 'Last 30 days' },
    { value: '90d', label: 'Last 3 months' }
  ];

  return (
    <>
      <div className="analytics">
        {/* Header */}
        <div className="analytics-header">
          <div className="analytics-title">
            <h1>Analytics & Insights</h1>
            <p>Deep dive into your asthma patterns and inhaler usage data</p>
          </div>

          <div className="analytics-controls">
            <div className="time-range-selector">
              {timeRanges.map(range => (
                <button
                  key={range.value}
                  className={`time-range-btn ${timeRange === range.value ? 'active' : ''}`}
                  onClick={() => setTimeRange(range.value)}
                >
                  {range.label}
                </button>
              ))}
            </div>

            <div className="analytics-actions">
              <Button
                variant="outline"
                size="small"
                onClick={handleRefresh}
                loading={loading}
              >
                <FiRefreshCw />
              </Button>
              <Button
                variant="primary"
                size="small"
                onClick={handleExport}
                loading={loading}
              >
                <FiDownload />
                Export Report
              </Button>
            </div>
          </div>
        </div>

        {/* Metrics Overview */}
        <div className="metrics-overview">
          <Card className="metric-summary">
            <div className="metric-summary-content">
              <div className="metric-stat">
                <span className="metric-number">
                  {analyticsData.reduce((sum, day) => sum + day.usage, 0)}
                </span>
                <span className="metric-label">Total Usage</span>
              </div>
              <div className="metric-stat">
                <span className="metric-number">
                  {Math.round((analyticsData.filter(day => day.adherence).length / analyticsData.length) * 100)}%
                </span>
                <span className="metric-label">Adherence Rate</span>
              </div>
              <div className="metric-stat">
                <span className="metric-number">
                  {Math.round(analyticsData.reduce((sum, day) => sum + day.symptoms, 0) / analyticsData.length * 10) / 10}
                </span>
                <span className="metric-label">Avg Symptoms</span>
              </div>
              <div className="metric-stat">
                <span className="metric-number">
                  {Math.max(...analyticsData.map(day => day.peakFlow))}
                </span>
                <span className="metric-label">Peak Flow</span>
              </div>
            </div>
          </Card>
        </div>

        {/* Chart Type Selector */}
        <div className="chart-type-selector">
          {metrics.map(metric => (
            <button
              key={metric.id}
              className={`chart-type-btn ${activeMetric === metric.id ? 'active' : ''}`}
              onClick={() => setActiveMetric(metric.id)}
            >
              <div
                className="chart-type-color"
                style={{ backgroundColor: metric.color }}
              ></div>
              {metric.label}
            </button>
          ))}
        </div>

        {/* Main Charts */}
        <div className="charts-container">
          {/* Usage Trend Chart */}
          <Card className="main-chart">
            <div className="chart-header">
              <h3 className="chart-title">
                {metrics.find(m => m.id === activeMetric)?.label || 'Usage Trends'}
              </h3>
              <div className="chart-legend">
                <div className="legend-item">
                  <div
                    className="legend-dot"
                    style={{
                      backgroundColor: metrics.find(m => m.id === activeMetric)?.color || '#8be9fd'
                    }}
                  ></div>
                  Current Period
                </div>
              </div>
            </div>

            <div className="chart-content">
              <ChartComponent
                type={
                  activeMetric === 'usage' ? 'line' :
                  activeMetric === 'symptoms' ? 'line' :
                  activeMetric === 'adherence' ? 'bar' :
                  activeMetric === 'peakflow' ? 'bar' : 'line'
                }
                data={getChartData()}
                height={400}
                options={{
                  plugins: {
                    legend: {
                      display: true,
                      position: 'top'
                    }
                  }
                }}
              />
            </div>
          </Card>
        </div>

        {/* Weekly Summary */}
        <div className="weekly-summary">
          <Card className="summary-card">
            <div className="summary-header">
              <h3 className="summary-title">Weekly Summary</h3>
              <Button variant="ghost" size="small">
                <FiFilter />
                Filter
              </Button>
            </div>

            <div className="summary-content">
              <div className="summary-grid">
                {weeklyData.map((week, index) => (
                  <div key={index} className="week-summary">
                    <div className="week-header">
                      <h4 className="week-name">{week.week}</h4>
                      <span className="week-date">{week.startDate}</span>
                    </div>

                    <div className="week-stats">
                      <div className="week-stat">
                        <span className="week-stat-value">{week.totalUsage}</span>
                        <span className="week-stat-label">Usage</span>
                      </div>
                      <div className="week-stat">
                        <span className="week-stat-value">{week.adherenceRate}%</span>
                        <span className="week-stat-label">Adherence</span>
                      </div>
                      <div className="week-stat">
                        <span className="week-stat-value">{week.avgSymptoms}</span>
                        <span className="week-stat-label">Symptoms</span>
                      </div>
                    </div>

                    <div className="week-progress">
                      <div className="progress-bar">
                        <div
                          className="progress-fill"
                          style={{ width: `${week.adherenceRate}%` }}
                        ></div>
                      </div>
                      <span className="progress-text">{week.adherenceRate}% adherence</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>

        {/* Insights */}
        <div className="insights-section">
          <Card className="insights-card">
            <h3 className="insights-title">Key Insights</h3>
            <div className="insights-list">
              <div className="insight-item insight-item--positive">
                <div className="insight-icon">📈</div>
                <div className="insight-content">
                  <h4 className="insight-title">Improving Trend</h4>
                  <p className="insight-description">
                    Your adherence rate has improved by 15% compared to last month.
                  </p>
                </div>
              </div>

              <div className="insight-item insight-item--warning">
                <div className="insight-icon">⚠️</div>
                <div className="insight-content">
                  <h4 className="insight-title">Peak Usage Time</h4>
                  <p className="insight-description">
                    You tend to use your inhaler more frequently between 2-4 PM.
                  </p>
                </div>
              </div>

              <div className="insight-item insight-item--info">
                <div className="insight-icon">💡</div>
                <div className="insight-content">
                  <h4 className="insight-title">Reminder Suggestion</h4>
                  <p className="insight-description">
                    Consider setting a reminder for 3 PM to maintain consistent usage.
                  </p>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </>
  );
};

export default Analytics;
