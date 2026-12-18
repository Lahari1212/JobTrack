import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { useAuth } from '../context/AuthContext';

const MainLayout = () => {
  const { user } = useAuth();

  return (
    <div className="app-layout">

      <Sidebar />

      <div className="main-content">

        <header className="topbar">

          <div className="topbar-title">
            Career Workspace
          </div>

          <div className="user-profile">

            <div className="user-avatar">
              {user?.name?.charAt(0).toUpperCase() || 'U'}
            </div>

            <div className="user-info">
              <strong>{user?.name}</strong>
              <small>{user?.email}</small>
            </div>

          </div>

        </header>

        <main className="page-content">
          <Outlet />
        </main>

      </div>

    </div>
  );
};

export default MainLayout;