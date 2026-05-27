# HymnalApp - Quick Reference Card

## 📋 File Structure at a Glance

```
HymnalApp/
├── 📄 COMPLETE_README.md      ← Full documentation
├── 📄 SETUP_GUIDE.md          ← Setup & customization
├── 📄 API_REFERENCE.md        ← Developer API docs
├── 📄 QUICK_REFERENCE.md      ← This file
│
├── 📁 app/
│   ├── 📁 (tabs)/
│   │   ├── index.tsx          🏠 Home - Hymn list & search
│   │   ├── advance.tsx        📅 Advance - Service playlist
│   │   ├── favorites.tsx      ❤️ Favorites - Bookmarked hymns
│   │   ├── settings.tsx       ⚙️ Settings - Preferences
│   │   └── _layout.tsx        Bottom tab navigation
│   ├── 📁 hymn/
│   │   └── [id].tsx           📖 Lyrics viewer
│   └── _layout.tsx            Root layout
│
├── 📁 components/
│   ├── HymnCard.tsx           Card with animation
│   ├── LyricsDisplay.tsx      Lyrics display
│   ├── AnimatedTabBar.tsx     Tab bar animation
│   └── AnimatedBackground.tsx Particles effect
│
├── 📁 hooks/
│   ├── useFavorites.ts        ❤️ Manage favorites
│   └── usePlaylist.ts         📋 Manage playlist
│
├── 📁 data/
│   └── hymns.ts               20+ hymns database
│
├── 📁 constants/
│   └── theme.ts               Church color palette
│
└── 📁 assets/
    └── images/                App images
```

---

## 🎨 Color Palette

| Use | Color | Hex | RGB |
|-----|-------|-----|-----|
| Primary | Deep Royal Blue | #1a237e | 26, 35, 126 |
| Accent | Gold | #ffd700 | 255, 215, 0 |
| Background | White | #ffffff | 255, 255, 255 |
| Secondary | Soft Red | #c62828 | 198, 40, 40 |

---

## 🎯 Quick Navigation

| Screen | Route | Icon | Purpose |
|--------|-------|------|---------|
| Home | `(tabs)/index` | 🏠 | Browse & search hymns |
| Advance | `(tabs)/advance` | 📅 | Build service playlist |
| Favorites | `(tabs)/favorites` | ❤️ | View bookmarked hymns |
| Settings | `(tabs)/settings` | ⚙️ | User preferences |
| Lyrics | `hymn/[id]` | 📖 | View full lyrics |

---

## 🪝 Hook Cheat Sheet

### useFavorites
```typescript
const { favorites, isFavorite, toggleFavorite, clearFavorites } = useFavorites();

// Check
isFavorite('1') // true/false

// Toggle
toggleFavorite('1')

// Get all
favorites // ['1', '3', '5']

// Clear
clearFavorites()
```

### usePlaylist
```typescript
const { playlist, isInPlaylist, addToPlaylist, removeFromPlaylist, reorderPlaylist } = usePlaylist();

// Check
isInPlaylist('1') // true/false

// Add
addToPlaylist('1') // returns boolean

// Remove
removeFromPlaylist('1')

// Reorder
reorderPlaylist(['5', '1', '3'])

// Get all
playlist // ['1', '3', '5']
```

---

## 🛠️ Common Tasks

### Add a New Hymn
Edit `data/hymns.ts`:
```typescript
{
  id: '21',
  number: 21,
  title: 'Hymn Title',
  firstLine: 'First line...',
  category: 'Praise',
  verses: ['Verse 1...', 'Verse 2...'],
  chorus: 'Chorus...'
}
```

### Change Church Name
Edit `app/(tabs)/index.tsx`:
```typescript
<View style={styles.churchName}>Your Church Name</View>
```

### Change Primary Color
Edit `constants/theme.ts`:
```typescript
const DEEP_ROYAL_BLUE = '#YOUR_COLOR';
```

### Adjust Animation Speed
Edit any component:
```typescript
duration: 300  // milliseconds
```

### Add New Screen
1. Create file in `app/(tabs)/newscreen.tsx`
2. Add to tab layout in `_layout.tsx`
3. Create route in router

---

