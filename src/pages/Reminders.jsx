import React, { useState, useEffect } from 'react';
import {
  FiPlus,
  FiEdit2,
  FiTrash2,
  FiBell,
  FiBellOff,
  FiClock,
  FiCalendar,
  FiSettings,
  FiCheck
} from 'react-icons/fi';
import Card from '../components/Card';
import Button from '../components/Button';
import './Reminders.css';

const Reminders = () => {
  const [reminders, setReminders] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingReminder, setEditingReminder] = useState(null);
  const [newReminder, setNewReminder] = useState({
    title: '',
    time: '',
    frequency: 'daily',
    days: [],
    enabled: true,
    sound: true,
    vibration: true
  });

  // Load reminders from localStorage on component mount
  useEffect(() => {
    const savedReminders = JSON.parse(localStorage.getItem('reminders') || '[]');
    setReminders(savedReminders);
  }, []);

  // Save reminders to localStorage whenever reminders change
  useEffect(() => {
    localStorage.setItem('reminders', JSON.stringify(reminders));
  }, [reminders]);

  const handleAddReminder = () => {
    if (!newReminder.title || !newReminder.time) return;

    const reminder = {
      id: Date.now(),
      ...newReminder,
      createdAt: new Date().toISOString()
    };

    setReminders([...reminders, reminder]);
    setNewReminder({
      title: '',
      time: '',
      frequency: 'daily',
      days: [],
      enabled: true,
      sound: true,
      vibration: true
    });
    setShowAddModal(false);
  };

  const handleEditReminder = (reminder) => {
    setEditingReminder(reminder);
    setNewReminder(reminder);
    setShowAddModal(true);
  };

  const handleUpdateReminder = () => {
    if (!newReminder.title || !newReminder.time) return;

    setReminders(reminders.map(reminder =>
      reminder.id === editingReminder.id
        ? { ...newReminder, id: editingReminder.id }
        : reminder
    ));
    setNewReminder({
      title: '',
      time: '',
      frequency: 'daily',
      days: [],
      enabled: true,
      sound: true,
      vibration: true
    });
    setEditingReminder(null);
    setShowAddModal(false);
  };

  const handleDeleteReminder = (id) => {
    if (window.confirm('Are you sure you want to delete this reminder?')) {
      setReminders(reminders.filter(reminder => reminder.id !== id));
    }
  };

  const toggleReminder = (id) => {
    setReminders(reminders.map(reminder =>
      reminder.id === id
        ? { ...reminder, enabled: !reminder.enabled }
        : reminder
    ));
  };

  const getSuggestedTimes = () => {
    // Mock AI-suggested times based on usage patterns
    return [
      { time: '08:00', reason: 'Morning routine' },
      { time: '14:00', reason: 'Afternoon peak' },
      { time: '20:00', reason: 'Evening routine' },
      { time: '22:00', reason: 'Bedtime' }
    ];
  };

  const suggestedTimes = getSuggestedTimes();

  const formatTime = (timeString) => {
    const [hours, minutes] = timeString.split(':');
    const date = new Date();
    date.setHours(parseInt(hours), parseInt(minutes));
    return date.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  const getNextReminder = () => {
    const now = new Date();
    const enabledReminders = reminders.filter(r => r.enabled);

    // Find the next reminder today or tomorrow
    let nextReminder = null;
    let minTimeDiff = Infinity;

    enabledReminders.forEach(reminder => {
      const [hours, minutes] = reminder.time.split(':');
      const reminderTime = new Date();
      reminderTime.setHours(parseInt(hours), parseInt(minutes), 0, 0);

      // If the time has passed today, set it for tomorrow
      if (reminderTime <= now) {
        reminderTime.setDate(reminderTime.getDate() + 1);
      }

      const timeDiff = reminderTime.getTime() - now.getTime();
      if (timeDiff < minTimeDiff) {
        minTimeDiff = timeDiff;
        nextReminder = { ...reminder, nextTime: reminderTime };
      }
    });

    return nextReminder;
  };

  const nextReminder = getNextReminder();

  return (
    <>
      <div className="reminders">
        {/* Header */}
        <div className="reminders-header">
          <div className="reminders-title">
            <h1>Smart Reminders</h1>
            <p>Never miss a dose with intelligent, personalized reminders</p>
          </div>
          <Button
            variant="primary"
            onClick={() => setShowAddModal(true)}
          >
            <FiPlus />
            Add Reminder
          </Button>
        </div>

        {/* Next Reminder Alert */}
        {nextReminder && (
          <Card className="next-reminder-alert">
            <div className="alert-content">
              <div className="alert-icon">
                <FiClock />
              </div>
              <div className="alert-info">
                <h3 className="alert-title">Next Reminder</h3>
                <p className="alert-description">
                  {nextReminder.title} at {formatTime(nextReminder.time)}
                </p>
              </div>
              <div className="alert-time">
                {Math.floor((nextReminder.nextTime.getTime() - new Date().getTime()) / (1000 * 60 * 60))}h{' '}
                {Math.floor(((nextReminder.nextTime.getTime() - new Date().getTime()) % (1000 * 60 * 60)) / (1000 * 60))}m
              </div>
            </div>
          </Card>
        )}

        {/* Suggested Times */}
        <Card className="suggested-times">
          <div className="suggested-header">
            <h3 className="suggested-title">🤖 AI-Suggested Times</h3>
            <p className="suggested-subtitle">Based on your usage patterns</p>
          </div>
          <div className="suggested-grid">
            {suggestedTimes.map((suggestion, index) => (
              <button
                key={index}
                className="suggested-time"
                onClick={() => {
                  setNewReminder(prev => ({ ...prev, time: suggestion.time }));
                  setShowAddModal(true);
                }}
              >
                <div className="suggested-time-value">{formatTime(suggestion.time)}</div>
                <div className="suggested-time-reason">{suggestion.reason}</div>
              </button>
            ))}
          </div>
        </Card>

        {/* Reminders List */}
        <div className="reminders-list">
          {reminders.length === 0 ? (
            <Card className="empty-state">
              <div className="empty-icon">🔔</div>
              <h3 className="empty-title">No reminders set</h3>
              <p className="empty-description">
                Add your first reminder to start getting notified about your inhaler usage.
              </p>
              <Button
                variant="primary"
                onClick={() => setShowAddModal(true)}
                style={{ marginTop: '1rem' }}
              >
                <FiPlus />
                Add Your First Reminder
              </Button>
            </Card>
          ) : (
            reminders.map(reminder => (
              <Card key={reminder.id} className="reminder-item">
                <div className="reminder-main">
                  <div className="reminder-info">
                    <h3 className="reminder-title">{reminder.title}</h3>
                    <div className="reminder-details">
                      <span className="reminder-time">
                        <FiClock />
                        {formatTime(reminder.time)}
                      </span>
                      <span className="reminder-frequency">
                        <FiCalendar />
                        {reminder.frequency}
                      </span>
                    </div>
                  </div>

                  <div className="reminder-actions">
                    <button
                      className={`reminder-toggle ${reminder.enabled ? 'active' : ''}`}
                      onClick={() => toggleReminder(reminder.id)}
                      aria-label={reminder.enabled ? 'Disable reminder' : 'Enable reminder'}
                    >
                      {reminder.enabled ? <FiBell /> : <FiBellOff />}
                    </button>

                    <Button
                      variant="ghost"
                      size="small"
                      onClick={() => handleEditReminder(reminder)}
                    >
                      <FiEdit2 />
                    </Button>

                    <Button
                      variant="ghost"
                      size="small"
                      onClick={() => handleDeleteReminder(reminder.id)}
                    >
                      <FiTrash2 />
                    </Button>
                  </div>
                </div>

                {reminder.enabled && (
                  <div className="reminder-settings">
                    <div className="setting-item">
                      <span className="setting-label">Sound:</span>
                      <span className={`setting-value ${reminder.sound ? 'enabled' : 'disabled'}`}>
                        {reminder.sound ? 'On' : 'Off'}
                      </span>
                    </div>
                    <div className="setting-item">
                      <span className="setting-label">Vibration:</span>
                      <span className={`setting-value ${reminder.vibration ? 'enabled' : 'disabled'}`}>
                        {reminder.vibration ? 'On' : 'Off'}
                      </span>
                    </div>
                  </div>
                )}
              </Card>
            ))
          )}
        </div>

        {/* Add/Edit Modal */}
        {showAddModal && (
          <div className="modal-overlay" onClick={() => setShowAddModal(false)}>
            <Card className="modal" onClick={e => e.stopPropagation()}>
              <div className="modal-header">
                <h3 className="modal-title">
                  {editingReminder ? 'Edit Reminder' : 'Add New Reminder'}
                </h3>
                <button
                  className="modal-close"
                  onClick={() => setShowAddModal(false)}
                >
                  ×
                </button>
              </div>

              <div className="modal-body">
                <div className="form-group">
                  <label className="form-label">Reminder Title</label>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="e.g., Morning Dose"
                    value={newReminder.title}
                    onChange={e => setNewReminder(prev => ({ ...prev, title: e.target.value }))}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Time</label>
                  <input
                    type="time"
                    className="form-input"
                    value={newReminder.time}
                    onChange={e => setNewReminder(prev => ({ ...prev, time: e.target.value }))}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Frequency</label>
                  <select
                    className="form-input"
                    value={newReminder.frequency}
                    onChange={e => setNewReminder(prev => ({ ...prev, frequency: e.target.value }))}
                  >
                    <option value="daily">Daily</option>
                    <option value="weekly">Weekly</option>
                    <option value="custom">Custom</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-checkbox">
                    <input
                      type="checkbox"
                      checked={newReminder.sound}
                      onChange={e => setNewReminder(prev => ({ ...prev, sound: e.target.checked }))}
                    />
                    <span className="checkbox-mark"></span>
                    Enable sound notifications
                  </label>
                </div>

                <div className="form-group">
                  <label className="form-checkbox">
                    <input
                      type="checkbox"
                      checked={newReminder.vibration}
                      onChange={e => setNewReminder(prev => ({ ...prev, vibration: e.target.checked }))}
                    />
                    <span className="checkbox-mark"></span>
                    Enable vibration
                  </label>
                </div>
              </div>

              <div className="modal-footer">
                <Button
                  variant="outline"
                  onClick={() => setShowAddModal(false)}
                >
                  Cancel
                </Button>
                <Button
                  variant="primary"
                  onClick={editingReminder ? handleUpdateReminder : handleAddReminder}
                  disabled={!newReminder.title || !newReminder.time}
                >
                  {editingReminder ? 'Update' : 'Add'} Reminder
                </Button>
              </div>
            </Card>
          </div>
        )}
      </div>
    </>
  );
};

export default Reminders;
