// LandForm.js
import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

function LandForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = !!id;
  const [formData, setFormData] = useState({
    landId: '', location: '', ownerName: '', area: '', price: '', status: 'Available',
    description: '', latitude: '', longitude: '', contact: { email: '', phone: '' }
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isEditMode) {
      fetchLandData();
    }
  }, [id]);

  const fetchLandData = async () => {
    try {
      const response = await axios.get(`/api/lands/${id}`);
      setFormData(response.data.land);
    } catch (error) {
      alert('Failed to fetch land');
      navigate('/lands');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.startsWith('contact.')) {
      const field = name.split('.')[1];
      setFormData(prev => ({ ...prev, contact: { ...prev.contact, [field]: value } }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (isEditMode) {
        await axios.put(`/api/lands/${id}`, formData);
        alert('Land updated!');
      } else {
        await axios.post('/api/lands', formData);
        alert('Land added!');
      }
      navigate('/lands');
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to save land');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <h1>{isEditMode ? 'Edit Land' : 'Add Land'}</h1>
      <form onSubmit={handleSubmit} className="form">
        <div className="form-row">
          <div className="form-group">
            <label>Land ID *</label>
            <input type="text" name="landId" value={formData.landId} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Location *</label>
            <input type="text" name="location" value={formData.location} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Owner Name *</label>
            <input type="text" name="ownerName" value={formData.ownerName} onChange={handleChange} required />
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>Area (sq.yd) *</label>
            <input type="number" name="area" value={formData.area} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Price (₹) *</label>
            <input type="number" name="price" value={formData.price} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Status</label>
            <select name="status" value={formData.status} onChange={handleChange}>
              <option value="Available">Available</option>
              <option value="Sold">Sold</option>
              <option value="Under Negotiation">Under Negotiation</option>
            </select>
          </div>
        </div>
        <div className="form-group">
          <label>Description</label>
          <textarea name="description" value={formData.description} onChange={handleChange} rows="4" />
        </div>
        <div className="form-buttons">
          <button type="button" onClick={() => navigate('/lands')} className="btn btn-secondary">Cancel</button>
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Saving...' : isEditMode ? 'Update' : 'Add'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default LandForm;