const admin = require('firebase-admin');
const serviceAccount = require('../serviceaccount.json');

// Initialize Firebase Admin with bussinessarch database
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  databaseURL: 'https://bussinessarch.firebaseio.com'
});

// Use the bussinessarch database
const db = admin.firestore();
db.settings({ databaseId: 'bussinessarch' });

// Sample user data
const users = [
  {
    id: 'user1',
    username: 'potnuripraveen',
    email: 'potnuripraveen284@gmail.com',
    phone: '9959301876',
    state: 'ANDHRA PRADESH',
    userType: 'User',
    userId: '01006236107LI',
    createdAt: admin.firestore.FieldValue.serverTimestamp()
  }
];

// Services data (from your existing servicesData.js)
const services = [
  // Registrations & Licenses
  {
    id: 'service_101',
    categoryId: 'cat_1',
    categoryName: 'Registrations & Licenses',
    name: 'Food Safety and Standard Registration',
    shortName: 'Food Safety and Standard...',
    icon: '📄',
    price: 999,
    description: 'Get hassle-free food safety registration with our expert assistance.',
    benefits: [],
    documentsRequired: ['PAN Card', 'Aadhaar Card', 'Business Address Proof', 'Bank Account Details'],
    status: 'active',
    createdAt: admin.firestore.FieldValue.serverTimestamp()
  },
  {
    id: 'service_102',
    categoryId: 'cat_1',
    categoryName: 'Registrations & Licenses',
    name: 'FSSAI License Renewal',
    shortName: 'FSSAI License Renewal',
    icon: '🔄',
    price: 799,
    description: 'Renew your FSSAI license quickly and easily.',
    benefits: [],
    documentsRequired: ['Existing FSSAI License', 'PAN Card', 'Updated Business Details'],
    status: 'active',
    createdAt: admin.firestore.FieldValue.serverTimestamp()
  },
  {
    id: 'service_103',
    categoryId: 'cat_1',
    categoryName: 'Registrations & Licenses',
    name: 'Import Export Code Registration',
    shortName: 'Import Export Code Registr...',
    icon: '🌐',
    price: 1499,
    description: 'Get your IEC code for international trade.',
    benefits: [],
    documentsRequired: ['PAN Card', 'Aadhaar Card', 'Bank Certificate', 'Business Proof'],
    status: 'active',
    createdAt: admin.firestore.FieldValue.serverTimestamp()
  },

  // Trademark & IPR
  {
    id: 'service_201',
    categoryId: 'cat_2',
    categoryName: 'Trademark & IPR',
    name: 'Trademark Registration',
    shortName: 'Trademark Registration',
    icon: 'TM',
    price: 4999,
    description: 'Protect your brand with trademark registration.',
    benefits: [],
    documentsRequired: ['Logo/Brand Design', 'Business Details', 'Applicant Identity Proof'],
    status: 'active',
    createdAt: admin.firestore.FieldValue.serverTimestamp()
  },
  {
    id: 'service_202',
    categoryId: 'cat_2',
    categoryName: 'Trademark & IPR',
    name: 'Trademark Objection',
    shortName: 'Trademark Objection',
    icon: '✋',
    price: 2999,
    description: 'Handle trademark objections efficiently.',
    benefits: [],
    documentsRequired: ['Objection Notice', 'Trademark Application Details', 'Supporting Documents'],
    status: 'active',
    createdAt: admin.firestore.FieldValue.serverTimestamp()
  },
  {
    id: 'service_203',
    categoryId: 'cat_2',
    categoryName: 'Trademark & IPR',
    name: 'Trademark Registration Fast Track',
    shortName: 'Trademark Registration ...',
    icon: '⚡',
    price: 5999,
    description: 'Fast-track your trademark registration.',
    benefits: [],
    documentsRequired: ['Logo/Brand Design', 'Business Details', 'Applicant Identity Proof'],
    status: 'active',
    createdAt: admin.firestore.FieldValue.serverTimestamp()
  },

  // Start Business
  {
    id: 'service_301',
    categoryId: 'cat_3',
    categoryName: 'Start Business',
    name: 'Company Registration',
    shortName: 'Company Registration',
    icon: '🤝',
    price: 6999,
    description: 'Register your company with complete documentation.',
    benefits: [],
    documentsRequired: ['PAN Card', 'Aadhaar Card', 'Address Proof', 'Passport Size Photo', 'Business Details'],
    status: 'active',
    createdAt: admin.firestore.FieldValue.serverTimestamp()
  },
  {
    id: 'service_302',
    categoryId: 'cat_3',
    categoryName: 'Start Business',
    name: 'Compliance',
    shortName: 'Compliance',
    icon: '📋',
    price: 4999,
    description: 'Stay compliant with all regulations.',
    benefits: [],
    documentsRequired: ['Company Registration Certificate', 'Financial Documents', 'Previous Compliance Records'],
    status: 'active',
    createdAt: admin.firestore.FieldValue.serverTimestamp()
  },
  {
    id: 'service_303',
    categoryId: 'cat_3',
    categoryName: 'Start Business',
    name: 'Business Registration',
    shortName: 'Business Registration',
    icon: '📱',
    price: 3999,
    description: 'Quick business registration services.',
    benefits: [],
    documentsRequired: ['PAN Card', 'Aadhaar Card', 'Business Plan', 'Address Proof'],
    status: 'active',
    createdAt: admin.firestore.FieldValue.serverTimestamp()
  },

  // Tax & Compliances
  {
    id: 'service_401',
    categoryId: 'cat_4',
    categoryName: 'Tax & Compliances',
    name: 'GST Registration',
    shortName: 'GST',
    icon: '💼',
    price: 799,
    description: 'Get hassle-free GST registration with our expert assistance. We ensure a smooth process, accurate documentation, and quick approval. Stay compliant with tax laws and grow your business with ease. Contact us today for seamless GST registration and advisory services!',
    benefits: [
      'Legal Recognition: Establishes your business as a registered entity.',
      'Input Tax Credit: Claim tax benefits on purchases.',
      'Easier Compliance: Simplified tax filing process.',
      'Enhanced Credibility: Builds trust with clients suppliers and customers.',
      'Business Expansion: Eligible for interstate trade and government tenders.'
    ],
    documentsRequired: ['PAN Card', 'Aadhaar Card', 'Business Address Proof', 'Bank Account Details'],
    status: 'active',
    createdAt: admin.firestore.FieldValue.serverTimestamp()
  },
  {
    id: 'service_402',
    categoryId: 'cat_4',
    categoryName: 'Tax & Compliances',
    name: 'Annual Compliance',
    shortName: 'Annual Compliance',
    icon: '📝',
    price: 9999,
    description: 'Complete annual compliance services.',
    benefits: [],
    documentsRequired: ['Financial Statements', 'Tax Returns', 'Company Documents'],
    status: 'active',
    createdAt: admin.firestore.FieldValue.serverTimestamp()
  },
  {
    id: 'service_403',
    categoryId: 'cat_4',
    categoryName: 'Tax & Compliances',
    name: 'Payroll Compliance',
    shortName: 'Payroll Compliance',
    icon: '📄',
    price: 5999,
    description: 'Manage payroll compliance efficiently.',
    benefits: [],
    documentsRequired: ['Employee Details', 'Salary Structures', 'Tax Deduction Records'],
    status: 'active',
    createdAt: admin.firestore.FieldValue.serverTimestamp()
  }
];

