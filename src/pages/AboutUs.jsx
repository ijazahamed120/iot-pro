import React from 'react';
import {
  FiHeart,
  FiUsers,
  FiTarget,
  FiAward,
  FiShield,
  FiTrendingUp
} from 'react-icons/fi';
import Card from '../components/Card';
import './AboutUs.css';

const AboutUs = () => {
  const teamMembers = [
    {
      name: 'Dr. Sarah Johnson',
      role: 'Chief Medical Officer',
      description: 'Pulmonologist with 15+ years of experience in asthma care and digital health solutions.',
      avatar: 'SJ'
    },
    {
      name: 'Michael Chen',
      role: 'CTO & Co-Founder',
      description: 'IoT expert and software engineer passionate about healthcare technology innovation.',
      avatar: 'MC'
    },
    {
      name: 'Emily Rodriguez',
      role: 'Head of Product',
      description: 'UX designer and product strategist focused on patient-centered healthcare solutions.',
      avatar: 'ER'
    },
    {
      name: 'Dr. James Wilson',
      role: 'Clinical Advisor',
      description: 'Respiratory specialist and researcher in smart inhaler technology and patient outcomes.',
      avatar: 'JW'
    }
  ];

  const values = [
    {
      icon: <FiHeart />,
      title: 'Patient-Centered Care',
      description: 'Every feature we build is designed with the patient\'s wellbeing and experience in mind.'
    },
    {
      icon: <FiShield />,
      title: 'Privacy & Security',
      description: 'We maintain the highest standards of data protection and patient privacy compliance.'
    },
    {
      icon: <FiTrendingUp />,
      title: 'Continuous Innovation',
      description: 'We constantly evolve our technology to provide better health outcomes and user experiences.'
    },
    {
      icon: <FiUsers />,
      title: 'Collaborative Healthcare',
      description: 'We bridge the gap between patients and healthcare providers through seamless data sharing.'
    }
  ];

  const achievements = [
    {
      icon: <FiAward />,
      title: '10,000+',
      description: 'Patients Helped'
    },
    {
      icon: <FiTarget />,
      title: '95%',
      description: 'Medication Adherence Rate'
    },
    {
      icon: <FiUsers />,
      title: '500+',
      description: 'Healthcare Providers'
    },
    {
      icon: <FiTrendingUp />,
      title: '40%',
      description: 'Reduction in Emergency Visits'
    }
  ];

  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <div className="about-hero-content">
            <h1 className="about-hero-title">About Smart Inhaler IoT System</h1>
            <p className="about-hero-subtitle">
              Revolutionizing asthma care through innovative IoT technology, real-time monitoring, 
              and intelligent data analytics to improve patient outcomes and quality of life.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="mission-section section">
        <div className="container">
          <div className="mission-content">
            <div className="mission-text">
              <h2 className="section-title">Our Mission</h2>
              <p className="mission-description">
                To empower asthma patients with cutting-edge IoT technology that provides real-time 
                insights into their medication usage, helping them achieve better health outcomes 
                while enabling healthcare providers to deliver more personalized and effective care.
              </p>
              <p className="mission-description">
                We believe that every breath matters, and through our smart inhaler system, we're 
                making it easier for patients to manage their condition proactively while giving 
                doctors the data they need to make informed treatment decisions.
              </p>
            </div>
            <div className="mission-visual">
              <div className="mission-stats">
                {achievements.map((achievement, index) => (
                  <div key={index} className="mission-stat">
                    <div className="mission-stat-icon">
                      {achievement.icon}
                    </div>
                    <div className="mission-stat-content">
                      <h3 className="mission-stat-number">{achievement.title}</h3>
                      <p className="mission-stat-label">{achievement.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="values-section section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Our Values</h2>
            <p className="section-subtitle">
              The principles that guide everything we do
            </p>
          </div>
          <div className="values-grid">
            {values.map((value, index) => (
              <Card key={index} className="value-card">
                <div className="value-icon">
                  {value.icon}
                </div>
                <h3 className="value-title">{value.title}</h3>
                <p className="value-description">{value.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team-section section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Meet Our Team</h2>
            <p className="section-subtitle">
              Passionate healthcare professionals and technology experts working together
            </p>
          </div>
          <div className="team-grid">
            {teamMembers.map((member, index) => (
              <Card key={index} className="team-card">
                <div className="team-avatar">
                  {member.avatar}
                </div>
                <div className="team-info">
                  <h3 className="team-name">{member.name}</h3>
                  <p className="team-role">{member.role}</p>
                  <p className="team-description">{member.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="technology-section section">
        <div className="container">
          <div className="technology-content">
            <div className="technology-text">
              <h2 className="section-title">Our Technology</h2>
              <p className="technology-description">
                Our Smart Inhaler IoT System combines advanced sensor technology, cloud computing, 
                and machine learning to provide comprehensive asthma management solutions.
              </p>
              <div className="technology-features">
                <div className="tech-feature">
                  <h4>FSR Sensor Technology</h4>
                  <p>Precise force-sensitive resistors detect inhaler usage and pressure readings</p>
                </div>
                <div className="tech-feature">
                  <h4>ESP32 Microcontroller</h4>
                  <p>Reliable data processing and wireless connectivity for real-time monitoring</p>
                </div>
                <div className="tech-feature">
                  <h4>Cloud Analytics</h4>
                  <p>Secure data storage and intelligent analysis for actionable health insights</p>
                </div>
                <div className="tech-feature">
                  <h4>Real-time Dashboard</h4>
                  <p>Intuitive interfaces for both patients and healthcare providers</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="about-cta section">
        <div className="container">
          <Card className="cta-card">
            <div className="cta-content">
              <h2 className="cta-title">Ready to Transform Your Asthma Care?</h2>
              <p className="cta-description">
                Join thousands of patients and healthcare providers who trust our Smart Inhaler IoT System 
                for better asthma management and improved health outcomes.
              </p>
              <div className="cta-buttons">
                <button 
                  className="cta-button cta-button--primary"
                  onClick={() => window.location.href = '/signup'}
                >
                  Get Started Today
                </button>
                <button 
                  className="cta-button cta-button--secondary"
                  onClick={() => window.location.href = '/contact'}
                >
                  Contact Our Team
                </button>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
