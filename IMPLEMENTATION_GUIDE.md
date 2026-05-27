# HymnalApp - Complete Setup Guide

## Overview
HymnalApp is a beautiful, fully-featured digital hymnal app for "Church The Body of Christ" choir members. All hymns, playlists, and favorites are shared in real-time via Firebase Firestore. No login required—completely public access.

## ✅ Completed Components

### Configuration & Database
- ✅ `config/firebase.ts` - Firebase initialization with Firestore
- ✅ `data/hymns.ts` - 30 complete hymns with full lyrics

### Firebase Hooks (Real-time Sync)
- ✅ `hooks/useHymns.ts` - Manage hymns from Firestore
- ✅ `hooks/useFavorites.ts` - Real-time favorites collection
- ✅ `hooks/usePlaylist.ts` - Shared playlists with drag-to-reorder

### Reusable Components
- ✅ `components/CloudBackground.tsx` - Animated gradient + light rays background
- ✅ `components/ConnectionStatus.tsx` - Firebase connection indicator  
- ✅ `components/SkeletonLoader.tsx` - Loading state with shimmer animation
- ✅ `components/PlaylistCard.tsx` - Beautiful playlist card with animations
- ✅ `components/LyricsDisplay.tsx` - Animated lyrics viewer with verse sections
- ✅ `components/HymnCard.tsx` - (Update needed for Firebase)
- ✅ `components/AnimatedTabBar.tsx` - Custom bottom tab bar with animations

### Scripts & Configuration
- ✅ `scripts/seedFirebase.ts` - Upload all 30 hymns to Firestore (run once)
- ✅ `.env.template` - Firebase config template

## 🔧 Firebase Setup

### 1. Create Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com)
2. Create new project named "HymnalApp"
3. Enable Firestore Database:
   - Select "Create database"
   - Start in "Production mode"
   - Select closest region

### 2. Configure Security Rules
In Firestore Rules editor, paste:
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```
⚠️ **Security Warning**: This allows public read/write. For production, implement:
- IP whitelisting
- Custom security tokens
- Admin verification
- Rate limiting

### 3. Get Config Keys
1. Go to Project Settings (⚙️)
2. Copy Web app configuration
3. Create `.env` file:
```bash
cp .env.template .env
```
4. Paste your Firebase keys into `.env`

### 4. Create Firestore Collections
Collections are auto-created when you first write data, OR manually create:
- `hymns` - Document ID: auto (hymn number field for sorting)
- `playlists` - Document ID: auto
- `favorites` - Document ID: auto

### 5. Seed Database with Hymns
```bash
# Install dependencies if needed
npm install

# Run seed script
npx ts-node scripts/seedFirebase.ts
```
Output:
```
✓ Uploaded: 1 - Amazing Grace
✓ Uploaded: 2 - How Great Thou Art
...
=== SEED COMPLETE ===
Uploaded: 30
Skipped: 0
```

## 📱 Firestore Collections Schema

### Collection: `hymns`
```javascript
{
  id: number,
  number: number,
  title: string,
  category: 'Praise' | 'Worship' | 'Opening' | 'Closing',
  firstLine: string,
  lyrics: {
    verses: string[],
    chorus?: string,
    bridge?: string
  },
  createdAt: timestamp
}
```

### Collection: `playlists`
```javascript
{
  name: string,
  serviceDate?: string,
  createdAt: timestamp,
  songs: [
    {
      hymnId: number,
      hymnNumber: number,
      title: string,
      firstLine: string,
      order: number
    }
  ]
}
```

### Collection: `favorites`
```javascript
{
  hymnId: number,
  hymnNumber: number,
  title: string,
  firstLine: string,
  addedAt: timestamp
}
```

## 🎨 Color Palette

| Element | Color | Hex |
|---------|-------|-----|
| Primary Accent | Gold | `#C9A84C` |
| Deep Gold | Dark Gold | `#8B6914` |
| Background | White | `#FFFFFF` |
| Warm White | Cream | `#FFFDF0` |
| Text Primary | Near Black | `#1A1A1A` |
| Text Secondary | Gray | `#666666` |
| Online Status | Green | `#4CAF50` |
| Offline Status | Red | `#FF5252` |

