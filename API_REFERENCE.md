# HymnalApp - Developer API Reference

## 🎯 Overview

This document provides comprehensive API reference for developers working with HymnalApp.

---

## 📚 Data Models

### Hymn Interface
```typescript
interface Hymn {
  id: string;           // Unique identifier
  number: number;       // Hymn number (1-20)
  title: string;        // Hymn title
  firstLine: string;    // Preview text
  category: 'Praise' | 'Worship' | 'Opening' | 'Closing';
  verses: string[];     // Array of verse lyrics
  chorus: string;       // Chorus lyrics
}
```

### Example Usage
```typescript
import { hymns, Hymn } from '@/data/hymns';

// Access hymn by ID
const hymn: Hymn | undefined = hymns.find(h => h.id === '1');

// Filter by category
const praiseHymns: Hymn[] = hymns.filter(h => h.category === 'Praise');

// Get hymn number
const hymn5 = hymns.find(h => h.number === 5);
```

---

## 🪝 Custom Hooks API

### useFavorites Hook

**Purpose:** Manage bookmarked hymns with persistent storage

**Import:**
```typescript
import { useFavorites } from '@/hooks/useFavorites';
```

**Usage:**
```typescript
const {
  favorites,      // string[] - Array of favorite hymn IDs
  isLoaded,       // boolean - Data loaded from storage
  toggleFavorite, // (id: string) => Promise<void>
  isFavorite,     // (id: string) => boolean
  clearFavorites  // () => Promise<void>
} = useFavorites();
```

**Examples:**

```typescript
// Check if loaded
if (!isLoaded) {
  return <LoadingScreen />;
}

// Check if hymn is favorited
if (isFavorite('1')) {
  console.log('Hymn is already favorited');
}

// Toggle favorite
const handleFavorite = async () => {
  await toggleFavorite('1');
  // Favorite toggled, state updates automatically
};

// Get array of favorite IDs
console.log(favorites); // ['1', '3', '5']

// Clear all favorites
const handleClearAll = async () => {
  await clearFavorites();
};

// Get favorited hymn objects
const favoriteHymns = favorites
  .map(id => hymns.find(h => h.id === id))
  .filter(Boolean);
```

---

### usePlaylist Hook

**Purpose:** Manage service playlist with reordering capability

**Import:**
```typescript
import { usePlaylist } from '@/hooks/usePlaylist';
```

**Usage:**
```typescript
const {
  playlist,          // string[] - Array of hymn IDs in order
  isLoaded,          // boolean - Data loaded from storage
  addToPlaylist,     // (id: string) => Promise<boolean>
  removeFromPlaylist,// (id: string) => Promise<void>
  reorderPlaylist,   // (ids: string[]) => Promise<void>
  isInPlaylist,      // (id: string) => boolean
  clearPlaylist      // () => Promise<void>
} = usePlaylist();
```

**Examples:**

```typescript
// Check if ready
if (!isLoaded) {
  return <LoadingScreen />;
}

// Add to playlist (returns success)
const added = await addToPlaylist('1');
if (added) {
  console.log('Hymn added to playlist');
} else {
  console.log('Hymn already in playlist');
}

// Check if in playlist
if (isInPlaylist('1')) {
  console.log('Already in playlist');
}

// Remove from playlist
await removeFromPlaylist('1');

// Get playlist hymn objects in order
const playlistHymns = playlist
  .map(id => hymns.find(h => h.id === id))
  .filter(Boolean);

// Reorder playlist
const newOrder = ['5', '1', '3', '2'];
await reorderPlaylist(newOrder);

// Clear entire playlist
await clearPlaylist();

// Get count
console.log(playlist.length); // 5
```

---

## 🎨 Component APIs

### HymnCard Component

**Purpose:** Display animated hymn card with staggered entrance

**Import:**
```typescript
import { HymnCard } from '@/components/HymnCard';
```

**Props:**
```typescript
interface HymnCardProps {
  number: number;      // Hymn number
  title: string;       // Hymn title
  firstLine: string;   // First line preview
  category: string;    // Category name
  index: number;       // Index for stagger animation
  onPress: () => void; // Tap callback
}
```

