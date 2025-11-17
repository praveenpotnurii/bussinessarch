const admin = require('firebase-admin');
const serviceAccount = require('../serviceaccount.json');

// Initialize Firebase Admin with default database
admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();

// Function to delete all documents in a collection
async function deleteCollection(collectionName) {
  const collectionRef = db.collection(collectionName);
  const query = collectionRef.limit(500);

  return new Promise((resolve, reject) => {
    deleteQueryBatch(query, resolve, reject);
  });
}

async function deleteQueryBatch(query, resolve, reject) {
  query.get()
    .then((snapshot) => {
      if (snapshot.size === 0) {
        return 0;
      }

      const batch = db.batch();
      snapshot.docs.forEach((doc) => {
        batch.delete(doc.ref);
      });

      return batch.commit().then(() => {
        return snapshot.size;
      });
    })
    .then((numDeleted) => {
      if (numDeleted === 0) {
        resolve();
        return;
      }

      process.nextTick(() => {
        deleteQueryBatch(query, resolve, reject);
      });
    })
    .catch(reject);
}

// Function to delete all collections
async function deleteAllCollections() {
  try {
    console.log('Deleting collections from default database...\n');

    const collections = ['users', 'categories', 'services', 'orders'];

    for (const collectionName of collections) {
      console.log(`Deleting collection: ${collectionName}`);
      await deleteCollection(collectionName);
      console.log(`✓ Deleted collection: ${collectionName}`);
    }

    console.log('\n✅ All collections deleted successfully!');

  } catch (error) {
    console.error('Error deleting collections:', error);
  } finally {
    process.exit();
  }
}

// Run the deletion
deleteAllCollections();
