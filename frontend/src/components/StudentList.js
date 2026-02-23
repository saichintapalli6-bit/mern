// StudentList.js
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

function StudentList() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredStudents, setFilteredStudents] = useState([]);

  useEffect(() => {
    fetchStudents();
  }, []);

  useEffect(() => {
    const filtered = students.filter(s =>
      s.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.studentId.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredStudents(filtered);
  }, [searchTerm, students]);

  const fetchStudents = async () => {
    try {
      const response = await axios.get('/api/students');
      setStudents(response.data.students);
      setFilteredStudents(response.data.students);
    } catch (error) {
      console.error('Error fetching students:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, name) => {
    if (window.confirm(`Delete ${name}?`)) {
      try {
        await axios.delete(`/api/students/${id}`);
        setStudents(students.filter(s => s._id !== id));
        alert('Student deleted successfully');
      } catch (error) {
        alert('Failed to delete student');
      }
    }
  };

  if (loading) return <div className="loading">Loading...</div>;

  return (
    <div className="list-container">
      <div className="list-header">
        <h1>Students</h1>
        <Link to="/students/add" className="btn btn-primary">Add New Student</Link>
      </div>
      <input type="text" placeholder="Search..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="search-input" />
      {filteredStudents.length > 0 ? (
        <table className="students-table">
          <thead>
            <tr><th>ID</th><th>Name</th><th>Email</th><th>Age</th><th>Grade</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {filteredStudents.map(s => (
              <tr key={s._id}>
                <td>{s.studentId}</td>
                <td>{s.firstName} {s.lastName}</td>
                <td>{s.email}</td>
                <td>{s.age}</td>
                <td>{s.grade}</td>
                <td>
                  <Link to={`/students/edit/${s._id}`} className="btn btn-edit btn-small">Edit</Link>
                  <button onClick={() => handleDelete(s._id, `${s.firstName} ${s.lastName}`)} className="btn btn-delete btn-small">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : <div className="no-data">No students found</div>}
    </div>
  );
}

export default StudentList;