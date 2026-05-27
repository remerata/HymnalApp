import { db } from '@/config/firebase';
import { useHymns } from '@/hooks/useHymns';
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
    arrayUnion,
    doc,
    onSnapshot,
    updateDoc
} from 'firebase/firestore';
import { useEffect, useMemo, useRef, useState } from 'react';
import { BsCheckCircleFill } from 'react-icons/bs';
import {
    FaArrowLeft,
    FaBook,
    FaPlus,
    FaSearch,
    FaTimes,
} from 'react-icons/fa';
import {
    ActivityIndicator,
    Animated,
    FlatList,
    Modal,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
    useWindowDimensions,
} from 'react-native';
import DraggableFlatList from 'react-native-draggable-flatlist';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

interface PlaylistSong {
  hymnId: number;
  hymnNumber: number;
  title: string;
  firstLine: string;
  order: number;
}

interface Hymn {
  id: number;
  number: number;
  title: string;
  firstLine: string;
}

interface RemoveConfirm {
  song: PlaylistSong;
}

export default function PlaylistDetailScreen() {
  const router = useRouter();
  const { id: playlistId, name: playlistName } = useLocalSearchParams();
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const { hymns: allHymns, loading: hymnsLoading } = useHymns();

  const [songs, setSongs] = useState<PlaylistSong[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [addedHymnIds, setAddedHymnIds] = useState<number[]>([]);
  const [removeConfirm, setRemoveConfirm] = useState<RemoveConfirm | null>(null);
  const [isRemoving, setIsRemoving] = useState(false);

  const containerAnimRef = useRef(new Animated.Value(0)).current;

  // Real-time listener for playlist songs
  useEffect(() => {
    if (!playlistId || typeof playlistId !== 'string') return;

    const unsubscribe = onSnapshot(
      doc(db, 'playlists', playlistId),
      (snapshot) => {
        if (snapshot.exists()) {
          const data = snapshot.data();
          const playlistSongs: PlaylistSong[] = (data.songs || []).map(
            (song: any, index: number) => ({
              ...song,
              order: index,
            })
          );
          setSongs(playlistSongs);
          setAddedHymnIds(playlistSongs.map((s) => s.hymnId));
        }
        setLoading(false);

        // Animate in
        Animated.timing(containerAnimRef, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }).start();
      },
      (error) => {
        console.error('Error fetching playlist:', error);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [playlistId]);

  const filteredHymns = useMemo(() => {
    const query = searchQuery.toLowerCase();
    return allHymns.filter(
      (hymn) =>
        hymn.title.toLowerCase().includes(query) ||
        hymn.number.toString().includes(query) ||
        hymn.firstLine.toLowerCase().includes(query)
    );
  }, [searchQuery, allHymns]);

  const handleAddHymn = async (hymn: Hymn) => {
    if (!playlistId || typeof playlistId !== 'string') return;
    if (addedHymnIds.includes(hymn.id)) return;

    try {
      await updateDoc(doc(db, 'playlists', playlistId), {
        songs: arrayUnion({
          hymnId: hymn.id,
          hymnNumber: hymn.number,
          title: hymn.title,
          firstLine: hymn.firstLine,
        }),
      });

      // Animate the checkmark
      Animated.sequence([
        Animated.timing(containerAnimRef, {
          toValue: 0.95,
          duration: 100,
          useNativeDriver: true,
        }),
        Animated.timing(containerAnimRef, {
          toValue: 1,
          duration: 100,
          useNativeDriver: true,
        }),
      ]).start();
    } catch (error) {
      Alert.alert('Error', 'Failed to add hymn to playlist');
    }
  };

  const handleRemoveHymn = async (hymnToRemove: PlaylistSong) => {
    setRemoveConfirm({ song: hymnToRemove });
  };

  const confirmRemoveHymn = async () => {
    if (!removeConfirm) return;
    
    setIsRemoving(true);
    try {
      const updatedSongs = songs.filter(
        (song) => song.hymnId !== removeConfirm.song.hymnId
      );

      const songsToSave = updatedSongs.map((song) => ({
        hymnId: song.hymnId,
        hymnNumber: song.hymnNumber,
        title: song.title,
        firstLine: song.firstLine,
      }));

      await updateDoc(doc(db, 'playlists', playlistId as string), {
        songs: songsToSave,
      });
      setRemoveConfirm(null);
    } catch (error) {
      console.error('Error removing hymn:', error);
    } finally {
      setIsRemoving(false);
    }
  };

  const handleReorderSongs = async (newOrder: PlaylistSong[]) => {
    if (!playlistId || typeof playlistId !== 'string') return;

    setSongs(newOrder);

    try {
      const reorderedSongs = newOrder.map((song) => ({
        hymnId: song.hymnId,
        hymnNumber: song.hymnNumber,
        title: song.title,
        firstLine: song.firstLine,
      }));

      await updateDoc(doc(db, 'playlists', playlistId), {
        songs: reorderedSongs,
      });
    } catch (error) {
      Alert.alert('Error', 'Failed to reorder songs');
    }
  };

  const handleSongPress = (hymn: PlaylistSong) => {
    router.push({
      pathname: `/hymn/${hymn.hymnId}`,
      params: { playlistId, source: 'advance' },
    });
  };

  const renderSongItem = ({
    item,
    index,
    drag,
    isActive,
  }: {
    item: PlaylistSong;
    index: number;
    drag: () => void;
    isActive: boolean;
  }) => {
    // Ensure index is valid (handle NaN or undefined)
    const displayIndex = typeof index === 'number' && !isNaN(index) ? index + 1 : item.order + 1;
    
    return (
      <View
        style={[
          styles.songItem,
          {
            backgroundColor: isActive ? '#F5F5F5' : '#FFFFFF',
            opacity: isActive ? 0.8 : 1,
          },
        ]}
      >
        <Pressable
          onPress={() => handleSongPress(item)}
          onLongPress={drag}
          disabled={isActive}
          style={styles.songPressable}
        >
          <View style={styles.songOrderBadge}>
            <Text style={styles.songOrderText}>{displayIndex.toString()}</Text>
          </View>

          <View style={styles.songInfo}>
            <Text style={styles.songNumber}>#{item.hymnNumber}</Text>
            <Text style={styles.songTitle}>{item.title}</Text>
            <Text style={styles.songFirstLine}>{item.firstLine}</Text>
          </View>
        </Pressable>

        <Pressable
          onPress={() => handleRemoveHymn(item)}
          style={({ pressed }) => [
            styles.removeButton,
            {
              opacity: pressed ? 0.6 : 1,
            },
          ]}
        >
          <FaTimes size={16} color="#D32F2F" />
        </Pressable>
      </View>
    );
  };

  const containerOpacity = containerAnimRef.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 1],
  });

  return (
    <Animated.View
      style={[
        styles.container,
        {
          paddingTop: insets.top,
          paddingBottom: insets.bottom,
          opacity: containerOpacity,
        },
      ]}
    >
      {/* Header */}
      <View style={styles.header}>
        <Pressable
          onPress={() => router.back()}
          style={({ pressed }) => [
            styles.backButton,
            {
              opacity: pressed ? 0.6 : 1,
            },
          ]}
        >
          <FaArrowLeft size={20} color="#C9A84C" />
        </Pressable>

        <Text style={styles.headerTitle}>{playlistName}</Text>

        <Pressable
          onPress={() => setShowAddModal(true)}
          style={({ pressed }) => [
            styles.addButton,
            {
              opacity: pressed ? 0.8 : 1,
            },
          ]}
        >
          <FaPlus size={16} color="#FFFFFF" />
          <Text style={styles.addButtonText}>Add Hymn</Text>
        </Pressable>
      </View>

      {/* Content */}
      {loading ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#C9A84C" />
          <Text style={styles.loadingText}>Loading playlist...</Text>
        </View>
      ) : songs.length === 0 ? (
        <View style={styles.emptyContainer}>
          <FaBook size={48} color="#C9A84C" />
          <Text style={styles.emptyTitle}>No Hymns Added Yet</Text>
          <Text style={styles.emptySubtext}>
            Tap "Add Hymn" to start building this playlist
          </Text>
        </View>
      ) : (
        <DraggableFlatList
          data={songs}
          keyExtractor={(item, index) => `${item.hymnId}-${index}`}
          renderItem={renderSongItem}
          onDragEnd={({ data }) => handleReorderSongs(data)}
          scrollEnabled={true}
          contentContainerStyle={styles.listContent}
        />
      )}

      {/* Add Hymn Modal */}
      <Modal
        visible={showAddModal}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setShowAddModal(false)}
      >
        <View style={styles.modalOverlay}>
          <Animated.View style={[styles.modalContent, {}]}>
            {/* Modal Header */}
            <View style={styles.modalHeader}>
              <View style={styles.handleBar} />
              <View style={styles.modalHeaderContent}>
                <Text style={styles.modalTitle}>Add Hymns</Text>
                <Pressable
                  onPress={() => setShowAddModal(false)}
                  style={({ pressed }) => [
                    styles.modalCloseButton,
                    {
                      opacity: pressed ? 0.6 : 1,
                    },
                  ]}
                >
                  <FaTimes size={18} color="#C9A84C" />
                </Pressable>
              </View>
            </View>

            {/* Search Bar */}
            <View style={styles.searchContainer}>
              <FaSearch size={16} color="#C9A84C" />
              <TextInput
                style={styles.searchInput}
                placeholder="Search by number or title..."
                placeholderTextColor="#CCCCCC"
                value={searchQuery}
                onChangeText={setSearchQuery}
              />
            </View>

            {/* Results List */}
            <FlatList
              data={filteredHymns}
              keyExtractor={(item) => `${item.id}`}
              renderItem={({ item: hymn }) => {
                const isAdded = addedHymnIds.includes(hymn.id);
                return (
                  <Pressable
                    onPress={() => {
                      if (!isAdded) {
                        handleAddHymn(hymn);
                      }
                    }}
                    style={({ pressed }) => [
                      styles.hymnResultItem,
                      {
                        opacity: isAdded ? 0.5 : pressed ? 0.7 : 1,
                        backgroundColor: isAdded ? '#F5F5F5' : '#FFFFFF',
                      },
                    ]}
                    disabled={isAdded}
                  >
                    <View style={styles.resultInfo}>
                      <Text style={styles.resultNumber}>#{hymn.number}</Text>
                      <View style={styles.resultTextContainer}>
                        <Text style={styles.resultTitle}>{hymn.title}</Text>
                        <Text style={styles.resultFirstLine}>{hymn.firstLine}</Text>
                      </View>
                    </View>

                    <View style={styles.resultCheckmark}>
                      {isAdded ? (
                        <BsCheckCircleFill size={20} color="#C9A84C" />
                      ) : (
                        <View style={styles.emptyCheckmark} />
                      )}
                    </View>
                  </Pressable>
                );
              }}
              scrollEnabled={true}
              contentContainerStyle={styles.resultsListContent}
              showsVerticalScrollIndicator={false}
            />

            {/* Done Button */}
            <View style={styles.modalFooter}>
              <Pressable
                onPress={() => setShowAddModal(false)}
                style={({ pressed }) => [
                  styles.doneButton,
                  {
                    opacity: pressed ? 0.85 : 1,
                  },
                ]}
              >
                <Text style={styles.doneButtonText}>
                  Done ({addedHymnIds.length} added)
                </Text>
              </Pressable>
            </View>
          </Animated.View>
        </View>
      </Modal>

      {/* Remove Hymn Confirmation Modal */}
      <Modal
        visible={removeConfirm !== null}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setRemoveConfirm(null)}
      >
        <View style={styles.removeModalOverlay}>
          <View style={styles.removeConfirmDialog}>
            <Text style={styles.removeConfirmTitle}>Remove Hymn?</Text>
            <Text style={styles.removeConfirmMessage}>
              Remove "{removeConfirm?.song.title}" from this playlist?
            </Text>
            
            <View style={styles.removeButtonsContainer}>
              <Pressable
                onPress={() => setRemoveConfirm(null)}
                disabled={isRemoving}
                style={({ pressed }) => [
                  styles.removeCancelButton,
                  { opacity: pressed ? 0.7 : 1 }
                ]}
              >
                <Text style={styles.removeCancelText}>Cancel</Text>
              </Pressable>
              
              <Pressable
                onPress={confirmRemoveHymn}
                disabled={isRemoving}
                style={({ pressed }) => [
                  styles.removeDestructiveButton,
                  { opacity: isRemoving ? 0.5 : pressed ? 0.8 : 1 }
                ]}
              >
                <Text style={styles.removeDestructiveText}>
                  {isRemoving ? 'Removing...' : 'Remove'}
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  backButton: {
    width: 44,
    height: 44,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: -12,
  },
  headerTitle: {
    flex: 1,
    fontSize: 16,
    fontWeight: '700',
    color: '#C9A84C',
    textAlign: 'center',
    marginHorizontal: 8,
  },
  addButton: {
    flexDirection: 'row',
    backgroundColor: '#C9A84C',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    alignItems: 'center',
    gap: 6,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
    fontSize: 12,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  loadingText: {
    color: '#666666',
    fontSize: 14,
    fontWeight: '500',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  emptySubtext: {
    fontSize: 13,
    color: '#666666',
    textAlign: 'center',
    paddingHorizontal: 32,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  songItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 12,
    marginVertical: 6,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    borderLeftWidth: 4,
    borderLeftColor: '#C9A84C',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  songPressable: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  songOrderBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#C9A84C',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  songOrderText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 13,
  },
  songInfo: {
    flex: 1,
  },
  songNumber: {
    fontSize: 13,
    fontWeight: '700',
    color: '#C9A84C',
    marginBottom: 2,
  },
  songTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 2,
  },
  songFirstLine: {
    fontSize: 12,
    color: '#666666',
  },
  removeButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#FFEBEE',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '90%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 10,
  },
  modalHeader: {
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    paddingTop: 12,
    paddingBottom: 14,
  },
  handleBar: {
    width: 40,
    height: 4,
    backgroundColor: '#CCCCCC',
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 12,
  },
  modalHeaderContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  modalCloseButton: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginVertical: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: '#FAFAFA',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#1A1A1A',
  },
  resultsListContent: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  hymnResultItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 12,
    marginVertical: 4,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    borderLeftWidth: 3,
    borderLeftColor: '#C9A84C',
  },
  resultInfo: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  resultNumber: {
    fontSize: 13,
    fontWeight: '700',
    color: '#C9A84C',
    minWidth: 30,
  },
  resultTextContainer: {
    flex: 1,
  },
  resultTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 2,
  },
  resultFirstLine: {
    fontSize: 12,
    color: '#666666',
  },
  resultCheckmark: {
    marginLeft: 8,
  },
  emptyCheckmark: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: '#E0E0E0',
  },
  modalFooter: {
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  doneButton: {
    backgroundColor: '#C9A84C',
    borderRadius: 10,
    paddingVertical: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  doneButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  removeModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  removeConfirmDialog: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 24,
    width: '85%',
    maxWidth: 320,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  removeConfirmTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 12,
  },
  removeConfirmMessage: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 20,
    lineHeight: 20,
  },
  removeButtonsContainer: {
    flexDirection: 'row',
    gap: 12,
    justifyContent: 'flex-end',
  },
  removeCancelButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: '#F5F5F5',
  },
  removeCancelText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666666',
  },
  removeDestructiveButton: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: '#D32F2F',
  },
  removeDestructiveText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
});
