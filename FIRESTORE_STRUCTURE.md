# Firestore Database Structure

## Database: bussinessarch

Your Firebase Firestore database "bussinessarch" has been successfully initialized with the following collections:

### 1. **users** Collection
Stores user profile information

```javascript
{
  id: "user1",
  username: "potnuripraveen",
  email: "potnuripraveen284@gmail.com",
  phone: "9959301876",
  state: "ANDHRA PRADESH",
  userType: "User",
  userId: "01006236107LI",
  createdAt: Timestamp
}
```

### 2. **categories** Collection
Service categories for organizing services

```javascript
{
  id: "cat_1",
  name: "Registrations & Licenses",
  icon: "📄",
  order: 1,
  status: "active"
}
```

**Categories Created:**
- Registrations & Licenses
- Trademark & IPR
- Start Business
- Tax & Compliances

### 3. **services** Collection
All available services with details

```javascript
{
  id: "service_401",
  categoryId: "cat_4",
  categoryName: "Tax & Compliances",
  name: "GST Registration",
  shortName: "GST",
  icon: "💼",
  price: 799,
  description: "Get hassle-free GST registration...",
  benefits: [
    "Legal Recognition: Establishes your business...",
    "Input Tax Credit: Claim tax benefits..."
  ],
  documentsRequired: ["PAN Card", "Aadhaar Card", ...],
  status: "active",
  createdAt: Timestamp
}
```

**Total Services:** 12 services across 4 categories

### 4. **orders** Collection
User service applications/orders

```javascript
{
  id: "order_1",
  userId: "user1",
  serviceId: "service_401",
  serviceName: "GST Registration",
  status: "in_progress", // or "completed", "pending", "rejected"
  price: 799,
  orderDate: Timestamp,
  completedDate: Timestamp (optional),
  documents: [],
  notes: ""
}
```

## How to Query Data

### Get all services by category
```javascript
const servicesRef = db.collection('services');
const snapshot = await servicesRef
  .where('categoryId', '==', 'cat_1')
  .where('status', '==', 'active')
  .get();
```

### Get user orders
```javascript
const ordersRef = db.collection('orders');
const snapshot = await ordersRef
  .where('userId', '==', 'user1')
  .orderBy('orderDate', 'desc')
  .get();
```

### Get all categories
```javascript
const categoriesRef = db.collection('categories');
const snapshot = await categoriesRef
  .orderBy('order')
  .get();
```

## Firebase Console

View your data at:
https://console.firebase.google.com/project/bussinessarch/firestore/databases/bussinessarch

## Security Rules (To be added)

Remember to set up Firestore security rules in production:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Users can only read/write their own data
    match /users/{userId} {
      allow read: if request.auth != null;
      allow write: if request.auth.uid == userId;
    }

    // Anyone can read services and categories
    match /services/{serviceId} {
      allow read: if true;
      allow write: if false; // Admin only
    }

    match /categories/{categoryId} {
      allow read: if true;
      allow write: if false; // Admin only
    }

    // Users can only access their own orders
    match /orders/{orderId} {
      allow read: if request.auth != null &&
                     resource.data.userId == request.auth.uid;
      allow create: if request.auth != null;
      allow update: if request.auth != null &&
                       resource.data.userId == request.auth.uid;
    }
  }
}
```

## Next Steps

1. Install Firebase client SDK in your React Native app:
   ```bash
   npm install @react-native-firebase/app @react-native-firebase/firestore @react-native-firebase/auth
   ```

2. Replace mock data with real Firestore queries
3. Set up user authentication
4. Implement real-time listeners for data updates
