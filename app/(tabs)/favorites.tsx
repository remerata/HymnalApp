import { TopNavBar } from '@/components/TopNavBar';
import { useFavorites } from '@/hooks/useFavorites';
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function FavoritesScreen() {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const numColumns = width > 768 ? 3 : width > 480 ? 2 : 1;
  const { favorites, loading, toggleFavorite, clearFavorites } = useFavorites();
  const router = useRouter();
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [isClearing, setIsClearing] = useState(false);

  const favoriteHymns = (favorites || [])
    .sort((a, b) => (a?.hymnNumber || 0) - (b?.hymnNumber || 0));

  const handleClearAll = () => {
    setShowClearConfirm(true);
  };

  const confirmClearAll = async () => {
    setIsClearing(true);
    try {
      await clearFavorites();
      setShowClearConfirm(false);
    } catch (error) {
      console.error('Error clearing favorites:', error);
    } finally {
      setIsClearing(false);
    }
  };

  const handleHymnPress = (hymnId: number) => {
    router.push({
      pathname: `/hymn/${hymnId}`,
      params: { source: 'favorites' },
    });
  };

  if (loading) {
    return (
      <View
        style={[
          styles.container,
          { paddingTop: insets.top },
        ]}
      >
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Loading...</Text>
        </View>
      </View>
    );
  }

  return (
    <View
      style={[
        styles.container,
        { paddingTop: insets.top },
      ]}
    >
      {/* Top Navigation Bar */}
      <TopNavBar />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <Text style={styles.titleText}>❤️ Favorites</Text>
          <Text style={styles.subtitle}>{favoriteHymns.length} hymns bookmarked</Text>
        </View>
        {favoriteHymns.length > 0 && (
          <Pressable
            onPress={handleClearAll}
            style={styles.clearButton}
          >
            <Text style={styles.clearButtonText}>Clear All</Text>
          </Pressable>
        )}
      </View>

      {/* Favorites Grid/List */}
      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.contentContainer}
      >
        {favoriteHymns.length > 0 ? (
          <View style={styles.gridContainer}>
            {favoriteHymns.map((hymn, index) => (
              <Pressable
                key={hymn?.id}
                onPress={() => handleHymnPress(hymn?.hymnId || 0)}
                style={styles.favoriteCard}
              >
                <View
                  style={styles.cardContent}
                >
                  <View style={styles.glowBorder} />
                  <View style={styles.numberBadge}>
                    <Text style={styles.number}>{hymn?.hymnNumber}</Text>
                  </View>
                  <Text style={styles.cardTitle}>{hymn?.title}</Text>
                  <Text style={styles.cardCategory}>{hymn?.firstLine}</Text>
                  <Text style={styles.favoriteIcon}>❤️</Text>
                </View>
              </Pressable>
            ))}
          </View>
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>💫</Text>
            <Text style={styles.emptyTitle}>No Favorites Yet</Text>
            <Text style={styles.emptyText}>
              Tap the heart icon on any hymn to add it to your favorites
            </Text>
            <Text style={styles.emptySubtext}>
              Your bookmarked hymns will appear here
            </Text>
          </View>
        )}
      </ScrollView>

      {/* Clear All Confirmation Modal */}
      <Modal
        visible={showClearConfirm}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowClearConfirm(false)}
      >
        <View style={styles.clearModalOverlay}>
          <View style={styles.clearConfirmDialog}>
            <Text style={styles.clearConfirmTitle}>Clear All Favorites?</Text>
            <Text style={styles.clearConfirmMessage}>
              Are you sure you want to remove all favorites? This action cannot be undone.
            </Text>
            
            <View style={styles.clearButtonsContainer}>
              <Pressable
                onPress={() => setShowClearConfirm(false)}
                disabled={isClearing}
                style={({ pressed }) => [
                  styles.clearCancelButton,
                  { opacity: pressed ? 0.7 : 1 }
                ]}
              >
                <Text style={styles.clearCancelText}>Cancel</Text>
              </Pressable>
              
              <Pressable
                onPress={confirmClearAll}
                disabled={isClearing}
                style={({ pressed }) => [
                  styles.clearDestructiveButton,
                  { opacity: isClearing ? 0.5 : pressed ? 0.8 : 1 }
                ]}
              >
                <Text style={styles.clearDestructiveText}>
                  {isClearing ? 'Clearing...' : 'Clear All'}
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  headerContent: {
    flex: 1,
  },
  titleText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E40AF',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 13,
    color: '#64748B',
  },
  clearButton: {
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: '#DC2626',
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 1,
  },
  clearButtonText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
  },
  scrollView: {
    flex: 1,
  },
  contentContainer: {
    paddingHorizontal: 12,
    paddingVertical: 16,
  },
  gridContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  favoriteCard: {
    width: '48%',
    marginBottom: 16,
  },
  cardContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    borderLeftWidth: 4,
    borderLeftColor: '#1E40AF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
    position: 'relative',
  },
  glowBorder: {
    display: 'none',
  },
  numberBadge: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F3F4F6',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  number: {
    color: '#1E40AF',
    fontSize: 16,
    fontWeight: '700',
  },
  cardTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 8,
    lineHeight: 18,
  },
  cardCategory: {
    fontSize: 11,
    fontWeight: '600',
    color: '#6B7280',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginBottom: 8,
  },
  favoriteIcon: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    fontSize: 24,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 80,
  },
  emptyIcon: {
    fontSize: 64,
    marginBottom: 16,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 8,
  },
  emptyText: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 4,
  },
  emptySubtext: {
    fontSize: 12,
    color: '#9CA3AF',
    textAlign: 'center',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 16,
    color: '#6B7280',
  },
  clearModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  clearConfirmDialog: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    width: '85%',
    maxWidth: 320,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  clearConfirmTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 12,
  },
  clearConfirmMessage: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 20,
    lineHeight: 20,
  },
  clearButtonsContainer: {
    flexDirection: 'row',
    gap: 12,
    justifyContent: 'flex-end',
  },
  clearCancelButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: '#F3F4F6',
  },
  clearCancelText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B7280',
  },
  clearDestructiveButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: '#DC2626',
  },
  clearDestructiveText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
