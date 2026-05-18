import { Link, useNavigate } from 'react-router-dom';
import { Activity, LogOut, PlusCircle, LayoutDashboard } from 'lucide-react';

const Navbar = ({ user, setUser }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('userInfo');
    setUser(null);
    navigate('/login');
  };

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        <Activity color="#6366f1" size={28} />
        <span>Perf</span>Analytics
      </Link>
      
      <div className="nav-links">
        {user ? (
          <>
            <Link to="/dashboard" className="btn-outline" style={{ border: 'none', gap: '0.25rem' }}>
              <LayoutDashboard size={18} /> Dashboard
            </Link>
            <Link to="/add-employee" className="btn-outline" style={{ border: 'none', gap: '0.25rem' }}>
              <PlusCircle size={18} /> Add Employee
            </Link>
            <span style={{ color: 'var(--text-muted)', marginLeft: '1rem' }}>Hi, {user.name}</span>
            <button onClick={handleLogout} className="btn btn-danger" style={{ padding: '0.5rem 1rem' }}>
              <LogOut size={16} />
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="btn-outline" style={{ padding: '0.5rem 1rem', borderRadius: '8px' }}>Login</Link>
            <Link to="/signup" className="btn" style={{ padding: '0.5rem 1rem' }}>Sign Up</Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
