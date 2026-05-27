# HymnalApp - Church The Body of Christ

A modern React Native Expo application for managing and displaying church hymns with beautiful animations and offline support.

## 🎨 Design Theme

- **Color Palette:**
  - Deep Royal Blue (#1a237e) - Primary
  - Gold (#ffd700) - Accent
  - White (#ffffff) - Background
  - Soft Red (#c62828) - Secondary

- **Features:**
  - Modern, premium church app aesthetic
  - Smooth page transition animations
  - Beautiful staggered card animations
  - Floating particle effects in the background
  - Responsive design for Android and iOS

## ✨ Key Features

### 1. **Home Screen - Hymn List**
   - 3D animated rotating cross icon in header
   - Church logo with pulse animation
   - Animated search bar that expands on tap
   - Hymn cards with staggered slide-up animations
   - Quick preview of first line of each hymn
   - Category badges (Praise, Worship, Opening, Closing)
   - Search functionality across hymn titles, lyrics, and numbers

### 2. **Advance Planning Screen**
   - Two-column layout: Available hymns vs. Service Playlist
   - Drag-and-drop style playlist management
   - Add/remove hymns with smooth animations
   - Reorder playlist for service
   - Visual indication of hymns already in playlist
   - Empty state with helpful messaging

### 3. **Lyrics Viewer Screen**
   - Full lyrics displayed in clean, readable format
   - Lines fade in one by one on load
   - Hymn number and title in header
   - Favorite/bookmark button with heart animation
   - Swipe left/right to navigate previous/next hymn
   - Bottom navigation for easy hymn switching
   - Hymn counter showing current position in library

### 4. **Favorites Screen**
   - Grid layout of bookmarked hymns
   - Cards display hymn number, title, and category
   - Gold glow border effects
   - Quick favorite management
   - Clear all favorites option with confirmation
   - Empty state with encouragement

### 5. **Settings Screen**
   - Dark mode toggle
   - Adjustable lyrics font size (Small, Medium, Large)
   - Clear favorites button
   - Clear playlist button
   - About section with app information
   - Feature list

## 📊 Data Structure

### Hymns Database
- **20+ complete hymns** with:
  - Hymn number
  - Title
  - First line preview
  - Full lyrics (2+ verses + chorus)
  - Category (Praise, Worship, Opening, Closing)

Categories are color-coded:
- Praise: Gold (#ffd700)
- Worship: Soft Red (#c62828)
- Opening: Deep Royal Blue (#1a237e)
- Closing: Gray (#999999)

## 🚀 Technical Stack

### Framework & Navigation
- **React Native** with TypeScript
- **Expo Router** for navigation
- **React Native Safe Area Context** for device-safe layouts

### Animations & Effects
- **anime.js** - Smooth UI animations and transitions
- **Animated API** - Native React Native animations
- Staggered animations for cards
- Particle effects for background
- Smooth transitions between screens

### Storage
- **AsyncStorage** - Offline data persistence
  - Favorites (bookmarked hymns)
  - Service Playlists
  - User Settings

### UI/Styling
- **Responsive design** for all device sizes
- **Native StyleSheets** for performance
- **Church-appropriate color palette**
- **Accessibility-focused** design

## 📁 Project Structure

```
HymnalApp/
├── app/
│   ├── (tabs)/
│   │   ├── _layout.tsx          # Tab navigation layout
│   │   ├── index.tsx            # Home - Hymn list
│   │   ├── advance.tsx          # Advance planning
│   │   ├── favorites.tsx        # Favorites grid
│   │   └── settings.tsx         # Settings screen
│   ├── hymn/
│   │   └── [id].tsx             # Lyrics viewer (dynamic route)
│   ├── _layout.tsx              # Root layout with stack navigation
│   └── modal.tsx                # (Legacy - can be removed)
├── components/
│   ├── HymnCard.tsx             # Animated hymn card component
│   ├── LyricsDisplay.tsx        # Lyrics viewer component
│   ├── AnimatedTabBar.tsx       # Bottom tab bar with animations
│   ├── AnimatedBackground.tsx   # Floating particles background
│   └── ui/                      # UI components
├── data/
│   └── hymns.ts                 # Complete hymns database (20+ hymns)
├── hooks/
│   ├── useFavorites.ts          # Favorites management hook
│   ├── usePlaylist.ts           # Playlist management hook
│   └── use-color-scheme.ts      # Theme/color scheme hook
├── constants/
│   └── theme.ts                 # Church color palette & theme
├── assets/
│   └── images/                  # App icons and images
└── package.json                 # Dependencies

```

## 🔧 Installation & Setup

### Prerequisites
- Node.js 16+
- npm or yarn
- Expo CLI (`npm install -g expo-cli`)

### Installation Steps

1. **Clone/Navigate to project:**
   ```bash
   cd d:\HymnalApp
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start development server:**
   ```bash
   npx expo start
   ```

4. **Run on device/emulator:**
   - iOS: Press `i` in terminal
   - Android: Press `a` in terminal
   - Web: Press `w` in terminal

## 📦 Dependencies

### Core
- `expo@latest`
- `expo-router` - File-based routing
- `react-native`
- `react` & `react-dom`
- `expo-constants`

### Animations
- `anime.js` - Animation library
- `react-native-reanimated` - Low-level animation library
- `react-native-gesture-handler` - Gesture support

### Storage & UI
- `@react-native-async-storage/async-storage` - Offline storage
- `expo-haptics` - Haptic feedback
- `react-native-safe-area-context` - Safe area handling
- `lucide-react-native` - Icon library

### 3D Graphics (Optional)
- `three` - 3D library
- `expo-gl` - OpenGL support

## 🎯 Key Screens & Workflows

### Home Screen Workflow
1. User opens app → Animated splash/header
2. Church logo rotates with pulse effect
3. Search bar available for filtering
4. Hymns displayed in staggered animated cards
5. Tap card → Navigate to lyrics viewer

### Lyrics Viewer Workflow
1. Full hymn lyrics displayed
2. Lines fade in sequentially
3. Heart icon for favoriting
4. Swipe left/right to navigate hymns
5. Bottom buttons for previous/next

### Advance Planning Workflow
1. Left column: Browse all hymns
2. Click "+" button → Add to playlist
3. Right column: Service playlist updates
4. Reorder as needed for service
5. Playlist persists with AsyncStorage

### Favorites Workflow
1. Tap heart on any hymn → Added to favorites
2. Favorites screen shows grid of bookmarked hymns
3. Tap favorite card → Open lyrics
4. Clear all with confirmation dialog

## 🔄 State Management

### Hooks System
- **useFavorites()** - Manage bookmarked hymns
  - `favorites` - Array of favorite IDs
  - `toggleFavorite()` - Add/remove favorite
  - `isFavorite()` - Check if hymn is favorited
  - `clearFavorites()` - Clear all favorites

- **usePlaylist()** - Manage service playlist
  - `playlist` - Array of hymn IDs in order
  - `addToPlaylist()` - Add hymn to playlist
  - `removeFromPlaylist()` - Remove from playlist
  - `reorderPlaylist()` - Reorder items
  - `isInPlaylist()` - Check if in playlist
  - `clearPlaylist()` - Clear entire playlist

## 🎨 Animation Details

### Card Animations
- Staggered entrance with `translateY` and opacity
- Index-based delay for sequential appearance
- Duration: 600ms per card

### Search Bar
- Expand scale animation on focus
- Border color transition
- Shadow depth increase

### Logo Animations
- Continuous rotation at 4-second cycle
- Pulse effect with scale up/down
- Glow shadow effect

### Particle Background
- 20 floating gold dots
- Smooth vertical movement
- Opacity fade effect
- Loop animation

### Tab Bar
- Spring animation on tab change
- Glow effect on active tab
- Scale animation for icons

## 🌐 Offline Support

All data is stored locally using AsyncStorage:
- Favorites persist across app sessions
- Playlist saved automatically
- Settings preferences stored
- No internet connection required

## 📱 Responsive Design

- Optimized for all device sizes
- Safe area handling for notched devices
- Tablet support
- Portrait orientation primary (can be extended)

## 🔐 Privacy & Data

- No user data sent to servers
- All data stored locally on device
- No tracking or analytics
- Complete offline functionality

## 🚀 Future Enhancements

- [ ] Import/export playlists
- [ ] Custom hymn creation
- [ ] Hymn sharing with other users
- [ ] Multi-language support
- [ ] Midi/audio playback
- [ ] Service timer
- [ ] Multiple church support
- [ ] Cloud sync (optional)

## 📄 License

Church The Body of Christ - All Rights Reserved

## 🤝 Support

For issues or feature requests, please contact the development team.

---

**Version:** 1.0.0  
**Last Updated:** May 2026  
**Built with:** React Native, Expo, TypeScript, anime.js
