import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  BriefcaseBusiness,
  LayoutDashboard,
  ClipboardList,
  PlusCircle,
  LogOut,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState('');

  const handleLogout = async () => {
    setError('');

    try {
      await logout();
      navigate('/login', { replace: true });
    } catch {
      setError('Unable to log out. Please try again.');
    }
  };

  return (
    <aside className="sidebar">

      <div className="sidebar-logo">
        <BriefcaseBusiness size={28} />
        <span>JobTrack</span>
      </div>

      <p className="sidebar-label">WORKSPACE</p>

      <nav className="sidebar-nav">

        <NavLink to="/dashboard" className="nav-item">
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </NavLink>

        <NavLink to="/jobs" end className="nav-item">
          <ClipboardList size={20} />
          <span>My Applications</span>
        </NavLink>

        <NavLink to="/jobs/add" className="nav-item">
          <PlusCircle size={20} />
          <span>Add Application</span>
        </NavLink>

      </nav>

      <div className="sidebar-bottom">
        {error && <p role="alert">{error}</p>}

        <button
          className="logout-btn"
          onClick={handleLogout}
        >
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>

    </aside>
  );
};

export default Sidebar;