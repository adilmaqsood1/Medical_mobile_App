import React, { useEffect } from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, Animated } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { colors } from '../utils/colors';

export const LandingScreen: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const fadeAnim = new Animated.Value(0);
  const scaleAnim = new Animated.Value(0.3);
  const slideAnim = new Animated.Value(50);

  useEffect(() => {
    Animated.sequence([
      Animated.parallel([
        Animated.timing(fadeAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
        Animated.spring(scaleAnim, { toValue: 1, friction: 4, useNativeDriver: true }),
      ]),
      Animated.timing(slideAnim, { toValue: 0, duration: 600, useNativeDriver: true }),
    ]).start();
  }, []);

  return (
    <LinearGradient colors={[colors.gradientStart, colors.gradientEnd]} style={styles.container}>
      <Animated.View style={[styles.content, { opacity: fadeAnim }]}>
        <Animated.Image
          source={{ uri: 'https://d64gsuwffb70l.cloudfront.net/68e2814dd478a1d0f716c96c_1759674780274_968013ea.webp' }}
          style={[styles.logo, { transform: [{ scale: scaleAnim }] }]}
        />
        <Text style={styles.title}>MediAssist AI</Text>
        <Text style={styles.subtitle}>Your AI-Powered Health Companion</Text>
        <Animated.View style={{ transform: [{ translateY: slideAnim }] }}>
          <TouchableOpacity style={styles.button} onPress={onComplete}>
            <Text style={styles.buttonText}>Get Started</Text>
          </TouchableOpacity>
        </Animated.View>
      </Animated.View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  content: { alignItems: 'center', paddingHorizontal: 40 },
  logo: { width: 120, height: 120, marginBottom: 24 },
  title: { fontSize: 36, fontWeight: 'bold', color: colors.text, marginBottom: 8 },
  subtitle: { fontSize: 18, color: colors.textSecondary, marginBottom: 48, textAlign: 'center' },
  button: { backgroundColor: colors.text, paddingHorizontal: 48, paddingVertical: 16, borderRadius: 30 },
  buttonText: { color: colors.secondary, fontSize: 18, fontWeight: 'bold' },
});
