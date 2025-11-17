const { admin, db } = require('../config/firebase');
const bcrypt = require('bcryptjs');

async function createAdminUser() {
  try {
    console.log('Creating admin user...');

    const adminEmail = 'admin@bussinessarch.com';
    const adminPassword = 'Admin@123'; // Change this to a secure password
    const adminUsername = 'Admin';

    // Check if admin already exists
    const existingAdmin = await db.collection('users')
      .where('email', '==', adminEmail)
      .get();

    if (!existingAdmin.empty) {
      console.log('Admin user already exists!');
      const existingAdminDoc = existingAdmin.docs[0];
      console.log('Admin ID:', existingAdminDoc.id);
      console.log('Admin Data:', existingAdminDoc.data());
      return;
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(adminPassword, 10);

    // Create admin user
    const adminData = {
      email: adminEmail,
      username: adminUsername,
      password: hashedPassword,
      userType: 'admin',
      phone: '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const docRef = await db.collection('users').add(adminData);

    console.log('✅ Admin user created successfully!');
    console.log('Admin ID:', docRef.id);
    console.log('Email:', adminEmail);
    console.log('Password:', adminPassword);
    console.log('\n⚠️  IMPORTANT: Please change the password after first login!');

  } catch (error) {
    console.error('Error creating admin user:', error);
  } finally {
    process.exit();
  }
}

createAdminUser();
