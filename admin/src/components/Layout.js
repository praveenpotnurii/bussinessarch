import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import './Layout.css';

function Layout({ children, setIsAuthenticated }) {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUser');
    setIsAuthenticated(false);
    navigate('/login');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <div className="layout">
      <nav className="sidebar">
        <div className="sidebar-header">
          <h2>Bussinessarch</h2>
          <p>Admin Panel</p>
        </div>
        <ul className="sidebar-menu">
          <li className={isActive('/dashboard') ? 'active' : ''}>
            <Link to="/dashboard">📊 Dashboard</Link>
          </li>
          <li className={isActive('/orders') ? 'active' : ''}>
            <Link to="/orders">📦 Orders</Link>
          </li>
          <li className={isActive('/users') ? 'active' : ''}>
            <Link to="/users">👥 Users</Link>
          </li>
          <li className={isActive('/payments') ? 'active' : ''}>
            <Link to="/payments">💳 Payments</Link>
          </li>
          <li className={isActive('/services') ? 'active' : ''}>
            <Link to="/services">⚙️ Services</Link>
          </li>
        </ul>
        <div className="sidebar-footer">
          <button onClick={handleLogout} className="logout-btn">
            🚪 Logout
          </button>
        </div>
      </nav>
      <main className="main-content">
        {children}
      </main>
    </div>
  );
}

export default Layout;
