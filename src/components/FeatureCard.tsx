import React from 'react';
import { TouchableOpacity, Text, StyleSheet, Image, Animated } from 'react-native';
import { colors } from '../utils/colors';

interface FeatureCardProps {
  title: string;
  icon: any;
  onPress: () => void;
}

export const FeatureCard: React.FC<FeatureCardProps> = ({ title, icon, onPress }) => {
  const scaleAnim = new Animated.Value(1);

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 3,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
      <TouchableOpacity
        style={styles.card}
        onPress={onPress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        activeOpacity={0.9}
      >
        <Image source={{ uri: icon }} style={styles.icon} />
        <Text style={styles.title}>{title}</Text>
      </TouchableOpacity>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  card: { backgroundColor: colors.cardBg, borderRadius: 16, padding: 20, alignItems: 'center', borderWidth: 1, borderColor: colors.border, minHeight: 140 },
  icon: { width: 60, height: 60, marginBottom: 12 },
  title: { color: colors.text, fontSize: 16, fontWeight: '600', textAlign: 'center' },
});
