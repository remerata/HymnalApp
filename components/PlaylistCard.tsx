import { Playlist } from '@/hooks/usePlaylist';
import React from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';

interface PlaylistCardProps {
  playlist: Playlist;
  onPress: () => void;
  onDelete?: () => void;
  index?: number;
}

export function PlaylistCard({ playlist, onPress, onDelete, index = 0 }: PlaylistCardProps) {
  const scaleAnim = React.useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    Animated.timing(scaleAnim, {
      toValue: 1,
      duration: 400,
      delay: index * 100,
      useNativeDriver: true,
    }).start();
  }, [scaleAnim, index]);

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <Animated.View
      style={[
        styles.container,
        {
          transform: [
            {
              scale: scaleAnim,
            },
          ],
        },
      ]}
    >
      <Pressable
        style={({ pressed }) => [
          styles.card,
          pressed && styles.cardPressed,
        ]}
        onPress={onPress}
        onLongPress={onDelete}
      >
        <View style={styles.leftBorder} />
        <View style={styles.content}>
          <Text style={styles.title} numberOfLines={1}>
            📋 {playlist.name}
          </Text>
          <Text style={styles.songCount}>
            🎵 {playlist.songs.length} {playlist.songs.length === 1 ? 'song' : 'songs'}
          </Text>
          <Text style={styles.date}>
            📅 {formatDate(playlist.createdAt)}
          </Text>
          {playlist.serviceDate && (
            <Text style={styles.serviceDate}>
              Service: {playlist.serviceDate}
            </Text>
          )}
        </View>
        <View style={styles.rightChevron}>
          <Text style={styles.chevronText}>›</Text>
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginVertical: 8,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardPressed: {
    opacity: 0.7,
    backgroundColor: '#FAFAF8',
  },
  leftBorder: {
    width: 4,
    height: 60,
    backgroundColor: '#C9A84C',
    borderRadius: 2,
    marginRight: 16,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
    marginBottom: 6,
  },
  songCount: {
    fontSize: 13,
    color: '#666666',
    marginBottom: 4,
  },
  date: {
    fontSize: 12,
    color: '#999999',
    marginBottom: 4,
  },
  serviceDate: {
    fontSize: 12,
    color: '#8B6914',
    fontWeight: '500',
  },
  rightChevron: {
    marginLeft: 8,
  },
  chevronText: {
    fontSize: 24,
    color: '#C9A84C',
    fontWeight: '300',
  },
});
