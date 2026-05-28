import React, { useState } from 'react';
import axios from 'axios';
import './Form.css';

const AdminForm = () => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    phone: '',
    department: ''
  });

  const handleChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    await axios.post('http://localhost:5000/api/admin', formData);
    alert('Admin Registered');
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <h2>Admin Registration</h2>
      <input name="username" placeholder="Username" onChange={handleChange} required />
      <input name="email" type="email" placeholder="Email" onChange={handleChange} required />
      <input name="password" type="password" placeholder="Password" onChange={handleChange} required />
      <input name="phone" placeholder="Phone" onChange={handleChange} />
      <input name="department" placeholder="Department" onChange={handleChange} />
      <button type="submit">Register</button>
    </form>
  );
};

export default AdminForm;