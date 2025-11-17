const admin = require('firebase-admin');
const path = require('path');
require('dotenv').config();

// Initialize Firebase Admin SDK
// __dirname is backend/config, so we need to go up two levels
const serviceAccountPath = path.resolve(__dirname, '..', process.env.FIREBASE_SERVICE_ACCOUNT_PATH);
const serviceAccount = require(serviceAccountPath);

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  databaseURL: 'https://bussinessarch.firebaseio.com'
});

// Get Firestore instance with specific database
const db = admin.firestore();
db.settings({ databaseId: process.env.FIREBASE_DATABASE_ID || 'bussinessarch' });

module.exports = { admin, db };
