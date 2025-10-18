import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Modal, TextInput } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { addVitalEntry } from '../store/vitalsSlice';
import { RootState } from '../store';
import { VitalEntry } from '../types';
import { colors } from '../utils/colors';

export const VitalsScreen: React.FC = () => {
  const dispatch = useDispatch();
  const entries = useSelector((state: RootState) => state.vitals.entries);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedType, setSelectedType] = useState<VitalEntry['type']>('bloodPressure');
  const [value, setValue] = useState('');

  const vitalTypes = [
    { type: 'bloodPressure' as const, label: 'Blood Pressure', unit: 'mmHg', icon: '🩸' },
    { type: 'glucose' as const, label: 'Glucose', unit: 'mg/dL', icon: '🍬' },
    { type: 'weight' as const, label: 'Weight', unit: 'kg', icon: '⚖️' },
    { type: 'heartRate' as const, label: 'Heart Rate', unit: 'bpm', icon: '❤️' },
  ];

  const handleAdd = () => {
    if (!value.trim()) return;
    const entry: VitalEntry = {
      id: Date.now().toString(),
      type: selectedType,
      value,
      date: new Date(),
    };
    dispatch(addVitalEntry(entry));
    setValue('');
    setModalVisible(false);
  };

  const getLatestValue = (type: VitalEntry['type']) => {
    const latest = entries.find(e => e.type === type);
    return latest?.value || 'No data';
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.content}>
        <Text style={styles.title}>Vitals Dashboard</Text>
        <View style={styles.grid}>
          {vitalTypes.map(vital => (
            <TouchableOpacity
              key={vital.type}
              style={styles.card}
              onPress={() => {
                setSelectedType(vital.type);
                setModalVisible(true);
              }}
            >
              <Text style={styles.icon}>{vital.icon}</Text>
              <Text style={styles.label}>{vital.label}</Text>
              <Text style={styles.value}>{getLatestValue(vital.type)}</Text>
              <Text style={styles.unit}>{vital.unit}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      <Modal visible={modalVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Add {vitalTypes.find(v => v.type === selectedType)?.label}</Text>
            <TextInput
              style={styles.input}
              placeholder={`Enter value (${vitalTypes.find(v => v.type === selectedType)?.unit})`}
              placeholderTextColor={colors.textSecondary}
              value={value}
              onChangeText={setValue}
              keyboardType="numeric"
            />
            <View style={styles.modalButtons}>
              <TouchableOpacity style={styles.cancelButton} onPress={() => setModalVisible(false)}>
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.addButton} onPress={handleAdd}>
                <Text style={styles.addText}>Add</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { flex: 1, padding: 16 },
  title: { fontSize: 24, fontWeight: 'bold', color: colors.text, marginBottom: 16 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  card: { width: '48%', backgroundColor: colors.surface, borderRadius: 16, padding: 20, alignItems: 'center', borderWidth: 1, borderColor: colors.border },
  icon: { fontSize: 40, marginBottom: 8 },
  label: { fontSize: 14, color: colors.textSecondary, marginBottom: 8 },
  value: { fontSize: 24, fontWeight: 'bold', color: colors.primary },
  unit: { fontSize: 12, color: colors.textSecondary },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.7)', justifyContent: 'center', padding: 20 },
  modalContent: { backgroundColor: colors.surface, borderRadius: 16, padding: 24 },
  modalTitle: { fontSize: 20, fontWeight: 'bold', color: colors.text, marginBottom: 16 },
  input: { backgroundColor: colors.background, color: colors.text, padding: 12, borderRadius: 12, fontSize: 16, marginBottom: 20, borderWidth: 1, borderColor: colors.border },
  modalButtons: { flexDirection: 'row', gap: 12 },
  cancelButton: { flex: 1, padding: 14, borderRadius: 12, borderWidth: 1, borderColor: colors.border, alignItems: 'center' },
  cancelText: { color: colors.text, fontSize: 16, fontWeight: '600' },
  addButton: { flex: 1, padding: 14, borderRadius: 12, backgroundColor: colors.primary, alignItems: 'center' },
  addText: { color: colors.secondary, fontSize: 16, fontWeight: 'bold' },
});
