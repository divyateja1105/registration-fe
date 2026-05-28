import React, { useState } from 'react';
import axios from 'axios';
import './Form.css';

const CompanyForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    email: '',
    industry: '',
    contactPerson: '',
    contactPhone: ''
  });

  const handleChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    await axios.post('http://localhost:5000/api/company', formData);
    alert('Company Registered');
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <h2>Company Registration</h2>
      <input name="name" placeholder="Company Name" onChange={handleChange} required />
      <input name="location" placeholder="Location" onChange={handleChange} />
      <input name="email" type="email" placeholder="Email" onChange={handleChange} />
      <input name="industry" placeholder="Industry Type" onChange={handleChange} />
      <input name="contactPerson" placeholder="Contact Person" onChange={handleChange} />
      <input name="contactPhone" placeholder="Phone Number" onChange={handleChange} />
      <button type="submit">Register</button>
    </form>
  );
};

export default CompanyForm;
