// Dashboard.js
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

function Dashboard({ user }) {
  const [stats, setStats] = useState({ totalStudents: 0, recentStudents: [], totalLands: 0, recentLands: [] });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [studentsRes, landsRes] = await Promise.all([
        axios.get('/api/students'),
        axios.get('/api/lands')
      ]);
      setStats({
        totalStudents: studentsRes.data.students.length,
        recentStudents: studentsRes.data.students.slice(0, 5),
        totalLands: landsRes.data.lands.length,
        recentLands: landsRes.data.lands.slice(0, 5)
      });
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading dashboard...</div>;

  return (
    <div className="dashboard-container">
      <h1>Dashboard</h1>
      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Students</h3>
          <p className="stat-number">{stats.totalStudents}</p>
          <Link to="/students">View Students</Link>
        </div>
        <div className="stat-card">
          <h3>Total Lands</h3>
          <p className="stat-number">{stats.totalLands}</p>
          <Link to="/lands">View Lands</Link>
        </div>
      </div>
      <div className="dashboard-section">
        <h2>Recent Students</h2>
        {stats.recentStudents.length > 0 ? (
          <table className="dashboard-table">
            <thead>
              <tr><th>ID</th><th>Name</th><th>Grade</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {stats.recentStudents.map(s => (
                <tr key={s._id}>
                  <td>{s.studentId}</td>
                  <td>{s.firstName} {s.lastName}</td>
                  <td>{s.grade}</td>
                  <td><Link to={`/students/edit/${s._id}`} className="btn btn-edit btn-small">Edit</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : <p>No students found.</p>}
      </div>
      <div className="dashboard-section">
        <h2>Recent Lands</h2>
        {stats.recentLands.length > 0 ? (
          <table className="dashboard-table">
            <thead>
              <tr><th>ID</th><th>Location</th><th>Owner</th><th>Status</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {stats.recentLands.map(l => (
                <tr key={l._id}>
                  <td>{l.landId}</td>
                  <td>{l.location}</td>
                  <td>{l.ownerName}</td>
                  <td><span className={`status-${l.status.toLowerCase()}`}>{l.status}</span></td>
                  <td><Link to={`/lands/edit/${l._id}`} className="btn btn-edit btn-small">Edit</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : <p>No lands found.</p>}
      </div>
    </div>
  );
}

export default Dashboard;