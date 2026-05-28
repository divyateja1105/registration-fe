import React, { useState } from 'react';
import axios from 'axios';
import './Form.css';

const PlacementForm = () => {
  const [formData, setFormData] = useState({
    student: '',
    company: '',
    package: '',
    role: '',
    date: ''
  });

  const handleChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    await axios.post('http://localhost:5000/api/placement', formData);
    alert('Placement Registered');
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <h2>Placement Registration</h2>
      <input name="student" placeholder="Student Name" onChange={handleChange} required />
      <input name="company" placeholder="Company Name" onChange={handleChange} />
      <input name="package" placeholder="Package (LPA)" onChange={handleChange} />
      <input name="role" placeholder="Role Offered" onChange={handleChange} />
      <input name="date" type="date" onChange={handleChange} />
      <button type="submit">Register</button>
    </form>
  );
};

export default PlacementForm;