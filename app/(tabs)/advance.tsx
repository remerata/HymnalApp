import { TopNavBar } from '@/components/TopNavBar';
import { db } from '@/config/firebase';
import { useRouter } from 'expo-router';
import {
    collection,
    deleteDoc,
    doc,
    onSnapshot,
    orderBy,
    query,
} from 'firebase/firestore';
import { useEffect, useRef, useState } from 'react';
import { FaChevronRight, FaTrash } from 'react-icons/fa';
import {
    Animated,
    Modal,
    Pressable,
    StyleSheet,
    Text,
    View,
    useWindowDimensions
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface Playlist {
  id: string;
  name: string;
  serviceDate: string;
  createdAt: any;
  songs: any[];
}

interface DeleteConfirm {
  playlistId: string;
  playlistName: string;
}

export default function AdvanceScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const isTablet = width > 768;

  const [playlists, setPlaylists] = useState<Playlist[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteConfirm, setDeleteConfirm] = useState<DeleteConfirm | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const containerAnimRefs = useRef<Animated.Value[]>([]);

  // Real-time listener for playlists
  useEffect(() => {
    const q = query(collection(db, 'playlists'), orderBy('createdAt', 'desc'));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const playlistsData: Playlist[] = [];
        snapshot.forEach((doc) => {
          playlistsData.push({
            id: doc.id,
            ...doc.data(),
          } as Playlist);
        });
        setPlaylists(playlistsData);
        setLoading(false);

        // Initialize animation refs for each playlist
        containerAnimRefs.current = playlistsData.map(
          () => new Animated.Value(0)
        );

        // Stagger animation for cards
        playlistsData.forEach((_, index) => {
          Animated.timing(containerAnimRefs.current[index], {
            toValue: 1,
            duration: 300,
            delay: index * 100,
            useNativeDriver: true,
          }).start();
        });
      },
      (error) => {
        console.error('Error fetching playlists:', error);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  const handleAddPlaylist = () => {
    router.push('/create-playlist');
  };

  const handlePlaylistPress = (playlist: Playlist) => {
    router.push({
      pathname: '/playlist/[id]',
      params: { id: playlist.id, name: playlist.name },
    });
  };

  const handleDeletePlaylist = (playlistId: string, playlistName: string) => {
    setDeleteConfirm({ playlistId, playlistName });
  };

  const confirmDelete = async () => {
    if (!deleteConfirm) return;
    
    setIsDeleting(true);
    try {
      await deleteDoc(doc(db, 'playlists', deleteConfirm.playlistId));
      setDeleteConfirm(null);
    } catch (error) {
      console.error('Error deleting playlist:', error);
    } finally {
      setIsDeleting(false);
    }
  };

  const formatDate = (timestamp: any) => {
    if (!timestamp) return '';
    const date =
      timestamp.toDate?.() || new Date(timestamp);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const renderPlaylistCard = ({
    item,
    index,
  }: {
    item: Playlist;
    index: number;
  }) => {
    const animValue = containerAnimRefs.current[index] || new Animated.Value(1);

    const animatedStyle = {
      opacity: animValue,
      transform: [
        {
          translateY: animValue.interpolate({
            inputRange: [0, 1],
            outputRange: [20, 0],
          }),
        },
      ],
    };

    return (
      <Animated.View style={animatedStyle}>
        <View style={styles.playlistCard}>
          <Pressable
            onPress={() => handlePlaylistPress(item)}
            style={({ pressed }) => [
              styles.playlistPressable,
              {
                opacity: pressed ? 0.7 : 1,
              },
            ]}
          >
            <View style={styles.playlistContent}>
              <View style={styles.playlistInfo}>
                <Text style={styles.playlistName}>{item.name}</Text>
                <Text style={styles.playlistMeta}>
                  🎵 {item.songs?.length || 0} hymns
                </Text>
                <Text style={styles.playlistDate}>
                  📅 {formatDate(item.createdAt)}
                </Text>
              </View>
              <View style={styles.playlistChevron}>
                <FaChevronRight size={18} color="#1E40AF" />
              </View>
            </View>
          </Pressable>

          <Pressable
            onPress={() => handleDeletePlaylist(item.id, item.name)}
            style={({ pressed }) => [
              styles.deleteButton,
              {
                opacity: pressed ? 0.6 : 1,
              },
            ]}
          >
            <FaTrash size={16} color="#D32F2F" />
          </Pressable>
        </View>
      </Animated.View>
    );
  };

  return (
    <View
      style={[
        styles.container,
        {
          paddingTop: insets.top,
          paddingBottom: insets.bottom,
        },
      ]}
    >
      {/* Top Navigation Bar */}
      <TopNavBar />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Our Playlists</Text>
        <Pressable
          onPress={handleAddPlaylist}
          style={({ pressed }) => [
            styles.addButton,
            {
              opacity: pressed ? 0.8 : 1,
            },
          ]}
        >
          <Text style={styles.addButtonText}>+ Add Playlist</Text>
        </Pressable>
      </View>

      {/* Content */}
      {loading ? (
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Loading playlists...</Text>
        </View>
      ) : playlists.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyTitle}>No Playlists Yet</Text>
          <Text style={styles.emptySubtext}>
            Tap "+ Add Playlist" to create your first playlist
          </Text>
        </View>
      ) : (
        <Animated.FlatList
          data={playlists}
          keyExtractor={(item) => item.id}
          renderItem={renderPlaylistCard}
          scrollEnabled={true}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      )}

      {/* Delete Confirmation Modal */}
      <Modal
        visible={deleteConfirm !== null}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setDeleteConfirm(null)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.confirmDialog}>
            <Text style={styles.confirmTitle}>Delete Playlist?</Text>
            <Text style={styles.confirmMessage}>
              Are you sure you want to delete "{deleteConfirm?.playlistName}"? This action cannot be undone.
            </Text>
            
            <View style={styles.confirmButtonsContainer}>
              <Pressable
                onPress={() => setDeleteConfirm(null)}
                disabled={isDeleting}
                style={({ pressed }) => [
                  styles.cancelConfirmButton,
                  { opacity: pressed ? 0.7 : 1 }
                ]}
              >
                <Text style={styles.cancelConfirmText}>Cancel</Text>
              </Pressable>
              
              <Pressable
                onPress={confirmDelete}
                disabled={isDeleting}
                style={({ pressed }) => [
                  styles.deleteConfirmButton,
                  { opacity: isDeleting ? 0.5 : pressed ? 0.8 : 1 }
                ]}
              >
                <Text style={styles.deleteConfirmText}>
                  {isDeleting ? 'Deleting...' : 'Delete'}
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
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1F2937',
  },
  addButton: {
    flexDirection: 'row',
    backgroundColor: '#1E40AF',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 10,
    alignItems: 'center',
    gap: 6,
    shadowColor: '#1E40AF',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 2,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 13,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  loadingText: {
    color: '#6B7280',
    fontSize: 14,
    fontWeight: '500',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 16,
  },
  emptyIcon: {
    marginBottom: 8,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
  },
  emptySubtext: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    paddingHorizontal: 32,
    lineHeight: 20,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  playlistCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    marginVertical: 8,
    paddingHorizontal: 14,
    paddingVertical: 14,
    borderLeftWidth: 4,
    borderLeftColor: '#1E40AF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 2,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  playlistPressable: {
    flex: 1,
  },
  deleteButton: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: '#FEE2E2',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 1,
  },
  playlistContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  playlistInfo: {
    flex: 1,
  },
  playlistName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 6,
  },
  playlistMeta: {
    fontSize: 13,
    color: '#6B7280',
    marginBottom: 4,
  },
  playlistDate: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  playlistChevron: {
    marginLeft: 12,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  confirmDialog: {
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
  confirmTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1F2937',
    marginBottom: 12,
  },
  confirmMessage: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 20,
    lineHeight: 20,
  },
  confirmButtonsContainer: {
    flexDirection: 'row',
    gap: 12,
    justifyContent: 'flex-end',
  },
  cancelConfirmButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: '#F3F4F6',
  },
  cancelConfirmText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B7280',
  },
  deleteConfirmButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: '#DC2626',
  },
  deleteConfirmText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});


