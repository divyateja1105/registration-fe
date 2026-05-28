import React, { useState } from 'react';
import axios from 'axios';
import './Form.css';

const InternshipForm = () => {
  const [formData, setFormData] = useState({
    title: '',
    duration: '',
    company: '',
    stipend: '',
    description: ''
  });

  const handleChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    await axios.post('http://localhost:5000/api/internship', formData);
    alert('Internship Registered');
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <h2>Internship Registration</h2>
      <input name="title" placeholder="Internship Title" onChange={handleChange} required />
      <input name="duration" placeholder="Duration" onChange={handleChange} />
      <input name="company" placeholder="Company Name" onChange={handleChange} />
      <input name="stipend" placeholder="Stipend" onChange={handleChange} />
      <textarea class="div" name="description" placeholder="Description" onChange={handleChange} />
      <button type="submit">Register</button>
    </form>
  );
};

export default InternshipForm;
