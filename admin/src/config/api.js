export const API_BASE_URL = 'http://localhost:5000';
export const API_URL = `${API_BASE_URL}/api`;

export const api = {
  // Auth
  login: (credentials) =>
    fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    }).then((res) => res.json()),

  // Admin Orders
  getAllOrders: (token) =>
    fetch(`${API_URL}/admin/orders`, {
      headers: { Authorization: `Bearer ${token}` },
    }).then((res) => res.json()),

  updateOrderStatus: (token, orderId, status, notes) =>
    fetch(`${API_URL}/admin/orders/${orderId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status, notes }),
    }).then((res) => res.json()),

  // Admin Users
  getAllUsers: (token) =>
    fetch(`${API_URL}/admin/users`, {
      headers: { Authorization: `Bearer ${token}` },
    }).then((res) => res.json()),

  // Admin Payments
  getAllPayments: (token) =>
    fetch(`${API_URL}/admin/payments`, {
      headers: { Authorization: `Bearer ${token}` },
    }).then((res) => res.json()),

  // Admin Services
  getAllServices: (token) =>
    fetch(`${API_URL}/services`, {
      headers: { Authorization: `Bearer ${token}` },
    }).then((res) => res.json()),

  createService: (token, serviceData) =>
    fetch(`${API_URL}/admin/services`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(serviceData),
    }).then((res) => res.json()),

  updateService: (token, serviceId, serviceData) =>
    fetch(`${API_URL}/admin/services/${serviceId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(serviceData),
    }).then((res) => res.json()),

  deleteService: (token, serviceId) =>
    fetch(`${API_URL}/admin/services/${serviceId}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${token}` },
    }).then((res) => res.json()),

  // Dashboard Stats
  getDashboardStats: (token) =>
    fetch(`${API_URL}/admin/stats`, {
      headers: { Authorization: `Bearer ${token}` },
    }).then((res) => res.json()),
};
