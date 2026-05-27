/**
 * Quick Firebase Connection Test
 * Run with: npx ts-node testFirebase.ts
 */

import { initializeApp } from 'firebase/app';
import { collection, getDocs, getFirestore } from 'firebase/firestore';

const firebaseConfig = {
  apiKey: 'AIzaSyDCfJpHiMWByrMGp6lghdDDEPmM-r7ldsQ',
  authDomain: 'hymnalapp-689a4.firebaseapp.com',
  projectId: 'hymnalapp-689a4',
  storageBucket: 'hymnalapp-689a4.firebasestorage.app',
  messagingSenderId: '644281894202',
  appId: '1:644281894202:web:bd06405dd5e0a9849d3c03',
};

console.log('🔍 Testing Firebase Connection...\n');
console.log('📋 Firebase Config:', firebaseConfig.projectId);

try {
  const app = initializeApp(firebaseConfig);
  console.log('✅ Firebase App Initialized\n');

  const db = getFirestore(app);
  console.log('✅ Firestore Database Connected\n');

  // Try to fetch hymns
  (async () => {
    try {
      console.log('📊 Fetching hymns from Firestore...');
      const hymnsRef = collection(db, 'hymns');
      const snapshot = await getDocs(hymnsRef);
      console.log(`✅ Successfully fetched ${snapshot.size} hymns`);
      console.log(`✅ Firestore is working correctly!\n`);
      console.log('🎉 You can now use the admin panel to add hymns.');
    } catch (error) {
      console.error('❌ Error fetching hymns:', error);
    }
  })();
} catch (error) {
  console.error('❌ Firebase Initialization Error:', error);
  console.error(
    '\n⚠️ Possible causes:\n' +
    '1. Invalid API Key\n' +
    '2. Firestore database not created\n' +
    '3. Security rules blocking access\n' +
    '4. No internet connection\n'
  );
}
