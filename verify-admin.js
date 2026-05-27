#!/usr/bin/env node

/**
 * Admin Panel Verification Script
 * Checks if Firebase is properly configured for admin functionality
 */

const fs = require('fs');
const path = require('path');

console.log('\n🔍 HymnalApp Admin Panel Verification\n');
console.log('='.repeat(50));

// Check 1: .env file exists
console.log('\n1️⃣  Checking .env file...');
const envPath = path.join(__dirname, '.env');
if (fs.existsSync(envPath)) {
  console.log('   ✅ .env file exists');
  const envContent = fs.readFileSync(envPath, 'utf8');
  const hasApiKey = envContent.includes('EXPO_PUBLIC_FIREBASE_API_KEY');
  const hasProjectId = envContent.includes('EXPO_PUBLIC_FIREBASE_PROJECT_ID');
  if (hasApiKey && hasProjectId) {
    console.log('   ✅ Firebase credentials present');
  } else {
    console.log('   ⚠️  Missing Firebase credentials');
  }
} else {
  console.log('   ❌ .env file NOT found');
  console.log('   Create .env with Firebase credentials');
}

// Check 2: Admin screen exists
console.log('\n2️⃣  Checking admin screen...');
const adminPath = path.join(__dirname, 'app', 'admin.tsx');
if (fs.existsSync(adminPath)) {
  console.log('   ✅ app/admin.tsx exists');
  const adminContent = fs.readFileSync(adminPath, 'utf8');
  if (adminContent.includes('HymnalAdmin123')) {
    console.log('   ✅ Admin password configured');
  }
  if (adminContent.includes('addDoc') && adminContent.includes('updateDoc') && adminContent.includes('deleteDoc')) {
    console.log('   ✅ CRUD operations implemented');
  }
} else {
  console.log('   ❌ app/admin.tsx NOT found');
}

// Check 3: Settings screen has admin button
console.log('\n3️⃣  Checking settings screen...');
const settingsPath = path.join(__dirname, 'app', '(tabs)', 'settings.tsx');
if (fs.existsSync(settingsPath)) {
  console.log('   ✅ Settings screen exists');
  const settingsContent = fs.readFileSync(settingsPath, 'utf8');
  if (settingsContent.includes('/admin') || settingsContent.includes('admin')) {
    console.log('   ✅ Admin panel navigation configured');
  }
} else {
  console.log('   ⚠️  Settings screen not found at expected path');
}

// Check 4: Firebase config
console.log('\n4️⃣  Checking Firebase config...');
const firebasePath = path.join(__dirname, 'config', 'firebase.ts');
if (fs.existsSync(firebasePath)) {
  console.log('   ✅ config/firebase.ts exists');
  const firebaseContent = fs.readFileSync(firebasePath, 'utf8');
  if (firebaseContent.includes('initializeApp')) {
    console.log('   ✅ Firebase initialized');
  }
} else {
  console.log('   ⚠️  Firebase config not found');
}

// Check 5: Firestore references in admin
console.log('\n5️⃣  Checking Firestore integration...');
if (fs.existsSync(adminPath)) {
  const adminContent = fs.readFileSync(adminPath, 'utf8');
  if (adminContent.includes("collection(db, 'hymns')")) {
    console.log('   ✅ Hymns collection referenced');
  }
  if (adminContent.includes("where('addedByAdmin'")) {
    console.log('   ✅ Admin hymns filtering configured');
  }
}

console.log('\n' + '='.repeat(50));
console.log('\n📋 Next Steps:\n');
console.log('1. Verify Firebase security rules allow writes:');
console.log('   → Go to Firebase Console → Firestore → Rules');
console.log('   → Set to test mode for development\n');
console.log('2. Start the development server:');
console.log('   → npm start\n');
console.log('3. Access admin panel:');
console.log('   → Settings → Admin → Access Admin Panel');
console.log('   → Password: HymnalAdmin123\n');
console.log('4. Test admin functionality:');
console.log('   → Add a test hymn');
console.log('   → Check it appears in Home tab immediately');
console.log('   → Edit and delete to verify all CRUD operations\n');
console.log('='.repeat(50) + '\n');
