import { useState, useEffect } from 'react';
import { Search, Sparkles, User, Briefcase, Star, Trash2 } from 'lucide-react';
import api from '../api';

const Dashboard = () => {
  const [employees, setEmployees] = useState([]);
  const [searchDept, setSearchDept] = useState('');
  const [loading, setLoading] = useState(true);
  
  // AI State
  const [aiLoading, setAiLoading] = useState(false);
  const [aiRecommendation, setAiRecommendation] = useState('');
  const [selectedForAi, setSelectedForAi] = useState([]);

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async (dept = '') => {
    try {
      setLoading(true);
      const url = dept ? `/employees/search?department=${dept}` : '/employees';
      const { data } = await api.get(url);
      setEmployees(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    fetchEmployees(searchDept);
  };

  const handleDelete = async (id) => {
    if(window.confirm('Are you sure you want to delete this employee?')) {
      try {
        await api.delete(`/employees/${id}`);
        fetchEmployees(searchDept);
      } catch(err) {
        console.error(err);
      }
    }
  };

  const toggleAiSelection = (emp) => {
    const exists = selectedForAi.find(e => e._id === emp._id);
    if(exists) {
      setSelectedForAi(selectedForAi.filter(e => e._id !== emp._id));
    } else {
      setSelectedForAi([...selectedForAi, emp]);
    }
  };

  const getAiRecommendation = async () => {
    if(selectedForAi.length === 0) return alert('Select at least one employee');
    try {
      setAiLoading(true);
      const { data } = await api.post('/ai/recommend', { employees: selectedForAi });
      setAiRecommendation(data.recommendation);
    } catch (err) {
      console.error(err);
      alert('Failed to get AI recommendation');
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div style={{ marginTop: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>Employee Dashboard</h1>
        
        {/* Search & Filter */}
        <form onSubmit={handleSearch} style={{ display: 'flex', gap: '0.5rem' }}>
          <input 
            type="text" 
            placeholder="Search Department..." 
            className="form-control"
            value={searchDept}
            onChange={(e) => setSearchDept(e.target.value)}
            style={{ width: '250px' }}
          />
          <button type="submit" className="btn">
            <Search size={18} />
          </button>
          {searchDept && (
            <button type="button" className="btn btn-outline" onClick={() => { setSearchDept(''); fetchEmployees(''); }}>
              Clear
            </button>
          )}
        </form>
      </div>

      <div className="grid" style={{ gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
        {/* Employee List */}
        <div>
          <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <User size={20} /> Directory ({employees.length})
          </h3>
          
          {loading ? <p>Loading employees...</p> : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {employees.map(emp => (
                <div key={emp._id} className="glass-panel employee-card" style={{ padding: '1.5rem', cursor: 'pointer', border: selectedForAi.find(e => e._id === emp._id) ? '2px solid var(--accent)' : '' }} onClick={() => toggleAiSelection(emp)}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <h3 style={{ margin: 0 }}>{emp.name}</h3>
                    <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                      <span className="badge" style={{ display: 'flex', alignItems: 'center', gap: '0.2rem', background: emp.performanceScore >= 80 ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)', color: emp.performanceScore >= 80 ? '#10b981' : '#ef4444' }}>
                        <Star size={14} /> Score: {emp.performanceScore}
                      </span>
                      <button onClick={(e) => { e.stopPropagation(); handleDelete(emp._id); }} className="btn-danger" style={{ padding: '0.3rem', borderRadius: '4px', border: 'none', cursor: 'pointer' }}>
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                  <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.5rem', display: 'flex', gap: '1rem' }}>
                    <span><Briefcase size={14} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '4px' }}/> {emp.department}</span>
                    <span>Exp: {emp.experience} yrs</span>
                  </div>
                  <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    {emp.skills.map((s, i) => (
                      <span key={i} className="badge" style={{ background: 'rgba(255,255,255,0.1)', color: 'var(--text-main)' }}>{s}</span>
                    ))}
                  </div>
                </div>
              ))}
              {employees.length === 0 && <p style={{ color: 'var(--text-muted)' }}>No employees found.</p>}
            </div>
          )}
        </div>

        {/* AI Recommendations Panel */}
        <div>
          <div className="glass-panel" style={{ position: 'sticky', top: '100px', background: 'linear-gradient(145deg, rgba(30,41,59,0.9), rgba(15,23,42,0.9))' }}>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#a78bfa' }}>
              <Sparkles size={20} /> AI Analysis
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
              Select employees from the list to generate AI recommendations for promotions or training.
            </p>
            
            <div style={{ marginBottom: '1.5rem' }}>
              <strong>Selected ({selectedForAi.length}):</strong>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '0.5rem' }}>
                {selectedForAi.map(emp => (
                  <span key={emp._id} className="badge" style={{ background: 'var(--primary)', color: 'white' }}>{emp.name}</span>
                ))}
              </div>
            </div>

            <button 
              className="btn" 
              style={{ width: '100%', background: 'linear-gradient(45deg, #6366f1, #8b5cf6)' }}
              onClick={getAiRecommendation}
              disabled={aiLoading || selectedForAi.length === 0}
            >
              {aiLoading ? 'Analyzing...' : 'Generate AI Insights'}
            </button>

            {aiRecommendation && (
              <div style={{ marginTop: '2rem', padding: '1rem', background: 'rgba(0,0,0,0.3)', borderRadius: '8px', border: '1px solid var(--border-color)', maxHeight: '400px', overflowY: 'auto' }}>
                <pre style={{ whiteSpace: 'pre-wrap', fontFamily: 'inherit', fontSize: '0.9rem', lineHeight: '1.5' }}>
                  {aiRecommendation}
                </pre>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
