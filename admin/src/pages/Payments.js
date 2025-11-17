import React, { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import { api } from '../config/api';
import './Payments.css';

function Payments({ setIsAuthenticated }) {
  const [payments, setPayments] = useState([]);
  const [filteredPayments, setFilteredPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  useEffect(() => {
    fetchPayments();
  }, []);

  useEffect(() => {
    filterPayments();
  }, [payments, searchQuery, statusFilter]);

  const fetchPayments = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      const data = await api.getAllPayments(token);

      if (data.success) {
        setPayments(data.data);
      }
      setLoading(false);
    } catch (error) {
      console.error('Fetch payments error:', error);
      setLoading(false);
    }
  };

  const filterPayments = () => {
    let filtered = [...payments];

    // Filter by status
    if (statusFilter !== 'all') {
      filtered = filtered.filter(payment => payment.status === statusFilter);
    }

    // Filter by search query
    if (searchQuery) {
      filtered = filtered.filter(payment =>
        payment.userEmail?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        payment.userName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        payment.razorpayPaymentId?.includes(searchQuery)
      );
    }

    setFilteredPayments(filtered);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
  };

  const getStatusBadge = (status) => {
    const statusMap = {
      success: 'badge-success',
      pending: 'badge-warning',
      failed: 'badge-danger',
    };
    return statusMap[status] || 'badge-info';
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
      <div className="payments-page">
        <h1>Payments History</h1>

        <div className="filter-bar">
          <input
            type="text"
            placeholder="Search by user, payment ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="all">All Status</option>
            <option value="success">Success</option>
            <option value="pending">Pending</option>
            <option value="failed">Failed</option>
          </select>
        </div>

        <div className="card">
          <table>
            <thead>
              <tr>
                <th>Payment ID</th>
                <th>Razorpay ID</th>
                <th>User</th>
                <th>Service</th>
                <th>Amount</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {filteredPayments.length > 0 ? (
                filteredPayments.map((payment) => (
                  <tr key={payment.id}>
                    <td>{payment.id.substring(0, 8)}...</td>
                    <td>
                      <small style={{ color: '#6B7280' }}>
                        {payment.razorpayPaymentId ? payment.razorpayPaymentId.substring(0, 20) + '...' : 'N/A'}
                      </small>
                    </td>
                    <td>
                      {payment.userName || 'N/A'}
                      <br />
                      <small style={{ color: '#6B7280' }}>{payment.userEmail || ''}</small>
                    </td>
                    <td>{payment.serviceName || 'N/A'}</td>
                    <td>₹{payment.amount?.toLocaleString()}</td>
                    <td>
                      <span className={`badge ${getStatusBadge(payment.status)}`}>
                        {payment.status}
                      </span>
                    </td>
                    <td>{formatDate(payment.createdAt)}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="7" style={{ textAlign: 'center', padding: '40px' }}>
                    No payments found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </Layout>
  );
}

export default Payments;
