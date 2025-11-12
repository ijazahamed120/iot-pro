import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiMail, FiLock, FiEye, FiEyeOff } from 'react-icons/fi';
import Card from '../components/Card';
import Button from '../components/Button';
import './Auth.css';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    // Email validation
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    // Password validation
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Mock authentication - in real app, this would be an API call
      let mockUsers = JSON.parse(localStorage.getItem('users') || '[]');
      
      // Create demo users if none exist
      if (mockUsers.length === 0) {
        mockUsers = [
          {
            id: 1,
            name: 'Demo Patient',
            email: 'patient@demo.com',
            role: 'Patient',
            password: 'demo123',
            createdAt: new Date().toISOString()
          },
          {
            id: 2,
            name: 'Demo Doctor',
            email: 'doctor@demo.com',
            role: 'Doctor',
            password: 'demo123',
            createdAt: new Date().toISOString()
          }
        ];
        localStorage.setItem('users', JSON.stringify(mockUsers));
      }
      
      const user = mockUsers.find(u => u.email === formData.email && u.password === formData.password);

      if (user) {
        // Remove password from user object before storing
        const { password, ...userWithoutPassword } = user;
        localStorage.setItem('user', JSON.stringify(userWithoutPassword));
        
        // Force page reload to update authentication state
        window.location.href = '/dashboard';
      } else {
        setErrors({
          general: 'Invalid email or password. Please try again.'
        });
      }
    } catch (error) {
      setErrors({
        general: 'An error occurred. Please try again later.'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="auth-page">
        <div className="auth-container">
          <Card className="auth-card" padding="large">
            <div className="auth-header">
              <div className="auth-logo">
                <span className="auth-logo-icon">💨</span>
                <h1 className="auth-title">Welcome Back</h1>
                <p className="auth-subtitle">Sign in to your Smart Inhaler account</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="auth-form">
              {errors.general && (
                <div className="auth-error auth-error--general">
                  {errors.general}
                </div>
              )}

              <div className="form-group">
                <label htmlFor="email" className="form-label">
                  Email Address
                </label>
                <div className="form-input-wrapper">
                  <FiMail className="form-input-icon" />
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className={`form-input ${errors.email ? 'form-input--error' : ''}`}
                    placeholder="Enter your email address"
                    disabled={loading}
                  />
                </div>
                {errors.email && (
                  <span className="form-error">{errors.email}</span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="password" className="form-label">
                  Password
                </label>
                <div className="form-input-wrapper">
                  <FiLock className="form-input-icon" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    className={`form-input ${errors.password ? 'form-input--error' : ''}`}
                    placeholder="Enter your password"
                    disabled={loading}
                  />
                  <button
                    type="button"
                    className="form-password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    disabled={loading}
                  >
                    {showPassword ? <FiEyeOff /> : <FiEye />}
                  </button>
                </div>
                {errors.password && (
                  <span className="form-error">{errors.password}</span>
                )}
              </div>

              <div className="form-options">
                <label className="form-checkbox">
                  <input type="checkbox" />
                  <span className="checkbox-mark"></span>
                  Remember me
                </label>
                <Link to="/forgot-password" className="form-link">
                  Forgot password?
                </Link>
              </div>

              <Button
                type="submit"
                variant="primary"
                size="large"
                loading={loading}
                disabled={loading}
                className="auth-submit"
              >
                Sign In
              </Button>
            </form>

            <div className="auth-footer">
              <p className="auth-footer-text">
                Don't have an account?{' '}
                <Link to="/signup" className="auth-footer-link">
                  Sign up for free
                </Link>
              </p>
            </div>
          </Card>

          <div className="auth-demo">
            <Card className="demo-card">
              <h3 className="demo-title">Demo Credentials</h3>
              <p className="demo-subtitle">Use these credentials to try the app:</p>
              <div className="demo-credentials">
                <div className="demo-section">
                  <h4>Patient Account:</h4>
                  <div className="demo-cred">
                    <strong>Email:</strong> patient@demo.com
                  </div>
                  <div className="demo-cred">
                    <strong>Password:</strong> demo123
                  </div>
                </div>
                <div className="demo-section">
                  <h4>Doctor Account:</h4>
                  <div className="demo-cred">
                    <strong>Email:</strong> doctor@demo.com
                  </div>
                  <div className="demo-cred">
                    <strong>Password:</strong> demo123
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </>
  );
};

export default Login;
