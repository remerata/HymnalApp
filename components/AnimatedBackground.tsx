// Particle animation - Web only, gracefully degraded
import React, { useEffect, useRef } from 'react';
import { StyleSheet, View } from 'react-native';

export function AnimatedBackground() {
  const containerRef = useRef(null);
  const particlesRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    // Create and animate floating particles
    const particles = Array.from({ length: 20 }).map((_, i) => {
      const particle = document.createElement('div');
      particle.style.position = 'absolute';
      particle.style.width = '8px';
      particle.style.height = '8px';
      particle.style.backgroundColor = '#ffd700';
      particle.style.borderRadius = '50%';
      particle.style.left = Math.random() * 100 + '%';
      particle.style.top = Math.random() * 100 + '%';
      particle.style.opacity = String(Math.random() * 0.6 + 0.2);

      // Particles animation via CSS would be applied here
      // For React Native, this is a fallback component

      return particle;
    });

    return () => {
      particles.forEach(p => p.remove());
    };
  }, []);

  return (
    <View
      ref={containerRef}
      style={[
        styles.background,
        {
          backgroundColor: '#1a237e',
        },
      ]}
    >
      <View style={styles.gradientOverlay} />
    </View>
  );
}

const styles = StyleSheet.create({
  background: {
    ...StyleSheet.absoluteFillObject,
    zIndex: -1,
  },
  gradientOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(26, 35, 126, 0.7)',
  },
});
