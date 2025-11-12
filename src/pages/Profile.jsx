import React, { useState, useEffect } from 'react';
import {
  FiUser,
  FiMail,
  FiPhone,
  FiMapPin,
  FiSettings,
  FiBell,
  FiMoon,
  FiSun,
  FiGlobe,
  FiSave,
  FiCamera,
  FiEdit2
} from 'react-icons/fi';
import Card from '../components/Card';
import Button from '../components/Button';
import { useTheme } from '../context/ThemeContext';
import './Profile.css';

const Profile = () => {
  const { darkMode, toggleDarkMode } = useTheme();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState('profile');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    location: '',
    asthmaType: '',
    emergencyContact: '',
    doctorContact: ''
  });
  const [preferences, setPreferences] = useState({
    notifications: true,
    sound: true,
    vibration: true,
    language: 'en',
    units: 'metric',
    timezone: 'auto'
  });

  // Load user data on component mount
  useEffect(() => {
    const loadUserData = () => {
      const userData = JSON.parse(localStorage.getItem('user') || '{}');
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      const fullUserData = users.find(u => u.id === userData.id) || userData;

      setUser(fullUserData);
      setFormData({
        name: fullUserData.name || '',
        email: fullUserData.email || '',
        phone: fullUserData.phone || '',
        location: fullUserData.location || '',
        asthmaType: fullUserData.asthmaType || '',
        emergencyContact: fullUserData.emergencyContact || '',
        doctorContact: fullUserData.doctorContact || ''
      });

      setPreferences(fullUserData.preferences || preferences);
      setLoading(false);
    };

    loadUserData();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePreferenceChange = (key, value) => {
    setPreferences(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleSaveProfile = async () => {
    setSaving(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Update user data
      const updatedUser = {
        ...user,
        ...formData,
        preferences
      };

      setUser(updatedUser);

      // Update in localStorage
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      const userIndex = users.findIndex(u => u.id === user.id);

      if (userIndex !== -1) {
        users[userIndex] = updatedUser;
        localStorage.setItem('users', JSON.stringify(users));
      }

      localStorage.setItem('user', JSON.stringify(updatedUser));

      alert('Profile updated successfully!');
    } catch (error) {
      alert('Failed to update profile. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const handleExportData = () => {
    const dataToExport = {
      profile: formData,
      preferences,
      exportDate: new Date().toISOString(),
      appVersion: '1.0.0'
    };

    const blob = new Blob([JSON.stringify(dataToExport, null, 2)], {
      type: 'application/json'
    });

    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'smart-inhaler-data.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <>
        <div className="profile">
          <div className="profile-loading">
            <div className="spinner"></div>
            <p>Loading your profile...</p>
          </div>
        </div>
      </>
    );
  }

  const tabs = [
    { id: 'profile', label: 'Profile', icon: <FiUser /> },
    { id: 'preferences', label: 'Preferences', icon: <FiSettings /> },
    { id: 'privacy', label: 'Privacy', icon: <FiBell /> }
  ];

  return (
    <>
      <div className="profile">
        {/* Header */}
        <div className="profile-header">
          <div className="profile-avatar">
            <div className="avatar-circle">
              <FiUser className="avatar-icon" />
            </div>
            <div className="avatar-info">
              <h1 className="avatar-name">{user?.name || 'User'}</h1>
              <p className="avatar-email">{user?.email}</p>
            </div>
          </div>
          <Button variant="outline" size="small">
            <FiCamera />
            Change Photo
          </Button>
        </div>

        {/* Tabs */}
        <div className="profile-tabs">
          {tabs.map(tab => (
            <button
              key={tab.id}
              className={`profile-tab ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Profile Tab */}
        {activeTab === 'profile' && (
          <div className="tab-content">
            <Card className="profile-section">
              <h3 className="section-title">Personal Information</h3>
              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    className="form-input"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter your full name"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    className="form-input"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="Enter your email"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    className="form-input"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="Enter your phone number"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Location</label>
                  <input
                    type="text"
                    name="location"
                    className="form-input"
                    value={formData.location}
                    onChange={handleInputChange}
                    placeholder="Enter your location"
                  />
                </div>
              </div>
            </Card>

            <Card className="profile-section">
              <h3 className="section-title">Medical Information</h3>
              <div className="form-grid">
                <div className="form-group">
                  <label className="form-label">Asthma Type</label>
                  <select
                    name="asthmaType"
                    className="form-input"
                    value={formData.asthmaType}
                    onChange={handleInputChange}
                  >
                    <option value="">Select asthma type</option>
                    <option value="Mild Intermittent">Mild Intermittent</option>
                    <option value="Mild Persistent">Mild Persistent</option>
                    <option value="Moderate Persistent">Moderate Persistent</option>
                    <option value="Severe Persistent">Severe Persistent</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Emergency Contact</label>
                  <input
                    type="text"
                    name="emergencyContact"
                    className="form-input"
                    value={formData.emergencyContact}
                    onChange={handleInputChange}
                    placeholder="Emergency contact name & number"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Doctor Contact</label>
                  <input
                    type="text"
                    name="doctorContact"
                    className="form-input"
                    value={formData.doctorContact}
                    onChange={handleInputChange}
                    placeholder="Doctor name & contact info"
                  />
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* Preferences Tab */}
        {activeTab === 'preferences' && (
          <div className="tab-content">
            <Card className="profile-section">
              <h3 className="section-title">App Preferences</h3>

              <div className="preference-group">
                <div className="preference-item">
                  <div className="preference-info">
                    <h4 className="preference-title">Dark Mode</h4>
                    <p className="preference-description">Toggle between light and dark theme</p>
                  </div>
                  <button
                    className={`theme-toggle ${darkMode ? 'active' : ''}`}
                    onClick={toggleDarkMode}
                  >
                    {darkMode ? <FiSun /> : <FiMoon />}
                  </button>
                </div>

                <div className="preference-item">
                  <div className="preference-info">
                    <h4 className="preference-title">Language</h4>
                    <p className="preference-description">Select your preferred language</p>
                  </div>
                  <select
                    className="preference-select"
                    value={preferences.language}
                    onChange={e => handlePreferenceChange('language', e.target.value)}
                  >
                    <option value="en">English</option>
                    <option value="es">Español</option>
                    <option value="fr">Français</option>
                    <option value="de">Deutsch</option>
                  </select>
                </div>

                <div className="preference-item">
                  <div className="preference-info">
                    <h4 className="preference-title">Units</h4>
                    <p className="preference-description">Choose measurement units</p>
                  </div>
                  <select
                    className="preference-select"
                    value={preferences.units}
                    onChange={e => handlePreferenceChange('units', e.target.value)}
                  >
                    <option value="metric">Metric</option>
                    <option value="imperial">Imperial</option>
                  </select>
                </div>
              </div>
            </Card>

            <Card className="profile-section">
              <h3 className="section-title">Notification Settings</h3>

              <div className="preference-group">
                <div className="preference-item">
                  <div className="preference-info">
                    <h4 className="preference-title">Push Notifications</h4>
                    <p className="preference-description">Receive notifications about your inhaler usage</p>
                  </div>
                  <label className="toggle-switch">
                    <input
                      type="checkbox"
                      checked={preferences.notifications}
                      onChange={e => handlePreferenceChange('notifications', e.target.checked)}
                    />
                    <span className="toggle-slider"></span>
                  </label>
                </div>

                <div className="preference-item">
                  <div className="preference-info">
                    <h4 className="preference-title">Sound</h4>
                    <p className="preference-description">Play sound with notifications</p>
                  </div>
                  <label className="toggle-switch">
                    <input
                      type="checkbox"
                      checked={preferences.sound}
                      onChange={e => handlePreferenceChange('sound', e.target.checked)}
                    />
                    <span className="toggle-slider"></span>
                  </label>
                </div>

                <div className="preference-item">
                  <div className="preference-info">
                    <h4 className="preference-title">Vibration</h4>
                    <p className="preference-description">Vibrate with notifications</p>
                  </div>
                  <label className="toggle-switch">
                    <input
                      type="checkbox"
                      checked={preferences.vibration}
                      onChange={e => handlePreferenceChange('vibration', e.target.checked)}
                    />
                    <span className="toggle-slider"></span>
                  </label>
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* Privacy Tab */}
        {activeTab === 'privacy' && (
          <div className="tab-content">
            <Card className="profile-section">
              <h3 className="section-title">Data & Privacy</h3>

              <div className="privacy-options">
                <div className="privacy-option">
                  <div className="privacy-info">
                    <h4 className="privacy-title">Export Your Data</h4>
                    <p className="privacy-description">
                      Download all your Smart Inhaler data including usage history, settings, and preferences.
                    </p>
                  </div>
                  <Button variant="outline" onClick={handleExportData}>
                    Export Data
                  </Button>
                </div>

                <div className="privacy-option">
                  <div className="privacy-info">
                    <h4 className="privacy-title">Account Security</h4>
                    <p className="privacy-description">
                      Your data is encrypted and securely stored. We never share your personal information.
                    </p>
                  </div>
                  <Button variant="outline">
                    Security Settings
                  </Button>
                </div>

                <div className="privacy-option privacy-option--danger">
                  <div className="privacy-info">
                    <h4 className="privacy-title">Delete Account</h4>
                    <p className="privacy-description">
                      Permanently delete your account and all associated data. This action cannot be undone.
                    </p>
                  </div>
                  <Button variant="outline" className="danger">
                    Delete Account
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        )}

        {/* Save Button */}
        <div className="profile-actions">
          <Button
            variant="primary"
            size="large"
            onClick={handleSaveProfile}
            loading={saving}
            disabled={saving}
          >
            <FiSave />
            Save Changes
          </Button>
        </div>
      </div>
    </>
  );
};

export default Profile;
