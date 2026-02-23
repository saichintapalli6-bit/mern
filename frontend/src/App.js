// Filename: frontend/src/App.js
// Main App component - Handles routing and authentication state

import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import axios from 'axios';
import './App.css';

// Import components
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import StudentList from './components/StudentList';
import StudentForm from './components/StudentForm';
import LandList from './components/LandList';
import LandForm from './components/LandForm';
import Navbar from './components/Navbar';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = () => {
    const token = localStorage.getItem('token');
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      setIsAuthenticated(true);
      getUserData();
    }
    setLoading(false);
  };

  const getUserData = async () => {
    try {
      const response = await axios.get('/api/auth/me');
      setUser(response.data.user);
    } catch (error) {
      console.error('Error getting user data:', error);
      handleLogout();
    }
  };

  const handleLogin = (token, userData) => {
    localStorage.setItem('token', token);
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    setIsAuthenticated(true);
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    delete axios.defaults.headers.common['Authorization'];
    setIsAuthenticated(false);
    setUser(null);
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <Router>
      <div className="App">
        {isAuthenticated && <Navbar user={user} onLogout={handleLogout} />}

        <Routes>
          <Route path="/login" element={isAuthenticated ? <Navigate to="/dashboard" /> : <Login onLogin={handleLogin} />} />
          <Route path="/dashboard" element={isAuthenticated ? <Dashboard user={user} /> : <Navigate to="/login" />} />

          {/* Student Routes */}
          <Route path="/students" element={isAuthenticated ? <StudentList /> : <Navigate to="/login" />} />
          <Route path="/students/add" element={isAuthenticated ? <StudentForm /> : <Navigate to="/login" />} />
          <Route path="/students/edit/:id" element={isAuthenticated ? <StudentForm /> : <Navigate to="/login" />} />

          {/* Land Routes */}
          <Route path="/lands" element={isAuthenticated ? <LandList /> : <Navigate to="/login" />} />
          <Route path="/lands/add" element={isAuthenticated ? <LandForm /> : <Navigate to="/login" />} />
          <Route path="/lands/edit/:id" element={isAuthenticated ? <LandForm /> : <Navigate to="/login" />} />

          <Route path="/" element={<Navigate to="/dashboard" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;