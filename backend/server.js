const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

// Import routes
const authRoutes = require('./routes/auth');
const serviceRoutes = require('./routes/services');
const orderRoutes = require('./routes/orders');
const userRoutes = require('./routes/users');
const categoryRoutes = require('./routes/categories');
const paymentRoutes = require('./routes/payment');
const adminRoutes = require('./routes/admin');

// Initialize express app
const app = express();

// Security middleware
app.use(helmet());

// CORS configuration - Allow multiple origins
const allowedOrigins = [
  'http://localhost:3000',      // Admin panel
  'http://localhost:19006',     // Expo web
  'http://192.168.1.5:3000',    // Admin panel on network
  'http://192.168.1.5:19006'    // Expo on network
];

app.use(cors({
  origin: function(origin, callback) {
    // Allow requests with no origin (like mobile apps or curl requests)
    if (!origin) return callback(null, true);

    if (allowedOrigins.indexOf(origin) === -1) {
      // If origin is not in the list, allow it anyway for development
      return callback(null, true);
    }
    return callback(null, true);
  },
  credentials: true
}));

// Body parser middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Logging middleware
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
app.use('/api/', limiter);

// Create uploads directory if it doesn't exist
const uploadsDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Serve static files (uploaded documents)
app.use('/uploads', express.static(uploadsDir));

// Health check route
app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Server is running',
    timestamp: new Date().toISOString()
  });
});

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/users', userRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/payment', paymentRoutes);
app.use('/api/admin', adminRoutes);

// Root route
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: 'Welcome to bussinessarch API',
    version: '1.0.0',
    endpoints: {
      auth: '/api/auth',
      services: '/api/services',
      categories: '/api/categories',
      orders: '/api/orders',
      users: '/api/users',
      payment: '/api/payment',
      admin: '/api/admin'
    }
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// Error handler middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);

  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || 'Server Error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
});

// Start server
const PORT = process.env.PORT || 5000;
const HOST = '0.0.0.0'; // Listen on all network interfaces

app.listen(PORT, HOST, () => {
  console.log(`
╔═══════════════════════════════════════════════════════════╗
║                                                           ║
║           🚀 bussinessarch API Server                     ║
║                                                           ║
║  Server running in ${process.env.NODE_ENV || 'development'} mode                        ║
║  Port: ${PORT}                                              ║
║  Local: http://localhost:${PORT}                           ║
║  Network: http://192.168.1.5:${PORT}                       ║
║                                                           ║
║  API Endpoints:                                           ║
║  - POST   /api/auth/register                              ║
║  - POST   /api/auth/login                                 ║
║  - GET    /api/auth/me                                    ║
║  - POST   /api/auth/logout                                ║
║  - GET    /api/services                                   ║
║  - GET    /api/services/grouped                           ║
║  - GET    /api/services/:id                               ║
║  - GET    /api/categories                                 ║
║  - GET    /api/orders                                     ║
║  - POST   /api/orders                                     ║
║  - GET    /api/orders/:id                                 ║
║  - PUT    /api/orders/:id                                 ║
║  - DELETE /api/orders/:id                                 ║
║  - GET    /api/users/profile                              ║
║  - PUT    /api/users/profile                              ║
║  - PUT    /api/users/password                             ║
║  - DELETE /api/users/account                              ║
║  - GET    /api/payment/key                                ║
║  - POST   /api/payment/create-order                       ║
║  - POST   /api/payment/verify                             ║
║  - GET    /api/payment/history                            ║
║                                                           ║
║  Health check: http://localhost:${PORT}/health             ║
║                                                           ║
╚═══════════════════════════════════════════════════════════╝
  `);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
  console.error('Unhandled Rejection:', err);
  // Close server & exit process
  process.exit(1);
});

module.exports = app;