**Example:**
```typescript
<HymnCard
  number={1}
  title="Amazing Grace"
  firstLine="Amazing grace, how sweet the sound"
  category="Opening"
  index={0}
  onPress={() => console.log('Pressed')}
/>
```

**Features:**
- Staggered entrance animation
- Category-based color coding
- Click/tap handling
- Responsive sizing

---

### LyricsDisplay Component

**Purpose:** Display hymn lyrics with fade-in animation

**Import:**
```typescript
import { LyricsDisplay } from '@/components/LyricsDisplay';
```

**Props:**
```typescript
interface LyricsDisplayProps {
  title: string;           // Hymn title
  number: number;          // Hymn number
  verses: string[];        // Array of verses
  chorus: string;          // Chorus text
  isFavorite: boolean;     // Is favorited
  onFavoritePress: () => void; // Favorite button callback
}
```

**Example:**
```typescript
<LyricsDisplay
  title="Amazing Grace"
  number={1}
  verses={['Verse 1...', 'Verse 2...']}
  chorus="Chorus..."
  isFavorite={false}
  onFavoritePress={() => toggleFavorite('1')}
/>
```

**Features:**
- Line-by-line fade animation
- Verse/chorus distinction
- Favorite button with heart animation
- Scrollable content
- Beautiful typography

---

### AnimatedTabBar Component

**Purpose:** Render animated bottom tab navigation

**Import:**
```typescript
import { AnimatedTabBar } from '@/components/AnimatedTabBar';
```

**Props:**
```typescript
interface AnimatedTabBarProps {
  activeTab: string;           // Current active tab ID
  onTabChange: (tab: string) => void; // Tab change callback
  tabs: Array<{
    id: string;       // Unique tab ID
    label: string;    // Display label
    icon: string;     // Icon identifier
  }>;
}
```

**Example:**
```typescript
const tabs = [
  { id: 'home', label: 'Home', icon: 'home' },
  { id: 'favorites', label: 'Favorites', icon: 'heart' },
];

<AnimatedTabBar
  activeTab="home"
  onTabChange={(tab) => navigate(tab)}
  tabs={tabs}
/>
```

**Features:**
- Spring animation on tab change
- Glow effect on active tab
- Icon and label display
- Touch feedback

---

### AnimatedBackground Component

**Purpose:** Render floating particle background effect

**Import:**
```typescript
import { AnimatedBackground } from '@/components/AnimatedBackground';
```

**Example:**
```typescript
<View style={{ position: 'relative' }}>
  <AnimatedBackground />
  {/* Content goes here */}
</View>
```

**Features:**
- 20 floating gold particles
- Continuous animation
- Opacity fade effect
- Performance optimized

---

## 🎯 Common Usage Patterns

### Pattern 1: Display Hymn with Favorites

```typescript
import { hymns } from '@/data/hymns';
import { useFavorites } from '@/hooks/useFavorites';
import { HymnCard } from '@/components/HymnCard';

export function HymnList() {
  const { isFavorite, toggleFavorite } = useFavorites();

  return (
    <ScrollView>
      {hymns.map((hymn, index) => (
        <Pressable
          key={hymn.id}
          onPress={() => handlePress(hymn.id)}
        >
          <HymnCard
            number={hymn.number}
            title={hymn.title}
            firstLine={hymn.firstLine}
            category={hymn.category}
            index={index}
            onPress={() => handlePress(hymn.id)}
          />
        </Pressable>
      ))}
    </ScrollView>
  );
}
```

### Pattern 2: Add to Playlist with Feedback

```typescript
import { usePlaylist } from '@/hooks/usePlaylist';
import { Alert } from 'react-native';

const { addToPlaylist } = usePlaylist();

const handleAddPlaylist = async (hymnId: string) => {
  const added = await addToPlaylist(hymnId);
  if (added) {
    Alert.alert('Success', 'Added to playlist');
  } else {
    Alert.alert('Info', 'Already in playlist');
  }
};
```

### Pattern 3: Display Favorites Grid

