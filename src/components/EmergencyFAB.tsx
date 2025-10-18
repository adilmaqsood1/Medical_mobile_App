import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Linking, Animated } from 'react-native';
import { colors } from '../utils/colors';

export const EmergencyFAB: React.FC = () => {
  const [expanded, setExpanded] = useState(false);
  const scaleAnim = new Animated.Value(1);

  const toggleExpanded = () => {
    setExpanded(!expanded);
    Animated.spring(scaleAnim, {
      toValue: expanded ? 1 : 1.1,
      friction: 3,
      useNativeDriver: true,
    }).start();
  };

  const handleCall = (number: string) => {
    Linking.openURL(`tel:${number}`);
    setExpanded(false);
  };

  return (
    <View style={styles.container}>
      {expanded && (
        <View style={styles.menu}>
          <TouchableOpacity style={styles.menuItem} onPress={() => handleCall('911')}>
            <Text style={styles.menuText}>🚨 Emergency (911)</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.menuItem} onPress={() => handleCall('1-800-222-1222')}>
            <Text style={styles.menuText}>☎️ Poison Control</Text>
          </TouchableOpacity>
        </View>
      )}
      <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
        <TouchableOpacity style={styles.fab} onPress={toggleExpanded}>
          <Text style={styles.fabIcon}>{expanded ? '✕' : '🚑'}</Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { position: 'absolute', bottom: 80, right: 20, alignItems: 'flex-end' },
  menu: { marginBottom: 12, backgroundColor: colors.surface, borderRadius: 12, padding: 8, borderWidth: 1, borderColor: colors.border },
  menuItem: { paddingVertical: 12, paddingHorizontal: 16 },
  menuText: { color: colors.text, fontSize: 16, fontWeight: '600' },
  fab: { width: 60, height: 60, borderRadius: 30, backgroundColor: colors.error, justifyContent: 'center', alignItems: 'center', elevation: 8, shadowColor: '#000', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8 },
  fabIcon: { fontSize: 28 },
});
