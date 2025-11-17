import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import { api } from '../config/api';
import './Dashboard.css';

function Dashboard({ setIsAuthenticated }) {
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalUsers: 0,
    totalRevenue: 0,
    pendingOrders: 0,
    inProgressOrders: 0,
    completedOrders: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      const data = await api.getDashboardStats(token);

      if (data.success) {
        setStats(data.data);
      }
      setLoading(false);
    } catch (error) {
      console.error('Fetch stats error:', error);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Layout setIsAuthenticated={setIsAuthenticated}>
        <div>Loading...</div>
      </Layout>
    );
  }

  return (
    <Layout setIsAuthenticated={setIsAuthenticated}>
      <div className="dashboard">
        <h1>Dashboard</h1>

        <div className="stats-grid">
          <div className="stat-card">
            <h3>Total Orders</h3>
            <p>{stats.totalOrders}</p>
          </div>
          <div className="stat-card">
            <h3>Total Users</h3>
            <p>{stats.totalUsers}</p>
          </div>
          <div className="stat-card">
            <h3>Total Revenue</h3>
            <p>₹{stats.totalRevenue?.toLocaleString() || 0}</p>
          </div>
          <div className="stat-card">
            <h3>Pending Orders</h3>
            <p>{stats.pendingOrders}</p>
          </div>
          <div className="stat-card">
            <h3>In Progress</h3>
            <p>{stats.inProgressOrders}</p>
          </div>
          <div className="stat-card">
            <h3>Completed</h3>
            <p>{stats.completedOrders}</p>
          </div>
        </div>

        <div className="card">
          <h2>Quick Actions</h2>
          <div className="quick-actions">
            <a href="/orders" className="action-btn">
              📦 Manage Orders
            </a>
            <a href="/users" className="action-btn">
              👥 View Users
            </a>
            <a href="/payments" className="action-btn">
              💳 View Payments
            </a>
            <a href="/services" className="action-btn">
              ⚙️ Manage Services
            </a>
          </div>
        </div>
      </div>
    </Layout>
  );
}

export default Dashboard;