```typescript
import { hymns } from '@/data/hymns';
import { useFavorites } from '@/hooks/useFavorites';

export function FavoritesGrid() {
  const { favorites, isLoaded } = useFavorites();

  if (!isLoaded) return <LoadingScreen />;

  const favoriteHymns = favorites
    .map(id => hymns.find(h => h.id === id))
    .filter(Boolean)
    .sort((a, b) => (a?.number || 0) - (b?.number || 0));

  return (
    <View style={styles.grid}>
      {favoriteHymns.map(hymn => (
        <View key={hymn?.id} style={styles.card}>
          {hymn?.title}
        </View>
      ))}
    </View>
  );
}
```

### Pattern 4: Search and Filter

```typescript
import { hymns } from '@/data/hymns';

const [searchText, setSearchText] = useState('');

const filtered = hymns.filter(hymn =>
  hymn.title.toLowerCase().includes(searchText.toLowerCase()) ||
  hymn.firstLine.toLowerCase().includes(searchText.toLowerCase()) ||
  hymn.number.toString().includes(searchText)
);
```

### Pattern 5: Navigate to Lyrics

```typescript
import { useRouter } from 'expo-router';

const router = useRouter();

const handleViewLyrics = (hymnId: string) => {
  router.push(`/hymn/${hymnId}`);
};
```

---

## 🔄 State Flow

### Favorites State Flow
```
useFavorites Hook
├── loadFavorites() on mount
├── Reads from AsyncStorage
├── Updates state
├── toggleFavorite() → Updates state + AsyncStorage
└── Returns: { favorites, isLoaded, toggleFavorite, ... }
```

### Playlist State Flow
```
usePlaylist Hook
├── loadPlaylist() on mount
├── Reads from AsyncStorage
├── Updates state
├── addToPlaylist() → Updates state + AsyncStorage
├── removeFromPlaylist() → Updates state + AsyncStorage
├── reorderPlaylist() → Updates state + AsyncStorage
└── Returns: { playlist, isLoaded, addToPlaylist, ... }
```

---

## ⚠️ Important Notes

### AsyncStorage Best Practices
```typescript
// ✅ DO: Handle errors
try {
  await addToPlaylist(id);
} catch (error) {
  console.error('Error:', error);
}

// ❌ DON'T: Ignore errors
await addToPlaylist(id); // Potential silent failure
```

### Rendering Performance
```typescript
// ✅ DO: Memoize callbacks
const handlePress = useCallback(() => { ... }, []);

// ❌ DON'T: Create inline functions
<HymnCard onPress={() => console.log('pressed')} />
```

### Animation Timing
```typescript
// ✅ DO: Keep animations short (< 600ms)
duration: 600

// ❌ DON'T: Long animations
duration: 2000 // Too slow, bad UX
```

---

## 🧪 Testing Examples

### Testing Favorites Hook
```typescript
import { renderHook, act } from '@testing-library/react-native';
import { useFavorites } from '@/hooks/useFavorites';

test('toggleFavorite works', async () => {
  const { result } = renderHook(() => useFavorites());

  await act(async () => {
    await result.current.toggleFavorite('1');
  });

  expect(result.current.isFavorite('1')).toBe(true);
});
```

### Testing Component Rendering
```typescript
import { render } from '@testing-library/react-native';
import { HymnCard } from '@/components/HymnCard';

test('HymnCard renders', () => {
  const { getByText } = render(
    <HymnCard
      number={1}
      title="Test"
      firstLine="Test"
      category="Praise"
      index={0}
      onPress={() => {}}
    />
  );

  expect(getByText('Test')).toBeDefined();
});
```

---

## 📖 Additional Resources

### File Locations
- Hooks: `hooks/*.ts`
- Components: `components/*.tsx`
- Data: `data/hymns.ts`
- Screens: `app/(tabs)/*.tsx`
- Types: Throughout files as interfaces

### Key Imports
```typescript
// Data
import { hymns } from '@/data/hymns';

// Hooks
import { useFavorites } from '@/hooks/useFavorites';
import { usePlaylist } from '@/hooks/usePlaylist';

// Components
import { HymnCard } from '@/components/HymnCard';
import { LyricsDisplay } from '@/components/LyricsDisplay';

// Navigation
import { useRouter } from 'expo-router';
```

---

**API Reference v1.0** - May 2026