## 📋 Remaining Screens to Implement

### 1. app/index.tsx (Welcome Screen)
- Display CloudBackground
- Church logo with pulse animation
- "CHURCH THE BODY OF CHRIST" title
- "Begin Worship" button → navigate to home tab
- ConnectionStatus indicator

### 2. app/(tabs)/_layout.tsx (Tab Navigation)
- 4 bottom tabs: Home, Advance, Favorites, Settings
- Custom AnimatedTabBar component
- Active tab highlights in gold

### 3. app/(tabs)/home.tsx (Hymn List)
- Search bar with filter chips (All, Praise, Worship, Opening, Closing)
- Hymn list with HymnCard components
- Pull-to-refresh
- Real-time sync from Firebase hymns collection
- Show SkeletonLoader while loading

### 4. app/hymn/[id].tsx (Lyrics Viewer)
- Header: back button, hymn number + title, heart icon
- LyricsDisplay component with animated sections
- Heart toggle to add/remove from Firebase favorites
- Bottom navigation arrows for prev/next hymn
- Font size buttons (A-, A+)

### 5. app/(tabs)/favorites.tsx (Shared Favorites)
- Real-time sync from Firebase favorites collection
- HymnCard list showing all saved hymns
- Swipe to remove from favorites
- Empty state with animated heart icon

### 6. app/(tabs)/advance.tsx (Playlists)
- List of PlaylistCards
- "+" button to create new playlist
- Modal for: name input + optional service date
- Long-press to delete playlist
- Real-time sync from Firebase playlists collection

### 7. app/playlist/[id].tsx (Playlist Detail)
- Header: back + playlist name + "+" to add songs
- Songs in order with drag handles (react-native-draggable-flatlist)
- Tap song → go to lyrics viewer
- Swipe left → remove from playlist
- Modal to search & add hymns

### 8. app/(tabs)/settings.tsx (App Settings)
- Display settings:
  - Font size selector (Small/Medium/Large)
  - Dark mode toggle
- Data management:
  - Add new hymn form (Firebase upload)
  - Clear favorites button
  - Clear playlists button
- Connection section:
  - Firebase status + last sync time
- About section:
  - Church info + app version

## 🔄 Real-time Updates Architecture

All hooks use Firebase `onSnapshot` listeners for real-time sync:

```typescript
// Example: useHymns hook
useEffect(() => {
  const unsubscribe = onSnapshot(
    collection(db, 'hymns'),
    (snapshot) => {
      // Automatically updates when any device adds/deletes/modifies
      setHymns(processedData);
    }
  );
  return () => unsubscribe();
}, []);
```

When Choir Member A adds a hymn → Choir Member B's app updates instantly (no refresh needed).

## 📦 Dependencies Already Installed

```json
{
  "expo": "latest",
  "react-native": "latest",
  "firebase": "^9.0.0+",
  "@react-native-async-storage/async-storage": "^1.17.11+",
  "expo-linear-gradient": "latest",
  "animejs": "^3.2.1"
}
```

## 🚀 Installation Steps

```bash
# 1. Navigate to project
cd d:\HymnalApp

# 2. Copy environment template
cp .env.template .env

# 3. Edit .env with your Firebase keys
code .env

# 4. Install dependencies
npm install

# 5. Seed Firebase with 30 hymns
npx ts-node scripts/seedFirebase.ts

# 6. Start Expo development server
npx expo start
```

Then in Expo:
- Press `w` for web preview
- Press `a` for Android
- Press `i` for iOS

## ⚡ Key Features

### Real-time Sync
- All changes visible instantly across all devices
- No login required
- Offline support via AsyncStorage fallback

### Animations
- Smooth transitions using React Native Animated API + anime.js
- Staggered card animations on load
- Pulse/glow effects on active elements
- Beautiful cloud background with light rays

