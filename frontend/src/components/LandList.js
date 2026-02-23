// LandList.js
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

function LandList() {
  const [lands, setLands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredLands, setFilteredLands] = useState([]);

  useEffect(() => {
    fetchLands();
  }, []);

  useEffect(() => {
    const filtered = lands.filter(l =>
      l.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.ownerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.landId.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredLands(filtered);
  }, [searchTerm, lands]);

  const fetchLands = async () => {
    try {
      const response = await axios.get('/api/lands');
      setLands(response.data.lands);
      setFilteredLands(response.data.lands);
    } catch (error) {
      console.error('Error fetching lands:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, location) => {
    if (window.confirm(`Delete land at ${location}?`)) {
      try {
        await axios.delete(`/api/lands/${id}`);
        setLands(lands.filter(l => l._id !== id));
        alert('Land deleted successfully');
      } catch (error) {
        alert('Failed to delete land');
      }
    }
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="list-container">
      <div className="list-header">
        <h1>Land Properties</h1>
        <Link to="/lands/add" className="btn btn-primary">Add New Land</Link>
      </div>
      <input type="text" placeholder="Search..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="search-input" />
      {filteredLands.length > 0 ? (
        <table className="lands-table">
          <thead>
            <tr><th>Land ID</th><th>Location</th><th>Owner</th><th>Area (sq.yd)</th><th>Price (₹)</th><th>Status</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {filteredLands.map(l => (
              <tr key={l._id}>
                <td>{l.landId}</td>
                <td>{l.location}</td>
                <td>{l.ownerName}</td>
                <td>{l.area}</td>
                <td>₹{l.price?.toLocaleString()}</td>
                <td><span className={`status-${l.status.toLowerCase().replace(' ', '-')}`}>{l.status}</span></td>
                <td>
                  <Link to={`/lands/edit/${l._id}`} className="btn btn-edit btn-small">Edit</Link>
                  <button onClick={() => handleDelete(l._id, l.location)} className="btn btn-delete btn-small">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : <div className="no-data">No lands found</div>}
    </div>
  );
}

export default LandList;