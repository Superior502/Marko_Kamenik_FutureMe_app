import React from 'react';
import {
  Platform,
  Pressable,
  SafeAreaView,
  StatusBar as RNStatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';

export default function WelcomeScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Soft ambient background transitions */}
      <View pointerEvents="none" style={styles.backgroundLayer}>
        <View style={styles.orbTopRight} />
        <View style={styles.orbMidLeft} />
        <View style={styles.orbBottomRight} />
      </View>

      <View style={styles.container}>
        {/* Top Brand / Logo */}
        <View style={styles.header}>
          <View style={styles.logoMark}>
            <View style={styles.logoInnerRing} />
            <View style={styles.logoCoreDot} />
          </View>
          <Text style={styles.brandName}>FutureMe</Text>
        </View>

        {/* Center Hero Content */}
        <View style={styles.hero}>
          <View style={styles.pillBadge}>
            <View style={styles.pillDot} />
            <Text style={styles.pillText}>TIME CAPSULE</Text>
          </View>

          <Text style={styles.title}>
            Your memories.{'\n'}
            Your goals.{'\n'}
            <Text style={styles.titleAccent}>Your future.</Text>
          </Text>

          <Text style={styles.description}>
            Save your thoughts, milestones, and intentions today, and rediscover
            them when the moment is right in the future.
          </Text>
        </View>

        {/* Bottom CTA */}
        <View style={styles.footer}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Get Started"
            onPress={() => {}}
            style={({ pressed }) => [
              styles.button,
              pressed && styles.buttonPressed,
            ]}
          >
            <Text style={styles.buttonText}>Get Started</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F7F8FC',
    paddingTop: Platform.OS === 'android' ? RNStatusBar.currentHeight ?? 0 : 0,
  },
  backgroundLayer: {
    position: 'absolute',
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    overflow: 'hidden',
  },
  orbTopRight: {
    position: 'absolute',
    top: -110,
    right: -90,
    width: 320,
    height: 320,
    borderRadius: 160,
    backgroundColor: '#DCE4FF',
    opacity: 0.7,
  },
  orbMidLeft: {
    position: 'absolute',
    top: '32%',
    left: -120,
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: '#EDE4FF',
    opacity: 0.65,
  },
  orbBottomRight: {
    position: 'absolute',
    bottom: -100,
    right: -60,
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: '#FCE7F3',
    opacity: 0.6,
  },
  container: {
    flex: 1,
    width: '100%',
    maxWidth: 440,
    alignSelf: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 28,
    paddingTop: 24,
    paddingBottom: 32,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingTop: 8,
  },
  logoMark: {
    width: 32,
    height: 32,
    borderRadius: 11,
    backgroundColor: '#EEF2FF',
    borderWidth: 1,
    borderColor: '#C7D2FE',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoInnerRing: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 1.75,
    borderColor: '#4F46E5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoCoreDot: {
    position: 'absolute',
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: '#4F46E5',
  },
  brandName: {
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: -0.4,
    color: '#1E1B4B',
  },
  hero: {
    alignItems: 'center',
    paddingHorizontal: 4,
  },
  pillBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
    borderWidth: 1,
    borderColor: 'rgba(199, 210, 254, 0.7)',
    marginBottom: 24,
  },
  pillDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#6366F1',
  },
  pillText: {
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 1.4,
    color: '#4338CA',
  },
  title: {
    fontSize: 36,
    lineHeight: 44,
    fontWeight: '700',
    letterSpacing: -0.9,
    color: '#111827',
    textAlign: 'center',
    marginBottom: 18,
  },
  titleAccent: {
    color: '#4F46E5',
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    fontWeight: '400',
    color: '#4B5563',
    textAlign: 'center',
    maxWidth: 320,
  },
  footer: {
    width: '100%',
    paddingTop: 16,
  },
  button: {
    height: 56,
    borderRadius: 16,
    backgroundColor: '#1E1B4B',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#312E81',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.18,
    shadowRadius: 18,
    elevation: 6,
  },
  buttonPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.985 }],
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    letterSpacing: 0.2,
    color: '#FFFFFF',
  },
});
