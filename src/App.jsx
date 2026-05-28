// App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import StudentForm from './components/StudentForm';
import AdminForm from './components/AdminForm';
import CompanyForm from './components/CompanyForm';
import InternshipForm from './components/InternshipForm';
import PlacementForm from './components/PlacementForm';
import './components/Form.css';

function App() {
  return (
    <Router>
      <nav className="nav">
        <Link to="/student">Student</Link>
        <Link to="/admin">Admin</Link>
        <Link to="/company">Company</Link>
        <Link to="/internship">Internship</Link>
        <Link to="/placement">Placement</Link>
      </nav>
      <div>
        <h1 className="h1"> This Page Contains Registration Forms</h1>
      </div>
      <Routes>
        <Route path="/student" element={<StudentForm />} />
        <Route path="/admin" element={<AdminForm />} />
        <Route path="/company" element={<CompanyForm />} />
        <Route path="/internship" element={<InternshipForm />} />
        <Route path="/placement" element={<PlacementForm />} />
      </Routes>
    </Router>
  );
}

export default App;
