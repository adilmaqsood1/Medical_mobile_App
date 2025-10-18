import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Animated } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { colors } from '../utils/colors';

export const DisclaimerBanner: React.FC = () => {
  const [visible, setVisible] = useState(false);
  const slideAnim = new Animated.Value(-100);

  useEffect(() => {
    checkDisclaimer();
  }, []);

  const checkDisclaimer = async () => {
    const acknowledged = await AsyncStorage.getItem('disclaimerAcknowledged');
    if (!acknowledged) {
      setVisible(true);
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }).start();
    }
  };

  const handleAcknowledge = async () => {
    await AsyncStorage.setItem('disclaimerAcknowledged', 'true');
    Animated.timing(slideAnim, {
      toValue: -100,
      duration: 300,
      useNativeDriver: true,
    }).start(() => setVisible(false));
  };

  if (!visible) return null;

  return (
    <Animated.View style={[styles.container, { transform: [{ translateY: slideAnim }] }]}>
      <Text style={styles.icon}>⚠️</Text>
      <Text style={styles.text}>This app is not a substitute for professional medical advice. Always consult a healthcare provider.</Text>
      <TouchableOpacity onPress={handleAcknowledge} style={styles.button}>
        <Text style={styles.buttonText}>I Understand</Text>
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: { backgroundColor: colors.warning, padding: 16, flexDirection: 'row', alignItems: 'center' },
  icon: { fontSize: 24, marginRight: 12 },
  text: { flex: 1, color: colors.secondary, fontSize: 13, fontWeight: '600' },
  button: { backgroundColor: colors.secondary, paddingHorizontal: 16, paddingVertical: 8, borderRadius: 6 },
  buttonText: { color: colors.text, fontSize: 12, fontWeight: 'bold' },
});
