// Animations use React Native Animated API
import React, { useEffect, useRef } from 'react';
import {
    Animated,
    Pressable,
    StyleSheet,
    Text,
    useWindowDimensions,
    View,
} from 'react-native';

interface AnimatedTabBarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  tabs: Array<{ id: string; label: string; icon: string }>;
}

const icons = {
  home: '🏠',
  advance: '📅',
  favorites: '❤️',
  settings: '⚙️',
};

export function AnimatedTabBar({
  activeTab,
  onTabChange,
  tabs,
}: AnimatedTabBarProps) {
  const { width } = useWindowDimensions();
  const tabWidth = width / tabs.length;
  const indicatorAnim = useRef(new Animated.Value(0)).current;
  const glow = useRef<any>(null);

  useEffect(() => {
    const activeIndex = tabs.findIndex(t => t.id === activeTab);
    const targetX = activeIndex * tabWidth;

    Animated.spring(indicatorAnim, {
      toValue: targetX,
      useNativeDriver: false,
      speed: 10,
      bounciness: 8,
    }).start();

    // Glow animation on active tab
    if (glow.current) {
      const glowAnim = new Animated.Value(0.3);
      const pulse = Animated.loop(
        Animated.sequence([
          Animated.timing(glowAnim, {
            toValue: 0.8,
            duration: 750,
            useNativeDriver: false,
          }),
          Animated.timing(glowAnim, {
            toValue: 0.3,
            duration: 750,
            useNativeDriver: false,
          }),
        ])
      );
      pulse.start();
    }
  }, [activeTab, tabWidth, indicatorAnim, tabs]);

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.indicator,
          {
            width: tabWidth,
            transform: [{ translateX: indicatorAnim }],
          },
        ]}
      >
        <View
          ref={glow}
          style={styles.glow}
        />
      </Animated.View>

      <View style={styles.tabsContainer}>
        {tabs.map((tab, index) => (
          <Pressable
            key={tab.id}
            onPress={() => onTabChange(tab.id)}
            style={[
              styles.tab,
              { width: tabWidth },
              activeTab === tab.id && styles.activeTab,
            ]}
          >
            <Animated.View
              style={[
                styles.tabContent,
                activeTab === tab.id && styles.activeTabContent,
              ]}
            >
              <Text style={styles.icon}>
                {(icons as any)[tab.icon]}
              </Text>
              <Text
                style={[
                  styles.label,
                  activeTab === tab.id && styles.activeLabel,
                ]}
              >
                {tab.label}
              </Text>
            </Animated.View>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    position: 'relative',
    boxShadow: '0 -2px 4px rgba(0, 0, 0, 0.1)',
    elevation: 5,
  },
  indicator: {
    position: 'absolute',
    bottom: 0,
    height: 3,
    backgroundColor: '#ffd700',
    zIndex: 10,
  },
  glow: {
    flex: 1,
    backgroundColor: '#ffd700',
    borderRadius: 1.5,
    boxShadow: '0 0 4px rgba(255, 215, 0, 0.8)',
    elevation: 3,
  },
  tabsContainer: {
    flexDirection: 'row',
    height: 60,
  },
  tab: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  activeTab: {
    backgroundColor: '#f5f5f5',
  },
  tabContent: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
  },
  activeTabContent: {
    transform: [{ scale: 1.1 }],
  },
  icon: {
    fontSize: 24,
    marginBottom: 4,
  },
  label: {
    fontSize: 10,
    fontWeight: '500',
    color: '#999999',
  },
  activeLabel: {
    color: '#1a237e',
    fontWeight: '700',
  },
});