// Categories
const categories = [
  {
    id: 'cat_1',
    name: 'Registrations & Licenses',
    icon: '📄',
    order: 1,
    status: 'active'
  },
  {
    id: 'cat_2',
    name: 'Trademark & IPR',
    icon: 'TM',
    order: 2,
    status: 'active'
  },
  {
    id: 'cat_3',
    name: 'Start Business',
    icon: '🤝',
    order: 3,
    status: 'active'
  },
  {
    id: 'cat_4',
    name: 'Tax & Compliances',
    icon: '💼',
    order: 4,
    status: 'active'
  }
];

// Sample orders
const orders = [
  {
    id: 'order_1',
    userId: 'user1',
    serviceId: 'service_401',
    serviceName: 'GST Registration',
    status: 'in_progress',
    price: 799,
    orderDate: admin.firestore.FieldValue.serverTimestamp(),
    documents: [],
    notes: ''
  },
  {
    id: 'order_2',
    userId: 'user1',
    serviceId: 'service_201',
    serviceName: 'Trademark Registration',
    status: 'completed',
    price: 4999,
    orderDate: new Date('2025-10-10'),
    completedDate: new Date('2025-10-15'),
    documents: [],
    notes: 'Completed successfully'
  }
];

// Function to initialize collections
async function initializeFirestore() {
  try {
    console.log('Starting Firestore initialization...\n');

    // Create Users Collection
    console.log('Creating users collection...');
    for (const user of users) {
      await db.collection('users').doc(user.id).set(user);
      console.log(`✓ Added user: ${user.username}`);
    }

    // Create Categories Collection
    console.log('\nCreating categories collection...');
    for (const category of categories) {
      await db.collection('categories').doc(category.id).set(category);
      console.log(`✓ Added category: ${category.name}`);
    }

    // Create Services Collection
    console.log('\nCreating services collection...');
    for (const service of services) {
      await db.collection('services').doc(service.id).set(service);
      console.log(`✓ Added service: ${service.name}`);
    }

    // Create Orders Collection
    console.log('\nCreating orders collection...');
    for (const order of orders) {
      await db.collection('orders').doc(order.id).set(order);
      console.log(`✓ Added order: ${order.id} - ${order.serviceName}`);
    }

    console.log('\n✅ Firestore initialization completed successfully!');
    console.log('\nCreated Collections:');
    console.log('  - users (1 document)');
    console.log('  - categories (4 documents)');
    console.log('  - services (12 documents)');
    console.log('  - orders (2 documents)');

  } catch (error) {
    console.error('Error initializing Firestore:', error);
  } finally {
    process.exit();
  }
}

// Run the initialization
initializeFirestore();
