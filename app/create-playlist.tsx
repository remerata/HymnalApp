import { db } from '@/config/firebase';
import { useRouter } from 'expo-router';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { useEffect, useRef, useState } from 'react';
import { FaArrowLeft, FaListUl } from 'react-icons/fa';
import {
    ActivityIndicator,
    Animated,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function CreatePlaylistScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const [playlistName, setPlaylistName] = useState('');
  const [serviceDate, setServiceDate] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const scaleAnimRef = useRef(new Animated.Value(0.8)).current;
  const opacityAnimRef = useRef(new Animated.Value(0)).current;
  const inputBorderAnimRef = useRef(new Animated.Value(0)).current;

  // Fade in on mount
  useEffect(() => {
    Animated.parallel([
      Animated.timing(scaleAnimRef, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(opacityAnimRef, {
        toValue: 1,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start();
  }, [scaleAnimRef, opacityAnimRef]);

  const handleNameFocus = () => {
    Animated.timing(inputBorderAnimRef, {
      toValue: 1,
      duration: 200,
      useNativeDriver: false,
    }).start();
  };

  const handleNameBlur = () => {
    if (playlistName.trim() === '') {
      Animated.timing(inputBorderAnimRef, {
        toValue: 0,
        duration: 200,
        useNativeDriver: false,
      }).start();
    }
  };

  const isNameEmpty = playlistName.trim() === '';

  const handleSave = async () => {
    if (isNameEmpty) {
      setError('Playlist name is required');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      await addDoc(collection(db, 'playlists'), {
        name: playlistName.trim(),
        serviceDate: serviceDate.trim(),
        songs: [],
        createdAt: serverTimestamp(),
      });

      // Navigate back to advance.tsx
      router.back();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Failed to create playlist'
      );
      setLoading(false);
    }
  };

  const borderColor = inputBorderAnimRef.interpolate({
    inputRange: [0, 1],
    outputRange: ['#E0E0E0', '#C9A84C'],
  });

  return (
    <Animated.View
      style={[
        styles.container,
        {
          paddingTop: insets.top,
          paddingBottom: insets.bottom,
          opacity: opacityAnimRef,
          transform: [{ scale: scaleAnimRef }],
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
        <Text style={styles.headerTitle}>New Playlist</Text>
        <View style={styles.spacer} />
      </View>

      {/* Content */}
      <View style={styles.content}>
        {/* Icon */}
        <Animated.View
          style={[
            styles.iconContainer,
            {
              transform: [{ scale: scaleAnimRef }],
            },
          ]}
        >
          <FaListUl size={48} color="#C9A84C" />
        </Animated.View>

        {/* Error Message */}
        {error && (
          <View style={styles.errorContainer}>
            <Text style={styles.errorText}>{error}</Text>
          </View>
        )}

        {/* Name Input */}
        <View style={styles.inputSection}>
          <Text style={styles.label}>Playlist Name</Text>
          <Animated.View
            style={[
              styles.inputWrapper,
              {
                borderColor: borderColor,
              },
            ]}
          >
            <TextInput
              style={styles.input}
              placeholder="e.g. Sunday Morning Service"
              placeholderTextColor="#CCCCCC"
              value={playlistName}
              onChangeText={setPlaylistName}
              onFocus={handleNameFocus}
              onBlur={handleNameBlur}
              editable={!loading}
              autoFocus
            />
          </Animated.View>
        </View>

        {/* Date Input */}
        <View style={styles.inputSection}>
          <Text style={styles.label}>Service Date (Optional)</Text>
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.input}
              placeholder="e.g. May 25, 2026"
              placeholderTextColor="#CCCCCC"
              value={serviceDate}
              onChangeText={setServiceDate}
              editable={!loading}
            />
          </View>
        </View>

        {/* Save Button */}
        <Pressable
          onPress={handleSave}
          disabled={loading || isNameEmpty}
          style={({ pressed }) => [
            styles.saveButton,
            {
              opacity: loading || isNameEmpty ? 0.5 : pressed ? 0.85 : 1,
              transform: [
                {
                  scale: pressed && !loading ? 0.95 : 1,
                },
              ],
            },
          ]}
        >
          {loading ? (
            <ActivityIndicator size="small" color="#FFFFFF" />
          ) : (
            <Text style={styles.saveButtonText}>Save Playlist</Text>
          )}
        </Pressable>

        {/* Cancel Button */}
        <Pressable
          onPress={() => router.back()}
          disabled={loading}
          style={({ pressed }) => [
            styles.cancelButton,
            {
              opacity: pressed && !loading ? 0.7 : 1,
            },
          ]}
        >
          <Text style={styles.cancelButtonText}>Cancel</Text>
        </Pressable>
      </View>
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
    paddingVertical: 16,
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
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1A1A',
    textAlign: 'center',
  },
  spacer: {
    width: 44,
  },
  content: {
    flex: 1,
    paddingHorizontal: 24,
    paddingVertical: 32,
    justifyContent: 'flex-start',
  },
  iconContainer: {
    alignItems: 'center',
    marginBottom: 32,
  },
  errorContainer: {
    backgroundColor: '#FFEBEE',
    borderLeftWidth: 4,
    borderLeftColor: '#D32F2F',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 6,
    marginBottom: 20,
  },
  errorText: {
    fontSize: 13,
    color: '#D32F2F',
    fontWeight: '500',
  },
  inputSection: {
    marginBottom: 20,
  },
  label: {
    fontSize: 13,
    fontWeight: '600',
    color: '#C9A84C',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  inputWrapper: {
    borderWidth: 1.5,
    borderColor: '#E0E0E0',
    borderRadius: 10,
    overflow: 'hidden',
    backgroundColor: '#FAFAFA',
  },
  input: {
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 15,
    color: '#1A1A1A',
    fontWeight: '500',
  },
  saveButton: {
    backgroundColor: '#C9A84C',
    borderRadius: 10,
    paddingVertical: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 16,
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  cancelButton: {
    paddingVertical: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 12,
  },
  cancelButtonText: {
    color: '#666666',
    fontSize: 14,
    fontWeight: '600',
  },
});
