import { LinearGradient } from 'expo-linear-gradient';
import React, { useEffect, useRef } from 'react';
import { Animated, Dimensions, StyleSheet, View } from 'react-native';

const { width, height } = Dimensions.get('window');

export function CloudBackground() {
  const cloud1Pos = useRef(new Animated.Value(0)).current;
  const cloud2Pos = useRef(new Animated.Value(-width / 2)).current;
  const rayOpacity = useRef(new Animated.Value(0.3)).current;
  const particleOpacity = useRef(new Animated.Value(0.5)).current;

  useEffect(() => {
    // Animate clouds moving right
    Animated.loop(
      Animated.sequence([
        Animated.timing(cloud1Pos, {
          toValue: width,
          duration: 20000,
          useNativeDriver: true,
        }),
      ]),
      { iterations: -1 }
    ).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(cloud2Pos, {
          toValue: width,
          duration: 20000,
          useNativeDriver: false,
        }),
      ]),
      { iterations: -1 }
    ).start();

    // Animate light rays pulsing
    Animated.loop(
      Animated.sequence([
        Animated.timing(rayOpacity, {
          toValue: 0.5,
          duration: 3000,
          useNativeDriver: false,
        }),
        Animated.timing(rayOpacity, {
          toValue: 0.3,
          duration: 3000,
          useNativeDriver: false,
        }),
      ]),
      { iterations: -1 }
    ).start();

    // Animate particles floating up
    Animated.loop(
      Animated.sequence([
        Animated.timing(particleOpacity, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(particleOpacity, {
          toValue: 0,
          duration: 2000,
          useNativeDriver: true,
        }),
      ]),
      { iterations: -1 }
    ).start();
  }, []);

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={['#f0ead6', '#ffffff', '#fffdf0']}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
        style={styles.gradient}
      />

      {/* Light rays from top center */}
      <Animated.View
        style={[
          styles.lightRays,
          {
            opacity: rayOpacity,
          },
        ]}
      >
        <View style={styles.ray} />
        <View style={styles.ray} />
        <View style={styles.ray} />
      </Animated.View>

      {/* Animated clouds */}
      <Animated.View
        style={[
          styles.cloud,
          {
            transform: [{ translateX: cloud1Pos }],
          },
        ]}
      >
        <View style={styles.cloudShape} />
      </Animated.View>

      <Animated.View
        style={[
          styles.cloud,
          styles.cloud2,
          {
            transform: [{ translateX: cloud2Pos }],
          },
        ]}
      >
        <View style={styles.cloudShape} />
      </Animated.View>

      {/* Floating particles */}
      <Animated.View
        style={[
          styles.particle,
          styles.particle1,
          {
            opacity: particleOpacity,
          },
        ]}
      />
      <Animated.View
        style={[
          styles.particle,
          styles.particle2,
          {
            opacity: particleOpacity,
          },
        ]}
      />
      <Animated.View
        style={[
          styles.particle,
          styles.particle3,
          {
            opacity: particleOpacity,
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    overflow: 'hidden',
  },
  gradient: {
    ...StyleSheet.absoluteFillObject,
  },
  lightRays: {
    position: 'absolute',
    top: -50,
    left: width / 2 - 30,
    width: 60,
    height: height * 0.6,
    alignItems: 'center',
    pointerEvents: 'box-none',
  },
  ray: {
    width: 2,
    height: height * 0.3,
    backgroundColor: '#C9A84C',
    opacity: 0.4,
    marginHorizontal: 8,
  },
  cloud: {
    position: 'absolute',
    left: 0,
    top: height * 0.15,
  },
  cloud2: {
    top: height * 0.3,
  },
  cloudShape: {
    width: 120,
    height: 50,
    backgroundColor: 'rgba(255, 255, 255, 0.6)',
    borderRadius: 50,
    boxShadow: '0 4px 10px rgba(201, 168, 76, 0.1)',
  },
  particle: {
    position: 'absolute',
    width: 4,
    height: 4,
    backgroundColor: '#C9A84C',
    borderRadius: 2,
    opacity: 0.5,
  },
  particle1: {
    left: width * 0.2,
    top: height * 0.5,
  },
  particle2: {
    left: width * 0.7,
    top: height * 0.4,
  },
  particle3: {
    left: width * 0.45,
    top: height * 0.6,
  },
});
