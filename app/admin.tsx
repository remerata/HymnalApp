/**
 * Admin Screen - Add, Edit, Delete and manage hymns
 * Password protected: admin password required
 */

import { db } from '@/config/firebase';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import { addDoc, collection, deleteDoc, doc, getDocs, query, updateDoc, where } from 'firebase/firestore';
import { useEffect, useRef, useState } from 'react';
import {
    Alert,
    Animated,
    FlatList,
    KeyboardAvoidingView,
    Modal,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const ADMIN_PASSWORD = 'HymnalAdmin123'; // Change this to your preferred admin password

interface AdminHymn {
  id: string;
  firestoreId: string;
  title: string;
  number: number;
  category: 'Praise' | 'Worship' | 'Opening' | 'Closing';
  firstLine: string;
  lyrics: {
    verses: string[];
    chorus?: string;
    bridge?: string;
  };
  addedByAdmin: boolean;
  createdAt: any;
}

interface LyricsSection {
  id: string;
  name: string;
  content: string;
}

interface NewHymn {
  title: string;
  number: string;
  category: 'Praise' | 'Worship' | 'Opening' | 'Closing';
  firstLine: string;
  lyricsSections: LyricsSection[];
}

type TabType = 'add' | 'manage' | 'view';

export default function AdminScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [adminPassword, setAdminPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeTab, setActiveTab] = useState<TabType>('add');
  
  const [newHymn, setNewHymn] = useState<NewHymn>({
    title: '',
    number: '',
    category: 'Praise',
    firstLine: '',
    lyricsSections: [],
  });

  const [sectionName, setSectionName] = useState('');
  const [sectionContent, setSectionContent] = useState('');

  const [adminHymns, setAdminHymns] = useState<AdminHymn[]>([]);
  const [editingHymn, setEditingHymn] = useState<AdminHymn | null>(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedHymn, setSelectedHymn] = useState<AdminHymn | null>(null);

  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, []);

  useEffect(() => {
    if (isAuthenticated && (activeTab === 'manage' || activeTab === 'view')) {
      loadAdminHymns();
    }
  }, [isAuthenticated, activeTab]);

  const loadAdminHymns = async () => {
    try {
      const adminHymnsSnapshot = await getDocs(
        query(collection(db, 'hymns'), where('addedByAdmin', '==', true))
      );

      const hymns = adminHymnsSnapshot.docs.map(doc => ({
        id: doc.data().id,
        firestoreId: doc.id,
        ...doc.data(),
      } as AdminHymn));

      setAdminHymns(hymns.sort((a, b) => a.number - b.number));
    } catch (error) {
      console.error('Error loading admin hymns:', error);
    }
  };

  const handleLogin = () => {
    if (adminPassword === ADMIN_PASSWORD) {
      setIsAuthenticated(true);
      setAdminPassword('');
    } else {
      Alert.alert('Error', 'Invalid admin password');
      setAdminPassword('');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setNewHymn({
      title: '',
      number: '',
      category: 'Praise',
      firstLine: '',
      lyricsSections: [],
    });
    setSectionName('');
    setSectionContent('');
  };

  const handleAddSection = () => {
    console.log('🔍 handleAddSection called');
    console.log('sectionName:', sectionName);
    console.log('sectionContent:', sectionContent);
    console.log('sectionName trimmed:', sectionName.trim());
    console.log('sectionContent trimmed:', sectionContent.trim());

    if (!sectionName.trim()) {
      console.warn('⚠️ Section name is empty');
      Alert.alert('Error', 'Please enter a section name (e.g., Verse One, Chorus, Bridge)');
      return;
    }
    if (!sectionContent.trim()) {
      console.warn('⚠️ Section content is empty');
      Alert.alert('Error', 'Please enter the lyrics for this section');
      return;
    }

    const newSection: LyricsSection = {
      id: Date.now().toString(),
      name: sectionName.trim(),
      content: sectionContent.trim(),
    };

    console.log('✅ New section created:', newSection);

    setNewHymn({
      ...newHymn,
      lyricsSections: [...newHymn.lyricsSections, newSection],
    });

    console.log('📝 Section added. Total sections:', newHymn.lyricsSections.length + 1);

    setSectionName('');
    setSectionContent('');
  };

  const handleRemoveSection = (sectionId: string) => {
    setNewHymn({
      ...newHymn,
      lyricsSections: newHymn.lyricsSections.filter(s => s.id !== sectionId),
    });
  };

  const handleAddHymn = async () => {
    console.log('📋 handleAddHymn called');
    console.log('Title:', newHymn.title);
    console.log('Sections:', newHymn.lyricsSections.length);

    if (!newHymn.title.trim()) {
      Alert.alert('Error', 'Please enter hymn title');
      return;
    }
    if (newHymn.lyricsSections.length === 0) {
      Alert.alert('Error', 'Please add at least one lyrics section (verse, chorus, etc.)');
      return;
    }

    setIsSubmitting(true);

    try {
      // Auto-generate hymn number (use timestamp or find next available)
      const hymnNumber = Math.floor(Date.now() / 1000) % 10000;
      console.log('📝 Adding hymn #' + hymnNumber + ': ' + newHymn.title);

      // Convert lyrics sections to structured format
      const verses: string[] = [];
      let chorus: string | undefined;
      let bridge: string | undefined;

      newHymn.lyricsSections.forEach(section => {
        const name = section.name.toLowerCase();
        if (name.includes('verse') || name.includes('stanza')) {
          verses.push(section.content);
        } else if (name.includes('chorus') || name.includes('refrain')) {
          chorus = section.content;
        } else if (name.includes('bridge') || name.includes('interlude')) {
          bridge = section.content;
        } else {
          // Treat other sections as verses by default
          verses.push(section.content);
        }
      });

      // Build lyrics object only with defined properties
      const lyricsObject: any = {
        verses: verses.length > 0 ? verses : [newHymn.lyricsSections[0].content],
      };
      
      // Only add optional fields if they have values
      if (chorus !== undefined) {
        lyricsObject.chorus = chorus;
      }
      if (bridge !== undefined) {
        lyricsObject.bridge = bridge;
      }

      const hymnData = {
        id: hymnNumber,
        number: hymnNumber,
        title: newHymn.title.trim(),
        category: newHymn.category,
        firstLine: newHymn.lyricsSections[0]?.content.split('\n')[0] || newHymn.title,
        lyrics: lyricsObject,
        createdAt: new Date(),
        addedByAdmin: true,
      };

      console.log('💾 Saving to Firestore:', hymnData);
      const docRef = await addDoc(collection(db, 'hymns'), hymnData);
      console.log('✅ Hymn saved successfully! Doc ID:', docRef.id);

      Alert.alert('Success', `Hymn "${newHymn.title}" added successfully!`);

      setNewHymn({
        title: '',
        number: '',
        category: 'Praise',
        firstLine: '',
        lyricsSections: [],
      });
      setSectionName('');
      setSectionContent('');

      loadAdminHymns();
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : String(error);
      const errorCode = error instanceof Error && 'code' in error ? (error as any).code : 'UNKNOWN_ERROR';
      console.error('❌ Error adding hymn:', errorMessage);
      console.error('Error code:', errorCode);
      console.error('Full error:', error);
      
      // Provide specific error messages based on error type
      let userMessage = `Failed to add hymn: ${errorMessage}`;
      if (errorCode === 'permission-denied') {
        userMessage = 'Permission denied. Check Firebase security rules.';
      } else if (errorCode === 'PERMISSION_DENIED') {
        userMessage = 'Permission denied. Check Firebase security rules.';
      } else if (errorMessage.includes('permission')) {
        userMessage = 'Permission denied. You may not have write access to the database.';
      }
      
      Alert.alert('Error', userMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEditHymn = (hymn: AdminHymn) => {
    setEditingHymn({
      ...hymn,
      lyrics: hymn.lyrics,
    });
    setShowEditModal(true);
  };

  const handleSaveEdit = async () => {
    if (!editingHymn) return;

    if (!editingHymn.title.trim()) {
      Alert.alert('Error', 'Please enter hymn title');
      return;
    }

    setIsSubmitting(true);

    try {
      // Filter out undefined values from lyrics
      const filteredLyrics = Object.fromEntries(
        Object.entries(editingHymn.lyrics).filter(([_, value]) => value !== undefined)
      );

      const updateData = {
        title: editingHymn.title.trim(),
        category: editingHymn.category,
        lyrics: filteredLyrics,
      };

      await updateDoc(doc(db, 'hymns', editingHymn.firestoreId), updateData);

      Alert.alert('Success', `Hymn "${editingHymn.title}" updated successfully!`);
      setShowEditModal(false);
      setEditingHymn(null);
      loadAdminHymns();
    } catch (error) {
      console.error('Error updating hymn:', error);
      Alert.alert('Error', 'Failed to update hymn. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteHymn = (hymn: AdminHymn) => {
    Alert.alert(
      'Delete Hymn',
      `Are you sure you want to delete "${hymn.title}"? This cannot be undone.`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          onPress: async () => {
            setIsSubmitting(true);
            try {
              await deleteDoc(doc(db, 'hymns', hymn.firestoreId));
              Alert.alert('Success', `Hymn "${hymn.title}" deleted successfully!`);
              loadAdminHymns();
            } catch (error) {
              console.error('Error deleting hymn:', error);
              Alert.alert('Error', 'Failed to delete hymn. Please try again.');
            } finally {
              setIsSubmitting(false);
            }
          },
          style: 'destructive',
        },
      ]
    );
  };

  if (!isAuthenticated) {
    return (
      <Animated.View
        style={[
          styles.container,
          { paddingTop: insets.top, opacity: fadeAnim },
        ]}
      >
        <View style={styles.loginContainer}>
          <View style={styles.loginIconContainer}>
            <Ionicons name="lock-closed" size={32} color="#1a237e" />
          </View>
          <Text style={styles.loginTitle}>Admin Access</Text>
          <Text style={styles.loginSubtitle}>Enter admin password</Text>

          <TextInput
            style={styles.passwordInput}
            placeholder="Admin password"
            placeholderTextColor="#999999"
            secureTextEntry
            value={adminPassword}
            onChangeText={setAdminPassword}
            editable={!isSubmitting}
          />

          <Pressable
            onPress={handleLogin}
            disabled={isSubmitting || !adminPassword.trim()}
            style={({ pressed }) => [
              styles.loginButton,
              (!adminPassword.trim() || isSubmitting) && styles.loginButtonDisabled,
              pressed && styles.loginButtonPressed,
            ]}
          >
            <Text style={styles.loginButtonText}>Login</Text>
          </Pressable>

          <View style={styles.infoBox}>
            <Text style={styles.infoText}>
              Admin panel for adding, editing, and managing hymns in the library.
            </Text>
          </View>
        </View>
      </Animated.View>
    );
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={[styles.container, { paddingTop: insets.top }]}
    >
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Admin Panel</Text>
        <Pressable
          onPress={handleLogout}
          style={({ pressed }) => [styles.logoutButton, pressed && styles.logoutButtonPressed]}
        >
          <Text style={styles.logoutButtonText}>Logout</Text>
        </Pressable>
      </View>

      {/* Tab Navigation */}
      <View style={styles.tabContainer}>
        {(['add', 'manage', 'view'] as const).map(tab => (
          <Pressable
            key={tab}
            onPress={() => setActiveTab(tab)}
            style={[
              styles.tab,
              activeTab === tab && styles.tabActive,
            ]}
          >
            <Text style={[
              styles.tabText,
              activeTab === tab && styles.tabTextActive,
            ]}>
              {tab === 'add' ? '➕ Add' : tab === 'manage' ? '✏️ Manage' : '👁️ View'}
            </Text>
          </Pressable>
        ))}
      </View>

      {/* Tab Content */}
      {activeTab === 'add' && (
        <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
          <View style={styles.formSection}>
            <Text style={styles.sectionTitle}>Add New Hymn</Text>

            {/* Hymn Title */}
            <View style={styles.formGroup}>
              <Text style={styles.label}>Hymn Title *</Text>
              <TextInput
                style={styles.input}
                placeholder="e.g., Amazing Grace"
                placeholderTextColor="#999999"
                value={newHymn.title}
                onChangeText={(text) => setNewHymn({ ...newHymn, title: text })}
                editable={!isSubmitting}
              />
            </View>

            {/* Lyrics Sections */}
            <View style={styles.formGroup}>
              <View style={styles.labelWithIcon}>
                <Ionicons name="document-text" size={18} color="#1a237e" style={{ marginRight: 8 }} />
                <Text style={styles.label}>Add Lyrics Sections *</Text>
              </View>
              <Text style={styles.helperText}>Add each section (verse, chorus, bridge, etc.) individually</Text>

              {/* Section Name Input */}
              <View style={{ marginTop: 12 }}>
                <Text style={styles.label}>Section Name</Text>
                <TextInput
                  style={styles.input}
                  placeholder="e.g., Verse One, Chorus, Bridge"
                  placeholderTextColor="#999999"
                  value={sectionName}
                  onChangeText={setSectionName}
                  editable={!isSubmitting}
                />
              </View>

              {/* Section Content Input */}
              <View style={{ marginTop: 12 }}>
                <Text style={styles.label}>Section Lyrics</Text>
                <TextInput
                  style={[styles.input, styles.textArea]}
                  placeholder="Enter the lyrics for this section"
                  placeholderTextColor="#999999"
                  multiline
                  numberOfLines={5}
                  value={sectionContent}
                  onChangeText={setSectionContent}
                  editable={!isSubmitting}
                  textAlignVertical="top"
                />
              </View>

              {/* Add Section Button */}
              <Pressable
                onPress={() => {
                  console.log('✋ Add Section button pressed!');
                  handleAddSection();
                }}
                disabled={false}
                style={({ pressed }) => [
                  styles.addSectionButton,
                  pressed && styles.addSectionButtonPressed,
                ]}
              >
                <View style={styles.addSectionButtonContent}>
                  <Ionicons name="add-circle" size={20} color="#ffffff" />
                  <Text style={styles.addSectionButtonText}>Add Section</Text>
                </View>
              </Pressable>
            </View>

            {/* Display Added Sections */}
            {newHymn.lyricsSections.length > 0 && (
              <View style={styles.formGroup}>
                <Text style={styles.label}>Added Sections ({newHymn.lyricsSections.length})</Text>
                {newHymn.lyricsSections.map((section, index) => (
                  <View key={section.id} style={styles.sectionItem}>
                    <View style={styles.sectionItemHeader}>
                      <Text style={styles.sectionItemIndex}>{index + 1}.</Text>
                      <Text style={styles.sectionItemName}>{section.name}</Text>
                      <Pressable
                        onPress={() => handleRemoveSection(section.id)}
                        style={styles.removeSectionButton}
                      >
                        <Ionicons name="close" size={18} color="#ffffff" />
                      </Pressable>
                    </View>
                    <Text style={styles.sectionItemContent} numberOfLines={2}>{section.content}</Text>
                  </View>
                ))}
              </View>
            )}

            {/* Done Button */}
            <Pressable
              onPress={handleAddHymn}
              disabled={isSubmitting}
              style={({ pressed }) => [
                styles.submitButton,
                isSubmitting && styles.submitButtonDisabled,
                pressed && styles.submitButtonPressed,
              ]}
            >
              <Text style={styles.submitButtonText}>
                {isSubmitting ? 'Adding Hymn...' : '✓ Done'}
              </Text>
            </Pressable>

            <View style={styles.infoBox}>
              <Text style={styles.infoText}>
                • Hymn Title is required{'\n'}
                • Add at least one section (verse, chorus, etc.){'\n'}
                • Sections with "verse" in the name become verses{'\n'}
                • Sections with "chorus" in the name become the chorus{'\n'}
              </Text>
            </View>
          </View>
        </ScrollView>
      )}

      {activeTab === 'manage' && (
        <View style={styles.scrollView}>
          {adminHymns.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>No admin hymns yet</Text>
              <Text style={styles.emptySubtext}>Add hymns in the "Add" tab</Text>
            </View>
          ) : (
            <FlatList
              data={adminHymns}
              keyExtractor={item => item.firestoreId}
              renderItem={({ item }) => (
                <View style={styles.hymnItem}>
                  <View style={styles.hymnInfo}>
                    <Text style={styles.hymnTitle}>{item.title}</Text>
                  </View>
                  <View style={styles.hymnActions}>
                    <Pressable
                      onPress={() => handleEditHymn(item)}
                      style={({ pressed }) => [styles.actionButton, styles.editButton, pressed && styles.buttonPressed]}
                    >
                      <Ionicons name="pencil" size={18} color="#ffffff" />
                    </Pressable>
                    <Pressable
                      onPress={() => handleDeleteHymn(item)}
                      style={({ pressed }) => [styles.actionButton, styles.deleteButton, pressed && styles.buttonPressed]}
                    >
                      <Ionicons name="trash" size={18} color="#ffffff" />
                    </Pressable>
                  </View>
                </View>
              )}
              contentContainerStyle={styles.listContent}
            />
          )}
        </View>
      )}

      {activeTab === 'view' && (
        <View style={styles.scrollView}>
          {adminHymns.length === 0 ? (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>No admin hymns yet</Text>
            </View>
          ) : (
            <FlatList
              data={adminHymns}
              keyExtractor={item => item.firestoreId}
              renderItem={({ item }) => (
                <Pressable
                  onPress={() => setSelectedHymn(item)}
                  style={({ pressed }) => [styles.hymnCard, pressed && styles.hymnCardPressed]}
                >
                  <Text style={styles.hymnCardTitle}>{item.title}</Text>
                </Pressable>
              )}
              contentContainerStyle={styles.listContent}
            />
          )}
        </View>
      )}

      {/* Edit Modal */}
      <Modal visible={showEditModal} transparent animationType="slide">
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Edit Hymn</Text>
            <Pressable onPress={() => setShowEditModal(false)}>
              <Text style={styles.modalCloseButton}>✕</Text>
            </Pressable>
          </View>

          {editingHymn && (
            <ScrollView contentContainerStyle={styles.modalContent}>
              <View style={styles.formGroup}>
                <Text style={styles.label}>Title</Text>
                <TextInput
                  style={styles.input}
                  value={editingHymn.title}
                  onChangeText={(text) => setEditingHymn({ ...editingHymn, title: text })}
                />
              </View>

              <Pressable
                onPress={handleSaveEdit}
                disabled={isSubmitting}
                style={({ pressed }) => [
                  styles.submitButton,
                  isSubmitting && styles.submitButtonDisabled,
                  pressed && styles.submitButtonPressed,
                ]}
              >
                <Text style={styles.submitButtonText}>{isSubmitting ? 'Saving...' : 'Save Changes'}</Text>
              </Pressable>
            </ScrollView>
          )}
        </KeyboardAvoidingView>
      </Modal>

      {/* Detail Modal */}
      <Modal visible={!!selectedHymn} transparent animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>{selectedHymn?.title}</Text>
            <Pressable onPress={() => setSelectedHymn(null)}>
              <Text style={styles.modalCloseButton}>✕</Text>
            </Pressable>
          </View>

          {selectedHymn && (
            <ScrollView contentContainerStyle={styles.modalContent}>
              {/* Lyrics Display */}
              <View style={styles.lyricsSection}>
                {selectedHymn.lyrics.verses.map((verse, idx) => (
                  <View key={`verse-${idx}`} style={styles.lyricsPart}>
                    <Text style={styles.lyricsHeader}>[Verse {idx + 1}]</Text>
                    <Text style={styles.lyricsText}>{verse}</Text>
                  </View>
                ))}

                {selectedHymn.lyrics.chorus && (
                  <View style={styles.lyricsPart}>
                    <Text style={styles.lyricsHeader}>[Chorus]</Text>
                    <Text style={styles.lyricsText}>{selectedHymn.lyrics.chorus}</Text>
                  </View>
                )}

                {selectedHymn.lyrics.bridge && (
                  <View style={styles.lyricsPart}>
                    <Text style={styles.lyricsHeader}>[Bridge]</Text>
                    <Text style={styles.lyricsText}>{selectedHymn.lyrics.bridge}</Text>
                  </View>
                )}
              </View>
            </ScrollView>
          )}
        </View>
      </Modal>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFDF0',
  },
  loginContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  loginIconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  loginTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 8,
    textAlign: 'center',
  },
  loginSubtitle: {
    fontSize: 15,
    color: '#666666',
    marginBottom: 32,
    textAlign: 'center',
  },
  passwordInput: {
    width: '100%',
    maxWidth: 300,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 15,
    color: '#1A1A1A',
    marginBottom: 16,
    backgroundColor: '#F9F9F9',
  },
  loginButton: {
    width: '100%',
    maxWidth: 300,
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: '#C9A84C',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: '#8B6914',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  loginButtonDisabled: {
    backgroundColor: '#E0E0E0',
    opacity: 0.6,
  },
  loginButtonPressed: {
    backgroundColor: '#8B6914',
  },
  loginButtonText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  infoBox: {
    backgroundColor: '#F0EBE0',
    borderLeftWidth: 4,
    borderLeftColor: '#C9A84C',
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderRadius: 6,
    marginTop: 24,
  },
  infoText: {
    fontSize: 13,
    color: '#5A5A5A',
    lineHeight: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0E6D2',
    backgroundColor: '#FFFFFF',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  logoutButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 6,
    backgroundColor: '#FF5252',
  },
  logoutButtonPressed: {
    backgroundColor: '#D32F2F',
  },
  logoutButtonText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#F0E6D2',
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderBottomWidth: 3,
    borderBottomColor: 'transparent',
  },
  tabActive: {
    borderBottomColor: '#C9A84C',
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666666',
  },
  tabTextActive: {
    color: '#C9A84C',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    paddingBottom: 32,
  },
  formSection: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    borderColor: '#F0E6D2',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 16,
  },
  formGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 6,
  },
  labelWithIcon: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
    color: '#1A1A1A',
    backgroundColor: '#F9F9F9',
  },
  textArea: {
    height: 120,
    textAlignVertical: 'top',
    paddingTop: 10,
  },
  helperText: {
    fontSize: 12,
    color: '#999999',
    marginTop: 4,
  },
  categoryContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  categoryButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    backgroundColor: '#F9F9F9',
  },
  categoryButtonActive: {
    backgroundColor: '#C9A84C',
    borderColor: '#8B6914',
  },
  categoryButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#666666',
  },
  categoryButtonTextActive: {
    color: '#FFFFFF',
  },
  submitButton: {
    paddingVertical: 14,
    borderRadius: 8,
    backgroundColor: '#C9A84C',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 24,
    shadowColor: '#8B6914',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  submitButtonDisabled: {
    backgroundColor: '#E0E0E0',
    opacity: 0.6,
  },
  submitButtonPressed: {
    backgroundColor: '#8B6914',
  },
  submitButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#666666',
  },
  listContent: {
    paddingHorizontal: 12,
    paddingVertical: 12,
    paddingBottom: 32,
  },
  hymnItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#F0E6D2',
  },
  hymnInfo: {
    flex: 1,
    flexDirection: 'row',
    gap: 12,
  },
  hymnNumber: {
    fontSize: 18,
    fontWeight: '700',
    color: '#C9A84C',
    minWidth: 40,
  },
  hymnDetails: {
    flex: 1,
  },
  hymnTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 2,
  },
  hymnCategory: {
    fontSize: 12,
    color: '#8B6914',
    fontWeight: '600',
    marginBottom: 4,
  },
  hymnFirstLine: {
    fontSize: 13,
    color: '#666666',
  },
  hymnActions: {
    flexDirection: 'row',
    gap: 8,
  },
  actionButton: {
    width: 40,
    height: 40,
    borderRadius: 6,
    justifyContent: 'center',
    alignItems: 'center',
  },
  editButton: {
    backgroundColor: '#2196F3',
  },
  deleteButton: {
    backgroundColor: '#F44336',
  },
  actionButtonText: {
    fontSize: 18,
  },
  buttonPressed: {
    opacity: 0.7,
  },
  hymnCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 16,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#F0E6D2',
  },
  hymnCardPressed: {
    backgroundColor: '#FFF9F0',
  },
  hymnCardNumber: {
    fontSize: 14,
    fontWeight: '700',
    color: '#C9A84C',
    marginBottom: 6,
  },
  hymnCardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 4,
  },
  hymnCardCategory: {
    fontSize: 12,
    color: '#8B6914',
    fontWeight: '600',
    marginBottom: 8,
  },
  hymnCardFirstLine: {
    fontSize: 14,
    color: '#666666',
    lineHeight: 18,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: '#FFFDF0',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0E6D2',
    backgroundColor: '#FFFFFF',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#1A1A1A',
  },
  modalCloseButton: {
    fontSize: 24,
    color: '#999999',
    fontWeight: '600',
  },
  modalContent: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    paddingBottom: 32,
  },
  detailBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#F0E6D2',
  },
  detailLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#8B6914',
    marginBottom: 6,
    textTransform: 'uppercase',
  },
  detailValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  verseText: {
    fontSize: 14,
    color: '#333333',
    lineHeight: 20,
    marginBottom: 12,
  },
  addSectionButton: {
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: '#4CAF50',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
    shadowColor: '#2E7D32',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
  },
  addSectionButtonDisabled: {
    backgroundColor: '#E0E0E0',
    opacity: 0.6,
  },
  addSectionButtonPressed: {
    backgroundColor: '#45a049',
  },
  addSectionButtonText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  addSectionButtonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  sectionItem: {
    backgroundColor: '#F9F9F9',
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#C9A84C',
    borderWidth: 1,
    borderColor: '#F0E6D2',
  },
  sectionItemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  sectionItemIndex: {
    fontSize: 14,
    fontWeight: '700',
    color: '#8B6914',
    minWidth: 25,
  },
  sectionItemName: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
    color: '#1A1A1A',
    marginLeft: 8,
  },
  removeSectionButton: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    width: 28,
    height: 28,
    borderRadius: 4,
    backgroundColor: '#FF5252',
    justifyContent: 'center',
    alignItems: 'center',
  },
  removeSectionButtonText: {
    fontSize: 18,
    color: '#FF5252',
    fontWeight: '700',
  },
  sectionItemContent: {
    fontSize: 13,
    color: '#666666',
    lineHeight: 18,
  },
  lyricsSection: {
    marginTop: 16,
    marginBottom: 12,
  },
  lyricsPart: {
    marginBottom: 24,
  },
  lyricsHeader: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 10,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  lyricsText: {
    fontSize: 14,
    color: '#2c3e50',
    lineHeight: 22,
    fontFamily: 'Georgia',
  },
});

