# bussinessarch Backend API

Complete REST API backend for the bussinessarch mobile application built with Node.js, Express.js, and Firebase Firestore.

## 🚀 Features

- **Authentication**: JWT-based user registration and login
- **User Management**: Profile management, password change, account deletion
- **Services**: Browse services by category
- **Orders**: Create, view, update, and delete service orders
- **File Uploads**: Document upload support for service applications
- **Security**: Helmet, CORS, rate limiting, input validation
- **Database**: Firebase Firestore with admin SDK

## 📋 Prerequisites

- Node.js (v14 or higher)
- Firebase project with Firestore enabled
- Service account JSON file

## 🛠️ Installation

1. Navigate to backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
```bash
cp .env.example .env
```

Edit `.env` file with your configurations.

4. Start the server:
```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

## 🌐 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)
- `POST /api/auth/logout` - Logout user (Protected)

### Services
- `GET /api/services` - Get all services (with optional filters)
- `GET /api/services/grouped` - Get services grouped by category
- `GET /api/services/:id` - Get single service

### Categories
- `GET /api/categories` - Get all categories

### Orders (All Protected)
- `POST /api/orders` - Create new order
- `GET /api/orders` - Get user's orders
- `GET /api/orders/:id` - Get single order
- `PUT /api/orders/:id` - Update order
- `DELETE /api/orders/:id` - Delete order

### Users (All Protected)
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update profile
- `PUT /api/users/password` - Change password
- `DELETE /api/users/account` - Delete account

## 📝 Request/Response Examples

### Register User
```bash
POST /api/auth/register
Content-Type: application/json

{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "password123",
  "phone": "9876543210",
  "state": "Maharashtra"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "id": "user_id",
    "username": "john_doe",
    "email": "john@example.com",
    "phone": "9876543210",
    "state": "Maharashtra",
    "userType": "User",
    "token": "jwt_token_here"
  }
}
```

### Login
```bash
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

### Get Services
```bash
GET /api/services?categoryId=cat_1&status=active
```

### Create Order (Protected)
```bash
POST /api/orders
Authorization: Bearer <your_jwt_token>
Content-Type: application/json

{
  "serviceId": "service_401",
  "notes": "Need GST registration urgently"
}
```

## 🔒 Authentication

Protected routes require a JWT token in the Authorization header:

```
Authorization: Bearer <your_jwt_token>
```

Get the token from the login or register response and include it in subsequent requests.

## 📂 Project Structure

```
backend/
├── config/
│   └── firebase.js          # Firebase configuration
├── controllers/
│   ├── authController.js    # Authentication logic
│   ├── serviceController.js # Services logic
│   ├── orderController.js   # Orders logic
│   └── userController.js    # User management logic
├── middleware/
│   ├── auth.js              # JWT authentication
│   └── upload.js            # File upload handling
├── routes/
│   ├── auth.js              # Auth routes
│   ├── services.js          # Service routes
│   ├── orders.js            # Order routes
│   ├── users.js             # User routes
│   └── categories.js        # Category routes
├── utils/
│   └── validation.js        # Input validation schemas
├── uploads/                 # Uploaded files directory
├── .env                     # Environment variables
├── .env.example             # Environment variables template
├── server.js                # Main server file
├── package.json             # Dependencies
└── README.md                # Documentation
```

## 🧪 Testing with Postman/Thunder Client

Import this collection or create requests manually:

1. **Register** → Save token from response
2. **Login** → Get new token
3. **Get Services** → No auth needed
4. **Create Order** → Use token in headers
5. **Get My Orders** → Use token in headers

## 🔧 Environment Variables

```env
PORT=5000
NODE_ENV=development
JWT_SECRET=your_secret_key
JWT_EXPIRE=7d
FIREBASE_SERVICE_ACCOUNT_PATH=../serviceaccount.json
FIREBASE_DATABASE_ID=bussinessarch
CLIENT_URL=http://localhost:19006
```

## 🛡️ Security Features

- Helmet.js for security headers
- CORS configuration
- Rate limiting (100 requests per 15 minutes)
- JWT authentication
- Password hashing with bcrypt
- Input validation with Joi
- File upload restrictions

## 📊 Database Schema

See `/FIRESTORE_STRUCTURE.md` in the parent directory for detailed database schema.

## 🐛 Error Handling

All endpoints return consistent error responses:

```json
{
  "success": false,
  "message": "Error message here",
  "errors": ["Validation error 1", "Validation error 2"]
}
```

## 🚀 Deployment

### Deploy to Heroku
```bash
heroku create bussinessarch-api
heroku config:set JWT_SECRET=your_secret
git push heroku main
```

### Deploy to Railway
```bash
railway init
railway up
```

### Deploy to Render
1. Connect GitHub repository
2. Set environment variables
3. Deploy

## 📝 Notes

- Make sure Firebase Firestore is enabled
- Upload directory is created automatically
- Use HTTPS in production
- Keep service account file secure
- Change JWT_SECRET in production

## 👨‍💻 Development

```bash
# Install dependencies
npm install

# Run in development mode
npm run dev

# Run in production mode
npm start
```

## 📞 API Health Check

```bash
GET /health
```

Returns server status and timestamp.

## 🤝 Contributing

This is a private project for bussinessarch mobile application.

## 📄 License

ISC
