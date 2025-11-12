import React, { useState } from 'react';
import {
  FiSmartphone,
  FiTrendingUp,
  FiBell,
  FiBarChart,
  FiShield,
  FiHeart,
  FiUsers,
  FiMail,
  FiPhone,
  FiMapPin,
  FiWifi,
  FiCloud,
  FiMonitor,
  FiActivity
} from 'react-icons/fi';
import Card from '../components/Card';
import Button from '../components/Button';
import './LandingPage.css';

const LandingPage = () => {
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    message: ''
  });

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission
    alert('Thank you for your message! We will get back to you soon.');
    setContactForm({ name: '', email: '', message: '' });
  };

  const handleContactChange = (e) => {
    setContactForm({
      ...contactForm,
      [e.target.name]: e.target.value
    });
  };

  const features = [
    {
      icon: <FiTrendingUp />,
      title: 'Real-time Monitoring',
      description: 'Monitor your inhaler usage and FSR pressure readings in real-time with live updates.'
    },
    {
      icon: <FiBell />,
      title: 'Smart Alerts',
      description: 'Get instant notifications when dose count is low or when medication refill is needed.'
    },
    {
      icon: <FiBarChart />,
      title: 'Dose Tracking',
      description: 'Track every dose taken with precise timestamps and usage patterns analysis.'
    },
    {
      icon: <FiCloud />,
      title: 'Cloud Storage',
      description: 'Secure cloud storage ensures your health data is always accessible and backed up.'
    },
    {
      icon: <FiUsers />,
      title: 'Doctor-Patient Sync',
      description: 'Enable seamless communication between patients and healthcare providers.'
    }
  ];

  const benefits = [
    {
      icon: <FiShield />,
      title: 'Better Adherence',
      description: 'Improve medication adherence with timely reminders and progress tracking.'
    },
    {
      icon: <FiHeart />,
      title: 'Early Alerts',
      description: 'Get notified about environmental factors and early warning signs.'
    },
    {
      icon: <FiUsers />,
      title: 'Weekly Reports',
      description: 'Receive detailed weekly reports to share with your healthcare provider.'
    }
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero__background">
          <div className="hero__floating-icon hero__floating-icon--1">💨</div>
          <div className="hero__floating-icon hero__floating-icon--2">🌬️</div>
          <div className="hero__floating-icon hero__floating-icon--3">💨</div>
        </div>

        <div className="container">
          <div className="hero__content">
            <div className="hero__text">
              <h1 className="hero__title">
                Smart Inhaler IoT System
              </h1>
              <p className="hero__subtitle">
                Helping Asthma Patients Manage Their Medication Effectively
              </p>
              <div className="hero__buttons">
                <Button
                  variant="primary"
                  size="large"
                  onClick={() => window.location.href = '/login'}
                >
                  Login
                </Button>
                <Button
                  variant="outline"
                  size="large"
                  onClick={() => window.location.href = '/signup'}
                >
                  Sign Up
                </Button>
              </div>
            </div>
            <div className="hero__visual">
              <div className="hero__inhaler-mockup">
                <div className="inhaler">
                  <div className="inhaler__body"></div>
                  <div className="inhaler__cap"></div>
                  <div className="inhaler__display">
                    <div className="display__screen">
                      <div className="screen__content">
                        <div className="screen__icon">💨</div>
                        <div className="screen__text">98%</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="how-it-works section">
        <div className="container">
          <div className="section__header">
            <h2 className="section__title">How It Works</h2>
            <p className="section__subtitle">
              Simple technology that makes a big difference in asthma management
            </p>
          </div>

          <div className="how-it-works__flow">
            <div className="flow-step">
              <div className="flow-step__icon">
                <FiActivity />
              </div>
              <h3 className="flow-step__title">FSR Sensor</h3>
              <p className="flow-step__description">
                Force-sensitive resistor detects inhaler usage and pressure
              </p>
            </div>

            <div className="flow-arrow">→</div>

            <div className="flow-step">
              <div className="flow-step__icon">
                <FiSmartphone />
              </div>
              <h3 className="flow-step__title">ESP32</h3>
              <p className="flow-step__description">
                Microcontroller processes sensor data and manages connectivity
              </p>
            </div>

            <div className="flow-arrow">→</div>

            <div className="flow-step">
              <div className="flow-step__icon">
                <FiWifi />
              </div>
              <h3 className="flow-step__title">Wi-Fi</h3>
              <p className="flow-step__description">
                Wireless transmission of usage data to the cloud platform
              </p>
            </div>

            <div className="flow-arrow">→</div>

            <div className="flow-step">
              <div className="flow-step__icon">
                <FiCloud />
              </div>
              <h3 className="flow-step__title">Cloud</h3>
              <p className="flow-step__description">
                Secure data storage and processing in the cloud infrastructure
              </p>
            </div>

            <div className="flow-arrow">→</div>

            <div className="flow-step">
              <div className="flow-step__icon">
                <FiMonitor />
              </div>
              <h3 className="flow-step__title">Dashboard</h3>
              <p className="flow-step__description">
                Real-time monitoring and analytics for patients and doctors
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features section">
        <div className="container">
          <div className="section__header">
            <h2 className="section__title">Powerful Features for Better Asthma Management</h2>
            <p className="section__subtitle">
              Everything you need to take control of your asthma with confidence
            </p>
          </div>

          <div className="features__grid">
            {features.map((feature, index) => (
              <Card key={index} className="feature-card" hover>
                <div className="feature-card__icon">
                  {feature.icon}
                </div>
                <h3 className="feature-card__title">{feature.title}</h3>
                <p className="feature-card__description">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="benefits section">
        <div className="container">
          <div className="section__header">
            <h2 className="section__title">Why Choose Smart Inhaler?</h2>
            <p className="section__subtitle">
              Join thousands of asthma patients who have improved their quality of life
            </p>
          </div>

          <div className="benefits__grid">
            {benefits.map((benefit, index) => (
              <div key={index} className="benefit-item">
                <div className="benefit-item__icon">
                  {benefit.icon}
                </div>
                <div className="benefit-item__content">
                  <h3 className="benefit-item__title">{benefit.title}</h3>
                  <p className="benefit-item__description">{benefit.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta section">
        <div className="container">
          <Card className="cta-card" padding="large">
            <div className="cta__content">
              <h2 className="cta__title">Ready to Transform Your Asthma Care?</h2>
              <p className="cta__description">
                Join our beta program and be among the first to experience the future of asthma management.
              </p>
              <div className="cta__buttons">
                <Button
                  variant="primary"
                  size="large"
                  onClick={() => window.location.href = '/signup'}
                >
                  Start Your Journey
                </Button>
                <Button
                  variant="ghost"
                  size="large"
                  onClick={() => window.location.href = '/login'}
                >
                  Already have an account?
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact section">
        <div className="container">
          <div className="section__header">
            <h2 className="section__title">Contact Us</h2>
            <p className="section__subtitle">
              Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
            </p>
          </div>

          <div className="contact__content">
            <div className="contact__info">
              <Card className="contact-info-card">
                <h3 className="contact-info__title">Get in Touch</h3>
                <div className="contact-info__item">
                  <FiMail className="contact-info__icon" />
                  <span>support@smartinhaler.com</span>
                </div>
                <div className="contact-info__item">
                  <FiPhone className="contact-info__icon" />
                  <span>+1 (555) 123-4567</span>
                </div>
                <div className="contact-info__item">
                  <FiMapPin className="contact-info__icon" />
                  <span>123 Healthcare Ave, Medical District</span>
                </div>
              </Card>
            </div>

            <div className="contact__form">
              <Card className="contact-form-card">
                <form onSubmit={handleContactSubmit} className="contact-form">
                  <div className="form-group">
                    <label htmlFor="contact-name" className="form-label">Name</label>
                    <input
                      type="text"
                      id="contact-name"
                      name="name"
                      value={contactForm.name}
                      onChange={handleContactChange}
                      className="form-input"
                      placeholder="Your full name"
                      required
                    />
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="contact-email" className="form-label">Email</label>
                    <input
                      type="email"
                      id="contact-email"
                      name="email"
                      value={contactForm.email}
                      onChange={handleContactChange}
                      className="form-input"
                      placeholder="your.email@example.com"
                      required
                    />
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="contact-message" className="form-label">Message</label>
                    <textarea
                      id="contact-message"
                      name="message"
                      value={contactForm.message}
                      onChange={handleContactChange}
                      className="form-textarea"
                      placeholder="Tell us how we can help you..."
                      rows="5"
                      required
                    ></textarea>
                  </div>
                  
                  <Button type="submit" variant="primary" size="large">
                    Send Message
                  </Button>
                </form>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer__content">
            <div className="footer__brand">
              <div className="footer__logo">
                <span className="footer__logo-icon">💨</span>
                Smart Inhaler
              </div>
              <p className="footer__description">
                Empowering asthma patients with intelligent technology for better health outcomes.
              </p>
            </div>

            <div className="footer__links">
              <div className="footer__column">
                <h4 className="footer__heading">Product</h4>
                <a href="#features" className="footer__link">Features</a>
                <a href="#benefits" className="footer__link">Benefits</a>
                <a href="/pricing" className="footer__link">Pricing</a>
              </div>

              <div className="footer__column">
                <h4 className="footer__heading">Support</h4>
                <a href="/help" className="footer__link">Help Center</a>
                <a href="/contact" className="footer__link">Contact Us</a>
                <a href="/privacy" className="footer__link">Privacy Policy</a>
              </div>

              <div className="footer__column">
                <h4 className="footer__heading">Connect</h4>
                <div className="footer__social">
                  <a href="#" className="footer__social-link" aria-label="Twitter">
                    🐦
                  </a>
                  <a href="#" className="footer__social-link" aria-label="Facebook">
                    📘
                  </a>
                  <a href="#" className="footer__social-link" aria-label="LinkedIn">
                    💼
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="footer__bottom">
            <p className="footer__copyright">
              © 2024 Smart Inhaler. All rights reserved.
            </p>
            <div className="footer__legal">
              <a href="/terms" className="footer__legal-link">Terms of Service</a>
              <a href="/privacy" className="footer__legal-link">Privacy Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default LandingPage;