### Performance
- Skeleton loaders during Firestore fetches
- Pagination-ready structure
- Optimized list rendering

### Search & Filter
- Search by hymn number, title, or first line
- Category filters (Praise, Worship, Opening, Closing)
- Sort by creation date or hymn number

### Playlists
- Drag-to-reorder songs
- Service date tracking
- Instant sharing across all choir members

## 🔒 Firebase Security Best Practices

Current rules allow public access. For production:

```typescript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Only allow read (public hymns library)
    match /hymns/{document=**} {
      allow read: if true;
      allow write: if false; // Admin only
    }
    
    // Allow read/write favorites
    match /favorites/{document=**} {
      allow read, write: if true;
    }
    
    // Allow read/write playlists
    match /playlists/{document=**} {
      allow read, write: if true;
    }
  }
}
```

## 📝 TypeScript Configuration

All files use strict TypeScript mode. Key types:

```typescript
interface Hymn {
  id: number;
  number: number;
  title: string;
  category: 'Praise' | 'Worship' | 'Opening' | 'Closing';
  firstLine: string;
  lyrics: {
    verses: string[];
    chorus?: string;
    bridge?: string;
  };
}

interface Playlist {
  id: string;
  name: string;
  serviceDate?: string;
  createdAt: Date;
  songs: PlaylistSong[];
}
```

## 🐛 Troubleshooting

### "Cannot find module '@/config/firebase'"
- Ensure `.env` file exists with Firebase keys
- Check tsconfig.json has `"@/*"` path alias

### Hymns not appearing
- Run seed script: `npx ts-node scripts/seedFirebase.ts`
- Check Firestore console that documents exist
- Verify security rules allow read access

### Real-time updates not working
- Check internet connection (see ConnectionStatus dot)
- Verify Firebase credentials in `.env`
- Check browser console for Firebase errors

### Build errors
- Clear cache: `npx expo prebuild --clean`
- Delete node_modules: `rm -rf node_modules && npm install`
- Clear Expo cache: `npx expo start --clear`

## 📚 File Structure
```
app/
├── index.tsx                 # Welcome screen
├── (tabs)/
│   ├── _layout.tsx          # Tab navigation
│   ├── home.tsx             # Hymn search & list
│   ├── advance.tsx          # Playlists
│   ├── favorites.tsx        # Shared favorites
│   └── settings.tsx         # App configuration
├── hymn/[id].tsx            # Lyrics viewer
└── playlist/[id].tsx        # Playlist detail

components/
├── CloudBackground.tsx      # Animated background
├── ConnectionStatus.tsx     # Firebase indicator
├── SkeletonLoader.tsx      # Loading state
├── PlaylistCard.tsx        # Playlist card
├── LyricsDisplay.tsx       # Lyrics viewer
├── HymnCard.tsx            # Hymn list item
└── AnimatedTabBar.tsx      # Custom tab bar

config/
└── firebase.ts             # Firebase config

data/
└── hymns.ts                # 30 hymns seed data

hooks/
├── useHymns.ts             # Firestore hymns hook
├── useFavorites.ts         # Firestore favorites hook
└── usePlaylist.ts          # Firestore playlists hook

scripts/
└── seedFirebase.ts         # Database seeder
```

## 🎯 Next Steps

1. **Setup Firebase** (see above)
2. **Create .env file** with Firebase keys
3. **Run seed script** to populate hymns
4. **Implement remaining screens** using provided components
5. **Test real-time sync** by opening app on 2 devices
6. **Deploy to Expo Go** or EAS build for production

## 📞 Support

For Firebase issues:
- [Firebase Console](https://console.firebase.google.com)
- [Firestore Documentation](https://firebase.google.com/docs/firestore)
- [Expo Documentation](https://docs.expo.dev)

---

**App Status**: ✅ Core infrastructure ready | ⏳ Screens in progress

Last Updated: May 2026
Church The Body of Christ - World Mission
