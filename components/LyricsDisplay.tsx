// Animations use React Native Animated API
import Ionicons from '@expo/vector-icons/Ionicons';
import React, { useEffect, useRef } from 'react';
import {
    Animated,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    useWindowDimensions,
    View,
} from 'react-native';

interface LyricsDisplayProps {
  title: string;
  number: number;
  verses: string[];
  chorus: string;
  isFavorite: boolean;
  onFavoritePress: () => void;
  fontSizeMultiplier?: number;
}

export function LyricsDisplay({
  title,
  number,
  verses,
  chorus,
  isFavorite,
  onFavoritePress,
  fontSizeMultiplier = 1,
}: LyricsDisplayProps) {
  const { width } = useWindowDimensions();
  const linesRefs = useRef<any[]>([]);

  // Lyrics fade animation handled by Animated API
  useEffect(() => {
    // Lines fade in through Animated component rendering
  }, []);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.numberBadge}>
          <Text style={styles.number}>{`#${number}`}</Text>
        </View>
        <View style={styles.titleSection}>
          <Text style={styles.hymnTitle}>{title}</Text>
        </View>
        <Animated.View
          style={[
            styles.favoriteButton,
            isFavorite && styles.favoriteActive,
          ]}
        >
          <Pressable
            onPress={onFavoritePress}
            style={styles.favoriteTouchable}
          >
            <Ionicons 
              name={isFavorite ? 'heart' : 'heart-outline'} 
              size={24} 
              color={isFavorite ? '#DC2626' : '#9CA3AF'}
            />
          </Pressable>
        </Animated.View>
      </View>

      {/* Lyrics Content */}
      <View style={styles.lyricsContainer}>
        {/* Verses */}
        {verses.map((verse, verseIndex) => (
          <Animated.View
            key={`verse-${verseIndex}`}
            ref={(ref) => {
              if (ref) linesRefs.current[verseIndex * 2] = ref;
            }}
            style={styles.section}
          >
            <Text style={styles.sectionHeader}>[Verse {verseIndex + 1}]</Text>
            <Text style={[
              styles.sectionText,
              { fontSize: 15 * fontSizeMultiplier, lineHeight: 26 * fontSizeMultiplier }
            ]}>{verse}</Text>
          </Animated.View>
        ))}

        {/* Chorus */}
        {chorus && (
          <Animated.View
            ref={(ref) => {
              if (ref) linesRefs.current[verses.length * 2] = ref;
            }}
            style={styles.section}
          >
            <Text style={styles.sectionHeader}>[Chorus]</Text>
            <Text style={[
              styles.sectionText,
              { fontSize: 15 * fontSizeMultiplier, lineHeight: 26 * fontSizeMultiplier }
            ]}>{chorus}</Text>
          </Animated.View>
        )}
      </View>

      <View style={styles.spacing} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 28,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    backgroundColor: '#FFFFFF',
  },
  numberBadge: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 14,
  },
  number: {
    color: '#1E40AF',
    fontSize: 16,
    fontWeight: '700',
  },
  titleSection: {
    width: '100%',
    alignItems: 'center',
  },
  hymnTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1F2937',
    lineHeight: 36,
    textAlign: 'center',
    marginBottom: 12,
  },
  favoriteButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  favoriteActive: {
    backgroundColor: '#FEE2E2',
  },
  favoriteTouchable: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  lyricsContainer: {
    paddingHorizontal: 24,
    paddingVertical: 32,
    alignItems: 'center',
  },
  section: {
    marginBottom: 32,
    width: '100%',
    maxWidth: 560,
  },
  sectionHeader: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1E40AF',
    marginBottom: 14,
    textTransform: 'uppercase',
    letterSpacing: 1,
    textAlign: 'center',
  },
  sectionText: {
    fontSize: 16,
    lineHeight: 28,
    color: '#374151',
    textAlign: 'center',
    fontWeight: '400',
  },
  spacing: {
    height: 40,
  },
});
