import { LyricsDisplay } from '@/components/LyricsDisplay';
import { db } from '@/config/firebase';
import { useFavorites } from '@/hooks/useFavorites';
import { useHymns } from '@/hooks/useHymns';
// Animations use React Native Animated API
import Ionicons from '@expo/vector-icons/Ionicons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { doc, onSnapshot } from 'firebase/firestore';
import { useEffect, useRef, useState } from 'react';
import {
    ActivityIndicator,
    Animated,
    GestureResponderEvent,
    Pressable,
    StyleSheet,
    Text,
    useWindowDimensions,
    View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface PlaylistSong {
  hymnId: number;
  hymnNumber: number;
  title: string;
  firstLine: string;
  order: number;
}

export default function LyricsScreen() {
  const { id, playlistId, source } = useLocalSearchParams();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const isLandscape = width > height;
  const { hymns: allHymns, loading } = useHymns();
  const { isFavorite, toggleFavorite } = useFavorites();
  const [touchStart, setTouchStart] = useState(0);
  const [fontSizeMultiplier, setFontSizeMultiplier] = useState(1);
  const [playlistSongs, setPlaylistSongs] = useState<PlaylistSong[]>([]);
  const scaleAnim = useRef(new Animated.Value(1)).current;

  // Check if this hymn is being viewed from Favorites screen
  const isFromFavorites = source === 'favorites';

  // allHymns is already filtered for admin-added hymns from the hook
  const adminHymns = allHymns;

  // Find the current hymn by ID
  const hymnId = typeof id === 'string' ? parseInt(id, 10) : (typeof id === 'number' ? id : 0);
  const hymn = adminHymns.find(h => h.id === hymnId);

  // Fetch playlist songs if playlistId is provided
  useEffect(() => {
    if (!playlistId || typeof playlistId !== 'string') return;

    const unsubscribe = onSnapshot(
      doc(db, 'playlists', playlistId),
      (snapshot) => {
        if (snapshot.exists()) {
          const data = snapshot.data();
          setPlaylistSongs(data.songs || []);
        }
      },
      (error) => {
        console.error('Error fetching playlist:', error);
      }
    );

    return () => unsubscribe();
  }, [playlistId]);

  // Determine which navigation list to use
  const navigationHymns = playlistSongs.length > 0 && playlistId ? playlistSongs : adminHymns;
  const isUsingPlaylist = playlistSongs.length > 0 && playlistId;

  // Find current index based on which list we're using
  let currentIndex = -1;
  if (isUsingPlaylist) {
    currentIndex = playlistSongs.findIndex(s => s.hymnId === hymnId);
  } else {
    currentIndex = adminHymns.findIndex(h => h.id === hymnId);
  }

  const previousHymn = currentIndex > 0 
    ? isUsingPlaylist 
      ? { id: playlistSongs[currentIndex - 1].hymnId }
      : adminHymns[currentIndex - 1]
    : null;
    
  const nextHymn = currentIndex < navigationHymns.length - 1 
    ? isUsingPlaylist
      ? { id: playlistSongs[currentIndex + 1].hymnId }
      : adminHymns[currentIndex + 1]
    : null;

  // Screen fade animation handled by route transition
  useEffect(() => {
    // Animation applied by navigation system
  }, [hymn]);

  if (loading) {
    return (
      <View
        style={[
          styles.container,
          { paddingTop: insets.top },
        ]}
      >
        <View style={styles.notFoundContainer}>
          <ActivityIndicator size="large" color="#1a237e" />
          <Text style={styles.notFoundText}>Loading...</Text>
        </View>
      </View>
    );
  }

  if (!hymn) {
    return (
      <View
        style={[
          styles.container,
          { paddingTop: insets.top },
        ]}
      >
        <View style={styles.notFoundContainer}>
          <Text style={styles.notFoundText}>Hymn not found</Text>
        </View>
      </View>
    );
  }

  const handleFavoriteToggle = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.8,
        duration: 100,
        useNativeDriver: false,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: false,
      }),
    ]).start();

    if (hymn) {
      toggleFavorite({
        hymnId: hymn.id,
        hymnNumber: hymn.number,
        title: hymn.title,
        firstLine: hymn.firstLine,
      });
    }
  };

  const handleTouchStart = (e: GestureResponderEvent) => {
    setTouchStart(e.nativeEvent.locationX);
  };

  const handleTouchEnd = (e: GestureResponderEvent) => {
    const touchEnd = e.nativeEvent.locationX;
    const diff = touchStart - touchEnd;

    // Swipe left -> next
    if (diff > 50 && nextHymn) {
      const params = playlistId ? { playlistId, source } : { source };
      router.replace({
        pathname: `/hymn/${nextHymn.id}`,
        params,
      });
    }
    // Swipe right -> previous
    else if (diff < -50 && previousHymn) {
      const params = playlistId ? { playlistId, source } : { source };
      router.replace({
        pathname: `/hymn/${previousHymn.id}`,
        params,
      });
    }
  };

  return (
    <View
      style={[
        styles.container,
        { paddingTop: insets.top },
      ]}
    >
      {/* Top Navigation Bar with Zoom Controls */}
      <View style={[styles.topBar, isLandscape && styles.topBarLandscape]}>
        <Pressable
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Ionicons name="arrow-back" size={20} color="#1E40AF" />
        </Pressable>
        <Text style={[styles.navTitle, isLandscape && styles.navTitleLandscape]}>{hymn.title}</Text>
        
        {/* Zoom Controls */}
        <View style={styles.zoomContainer}>
          <Pressable
            onPress={() => setFontSizeMultiplier(Math.max(0.8, fontSizeMultiplier - 0.2))}
            style={styles.zoomButton}
          >
            <Ionicons name="remove" size={16} color="#ffffff" />
          </Pressable>
          <Text style={styles.zoomLabel}>{Math.round(fontSizeMultiplier * 100)}%</Text>
          <Pressable
            onPress={() => setFontSizeMultiplier(Math.min(1.8, fontSizeMultiplier + 0.2))}
            style={styles.zoomButton}
          >
            <Ionicons name="add" size={16} color="#ffffff" />
          </Pressable>
        </View>
      </View>

      {/* Main Content */}
      <View
        style={styles.contentContainer}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <LyricsDisplay
          title={hymn.title}
          number={hymn.number}
          verses={hymn.lyrics.verses}
          chorus={hymn.lyrics.chorus || ''}
          isFavorite={isFavorite(hymn.id)}
          onFavoritePress={handleFavoriteToggle}
          fontSizeMultiplier={fontSizeMultiplier}
        />
      </View>

      {/* Navigation Controls at Bottom - Hidden when viewing from Favorites */}
      {!isFromFavorites && (
      <View style={[styles.bottomNav, isLandscape && styles.bottomNavLandscape]}>
        <Pressable
          disabled={!previousHymn}
          onPress={() => {
            if (previousHymn) {
              const params = playlistId ? { playlistId, source } : { source };
              router.replace({
                pathname: `/hymn/${previousHymn.id}`,
                params,
              });
            }
          }}
          style={[
            styles.navButton,
            !previousHymn && styles.navButtonDisabled,
          ]}
        >
          <View style={styles.navButtonText}>
            <Ionicons 
              name="chevron-back" 
              size={18} 
              color={previousHymn ? '#FFFFFF' : '#D1D5DB'}
              style={styles.navButtonIcon}
            />
            <Text style={styles.navButtonInnerText}>{previousHymn ? 'Previous' : ''}</Text>
          </View>
        </Pressable>

        <View style={styles.counter}>
          <View style={styles.counterText}>
            <Text style={styles.counterTextInner}>{currentIndex + 1} / {navigationHymns.length}</Text>
          </View>
        </View>

        <Pressable
          disabled={!nextHymn}
          onPress={() => {
            if (nextHymn) {
              const params = playlistId ? { playlistId, source } : { source };
              router.replace({
                pathname: `/hymn/${nextHymn.id}`,
                params,
              });
            }
          }}
          style={[
            styles.navButton,
            !nextHymn && styles.navButtonDisabled,
          ]}
        >
          <View style={styles.navButtonText}>
            <Text style={styles.navButtonInnerText}>{nextHymn ? 'Next' : ''}</Text>
            <Ionicons 
              name="chevron-forward" 
              size={18} 
              color={nextHymn ? '#FFFFFF' : '#D1D5DB'}
              style={styles.navButtonIcon}
            />
          </View>
        </Pressable>
      </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    gap: 12,
  },
  topBarLandscape: {
    paddingVertical: 8,
  },
  backButton: {
    paddingHorizontal: 8,
    paddingVertical: 6,
    minWidth: 44,
  },
  backButtonText: {
    color: '#1E40AF',
    fontSize: 12,
    fontWeight: '600',
  },
  navTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
  },
  navTitleLandscape: {
    fontSize: 14,
  },
  zoomContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    paddingHorizontal: 8,
    gap: 4,
    minWidth: 100,
    justifyContent: 'center',
  },
  zoomButton: {
    width: 32,
    height: 32,
    borderRadius: 6,
    backgroundColor: '#1E40AF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  zoomButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  zoomLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1F2937',
    minWidth: 35,
    textAlign: 'center',
  },
  contentContainer: {
    flex: 1,
  },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 12,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
    gap: 12,
  },
  bottomNavLandscape: {
    paddingVertical: 8,
  },
  navButton: {
    flex: 1,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: '#1E40AF',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 1,
  },
  navButtonDisabled: {
    backgroundColor: '#E5E7EB',
    opacity: 0.6,
  },
  navButtonText: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
  },
  navButtonIcon: {
    marginHorizontal: 2,
  },
  navButtonInnerText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '600',
  },
  counter: {
    flex: 0.8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  counterText: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#F3F4F6',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  counterTextInner: {
    color: '#1F2937',
    fontSize: 13,
    fontWeight: '600',
  },
  notFoundContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  notFoundText: {
    fontSize: 16,
    color: '#6B7280',
    marginTop: 12,
  },
});
