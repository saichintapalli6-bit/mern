// StudentForm.js
import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

function StudentForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = !!id;
  const [formData, setFormData] = useState({
    studentId: '', firstName: '', lastName: '', email: '', age: '', grade: '', course: '', phone: '',
    address: { street: '', city: '', state: '', zipCode: '' }
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isEditMode) {
      fetchStudentData();
    }
  }, [id]);

  const fetchStudentData = async () => {
    try {
      const response = await axios.get(`/api/students/${id}`);
      setFormData(response.data.student);
    } catch (error) {
      alert('Failed to fetch student');
      navigate('/students');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name.startsWith('address.')) {
      const field = name.split('.')[1];
      setFormData(prev => ({ ...prev, address: { ...prev.address, [field]: value } }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (isEditMode) {
        await axios.put(`/api/students/${id}`, formData);
        alert('Student updated!');
      } else {
        await axios.post('/api/students', formData);
        alert('Student added!');
      }
      navigate('/students');
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to save student');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <h1>{isEditMode ? 'Edit Student' : 'Add Student'}</h1>
      <form onSubmit={handleSubmit} className="form">
        <div className="form-row">
          <div className="form-group">
            <label>Student ID *</label>
            <input type="text" name="studentId" value={formData.studentId} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>First Name *</label>
            <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Last Name *</label>
            <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} required />
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>Email *</label>
            <input type="email" name="email" value={formData.email} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Age *</label>
            <input type="number" name="age" value={formData.age} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Phone *</label>
            <input type="tel" name="phone" value={formData.phone} onChange={handleChange} required />
          </div>
        </div>
        <div className="form-row">
          <div className="form-group">
            <label>Grade *</label>
            <input type="text" name="grade" value={formData.grade} onChange={handleChange} required />
          </div>
          <div className="form-group">
            <label>Course *</label>
            <input type="text" name="course" value={formData.course} onChange={handleChange} required />
          </div>
        </div>
        <div className="form-buttons">
          <button type="button" onClick={() => navigate('/students')} className="btn btn-secondary">Cancel</button>
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Saving...' : isEditMode ? 'Update' : 'Add'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default StudentForm;