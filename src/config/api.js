// API Configuration
// Change this IP address to your computer's local network IP
// You can find it by running: ifconfig (macOS/Linux) or ipconfig (Windows)

// For Expo Go on physical device, use your computer's network IP
export const API_BASE_URL = 'http://192.168.1.5:5000';
export const API_URL = `${API_BASE_URL}/api`;

// API Endpoints
export const ENDPOINTS = {
  // Auth
  LOGIN: '/auth/login',
  REGISTER: '/auth/register',
  GOOGLE_SIGNIN: '/auth/google',
  LOGOUT: '/auth/logout',
  ME: '/auth/me',

  // Services
  SERVICES: '/services',
  SERVICES_GROUPED: '/services/grouped',
  SERVICE_BY_ID: (id) => `/services/${id}`,

  // Categories
  CATEGORIES: '/categories',

  // Orders
  ORDERS: '/orders',
  ORDER_BY_ID: (id) => `/orders/${id}`,

  // User
  USER_PROFILE: '/users/profile',
  USER_PASSWORD: '/users/password',
  USER_ACCOUNT: '/users/account',

  // Payment
  PAYMENT_KEY: '/payment/key',
  PAYMENT_CREATE_ORDER: '/payment/create-order',
  PAYMENT_VERIFY: '/payment/verify',
  PAYMENT_HISTORY: '/payment/history',
  PAYMENT_BY_ID: (id) => `/payment/${id}`,
};

export default {
  API_BASE_URL,
  API_URL,
  ENDPOINTS,
};
