import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// Firebase configuration - using hardcoded credentials for Expo compatibility
const firebaseConfig = {
  apiKey: 'AIzaSyDCfJpHiMWByrMGp6lghdDDEPmM-r7ldsQ',
  authDomain: 'hymnalapp-689a4.firebaseapp.com',
  projectId: 'hymnalapp-689a4',
  storageBucket: 'hymnalapp-689a4.firebasestorage.app',
  messagingSenderId: '644281894202',
  appId: '1:644281894202:web:bd06405dd5e0a9849d3c03',
  measurementId: 'G-HLERT8NLJ6'
};

console.log('🔥 Initializing Firebase with project:', firebaseConfig.projectId);

// Initialize Firebase
const app = initializeApp(firebaseConfig);
console.log('✅ Firebase app initialized successfully');

// Initialize Firestore
export const db = getFirestore(app);
console.log('✅ Firestore database connected');

export default app;

// Uncomment to use Firestore emulator for development
// if (__DEV__) {
//   connectFirestoreEmulator(db, 'localhost', 8080);
// }
