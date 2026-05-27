# Firebase Setup Troubleshooting Guide

## ⚠️ Why Can't You Save Hymns?

Based on the Firebase project `hymnalapp-689a4`, here are the **most common reasons**:

### 1. **Firestore Security Rules Blocking Writes** ❌ (Most Likely)

Your Firebase project likely has **restrictive security rules** that only allow authenticated users or specific conditions.

**Solution**:
1. Go to [Firebase Console](https://console.firebase.google.com)
2. Select project: `hymnalapp-689a4`
3. Go to **Firestore Database** → **Rules** tab
4. Replace the current rules with **test mode rules**:

```firestore
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow all reads and writes for testing
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```

5. Click **Publish**
6. Try adding a hymn in the admin panel again

---

### 2. **Firestore Database Not Created**

If the database doesn't exist, the save will fail silently.

**Solution**:
1. Go to [Firebase Console](https://console.firebase.google.com)
2. Select `hymnalapp-689a4`
3. Click **Create Database** in Firestore
4. Select **Start in test mode**
5. Choose region (us-central1 recommended)
6. Click **Create**

---

### 3. **Incorrect Firebase Credentials**

The credentials might not match the actual project.

**Solution**:
1. Go to [Firebase Console](https://console.firebase.google.com)
2. Project Settings → **Project Settings**
3. Scroll to "Your apps" section
4. Find the Web app, click the config icon
5. Copy all credentials and verify they match [.env](.env):

```
EXPO_PUBLIC_FIREBASE_API_KEY=AIzaSyDCfJpHiMWByrMGp6lghdDDEPmM-r7ldsQ
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=hymnalapp-689a4.firebaseapp.com
EXPO_PUBLIC_FIREBASE_PROJECT_ID=hymnalapp-689a4
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=hymnalapp-689a4.firebasestorage.app
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=644281894202
EXPO_PUBLIC_FIREBASE_APP_ID=1:644281894202:web:bd06405dd5e0a9849d3c03
```

---

## ✅ Quick Verification Steps

### Step 1: Check Firestore Rules
```
Go to: Firebase Console → hymnalapp-689a4 → Firestore → Rules
Make sure rules are set to "Test Mode" (allows all reads/writes)
```

### Step 2: Restart Dev Server
```powershell
# Stop the current server (Ctrl+C)
npm start -c
```

### Step 3: Check Console Logs
When you try to add a hymn:
- Open browser console (F12 → Console tab)
- Look for messages like:
  - ✅ `Firebase initialized: hymnalapp-689a4`
  - 📝 `Adding hymn #1: ...`
  - 💾 `Saving to Firestore: ...`
  - ✅ `Hymn saved successfully!`

If you see ❌ errors, report them.

---

## 🔍 Test Firebase Connection

Run this command to test your Firebase setup:

```powershell
npx ts-node testFirebase.ts
```

Expected output:
```
✅ Firebase App Initialized
✅ Firestore Database Connected
✅ Successfully fetched X hymns
✅ Firestore is working correctly!
```

If you get errors, the Firestore rules or credentials are wrong.

---

## 🚀 Correct Firestore Rules for Production

After testing, use these security rules:

```firestore
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    
    // Anyone can read hymns
    match /hymns/{document=**} {
      allow read: if true;
      allow create, update, delete: if request.auth != null;
    }
    
    // Users can manage their own favorites
    match /favorites/{userId}/{document=**} {
      allow read: if request.auth.uid == userId;
      allow write: if request.auth.uid == userId;
    }
    
    // Users can manage their own playlists
    match /playlists/{userId}/{document=**} {
      allow read: if request.auth.uid == userId;
      allow write: if request.auth.uid == userId;
    }
  }
}
```

---

## 📋 Checklist

- [ ] Firestore database exists in Firebase project
- [ ] Firestore rules allow read/write (test mode at minimum)
- [ ] .env file has correct Firebase credentials
- [ ] Dev server restarted after .env changes
- [ ] Browser console shows no errors
- [ ] Can see "✅ Firebase initialized" message in console
- [ ] Can see successful hymn save logs in console

---

## 💬 Getting Help

If you still can't save:

1. **Check Firebase Console** → Firestore → Data tab
   - Do you see a `hymns` collection?
   - Can you manually create a document there?

2. **Check console logs** (F12 in browser)
   - What error message do you see?
   - Include the full error in your question

3. **Check Firestore Rules** 
   - Are they in test mode or restrictive?

