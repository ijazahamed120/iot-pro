import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import LandingPage from './pages/LandingPage';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import DoctorDashboard from './pages/DoctorDashboard';
import PatientDashboard from './pages/PatientDashboard';
import Doctors from './pages/Doctors';
import Patients from './pages/Patients';
import Reports from './pages/Reports';
import Analytics from './pages/Analytics';
import Reminders from './pages/Reminders';
import Profile from './pages/Profile';
import Navbar from './components/Navbar';
import VendorDashboard from './VendorDashboard';
import './App.css';

const AppShell = ({ children }) => {
  const location = useLocation();
  const isVendorPortal = location.pathname.startsWith('/vendor');

  if (isVendorPortal) {
    return <div className="App">{children}</div>;
  }

  return (
    <div className="App">
      <Navbar />
      <main className="main-content">{children}</main>
    </div>
  );
};

function App() {
  const isAuthenticated = !!localStorage.getItem('user');
  const user = isAuthenticated ? JSON.parse(localStorage.getItem('user')) : null;
  
  useEffect(() => {
    const path = window.location.pathname;
    let title = 'Smart Inhaler IoT System';

    if (path === '/') title = 'Home - Smart Inhaler IoT System';
    else if (path === '/login') title = 'Login - Smart Inhaler IoT System';
    else if (path === '/signup') title = 'Sign Up - Smart Inhaler IoT System';
    else if (path === '/dashboard') title = 'Dashboard - Smart Inhaler IoT System';
    else if (path === '/doctors') title = 'Medical Team - Smart Inhaler IoT System';
    else if (path === '/patients') title = 'Patient Management - Smart Inhaler IoT System';
    else if (path === '/reports') title = 'Reports - Smart Inhaler IoT System';
    else if (path === '/analytics') title = 'Analytics - Smart Inhaler IoT System';
    else if (path === '/reminders') title = 'Reminders - Smart Inhaler IoT System';
    else if (path === '/profile') title = 'Profile - Smart Inhaler IoT System';

    document.title = title;
  }, []);

  // Component to render appropriate dashboard based on user role
  const DashboardComponent = () => {
    if (!isAuthenticated) return <Navigate to="/login" />;
    
    if (user?.role === 'Doctor') {
      return <DoctorDashboard />;
    } else {
      return <PatientDashboard />;
    }
  };

  return (
    <ThemeProvider>
      <Router>
        <AppShell>
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/vendor" element={<VendorDashboard />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/dashboard" element={<DashboardComponent />} />
              <Route
                path="/doctors"
                element={isAuthenticated ? <Doctors /> : <Navigate to="/login" />}
              />
              <Route
                path="/patients"
                element={isAuthenticated ? <Patients /> : <Navigate to="/login" />}
              />
              <Route
                path="/reports"
                element={isAuthenticated ? <Reports /> : <Navigate to="/login" />}
              />
              <Route
                path="/analytics"
                element={isAuthenticated ? <Analytics /> : <Navigate to="/login" />}
              />
              <Route
                path="/reminders"
                element={isAuthenticated ? <Reminders /> : <Navigate to="/login" />}
              />
              <Route
                path="/profile"
                element={isAuthenticated ? <Profile /> : <Navigate to="/login" />}
              />

              {/* 404 route */}
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
        </AppShell>
      </Router>
    </ThemeProvider>
  );
}

export default App;
