import { WorshipBackground } from '@/components/WorshipBackground';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React, { useEffect, useRef } from 'react';
import { Image, ImageBackground } from 'react-native';

import {
    Animated,
    Pressable,
    StyleSheet,
    Text,
    useWindowDimensions,
    View
} from 'react-native';

export default function WelcomeScreen() {
  const router = useRouter();
  const { width, height } = useWindowDimensions();

  // Animation values
  const logoScale = useRef(new Animated.Value(0.8)).current;
  const logoOpacity = useRef(new Animated.Value(0)).current;
  const contentOpacity = useRef(new Animated.Value(0)).current;
  const contentTranslateY = useRef(new Animated.Value(40)).current;
  const buttonScale = useRef(new Animated.Value(0.85)).current;
  const buttonOpacity = useRef(new Animated.Value(0)).current;
  const quickAccessOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Staggered animation sequence
    Animated.sequence([
      // 1. Logo fades and scales in
      Animated.parallel([
        Animated.timing(logoScale, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.timing(logoOpacity, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
      ]),
      // 2. Content fades and slides up
      Animated.parallel([
        Animated.timing(contentOpacity, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
        Animated.timing(contentTranslateY, {
          toValue: 0,
          duration: 500,
          useNativeDriver: true,
        }),
      ]),
    ]).start();

    // 3. Button appears after delay
    setTimeout(() => {
      Animated.parallel([
        Animated.timing(buttonScale, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.timing(buttonOpacity, {
          toValue: 1,
          duration: 400,
          useNativeDriver: true,
        }),
        Animated.timing(quickAccessOpacity, {
          toValue: 1,
          duration: 500,
          useNativeDriver: true,
        }),
      ]).start();
    }, 900);
  }, []);

  const handleBeginWorship = () => {
    router.replace('/(tabs)');
  };

  // Worship-themed background
  // (No need for particles/birds as they're now in WorshipBackground component)

  return (
    <View style={styles.container}>
      {/* Worship-themed 3D Background */}
      <WorshipBackground />

      {/* Main Content */}
      <View style={styles.content}>
        {/* Logo */}
        <Animated.View
          style={[
            styles.logoContainer,
            {
              opacity: logoOpacity,
              transform: [{ scale: logoScale }],
            },
          ]}
        >
          <View style={styles.logoGlowBorder}>
            <View style={styles.logo}>
              <Image 
                source={require('@/assets/images/logo.png')}
                style={{ width: 120, height: 120 }}
              />
            </View>
          </View>
        </Animated.View>

        {/* Text Content */}
        <Animated.View
          style={[
            styles.textContent,
            {
              opacity: contentOpacity,
              transform: [{ translateY: contentTranslateY }],
            },
          ]}
        >
          <Text style={styles.churchName}>CHURCH THE BODY OF CHRIST</Text>
          <Text style={styles.tagline}>World Mission</Text>
          
          {/* App Description */}
          <Text style={styles.description}>
            Explore thousands of hymns, create playlists, and enhance your worship experience
          </Text>
          
          {/* Featured Hymn Section */}
          <ImageBackground
            source={require('@/assets/images/image.png')}
            style={styles.hymnFeature}
            imageStyle={styles.hymnFeatureImage}
            resizeMode="cover"
          >
            {/* Fade overlays */}
            <LinearGradient
              colors={['rgba(248, 251, 255, 0.7)', 'rgba(248, 251, 255, 0)']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.fadeSideLeft}
            />
            <LinearGradient
              colors={['rgba(248, 251, 255, 0)', 'rgba(248, 251, 255, 0.7)']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.fadeSideRight}
            />
            
            <View style={styles.hymnContent}>
              <Text style={styles.hymnAppTitle}>Hymnal App</Text>
            </View>
          </ImageBackground>
        </Animated.View>

        {/* Begin Worship Button */}
        <Animated.View
          style={[
            styles.buttonWrapper,
            {
              transform: [{ scale: buttonScale }],
              opacity: buttonOpacity,
            },
          ]}
        >
          <Pressable
            style={styles.button}
            onPress={handleBeginWorship}
            android_ripple={{ color: 'rgba(30, 64, 175, 0.2)' }}
          >
            <Text style={styles.buttonText}>Begin Worship</Text>
          </Pressable>

          {/* Quick Access Buttons */}
          <Animated.View
            style={[
              styles.quickAccessWrapper,
              {
                opacity: quickAccessOpacity,
              },
            ]}
          >
            <Pressable
              style={styles.quickAccessBtn}
              onPress={() => router.push('/(tabs)')}
            >
              <Ionicons name="search" size={20} color="#1E40AF" />
              <Text style={styles.quickAccessText}>Search</Text>
            </Pressable>
            
            <Pressable
              style={styles.quickAccessBtn}
              onPress={() => router.push('/(tabs)/favorites')}
            >
              <Ionicons name="heart" size={20} color="#1E40AF" />
              <Text style={styles.quickAccessText}>Favorites</Text>
            </Pressable>
            
            <Pressable
              style={styles.quickAccessBtn}
              onPress={() => router.push('/(tabs)/about')}
            >
              <Ionicons name="information-circle" size={20} color="#1E40AF" />
              <Text style={styles.quickAccessText}>About</Text>
            </Pressable>
          </Animated.View>
        </Animated.View>
      </View>
    </View>
  );
}

// Particle component for floating animation
// (Moved to WorshipBackground component)

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  content: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 60,
    zIndex: 10,
  },
  logoContainer: {
    marginBottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
  },
  logoGlowBorder: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#F0F4FF',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#E0E7FF',
    shadowColor: '#1E40AF',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 4,
  },
  logo: {
    width: 120,
    height: 120,
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textContent: {
    width: '100%',
    alignItems: 'center',
    marginVertical: 24,
  },
  churchName: {
    fontSize: 22,
    fontWeight: '700',
    color: '#1F2937',
    textAlign: 'center',
    marginBottom: 8,
    letterSpacing: 0.3,
  },
  tagline: {
    fontSize: 13,
    color: '#9CA3AF',
    fontStyle: 'italic',
    textAlign: 'center',
    marginBottom: 28,
    fontWeight: '400',
  },
  description: {
    fontSize: 14,
    color: '#6B7280',
    textAlign: 'center',
    marginBottom: 28,
    fontWeight: '400',
    lineHeight: 21,
  },
  hymnFeature: {
    width: '100%',
    height: 100,
    borderRadius: 12,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  hymnFeatureImage: {
    borderRadius: 12,
  },
  fadeSideLeft: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: '20%',
    zIndex: 1,
  },
  fadeSideRight: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    width: '20%',
    zIndex: 1,
  },
  hymnAppTitle: {
    fontSize: 24,
    fontWeight: '600',
    color: '#1F2937',
    textAlign: 'center',
  },
  hymnContent: {
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 2,
  },
  hymnBadge: {
    fontSize: 11,
    fontWeight: '600',
    color: '#1E40AF',
    marginBottom: 8,
  },
  buttonWrapper: {
    width: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  button: {
    backgroundColor: '#1E40AF',
    paddingHorizontal: 48,
    paddingVertical: 14,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
    maxWidth: 280,
    shadowColor: '#1E40AF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#FFFFFF',
    textAlign: 'center',
  },
  quickAccessWrapper: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginTop: 20,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  quickAccessBtn: {
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  quickAccessText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#1F2937',
    marginTop: 6,
  },
});
