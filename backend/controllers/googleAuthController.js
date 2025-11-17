const jwt = require('jsonwebtoken');
const { db, admin } = require('../config/firebase');

// Generate JWT Token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE
  });
};

// @desc    Google Sign-In
// @route   POST /api/auth/google
// @access  Public
exports.googleSignIn = async (req, res) => {
  try {
    const { idToken } = req.body;

    if (!idToken) {
      return res.status(400).json({
        success: false,
        message: 'Google ID token is required'
      });
    }

    // Verify Google ID token with Firebase Admin
    let decodedToken;
    try {
      decodedToken = await admin.auth().verifyIdToken(idToken);
    } catch (error) {
      console.error('Token verification error:', error);
      return res.status(401).json({
        success: false,
        message: 'Invalid Google token'
      });
    }

    const { email, name, picture, uid } = decodedToken;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: 'Email not found in Google account'
      });
    }

    // Check if user already exists in Firestore
    const usersRef = db.collection('users');
    const existingUser = await usersRef.where('email', '==', email).get();

    let userId;
    let userData;

    if (!existingUser.empty) {
      // User exists - login
      const userDoc = existingUser.docs[0];
      userId = userDoc.id;
      userData = userDoc.data();

      // Update last login and profile photo if changed
      await usersRef.doc(userId).update({
        lastLogin: admin.firestore.FieldValue.serverTimestamp(),
        photoURL: picture || userData.photoURL,
        googleUid: uid
      });

    } else {
      // New user - register
      const newUser = {
        username: name || email.split('@')[0],
        email,
        phone: '',
        state: '',
        userType: 'User',
        userId: 'USER' + Date.now(),
        photoURL: picture || '',
        googleUid: uid,
        authProvider: 'google',
        createdAt: admin.firestore.FieldValue.serverTimestamp(),
        lastLogin: admin.firestore.FieldValue.serverTimestamp()
      };

      const userRef = await usersRef.add(newUser);
      userId = userRef.id;
      userData = newUser;
    }

    // Generate JWT token for our backend
    const token = generateToken(userId);

    res.status(200).json({
      success: true,
      message: existingUser.empty ? 'User registered successfully' : 'Login successful',
      data: {
        id: userId,
        username: userData.username,
        email: userData.email,
        phone: userData.phone || '',
        state: userData.state || '',
        userType: userData.userType,
        userId: userData.userId,
        photoURL: userData.photoURL || '',
        token
      }
    });

  } catch (error) {
    console.error('Google sign-in error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error during Google sign-in'
    });
  }
};
