import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Save } from 'lucide-react';
import api from '../api';

const AddEmployee = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    department: 'Engineering',
    skills: '',
    performanceScore: 50,
    experience: 0
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Process skills into array
      const skillsArray = formData.skills.split(',').map(s => s.trim()).filter(s => s);
      
      const employeeData = {
        ...formData,
        skills: skillsArray,
        performanceScore: Number(formData.performanceScore),
        experience: Number(formData.experience)
      };

      await api.post('/employees', employeeData);
      setSuccess('Employee added successfully!');
      setError('');
      setTimeout(() => navigate('/dashboard'), 1500);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add employee');
      setSuccess('');
    }
  };

  return (
    <div style={{ maxWidth: '600px', margin: '2rem auto' }}>
      <div className="glass-panel">
        <h2 style={{ marginBottom: '2rem' }}>Add New Employee</h2>
        {error && <div className="error-msg">{error}</div>}
        {success && <div className="success-msg">{success}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="grid" style={{ gap: '1rem', gridTemplateColumns: '1fr 1fr' }}>
            <div className="form-group">
              <label>Full Name</label>
              <input type="text" name="name" className="form-control" onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Email Address</label>
              <input type="email" name="email" className="form-control" onChange={handleChange} required />
            </div>
          </div>

          <div className="form-group">
            <label>Department</label>
            <select name="department" className="form-control" onChange={handleChange} value={formData.department}>
              <option value="Engineering">Engineering</option>
              <option value="Marketing">Marketing</option>
              <option value="HR">HR</option>
              <option value="Sales">Sales</option>
              <option value="Design">Design</option>
            </select>
          </div>

          <div className="form-group">
            <label>Skills (comma separated)</label>
            <input type="text" name="skills" className="form-control" placeholder="React, Node.js, Python" onChange={handleChange} required />
          </div>

          <div className="grid" style={{ gap: '1rem', gridTemplateColumns: '1fr 1fr' }}>
            <div className="form-group">
              <label>Performance Score (0-100)</label>
              <input type="number" name="performanceScore" min="0" max="100" className="form-control" onChange={handleChange} required value={formData.performanceScore} />
            </div>
            <div className="form-group">
              <label>Years of Experience</label>
              <input type="number" name="experience" min="0" className="form-control" onChange={handleChange} required value={formData.experience} />
            </div>
          </div>

          <button type="submit" className="btn" style={{ width: '100%', marginTop: '1rem' }}>
            <Save size={18} /> Save Employee
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddEmployee;