## 📊 Data Models

### Hymn
```typescript
id: string                    // '1'
number: number                // 1
title: string                 // 'Amazing Grace'
firstLine: string             // 'Amazing grace...'
category: string              // 'Praise'|'Worship'|'Opening'|'Closing'
verses: string[]              // ['Verse 1...', 'Verse 2...']
chorus: string                // 'Chorus...'
```

---

## ⚡ Performance Tips

| Do | Don't |
|----|----|
| Memoize callbacks | Create inline functions |
| Keep animations < 600ms | Long, slow animations |
| Load data on mount | Fetch data on render |
| Use AsyncStorage | Use state for persistence |
| Optimize images | Use huge images |

---

## 🔌 Dependencies Summary

| Package | Purpose | Version |
|---------|---------|---------|
| expo | Framework | latest |
| react-native | Core | 0.73+ |
| expo-router | Navigation | 3.4+ |
| anime.js | Animations | 3.2.1 |
| @react-native-async-storage | Storage | 1.21+ |
| three | 3D Graphics | r156 |

---

## 🚀 Development Commands

```bash
# Start dev server
npx expo start

# Run on iOS
i

# Run on Android
a

# Run on Web
w

# Clear cache
npx expo start --clear

# Install dependencies
npm install

# Check for issues
npm run lint
```

---

## 📱 Screen Breakdown

### Home Screen
- Logo with pulse rotation
- Search bar with expand animation
- Hymn cards with staggered animation
- Category-based styling

### Advance Screen
- Left column: Available hymns
- Right column: Service playlist
- Add/remove buttons
- Reorder capability

### Favorites Screen
- Grid view of bookmarked hymns
- Gold glow effect
- Quick bookmark management
- Empty state design

### Settings Screen
- Dark mode toggle
- Font size selector
- Clear data buttons
- About section

### Lyrics Screen
- Full lyrics display
- Fade-in animation
- Swipe navigation
- Favorite toggle

---

## 💾 Storage Keys

| Key | Purpose | Data Type |
|-----|---------|-----------|
| `hymnalapp_favorites` | Bookmarked hymn IDs | JSON array |
| `hymnalapp_playlist` | Service playlist IDs | JSON array |
| `settings` | User preferences | JSON object |

---

## 🎬 Animation Timings

| Animation | Duration | Easing |
|-----------|----------|--------|
| Card stagger | 600ms | easeOutCubic |
| Search expand | 200ms | - |
| Logo rotation | 4000ms | linear |
| Tab switch | 300ms | easeInOutQuad |
| Lyrics fade | 400ms | easeOutCubic |
| Particle float | 4000-6000ms | easeInOutQuad |

---

## 🔍 Debugging

### Check State
```typescript
console.log('Favorites:', favorites);
console.log('Playlist:', playlist);
```

### Monitor Storage
```bash
# AsyncStorage data
adb shell "run-as com.churchbody.hymnalapp cat /data/data/com.churchbody.hymnalapp/databases/RKStorage"
```

### Enable React DevTools
```bash
npx expo start --dev-client
```

---

## 📞 Key Contacts

| Role | File | Function |
|------|------|----------|
| Data | `data/hymns.ts` | Hymn database |
| State | `hooks/*.ts` | State management |
| UI | `components/*.tsx` | Components |
| Nav | `app/_layout.tsx` | Navigation |
| Styles | `constants/theme.ts` | Theming |

---

## ✅ Before Deployment

- [ ] Test all 4 tabs
- [ ] Test search functionality
- [ ] Test favorites persist
- [ ] Test playlist save
- [ ] Test on actual devices
- [ ] Check for console errors
- [ ] Verify animations smooth
- [ ] Update version in app.json
- [ ] Build production bundle

---

## 🆘 Emergency Fixes

**App won't start:**
```bash
npm install --legacy-peer-deps
npx expo start --clear
```

**AsyncStorage not working:**
- Check app hasn't been force-stopped
- Verify device has storage space
- Check permissions in app.json

**Animations janky:**
- Reduce number of particles
- Shorten animation duration
- Check device performance
- Use Animated API instead of anime

---

**Quick Reference v1.0** - Ready to Use ✨
