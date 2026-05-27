import React, { useEffect, useRef } from 'react';
import { Animated, Dimensions, StyleSheet, View } from 'react-native';

const { width, height } = Dimensions.get('window');

export function WorshipBackground() {
  const scaleAnim1 = useRef(new Animated.Value(0)).current;
  const scaleAnim2 = useRef(new Animated.Value(0)).current;
  const scaleAnim3 = useRef(new Animated.Value(0)).current;
  const opacityAnim1 = useRef(new Animated.Value(0.3)).current;
  const opacityAnim2 = useRef(new Animated.Value(0.3)).current;
  const opacityAnim3 = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    // Create infinite loop animation for background circles
    const animateCircle = (
      scaleRef: Animated.Value,
      opacityRef: Animated.Value,
      delay: number
    ) => {
      Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.parallel([
            Animated.timing(scaleRef, {
              toValue: 1,
              duration: 3000,
              useNativeDriver: false,
            }),
            Animated.timing(opacityRef, {
              toValue: 0,
              duration: 3000,
              useNativeDriver: false,
            }),
          ]),
        ]),
        { iterations: -1 }
      ).start();
    };

    animateCircle(scaleAnim1, opacityAnim1, 0);
    animateCircle(scaleAnim2, opacityAnim2, 1000);
    animateCircle(scaleAnim3, opacityAnim3, 2000);
  }, []);

  return (
    <View style={styles.container}>
      {/* Gradient background */}
      <View style={styles.gradient} />

      {/* Animated circles */}
      <Animated.View
        style={[
          styles.circle,
          styles.circle1,
          {
            transform: [{ scale: scaleAnim1 }],
            opacity: opacityAnim1,
          },
        ]}
      />
      <Animated.View
        style={[
          styles.circle,
          styles.circle2,
          {
            transform: [{ scale: scaleAnim2 }],
            opacity: opacityAnim2,
          },
        ]}
      />
      <Animated.View
        style={[
          styles.circle,
          styles.circle3,
          {
            transform: [{ scale: scaleAnim3 }],
            opacity: opacityAnim3,
          },
        ]}
      />

      {/* Cross symbol positioned in background */}
      <View style={styles.crossContainer}>
        <View style={styles.cross} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    overflow: 'hidden',
    backgroundColor: '#FFFFFF',
  },
  gradient: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#F8FBFF',
  },
  circle: {
    position: 'absolute',
    borderRadius: 500,
    borderWidth: 1.5,
    borderColor: '#E0F0FF',
  },
  circle1: {
    width: 200,
    height: 200,
    left: width / 2 - 100,
    top: height / 2 - 100,
  },
  circle2: {
    width: 400,
    height: 400,
    left: width / 2 - 200,
    top: height / 2 - 200,
  },
  circle3: {
    width: 600,
    height: 600,
    left: width / 2 - 300,
    top: height / 2 - 300,
  },
  crossContainer: {
    position: 'absolute',
    top: 60,
    right: 40,
    opacity: 0.1,
  },
  cross: {
    width: 60,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: 48,
    color: '#0099ff',
  },
});
