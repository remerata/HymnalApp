import { HymnCard } from '@/components/HymnCard';
import { TopNavBar } from '@/components/TopNavBar';
import { useHymns } from '@/hooks/useHymns';
import { useRouter } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Animated,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function HomeScreen() {
  const { hymns: allHymns, loading } = useHymns();
  const [searchText, setSearchText] = useState('');
  const [filteredHymns, setFilteredHymns] = useState(allHymns);
  const { width } = useWindowDimensions();
  const isTablet = width > 768;
  const searchInputRef = useRef(null);
  const searchContainerRef = useRef(null);
  const searchScaleAnim = useRef(new Animated.Value(0.95)).current;
  const searchBorderAnim = useRef(new Animated.Value(1)).current;
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const handleScroll = (event: any) => {
    // Scroll tracking for future enhancements
  };

  // Update filtered hymns when allHymns changes or when search text changes
  useEffect(() => {
    // allHymns is already filtered for admin-added hymns from the hook
    if (searchText.trim() === '') {
      setFilteredHymns(allHymns);
    } else {
      const query = searchText.toLowerCase();
      setFilteredHymns(
        allHymns.filter(
          hymn =>
            hymn.title.toLowerCase().includes(query) ||
            hymn.firstLine.toLowerCase().includes(query) ||
            hymn.number.toString().includes(query)
        )
      );
    }
  }, [allHymns, searchText]);

  const handleSearch = (text: string) => {
    setSearchText(text);
  };

  const handleSearchFocus = () => {
    Animated.parallel([
      Animated.timing(searchScaleAnim, {
        toValue: 1.02,
        duration: 200,
        useNativeDriver: false,
      }),
      Animated.timing(searchBorderAnim, {
        toValue: 2,
        duration: 200,
        useNativeDriver: false,
      }),
    ]).start();

    // Shadow animation handled by Animated API
  };

  const handleSearchBlur = () => {
    Animated.parallel([
      Animated.timing(searchScaleAnim, {
        toValue: 0.95,
        duration: 200,
        useNativeDriver: false,
      }),
      Animated.timing(searchBorderAnim, {
        toValue: 1,
        duration: 200,
        useNativeDriver: false,
      }),
    ]).start();
  };

  const handleHymnPress = (hymnId: number) => {
    router.push(`/hymn/${hymnId}?source=home`);
  };

  return (
    <View
      style={[
        styles.container,
        { paddingTop: insets.top },
      ]}
    >
      {/* Top Navigation Bar */}
      <TopNavBar />

      {/* Search Bar */}
      <Animated.View
        ref={searchContainerRef}
        style={[
          styles.searchContainer,
          {
            transform: [{ scale: searchScaleAnim }],
            borderWidth: searchBorderAnim,
          },
        ]}
      >
        <Text style={styles.searchIconContainer}>
          🔍
        </Text>
        <TextInput
          ref={searchInputRef}
          style={styles.searchInput}
          placeholder="Search hymns..."
          placeholderTextColor="#D1D5DB"
          value={searchText}
          onChangeText={handleSearch}
          onFocus={handleSearchFocus}
          onBlur={handleSearchBlur}
        />
      </Animated.View>

      {/* Hymn Cards List */}
      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#1a237e" />
          <Text style={styles.loadingText}>Loading hymns...</Text>
        </View>
      ) : filteredHymns.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyTitle}>No admin hymns yet</Text>
          <Text style={styles.emptyText}>Admin will add hymns here soon</Text>
        </View>
      ) : (
        <ScrollView
          style={styles.scrollView}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.contentContainer}
          onScroll={handleScroll}
          scrollEventThrottle={16}
        >
          {filteredHymns.map((hymn, index) => (
            <Animated.View
              key={hymn.id}
              onTouchEnd={() => handleHymnPress(hymn.id)}
            >
              <HymnCard
                title={hymn.title}
                firstLine={hymn.firstLine}
                index={index}
                onPress={() => handleHymnPress(hymn.id)}
              />
            </Animated.View>
          ))}
        </ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginVertical: 12,
    paddingHorizontal: 14,
    backgroundColor: '#F3F4F6',
    borderRadius: 10,
    borderColor: '#E5E7EB',
    borderWidth: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  searchIconContainer: {
    fontSize: 16,
    marginRight: 10,
    color: '#9CA3AF',
  },
  searchInput: {
    flex: 1,
    paddingVertical: 11,
    fontSize: 15,
    color: '#1F2937',
  },
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    paddingVertical: 8,
    paddingBottom: 32,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 32,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 15,
    color: '#6B7280',
    fontWeight: '500',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  emptyTitle: {
    fontSize: 17,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 8,
    textAlign: 'center',
  },
  emptyText: {
    fontSize: 14,
    color: '#9CA3AF',
    textAlign: 'center',
  },
});
