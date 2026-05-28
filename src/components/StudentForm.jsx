import React, { useState } from 'react';
import axios from 'axios';
import './Form.css';

const StudentForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    course: '',
    year: '',
    phone: '',
    address: ''
  });

  const handleChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    await axios.post('http://localhost:5000/api/student', formData);
    alert('Student Registered');
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <h2>Student Registration</h2>
      <input name="name" placeholder="Full Name" onChange={handleChange} required />
      <input name="email" type="email" placeholder="Email" onChange={handleChange} required />
      <input name="course" placeholder="Course" onChange={handleChange} required />
      <input name="year" placeholder="Year of Study" onChange={handleChange} />
      <input name="phone" placeholder="Phone Number" onChange={handleChange} />
      <input name="address" placeholder="Address" onChange={handleChange} />
      <button type="submit">Register</button>
    </form>
  );
};

export default StudentForm;