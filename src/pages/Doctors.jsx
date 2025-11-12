import React, { useState, useEffect } from 'react';
import {
  FiUser,
  FiMail,
  FiPhone,
  FiMapPin,
  FiCalendar,
  FiUsers,
  FiStar,
  FiSearch,
  FiFilter
} from 'react-icons/fi';
import Card from '../components/Card';
import Button from '../components/Button';
import './Doctors.css';

const Doctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecialty, setSelectedSpecialty] = useState('all');
  const [loading, setLoading] = useState(true);

  // Mock doctors data
  useEffect(() => {
    const mockDoctors = [
      {
        id: 1,
        name: 'Dr. Sarah Johnson',
        specialty: 'Pulmonologist',
        experience: '15+ years',
        rating: 4.9,
        patients: 245,
        email: 'sarah.johnson@hospital.com',
        phone: '+1 (555) 123-4567',
        location: 'New York Medical Center',
        avatar: 'SJ',
        description: 'Specialized in asthma care and respiratory diseases with extensive experience in smart inhaler technology.',
        availability: 'Mon-Fri 9AM-5PM',
        languages: ['English', 'Spanish'],
        education: 'MD from Harvard Medical School'
      },
      {
        id: 2,
        name: 'Dr. Michael Chen',
        specialty: 'Respiratory Therapist',
        experience: '12+ years',
        rating: 4.8,
        patients: 189,
        email: 'michael.chen@hospital.com',
        phone: '+1 (555) 234-5678',
        location: 'City General Hospital',
        avatar: 'MC',
        description: 'Expert in respiratory therapy and patient education for chronic respiratory conditions.',
        availability: 'Mon-Wed, Fri 8AM-4PM',
        languages: ['English', 'Mandarin'],
        education: 'MS in Respiratory Therapy'
      },
      {
        id: 3,
        name: 'Dr. Emily Rodriguez',
        specialty: 'Allergist',
        experience: '10+ years',
        rating: 4.7,
        patients: 156,
        email: 'emily.rodriguez@hospital.com',
        phone: '+1 (555) 345-6789',
        location: 'Metro Health Clinic',
        avatar: 'ER',
        description: 'Focuses on allergy-induced asthma and personalized treatment plans using IoT monitoring.',
        availability: 'Tue-Thu 10AM-6PM',
        languages: ['English', 'Spanish', 'Portuguese'],
        education: 'MD from Johns Hopkins'
      },
      {
        id: 4,
        name: 'Dr. James Wilson',
        specialty: 'Pulmonologist',
        experience: '20+ years',
        rating: 4.9,
        patients: 312,
        email: 'james.wilson@hospital.com',
        phone: '+1 (555) 456-7890',
        location: 'University Medical Center',
        avatar: 'JW',
        description: 'Senior pulmonologist with research focus on smart inhaler technology and patient outcomes.',
        availability: 'Mon-Fri 7AM-3PM',
        languages: ['English'],
        education: 'MD, PhD from Stanford University'
      },
      {
        id: 5,
        name: 'Dr. Lisa Park',
        specialty: 'Pediatric Pulmonologist',
        experience: '8+ years',
        rating: 4.8,
        patients: 98,
        email: 'lisa.park@hospital.com',
        phone: '+1 (555) 567-8901',
        location: 'Children\'s Medical Center',
        avatar: 'LP',
        description: 'Specializes in pediatric asthma care and family education for smart inhaler usage.',
        availability: 'Mon-Thu 9AM-5PM',
        languages: ['English', 'Korean'],
        education: 'MD from UCLA Medical School'
      }
    ];

    setTimeout(() => {
      setDoctors(mockDoctors);
      setLoading(false);
    }, 1000);
  }, []);

  // Filter doctors based on search and specialty
  const filteredDoctors = doctors.filter(doctor => {
    const matchesSearch = doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doctor.specialty.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         doctor.location.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesSpecialty = selectedSpecialty === 'all' || 
                            doctor.specialty.toLowerCase().includes(selectedSpecialty.toLowerCase());
    
    return matchesSearch && matchesSpecialty;
  });

  const specialties = ['all', 'pulmonologist', 'allergist', 'respiratory therapist', 'pediatric'];

  if (loading) {
    return (
      <div className="doctors-page">
        <div className="doctors-loading">
          <div className="spinner"></div>
          <p>Loading doctors...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="doctors-page">
      {/* Header */}
      <div className="doctors-header">
        <div className="doctors-title">
          <h1>Our Medical Team 👨‍⚕️</h1>
          <p>Connect with experienced healthcare professionals specializing in respiratory care</p>
        </div>
      </div>

      {/* Search and Filter */}
      <Card className="doctors-filters">
        <div className="filters-content">
          <div className="search-box">
            <FiSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search doctors by name, specialty, or location..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
          <div className="specialty-filter">
            <FiFilter className="filter-icon" />
            <select
              value={selectedSpecialty}
              onChange={(e) => setSelectedSpecialty(e.target.value)}
              className="filter-select"
            >
              {specialties.map(specialty => (
                <option key={specialty} value={specialty}>
                  {specialty === 'all' ? 'All Specialties' : 
                   specialty.charAt(0).toUpperCase() + specialty.slice(1)}
                </option>
              ))}
            </select>
          </div>
        </div>
      </Card>

      {/* Stats */}
      <div className="doctors-stats">
        <div className="stat-item">
          <div className="stat-number">{doctors.length}</div>
          <div className="stat-label">Total Doctors</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">{doctors.reduce((sum, d) => sum + d.patients, 0)}</div>
          <div className="stat-label">Patients Served</div>
        </div>
        <div className="stat-item">
          <div className="stat-number">{(doctors.reduce((sum, d) => sum + d.rating, 0) / doctors.length).toFixed(1)}</div>
          <div className="stat-label">Average Rating</div>
        </div>
      </div>

      {/* Doctors Grid */}
      <div className="doctors-grid">
        {filteredDoctors.map(doctor => (
          <Card key={doctor.id} className="doctor-card">
            <div className="doctor-header">
              <div className="doctor-avatar">
                {doctor.avatar}
              </div>
              <div className="doctor-basic-info">
                <h3 className="doctor-name">{doctor.name}</h3>
                <p className="doctor-specialty">{doctor.specialty}</p>
                <div className="doctor-rating">
                  <FiStar className="star-icon" />
                  <span>{doctor.rating}</span>
                  <span className="rating-count">({doctor.patients} patients)</span>
                </div>
              </div>
            </div>

            <div className="doctor-description">
              <p>{doctor.description}</p>
            </div>

            <div className="doctor-details">
              <div className="detail-item">
                <FiCalendar className="detail-icon" />
                <span>{doctor.experience} experience</span>
              </div>
              <div className="detail-item">
                <FiUsers className="detail-icon" />
                <span>{doctor.patients} patients</span>
              </div>
              <div className="detail-item">
                <FiMapPin className="detail-icon" />
                <span>{doctor.location}</span>
              </div>
            </div>

            <div className="doctor-contact">
              <div className="contact-item">
                <FiMail className="contact-icon" />
                <span>{doctor.email}</span>
              </div>
              <div className="contact-item">
                <FiPhone className="contact-icon" />
                <span>{doctor.phone}</span>
              </div>
            </div>

            <div className="doctor-availability">
              <strong>Availability:</strong> {doctor.availability}
            </div>

            <div className="doctor-languages">
              <strong>Languages:</strong> {doctor.languages.join(', ')}
            </div>

            <div className="doctor-actions">
              <Button variant="primary" size="small">
                <FiMail /> Contact Doctor
              </Button>
              <Button variant="outline" size="small">
                <FiUser /> View Profile
              </Button>
            </div>
          </Card>
        ))}
      </div>

      {filteredDoctors.length === 0 && (
        <Card className="no-results">
          <div className="no-results-content">
            <h3>No doctors found</h3>
            <p>Try adjusting your search criteria or specialty filter.</p>
          </div>
        </Card>
      )}
    </div>
  );
};

export default Doctors;
